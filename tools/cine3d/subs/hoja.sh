cd $(dirname $0)/out; F=$(fc-list | grep -i "dejavu.*bold\|liberation.*sans.*bold" | head -1 | cut -d: -f1)
L(){ echo "[$1]scale=700:-2,pad=iw+16:ih+90:8:82:0x101014,drawtext=fontfile=$F:text='$2':x=(w-tw)/2:y=26:fontsize=40:fontcolor=white[$3]"; }
ffmpeg -loglevel error -y -i sub_A.png -i sub_B.png -i sub_C.png -i sub_D.png -filter_complex "$(L 0 '1. LUZ' a);$(L 1 '2. ÉPICO' b);$(L 2 '3. DETRÁS DEL PERSONAJE' c);$(L 3 '4. EL DE ANTES' d);[a][b][c][d]hstack=4" -q:v 2 subs_op.jpg
ffmpeg -loglevel error -y -i sub_M.png -i sub_N.png -i sub_C.png -filter_complex "$(L 0 'LUZ - color del agua' a);$(L 1 'LUZ - color del ángel' b);$(L 2 'Momento clave' c);[a][b][c]hstack=3" -q:v 2 subs_combo.jpg
