# Estilo nuevo de escenas ZK — análisis de 27 videos de referencia (Drive V2, 21 dic.)
Todos 720×1280, 30 fps (no traen 60), 54–100 s. Mismo formato de creador ("un cristiano inquieto" y cuentas hermanas de ciencia/series).
Favoritos del usuario: los 9 últimos (01–09): Horno de fuego, Abismo, Josué y el sol, Jesús vuelve, Matusalén 969, 185.000, Batalla final, Adán y Eva, 3 días de Jesús.

## Lo que hacen (medido)
- Movimiento constante: mediana de cambio por cuadro 2,6–4,4 (nuestro Egipto 0,8; Serpiente 1,6). Solo 2–8 % de cuadros quietos (Egipto 27 %).
- Pocos cortes duros (1–12 por video): UNA escena que evoluciona (cámara que avanza, cosas que entran, números que suben) en vez de saltar.
- Ilustración vectorial RICA: personajes con cara, barba, túnicas de colores, multitudes; fondos con textura (ladrillo, telas, nubes), atardeceres morados/naranja, luz volumétrica, bokeh. Variante B: siluetas oscuras con borde de luz (02, 07, 09) = lo que más se parece a lo nuestro.
- Cada palabra clave se VE: números gigantes (969, ×7, 5 meses, 27 m), etiquetas con nombres bajo los personajes, rollo con la cita y el versículo, relojes/medidores, globo terráqueo.
- Puente al presente: "año 2026, celular en la mano", persona moderna en la ciudad mirando el cielo.
- Subtítulos pequeños arriba (≈18 % de alto), 1–6 palabras, palabra clave con caja azul.
- Guion: "¿Sabías que…?" / "¿Qué pasaría si…?" / "¿Cómo será…?" + dato imposible en la 1.ª frase; cierre con frase-moraleja + "Envíaselo a ese amigo que [cree X / está pasando por Y]".

## Cómo lo aplicamos
1. Kit de personajes ilustrados (cara, barba, túnica de color, gestos) + multitudes + fondos con textura y atardecer.
2. Escenas que evolucionan (cámara continua) con algo nuevo cada 1–2 s; nunca un cuadro quieto.
3. Infografía integrada: números grandes, etiquetas, rollo con versículo.
4. Puente al presente en cada video.
5. CTA "Envíaselo a ese amigo que…" con un tipo de persona concreto (ya lo usamos; afinarlo).
Antes de producir: captura de prueba aprobada por el usuario.

## CORRECCIÓN (21 dic., usuario): NADA de caras ni personajes de colores
La prueba ilustrada con caras fue rechazada ("asqueroso"). Regla: SILUETAS oscuras sin cara + seres de luz; cada video debe verse de más de 1000 USD.
Camino nuevo: escenas 3D reales con Blender (`tools/cine3d/`, bpy desde PyPI): luz volumétrica, niebla, telas con pliegues, agua, fuego y alas de plumas.
Acabado con `grade.py` (bloom, contraste, viñeta, grano). Pendiente de aprobación con capturas (mar abierto, destructor, ángel).
Instalar: python3.13 -m venv + pip install bpy (sin sudo).

## Medido (21 dic., 4 núcleos, sin GPU)
- Blender completo 1080×1920: mar 279 s, destructor 297 s, ángel 359 s por imagen.
- Motor mixto (`motor.py` + piezas horneadas en `piezas/`): 120 cuadros en 28,6 s (carga incluida). Dos videos de 72 s (4.320 cuadros) ≈ 15–18 min de render (proyección).
- Blender solo para: piezas nuevas y 2–3 cuadros clave por video, hechos ANTES de que llegue la voz.
