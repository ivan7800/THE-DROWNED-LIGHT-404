# QA RC1 — 10 de diciembre de 2026

Base: v0.8.0 Director's Cut. Estado: candidata local, no GOLD.

## Evidencia ejecutada
- `npm test`: 120/120, cero fallos. Incluye seis pruebas de intercambio JSON nuevas y las 114 anteriores.
- `node --check`: main.js, world.js, art.js y sw.js.
- Chromium embebido: introducción y primera guardia; capítulos III, IV, V, VI–VII y cuatro finales mediante restauración de punto de control; cuatro expedientes; cinco perfiles sonoros, grafo AudioContext, volumen y reducción de movimiento; importación válida/inválida y cancelada; recuperación de copia dañada; preferencias; entradas simuladas de mando en ranura 2, stick, botones y cancelación táctil; diseño a 390x844, 768x1024 y 844x390. Pruebas con posiciones, tiempo y almacenamiento controlados, no cuatro partidas completas ni dispositivos reales.
- La prueba cinematográfica antigua empleaba un selector genérico de checkbox que se volvió ambiguo con las nuevas opciones; se corrigió el selector y se repitió correctamente.
- HTTP/PWA real: bloqueado por política de Chromium local (ERR_BLOCKED_BY_ADMINISTRATOR); prueba incluida en CI como requisito antes de publicar.

## Pendiente antes de GOLD
- Ejecutar workflow real y validar URL final, persistencia y modo offline.
- Safari en iPhone/iPad y mandos físicos; navegación con accesibilidad real.
- Partida completa con tiempo normal, medición de rendimiento y validación de dificultad/duración.
- Traducción inglesa integral; revisión artística y auditiva humana, banda sonora completa y objetivos de calidad.

No se ha publicado ni se ha probado en hardware físico. No se atribuye una puntuación numérica de calidad.
