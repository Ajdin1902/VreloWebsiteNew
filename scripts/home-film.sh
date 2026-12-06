#!/usr/bin/env bash
# The homepage film "Kurze Frage": web version of film-30s-untertitel.mp4 (31.4 s, Ajdin 2026-12-06). Run: bash scripts/home-film.sh
set -euo pipefail
SRC="${1:-/c/Users/ajdin/Vrelo/Knowledge/marketing/cast/video/film-kurze-frage/schnitt/film-30s-untertitel.mp4}"
OUT="$(dirname "$0")/../public/video"
ffmpeg -v error -y -i "$SRC" -vf scale=1280:-2 -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p \
  -c:a aac -b:a 112k -movflags +faststart "$OUT/kurze-frage.mp4"
# The poster is the very first frame, so the film starts without a jump.
ffmpeg -v error -y -i "$SRC" -frames:v 1 -vf scale=1280:-2 -c:v libwebp -quality 82 "$OUT/kurze-frage.webp"
ls -l "$OUT"/kurze-frage.*
