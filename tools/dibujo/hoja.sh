#!/bin/bash
# hoja.sh N [t1 t2 ...] -> capturas de cada toma (a mitad) o de los segundos dados; W/hN.jpg
W=${W:-/tmp/claude-0/s/180036947712/scratchpad/z4}; N=$1; shift; cd /home/user/oscar-1-editor/video-editor; B=$W/b$N; [ -n "$NB" ] || { rm -rf $B; npx remotion bundle src/zd.index.tsx --out-dir=$B --log=error >/dev/null 2>$W/e$N.log || { tail -20 $W/e$N.log; exit 1; }; }
node tools/zdstills.mjs $B ZD$N $W/s$N "$@"
