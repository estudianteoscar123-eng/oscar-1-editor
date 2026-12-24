#!/bin/bash
# rinde.sh N -> imagen limpia (sin brillo ni letras) + capa de subtítulos con transparencia
W=${W:-/tmp/claude-0/s/180036947712/scratchpad/z4}; N=$1; cd /home/user/oscar-1-editor/video-editor; cp -r $W/b$N $W/r$N; date +%T
npx remotion render $W/r$N ZD$N $W/i$N.mp4 --props='{"mute":true,"noBloom":true,"noCap":true}' --concurrency=${CC:-4} --muted --image-format=jpeg --jpeg-quality=96 --crf=11 --x264-preset=veryfast --log=error 2>&1 | grep -v -i "memory\|docker\|lower amount"
npx remotion render $W/r$N ZD$N $W/c$N.mov --props='{"mute":true,"onlyCap":true}' --concurrency=${CC:-4} --muted --image-format=png --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le --log=error 2>&1 | grep -v -i "memory\|docker\|lower amount"
date +%T; echo listo; touch $W/ok$N
