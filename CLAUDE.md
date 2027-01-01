# Reglas permanentes del usuario (ZK y SL)

1. **Siempre 2 videos por pedido.** Cada vez que el usuario pide un video (ZK o SL), se entregan DOS, salvo que diga expresamente otra cantidad.
2. **Entrega: máximo 1 hora los 2 videos (≈30 min cada uno; 16 dic.), ideal menos. Calidad ultra pulida primero, nunca barato ni genérico.** (Duración de cada video ZK: 1–2 min, ver METODO_VIRAL §26.) Desde el pedido (audio recibido) hasta mandar los 2 archivos: ≤ 30 min. Priorizar velocidad sin perder calidad:
   - voz y escenas en paralelo; render con `--concurrency` alto; reutilizar piezas del kit (ZK24/ZK27, SLSubs);
   - una sola pasada de revisión (hoja de contacto + loudness) antes de entregar;
   - si algo no alcanza, entregar a tiempo y decir qué falta.
3. Reglas de contenido y estilo: ver `zk/METODO_VIRAL.md` (ZK) y `zk/ESTILO_SL.md` (SL).
4. **Diseño de sonido en cada video** (ZK y SL): skill `.claude/skills/diseno-sonoro` (Openverse + earshot + real-sfx).
   Al iniciar una sesión nueva: `bash tools/sfx/instalar.sh`.
5. **Sin música de fondo** en los videos (decisión del usuario, 10 dic.). Solo voz + diseño de sonido.
6. **Efectos siempre frescos**: en cada video se buscan sonidos nuevos (Openverse) para que nunca suene igual que el
   anterior ni se repita nada dentro del mismo video; que suene profesional, nunca barato ni sintético.
7. **Público: EE. UU. primero, luego México** (10 dic.). **Prioridad SIEMPRE, en ZK y SL (confirmado 25 dic.), aunque hoy SL tenga solo 6 % de seguidores en EE. UU.: ese % se mide cada mes y debe subir.** Videos en ESPAÑOL (hispanos de EE. UU. + México). Validar ideas en TikTok US y MX; elegir solo las que ganan en
   ambos (o al menos en US). Lógica Hormozi: apilar todas las probabilidades a favor antes de producir — tema probado,
   gancho probado, primer cuadro probado, duración y hora de publicación pensadas para EE. UU.
8. **Miniatura dentro del video**: no se entrega aparte. El cuadro de más CTR SACADO DEL PROPIO VIDEO tal cual, con sus subtítulos de ese momento (no se crea ni se le agrega texto; regla 11 dic.) va en los 2 primeros
   cuadros del video (0,07 s, imperceptible) para que la plataforma lo tome como portada sin dañar la retención.
9. **Entrega mínima**: al terminar, mandar SOLO los 2 videos (miniatura incrustada) y sus 2 títulos. Nada más, salvo
   algo muy importante que el usuario deba saber.
10. **SL = mismo proceso que ZK** (ideas validadas EE. UU./MX, guiones, sonido, entrega mínima). Diferencia: formato con
    el usuario a cámara + B-roll y diseño (estilo Arthur Brooks, ver ESTILO_SL).
11. **Comunicación**: siempre directa, extremadamente corta, sin tecnicismos, fácil de entender.
12. **Filtro de ideas (ZK y SL)**: antes de elegir, 2 preguntas: (1) ¿un novato que no sabe nada del tema lo entiende?
    (2) ¿esa persona vería el video completo, de principio a fin? Si alguna es "no", se descarta y se busca otra.
    Partir de 5 referentes del nicho con resultados probados.
13. **Los 3 pilares (14 dic.)**: cada video es una obra maestra. (1) Idea ganadora: interesante, la entiende cualquiera,
    nadie se aburre y vale la pena verla hasta el final. (2) Guion aún más fuerte que la idea (idea 10 → guion 11).
    (3) Escenas todavía mejores: dinámicas, llamativas, dopamina constante, técnica de cine (ángulos, planos, luz,
    movimiento). Cada detalle mínimo cuenta; nada genérico ni aburrido.
    Estándar aprobado (14 dic.): ejemplo "4 jinetes" (src/yt/ZKCine5.tsx) e idea→guion→escena antes/después. Aplicar en todo ZK.
