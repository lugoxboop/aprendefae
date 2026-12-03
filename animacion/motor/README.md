# Motor común de animación

Guía completa: skill `animacion-motor`. Reglas y su historia: `../regresiones.md`.

- `src/nucleo/` funciones puras del tiempo: curvas, canales y trayectos (sin lineal, con arcos y anticipación), movimiento secundario, tiempo de la voz.
- `src/rig/` el elenco: especies por partes con pivotes, 12 poses, 8 expresiones, 6 bocas, `crearPersonaje`.
- `src/pieles/` cómo se dibuja: `chibi` y `cuaderno`, con el mismo movimiento.
- `src/escena/` cámara, capas, luz, subtítulos, reto, efectos de cómic, fondos.
- `src/videos/<id>/` cada video: `escena.js` (datos puros) y `Video.jsx` (dibujo).
- `src/ejemplos/` un ejemplo de 3 s por pieza. `src/elenco/` las láminas.
- `herramientas/` render, telemetría, cuadros sueltos, ejemplos, elenco, aprobación.
- `audio/` pista de efectos y mezcla. `revisor/` PASA / NO PASA.
