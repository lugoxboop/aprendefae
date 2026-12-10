# T1 Números reales · Aprender de Noether (casillas)

> Una casilla por Aprender del [plan](plan.md). Se marca al subir cada pieza (commit + push) y en la
> cola con `node scripts/cola/marcar.mjs pieza noether 0001-precalculo-fae numeros-reales.aprender <id>`.
> Base técnica: los componentes del piloto #853 (`src/precalculo/comun/`: Aprender, Expresion,
> Formula, PasoAPaso, escenas, KaTeX, Enunciado de preguntas claras). Se trae esa rama a la de
> trabajo; no se duplican componentes. Prefijo de ids `pc-`.

- [x] N1 Enteros y la recta numérica — `src/precalculo/numeros-reales/N1Enteros.jsx` · paquete `piezas/n1-enteros.jsx` (fila en `piezas.borrador.json`: pasa a `piezas.json` cuando Erwin cree `precalculo/enteros` en el mapa) · verificador PASA a 320 y 375 (4.ª ronda) · videos en el almacenamiento del proyecto (precalculo/n1-enteros-*.mp4)
- [x] N2 Operaciones con signos — `src/precalculo/numeros-reales/N2Signos.jsx` · paquete `piezas/n2-signos.jsx` (fila en `piezas.borrador.json`) · preguntas n2-q1…q4 en `src/precalculo/preguntas.js` · verificador PASA a 320 y 375 (3.ª ronda) · videos en el almacenamiento del proyecto (precalculo/n2-signos-*.mp4) · recorrido `scripts/precalculo/recorrido-n2.cjs`
- [x] N3 Potenciación y radicación — `src/precalculo/numeros-reales/N3Potencias.jsx` · paquete `piezas/n3-potencias.jsx` (fila en `piezas.borrador.json`) · preguntas n3-q1…q5 en `src/precalculo/preguntas.js` (prueba en frío: q1 en 4 rondas, q3 y q5 en 2) · verificador PASA a 320 y 375 (2.ª ronda) · videos en el almacenamiento del proyecto (precalculo/n3-potencias-*.mp4) · recorrido `scripts/precalculo/recorrido-n3.cjs`
- [x] N4 Jerarquía de las operaciones — `src/precalculo/numeros-reales/N4Jerarquia.jsx` · paquete `piezas/n4-jerarquia.jsx` (fila en `piezas.borrador.json`) · preguntas n4-q1…q7 en `src/precalculo/preguntas.js` (prueba en frío: 7/7 claras en la 2.ª ronda; q2, q5, q6 y q7 reescritas) · verificador PASA a 320 y 375 (2.ª ronda) · videos en el almacenamiento del proyecto (precalculo/n4-jerarquia-*.mp4) · recorrido `scripts/precalculo/recorrido-n4.cjs`
- [x] N5 Divisibilidad y números primos — `src/precalculo/numeros-reales/N5Divisibilidad.jsx` · paquete `piezas/n5-divisibilidad.jsx` (fila en `piezas.json`: el nodo `precalculo/divisibilidad` ya está en el mapa) · preguntas n5-q1…q7 en `src/precalculo/preguntas.js` (prueba en frío en 5 rondas: q1, q2, q5 y q6 reescritas; q2 es un predice y revela de la dirección de «divide a», la duda entre «12 divide a 3» y «3 divide a 12» es la que se enseña) · verificador PASA a 320 y 375 (2.ª ronda) · videos en el almacenamiento del proyecto (precalculo/n5-divisibilidad-*.mp4) · recorrido `scripts/precalculo/recorrido-n5.cjs` · misma historia del Hacer h05 de Gen (delegados en mesas iguales)
- [x] N6 Descomposición en factores primos — `src/precalculo/numeros-reales/N6FactoresPrimos.jsx` · paquete `piezas/n6-factores-primos.jsx` (fila en `piezas.json`; nodo `precalculo/factores-primos`) · árbol de factores animado (cada nudo sale de su padre) y `revisarPrimos` en `src/precalculo/comun/algebra.js` (lo reutiliza N7) · preguntas n6-q1…q7 en `src/precalculo/preguntas.js` (prueba en frío en 3 rondas: q2 pasó a «¿sirve partir el 5 = 1 · 5?», q3 a predicción antes de probar, q4–q6 aclaran quién hace el paso, el orden y las teclas de exponente) · verificador PASA a 320 y 375 (2.ª ronda) · videos en el almacenamiento del proyecto (precalculo/n6-factores-primos-*.mp4) · recorrido `scripts/precalculo/recorrido-n6.cjs` · mismos árboles de 60 (6 · 10 y 4 · 15) que el Hacer h05 de Gen; el Aprender usa 90, 72 y 150 para no adelantar las respuestas del Hacer (84)
- [ ] N7 M. C. D. y m. c. m.
- [ ] N8 Números racionales
- [ ] N9 Suma y resta de fracciones
- [ ] N10 Multiplicación y división de fracciones
- [ ] N11 Operaciones combinadas con fracciones
- [ ] N12 Números irracionales
- [ ] N13 Los reales y sus conjuntos
- [ ] N14 Propiedades de los reales