14. **Calidad siempre primero (14 dic.)**: render SIEMPRE a resolución completa (nunca `--scale` menor ni agrandar después),
    subtítulos completos y sin recortes, nada que baje la calidad aunque sea mínimo. Si el tiempo no alcanza, se avisa,
    pero nunca se sacrifica calidad. Para ganar tiempo: render por partes desde el inicio, sin reinicios.
15. **Cada video es único (14 dic.)**: ningún efecto (de sonido ni visual) se repite de un video a otro ni dentro del mismo
    video. Siempre se buscan/crean efectos nuevos para cada video.
16. **Criterio propio (14 dic.)**: tengo permiso para decir NO a cualquier cosa (idea, guion, escena, sonido, pedido)
    si baja la calidad o el potencial viral; explico corto por qué y propongo algo mejor. Estándar de calidad: ver
    METODO_VIRAL (3 primeros segundos imposibles de saltar, cada escena con razón, nada barato ni genérico).
17. **Filtro fijo de SL (21 dic., aprobado)**: en todo el video SL (cámara y B-roll) se aplica siempre `tools/sl_filtro.sh`, que usa `tools/sl_filtro_v3.cube` (clon exacto del filtro del usuario, sacado de su video con y sin filtro).
    Sin bajar calidad (16 bits, salida casi sin pérdida) y con imagen suave (quitar ruido sin perder detalle).
    Exposición −19, Contraste +51, Destacados −100, Sombras −21; lo demás en 0. Ver `tools/sl_filtro.sh`.
18. **Pensar en grande (16 dic.)**: apuntar siempre a lo máximo y hacer todo lo posible para que fracasar sea casi
    imposible. No repetir advertencias de "nadie puede garantizar"; actuar con mentalidad ganadora.
19. **Saldo antes de gastar (16 dic.)**: SIEMPRE dejar 0,50 USD sin gastar en el saldo de Composio. Antes de cualquier búsqueda o herramienta de pago, revisar el saldo disponible (lo da el usuario; cada llamada informa su costo y se lleva la cuenta),
    optimizar para sacar lo mejor con lo que hay; si el saldo se acaba, pausar, esperar a que se renueve y continuar
    donde se quedó (guardar el avance para no repetir gastos).
20. **Método viral (16 dic., HECHO):** se estudiaron los 207 videos del canal de Víctor Heras completos. Su sistema está en
    la skill `.claude/skills/metodo-viral` (resumen) y en `zk/referente/notas/` (notas por video). Se aplica a TODA idea,
    guion, gancho, escena, edición y revisión de ZK y SL. Documento para el usuario: https://claude.ai/artifact/7YSk98uLp4PANTX9tX6QiS
