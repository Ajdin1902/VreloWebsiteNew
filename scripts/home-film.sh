#!/usr/bin/env bash
# The homepage film: web version of harmonie-real-v19.mp4 without its end card
# (the card names /prozess-check, the homepage books a call). Run: bash scripts/home-film.sh
set -euo pipefail
SRC="${1:-/c/Users/ajdin/Vrelo/Knowledge/marketing/cast/video/film-real/out/harmonie-real-v19.mp4}"
OUT="$(dirname "$0")/../public/video"
ffmpeg -v error -y -i "$SRC" -t 60.3 -vf scale=1280:-2 -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p \
  -af "afade=t=out:st=59.1:d=1.2" -c:a aac -b:a 112k -movflags +faststart "$OUT/harmonie.mp4"
# The poster is the very first frame, so the film starts without a jump.
ffmpeg -v error -y -i "$SRC" -frames:v 1 -vf scale=1280:-2 -c:v libwebp -quality 82 "$OUT/harmonie.webp"
ls -l "$OUT"/harmonie.*
