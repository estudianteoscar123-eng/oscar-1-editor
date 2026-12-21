cd $(dirname $0)/out; F=$(fc-list | grep -i "sans.*bold" | grep -vi "italic\|oblique" | head -1 | cut -d: -f1)
L(){ echo "[$1]scale=$4:-2,pad=iw+16:ih+90:8:82:0x101014,drawtext=fontfile=$F:text='$2':x=(w-tw)/2:y=26:fontsize=34:fontcolor=white[$3]"; }
ffmpeg -loglevel error -y -i pz_a1.png -i ps_k1.png -i ps_k2.png -filter_complex "$(L 0 'ANTES' a 700);$(L 1 'AHORA (letra de SL)' b 700);$(L 2 'AHORA, momento clave' c 700);[a][b][c]hstack=3" -q:v 2 sl1.jpg
ffmpeg -loglevel error -y $(for i in 1 2 3 4 5 6; do echo "-i ps_q$i.png"; done) -filter_complex "$(L 0 '1' a 520);$(L 1 '2' b 520);$(L 2 '3' c 520);$(L 3 '4 (clave)' d 520);$(L 4 '5' e 520);$(L 5 '6 (clave)' f 520);[a][b][c]hstack=3[x];[d][e][f]hstack=3[y];[x][y]vstack" -q:v 2 sl2.jpg
