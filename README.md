# THE DROWNED LIGHT — 404 · v0.9.2 MASTER EDITION · RC3

## Actualización v0.9.2 · MASTER EDITION (RC3 local)

- Nueva ilustración original generada por código, integrada en menú y prólogo. Portada horizontal 1440 × 810 y carátula vertical 720 × 1080 en `assets/`; el fondo de menú se incluye en PWA y Pages. Script de regeneración opcional `tools/create-keyart.py` (Python, Pillow y fuentes DejaVu instaladas; no se distribuyen fuentes).
- Prólogo opcional de tres escenas textuales, con transiciones suaves, navegación hacia delante/atrás y salto, sin modificar partidas. Respeta reducción de movimiento.
- Detalles de vestimenta y criaturas, y nuevas capas armónicas de los motivos sintetizados. No constituyen una renovación artesanal de todos los escenarios ni una banda sonora grabada.
- Lógica `src/world.js` idéntica a RC2. 129/129 tests Node y tres scripts de Chromium embebido superados en esta entrega (master, polish, cinematic). HTTP bloqueado por política de entorno; no se ha publicado Pages. Ver `docs/RC3-QA.md`.
- Para GitHub Pages: crea repositorio, sube el contenido de la carpeta a `main`, en Settings > Pages elige GitHub Actions, y verifica la ejecución del workflow. El despliegue depende de las pruebas HTTP/PWA y no se ha realizado desde aquí. Licencia de distribución aún pendiente.

## Actualización v0.9.1 · FINAL POLISH (RC2 local)

- Nueva guía contextual opcional: un rombo dorado y una línea bajo el objetivo señalan la puerta, salida o elemento siguiente. Calcula rutas sin modificar la partida, respeta accesos por capítulo y remite a la tabla de mareas cuando procede. No teletransporta ni resuelve puzles. Se puede desactivar en Opciones.
- Corregido el bloqueo de acceso a la caverna si la investigación de la isla termina con marea alta: una vez concluido el capítulo III, la compuerta queda asegurada aunque el reloj se congele. Antes de concluirlo, la marea alta sigue impidiendo el acceso. La espera en una marea congelada ya no anuncia 30 minutos ficticios; el descanso recupera energía.
- Opción de lectura bilingüe con las 62 entradas narrativas traducidas al inglés (incluidos los cuatro finales); los términos de respuesta de los puzles se conservan en español. Guía de inicio en inglés integrada. Los menús, HUD, objetivos y mensajes dinámicos aún están en español: no es una localización integral.
- Ocho motivos sonoros adaptativos nuevos para la campaña, además de los cuatro de los expedientes: 12 motivos sintetizados en total. Opción de desactivarlos sin silenciar el ambiente. No son doce composiciones completas ni una banda sonora grabada. Evaluación auditiva humana pendiente.
- 129/129 pruebas Node; 9 scripts de Chromium embebido superados, con reloj, posiciones y almacenamiento controlados según cada script. Uno necesitó especificar el ejecutable de Chromium del sistema. El intento HTTP real continúa bloqueado (`ERR_BLOCKED_BY_ADMINISTRATOR`). No se ha publicado ni verificado Pages.
- Formato de guardado v4 conservado; caché PWA versionada. La prueba de guía y traducción se incorpora a CI. Ver `docs/RC2-QA.md` para alcance y límites.

Ejecutar: `py -m http.server 8080` (Windows) o `python3 -m http.server 8080` (Linux) desde la carpeta que contiene `index.html`; abrir `http://localhost:8080/`. Node: `npm test`. No abrir directamente el HTML. No necesita dependencias de ejecución externas.


## Actualización v0.9.0 RC1 (candidata local)

