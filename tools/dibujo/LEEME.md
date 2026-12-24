# ZK en dibujo (kit "ZD", 24 dic.)
1. `voz.py W` : voces W/v1..4.mp3 + tiempos W/v1..4.json (faster-whisper) + guion → `public/zN/voz.json` (palabras, subtítulos, pausas) y `voz.wav`.
2. Escenas en `video-editor/src/yt/ZDN.tsx` con el kit `ZD.tsx` (cámara por capas, Man, Angel, AngelFar, Gloria, LightHand, Satan, DragonHead, Coil, BatWing, Chain, Flames, Rock, transiciones). `T("frase")` da el segundo exacto.
3. `hoja.sh N [segundos]` : capturas de cada toma. `rinde.sh N` : imagen limpia + capa de letras (≈6–7 min por video de 1 min). `sonido_zd.py N` : mezcla. `monta.sh N salida.mp4` : brillo, letras y sonido.
El brillo va en ffmpeg, no en el render (dentro del render lo hace 3 veces más lento).
