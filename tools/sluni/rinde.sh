#!/bin/bash
# rinde.sh Comp video total -> out/video.mp4 por tramos de 330 cuadros, 2 a la vez
D=/tmp/claude-0/s/180036947712/scratchpad/sl23; C=$1; v=$2; T=$3; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1); mkdir -p $D/out; rm -f $D/out/${v}_*
cd /home/user/oscar-1-editor/tools/sluni; node render.mjs $C $v $D/pub x $B bundle 0 > $D/r_${v}_b.log 2>&1 || exit 1
seq 0 330 $((T-1)) | xargs -P 2 -I{} bash -c 'a={}; b=$((a+329)); [ $b -ge '$T' ] && b=$(('$T'-1)); for i in 1 2; do export TMPDIR='$D'/t_'$v'_$a; mkdir -p $TMPDIR; node render.mjs '$C' '$v' x '$D'/out/'$v'_$(printf %04d $a).mp4 '$B' $a $b > '$D'/r_'$v'_$a.log 2>&1; rm -rf $TMPDIR; [ -s '$D'/out/'$v'_$(printf %04d $a).mp4 ] && break; done; echo "$(date +%T) tramo $a"'
for f in $(ls $D/out/${v}_*.mp4 | sort); do echo "file '$f'"; done > $D/cr_$v.txt; ffmpeg -nostdin -v error -y -f concat -safe 0 -i $D/cr_$v.txt -c copy $D/out/$v.mp4; echo "$v cuadros $(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $D/out/$v.mp4) de $T"; rm -rf $D/bun_r_$v
