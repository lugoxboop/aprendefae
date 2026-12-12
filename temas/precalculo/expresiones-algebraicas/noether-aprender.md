# T2 Expresiones algebraicas · Aprender de Noether (casillas)

> Una casilla por Aprender del [plan](plan.md). Se marca al subir cada pieza (commit + push) y en la
> cola con `node scripts/cola/marcar.mjs pieza noether 0001-precalculo-fae expresiones-algebraicas.aprender <id>`.
> Base técnica: `src/precalculo/comun/` (piloto #853). Ids `pc-ea-aNN-…` (los Hacer de Gen son `pc-ea-hNN-…`).
> Historia común con Gen: la oficina de cooperación, Teo lleva las cuentas; números distintos de los Hacer.

- [x] A1 Qué es una expresión algebraica — `src/precalculo/expresiones-algebraicas/A1Expresion.jsx` · paquete `piezas/a01-expresion.jsx` (fila en `piezas.json`; nodo `precalculo/expresion-algebraica`) · problema antes (25 · asistentes + 300: ¿qué número cambia? → x, el hueco), predice y revela de E-A1 (3x con x = 5: 8, 15 o 35; tiras 3x contra 3 + x), partes de 5x² + x − 8 (el signo va con su término; x = 1 · x), simulador expresión contra ecuación (25x + 300 = 1 050 solo con x = 30) y clasificar cinco notas + ficha (definición de Stewart §1.3) · preguntas ea1-q1…q5 en `src/precalculo/preguntas.js` (prueba en frío en 2 rondas: q1 con opciones paralelas y sin eco, q3 con «x = 1 · x» en la pantalla, q4 con los resultados de la prueba como dato, q5 sin la nota «9» y un solo papel) · verificador PASA a 320 y 375 tras corregir lo de la 2.ª ronda (ficha sin contradicción, error en coral y no en ámbar, cuentas con color por término) · videos en el almacenamiento del proyecto (precalculo/a1-expresion-*.mp4) · recorrido `scripts/precalculo/recorrido-a1.cjs`
- [ ] A2 Evaluar una expresión
- [ ] A3 Polinomios: monomio, binomio, trinomio y grado
- [ ] A4 Términos semejantes
- [ ] A5 Suma y resta de polinomios
- [ ] A6 Producto y cociente de igual base
- [ ] A7 Potencia de una potencia, de un producto y de un cociente
- [ ] A8 Exponente cero y exponentes negativos
- [ ] A9 La potencia no reparte sobre una suma
- [ ] A10 Simplificar con varias leyes
- [ ] A11 Exponentes fraccionarios y radicales
