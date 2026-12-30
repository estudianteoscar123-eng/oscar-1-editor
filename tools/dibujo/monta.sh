#!/bin/bash
# monta.sh N salida [-ss a -t b] -> brillo de cine + subtítulos + sonido
# PARCHES="archivo:cuadro_inicial ..." inserta tomas corregidas (render --frames) sin repetir el video entero
W=${W:-/tmp/claude-0/s/180036947712/scratchpad/z4}; N=$1; O=$2; shift 2
Y=$([ "$(ffprobe -v error -show_entries stream=height -of csv=p=0 $W/c$N.mov | tr -dc 0-9)" = 420 ] && echo 150 || echo 0)   # letras en franja o cuadro entero
IN=(); PF=""; L="[0:v]"; k=3
for p in $PARCHES; do f=${p%%:*}; a=${p##*:}; n=$(ffprobe -v error -show_entries stream=nb_frames -of csv=p=0 $f | tr -dc 0-9); IN+=(-i $f); PF="$PF[$k:v]setpts=PTS-STARTPTS+$a/30/TB[p$k];$L[p$k]overlay=0:0:format=yuv444:eof_action=repeat:enable='between(t,($a-0.5)/30,($a+$n-0.5)/30)'[q$k];"; L="[q$k]"; k=$((k+1)); done
# GR: color de cine del video (curvas suaves; por defecto, ninguno)
ffmpeg -loglevel error -y "$@" -i $W/i$N.mp4 "$@" -i $W/c$N.mov "$@" -i $W/a$N.wav "${IN[@]}" -filter_complex "$PF${L}format=gbrp,${GR:-null},split[a][b];[b]scale=270:480:flags=area,lutrgb=r='clip(1.7*val-252,0,255)':g='clip(1.7*val-252,0,255)':b='clip(1.7*val-252,0,255)',gblur=sigma=6.5:steps=3,scale=1080:1920:flags=bicubic,format=gbrp[g];[a][g]blend=all_mode=screen:all_opacity=0.8,noise=alls=3:allf=t,format=yuv444p[m];[1:v]format=yuva444p[c];[m][c]overlay=0:$Y:format=yuv444,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[v]" -map "[v]" -map 2:a -c:v libx264 -preset ${PR:-medium} -crf ${CRF:-16} -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -af volume=-0.6dB -c:a aac -b:a 256k -movflags +faststart -shortest $O