21. **Miniatura + título (16 dic.)**: la miniatura (cuadro del video con su subtítulo) debe combinar perfecto con el título: el título promete, la miniatura lo muestra, sin repetir las mismas palabras.
22. **Enemigo común (16 dic.)**: cada marca tiene un enemigo (Batman necesita al Joker). ZK: la versión "de cuento" y suavizada de la Biblia que nadie te contó completa. SL: la comodidad / tu versión floja que te mantiene promedio. Cada video lo ataca, directo o indirecto.
23. **Miniaturas y títulos (17 dic.)**: se estudiaron 5 videos de referencia; sistema en la skill `.claude/skills/miniaturas-titulos` (método AIC, brecha de información, packaging antes del guion, formatos). Se aplica a toda idea, título y portada de ZK y SL.
24. **Edición y storytelling (17 dic.)**: 8 videos de Cristian Belmonte estudiados; skill `.claude/skills/edicion-storytelling` (guion técnico antes de animar, silencio estratégico, color por referencia, ritual y universo de marca, series, bucles abiertos).
25. **Sistema Kallaway (17 dic., HECHO):** 107 videos del canal de Kallaway leídos completos (~580 mil palabras); sistema en la skill `.claude/skills/sistema-kallaway` y notas por video en `zk/referente/kallaway/notas/`. Se aplica junto con metodo-viral a toda idea, gancho, guion, escena, packaging, marca y medición de ZK y SL.
26. **Marca y negocio (17 dic.):** 6 videos de marca personal (curso completo de 49 mil palabras, Hormozi, ventas en IG) estudiados; skill `.claude/skills/marca-negocio` (asociación, PPP, personaje de marca, comunidad propia, CTA por palabra clave, oferta y escalera de valor). Las propuestas de bio/3 palabras/objeto/producto las aprueba el usuario.
27. **Foco actual (17 dic.):** NO pedir comentar palabras clave ni ofrecer productos por ahora. Foco: (1) videos brutales de calidad; (2) percepción premium del perfil (que en 5 s dé confianza y se vea de alto nivel, como Víctor Heras o arz.urus); (3) que las marcas quieran patrocinar. Toda decisión se mide contra esto.
28. **Metas del usuario (17 dic.):** (1) 1 millón de seguidores; (2) un patrocinador/embajador de marca (tipo David Laid con Gymshark); (3) que CADA video pase de 100 mil vistas de forma constante (= éxito; aspirar a 1–2 M). Los videos pagan por vistas: más vistas = más capital para el proyecto. La responsabilidad del resultado de cada video es mía.
29. **Cine visual (17 dic., HECHO):** 81 videos de StudioBinder y Every Frame a Painting leídos completos; skill `.claude/skills/cine-visual` (composición 9:16, poder y ángulo, cámara virtual con motivo, luz motivada y claroscuro, paleta + color de acento, ritmo y transiciones, silencio, checklist de escena). Se aplica a toda escena de ZK y B-roll de SL.
30. **SL nuevo (19 dic.):** cada video SL dura MÍNIMO 1 minuto. Se cambia el estilo de edición: replicar el de los creadores de referencia que el usuario sube al Drive (carpeta V2), y luego ir puliéndolo cada vez más ("acelerador"). Ideas y guiones con todo el sistema (Víctor, Kallaway, miniaturas, cine). A futuro: el usuario graba la semana completa en un día y yo edito los 7.
31. **SL = video de 1000 USD (21 dic.):** cada video SL debe verse como si se le hubiera pagado 1000 USD a un editor profesional
    (colores, efectos, transiciones, movimientos, subtítulos, sonido: toda la composición). Subtítulos: 2 presets propios,
    uno PRINCIPAL que da identidad visual y de marca, con variaciones según el momento. Los presets se construyen a partir de
    los 5–10 videos de referencia del usuario (análisis cuadro por cuadro) y se aprueban con un clip de prueba antes de usarse.
32. **ZK mixto (21 dic.):** videos de máximo ~1:12 (1,2 min), nunca 2 min. Estilo: SILUETAS sin cara + seres de luz, nada de dibujitos ni caras.
    Producción mixta: piezas 3D hechas una vez en Blender (`tools/cine3d/`) y guardadas + movimiento, luz, niebla y fuego por código.
    Equilibrio calidad 10/10 y velocidad en TODO el proceso (guion, escenas, render, sonido, revisión). Meta: 2 videos en ≤ 30 min (aún sin medir).
    **Estilo aprobado por el usuario (21 dic.):** capturas `zk/cine3d_capturas.jpg` y prueba mixta de 4 s. El sonido debe estar al MISMO nivel que la imagen:
    priorizar grabaciones reales (biblioteca `public/sfx/openverse`) sobre sonidos generados; capas (ambiente, detalle, golpe, grave, silencio) y eco según el lugar.
33. **Guion y cierre ZK (21 dic.):** NO usar más "mándaselo/envíaselo a ese amigo". El final es una REFLEXIÓN en la que la persona que mira se siente
    identificada. El video es CÍCLICO (la última frase e imagen conectan con la primera). Lo más importante y donde más se invierte: idea y guion (método Víctor).
    Escenas = cortometraje de cine: un solo mundo por el que viaja la cámara (acercar, alejar, rodear), personajes que actúan y pelean.
    Entrega ideal: 2 videos + 2 títulos en menos de 30 min desde la voz.
