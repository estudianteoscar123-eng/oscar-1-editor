---
name: diseno-sonoro
description: Diseño de sonido para TODOS los videos ZK y SL (Remotion). Une tres fuentes en un solo flujo — Openverse (grabaciones reales CC0 vía el sandbox de Composio), earshot (efectos generados por código, aprendidos de grabaciones de dominio público) y real-sfx de Clipwing (elegir, colocar en el cuadro exacto, nivelar por rol, proteger la voz y autocriticar). Úsala siempre que se haga, rehaga o corrija un video, o cuando el usuario pida efectos de sonido, SFX, foley, ambiente, "que suene a cine", "se siente vacío", whoosh, golpes, impactos o risers, aunque no nombre la skill.
---

# diseno-sonoro: el sonido es el 50 % del video

Regla del usuario (9 dic.): cada video lleva diseño de sonido. Voz al frente, música ahogada, y debajo una capa de
efectos y ambiente que hace que la imagen se sienta viva. Sin efectos el video se siente vacío, aunque la imagen sea buena.

## 0. Preparar (el contenedor es efímero)
```
bash tools/sfx/instalar.sh          # earshot + real-sfx (commit fijado) + config + índice. Idempotente.
```
- Librería del proyecto (se versiona en git): `video-editor/public/sfx/openverse/` (reales CC0 + `credits.json` con
  autor, licencia y enlace de cada archivo) y `video-editor/public/sfx/earshot/` (generados).
- Motores: `/home/user/tools/sfxvenv/bin/earshot`, `/home/user/tools/real-sfx/scripts/*.py`
  (correr con `/home/user/tools/sfxvenv/bin/python`, desde `/home/user/tools/real-sfx`).

## 1. De dónde sale cada sonido (en este orden)
1. **Real primero: Openverse.** El proxy local bloquea `api.openverse.org`; se usa el sandbox remoto de Composio:
   pega `tools/sfx/openverse_workbench.py` en `COMPOSIO_REMOTE_WORKBENCH` (session `team`), cambia `Q`
   (`{"rol": "búsqueda en inglés"}`), y en local `bash tools/sfx/traer.sh "<URL que imprime>"`. Solo licencia CC0.
   Coste: fracciones de centavo; dilo al usuario.
2. **Lo que Openverse no tiene: earshot.** `earshot make "a heavy dark whoosh" -o public/sfx/earshot/x.wav`
   (pide en inglés: la cosa primero, luego adjetivos: "bigger, darker, drier"; `--dur`, `--events`, `also:` da
   alternativas con `--sound ID`). Lo que ni el catálogo tiene: `earshot build "..."` (arma el sonido con partes).
   Después: convertir a mp3 192k y reindexar (`scripts/build_index.py`).
3. **Elegir mirando, no adivinando** (real-sfx):
   `scripts/search.py --role whoosh --says "dark heavy" --max-dur 1.5 --paths` (roles: whoosh, hit, riser, foley,
   ambience, coin, water, glass, sub_drop…). Los nombres de archivo mienten: mira etiquetas, duración audible y ataque.

## Regla del usuario (10 dic.): nada repetido, nada barato
- **Ningún archivo se repite dentro del mismo video** (ni con otro pitch o recorte). Si falta variedad, se buscan más
  grabaciones en Openverse antes de mezclar.
- **Los momentos importantes van con grabaciones REALES** (Openverse). earshot solo de relleno o capa, nunca como el
  sonido protagonista. Si algo suena sintético, de "IA" o de banco barato, se cambia.
- Verificar con los oídos (`earshot realness`) los sonidos protagonistas antes de mezclar.

## 2. Los eventos salen del código de la escena (no del análisis de cuadros)
En Remotion sabemos en qué cuadro pasa cada cosa. Por cada escena escribe `work/events.json` con el tiempo en
segundos del render final (cuadro / 30):
```
[{"t":0.00,"type":"ambience","id":ID_VIENTO,"len":5},     {"t":0.10,"type":"whoosh","len":1.0},
 {"t":1.20,"type":"hit","g":1.2},                           {"t":2.8,"type":"riser","len":1.4},
 {"t":4.2,"type":"impact"}]
```
Qué sonorizar (ZK, estilo cine):
- **Cada acción visible tiene su sonido**: metal (cuchillo, espada), monedas, pasos, cadenas, fuego, puerta, golpe,
  piedra que se agrieta. El sonido nace en el cuadro donde EMPIEZA la acción.
- **Movimiento de cámara grande** = whoosh largo y oscuro; revelación = golpe grave (hit + sub, máximo 3 capas).
- **Antes del clímax o del giro "Pero…"** = riser que termina justo en el golpe; después del golpe, 0,3 s de casi silencio.
- **Ambiente continuo de la locación** (viento, fuego, multitud, lluvia) a −24…−30 dB bajo la voz, todo el video,
  cambiando cuando cambia el mundo.
- Gancho: un sonido en los primeros 0,5 s. Luego algo nuevo cada 2–4 s. Nunca el mismo archivo 5 veces seguidas;
  no un golpe en cada corte (los fuertes, máximo un tercio).

## 3. Colocar, nivelar y mezclar (real-sfx)
```
cd /home/user/tools/real-sfx; P=/home/user/tools/sfxvenv/bin/python
$P scripts/from_cues.py work/events.json --video RENDER.mp4 --out work/cues.json --ui library
$P scripts/mix.py work/cues.json --out result/video_sfx.mp4 --voice-safe --plan     # revisar, luego sin --plan
$P scripts/mix.py work/cues.json --out result/video_sfx.mp4 --voice-safe --voice-depth light --target-lufs -9
```
- `--voice-safe --voice-depth light`: los efectos se apartan de la voz sin desaparecer (normal les quita ~12 dB y casi no se oyen) (la voz siempre al frente). La música ya va ahogada en el render.
- Editar sin rehacer todo: `scripts/sheet.py show|set|gain|drop|shift work/cues.json` (ej. `set --at 1.2 id=62
  gain_db=-3`). Elegir un archivo concreto: `"id": N` en el evento.
- Salida: MP4 nuevo + pista WAV de efectos aparte. Luego el master de siempre (−9 LUFS, TP −1).

## 4. Autocrítica obligatoria antes de entregar
**Oídos** (`/home/user/tools/earsvenv/bin/earshot`, modelos CLAP + AST): `earshot describe ARCHIVO` (qué es, medidas),
`earshot match ARCHIVO "coins dropping"` (cuánto encaja), `earshot timeline VIDEO.mp4` (qué suena segundo a segundo),
`earshot realness ARCHIVO` (real o sintético). Úsalos para comprobar cada sonido elegido y la mezcla final.
```
$P scripts/verify.py   result/video_sfx_resolved_cues.json result/video_sfx_sfx_track.wav
$P scripts/critique.py result/video_sfx_resolved_cues.json result/video_sfx_sfx_track.wav
```
Arreglar los 3 peores (sync, audibilidad bajo la voz, variedad), repetir. **No puedo oír**: digo qué medí y le pido
al usuario que escuche los 3–5 momentos que imprime la lista de escucha (con auriculares y una vez en el altavoz del
celular). Nunca decir "suena bien" sin eso.

## 5. Créditos
CC0 no exige atribución, pero `credits.json` guarda autor y enlace de cada grabación. Nada de CTA ni marcas de agua.
