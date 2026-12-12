# T2 Expresiones algebraicas · Aprender de Noether (casillas)

> Una casilla por Aprender del [plan](plan.md). Se marca al subir cada pieza (commit + push) y en la
> cola con `node scripts/cola/marcar.mjs pieza noether 0001-precalculo-fae expresiones-algebraicas.aprender <id>`.
> Base técnica: `src/precalculo/comun/` (piloto #853). Ids `pc-ea-aNN-…` (los Hacer de Gen son `pc-ea-hNN-…`).
> Historia común con Gen: la oficina de cooperación, Teo lleva las cuentas; números distintos de los Hacer.

- [x] A1 Qué es una expresión algebraica — `src/precalculo/expresiones-algebraicas/A1Expresion.jsx` · paquete `piezas/a01-expresion.jsx` (fila en `piezas.json`; nodo `precalculo/expresion-algebraica`) · problema antes (25 · asistentes + 300: ¿qué número cambia? → x, el hueco), predice y revela de E-A1 (3x con x = 5: 8, 15 o 35; tiras 3x contra 3 + x), partes de 5x² + x − 8 (el signo va con su término; x = 1 · x), simulador expresión contra ecuación (25x + 300 = 1 050 solo con x = 30) y clasificar cinco notas + ficha (definición de Stewart §1.3) · preguntas ea1-q1…q5 en `src/precalculo/preguntas.js` (prueba en frío en 2 rondas: q1 con opciones paralelas y sin eco, q3 con «x = 1 · x» en la pantalla, q4 con los resultados de la prueba como dato, q5 sin la nota «9» y un solo papel) · verificador PASA a 320 y 375 tras corregir lo de la 2.ª ronda (ficha sin contradicción, error en coral y no en ámbar, cuentas con color por término) · videos en el almacenamiento del proyecto (precalculo/a1-expresion-*.mp4) · recorrido `scripts/precalculo/recorrido-a1.cjs`
<<<<<<< HEAD
- [x] A2 Evaluar una expresión — `src/precalculo/expresiones-algebraicas/A2Evaluar.jsx` · paquete `piezas/a02-evaluar.jsx` (fila en `piezas.json`; nodo `precalculo/evaluar-expresion`) · simulador de la salida de campo (60d + 90p + 200: el número cae en su hueco con paréntesis), predice y revela del paréntesis (4x − 1 con x = −2 leído «4 − 2 − 1», y con x = 5 pegado «45 − 1»), predice y revela de E-A2 (−x² con x = −4 → −16; contraste (−x)²), ejemplo que se retira con 2x² − 3x + 1 (x = 3 resuelto, x = −1 falta el último paso, x = −2 solo) + ficha · preguntas ea2-q1…q6 (prueba en frío en 2 rondas: q4 con distractores creíbles y sin eco de la escalera; q5 sin la suma ya planteada) · verificador: ficha partida a 320 corregida (fórmula y asignación separadas) · videos precalculo/a2-evaluar-*.mp4 · recorrido `scripts/precalculo/recorrido-a2.cjs`
=======
- [ ] A2 Evaluar una expresión
>>>>>>> origin/main
- [x] A3 Polinomios: monomio, binomio, trinomio y grado — `src/precalculo/expresiones-algebraicas/A3Polinomios.jsx` · paquete `piezas/a03-polinomios.jsx` (fila en `piezas.json`; nodo `precalculo/polinomio`) · simulador «arma la fórmula» (3x², −5x, 9: el nombre sale del conteo; monociclo, bicicleta, triciclo), predice y revela del grado con x⁴ + 6 y xⁿ + 6 en vivo (siempre binomio, el grado cambia; un número solo es monomio de grado 0), ordenar 5 + 2x³ − x con los términos moviéndose (coeficiente principal) + respuesta abierta, porqué de los contraejemplos (x/2 + 2 contra x + 2/x evaluados en vivo; con x = 0 el segundo no existe; √x y √5) y clasificar cinco fórmulas + ficha (Stewart §1.3) · preguntas ea3-q1…q5 (prueba en frío en 3 rondas: q2 como predicción sin pista, q4 con distractores que compiten y sin el porqué escrito antes, q5 decidible con lo visto) · verificador PASA a 320 y 375 · videos precalculo/a3-polinomios-*.mp4 · recorrido `scripts/precalculo/recorrido-a3.cjs`
- [ ] A4 Términos semejantes
- [ ] A5 Suma y resta de polinomios
- [ ] A6 Producto y cociente de igual base
- [ ] A7 Potencia de una potencia, de un producto y de un cociente
- [ ] A8 Exponente cero y exponentes negativos
- [ ] A9 La potencia no reparte sobre una suma
- [ ] A10 Simplificar con varias leyes
- [ ] A11 Exponentes fraccionarios y radicales
