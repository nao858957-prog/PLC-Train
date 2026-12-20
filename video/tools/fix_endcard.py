"""書き出し済み動画の終了画面だけを作り直して差し替える（全体を再書き出しせずに済ませる）。
使い方: python3 tools/fix_endcard.py 2
"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ch = int(sys.argv[1])
tl = json.load(open(f"{ROOT}/build/ch{ch}_timeline.json"))
es, du = tl["end"]["start"], tl["duration"]
tail = f"{ROOT}/build/ch{ch}_tail.mp4"
subprocess.run(["python3", f"{ROOT}/tools/render.py", str(ch), "--from", str(es), "--to", str(du), "--out", tail], check=True)
src = f"{ROOT}/build/ch{ch}.mp4"; os.replace(src, f"{ROOT}/build/ch{ch}_pre.mp4")
vmax = int(min(3000, 88 * 8192 / du - 140))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{ROOT}/build/ch{ch}_pre.mp4", "-i", tail, "-filter_complex",
    f"[0:v]trim=0:{es},setpts=PTS-STARTPTS[v0];[0:a]atrim=0:{es},asetpts=PTS-STARTPTS[a0];[v0][a0][1:v][1:a]concat=n=2:v=1:a=1[v][a]",
    "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-tune", "stillimage",
    "-maxrate", f"{vmax}k", "-bufsize", f"{vmax*2}k", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", src], check=True)
print("fixed", src)
