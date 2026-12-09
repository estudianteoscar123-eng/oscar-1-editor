# Reglas permanentes del usuario (ZK y SL)

1. **Siempre 2 videos por pedido.** Cada vez que el usuario pide un video (ZK o SL), se entregan DOS, salvo que diga expresamente otra cantidad.
2. **Entrega en máximo 15 minutos.** (Duración de cada video ZK: 1–2 min, ver METODO_VIRAL §26.) Desde el pedido hasta mandar los archivos: ≤ 15 min. Priorizar velocidad sin perder calidad:
   - voz y escenas en paralelo; render con `--concurrency` alto; reutilizar piezas del kit (ZK24/ZK27, SLSubs);
   - una sola pasada de revisión (hoja de contacto + loudness) antes de entregar;
   - si algo no alcanza, entregar a tiempo y decir qué falta.
3. Reglas de contenido y estilo: ver `zk/METODO_VIRAL.md` (ZK) y `zk/ESTILO_SL.md` (SL).
4. **Diseño de sonido en cada video** (ZK y SL): skill `.claude/skills/diseno-sonoro` (Openverse + earshot + real-sfx).
   Al iniciar una sesión nueva: `bash tools/sfx/instalar.sh`.
