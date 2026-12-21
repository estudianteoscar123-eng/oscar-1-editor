#!/usr/bin/env bash
# Filtro fijo de SL (16 dic.): ajustes del usuario en el editor del celular —
# Exposición -19 · Contraste +51 · Destacados -100 · Sombras -21 · resto en 0.
# LUT v3 (21 dic.): clonada píxel a píxel del video del usuario sin filtro y con filtro (error 1 de 255). LUT: tools/sl_filtro_v3.cube
# Regla del usuario: SIN bajar calidad y con imagen SUAVE.
#  - el color se procesa en 16 bits (rgb48) para que no aparezcan escalones en degradados (pared, sombras)
#  - suavizado ligero (quita ruido/grano de celular sin borrar detalle de ojos y pelo)
#  - salida casi sin pérdida (crf 14, preset slow) y misma resolución y fps que el original
# Uso: bash tools/sl_filtro.sh entrada.mp4 salida.mp4   (a TODO el video SL: cámara y B-roll)
D=$(cd "$(dirname "$0")" && pwd)
VF="format=rgb48le,lut3d=file=$D/sl_filtro_v3.cube:interp=tetrahedral,format=yuv444p16le,hqdn3d=1.5:1.5:3:3,format=yuv420p"
[ -n "$1" ] && ffmpeg -loglevel error -y -i "$1" -vf "$VF" -c:v libx264 -crf 14 -preset slow -c:a copy "$2"
