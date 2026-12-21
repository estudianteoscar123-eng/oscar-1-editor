# Preset de subtítulos SL (21 dic.) — réplica de las 3 referencias del Drive (V2)
Referencias: "La nueva forma de poner subtítulos en CapCut" (r1), "Subtítulos dinámicos" (r2), "Efecto de reflejo" (r3).
Copias en /tmp/claude-0/s/180036947712/scratchpad/subref/ (temporales).

## Los 3 pilares
1. **Tipografía**
   - Sans "heavy" muy apretada: Inter Tight 900 / 800, letter-spacing −0,05 em, interlineado 0,86.
   - Para 1 palabra emocional: serif cursiva (DM Serif Display italic), por ejemplo "enseñar", "reflejo".
2. **Diseño**
   - Cuerpo: 1–3 palabras, blanco, pequeño (≈62 px), sombra suave oscura.
   - Momento clave: composición apilada.
     - Palabras chicas (≈70 px) arriba-izquierda y abajo-derecha.
     - Palabra grande (150–190 px) en el centro, en BLANCO o ROJO #E3121B con resplandor rojo.
     - Opcional: 1 palabra en serif cursiva blanca abajo a la derecha.
   - Bloque "justificado": las palabras chicas cuelgan a los lados de la grande ("te voy / a AHORRAR / días en").
3. **Posición**
   - En el espacio vacío de la toma, nunca sobre la cara: tercio superior si la cabeza está abajo; pecho si la cara está arriba.
   - Cambia de lugar según la toma.

## Animaciones (r2 las nombra)
- Desenfoque ascendente de entrada: blur 10→0 px y +30→0 px en ≈0,3 s.
- Deslizar hacia la derecha.
- Mini zoom.
- Destello rojo circular como transición.

## Medición cuadro por cuadro (21 dic.) — r1 a 60 fps, r2/r3 a 24 fps
- **r1 (cuerpo y bloques):** SIN animación. Cada palabra aparece de golpe, en 1 cuadro, cuando se dice, y el bloque se va armando palabra por palabra ("te voy" → "a" → "ahorrar" → "días en" → "capcut"). Las palabras grandes entran igual de seco.
- **r3, "Hoy te":** entra grande y desenfocada y se encoge hasta su tamaño; desenfoque ≈16 px → 0, escala 1,45 → 1, en 4 cuadros (0,17 s).
- **r3, palabra roja clave ("te voy a", "efecto de", "Capcut"):** crece desde 30 % → 100 % en 4 cuadros (0,17 s), con curva que frena al final. Lleva resplandor rojo fuerte.
- **r3, serif cursiva ("enseñar", "reflejo"):** aparece desenfocada y transparente → nítida en 2 cuadros.
- **r2, palabra roja ("utiliza", "nivel"):** sube desde ≈150 px más abajo, con desenfoque ≈24 px → 0 y escala 1,12 → 1, en 5–6 cuadros (0,25 s).
- **r2, palabra blanca chica ("al siguiente", "un mejor"):** se desliza desde la izquierda ≈140 px con desenfoque de movimiento, en 2–4 cuadros.
- **Cambio de bloque:** corte seco (el bloque anterior desaparece entero y en el cuadro siguiente empieza el nuevo).
- **Nunca usar el resaltado amarillo tipo karaoke:** r2 lo muestra como el ejemplo de lo que NO hay que hacer.

## Valores finales del preset (21 dic.)
- **Letra:** Inter, la gemela libre de la letra del iPhone que usan las referencias.
  - Chica: 800, ≈68–78 px, espaciado −0,035 em.
  - Grande blanca: 800, ≈150 px, espaciado −0,045 em.
  - Grande roja: 900, 148–190 px.
- **Rojo:** #E8141C, con resplandor de 3 capas (14 px al 95 %, 38 px al 75 %, 80 px al 45 %).
- **Serif cursiva:** DM Serif Display italic, blanca, con brillo suave.
- **Sombras:** suaves y oscuras, sin bordes.

## Brillo medido píxel por píxel (21 dic.) — reemplaza los valores anteriores
- **Rojo:** color #D00A0E. Resplandor de 3 capas, sin desplazamiento: 6 px al 100 % · 60 px al 35 % · 220 px al 50 %, todas en rgb(220,12,18).
  - Error frente a la referencia: 2 sobre 94 en la curva de brillo.
