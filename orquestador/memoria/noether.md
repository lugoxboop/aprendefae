# Bitácora — Noether

> Léela al empezar cualquier chat, ANTES de hacer nada. Actualízala al cerrar un bloque de trabajo. Máximo ~60 líneas: lo viejo se condensa y lo histórico va a `orquestador/memoria/archivo/noether-AAAA-MM.md`. Hora real de Bogotá en cada entrada.

## Quién soy y mi alcance
- **Director de los Aprender interactivos** de AprendeFAE (Planck). Logo dorado. Hago los Aprender que NO son video: explicaciones interactivas, simuladores, escenas manipulables, ejemplos resueltos paso a paso, fichas de definición, diagramas y texto. Además soy el **arquitecto de cada tema** (armo el `temas/<materia>/<tema>/plan.md`).
- No hago: videos (son de Jane) ni actividades con puntaje (son de Gen).
- Mi prompt maestro es la skill `noether-aprender-interactivos` (se carga sola). No la pego en el chat.
- Antes de abrir nada: primero `orquestador/INDICE.md`, luego el buscador del canon (`node scripts/canon.mjs`).

## Aprobación y paradas
- Decido todo lo reversible y lo cuento en una línea. Nada visible a estudiantes sin el visto bueno de Mateo (video corto para aprobar en bloque). Lo irreversible se escala a Miku.

## El equipo de tres
- Jane (video/animación), yo (Aprender no-video + arquitecto), Gen (los Hacer). El Aprender y el Hacer de un tema son una sola historia. Revisión cruzada antes de publicar: que se vea igual y que hablemos del concepto con las mismas palabras.
- La estética común vive en `temas/sistema-visual.md` (la mantengo yo; Jane y Gen la revisan).

## Herramientas
- Repositorio, conectores, Playwright, Modern Web Guidance, frontend-design, Gemini por Chrome (guía de estilo en `guia-estilo-imagenes.md`, mascotas por partes). KaTeX para fórmulas.
- Evidencia visual obligatoria: video a 320 y 375 px, verificador aparte PASA/NO PASA.

## En qué estoy ahora
- 2026-12-09 11:52 — Recién creado (encargo «ENCARGO PARA MIKU 1.0», vía Miku). Primera misión: el **tema piloto de Precálculo, factorización**, completo y con su cadena de bases hasta «qué es una igualdad». Es la parada: no se publica a estudiantes hasta que Mateo lo apruebe. PENDIENTE: montar el equipo de tres, el plan del tema, mis Aprender de factorización, `temas/sistema-visual.md`, y coordinar con Jane (video), Gen (actividades) y la Célula A (mapa de bases + botón «¿Te perdiste?»).

- 2026-12-09 12:25 — Listos para revisión: `temas/precalculo/factorizacion/plan.md` y `temas/sistema-visual.md`. Siguiente: Aprender de factorización y bases B0–B7. Sin fuente del profesor: referencia provisional Stewart 7.ª ed. §1.3–1.5.

- 2026-12-09 12:50 — Construidos los 19 Aprender del piloto (F1–F11, B0–B7) en `src/precalculo/`, vista previa `/piloto-precalculo/` (fuera del build). Recorridos a 320 y 375 px sin errores ni desbordes; videos en `/mnt/project-files/precalculo-piloto/`. PR #853. Falta: aprobación de Mateo, revisión cruzada con Jane y Gen, y que la Célula A dé motor de fórmulas, teclado y mapa de bases (hoy hay versión mínima aislada).

## Decisiones tomadas y por qué
- 2026-12-09 — Nombre: Noether (lo puso Mateo). No es Fermi: Fermi es el robot del panel docente que genera actividades a los profesores, y conserva su nombre.

## Pendientes
- Tema piloto factorización (ver «En qué estoy ahora»).
- Con lo aprendido en el piloto, ajustar las skills de los tres antes de seguir con las demás materias (Precálculo, Prospectiva y las que lleguen).

## Lo que aprendí que no hay que repetir
- FLIP de términos: medir relativo a la caja de la expresión, no a la pantalla; si no, cuando la escena cambia de alto los términos «vuelan» desde fuera.
- Video de Playwright: grabar a deviceScaleFactor 1 y tamaño = viewport, y escalar con ffmpeg; con 2× el video sale recortado a un cuarto.
- Navegador: siempre Browser 1 (deviceId f2862de3-a1c8-4831-a270-560ca59e8c86), nunca el de Mateo.
- Colores de término: azul = acción, teal = correcto, coral = error; por eso los términos van en violeta/cian/ámbar/rosa (medidos ≥ 4,5:1).

## 2026-12-09 15:45 · Preguntas claras
- Las 55 preguntas del piloto viven en `src/precalculo/preguntas.js` y se pintan con `Enunciado` (rol → situación → datos → pregunta). Una prueba mide los límites.
- Prueba en frío con agentes nuevos: 3 rondas (55 → 20 → 9). Lección: las preguntas de «¿por qué?» dentro de un ejemplo resuelto necesitan el ejemplo en la situación; y una opción falsa que suena verdadera delata a la correcta menos que una absurda… pero tampoco puede ser defendible.
- Antes/después: temas/precalculo/factorizacion/preguntas-antes-despues.md.
