# ZK en dibujo (kit "ZD", 24 dic.)
1. `voz.py W` : voces W/v1..4.mp3 + tiempos W/v1..4.json (faster-whisper) + guion → `public/zN/voz.json` (palabras, subtítulos, pausas) y `voz.wav`.
2. Escenas en `video-editor/src/yt/ZDN.tsx` con el kit `ZD.tsx` (cámara por capas, Man, Angel, AngelFar, Gloria, LightHand, Satan, DragonHead, Coil, BatWing, Chain, Flames, Rock, transiciones). `T("frase")` da el segundo exacto.
3. `hoja.sh N [segundos]` : capturas de cada toma. `rinde.sh N` : imagen limpia + capa de letras (≈6–7 min por video de 1 min). `sonido_zd.py N` : mezcla. `monta.sh N salida.mp4` : brillo, letras y sonido.
El brillo va en ffmpeg, no en el render (dentro del render lo hace 3 veces más lento).
## Cambios del 25 dic. (videos 5–8)
- `voz.py W dia_XXdic`: los datos del día (guion, pausas, rojo, inicio) van en `dia_XXdic.py`. Recorta silencios de más de 0,42 s y quita del guion las citas entre corchetes.
- Piezas nuevas en `ZDk.tsx`: Heraldo y Trumpet, Siete (contador), Templo, Altar, Cruz, Tumba, Disco, Sentado, Perfil, Langosta, Jefe (comandante), Muralla (se derrumba), Varon, Postrado, Hoy, Mar, Barco, Arbol, Casas.
- Sonido por día: `sonido_25dic.py N`. Al final empata el volumen del último tramo con el del inicio.
- Render: con las 4 CPU libres, ≈5–6 min por video de 1 min (imagen + letras) + ≈2 de montaje. Montar mientras se renderiza alarga las dos cosas.
- Openverse: pedir de uno en uno, con 1,5 s de pausa. 11 a la vez = bloqueo de un día.
- Antes de animar: portada en `tapa`/`cover` con la frase más fuerte y nunca una que diga lo contrario del video.
