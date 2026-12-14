# T5 Fracciones algebraicas · Aprender de Noether (casillas)

> Una casilla por Aprender del [plan](plan.md). Se marca al subir cada pieza (commit + push) y en la
> cola con `node scripts/cola/marcar.mjs pieza noether 0001-precalculo-fae expresiones-racionales.aprender <id>`.
> Base técnica: `src/precalculo/comun/` (piloto #853) y lo exportado de T1–T3. Código en
> `src/precalculo/expresiones-racionales/`, ids `pc-fr-aNN-…` (los Hacer de Gen son `pc-fr-hNN-…`), preguntas
> `fr<N>-q*`. Historia común con Gen: la cumbre de la oficina de cooperación (Teo); números distintos de los Hacer.

- [x] R1 Expresión racional y su dominio — `src/precalculo/expresiones-racionales/R1ExpresionRacional.jsx` (+ `expresiones-racionales.css`) · paquete `piezas/a01-expresion-racional.jsx` (fila en `piezas.json`; nodo `precalculo/expresion-racional`) · componente `RectaDominio` (recta de x: punto lleno cian si existe, hueco en tinta con «x ≠ a» si el denominador se anula; nunca coral; exportado) y `leerValores`/`revisarValores` (respuesta escrita de valores prohibidos, nombra E-R1, el signo y el factor olvidado; exportados) · P1 problema antes: la sala de la cumbre, 600/(x − 2), predice con qué x deja de dar un número (x = 3, 2, 0, ninguno) → tabla que baja x = 5…2 hasta «600 ÷ 0 no existe» + porqué (dividir es la inversa de multiplicar) · P2 predice qué pasa en (x − 3)/(x + 1) con x = 3 (arriba da 0: vale 0) → simulador x de −4 a 4 que deja cada valor probado en la recta; tarea: hallar el que no existe (−1) · P3 ejemplo resuelto dominio de (x + 2)/(x² − 2x − 15) con autoexplicación de por qué se factoriza (F10) y recta con huecos en −3 y 5 (el −2 sí vale) · P4 tú solo (x − 2)/(x² − 7x) → 0, 7 escrito + recta + ficha (Stewart §1.4: expresión fraccionaria, racional, dominio) · preguntas fr1-q1…q4 (prueba en frío en 2 rondas: q1 «deja de dar un costo» tenía doble sentido con x = 0 (−300) y «Con 2» se delataba → «deja de dar un número» con opciones x = 3/2/0; q3 la correcta era la única afirmación entre «Para/Porque» y usaba «anula», palabra aún no vista → todas «Para…», dos con la misma forma; q4 situación y pregunta pedían cosas distintas) · verificador: NO PASA en la 1.ª ronda (números de la recta a 10 px a 320, cabecera de la tabla 13 px) → 16/17/14 px y con más de 9 marcas solo se rotulan los pares; notas de la ficha a 13 px son del CSS común (anotado a Erwin en #959) · videos precalculo/r1-expresion-racional-*.mp4 · recorrido `scripts/precalculo/recorrido-fr1.cjs`
- [x] R2 Simplificar — es F11 del piloto (#853); no se rehace (plan, decisión 1). Marcada con --ref #853.
- [ ] R3 Multiplicar
- [ ] R4 Dividir
- [ ] R5 Sumar y restar con igual denominador
- [ ] R6 Mínimo común denominador
- [ ] R7 Sumar y restar con distinto denominador
- [ ] R8 Errores de reparto
- [ ] R9 Fracciones complejas
