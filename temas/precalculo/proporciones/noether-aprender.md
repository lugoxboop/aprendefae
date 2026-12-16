# T7 Razones, proporciones y porcentajes · Aprender de Noether (casillas)

> Una casilla por Aprender del [plan](plan.md). Se marca al subir cada pieza (commit + push) y en la
> cola con `node scripts/cola/marcar.mjs pieza noether 0001-precalculo-fae proporciones.aprender <id>`.
> Base técnica: `src/precalculo/comun/` (piloto #853), lo exportado de T1–T6 y lo común del tema que
> armó Gen (`temas/precalculo/proporciones/piezas/comun/delegacion.jsx`: `BarraCintas`, `TablaRazones`,
> `AreaFija`, `Teo`): mismos componentes, misma escena. Código en `src/precalculo/proporciones/`
> (exports `PR1`…, para no chocar con `P1`… de polinomios), ids `pc-pr-aNN-…` (los Hacer de Gen son
> `pc-pr-hNN-…`), preguntas `pr<N>-q*`, rol `DELEGACION`. Historia común con Gen: la delegación que
> viaja a la cumbre (Teo trae los problemas); números distintos de los Hacer.

- [x] P1 Razón — `src/precalculo/proporciones/PR1Razon.jsx` (+ `proporciones.css`) · paquete `piezas/a01-razon.jsx` (fila en `piezas.json`; nodo `precalculo/razon`, bases racionales y mcd-mcm) · usa `BarraCintas` y `Teo` de Gen · P1 predice y revela (pr1-q1): negociadores : asesores = 4 : 3 → ¿qué fracción son negociadores? La barra cae: 4 cian + 3 violeta = 7 cintas iguales → 4/7 (4/3 es más que 1) · P2 simulador: personas por cinta 1–5, la razón sigue 4 : 3 y 4/7; transferencia abierta (pr1-q2: 42 personas → 18 asesores) y la barra de 42 · P3 el informe de Teo «asesores : negociadores = 4 : 3» con 16 y 12 (pr1-q3: 3 : 4); los dos bloques se cambian de lugar moviéndose; 0,75 contra 1,33 · P4 tú solo (pr1-q4: periodistas : fotógrafos = 5 : 3 → 3/8) + ficha (definición, 3 ejemplos, 3 contraejemplos: 4/3 del total, 4 : 3 = 3 : 4, 16 : 12 = 20 : 16) · números distintos de h01 · frío: q3 NO PASA 1.ª (las devoluciones de «4 : 3» y «16 : 12» decían que Teo puso primero a los negociadores, y su pizarra muestra las etiquetas bien y los números al revés) → devoluciones reescritas; q2 sin «(más que en el simulador)»; q1, q4 PASA 1.ª · verificador NO PASA 1.ª (notas de la ficha a 13 px; predicción errada en ámbar, que es el color de la constante del tema) → 14 px y coral locales, medido; PASA · videos precalculo/pr1-razon-*.mp4 · recorrido `scripts/precalculo/recorrido-pr1.cjs`
- [x] P2 Proporción — `src/precalculo/proporciones/PR2Proporcion.jsx` · paquete `piezas/a02-proporcion.jsx` (nodo `precalculo/proporcion`, bases razón y ecuación lineal) · usa `TablaRazones`, `Hoja` y `Teo` de Gen · P1 predice y revela (pr2-q1): 3 termos para 8 delegados → 9 termos: 24 (no 14, aditivo); la tabla × 3 en las dos columnas · P2 simulador: × 2, × 4, + 2, + 6 a las dos columnas; el medidor «delegados por termo» (constante 8/3, ámbar) solo se conserva al multiplicar; transferencia abierta (pr2-q2: 40 delegados → 15 termos) · P3 ejemplo resuelto del porqué de los productos cruzados (× 8 · 24 a los dos lados; los términos viajan) + la libreta de Teo (pr2-q3: 4/6 = 10/15 entre 6/8, 6/4 y 8/10) · P4 tú solo (pr2-q4: 6 intérpretes por 15 delegados → 40 → 16) + ficha (definición con productos cruzados y su porqué, 3 ejemplos, 3 contraejemplos) · números distintos de h02, h05 y h12 · frío: q2 NO PASA 1.ª (el café de la mañana trasladado al almuerzo era raro) → «en la tarde el café rinde igual»; q3 con «Solo una lo es»; devolución de 72 aclarada; q1, q4 PASA · verificador NO PASA 1.ª (icono de la predicción errada en ámbar; rótulos a 12 px) → coral y 14 px locales; PASA 2.ª · arreglo local: la regla `.pr-op` de Gen también pinta la celda `td.pr-op` (franja rosa en los bordes de la tabla) · videos precalculo/pr2-proporcion-*.mp4 · recorrido `scripts/precalculo/recorrido-pr2.cjs`
- [ ] P3 Proporcionalidad directa
- [ ] P4 Proporcionalidad inversa
- [ ] P5 Regla de tres directa
- [ ] P6 Regla de tres inversa
- [ ] P7 Regla de tres compuesta
- [ ] P8 Porcentaje
- [ ] P9 Aumentos y descuentos (el video del pasaje es de Jane, en pausa)
- [ ] P10 Cambio porcentual y puntos porcentuales
- [ ] P11 Porcentaje al revés
- [ ] P12 Conversión de unidades
- [ ] P13 Unidades de área y volumen
- [ ] P14 Elegir la herramienta