- Exportación JSON con esquema 1, importación de texto o archivo, validación y confirmación; conserva el formato de estado 4 y acepta las partidas antiguas compatibles. Recuperación automática de la copia local anterior cuando la principal no es válida. El límite de intercambio es 128 KiB aproximadamente; no sustituye una copia externa.
- Preferencias persistentes de volumen, reducción de movimiento, controles táctiles y modo de dibujo de 30 FPS (objetivo, no medición de rendimiento).
- Mando estándar en cualquier ranura: LB mapa, RB diario, B volver, cruceta/stick vertical en menús y ajuste de volumen. Entrada táctil por puntero, cancelación de pulsaciones, zonas seguras y diseño adaptable.
- Ayuda de controles, foco de diálogos y Escape para volver cuando existe una acción de regreso. Iconos PNG 192/512, icono Apple y caché PWA limitada al ámbito del juego.
- CI: el despliegue de Pages requiere superar Node y la prueba HTTP/PWA en Chromium. No se ha ejecutado en GitHub ni publicado.

### Ejecutar y publicar

`npm test` (Node 22 recomendado). No requiere instalar dependencias para ejecutar el juego. En Windows, `py -m http.server 8080`; en Linux, `python3 -m http.server 8080`. Abrir `http://localhost:8080/`.

Para publicar, crear un repositorio, subir el contenido de esta carpeta a `main`, seleccionar **Settings > Pages > Source > GitHub Actions** y comprobar el flujo `Validate and deploy static game`. Para pruebas HTTP locales: instalar Playwright (`python -m pip install playwright` y `python -m playwright install chromium`), luego `python tests/browser.py`.

### Límites de RC1

La versión conserva los 40 escenarios, 7 capítulos y 4 finales. No se han añadido capítulos ni traducido la campaña al inglés. Arte procedural, banda sonora sintetizada parcial y duración de 3–5 h sin verificar. No hay certificación de Safari/iOS, iPadOS, mandos físicos, almacenamiento persistente real, PWA offline ni rendimiento físico. Chromium local bloquea HTTP (`ERR_BLOCKED_BY_ADMINISTRATOR`), pero las pruebas embebidas con tiempo/almacenamiento controlados y simulación de entrada sí funcionan. Ver `docs/RC1-QA.md`.

## Historial: actualización v0.8.0

Cuatro expedientes opcionales accesibles desde el capítulo IV: en el puerto (aduana), pueblo (escuela), puesto de vigilancia (caseta) y casa del práctico (taller). Cada uno contiene tres salas, dos pistas, un mecanismo y una prueba final. No alteran los requisitos de los cuatro finales existentes. Las salas finales se desbloquean resolviendo el mecanismo. El mapa y el diario integran estas rutas; el indicador muestra los expedientes recuperados.

- 40 salas, 62 entradas de diario definidas (16 nuevas), cuatro mecanismos nuevos y cuatro pruebas finales opcionales.
- Tres peligros ambientales nuevos: oleada, eco que castiga el movimiento y mirada móvil. La percepción se recupera al volver a entrar; una derrota devuelve al inicio de la sala sin perder pistas. Las advertencias aparecen en texto y en el escenario.
- Decoración procedural diferenciada en las 12 salas, con cuatro motivos musicales originales sintetizados en tiempo real; no son pistas grabadas ni la banda sonora completa acordada.
- Se conserva el formato de guardado v4; partidas anteriores no requieren intervención. Se validan los estados de los expedientes y encuentros.
- 114 pruebas Node superadas. Pruebas Chromium embebidas de los cuatro expedientes y regresión de capítulos III–VII, cuatro finales, interfaz móvil y grafo de audio. No son partidas completas en tiempo real: usan posiciones/tiempo controlados y almacenamiento simulado.
- HTTP bloqueado por ERR_BLOCKED_BY_ADMINISTRATOR. Pendientes: PWA y persistencia reales, mandos físicos, evaluación audiovisual humana, duración, traducción inglesa, rendimiento en hardware, 18 puzles y 30 sucesos acordados (inventario final pendiente), publicación. El objetivo de 8 entidades independientes tampoco se ha alcanzado: los 8 encuentros/peligros incluyen amenazas ambientales.

## Actualización v0.7.0

