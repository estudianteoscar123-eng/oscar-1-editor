# Normas de las plataformas (estudiado el 25 dic. 2026)
Objetivo: cumplirlas de verdad, no esconderse de ellas. [O] = leído en página oficial. [S] = cita de la página oficial recogida por otra web o por el buscador.
## Lo más importante: la etiqueta de IA
- **Facebook e Instagram [S]:** hay que etiquetar imagen o video fotorrealista **y audio que suene real hecho con IA**. Dibujos y animaciones, no. Sin etiqueta: no sale en recomendaciones (Reels, Feed), y el perfil también puede perderlas, hasta que se añada.
- **ZK usa voz realista de ElevenLabs → lleva la etiqueta en Facebook, Instagram y TikTok.** El dibujo solo no la pediría.
- **TikTok [O/S]:** etiqueta para IA con imagen, audio o video realista. Sin ella: borrado, restringido o etiquetado por ellos.
- **YouTube [O]:** solo si la escena parece real. Animación, guion e ideas con IA: no. Voz sintética sobre un dibujo: no aparece en sus listas; ante la duda, marcarla.
- No se sabe cuánto cambia el alcance la etiqueta; sí que no ponerla cuando toca lo quita.
## Contenido original
- **YouTube [O]:** no paga contenido "en masa, genérico, repetitivo", hecho con plantilla, ni historias con el mismo molde y final. Sí paga series con la misma intro si cada video tiene historia propia. Revisa el canal entero: más vistos, más nuevos, títulos, miniaturas.
- **Facebook [O]:** castiga reusar contenido de OTROS sin mejora real (menos alcance y sin pago) y los duplicados. Lo propio se puede compartir entre páginas propias. Evitar marcas de agua, mayúsculas de más y más de 5 hashtags. Riesgos visibles en Panel profesional → Ayuda.
- **TikTok [O]:** material ajeno sin nada nuevo no entra a Para ti. Prohibidas las herramientas para saltarse sus sistemas.
## Pago
- Facebook: por invitación; reels de 10 s o más [S].
- TikTok: 10.000 seguidores, 100.000 vistas en 30 días, **original y de MÁS de 1 minuto**, y solo en 8 países: EE. UU., Reino Unido, Alemania, Francia, Japón, Corea del Sur, México y Brasil [S].
- YouTube: desde el 1 feb. 2027 suben los requisitos para nuevos; para ganar con Shorts, 10 M de vistas válidas en 90 días [S, confirmar].
## Revisión fija antes de publicar ZK
1. Etiqueta de IA puesta. 2. Historia, inicio y final distintos de los últimos 10. 3. Escenas nuevas (las piezas del kit cambian de color, acción y mundo). 4. Título propio y correcto. 5. Sin marca de agua de otra app. 6. Máximo 5 hashtags. 7. Biblia comprobada.
**Riesgo a vigilar:** "¿Por qué…?" al inicio y "pregúntate" al final en casi todos = parece plantilla. Variarlos.
**SL:** usa escenas de anime y cine ajenas: es el riesgo grande. El usuario en cámara aportando algo nuevo es lo que lo protege.

# Releído el 27 dic. en la página oficial de YouTube (support.google.com/youtube/answer/1311392) [O]
- Pide: "original creation" y "not be mass-produced, generic, repetitive, or manipulative"; hecho para que la gente disfrute o aprenda, no solo para sacar vistas.
- No paga: "templated storylines", misma situación con el mismo final una y otra vez, y "AI-generated content made with generic or unoriginal templates… without adding the creator's original, authentic insights or perspective".
- Sí paga: misma intro y final si el resto cambia, y series donde cada video tiene historia y enfoque propios.
- La IA no está prohibida; tampoco automatizar. Lo que se castiga es que un video se pueda cambiar por otro.
- Revisan el canal entero (tema, más vistos, más nuevos, títulos, miniaturas). La revisión tarda ≈1 mes.
Metricool [O]: la conexión con Claude sirve en cualquier plan; el gratis permite 20 publicaciones al mes (4 diarias = ≈120, hace falta un plan de pago). Facebook ya se puede programar desde la conexión actual, con la etiqueta de IA incluida.

## Metricool: qué puedo hacer con la conexión (comprobado en su ficha técnica, 1 ene. 2027; sin usar todavía)
- Sí: programar en Facebook, Instagram, TikTok y YouTube; texto con #; título (Facebook, TikTok, YouTube); etiquetas de YouTube; primer comentario; portada; hora; Reel de prueba; estadísticas.
- Etiqueta de IA: Instagram `isAiGenerated`, TikTok `isAigc`, YouTube `isAiGeneratedContent`. **Facebook NO tiene ese campo** → Facebook se programa con la conexión actual (`is_ai_generated`), el resto con Metricool.
- El video tiene que estar en un enlace público o en un Google Drive conectado a Metricool.
- Portada aparte en TikTok: solo cuentas Business (la nuestra va dentro del video, no afecta).
- Gratis: ≈20 publicaciones al mes y 1 marca. De pago: desde ≈20–25 USD al mes, 5 marcas (fuentes distintas; confirmar precio y tope antes de pagar).
- 1 ene. 2027: el usuario dice que conectó Facebook, Instagram, TikTok y YouTube de ZK, pero la marca que ve la conexión (blogId 9498243) responde "sin redes conectadas" (probado 2 veces). Formato de publicación por red: regla 79 de `CLAUDE.md`.
- 1 ene. 2027, tras reconectar: **marca buena de ZK en Metricool = blogId 9498471** (label "Zk", zona America/Bogota): Facebook 110175085043097, Instagram `ozpc.7`, TikTok `ozpc7`, YouTube `UCR1xEZ64FIDGObOe4CSrrhw` (@Oscar-p5o8w). La 9498243 era de otra cuenta: no usar.
- Facebook se publica por Composio (`FACEBOOK_PUBLISH_PAGE_REEL`, cuenta facebook_equip-grain, con `is_ai_generated`); IG, TikTok y YouTube por Metricool. El Instagram de Composio es el de SL: NUNCA usarlo para ZK.
- Enlace del video para las redes: archivo en `entrega/` de la rama → raw.githubusercontent.com (el repositorio es público). Cada tanda pesa ≈260 MB: buscar otra vía para el día a día.
- **Primera publicación hecha por mí (1 ene. 2027):** 13:49 ángel · 14:08 reconocerías · 14:23 tocaras · 14:38 morir (hora Colombia). Facebook: 1686373576361281, 1233833219177050, 1091426993971604, 2255131798691300. Metricool: 12 publicaciones (gratis ≈20 al mes).
- Datos que pide Metricool: un post por red (textos distintos); `info` como JSON; YouTube `type:short, madeForKids:false, isAiGeneratedContent:true`; Instagram `type:REEL, isAiGenerated:true`; TikTok exige `title` además del texto e `isAigc:true`. Metricool copia el video a su servidor: tras programar se puede borrar `entrega/`.
