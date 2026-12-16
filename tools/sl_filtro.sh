#!/usr/bin/env bash
# Filtro fijo de SL (16 dic., ajustes del usuario en el editor del celular):
# Exposición -19 · Contraste +51 · Destacados -100 · Sombras -21 · resto en 0 (brillo, saturación, matiz, temperatura, nitidez, definición).
# Uso: bash tools/sl_filtro.sh entrada.mp4 salida.mp4   (se aplica a TODO el video: cámara y B-roll)
# Curvas medidas comparando la foto sin filtro con la captura del usuario ya filtrada (16 dic., aprobado por comparación).
SL_FILTRO="format=gbrp,curves=r='0.00/0.000 0.10/0.001 0.20/0.060 0.30/0.165 0.40/0.301 0.50/0.454 0.60/0.610 0.70/0.755 0.80/0.874 0.90/0.953 1.00/0.979':g='0.00/0.000 0.10/0.032 0.20/0.100 0.30/0.194 0.40/0.309 0.50/0.435 0.60/0.566 0.70/0.693 0.80/0.809 0.90/0.907 1.00/0.979':b='0.00/0.000 0.10/0.046 0.20/0.116 0.30/0.203 0.40/0.305 0.50/0.416 0.60/0.533 0.70/0.652 0.80/0.769 0.90/0.879 1.00/0.980'"
[ -n "$1" ] && ffmpeg -loglevel error -y -i "$1" -vf "$SL_FILTRO" -c:v libx264 -crf 16 -preset medium -c:a copy "$2"
