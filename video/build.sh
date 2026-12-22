#!/bin/bash
# 全5本を作り直す: 音声生成 → 動画書き出し → output/ へコピー
set -e
cd "$(dirname "$0")"
# 音声モデル（Kokoro-82M, Apache-2.0）がなければダウンロード
mkdir -p assets/kokoro
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -f assets/kokoro/$f ] || curl -sSL -o assets/kokoro/$f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f
done
[ "$SKIP_AUDIO" = 1 ] || python3 tools/build_audio.py "$@"
CHS=${@:-1 2 3 4 5}
mkdir -p ../output
for c in $CHS; do python3 tools/render.py $c > build/render_ch$c.log 2>&1 & 
  while [ $(jobs -r | wc -l) -ge 3 ]; do sleep 5; done; done
wait
declare -A NAME=([1]="導入と第1章_電源・電線" [2]="第2章_PLC本体・各種ユニット" [3]="第3章_リレー・コンタクタ・サーマル" [4]="第4章_スイッチ・センサ" [5]="第5章_シリンダ・モータ・インバータ・サーボ")
for c in $CHS; do cp build/ch$c.mp4 "../output/PLC入門_第1回_パート${c}_${NAME[$c]}.mp4"; done
ls -la ../output
