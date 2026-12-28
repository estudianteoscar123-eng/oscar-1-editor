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
- 26 dic.: kit nuevo en `ZDm.tsx` (trono, ciudad de hoy, león, reloj de arena, rejas, rollo, zafiro, pies de luz, mesa, arca, ola, corazón, cama, Jesús con manto rojo). `film({vin:"r,g,b"})` tiñe la sombra de las letras con el color del video (la negra ensuciaba la luz de Dios).
- Las manos de Dios dicen algo: dedos hacia abajo y quietos sobre gente = amenaza; de frente = "alto"; desde arriba y con la gente subiendo = invitación. Mirarlas sin sonido.
- El ser del título nunca lleva nada delante de los ojos en el inicio ni en la portada.
- Lo que alguien sostiene se coloca con la cuenta exacta de su mano (hombro + 2 tramos), no a ojo.
- 27 dic.: kit `ZDn.tsx` (Monte en llamas, Tabla, Cueva, Viento, Piedras, Caballo, Carro, Anciano, Mente, Garra, Dedo, JobF, Columnas, Manto, Tienda, Gemas, Arcoiris, Soldado). `Satan` ya dibuja sus DOS brazos con `f`: nunca añadirle Garra o Dedo si `f` está puesto.
- `voz.py` ignora la línea "Portada:". Los cortes feos de subtítulo se juntan a mano en `voz.json` antes de renderizar las letras.
- 28 dic.: kit `ZDo.tsx` (MarV, Muro de agua que revienta, Espuma, Lluvia, Barca, Durmiente, Antorcha, Guardia, Preso, Sombra de ojos, Cerdo, Tumbas, Sacer, MuroLuz, Tizon, Abismo, Zarza, Persona con piel y pelo). `voz.py` y `revisa_guion.py` ignoran "Toma". En `sonido_XX.py` no usar `n` ni `s` como variable (son funciones).
- Caer hacia la cámara: `scale(1, -0.3)` sobre los pies y el casco dibujado aparte. Mancha de barro = borde que chorrea; parches marrones sobre gris parecen camuflaje.
- El que se cura o se salva lleva piel y pelo (`Persona`), no silueta de un color.
- Openverse desde Composio volvió a responder el 28 dic. (2 búsquedas, 1,5 s de pausa).
