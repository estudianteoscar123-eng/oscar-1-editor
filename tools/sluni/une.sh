#!/bin/bash
D=/tmp/claude-0/s/180036947712/scratchpad/sl23; n=$1; for f in $(ls $D/base_$n/*.mp4 | sort); do echo "file '$f'"; done > $D/cc_$n.txt; mkdir -p $D/pub/uni/$n
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $D/cc_$n.txt -c copy -movflags +faststart $D/pub/uni/$n/base.mp4; ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $D/pub/uni/$n/base.mp4