- Tratamiento gráfico procedural integrado en las 28 salas: arcos, materiales, detalles de suelo, niebla, oleaje y reflejos, iluminación del faro y arquitectura del santuario.
- Protagonista con seis fases de marcha, detalles de ropa y farol visible; animación secundaria de las tres criaturas.
- Cinco perfiles de ambiente sintetizado adaptativo (costa, interior, maquinaria, presencia y abismo); efectos de interacción, pasos, aviso, radio y farol, más Morse existente. Control maestro de volumen. No son doce composiciones musicales ni sesenta grabaciones.
- Interfaz náutica renovada y prueba de layout de 390 px.
- Se conservan las 28 salas, siete capítulos y cuatro finales. No se amplía aquí la campaña.
- 92 pruebas Node superadas; recorridos de Chromium con reloj, posiciones y almacenamiento controlados. La prueba HTTP sigue bloqueada. Pendientes: evaluación humana audiovisual, PWA, rendimiento en hardware, mandos físicos, duración de 3–5 h, contenido objetivo y publicación.
- Capturas nuevas en `docs/cinematic-*.png` y `docs/last-night-sanctuary.png`. El arte es procedural estilizado, no pixel art premium dibujado a mano.

Terror cósmico 2D. Blacktide, octubre de 1936. Versión alfa de campaña: siete capítulos con cuatro desenlaces alcanzables. El alcance artístico, la duración de 3–5 horas, la traducción inglesa y las pruebas de publicación todavía no se han alcanzado.

## Ejecutar
Windows: `py -m http.server 8080 --bind 127.0.0.1` desde la carpeta que contiene `index.html`.
Linux: `python3 -m http.server 8080 --bind 127.0.0.1`.
Abrir http://localhost:8080. No abrir el HTML mediante doble clic; usa módulos ES. No requiere instalar paquetes npm. Para desarrollo y pruebas, Node.js 22 recomendado.

## Cómo jugar
A/D o flechas: caminar. E/espacio o A del mando: interactuar. M/Y: mapa (hasta capítulo IV); en V, M/LB: mapa y L/Y: farol. J: diario. I/X: inventario. Esc/Start: pausa. En dispositivos táctiles se muestran botones de desplazamiento e interacción. El menú admite navegación con cruceta y botón A. El juego incluye indicaciones de proximidad.

1. Lee la carta del embarcadero, recoge aceite en el sendero y fusible en el almacén; activa el generador.
2. Sube desde el vestíbulo a la radio y continúa a la linterna; enciende la luz. Regresa a la radio y sintoniza 1891. Vuelve a la linterna para comenzar la guardia.
3. Durante la primera guardia, el tiempo avanza dos minutos de ficción por segundo de juego (en pausa y paneles se detiene). En el vestíbulo se abren tres puertas: dormitorio, cocina y sótano. Sal de estas habitaciones por la izquierda. Prepara el paño seco, fusible de emergencia y bidón de reserva.
4. Atiende avisos y objetivos: limpia la lente, repara el fusible, vuelve a encender la linterna, reposta cuando el combustible baje a 35%, recibe el nuevo mensaje y examina el espejo. La fatiga reduce la velocidad si la energía baja del 35%; come o descansa para recuperarte. La oscuridad acumulada puede provocar derrota.
5. A las 06:00, completa cualquier incidencia pendiente para cerrar el turno. Si pierdes, puedes reiniciar la guardia sin repetir la introducción.

6. Tras sobrevivir, pulsa **Explorar Blacktide**. Desde el sendero entra al pueblo con E. La luz del faro queda asegurada durante esta fase de exploración.
7. Lee los documentos y sigue los objetivos. Las pistas de la capilla, el puerto y el bosque permiten resolver tres mecanismos. La carta náutica es necesaria para acceder a las cavernas.
8. La marea baja dura 120 minutos de ficción de cada ciclo de 360. El clima cambia cada 90 minutos. Consulta la barra de estado y espera 30 minutos junto a la tabla de mareas o en la casa del práctico. La salida de la caverna siempre es accesible. Las tormentas ralentizan el movimiento y el esfuerzo exterior consume energía.
9. Abre la compuerta del umbral y examina el monolito para cerrar la investigación de la isla. El mapa permite inspeccionar conexiones sin teletransporte.

