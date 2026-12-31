# SISTEMA ZK · de la idea a la publicación (27 dic. 2026)
Principio: **una falla al inicio se paga al final.** Por eso cada paso tiene una puerta; si no pasa, NO avanza al siguiente. Mejor 3 videos buenos que 4 con uno de relleno.

| # | Paso | Puerta (no pasa si…) | Quién | Estado |
|---|---|---|---|---|
| 1 | Medir lo publicado hace 24 h o más | no se leyeron los datos nuevos | yo | listo |
| 2 | ≈25 ideas → 4 | no la entiende un novato; repite tema de los últimos 30 días; la Biblia no lo sostiene; no se parece en nada a lo que ya pegó | yo + crítico | listo |
| 3 | Guion | `revisa_guion.py` en ROJO; el título se contesta antes de la mitad; sin golpe visual escrito segundo a segundo (0 a 5, regla 68); relato ya usado en 30 días; falla GRAVE | yo + crítico | listo |
| 4 | **Aprobación del usuario** | no dijo que sí | usuario | listo |
| 5 | Voz | palabra mal dicha, no coincide con el guion, tono plano | yo (hoy: usuario) | falta conectar ElevenLabs |
| 6 | Escenas nuevas | capturas con falla GRAVE; sin sonido se entiende otra cosa | yo + crítico | listo |
| 7 | Render, sonido, montaje | duración distinta de la voz; nivel o portada mal | yo | listo |
| 8 | Video final | falla GRAVE | crítico | listo |
| 9 | **"Listo, publica"** | no lo dijo | usuario | listo |
| 10 | Publicar | título cruzado; falta la etiqueta de IA; más de 5 hashtags | yo | Facebook: posible ya; otras redes: Metricool |
| 11 | Aprender | no se anotó qué funcionó | yo | listo |

## Normas para no ser "contenido en masa" (cumplir de verdad, no disimular)
1. Cada video: historia, personaje, mundo, color y sonidos propios. Si se puede cambiar por otro sin que se note, no sale.
2. En cada tanda de 4: abrir con pregunta está bien (es lo que gana en nuestra página), pero 4 preguntas distintas; ninguno repite cierre; 4 moldes distintos (duelo, secreto, contraste, descubrimiento, cuenta atrás, viaje).
3. Aporte propio en todos: algo que casi nadie cuenta, y decir con honestidad qué dice la Biblia y qué no.
4. Texto bíblico comprobado con el capítulo entero. Lo que es deducción se dice como deducción.
5. Etiqueta de IA siempre en Facebook, Instagram y TikTok.
6. Nada ajeno: ni imágenes, ni tomas, ni voces copiadas de alguien.
7. Sin miedo barato, sin promesas falsas, sin culpar a quien sufre.
8. Normas releídas en las páginas oficiales el día 1 de cada mes.

## Frenos de la automatización
- Dos fallas GRAVES seguidas en el mismo paso, o una herramienta caída → paro y aviso. Nunca se publica "lo que haya".
- Nada se publica sin "listo, publica" para ese video.
- Si 8 videos seguidos quedan por debajo de 25 mil a las 72 h → se para la producción un día y se revisa la estrategia.
- Las claves van solo en el formulario seguro; nunca en el chat ni en archivos.

## Etapas
A (ahora): el usuario aprueba guiones y videos. B: voz automática. C: programo en Facebook tras su sí. D: tarea diaria que deja los 4 guiones listos cada mañana. E: resto de redes con Metricool. Cada etapa empieza cuando la anterior lleva 5 días sin errores.

## El equipo de filtros (27 dic.; 5 como máximo, fichas en `.claude/agents/`)
| Filtro | Mira | Cuándo | Poder |
|---|---|---|---|
| **biblia** | cada frase contra el capítulo entero | guion y tomas iniciales | VETO |
| **normas-politicas** | plataformas, repetición, sensible, publicación | guion y antes de publicar | VETO |
| **victor-heras** | 8 criterios de viralidad, pasa con 9 o más en todos | idea, título y guion | VETO sobre el guion; cede ante los dos de arriba |
| **espectador** | a ciegas: dónde se va y qué no entiende | guion y video final | avisa; NO predice (prueba del 27 dic.: su orden de 10 guiones de resultado conocido no acertó más que el azar) |
| **critico-zk** | dibujo, letras, sonido, montaje | capturas y video final (ya no idea ni guion) | VETO |
**Para gastar poco:** los del guion corren a la vez (≈1,5 min por vuelta), máximo 2 vueltas y luego se decide. Nada de repetir trabajo entre filtros. Medir y buscar ideas no necesita agente: lo hago yo con los datos.
**Se evalúan ellos también:** cada 2 semanas se compara la nota de Víctor con las vistas a 72 h. Si no aciertan, se cambia la ficha.

## Puerta 5-50 (29 dic., pedido del usuario; va ANTES de los otros filtros, en la idea y en el guion)
Fuente: Víctor, `zk/referente/notas/g08.md` y `g02.md`. Los dos SÍ, o no avanza.
1. **5 años:** el guion se cuenta en 3 frases con palabras de niño. Se marca cada línea que un niño no entendería (parábola, visión, idioma original, una idea abstracta, tres ideas juntas). Una línea marcada = se reescribe. Si lo que no se entiende es la RESPUESTA, se rehace el guion.
2. **50 de 100:** 100 personas de la calle, de cualquier edad, muchas sin fe ni interés en la Biblia. ¿Mínimo 50 querrían verlo? Si solo le importa a quien ya cree, es NO y se cambia la idea.
3. Contesta primero el filtro `victor-heras`; la primera pregunta la comprueba `espectador` a ciegas: cuenta con sus palabras qué entendió. Si no acierta la respuesta del video, la primera es NO.
4. Es una opinión, no una medida: la nota se guarda antes de publicar y se compara con los números a las 72 h.

## Paso 2 en detalle: cuándo una idea está COMPROBADA (3 pruebas; hacen falta las 3)
1. **Familia ganadora propia:** el protagonista es de los que ya pasaron de 100 mil aquí (Dios, el diablo o Lucifer, Jesús, los ángeles, la bestia más temida).
2. **La gente lo pregunta:** la frase aparece en las sugerencias del buscador en español (EE. UU. o México), y el título usa esas palabras.
3. **Ya funcionó afuera:** al menos 1 video corto en español de más de 1 millón con esa misma pregunta, y mejor si es de un canal pequeño.
Escala por video, sin sumar: 100 mil regular · 1 millón bien · 10 millones excelente. Orden de importancia: idea → guion → escenas; si una falla, el video no sale.
Ninguna prueba garantiza vistas: las tres se comparan con lo que pasa de verdad y se corrigen cada 2 semanas.

**Puerta del hook (regla 74):** cada guion entregado lleva escritas su emoción (una palabra) y su brecha (la pregunta abierta). Sin las dos no avanza al paso 4.

**Puerta Víctor completo (regla 75):** la lista de 12 está en la skill `cerebro-viral`. Cada guion lleva además `La verían porque:`, `Ganchos probados:` (4, separados por |), `Caída:` y `Para compartir:`; sin eso `revisa_guion.py` da ROJO.
