#!/usr/bin/env bash
# Filtro fijo de SL (16 dic., ajustes del usuario en el editor del celular):
# Exposición -19 · Contraste +51 · Destacados -100 · Sombras -21 · resto en 0 (brillo, saturación, matiz, temperatura, nitidez, definición).
# Uso: bash tools/sl_filtro.sh entrada.mp4 salida.mp4   (se aplica a TODO el video: cámara y B-roll)
# Equivalente aproximado en ffmpeg: exposición -0.19 EV, contraste x1.25, curva que baja las luces altas y las sombras.
SL_FILTRO="exposure=exposure=-0.19,eq=contrast=1.25,curves=all='0/0 0.12/0.085 0.3/0.27 0.5/0.5 0.7/0.66 0.85/0.74 1/0.82'"
[ -n "$1" ] && ffmpeg -loglevel error -y -i "$1" -vf "$SL_FILTRO" -c:v libx264 -crf 16 -preset medium -c:a copy "$2"