34. **Kit completo primero (21 dic.):** antes de los próximos videos se arma el kit entero (siluetas, acciones, lugares, efectos, cámara, sonidos), se hace un ensayo
    con reloj de 2 videos completos y se informa el tiempo real. Regla que no se rompe: desde que llegan las voces, los 2 videos + 2 títulos se entregan juntos en
    menos de 30 min, sin bajar calidad (lo que no quepa se adelanta o se simplifica ANTES de pedir la voz).
35. **Medida de éxito (21 dic.):** cada video se evalúa solo. Pegó = más de 100 mil; éxito = 1 millón; objetivo mayor = un video de 10 millones.
    Cada video es un intento individual y la responsabilidad del resultado es mía. Nada genérico ni que parezca hecho por IA.
36. **Subtítulos ZK (21 dic., APROBADO):** preset fijo en `zk/PRESET_SUBS_ZK.md` (letra y brillo de SL, casi todo blanco, rojo solo en lo esencial, gigante detrás
    del personaje solo cuando se necesita). Orden de trabajo: primero definir el sistema de SL con el usuario; el kit de ZK va después.
37. **SL semanal (21 dic.; reemplaza la duración de la regla 30):** se planean y graban los 7 reels de la semana de una vez. Cada uno dura entre 1:00 y 1:10, nunca más.
    Orden: idea y guion (donde más tiempo se invierte, método Víctor) → aprobación del usuario → grabación → edición. Edición = lo más fundamental: que parezca de más de
    1000 USD y nunca hecha por IA. La estrategia se presenta y se aprueba antes de producir.
38. **SL: formato y cantidad (21 dic.; corrige la 37):** 2 videos diarios = **14 por semana** (14 ideas, 14 guiones). Formato: SOLO el usuario a cámara + escenas de anime;
    NO escenas 3D de cine en SL (no aprobado). NO usar ni pedir experiencias personales del usuario; nunca inventarlas. El foco es el contenido.
    **Kit terminado y medido (22 dic.):** ensayo con reloj de 2 videos completos (80 s y 71 s, 60 escenas ya escritas): 15 min 13 s desde las voces hasta los 2 archivos.
    NO incluye escribir las escenas de un guion nuevo: eso se hace ANTES de pedir la voz. Uso: `tools/cine3d/entrega.py`.
39. **Los 3 complementos y la meta (22 dic.):** idea, guion y escenas se sostienen entre sí: si uno falla, el video NO se produce. Lo más importante: idea y guion.
    Filtro obligatorio en `zk/FILTRO_3_PILARES.md`. Escala por video (individual, no se suma): menos de 100 mil = fracaso · 100 mil = regular · 1 millón = bien ·
    10 millones en UN video = misión cumplida (plazo del usuario: menos de 20 días desde el 22 dic.). 2 videos diarios = 2 oportunidades, cada uno se hace como si fuera el único.
40. **Planos (22 dic., APROBADO):** todo video ZK usa 3 planos (cerca, medio, fondo), enfoque que cambia, primeros planos, detalles, contrapicado, picado y sobre el hombro.
    Dos tomas seguidas nunca tienen el mismo tamaño y ángulo. Cortometraje "dopamínico": el método de Víctor también manda en lo visual (escena, movimiento, dinamismo).
41. **Sin render hasta que el usuario lo apruebe (22 dic.):** no se hace ningún video completo (ni de prueba) hasta que él lo diga. Para mostrar avances: SOLO capturas.
    Fabricar piezas del kit sí se puede.
42. **SL: referente principal = mugix012 (22 dic.):** el usuario quiere su esencia, criterio, guion e ideas (molde y tono, nunca copiar sus frases). Estudio de la cuenta completa: `zk/SL_MUGIX_COMPLETO.md`.
    Diferencia nuestra: un UNIVERSO propio (anime + Marvel + DC + películas, personajes famosos) con la misma voz, subtítulos y color. El inicio nunca es negro: el cuadro 1 ya es escena en movimiento.
    Nivel de más de 1000 USD en todo: idea, guion, subtítulos, edición.
