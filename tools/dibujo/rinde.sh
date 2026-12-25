#!/bin/bash
# rinde.sh N -> imagen limpia (sin brillo ni letras) + franja de subtítulos con transparencia (y 150–570)
# 25 dic.: paquete liviano compartido (31 MB en vez de 1,6 GB) y letras solo en su franja (2,7 veces más rápido, mismo resultado)
W=${W:-/tmp/claude-0/s/180036947712/scratchpad/z4}; N=$1; cd /home/user/oscar-1-editor/video-editor; rm -f $W/ok$N; B=${B:-$W/paq}; Q="memory\|docker\|lower amount"
[ -n "$NB" ] || { rm -rf $B $W/pubmin; mkdir -p $W/pubmin; cp -r public/fonts $W/pubmin/; npx remotion bundle src/zd.index.tsx --out-dir=$B --public-dir=$W/pubmin --log=error >/dev/null 2>$W/e$N.log || { echo "FALLO: no compila"; tail -20 $W/e$N.log; exit 1; }; }
date +%T
[ -n "$SOLO_LETRAS" ] || npx remotion render $B ZD$N $W/i$N.mp4 --props='{"mute":true,"noBloom":true,"noCap":true}' --concurrency=${CC:-4} --muted --image-format=jpeg --jpeg-quality=96 --crf=11 --x264-preset=veryfast --log=error 2>&1 | grep -v -i "$Q"
npx remotion render $B ZD${N}L $W/n$N.mov --props='{"mute":true,"onlyCap":true,"franja":150}' --concurrency=${CC:-4} --muted --image-format=png --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --log=error 2>&1 | grep -v -i "$Q"
c(){ ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 $1 | tr -dc 0-9; }; a=$(c $W/i$N.mp4); b=$(c $W/n$N.mov); date +%T
[ -n "$a" ] && [ "$a" = "$b" ] && { mv $W/n$N.mov $W/c$N.mov; echo "listo $a cuadros"; touch $W/ok$N; } || { echo "FALLO: imagen $a letras $b"; exit 1; }
