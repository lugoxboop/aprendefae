# Integrar una materia o un tema nuevo (checklist)

Lo corre Erwin (integrador) en cada integración. Formato del paquete:
`orquestador/conocimiento/paquete-de-tema.md`. Lo que falle aquí se corrige
**en la plantilla**, no solo en esa materia.

## Flujo de una materia nueva

1. Mateo da nombre, color, icono, profesor y lista de temas.
2. Erwin escribe `temas/<materia>/materia.json` con `"estado": "preparacion"`.
3. Noether arma el `plan.md` de cada tema; Erwin agrega al mapa de bases los
   conceptos nuevos (`src/bases/mapa.js`).
4. Jane, Gen y Noether entregan el paquete del tema (PR propio en `temas/`).
5. Erwin integra (abajo), graba y pide revisión independiente.
6. Mateo aprueba → `"estado": "publicado"` en un PR de una línea.

## Flujo de un tema nuevo en una materia existente

Pasos 3 a 6. El tema ya está en `materia.json`; si no, se agrega ahí primero.

## La lista de cada integración

- [ ] El paquete pasa el revisor: `node scripts/temas/indexar.mjs --revisar` sin errores.
- [ ] `node scripts/temas/indexar.mjs` y `node scripts/temas/migracion.mjs <materia>` corridos; `npm test` en verde.
- [ ] Con `?equipo=1` la materia sale en el inicio con su color, icono y «En preparación».
- [ ] Sin `?equipo=1` no sale, y la dirección directa vuelve al inicio.
- [ ] Con `?equipo=1&facultad=<la suya>` sale en el hub de su facultad; con `?equipo=1&facultad=<otra>` NO sale (salvo transversal) y la dirección directa devuelve al hub (`scripts/facultades/video-facultades.mjs`).
- [ ] El camino del tema está en orden (Aprender y video arriba, Hacer en el camino).
- [ ] Cada Aprender, video y Hacer abre y cierra; el progreso no se pierde.
- [ ] Los FP de cada Hacer suman (con sesión) y el ranking los cuenta.
- [ ] El panel docente muestra la materia, los subtemas y las etiquetas de ítem.
- [ ] El caso del día y «Jugar en sala» incluyen las piezas marcadas aptas.
- [ ] «¿Te perdiste?» lleva al Aprender, al video y a la base correctos.
- [ ] Todo grabado en la página real a 320 y 375 px (`scripts/materias/video-plantilla.mjs` como base) y revisado fotograma a fotograma por un verificador distinto: PASA.
- [ ] Bitácora (`orquestador/memoria/erwin.md`) y estado actualizados.

## Estado de las piezas de la plantilla (9-dic-2026)

Hecho: materia por archivo, inicio, índice, camino, Aprender ficha y
componente, video, Hacer por preguntas y por componente, FP y catálogo, fondo
de la tarjeta de resumen, etiquetas del panel, «en preparación», «¿Te
perdiste?». Falta conectar: ranking por materia de plantilla, página del panel
docente (avance por subtema y bases que más faltan), caso del día y salas con
las piezas aptas, diagnóstico de bases, teclado matemático.