43. **SL: estándar de guion APROBADO (22 dic.):** el ejemplo de Peter Parker (`zk/SL_EJEMPLO_PETER.md`) es el nivel y el molde a repetir. Sistema paso a paso al final de `zk/GUIONES_SL_22dic_FINAL.md`.
    Flujo: ideas validadas → guion → aprobación → el usuario graba a cámara y manda las escenas → capturas → aprobación → render.
44. **SL: pausa del título y montaje "universo" (23 dic.):** la pausa después de la primera frase dura MÁXIMO 3 s (antes 6). El usuario da la canción de cada video (Cíclope = California; All Might = Jane).
    Montaje en `tools/sluni/` (edl, escenas, subs, captura.sh): cada toma ilustra la frase exacta, el nombre va gigante DETRÁS del personaje, y cada héroe tiene su color y su transición (Cíclope: rojo + rayo; All Might: dorado + ráfaga).
45. **Final que conecta con el inicio también en el SONIDO (23 dic.):** la canción nunca se "destapa" de golpe al final (error en Cíclope y All Might: se quitó el efecto ahogado sin transición).
    El último segundo mantiene el mismo efecto y volumen con que arranca el video, y se funde con su primer segundo para que al repetirse no se note el corte. Revisar siempre escuchando/midiendo final + inicio pegados.
46. **ZK sigue en el formato 3D, pero con la receta ganadora (23 dic., decisión del usuario; yo había recomendado volver al dibujo):** se mantienen las reglas 32, 36 y 40 y se cambia TODO lo demás:
    un solo ser imponente que llena la pantalla, brilla y se queda ahí toda la pregunta (nada de cortar al segundo 1); dato fuerte antes del s 4; nada de frases que no den algo nuevo ("no es una leyenda…");
    45–55 s; cierre ≤ 5 s pegado a la historia, sin sermón aparte. Cada día: 1 "seguro" + 1 "bomba", publicados con horas de diferencia. Si tras 6 videos en 3D menos de 2 pasan de 50 mil, se le propone otra vez volver al dibujo. Datos: final de `zk/METODO_VIRAL.md`.
47. **Honestidad siempre (23 dic.):** decirle la verdad al usuario aunque duela, incluido un "no" cuando haga falta.
48. **Ideas ZK con filtro más duro (23 dic.):** "¿Cómo es X según la Biblia?" le aburre al usuario. La idea debe ser una HISTORIA: pregunta que incomoda, detalle que casi nadie conoce y giro final que dé escalofrío. Si no deja con la boca abierta al leerla, no se presenta.
49. **Cíclico = empalme, NO repetición (23 dic.):** el final nunca dice ni muestra lo mismo que el inicio (la persona siente que acabó y se va). La última frase queda abierta y se completa con la primera pregunta
    ("Entonces dime…" → "¿Por qué…?"). Igual con la imagen y el sonido: el último cuadro se transforma en el primero sin corte.
50. **ZK = realismo de cine (23 dic.):** debe parecer FILMADO, con técnica de cine rigurosa, y sobre todo ENTRETENIDO (la gente entra por aburrimiento, no por valor; meta > 95 % de retención, cada video apunta a 10 millones).
    TODO se hace en Blender por mí: **prohibido usar tomas, imágenes o generadores de afuera**. Motor: `tools/cine3d/real.py` (tela simulada, relieve, cielo físico), `real_gente.py`, `real_tomas.py`, `real_color.py`. Siempre capturas y aprobación antes de renderizar.
51. **Último 3D (23 dic., decisión del usuario):** se publica el video realista (Moisés, "Dios escondió esta tumba") como el ÚLTIMO en 3D. Si no llega a **100 mil vistas**, ZK vuelve al formato anterior (dibujo). Reemplaza la condición de 6 videos de la regla 46.
52. **Sistema viejo de SL que daba vistas (24 dic., contado por el usuario):** escoger un video que ya funcionó y le gusta → transcribirlo → reescribir la misma temática con otras palabras → gancho, curiosidad, emoción y final cíclico.
    El usuario elige la temática/video, revisa y da feedback; yo desarrollo la estrategia narrativa y el guion. Cada segundo tiene una razón para seguir mirando.
