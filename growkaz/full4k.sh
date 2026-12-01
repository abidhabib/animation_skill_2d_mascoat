#!/usr/bin/env bash
# full4k.sh: render the tightened projects (tighten.py) at 4K, join them and lay ONE continuous soundtrack over the video.
#   bash "_Studio Kit/growkaz/full4k.sh" v07 13 "V07 - Running From" "V07 - What If Every Time You Avoided Something It Grew (4K).mp4"
# Safe to re-run: clips already rendered (newer than their shots.json) are skipped.
set -euo pipefail
PFX="$1"; LAST="$2"; VIDEO="$3"; NAME="$4"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"; cd "$ROOT/growkaz-stickman-studio"
F="projects/${PFX}t-full"; LIST="$F/build/list.txt"; : > "$LIST"
for n in $(seq 1 "$LAST"); do
  P="projects/${PFX}t-clip$(printf %02d "$n")"; V="$P/build/video_silent.mp4"
  if [ ! -f "$V" ] || [ "$P/story/shots.json" -nt "$V" ]; then
    node render.mjs --project "$P" --workers 4 --format jpeg --preset faster --crf 18 > "$P/build/render.log" 2>&1 || { echo "FAIL render clip $n"; tail -5 "$P/build/render.log"; exit 1; }
    if grep -q "shot error" "$P/build/render.log"; then echo "FAIL shot errors clip $n"; grep -A8 "shot error" "$P/build/render.log"; exit 1; fi
    rm -rf "$P/build/parts"
  fi
  echo "DONE clip $n $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V")"
  echo "file '$(cygpath -m "$PWD/$V" 2>/dev/null || echo "$PWD/$V")'" >> "$LIST"
done
ffmpeg -v error -y -f concat -safe 0 -i "$LIST" -c copy "$F/build/video_silent.mp4"
OUT="$ROOT/$VIDEO/renders/$NAME"
python3 audio/mix.py --project "$F" --video "$F/build/video_silent.mp4" --out "$(cygpath -m "$OUT" 2>/dev/null || echo "$OUT")" | tail -4
ffprobe -v error -show_entries stream=codec_type,width,height,r_frame_rate:format=duration,size -of compact "$OUT"
echo "FINISHED $OUT"
