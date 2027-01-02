#!/bin/bash
# taller/mira.sh <video> [escenas,separadas] : suena los efectos, busca errores y deja una hoja con seis momentos de cada escena.
# Sin escenas, las mira todas de cuatro en cuatro (una hoja por tanda, en paralelo). Las hojas: videos/<video>/revisar/hoja-*.jpg
cd "$(dirname "$0")/.."; D=videos/${1#videos/}; V=$PWD/$D
[ -d "$D" ] || { echo "no existe $D"; exit 1; }
if [ -f $D/voz/voz.mp3 ]; then ffmpeg -v error -y -i $D/voz/voz.mp3 -ar 48000 -ac 1 $D/voz/voz.wav; else ffmpeg -v error -y -f lavfi -i anullsrc=r=48000:cl=mono -t 84 $D/voz/voz.wav; echo "(con la voz provisional)"; fi
[ -f $D/efectos.js ] && node fabrica.mjs efectos $D 2>&1 | grep -E "efectos ·|Error|✗|not " | cut -c1-220
[ -f $D/voz/voz.mp3 ] || rm -f $D/voz/voz.wav
mkdir -p $D/revisar; rm -f $D/revisar/hoja-*.jpg
if [ -n "$2" ]; then T=("$2"); else L=($(ls $D/video/escenas | sed 's/\.js$//')); T=(); for ((i=0;i<${#L[@]};i+=4)); do T+=("$(IFS=,; echo "${L[*]:i:4}")"); done; fi
n=0; for t in "${T[@]}"; do n=$((n+1)); node automatico/prueba.mjs $V escenas "$t" 2>&1 | tail -1 | sed 's/"escenas":.*//' | head -c 1800; echo; mv $D/revisar/lote.jpg $D/revisar/hoja-$n.jpg 2>/dev/null; done
ls $D/revisar/hoja-*.jpg
