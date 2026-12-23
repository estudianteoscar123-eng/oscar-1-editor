#!/bin/bash
# captura.sh video segundo... -> capturas finales (sin hacer el video)
R=/home/user/oscar-1-editor; S=/tmp/claude-0/s/180036947712/scratchpad; U=$S/sl23/pub; v=$1; shift; C=$([ $v = ciclope ] && echo UniCiclope || echo UniAllMight)
mkdir -p $U/fonts $U/uni/$v $S/sl23/cap; cp $R/video-editor/public/fonts/{inter-latin-800-normal,inter-latin-900-normal,rowan-semibold-italic}.woff2 $U/fonts/
cd $R/tools/sluni; PYTHONPATH=$S/cvpkg python3 cuadros.py $v $U/uni/$v "$@" || exit 1
cd $R/video-editor; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1)
node $R/tools/sluni/fotos.mjs $C $v $U $S/sl23/cap $B "$@" > $S/sl23/$v.log 2>&1; grep -E "^ok|rror" $S/sl23/$v.log | head -3 | cut -c1-300
