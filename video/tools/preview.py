"""指定スライドの各文の途中の画面を静止画で出し、1枚の一覧画像にまとめる（確認用）。
使い方: python3 tools/preview.py 1 3,7   → build/preview_ch1.jpg"""
import json, subprocess, sys, os, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ch = sys.argv[1]; idx = [int(x) for x in sys.argv[2].split(",")]
tl = json.load(open(f"{ROOT}/build/ch{ch}_timeline.json"))
ts = []
for i in idx:
    for se in tl["slides"][i - 1]["sentences"]:
        ts.append(round(se["start"] + min(2.0, (se["end"] - se["start"]) * 0.6), 1))
for f in glob.glob(f"{ROOT}/build/stills/ch{ch}_*.jpg"): os.remove(f)
subprocess.run(["python3", f"{ROOT}/tools/render.py", ch, "--stills", ",".join(map(str, ts))], check=True)
files = sorted(glob.glob(f"{ROOT}/build/stills/ch{ch}_*.jpg"))
args = []
for f in files: args += ["-i", f]
n = len(files); cols = 3; rows = (n + cols - 1) // cols
lay = "|".join(f"{(k % cols) * 960}_{(k // cols) * 540}" for k in range(n))
fc = "".join(f"[{k}]scale=960:540[s{k}];" for k in range(n)) + "".join(f"[s{k}]" for k in range(n)) + f"xstack=inputs={n}:layout={lay}:fill=black"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *args, "-filter_complex", fc, f"{ROOT}/build/preview_ch{ch}.jpg"], check=True)
print(f"{ROOT}/build/preview_ch{ch}.jpg", n)