10. Pulsa **Investigar las frecuencias** tras examinar el monolito. Regresa al faro. Sigue los objetivos y localiza los documentos de la bobina, telegrafía, estación y lente.
11. En la radio, ajusta la frecuencia con el campo numérico o botones ±1/10/100. El medidor informa de la intensidad; captura la portadora exacta y traduce sus grupos Morse con el cuaderno. La escucha es opcional: todos los mensajes tienen representación visual. Tras el segundo mensaje puedes responder o mantener silencio; la decisión persiste.
12. Tras descifrar los tres telegramas, acciona la linterna para concluir el capítulo IV. El faro permanece asegurado y el tiempo de la isla congelado durante este capítulo para que la investigación no quede bloqueada.

13. Pulsa **Investigar la presencia**. Busca el farol en el sótano. Visita la cripta desde la capilla, la cisterna desde la caverna y el refugio desde el bosque en ese orden. Lee las pistas antes de intentar cada sello. El farol se alterna con L/Y o el botón táctil; el nicho de la cisterna permite ocultarte, y caminar vuelve a revelar tu posición. Descansa en el dormitorio para recuperar percepción. Tras reunir los tres sellos, examina el espejo.

14. Tras el espejo, pulsa **Descender por el espejo**. Interactúa de nuevo con él para acceder al archivo. Lee el libro de Mercer y resuelve la válvula; los pasajes nuevos se abren al completar su objetivo. Usa los bordes de la escena para avanzar o retroceder.
15. Cruza la galería durante la calma, y en el coro permanece quieto durante el canto. Los ciclos duran doce segundos de juego (seis de calma y seis de peligro); el tiempo se detiene en los paneles. Lee ambas advertencias antes de recoger los sellos. El HUD y los cambios de iluminación indican el peligro. Puedes reintentar un tramo sin perder el progreso anterior.
16. Investiga el observatorio, alinea el prisma, lee el pacto y sigue hasta el embarcadero del último sueño. El último registro permite elegir el desenlace. La cuarta opción depende de una decisión anterior y de una pista opcional. Al terminar puedes consultar los créditos o regresar al menú. Continuar abre el desenlace guardado. Para repetir desde otro punto, conserva antes una copia de tu partida local (la aplicación aún no ofrece ranuras múltiples).

## Cambios v0.6
- Seis escenarios nuevos (28 totales), dos capítulos de cierre, dos peligros temporizados diferenciados, dos puzles, dos sellos, diez registros narrativos nuevos y cuatro textos de final (46 entradas definidas en total, no todas recuperables en una sola partida).
- Campaña con introducción, guardia, exploración, investigación, encuentros y desenlace. Los tres finales comunes pueden elegirse en el último tramo; el secreto requiere silencio ante la radio y leer la placa de la lente. La respuesta a la radio también afecta a la percepción inicial del descenso.
- Se preservan las partidas v4 previas mediante una extensión opcional del esquema. Se bloquean transiciones prematuras y se conserva la posición válida al chocar con un acceso cerrado.
- El capítulo final conserva el tiempo de la isla congelado; los peligros nuevos tienen un reloj propio. Arte procedural provisional, textos en español y sonido sintetizado existente. No es una edición comercial ni GOLD.
- Pruebas: `npm test` (Node); `python tests/browser_finale.py` (Playwright y Chromium disponibles en el entorno) comprueba los cuatro finales desde un punto de control. Usa posiciones, tiempo y almacenamiento controlados. Las capturas son de ese entorno de prueba, no de una web publicada.

## Cambios v0.5
- Tres escenarios nuevos (22 totales), tres entidades con comportamientos diferenciados, tres sellos, siete documentos nuevos y conclusión del capítulo V. 
- El farol repele al guardián de la cripta, atrae al imitador y aumenta la alerta de la criatura de la cisterna. Esta última también reacciona al movimiento. El peligro disminuye al detenerse u ocultarse. La percepción baja por exposición, altera el color y añade distorsiones visuales (suprimidas parcialmente con reducción de movimiento).
- La decisión de responder a la radio reduce la percepción inicial a 85%; guardar silencio mantiene 100%. Reintento desde el encuentro actual conserva los sellos anteriores. El reloj sigue congelado durante la investigación.
- Guardado compatible con v4 mediante extensión opcional del esquema, sin cambiar la clave de almacenamiento. No se garantiza compatibilidad inversa con versiones antiguas.
- Capítulo V comprobado en Chromium con posiciones iniciales y tiempo controlados, movimiento real por teclado durante los encuentros y almacenamiento simulado. No es una partida humana completa ni una prueba HTTP/PWA.