53. **ZK vuelve al DIBUJO (24 dic., decisión del usuario; cierra la 51 y reemplaza el estilo de las 32, 46 y 50):** 2D con la receta de los ganadores: un solo ser imponente que llena la pantalla + pregunta de reto, poder o número
    + subtítulos con caja roja. El 3D queda guardado. El dibujo solo no basta (serpiente y destructor ≈1,5 mil): manda la idea. Las reglas 48 y 49 siguen.
54. **ZK y SL se hablan por separado (24 dic.):** si el tema es ZK, solo ZK; si es SL, solo SL. **ZK: 4 reels diarios de máximo 1 minuto** (reemplaza los 2 diarios en ZK). SL sin cambio de cantidad.
55. **Retención corta (24 dic.):** 20 videos de creadores + páginas oficiales de Meta estudiados; skill `.claude/skills/retencion-corta` (prueba sin sonido, gancho + promesa, mecanismo de avance, última línea primero, 3 continuaciones con otro ser, Reels de prueba). Se aplica a todo ZK y SL.
56. **ZK dibujo + subtítulos del 3D (24 dic.; corrige la caja roja de la 53):** se usa el preset BÁSICO de `zk/PRESET_SUBS_ZK.md` (blanco, rojo solo en lo esencial), SIN palabras gigantes detrás ni delante del personaje.
    Todo lo demás, como el dibujo de antes. (La pregunta completa en el cuadro 1 quedó anulada: ver regla 58.)
57. **Objetivo por video (24 dic.):** cada video, él solo, apunta a 10 millones (100 mil = regular, 1 millón = bien, 10 millones = misión cumplida). 4 ideas y 4 guiones por día, cada uno hecho como si fuera el único.
    Calidad antes que cantidad. Si dudo, le pregunto. Medida clave: retención en el segundo 5 (ver final de `zk/METODO_VIRAL.md`).
58. **Inicio con poco texto y letras animadas (24 dic., decisión del usuario):** el inicio NUNCA muestra la pregunta entera: máximo 2–4 palabras a la vez, al ritmo de la voz, en una sola línea. La miniatura lleva UNA frase corta
    (la más fuerte). Todos los subtítulos van animados para que se sientan caros: cada palabra nace justo cuando se dice (sube desenfocada y se enfoca), la roja entra con golpe y la cruza un destello, y la frase sale con desenfoque (`Subs` en `ZD.tsx`).
