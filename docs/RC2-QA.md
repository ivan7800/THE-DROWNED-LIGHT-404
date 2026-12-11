# QA — v0.9.1 FINAL POLISH (RC2)

## Alcance comprobado
Base RC1 conservada: 40 escenarios, 62 entradas, siete capítulos, cuatro finales y cuatro expedientes. Nuevo código en `world.js`, `main.js`, `index.html`, `style.css` y versión de caché. No hay un rediseño artístico en RC2. Guardado conserva v4.

| Prueba | Resultado |
|---|---|
| `npm test` con Node 22 | 129/129 |
| `browser_embedded.py` | PASS, usando CHROMIUM_PATH=/usr/bin/chromium después de un primer fallo de lanzamiento por binario Playwright no instalado |
| `browser_island.py` | PASS |
| `browser_ghost.py` | PASS |
| `browser_presence.py` | PASS |
| `browser_finale.py` | PASS, cuatro finales desde puntos controlados |
| `browser_director.py` | PASS, cuatro expedientes |
| `browser_cinematic.py` | PASS, grafo de audio y maquetación |
| `browser_release.py` | PASS, copias, mando/táctil simulados y ajustes |
| `browser_polish.py` | PASS, guía, traducción, preferencias |
| `browser.py` HTTP/PWA | BLOQUEADO por ERR_BLOCKED_BY_ADMINISTRATOR en navegación localhost |

Pruebas embebidas: se concatenan módulos y se carga HTML/CSS en Chromium. Reloj y almacenamiento simulados; varias pruebas emplean puntos de control. No equivalen a ejecución web publicada, partida humana completa ni rendimiento medido. Las capturas `polish-guide.png`, `polish-bilingual.png` se obtuvieron del código ejecutado en ese entorno.

## Defectos corregidos
- Marea congelada: tras cerrar el capítulo III con marea alta, el capítulo V podía quedar bloqueado al retornar a la caverna. Regresión reproduce esta secuencia y verifica que llega a la cisterna. Antes del cierre se mantiene el requisito de marea baja.
- Mensaje incorrecto de espera con tiempo congelado; ahora explica el paso asegurado y permite recuperación de energía al descansar.
- Créditos con versión antigua actualizados.

## Pendiente antes de GOLD
- Juego completo en tiempo real (incluida duración y ritmo), evaluación artística y auditiva humana.
- Localización integral (solo 62 documentos y guía inglesa traducidos); revisión lingüística humana.
- PWA, persistencia real, HTTP y Pages, Safari iPhone/iPad, mando físico y rendimiento.
- Arte procedural, 12 motivos musicales breves, no 12 pistas completas; inventario final de puzles/sucesos y entidades independientes pendiente respecto a la visión inicial.
- Licencia de distribución por elegir; no se ha creado ni publicado repositorio.

## Repetición local
`npm test` y `python -m pip install playwright` seguido de `python -m playwright install chromium`.
`python tests/browser_polish.py` y `python tests/browser.py`. Opcional `CHROMIUM_PATH` para seleccionar un Chromium instalado. CI ejecuta las pruebas HTTP/PWA antes de desplegar.