## Cambios v0.4
- Capítulo IV completo dentro del alcance de esta entrega; tres telegramas con sintonización, traducción y audio sintetizado, cuatro documentos nuevos de pistas, tres telegramas registrados, una decisión con dos registros excluyentes y un desenlace (hasta 23 documentos recuperables por partida, 24 definidos).
- Se conservan los 19 escenarios. Nuevas interacciones en el sótano, radio, puesto de vigilancia y linterna. Una anomalía visual según la respuesta, y otra al concluir el capítulo.
- Guardado v4 con migración de v1–v3. Se mantiene la misma clave local. La captura pendiente se conserva al cerrar/reabrir la radio o guardar. La frecuencia del dial es temporal.
- La decisión modifica el registro narrativo y una anomalía visual; los cuatro finales de campaña todavía no existen.

## Cambios v0.3
- Diez escenarios adicionales (19 en total), seis nuevos documentos de investigación más el del monolito, tres puzles de selección y una compuerta condicionada a la progresión.
- Mareas, cuatro estados meteorológicos deterministas, fatiga exterior, recuperación y espera segura. No es una simulación oceanográfica real.
- Mapa de conexiones interactivo, nuevo HUD y objetivos contextuales. Decoración procedural específica para las diez salas; arte aún provisional.
- Guardado v3 con migración de v1/v2. La primera guardia debe superarse para explorar; no se pierde el progreso de partidas v2 válidas.

## Cambios v0.2
- Se conservan seis escenarios de v0.1; se añaden dormitorio, cocina y sótano (nueve en total).
- Simulación de combustible, lente, energía, oscuridad y reloj, con cuatro incidentes guionizados.
- Inventario ampliado, nuevos documentos, objetivos contextuales, derrota/reintento y final de guardia.
- Decoración procedural específica para las habitaciones, reflejo sobrenatural y oscurecimiento progresivo. Arte todavía de prototipo, no pixel art premium final.
- Guardado v2 con migración de partidas v1 bajo la misma clave de almacenamiento. Sincronización local, no nube.
- Canvas 2D y módulos JS sin dependencias; Phaser/TypeScript aplazados por restricciones de npm.

## Pruebas
`npm test` (Node.js). Para Chromium: `python -m pip install playwright` y `python -m playwright install chromium`.
`python tests/browser.py`: prueba HTTP real, localStorage y PWA. `python tests/browser_embedded.py`: prueba de integración en Chromium con archivos concatenados, reloj controlado y almacenamiento simulado, alternativa en entornos que bloquean navegación. Puede indicarse binario con variable CHROMIUM_PATH. `python tests/browser_island.py`: prueba de interfaz de la isla con estado inicial y posiciones controladas. `python tests/browser_ghost.py`: integración de la isla y capítulo IV con estado, posiciones, reloj y almacenamiento controlados. `python tests/browser_presence.py`: extensión de la prueba de capítulo IV, incluyendo encuentros y desenlace del V. Los resultados ejecutados están en `docs/test-results.txt`.

## Publicación
Subir el contenido de esta carpeta a un repositorio propio. En Settings > Pages, elegir GitHub Actions y rama main para el flujo incluido. El workflow valida y prepara los archivos estáticos. No se ha creado ni publicado repositorio en esta entrega. PWA configurada, funcionamiento real offline pendiente de verificar.

## Límites
La guardia dura aproximadamente 4,5 minutos de tiempo activo más exploración inicial, diálogos y posibles reintentos. No es la duración final de 3–5 horas. No hay aún campaña de siete capítulos, ocho entidades previstas, cuatro finales, inglés ni gráficos/audio premium finales. No se certifican FPS, mandos físicos, móviles o Steam Deck. Capturas en `docs/gameplay.png`, `docs/island-gameplay.png`, `docs/ghost-radio.png` y `docs/ghost-morse.png`, `docs/presence-crypt.png` y `docs/presence-cistern.png` tomadas de las pruebas Chromium integradas. La duración real de la isla aún no se ha medido en una partida humana completa.
