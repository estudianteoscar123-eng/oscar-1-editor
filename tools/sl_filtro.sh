#!/usr/bin/env bash
# Filtro fijo de SL (16 dic.): ajustes del usuario en el editor del celular —
# Exposición -19 · Contraste +51 · Destacados -100 · Sombras -21 · resto en 0 (brillo, saturación, matiz, temperatura, nitidez, definición).
# LUT EXACTA sacada píxel por píxel de la misma foto sin filtro y con el filtro del celular (error medio 1,5 de 255). LUT: tools/sl_filtro.cube
# Uso: bash tools/sl_filtro.sh entrada.mp4 salida.mp4   (a TODO el video SL: cámara y B-roll)
D=$(cd "$(dirname "$0")" && pwd)
[ -n "$1" ] && ffmpeg -loglevel error -y -i "$1" -vf "lut3d=file=$D/sl_filtro.cube:interp=tetrahedral" -c:v libx264 -crf 16 -preset medium -c:a copy "$2"