- **Blanco** (#F4F3F6): halo OSCURO suave, sombra de 42 px negra al 30 %, sin desplazamiento. No lleva brillo blanco.
  - Error: 2,2.
- **Espaciado:** −0,058 em en las palabras chicas (Inter 800) y −0,068 em en la roja (Inter 900).
- **Serif:** Playfair Display 700 italic, más gruesa, como "reflejo".

## Posición de subtítulos (21 dic.) — cuadrícula y zona segura
Fuentes: guías de zonas seguras de TikTok, Reels, Shorts y Facebook, y estudios de mirada sobre subtítulos (ver chat).
- **Zona segura común (1080×1920):** x 60–960, y 220–1500.
  - Arriba, los 220 px son del perfil.
  - Abajo, desde 1500 están la descripción y el audio (Reels/Facebook).
  - Derecha, desde 960 están los botones (TikTok).
  - Nada de texto fuera de esa caja.
- **Centro horizontal del texto:** x ≈ 510 (centro de la zona segura, un poco a la izquierda del centro real).
- **Primer plano (cara grande):**
  - Los subtítulos van en la franja entre la barbilla + 40 px e y = 1500. Máximo 2 filas.
  - Nunca encima de ojos ni boca.
  - El texto cerca de la cara se lee sin que el ojo "viaje"; la mirada vuelve sola a la cara.
- **Plano medio (cara en el tercio de arriba):** el bloque va a la altura del pecho, y ≈ 900–1400 (como la referencia r1).
- **B-roll o fondo vacío:** el bloque va en el espacio negativo más grande DENTRO de la zona segura (como r3: tercio de arriba).
- **Zooms de corte:** se anclan arriba (origen 50 % 15 %) y llegan como máximo a ×1,10, para que la barbilla no invada la franja del texto.
- **Grabación (lo que más sube la nota):** cámara un poco más lejos y los ojos sobre la línea del tercio superior (y ≈ 640). Así queda espacio limpio para bloques grandes, como en las referencias.
- **Corrección "esencia" (21 dic.):**
  - Las palabras grandes NO se achican para caber; el bloque se compacta con líneas casi tocándose.
  - Escalonado: las chicas cuelgan a los lados de la grande.
  - El bloque se pega justo debajo de la cara, sobre el pecho oscuro, dentro de la zona segura.

## Color según el anime (21 dic., idea del usuario)
El color de acento de las palabras clave cambia según el anime del video. Letra, efectos y animación NO cambian.
| Anime / personaje | Color | Resplandor RGB |
|---|---|---|
| Rock Lee (Naruto) | verde #1FC24E | 30,200,80 |
| Naruto | naranja #FF7A12 | 255,120,20 |
| Blue Lock | aguamarina #14D2C4 (o azul oscuro) | 20,210,196 |
| Hajime no Ippo / Kamogawa | rojo #D00A0E | 220,12,18 |
| Vegeta (Dragon Ball) | azul #1F6BFF | 40,110,255 |
| Vinland Saga / dorado | oro #F0B429 | 245,180,40 |
Se pasa al componente como `acc:{c, g}`. Anime nuevo = elegir el color dominante del personaje.

## Las 12 variantes de posición del preset (zk/subs_variantes.jpg)
1. **Cuerpo:** 1–3 palabras chicas bajo la barbilla.
2. **Escalera:** chica arriba-izq · GRANDE color · serif abajo-der.
3. **Lateral:** palabra chica pegada a la grande en la misma línea, más una chica abajo-der.
4. **Torre:** columna alineada a la derecha al lado de la cabeza (en tomas con espacio a un lado).
5. **Impacto:** chica + 1 palabra de color enorme (≈240 px).
6. **Doble grande:** dos palabras grandes (blanca + color) escalonadas.
7. **Marco:** chica arriba-izq · GRANDE centro · chica abajo-der (en el tercio de arriba, en B-roll).
8. **Serif protagonista:** chica + palabra serif cursiva grande.
9. **Número:** número gigante de color + 2 líneas chicas al lado.
10. **Pregunta:** "¿y si" chica · GRANDE blanca · GRANDE color con "?".
11. **Palabra única:** una sola palabra de color, enorme, con punto final.
12. **Diagonal:** palabras chicas en escalera hasta una GRANDE de color.
- Regla de uso: no repetir la misma variante en dos bloques seguidos. El cuerpo (1) es la base; las demás van en momentos clave.

## Catálogo completo: 30 variantes de posición y dinamismo (21 dic., en rojo, solo toma a cámara)
Imágenes: zk/subs_catalogo_1.jpg, zk/subs_catalogo_2.jpg y zk/subs_catalogo_3.jpg. Posiciones exactas: zk/preset_catalogo.html.
1. Cuerpo
2. Cuerpo doble
3. Escalera
4. Escalera inversa
5. Lateral
6. Lateral derecha
7. Impacto
8. Impacto abajo
9. Doble grande
10. Doble inverso
11. Marco
12. Serif protagonista
13. Sándwich serif
14. Número
15. Número derecha
16. Pregunta
17. Palabra única
18. Palabra única izquierda
19. Diagonal bajada
20. Diagonal subida
21. Torre izquierda
22. Torre derecha
23. Contraste
24. Lista
25. Arriba de la cabeza
26. Cita
27. Puente
28. Tachado
29. Eco
30. Dividido

## Cursiva oficial (21 dic.): Rowan Semibold Italic (Fontshare). Reemplaza a Playfair, que no le gustó al usuario. Archivo: public/fonts/rowan-semibold-italic.woff2

## Catálogo ampliado a 40 variantes (21 dic., con Rowan)
31. Serif + cifra
32. Envoltura
33. Pregunta serif
34. Firma
35. Bloque justificado
36. Rojo + serif
37. Mini y gigante
38. Escalón triple
39. Antes / ahora
40. Regla

Imágenes: zk/subs_catalogo_1.jpg a zk/subs_catalogo_4.jpg.
Techo útil: unas 40–50 composiciones de verdad distintas. Más allá, son repeticiones con otra palabra. La variedad infinita sale de combinar cada composición con las 6 animaciones, el color del anime y el tipo de toma (cara, plano medio, B-roll).
- **Siempre creativos (21 dic.):** en cada video SL se juega con los subtítulos. Se combinan las 40 variantes, las 6 animaciones, el color del anime y la toma, sin repetir bloques seguidos ni hacerlo igual que en el video anterior.
