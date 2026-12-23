#!/bin/bash
# cierra.sh video NOMBRE segundo_portada -> output/NOMBRE.mp4 (portada en los 2 primeros cuadros + mezcla) y control
D=/tmp/claude-0/s/180036947712/scratchpad/sl23; O=/home/user/oscar-1-editor/video-editor/output; v=$1; N=$2; mkdir -p $O
ffmpeg -nostdin -v error -y -ss $3 -i $D/out/$v.mp4 -frames:v 1 $D/portada_$v.png
ffmpeg -nostdin -v error -y -i $D/out/$v.mp4 -i $D/portada_$v.png -i $D/mix_$v.wav -filter_complex "[0:v][1:v]overlay=enable='lt(n,2)':format=yuv420,format=yuv420p[v]" -map "[v]" -map 2:a -c:v libx264 -preset medium -crf 15 -profile:v high -r 30 -g 60 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 320k -ar 48000 -shortest -movflags +faststart "$O/$N.mp4"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration:format=size -of csv=p=0 "$O/$N.mp4"; ffmpeg -nostdin -i "$O/$N.mp4" -af ebur128=peak=true -vf blackdetect=d=0.05:pix_th=0.06 -f null - 2>&1 | grep -E "^\s+(I|Peak):|black_start"
ffmpeg -nostdin -v error -y -i "$O/$N.mp4" -vf "fps=1.4,scale=150:-2,tile=16x6" -frames:v 1 $D/final_$v.jpg
