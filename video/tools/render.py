"""タイムラインと元HTMLから動画(MP4)を書き出す。
使い方:
  python3 tools/render.py 1                 # 第1部を書き出し
  python3 tools/render.py 1 --stills 10,65  # 指定秒の静止画だけ確認用に出力
  python3 tools/render.py 1 --from 60 --to 120   # 一部区間だけ書き出し(確認用)
"""
import asyncio, argparse, base64, json, os, subprocess, sys, time
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 24
SERIES = "PLC・制御盤入門セミナー 第1回"
CREDIT = ("ナレーション音声：Kokoro-82M（hexgrad, Apache License 2.0）／読み変換：Open JTalk・misaki"
          "<br>イラスト・アニメーション：本動画用に作成")
META = {
    1: dict(part="パート 1 / 5", zone=0, title="導入 ＆ 第1章<br>心臓・血管（電源・電線）",
            subtitle="制御盤の全体像 ／ 漏電ブレーカー ／ スイッチング電源<br>サーキットプロテクタ ／ 電線",
            next="次は パート2「第2章 脳（PLC本体・各種ユニット）」です"),
    2: dict(part="パート 2 / 5", zone=1, title="第2章<br>脳（PLC本体・各種ユニット）",
            subtitle="CPUユニット ／ 入出力ユニット（NPN・PNP）<br>特殊ユニット・通信・ノイズ対策",
            next="次は パート3「第3章 神経・動力スイッチ（リレー・コンタクタ・サーマル）」です"),
    3: dict(part="パート 3 / 5", zone=2, title="第3章<br>神経・動力スイッチ",
            subtitle="制御リレー ／ SSR ／ コンタクタ・サーマル<br>セーフティリレー",
            next="次は パート4「第4章 触覚・目（スイッチ・センサ類）」です"),
    4: dict(part="パート 4 / 5", zone=3, title="第4章<br>触覚・目（スイッチ・センサ）",
            subtitle="操作スイッチ ／ リミット・近接・光電センサ<br>オートスイッチ ／ 安全センサ ／ トラブル対策",
            next="次は パート5「第5章 手足（エアシリンダ・モータ・インバータ・サーボ）」です"),
    5: dict(part="パート 5 / 5", zone=4, title="第5章<br>手足（アクチュエータ）",
            subtitle="エアシリンダ・電磁弁 ／ 三相誘導モータ<br>インバータ ／ サーボ・ステッピング",
            next="第1回の全5パートはこれで終わりです。おつかれさまでした！"),
}


async def run(ch, a):
    tl = json.load(open(os.path.join(ROOT, f"build/ch{ch}_timeline.json")))
    meta = dict(META[ch], chapter=ch, series=SERIES, credit=CREDIT, brand=f"PLC入門 第1回 パート{ch}")
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        three = os.path.join(ROOT, "assets/vendor/three.min.js")   # three.js r128 (MIT) をローカルから供給

        async def route(r):
            u = r.request.url
            if "three" in u and u.endswith(".js"):
                await r.fulfill(path=three, content_type="application/javascript")
            elif any(h in u for h in ["cdnjs", "jsdelivr"]):
                await r.abort()
            else:
                await r.continue_()
        await pg.route("**/*", route)
        await pg.goto(f"file://{ROOT}/source/ch{ch}.html", wait_until="load")
        await pg.add_style_tag(path=os.path.join(ROOT, "tools/player.css"))
        await pg.add_script_tag(path=os.path.join(ROOT, "tools/illust.js"))
        await pg.add_script_tag(path=os.path.join(ROOT, "tools/player.js"))
        await pg.evaluate("document.fonts.ready")
        info = await pg.evaluate("([tl, m]) => V.init(tl, m)", [tl, meta])
        for m in info["missing"]:
            print("ラベルが見つかりません:", m, flush=True)
        if a.check:
            await b.close(); return
        await pg.wait_for_timeout(500)
        cdp = await pg.context.new_cdp_session(pg)
        os.makedirs(os.path.join(ROOT, "build/stills"), exist_ok=True)

        async def frame(t):
            await cdp.send("Runtime.evaluate", {"expression": f"V.seek({t:.4f})"})
            r = await cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 90, "optimizeForSpeed": True})
            return base64.b64decode(r["data"])

        if a.stills:
            for s in a.stills.split(","):
                data = await frame(float(s))
                open(os.path.join(ROOT, f"build/stills/ch{ch}_{float(s):07.1f}.jpg"), "wb").write(data)
            print("stills done", info)
            await b.close(); return

        t0 = a.t_from or 0.0
        t1 = a.t_to or tl["duration"]
        out = a.out or os.path.join(ROOT, f"build/ch{ch}.mp4")
        # GitHubの1ファイル100MB制限に収まるよう、上限ビットレートを長さから決める
        vmax = int(min(3000, 88 * 8192 / tl["duration"] - 140))
        cmd = ["ffmpeg", "-loglevel", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-",
               "-ss", f"{t0}", "-t", f"{t1 - t0}", "-i", os.path.join(ROOT, f"build/ch{ch}.wav"),
               "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-tune", "stillimage", "-maxrate", f"{vmax}k", "-bufsize", f"{vmax * 2}k", "-pix_fmt", "yuv420p", "-r", str(FPS),
               "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "128k", "-ar", "48000",
               "-movflags", "+faststart", "-shortest", out]
        ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        n = int(round((t1 - t0) * FPS))
        st = time.time()
        for f in range(n):
            ff.stdin.write(await frame(t0 + f / FPS))
            if f % (FPS * 30) == 0:
                el = time.time() - st
                print(f"ch{ch} {f / FPS + t0:7.1f}s / {t1:.0f}s  ({el:.0f}s elapsed)", flush=True)
        ff.stdin.close(); ff.wait()
        await b.close()
        print("done", out, f"{time.time() - st:.0f}s")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("ch", type=int)
    ap.add_argument("--stills")
    ap.add_argument("--from", dest="t_from", type=float)
    ap.add_argument("--to", dest="t_to", type=float)
    ap.add_argument("--out")
    ap.add_argument("--check", action="store_true", help="原稿のラベル指定だけを確認する")
    asyncio.run(run(ap.parse_args().ch, ap.parse_args()))
