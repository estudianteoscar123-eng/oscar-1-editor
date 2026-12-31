---
name: retencion-corta
description: Sistema para los primeros 3 segundos, la retención y repetir éxitos en videos cortos, aprendido de 20 videos de creadores (Jenny Hoyos, estudio de 45 canales atascados, creadores de Facebook) y páginas oficiales de Meta (24 dic. 2026), cruzado con los datos propios de ZK. Úsalo SIEMPRE al elegir idea, escribir el inicio o el final, planear continuaciones de un éxito o analizar resultados de ZK (y SL), aunque no se nombre la skill.
---
# Retención corta (transcripciones: zk/referente/shorts/transcripciones.txt)
Manda el dato propio (zk/METODO_VIRAL.md); lo de aquí es consejo de otros, casi todo de YouTube, hasta probarlo en ZK.
## Primeros 3 segundos
1. **Prueba sin sonido:** con el cuadro 1 solo se entiende de qué va. Serviría como miniatura. Máximo 3 elementos, centrado, brillante, fondo limpio.
2. **La acción ya está pasando.** Nada de presentar; empezar con la palabra fuerte, nunca con "Este es…", "Hay…".
3. **Dos líneas:** gancho (≤3 s) + promesa de lo que se verá al final. La promesa puede ir implícita en la pregunta.
4. Palabras de niño de primaria (5.º grado o menos).
4b. **Golpe visual (28 dic., 50 reels medidos):** en 3 s OCURRE algo que se entiende sin sonido; el ser no se va hasta el s 5. Más movimiento no es más retención (relación ≈0). Regla 68, aún en prueba.
## Medio
5. **Mecanismo de avance:** algo que se cuenta o se cierra y dice cuánto falta (sellos, truenos 1–7, cadenas que se rompen).
6. "Pero / por eso", nunca "y luego". Cada pocos segundos una duda nueva antes de cerrar la anterior.
7. La voz cuenta una cosa y la imagen añade otra (dato que no se dice).
8. No hablar más rápido: menos palabras. Tras un dato denso, un respiro sin frenar ("así que…").
## Final
9. Escribir la última línea justo después del gancho. Cumplir la promesa + giro. Al dar la respuesta, terminar: un segundo muerto cuesta 2–3 % de retención.
10. El giro hace que se vuelva a ver. Empalme: regla 49.
## Repetir un éxito
11. Chispa = ≥3× lo normal de la página. Escribir en UNA frase por qué ganó; sacar 10 ideas; hacer 3 continuaciones distintas ANTES de necesitarlas.
12. Se repite la PREGUNTA y la receta, con OTRO ser. No el mismo ser (Leviatán 2 = 5 mil).
13. El siguiente casi siempre cae: no cambiar todo. Medir cada cuánto sale uno bueno (en 45 canales: de 1 de 14 a casi 1 de 4 tras el primer éxito).
14. Si todo está plano tras 20–30 videos, cambiar la receta.
## Meta (oficial)
- Paga por vistas calificadas: no cuentan las de menos de 5 s, las repetidas en la misma sesión ni los videos de menos de 10 s.
- Original = producido por uno mismo. Unir clips de otros, narrar lo que ya se ve o solo poner subtítulos/bordes = no original: menos alcance y posible pérdida de recomendación y pago (afecta a SL; hablarlo cuando toque SL).
- Reels de prueba (Instagram): se muestran a quien no te sigue; datos a las ~24 h; se pueden compartir con todos si van bien. Usarlos para comparar 2 inicios del mismo video cambiando SOLO el inicio.
## Referencias de números (YouTube, no Meta)
Pasan del inicio: ~70 % normal, 80–85 % muy bueno. Retención: ≥90 % en 30–35 s. ZK hoy: 40–48 % pasa 3 s y ≈40 % llega al final.
## Descartado
Comentar con otra cuenta fingiendo ser público, errores a propósito, pedir compartir, copiar videos casi iguales, inventar "puntaje de confianza" del algoritmo.
## No encaja con lo nuestro
"Usa lo que todos conocen" (45 canales): en ZK, Arca y Jacob son conocidos y perdieron. Solo sirve si hay un ser enorme.
## GitHub (24 dic.)
- `references/`: 5 guías de vyralcontent/content-skills (MIT): Reels de prueba, diagnóstico de un fracaso, métricas, tácticas y errores de gancho.
- `tools/atencion/mira.py` (UNISAL, Apache-2.0; instalar con `tools/atencion/instalar.sh`): a dónde va el ojo en los primeros 3 s.
- **Prueba con 20 videos propios (7 ganadores >50 mil, 13 perdedores):** foco de atención, brillo, contraste y zona clara NO los separan (AUC 0,44–0,60). Pista: los ganadores se mueven menos en los 2 primeros segundos (4,4 contra 7,1; en dibujo AUC 0,14, p 0,017 sin corregir por 7 medidas, ≈0,12 corregido). Sirve para detectar un cuadro confuso, NO para predecir vistas.
- **Visto en los 20:** en el cuadro 1 la pregunta no se lee: solo la primera palabra está encendida y el resto casi invisible. Es igual en ganadores y perdedores, así que puede ser parte de por qué todos pierden más de la mitad antes de 3 s. PROBAR: pregunta completa legible desde el cuadro 1, con Reel de prueba.
- Descartados: remotion-bits (genérico, ya lo tenemos), predictores de enganche con modelos grandes (necesitan tarjeta gráfica), base SnapUGC (descarga bloqueada), @remotion/effects (sin probar; lo visual no es lo que falla).
## Medido en los 6 ganadores de ZK (24 dic.; detalle al final de zk/METODO_VIRAL.md)
- Nada de cita, fecha ni ambientación antes del s 15: en 5 de 6 la caída se acelera justo en esa frase. Primero lo impactante; la cita entra después.
- Cierre ≤4 s: la reflexión pierde gente 2–4 veces más rápido que el cuerpo.
- La curva de FB empieza en los que pasan 3 s; por persona pasan 62–72 %, no 45 %.
- (31 dic.: los "s 5" de esta página son el punto 5 de 40 de la gráfica, no segundos; en un video de 60 s es el s 7,5. Ver `zk/ZK_DATOS_25dic.md`.)
- **El segundo 5 separa a los 6 ganadores (85–94 %) de los 6 perdedores (79–83 %).** Los primeros 5 s son UNA sola toma: el mismo ser enorme, la pregunta que termina de caer en el s 4–5 y algo que cambia en él cada segundo. Nada de corte ni frase de relleno al 3. Metas: s 5 ≥ 88, s 12 ≥ 76, final ≥ 55.
## Datos propios de SL, 1.660 reels (25 dic.; detalle en zk/SL_DATOS_25dic.md)
- **Semáforo:** se saltan <50 % Y comparten ≥2,5 % → 62 % pasó de 100 mil. Con salto >60 % casi ninguno. `python3 tools/medir/semaforo.py <salto> <compartidos>`. Es de SL: en ZK falta medirlo.
- Hora, día, brillo, volumen y movimiento no separan ganadores. Predecir por el texto casi no se puede: se prueba con Reel de prueba.
- Gancho de 1–8 palabras; historia o escena antes que explicar a cámara (dato de afuera, solo entre virales).
- **Repetir ganadores:** un guion que ya pasó de 30 mil volvió a pasar de 50 mil el 30–47 % de las veces (normal 3 %); si la primera versión fue floja, 0 de 58. Rehacer con imagen y voz nuevas, nunca resubir. No insistir con lo flojo.
- Temas SL: sí entrenador, Dios, amor/ruptura; no dinero/éxito ni insultos. Público objetivo SIEMPRE: EE. UU. (hoy solo 6 % de SL; México 32 %): subir ese número.
- Ritmo: ≈12 tomas por minuto rinden más que 24 (15.692 videos). ZK usa ≈28: probar menos cortes con más movimiento DENTRO de la toma.
- Antes de publicar no se predice; a las horas sí. Publicar, medir, repetir lo que prende.
- Meta: con clips ajenos, el creador debe salir en pantalla aportando algo nuevo.
