# RC3 MASTER EDITION — QA

## Verificación ejecutada
- `npm test`: 129 aprobadas, 0 fallos; incluye renderizado de salas y regresión de lógica.
- `node --check` de main, art y service worker: OK.
- Chromium embebido: master, polish y cinematic: OK. El test master usa la imagen como data URI; no equivale a carga HTTP. Reloj y almacenamiento simulados. Capturas `master-menu.png` y `master-prologue.png`.
- `world.js` conserva el SHA-256 de RC2: `05212ff512b68a16e5282e35b6e93067fd19e8c3e817b6e1dc470027b035d8b2`.
- Se han añadido los recursos a la precaché y al paquete de Pages, y el nuevo test a CI. No se ha ejecutado CI remoto.
- HTTP/PWA: intento fallido `ERR_BLOCKED_BY_ADMINISTRATOR`. Ver rc3-http.txt. No se ha comprobado localStorage real ni offline en esta entrega.

## Pendiente antes de GOLD
Partida humana completa (duración y equilibrio), mandos físicos, Safari/iPhone, Steam Deck, rendimiento medido, PWA real, evaluación auditiva humana, localización integral inglesa, arte artesanal, licencia de distribución y publicación. La portada es arte pixelado procedural original; no es una captura de gameplay. No se ha comprobado la accesibilidad con lector de pantalla. No se han repetido los nueve scripts de RC2; sus resultados son históricos. No se han agregado capítulos ni alterado reglas de progreso. La animación del prólogo es una transición CSS, no vídeo.
