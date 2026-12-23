# SL universo: de la voz a las capturas
1. `edl.py`: tramos de voz por video (corta silencios, corrige palabras mal oídas). 2. `escenas_FECHA.py`: toma por toma. 3. `base.py VIDEO hoja`: revisar encuadres.
4. `subs_FECHA.py` + `python3 subs.py`: subtítulos con el preset. 5. `captura.sh VIDEO seg...`: capturas finales.
6. Con aprobación: `monta.py VIDEO k N` (fondo completo) → `une.sh` → `revisa.py` (tomas coladas) → `mates.py` (recortes) → `render.mjs` (letra) → `mezcla.py` (voz, canción, efectos de `sonido_FECHA.py`) → `cierra.sh VIDEO NOMBRE seg_portada`.
Música: `../mdx.py` + modelo UVR-MDX-NET-Inst_HQ_3 separa al cantante; bajo la voz suena solo el instrumental ahogado y en la pausa entra la canción completa con el coro justo en el título.
Tiempo real 23 dic.: ver `zk/GUIONES_SL_22dic_FINAL.md`.
Filtro: cámara `sl_filtro_v3.cube`; escenas `sl_filtro_v3_escenas.cube` (misma luz, sin volver verde lo amarillo). Fuentes en el Drive del usuario; copia temporal en scratchpad/sl23.
