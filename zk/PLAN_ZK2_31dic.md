# ZK2 (inglés) · idea del usuario, 31 dic. 2026. DECIDIDO: 4 diarios desde el inicio, tras un piloto medido
Meta de ZK: dinero y viralidad constante. Quiere una marca igual en inglés (4 + 4 diarios) + SL 2; conectar Metricool (publicar) y ElevenLabs (voces).
Mi propuesta: decidir tras la prueba de 8 (3 ene.). Empezar con los GANADORES en inglés, 1 al día, en página nueva propia; subir si pegan.
- El inglés no es solo cambiar la voz: las escenas van atadas a cada palabra, hay que reajustar tiempos y letras. Estimado, sin medir: +30–40 min por 4.
- Los ganadores del 24 dic. en adelante tienen escenas guardadas (ZD1+); los más viejos hay que comprobarlos.
- Caracteres: ≈670 por video. 8 al día ≈160 mil al mes; 5 al día ≈100 mil. ElevenLabs (oficial): Creator 22 USD = 121 mil créditos; Pro 99 USD = 600 mil. Costo por letra de la voz v4: sin confirmar.
- Metricool: conexión MCP incluso gratis (20 publicaciones al mes); la API pide plan Advanced. Precio sin confirmar.
- Facebook: monetización por invitación y por página; la nueva empieza de cero. Lo propio entre páginas propias está permitido; duplicados, no.

Tiempo diario estimado (solo ZK está medido, 1 h 40 min): ZK2 ≈50–60 min · SL ≈1 h · total ≈3,5–4 h mías, ≈30–40 min de él más grabar SL.
Falta: página en inglés, clave de ElevenLabs, elegir voz en inglés, plan que alcance (≈160 mil letras al mes).

## ElevenLabs conectado por Composio (2 ene. 2027, comprobado)
- Cuenta `elevenlabs_welf-hank`. Funciona: lista modelos y voces. Voz de ZK = `htFfPSZGJwjBv1CL0aMD` ("Antonio - Confident, Gentle and Clear", 344.506 usos). Modelo `eleven_v4`, estabilidad 0,5 (Natural), similitud 0,5 (captura del usuario). Cuesta 1 crédito por letra.
- **Bloqueado: la cuenta es GRATIS y ElevenLabs no deja usar voces de la biblioteca por la conexión ("paid_plan_required").** No se generó nada ni se gastaron créditos. MP3 de 192 pide plan Creator; las voces que él manda son MP3 de 128.
- La clave no tiene permiso `user_read`: no puedo ver los créditos que quedan.
- ZK gasta ≈2.530 letras al día (4 guiones del 1 ene.) = ≈76 mil al mes. Starter ≈6 USD, 30 mil (≈12 días). Creator ≈22 USD, 121 mil (alcanza el mes). Precios de otras webs, confirmar en la oficial. El plan gratis no incluye licencia comercial.
- **DESBLOQUEADO (2 ene., 22:36): el usuario pagó el plan de 30 mil créditos. Yo ya genero las voces de ZK.** Prueba de 5,8 s perfecta: mismas palabras, ritmo 2,76 contra 2,81 palabras/s y tono 150 contra 154 Hz de la voz que él mandaba. Uso: `ELEVENLABS_TEXT_TO_SPEECH`, cuenta `elevenlabs_welf-hank`, voz `htFfPSZGJwjBv1CL0aMD`, `eleven_v4`, `mp3_44100_128`, `voice_settings {stability 0.5, similarity_boost 0.5}`; con eso suena igual (no usar los ajustes guardados de la voz: velocidad 1,2).
- **Cuidar los créditos:** ≈2.530 al día → ≈12 días de ZK. Solo se genera un guion YA aprobado, una vez; si una frase sale mal se repite solo esa frase. Nada de pruebas largas. Avisar cuando queden ≈5 mil (llevo la cuenta yo: la clave no deja ver el saldo). Gastado: ≈75.
