# ZK 23 dic. v2 — ideas TOP (los de zk/GUIONES_ZK_23dic.md: DESCARTADOS por el usuario, "me aburren"). PENDIENTES de aprobación
Criterio nuevo: no describir un ser, contar una HISTORIA con pregunta que incomoda + detalle que casi nadie conoce + giro final que da escalofrío.
## 1. BOMBA · título: Dios escondió esta tumba  (v3: errores corregidos y final que empalma)
¿Por qué el diablo se peleó por un cadáver?
No era cualquier muerto. Era Moisés.
Murió en la cima de un monte, viendo la tierra prometida. Tan cerca… y Dios le dijo: "No vas a entrar."
No hubo funeral. Lo enterró Dios mismo. Y hasta hoy, nadie sabe dónde.
Pero alguien más quería ese cuerpo.
El diablo fue por él. Y enfrente se encontró a Miguel, el jefe de los ángeles.
Y aquí viene lo raro. Miguel no lo atacó. Le dijo cuatro palabras: "El Señor te reprenda."
¿Para qué lo quería? La Biblia no lo dice. Pero mira lo que pasó después.
Más de mil años más tarde, Jesús sube a un monte. Su cara empieza a brillar como el sol.
Y a su lado aparecen dos hombres. Uno es Moisés.
De pie. Hablando con él. En la tierra que nunca pudo pisar.
Lo dieron por acabado. Y Dios todavía no había terminado con él.
Entonces dime…
[EMPALMA con: ¿Por qué el diablo se peleó por un cadáver?]
Imagen: la nube de luz del monte tapa todo; al abrirse ya es el primer cuadro.
## 2. SEGURO · título: El sábado que nadie te contó  (v3)
¿Dónde estuvo Jesús los tres días que estuvo muerto?
Su cuerpo, en la tumba. Él, no.
Afuera, sus amigos lloraban escondidos. La piedra, sellada. Soldados en la puerta. Todos creían que había perdido.
Pero Pedro escribió algo que casi nadie lee.
Jesús fue a una cárcel. No de hombres. De espíritus.
Los que se rebelaron en los días de Noé.
Imagínalo. Siglos de oscuridad… y de pronto, una luz.
¿Y sabes a qué fue? No llegó como preso. Llegó a dar un anuncio.
Y falta lo más fuerte.
Cuando él murió, la tierra tembló y se abrieron otras tumbas.
Y cuando resucitó, esos muertos salieron. Caminaron por Jerusalén. Y mucha gente los vio.
La muerte creyó que se lo había tragado.
No sabía que se estaba tragando la luz.
Y todavía hoy, casi nadie se pregunta…
[EMPALMA con: ¿Dónde estuvo Jesús los tres días que estuvo muerto?]
Imagen: la luz que sale de la tumba llena la pantalla y se apaga dentro de la tumba cerrada (primer cuadro).
# Errores corregidos
- Moisés: "¿De quién la escondía?" hacía creer que Dios la escondió del diablo (la Biblia no lo dice). El final repetía "el diablo peleaba por un cadáver".
- Jesús: las tumbas se abrieron al MORIR y los muertos salieron al RESUCITAR (Mt 27:51-53); se quitó "de hace años" (no lo dice); 1 P 3:19 dice "fue", no "bajó"; "encerrados desde Noé" → "los que se rebelaron en los días de Noé".
- El monte de la transfiguración no tiene nombre en el texto; la tradición lo pone dentro de Israel (Tabor).
# Textos: Judas 9 · Dt 34:1-6 · Mt 17:1-3 // 1 P 3:18-20 · Mt 27:52-53, 62-66 · Jn 20:19
Cuidado: 1 P 3:19 tiene varias lecturas entre cristianos (cuándo y a quién anunció). Va a generar debate; en comentarios no discutir, citar el texto.
# TikTok 23 dic. (mejor · otros)
- Cuerpo de Moisés: 1,42 M ("¿Por qué Dios decidió sepultar a Moisés…?") · 1,09 M (inglés) · 447, 420, 389, 344 mil. Medianas bajas (4–8 mil): pega el que lo cuenta bien.
- Jesús tres días: 583 · 534 · 312 mil. Mediana "bajó al infierno" 30 mil.
- Reserva: Legión y los cerdos (396 y 253 mil; "¿cuántos demonios…?" mediana 34 mil) · dos testigos Ap 11 (1,62 M; el mundo se hace regalos por su muerte) · mano en la pared (601 mil). Floja: bruja de Endor (mediana 0,6 mil).
- Miguel ya mencionó en una línea la disputa por Moisés (18 dic.); aquí es la historia completa y otro final.
# ENTREGADOS 23 dic. (≈24 min desde la aprobación; ≈15 min de escenas desde las voces)
ZK62 `cadaver_moises` 53 s · ZK63 `tres_dias` 52 s. Voces en `tools/cine3d/voces/`. `bucle=True`: sin fundido final; imagen y sonido empalman. Ningún sonido repetido dentro de cada video.
Lección: T('palabra') toma la PRIMERA vez que aparece ("una" caía en "una cárcel" y la luz salía 8 s antes): usar frase única y revisar con el listado de repetidas antes de rendir.
Control a las 24 h (regla 46): > 3 mil FB = vivo; < 1.500 = tema descartado. Van 2 de los 6 videos de prueba en 3D con receta completa.

# ZK62 REALISTA ENTREGADO 23 dic., 23:57 UTC (último 3D, regla 51: si no llega a 100 mil → volver al dibujo)
Título: Dios escondió esta tumba. 53 s. Motor `tools/cine3d/real_*.py`; claves (no guardadas en git) se rehacen con `real_anim.py`. ZK63 "Los tres días": 30 tomas armadas en `real_tomas2.py`, sin renderizar; decidir con el usuario si va en dibujo.
Lección: ~2 min por vista a resolución completa; el video completo costó horas: no sirve para 2 diarios.

# ZK63 REALISTA ENTREGADO 24 dic. (30 min exactos desde el pedido, con escenas ya armadas)
Título: El sábado que nadie te contó. 52 s. Una vista por toma (`real_anim.py ... -uno`, 2 muestras, ~40 s por toma) + acercar/alejar, rayos y luces por código (`real_video.py`); arreglos sueltos con `real_parche.py`.
Los DOS (ZK62 y ZK63) son los últimos en 3D salvo que lleguen a 100 mil (regla 51).
