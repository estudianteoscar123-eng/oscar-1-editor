cd $(dirname $0)/out; F=$(fc-list | grep -i "sans.*bold" | head -1 | cut -d: -f1)
L(){ echo "[$1]scale=700:-2,pad=iw+16:ih+90:8:82:0x101014,drawtext=fontfile=$F:text='$2':x=(w-tw)/2:y=26:fontsize=36:fontcolor=white[$3]"; }
ffmpeg -loglevel error -y -i pz_a1.png -i pz_a2.png -i pz_a3.png -filter_complex "$(L 0 '1. NORMAL' a);$(L 1 '2. FUERTE' b);$(L 2 '3. GIGANTE (DETRÁS)' c);[a][b][c]hstack=3" -q:v 2 preset1.jpg
ffmpeg -loglevel error -y -i pz_b1.png -i pz_b2.png -i pz_b3.png -filter_complex "$(L 0 'NORMAL' a);$(L 1 'GIGANTE' b);$(L 2 'GIGANTE' c);[a][b][c]hstack=3" -q:v 2 preset2.jpg
