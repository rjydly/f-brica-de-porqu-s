#!/bin/bash
# taller/acaba.sh <video>… : escribe plan.md y escenas.json, hace el render y dice lo que dura y cómo suena. Unos dos minutos por vídeo: lánzalo en segundo plano.
cd "$(dirname "$0")/.."
for v in "$@"; do v=${v#videos/}; F=salida/$v/$v.mp4
  node taller/fi.mjs videos/$v && node fabrica.mjs auto --publicable videos/$v > videos/$v/revisar/render.log 2>&1 || { echo "✗ $v: $(tail -3 videos/$v/revisar/render.log)"; continue; }
  ffmpeg -v error -y -i $F -vf "fps=54/$(ffprobe -v error -show_entries format=duration -of csv=p=0 $F),scale=250:-1,tile=9x6" -frames:v 1 videos/$v/revisar/final.jpg
  echo "✓ $v · $(ffprobe -v error -show_entries format=duration -of csv=p=0 $F) s ·$(ffmpeg -hide_banner -i $F -af ebur128 -f null - 2>&1 | grep -E '^ +I:' | tail -1) · mira videos/$v/revisar/final.jpg y salida/$v/portada.jpg"
done
