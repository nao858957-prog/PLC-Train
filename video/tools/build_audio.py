"""ナレーション原稿(narration/chN.txt)から音声WAVとタイムライン(JSON)を生成する。
使い方: python3 tools/build_audio.py 1   (章番号、省略時は全章)
"""
import sys, os, re, json
import numpy as np, soundfile as sf, pyopenjtalk
sys.path.insert(0, os.path.dirname(__file__))
from speech import to_speech

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 24000
KOKORO_DIR = os.path.join(ROOT, "assets/kokoro")   # build.sh が自動ダウンロード
VOICE = "jm_kumo"     # Kokoro の日本語・男性の声
SPEED = 1.05          # 話速
LEAD_IN = 0.9         # スライド切替後、話し始めるまで
GAP = 0.38            # 文と文の間
TAIL = 1.0            # スライド最後の余韻
TITLE_DUR = 5.0       # 冒頭タイトルカード
END_DUR = 6.0         # 最後のクレジットカード
SUB_MAX = 46          # 字幕1画面の最大文字数(目安)

CUE = re.compile(r"^\[([^\]]*)\]\s*")

def parse(path):
    """原稿ファイルを読む。
    # スライドN …        スライドの区切り
    P: テキスト          右側の「ポイント」欄に出す項目（上から1,2,3…）
    [図] 文             図解の全体を表示
    [図:ラベル] 文       図解の中で「ラベル」の文字がある枠へズーム
    [絵] / [絵:ラベル]   機器イラストを表示／ズーム
    [#2] 文             ポイント2を強調（[図:ラベル #2] のように併記可）
    指示のない文は、直前の表示を引き継ぐ。
    """
    slides = []
    for line in open(path, encoding="utf-8"):
        line = line.strip()
        if line.startswith("#"):
            slides.append({"points": [], "sents": []})
        elif line.startswith("P:"):
            slides[-1]["points"].append(line[2:].strip())
        elif line:
            cue = {}
            m = CUE.match(line)
            if m:
                line = line[m.end():]
                body = m.group(1)
                pm = re.search(r"#(\d+)\s*$", body)
                if pm:
                    cue["point"] = int(pm.group(1)); body = body[:pm.start()]
                body = body.strip()
                if body:
                    v, _, lab = body.partition(":")
                    cue["view"] = {"図": "d", "絵": "i"}[v.strip()]
                    if lab.strip():
                        cue["label"] = lab.strip()
            slides[-1]["sents"].append((line, cue))
    return slides

def split_sub(text):
    """長い文を、読点などで字幕用に分割"""
    if len(text) <= SUB_MAX:
        return [text]
    parts = re.findall(r"[^、，]*[、，]|[^、，]+$", text)
    chunks, cur = [], ""
    for p in parts:
        if cur and len(cur) + len(p) > SUB_MAX:
            chunks.append(cur); cur = p
        else:
            cur += p
    if cur: chunks.append(cur)
    # まだ長いものは強制分割
    out = []
    for c in chunks:
        while len(c) > SUB_MAX + 12:
            out.append(c[:SUB_MAX]); c = c[SUB_MAX:]
        out.append(c)
    return out

def weight(t):
    k = pyopenjtalk.g2p(to_speech(t), kana=True)
    return max(1, len(re.sub(r"[、。！？\s]", "", k)))

class Voice:
    """Kokoro で読み上げる。読みは Open JTalk の辞書＋speech.py の読み替えでカタカナにしてから渡す。"""
    def __init__(self):
        from kokoro_onnx import Kokoro
        from misaki import ja
        self.k = Kokoro(os.path.join(KOKORO_DIR, "kokoro-v1.0.onnx"), os.path.join(KOKORO_DIR, "voices-v1.0.bin"))
        self.g2p = ja.JAG2P()
    def say(self, text):
        kana = pyopenjtalk.g2p(to_speech(text), kana=True)
        ph = self.g2p(kana)
        ph = ph[0] if isinstance(ph, tuple) else ph
        w, sr = self.k.create(ph, voice=VOICE, speed=SPEED, lang="ja", is_phonemes=True)
        assert sr == SR
        return np.asarray(w, np.float32)

def main(chs):
    eng = Voice()
    os.makedirs(os.path.join(ROOT, "build"), exist_ok=True)
    for ch in chs:
        slides = parse(os.path.join(ROOT, f"narration/ch{ch}.txt"))
        audio = [np.zeros(int(TITLE_DUR * SR), np.float32)]
        t = TITLE_DUR
        tl = {"chapter": ch, "title": {"start": 0, "end": TITLE_DUR}, "slides": []}
        for si, sl in enumerate(slides):
            sents = sl["sents"]
            s0 = t
            audio.append(np.zeros(int(LEAD_IN * SR), np.float32)); t += LEAD_IN
            items = []
            for k, (text, cue) in enumerate(sents):
                w = eng.say(text)
                d = len(w) / SR
                chunks = split_sub(text)
                ws = [weight(c) for c in chunks]; tot = sum(ws); acc = 0.0; subs = []
                for c, wv in zip(chunks, ws):
                    subs.append({"text": c, "start": round(t + d * acc / tot, 3), "end": round(t + d * (acc + wv) / tot, 3)})
                    acc += wv
                items.append({"text": text, "cue": cue, "start": round(t, 3), "end": round(t + d, 3), "subs": subs})
                audio.append(w); t += d
                g = GAP if k < len(sents) - 1 else TAIL
                audio.append(np.zeros(int(g * SR), np.float32)); t += g
            tl["slides"].append({"index": si, "start": round(s0, 3), "end": round(t, 3), "points": sl["points"], "sentences": items})
            print(f"ch{ch} slide{si+1}: {t - s0:.1f}s", flush=True)
        audio.append(np.zeros(int(END_DUR * SR), np.float32))
        tl["end"] = {"start": round(t, 3), "end": round(t + END_DUR, 3)}
        t += END_DUR
        tl["duration"] = round(t, 3)
        wav = np.concatenate(audio)
        peak = np.abs(wav).max()
        if peak > 0: wav = wav / peak * 0.89
        sf.write(os.path.join(ROOT, f"build/ch{ch}.wav"), wav, SR, subtype="PCM_16")
        json.dump(tl, open(os.path.join(ROOT, f"build/ch{ch}_timeline.json"), "w"), ensure_ascii=False, indent=1)
        print(f"ch{ch} total {t/60:.1f} min")

if __name__ == "__main__":
    main([int(a) for a in sys.argv[1:]] or [1, 2, 3, 4, 5])