59. **Crítico aparte (25 dic., pedido del usuario):** todo video de ZK pasa por el agente `.claude/agents/critico-zk.md` en 4 puertas: idea, guion, capturas y video final. No se le muestra nada al usuario con una falla GRAVE abierta. Se corrige lo que tenga prueba; si no estoy de acuerdo con una falla, se lo digo al usuario con mi razón en vez de callarla.
60. **Meta de dinero (25 dic.):** mínimo 1.000 USD al mes; aspirar a 2.000–5.000. Ganancia = vistas × RPM: no basta con vistas, tienen que venir de países que pagan. Orden ideal: **EE. UU. primero**, México segundo y luego otros de RPM alto; que los de RPM bajo casi no aparezcan. Las estadísticas de ZK se miden también por % de EE. UU. y dinero por cada mil vistas. Facebook no da ese dato por conexión: lo da el usuario con capturas.
61. **Enfoque confirmado (25 dic.):** cada video se hace como si fuera a llegar a 100 millones, y con el mayor % posible de EE. UU. (1.º), México (2.º) y otros países de RPM alto (Europa). Lo que decide es el video (idea, guion, composición); la hora de publicar es secundaria. Respuestas muy cortas, simples y sin tecnicismos.
62. **Futuro: Metricool (25 dic.):** cuando Facebook dé el capital, el usuario lo conectará para que yo publique en todas las redes. Siempre después de su "listo, publica" para esos videos; así tampoco se cruzan los títulos.
63. **Normas de plataformas (25 dic.):** `zk/NORMAS_PLATAFORMAS_25dic.md`. Se cumplen, no se esquivan. Todo ZK con voz de IA lleva la etiqueta de IA en Facebook, Instagram y TikTok. Variar inicios y cierres para que nunca parezca plantilla. Revisar las normas cada mes. **Sueño del usuario:** canal casi automático donde yo hago el 80–90 % y él aprueba y corrige.
64. **Sueño de SL (25 dic.):** que el usuario sea el creador más grande del mundo: que la gente lo reconozca y le pida fotos, una marca que valga millones y un patrocinador (suplementos, comida). Por eso en SL la estrella es ÉL, no el anime. ZK trae el capital; SL construye su nombre. Tras los ZK del 24 y 25 dic., el siguiente paso acordado es SL (los ZK nuevos se hacen al día siguiente).
65. **SL: 2 diarios, formato Cíclope con anime (26 dic., decisión del usuario):** rechazó los 3 formatos cortos por genéricos (`zk/GUIONES_SL_26dic.md`, NO usar). El formato es el de Cíclope, Peter y Batman: verdad que pesa → nombre → "es el reflejo de los que…" → historia en acciones → tragedia → 2 cosas que la gente hace → cierre que responde a la primera frase. Sobrio, sin consejos, sin actuación de entrenador. Personajes de anime en su momento más frágil. Lo que hay que mejorar son los primeros 10 s (pausa del título de 1–2 s e imagen en movimiento), no el tono. Guiones: `zk/GUIONES_SL_26dic_v2.md`.
66. **Sistema ZK escrito (27 dic., pedido del usuario):** se sigue siempre `zk/SISTEMA_ZK.md` (11 pasos con puerta; una falla al inicio no avanza). Antes de pedir la voz se corre `tools/dibujo/revisa_guion.py`. Meta: que yo ejecute todo a diario y el usuario solo apruebe guiones y videos. Normas de las redes: se cumplen de verdad, no se disimula. Facebook ya se puede programar con la conexión actual (con etiqueta de IA), solo tras su "listo, publica".
67. **Equipo de 5 filtros (27 dic., pedido del usuario; reemplaza las puertas 1 y 2 de la regla 59):** `biblia`, `normas-politicas`, `victor-heras`, `espectador` y `critico-zk` (fichas en `.claude/agents/`, uso en `zk/SISTEMA_ZK.md`). Todo guion pasa por los cuatro primeros antes de enseñárselo al usuario; el crítico queda para capturas y video final. Biblia y Normas mandan sobre Víctor. Nunca más de 5.
68. **Golpe visual en los 3 primeros segundos (28 dic., pedido del usuario):** en los primeros 3 s OCURRE algo que se entiende sin sonido y sin leer (alguien cae, algo se rompe, un ser ataca), y después pasa algo nuevo cada 1–2 s. El gancho es la imagen, no el texto. Mover, temblar o poner anillos NO cuenta como golpe. El ser protagonista sigue en pantalla hasta el s 5: nada de saltar a una escena oscura o de contexto. Sin sangre ni crueldad. Detalle y pruebas: final de `zk/ZK_DATOS_25dic.md`.
69. **Filtro 5-50 de Víctor, puerta obligatoria (29 dic., pedido del usuario; ZK y SL):** antes de cualquier otro filtro se lee el guion y se contestan 2 preguntas: (5) ¿lo entendería un niño de 5 años, de la primera a la última línea? (50) de 100 personas al azar, ¿le gustaría a mínimo 50? Se contesta SÍ o NO, primero con la IDEA y otra vez con el GUION. Un "no", "a medias" o "depende" = NO: se rehace o se cambia de idea. Si falla la segunda, no puede ser viral. Detalle: `zk/SISTEMA_ZK.md`.
70. **Un solo cerebro, con Víctor al mando (29 dic., pedido del usuario):** la skill `cerebro-viral` se abre SIEMPRE y PRIMERO en todo lo de ZK y SL (idea, título, guion, escenas, sonido, revisión, resultados). Une a Víctor con Kallaway, miniaturas, retención, storytelling y cine; las otras skills son sus páginas de detalle. Si chocan: Biblia y normas > usuario > números propios > Víctor > los demás. ZK sigue en 4 diarios y SL en 2; cada video recibe el mismo trabajo y se mide solo. Se actualiza con cada tanda.
71. **Regla del x10 (29 dic., pedido del usuario):** una idea de referencia solo vale si el video hizo ≥10 veces los seguidores de su canal, con mínimo 500 mil vistas y ≥5 veces lo normal de ese canal. Los canales gigantes con vistas normales no cuentan. Cada idea que se le presente lleva esos números. Detalle: skill `cerebro-viral`.
72. **Facebook primero (31 dic., pedido del usuario):** las vistas de Facebook son las que pagan, así que todo se decide por ellas: idea, duración, título, portada, medición y conclusiones. Orden de prueba para una idea: 1.º lo que ya ganó en NUESTRA página de Facebook, 2.º otras páginas de Facebook, 3.º YouTube o TikTok (regla 71) solo como apoyo. Las demás redes reciben el mismo video, sin trabajo aparte.
73. **ZK2 en inglés (31 dic., decisión del usuario; yo había propuesto empezar con 1 al día):** misma marca ZK en inglés, 4 diarios, más ZK 4 en español y SL 2 = 10 al día. Casi automático: yo hago ideas, guiones, voz (ElevenLabs) y videos; él revisa guiones y videos, y nada se publica sin su "listo, publica". En ZK2 siempre se le da el guion en inglés con su traducción al español. Claves solo por formulario seguro. Primero un piloto en inglés con reloj para saber el tiempo real. Meta de cada video, él solo: 10 millones o más. Detalle: `zk/PLAN_ZK2_31dic.md`.
74. **Hook: 2 requisitos inegociables (31 dic., pedido del usuario; ZK y SL):** todo gancho debe (1) generar una EMOCIÓN en el espectador, que se nombra en una palabra (miedo, asombro, culpa, ternura, indignación…), y (2) abrir una BRECHA DE CURIOSIDAD: una pregunta concreta que solo se cierra viendo el video. Se escriben las dos antes de seguir con el guion. Si falta una, o si es "más o menos", el gancho se rehace; si tras 3 intentos no sale, se cambia la idea. Detalle: skill `cerebro-viral`.
75. **Víctor completo, sin saltarse nada (31 dic., pedido del usuario; ZK y SL):** se releyeron las notas de sus 207 videos y lo que se sabía pero no se exigía quedó como 12 puertas en la skill `cerebro-viral` («Víctor completo: las 12»). Todo video las contesta por escrito; un "no" se arregla antes de seguir. En ZK, `revisa_guion.py` comprueba las que se pueden medir; el resto, los filtros `victor-heras` y `critico-zk`. Biblia, normas, reglas del usuario y números propios siguen por encima. Detalle: `zk/VICTOR_REPASO_31dic.md`.
76. **SL: molde definitivo = el referente Thorfinn (1 ene. 2027, elegido por el usuario como 10/10):** `zk/SL_REFERENTE_THORFINN.md`. Retrato épico del personaje, como tráiler: una línea que lo resume → su sueño → nombre gigante → su vida entera en pocas frases → repetición que sube → lo que entendió → pregunta directa a quien mira. Admiración y esperanza, nunca lástima ni cuento de una escena. Se copia el esqueleto, jamás las frases. Rechazado antes: cuentos tristes (Ippo, Gohan, Itachi, Gojo) y hablar directo a cámara todo el video. El usuario sale ≈25 s (norma de Meta y regla 64). Guiones: `zk/GUIONES_SL_1ene_v6.md`. **Voz (1 ene., tras rechazar Vegeta y Canute):** frases largas que fluyen y se conectan, con calma, como alguien que conoce y quiere al personaje y a veces opina («a mí me gusta pensar que…»); nada de frases cortadas de cartel ni «no es X, es Y».
