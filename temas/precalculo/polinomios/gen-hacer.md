# Operaciones con polinomios (Precálculo, T3) · los Hacer de Gen — casillas

> Etapa `polinomios.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/polinomios/plan.md` (Noether, PR #885). **Se marca
> cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** el evento de la oficina de cooperación. Teo (zorro
   con gorra) lo organiza; el estudiante sigue siendo el **analista de presupuestos** del T2;
   el gato con gafas comprueba poniendo números; el conejo es el pasante que se equivoca
   (los «encuentra el error»). Cifras inventadas, y se dice.
2. **Lo común es propio del tema** (`piezas/comun/`): `oficina.jsx`, `numeros.js`,
   `algebra.js` y `presupuesto.jsx` copiados del T2 (PR #892) más `evento.jsx` (polinomios en
   x, tabla de productos y semejantes que se juntan). El paquete se fusiona solo. Todo
   marcado para reemplazo por el teclado y revisor comunes (#849).
3. **Tabla de productos con fidelidad (plan §1):** si todos los términos son positivos se
   dibuja como área (anchos proporcionales); con signos es tabla sin baldosas y lo dice en
   pantalla. Nunca un área negativa.
4. **Paso 6:** objetos de la escena tomados de los ilustrados de Gemini ya revisados
   (`public/gestion-proyectos/ilustrados/`). La tabla de productos, los cuadrados de los
   productos notables, el cubo de bloques y la división larga van a mano: son modelos exactos.
5. **Puntaje con la escala de la casa** (§4 del plan). **A-B-C-D: solo h09** (1 de 10).
6. Conceptos `precalculo/*` nuevos: los crea Erwin (#880); hasta entonces `indexar --revisar`
   avisa que no están en el mapa de bases.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-po-h01-reparte | P1–P2 | Reparte el monomio | Escribir el producto; el monomio reparte casilla por casilla | fácil |
| [x] | pc-po-h02-ingreso | P3 | El ingreso del evento | Destapar la tabla de productos, juntar semejantes y escribir (se retira) | medio |
| [x] | pc-po-h03-cuentas-pasante | P1–P3 | Las cuentas del pasante | ¿Bien o error? y corregir; el gato prueba con x = 2 | medio |
| [x] | pc-po-h04-que-notable | P4–P5 | ¿Qué producto notable es? | Unir producto con su desarrollo (líneas que se dibujan) | fácil |
| [x] | pc-po-h05-cuadrado-stand | P4 | El cuadrado del stand | Tocar los pedazos que faltan del cuadrado y escribir | medio |
| [x] | pc-po-h06-desarrolla | P6–P7 | Desarrolla sin la tabla | Reconocer la forma y escribir el desarrollo | medio |
| [x] | pc-po-h07-costo-promedio | P8 | Costo promedio | Cada término entra al divisor; escribir el cociente | fácil |
| [x] | pc-po-h08-division-larga | P9 | Completa la división larga | Llenar los huecos de la división (ejemplo que se retira) | difícil |
| [x] | pc-po-h09-esta-bien | P10 | ¿Está bien la división? | A-B-C-D (la única) + comprobación con el algoritmo | medio |
| [x] | pc-po-h10-repaso | T2 + T3 | Repaso del evento | Escribir, tipos mezclados (Saber Pro) | medio |

## h01 · Reparte el monomio (spec)

- **Ingenio:** Teo arma la tarima del evento. m1–m2 (P1): al responder, los factores se
  despliegan (coeficientes ámbar que se multiplican; x cian agrupadas que se cuentan). m3–m5
  (P2): el monomio rosa reparte en la tabla de productos. m3 guiado: el analista toca cada
  casilla y ve salir cada producto; m4 y m5 escribe primero y la tabla confirma (M4). m3 y m4
  son área (todo positivo); m5 tiene signos y la tabla lo dice. Respaldo: concreto → símbolo
  (Fyfe et al., 2014), ejemplo que se retira (Renkl y Atkinson, 2003).
- **Contexto (20):** «Teo arma la tarima del evento. Cada medida es una fórmula en x (metros,
  cifras inventadas) y hay que multiplicarlas.» **Rol:** analista de presupuestos.
- **Reto (7):** «Multiplica: el monomio va a cada término.» · En juego: «Escribe el producto.» (3) ·
  «Escribe el producto, ya sin paréntesis.» (6)
- **Visual:** portada con Teo (170 px) entre la tarima en obra y la regla de madera ilustradas;
  en juego, Teo (104 px) con el título del caso, la hoja con el producto y la tabla grande.
- **Ítems:** m1 3x²·4x³ → 12x⁵ (E-P1) · m2 (−2x)·5x⁴ → −10x⁵ · m3 2x(x + 3) → 2x² + 6x (E-P2) ·
  m4 3x(x² + 2x + 4) → 3x³ + 6x² + 12x · m5 −4x(x² − 2x + 1) → −4x³ + 8x² − 4x. Retro propia por típico.
- **Puntaje:** fácil, 10 FP × % al primer intento.

## h02 · El ingreso del evento (spec)

- **Ingenio:** la tabla de productos no deja escapar ningún término. i1 e i2 guiados: el
  analista destapa cada casilla, toca «Juntar semejantes» y los productos del mismo grado se
  mueven a juntarse; luego escribe. i3 e i4: escribe primero y la tabla y los semejantes
  confirman (M4). i2 es el hilo del plan §1: (20 + x)(300 − 5x). Respaldo: ejemplo que se
  retira (Renkl y Atkinson, 2003); contigüidad y señalización (Mayer).
- **Contexto (22):** «La oficina vende boletas para su evento. Si la boleta sube x mil pesos, se
  venden 5x boletas menos (cifras inventadas).» **Rol:** analista de presupuestos.
- **Reto (11):** «Multiplica cada término por cada término y saca el ingreso.» · En juego:
  «Escribe el polinomio, ya reducido.» (5)
- **Visual:** portada con Teo entre el sobre de boletas y la bolsa de dinero ilustrados; en juego
  la hoja del producto, la tabla de productos (área en i1 e i4; tabla con signos en i2 e i3) y
  la franja de semejantes.
- **Ítems:** i1 (x + 2)(x + 3) → x² + 5x + 6 (E-P3) · i2 (20 + x)(300 − 5x) → −5x² + 200x + 6 000 ·
  i3 (2x − 1)(x + 4) → 2x² + 7x − 4 · i4 (x + 1)(x² + 2x + 3) → x³ + 3x² + 5x + 3.
- **Puntaje:** medio, 25 FP × % al primer intento.

## h03 · Las cuentas del pasante (spec)

- **Ingenio:** encontrar el error (M2). El pasante multiplicó en su libreta; el analista dice
  «Está bien» o «Tiene error» y, si lo tiene, escribe el lado derecho correcto. Siempre el gato
  comprueba con x = 2 en el producto original y en lo del pasante (≠ deja el error a la vista;
  = explica por qué e5, que parece corta, está bien). Respaldo: ejemplos con errores (Große y
  Renkl, 2007); refutación con contraejemplo numérico.
- **Contexto (23):** «El pasante multiplicó las fórmulas del evento en su libreta. Algunas líneas
  tienen error; otras no. El gato comprueba con x = 2.» **Rol:** analista de presupuestos.
- **Reto (8):** «Revisa cada línea: ¿está bien o tiene error?» · «Escribe el lado derecho correcto.» (6)
- **Visual:** portada con el conejo, la libreta anillada y la sumadora ilustradas; en juego, el
  conejo (se entristece si hubo error) junto a la libreta y el cuadro del gato con los dos valores.
- **Ítems:** e1 3x²·4x³ = 12x⁶ ✗ (E-P1) · e2 2x(x + 3) = 2x² + 3 ✗ (E-P2) · e3 (x + 4)(x − 1) =
  x² + 3x − 4 ✓ · e4 (x + 2)(x + 3) = x² + 6 ✗ (E-P3) · e5 (x + 1)(x² − x + 2) = x³ + x + 2 ✓.
- **Puntaje:** medio, 25 FP × % de líneas juzgadas y corregidas al primer intento.

## h04 · ¿Qué producto notable es? (spec)

- **Ingenio:** emparejar con movimiento. Tocar un producto y luego su desarrollo: una línea se
  dibuja entre los dos. Par correcto: la línea queda y aparece el nombre («cuadrado de un
  binomio», «suma por diferencia»). Par malo: la línea coral tiembla y la retro dice qué
  término lo delata. Cada ronda trae un desarrollo trampa que sobra (x² + 9, E-P4; y² − 16,
  E-P5) y al final se dice que no sale de ningún producto notable. Orden aleatorio.
  Respaldo: contraste de ejemplos y contraejemplos (Rittle-Johnson y Star, 2007).
- **Contexto (24):** «Teo arma los stands del evento. Para no multiplicar todo cada vez, usa
  productos notables: cuadrado de un binomio y suma por diferencia.» **Rol:** analista.
- **Reto (7):** «Une cada producto con su desarrollo.» · «Toca un producto y luego su
  desarrollo.» (8) · «Ahora toca su desarrollo.» (4)
- **Visual:** portada con Teo entre la carpa y la cinta métrica ilustradas; en juego, mesa de
  cartas de papel con las líneas de unión (verde = par, coral = no; además el nombre escrito).
- **Ítems:** r1 n1 (x + 3)², n2 (x − 3)², n3 (x + 3)(x − 3) contra x² + 6x + 9, x² − 6x + 9, x² − 9,
  x² + 9 · r2 n4 (2x + 1)², n5 (a + 5)(a − 5), n6 (y − 4)² contra 4x² + 4x + 1, a² − 25,
  y² − 8y + 16, y² − 16. Retro propia por cada par equivocado (18 textos).
- **Puntaje:** fácil, 10 FP × % de pares sin fallo.

## h05 · El cuadrado del stand (spec)

- **Ingenio:** encontrar el error con el dibujo. El pasante escribió (x + 3)² = x² + 9: en la tabla
  del cuadrado solo están sus dos esquinas (x² y 9); los otros pedazos son huecos punteados.
  El analista los toca, aparecen los dos rectángulos 3x, la nota del pasante se tacha, los
  semejantes se juntan y escribe el área completa. c3 (x − 4)² = x² − 16 (E-P5): tabla con signos,
  sin áreas, y (−4)(−4) = +16. Respaldo: revelar contra la intuición falsa (plan P4);
  concreto → símbolo (Fyfe et al., 2014).
- **Contexto (22):** «El pasante calculó el piso de un stand cuadrado de lado x + 3 y escribió
  x² + 9. Teo no está seguro.» **Rol:** analista de presupuestos.
- **Reto (9):** «Encuentra los pedazos que faltan y corrige el área.» · «Toca los pedazos que el
  pasante no puso.» (8) · «Escribe el área correcta, ya reducida.» (6)
- **Visual:** portada con Teo, el plano cuadriculado ilustrado y el conejo; en juego, el conejo
  con su nota y la tabla del cuadrado (área en c1, c2, c4).
- **Ítems:** c1 (x + 3)² → x² + 6x + 9 · c2 (x + 5)² → x² + 10x + 25 · c3 (x − 4)² → x² − 8x + 16 ·
  c4 (2x + 1)² → 4x² + 4x + 1. Típicos con retro propia (lo del pasante, un solo rectángulo, signos).
- **Puntaje:** medio, 25 FP × % al primer intento.

## h06 · Desarrolla sin la tabla (spec)

- **Ingenio:** microdesafíos encadenados. Primero tocar qué forma tiene el producto (cuadrado de
  un binomio / suma por diferencia / cubo de un binomio / ninguno: se multiplica), con retro
  propia por forma equivocada; luego escribir el desarrollo con el atajo. En (x + 2)³ el cubo
  se desarma en sus 8 bloques isométricos (1 x·x·x, 3 x·x·2, 3 x·2·2, 1 2·2·2; al resolver,
  6x², 12x, 8); en (x − 1)³ no hay bloques (no hay volumen negativo) y al resolver se ven los
  coeficientes 1, 3, 3, 1 con signos alternos. Respaldo: reconocer la estructura antes de
  operar (P7; Rittle-Johnson y Star, 2007).
- **Contexto (20):** «Teo pide áreas y volúmenes de stands y cajas del evento. Con un producto
  notable se calcula rápido, sin la tabla.» **Rol:** analista de presupuestos.
- **Reto (8):** «Di qué forma tiene y escribe el desarrollo.» · «¿Qué forma tiene este producto?» (5) ·
  «Escribe el desarrollo, ya reducido.» (5)
- **Visual:** portada con Teo entre las cajas de madera y el bloque de madera ilustrados; en
  juego la hoja grande del producto, las cuatro formas y los bloques del cubo.
- **Ítems:** d1 (x − 5)² → x² − 10x + 25 · d2 (3x + 2)(3x − 2) → 9x² − 4 · d3 (x + 2)(x + 5) → x² + 7x + 10 ·
  d4 (x + 2)³ → x³ + 6x² + 12x + 8 (E-P6) · d5 (x − 1)³ → x³ − 3x² + 3x − 1.
- **Puntaje:** medio, 25 FP × % de ítems con forma y desarrollo al primer intento.

## h07 · Costo promedio (spec)

- **Ingenio:** costo promedio = costo total ÷ asistentes (plan §1). La fracción se parte: cada
  término del dividendo baja con su propia copia del divisor (rosa) y se resuelve; el cociente
  sale en cian (leyenda en la hoja, además del color). q1 guiado («Partir la fracción»); q2–q4
  escribe primero y la fracción se parte para confirmar (M4). Al acertar, el gato multiplica de
  vuelta: divisor · cociente = dividendo ✓. Respaldo: ejemplo que se retira (Renkl y Atkinson,
  2003); comprobación por la operación inversa (plan P8).
- **Contexto (21):** «La oficina cobra el evento a las delegaciones. Costo promedio = costo total ÷
  número de asistentes (miles de pesos, cifras inventadas).» **Rol:** analista de presupuestos.
- **Reto (8):** «Divide cada término del costo entre el divisor.» · «¿Cuál es el costo promedio por
  asistente?» (7)
- **Visual:** portada con Teo entre la estiba de sillas y la bolsa de dinero ilustradas; en juego la
  hoja grande con la fracción que se parte y el cuadro del gato.
- **Ítems:** q1 (6x³ + 3x) ÷ 3x → 2x² + 1 (E-P7) · q2 (10x² + 5x) ÷ 5x → 2x + 1 · q3 (8x⁴ − 4x³ + 12x²) ÷ 4x² →
  2x² − x + 3 · q4 (9x³ − 6x) ÷ (−3x) → −3x² + 2 (sin contexto de asistentes: un divisor negativo no
  es un número de personas; es «la hoja de cálculo de Teo»).
- **Puntaje:** fácil, 10 FP × % al primer intento.

## h08 · Completa la división larga (spec)

- **Ingenio:** la división larga en columnas por grado (x³ | x² | x | NÚM., con color + rótulo),
  con los cuatro pasos de 1 573 ÷ 12 encendidos arriba (Divide, Multiplica, Resta y baja). Los
  huecos se llenan en orden. Ejemplo que se retira (M4): dl1 Teo hace los dos primeros pasos
  (aparecen con su nota) y el analista sigue; dl2 el analista divide y resta (los productos
  salen solos); dl3 primero toca los dos huecos «+0?» de x³ − 8 (E-P8) y escribe el cociente
  entero; dl4 cociente y residuo 3 (no «salió mal»: lo retoma h09). La fila que se resta va
  marcada «−( )»: el menos va a todos sus términos (E-P9, con retro propia). Respaldo: comparar
  con el procedimiento de números (Rittle-Johnson y Star, 2007); ejemplo que se retira (Renkl y
  Atkinson, 2003).
- **Contexto (25):** «Teo reparte el material del evento entre mesas y grupos. Las cantidades son
  polinomios, y se dividen como con números: divide, multiplica, resta, baja.» **Rol:** analista.
- **Reto (6):** «Completa los huecos de la división larga.» · Preguntas por hueco (≤ 9 palabras):
  «Resta (el menos va a los dos) y baja el 6.», «Divide: 3x ÷ x. ¿Qué va en el cociente?»,
  «Escribe el cociente completo.», «¿Cuál es el residuo?»…
- **Visual:** portada con Teo entre la estiba de sillas y el libro contable ilustrados; en juego,
  la hoja grande de la división con huecos punteados (el actual resaltado).
- **Ítems:** dl1 (x² + 5x + 6) ÷ (x + 2) → x + 3, residuo 0 · dl2 (2x² + 3x − 5) ÷ (x − 1) → 2x + 5, residuo 0 ·
  dl3 (x³ − 8) ÷ (x − 2) → x² + 2x + 4 · dl4 (x² + 3x + 5) ÷ (x + 1) → x + 2, residuo 3.
- **Puntaje:** difícil, 50 FP × % de divisiones sin fallo.

## h09 · ¿Está bien la división? (spec) — la única A-B-C-D

- **Ingenio:** no se repite la división: se comprueba con el algoritmo (dividendo = divisor ·
  cociente + residuo, y grado del residuo menor que el del divisor). El pasante entrega su ficha;
  el analista elige entre «Está bien», «El cociente no cuadra», «Se paró antes: el residuo aún
  cabe», «El residuo está mal» (orden aleatorio). Al responder, el gato arma la comprobación
  renglón por renglón con ✓/✗ y texto. v3 cuadra la igualdad pero el residuo aún cabe: la
  igualdad sola no basta. Respaldo: autoexplicación (Chi et al., 1994); comprobación por la
  operación inversa (plan P10).
- **Contexto (20):** «El pasante hizo las divisiones del reparto. No hace falta repetirlas: se
  comprueba que dividendo = divisor · cociente + residuo.» **Rol:** analista de presupuestos.
- **Reto (8):** «Revisa cada división: ¿está bien o qué falla?» · «¿La división del pasante está bien?» (6)
- **Visual:** portada con el conejo, la ficha de fichero ilustrada y el gato; en juego la ficha
  del pasante (dividendo, cociente, residuo) y el cuadro del gato que comprueba.
- **Ítems:** v1 (x² + 5x + 7) ÷ (x + 2) = x + 3, r 1 → bien · v2 (x² − 1) ÷ (x − 1) = x − 1 → el cociente
  no cuadra · v3 (x³ + x² + 2) ÷ x² = x, r x² + 2 → se paró antes · v4 (2x² + x + 1) ÷ (x + 1) = 2x − 1,
  r 2 → bien · v5 (x² + 4x + 6) ÷ (x + 2) = x + 2, r 0 → el residuo está mal. 20 retros propias.
- **Caso del día y sala:** sí (bloque `preguntas` con 3, cada una con su dato completo).
- **Puntaje:** medio, 25 FP × % de acierto.

## h10 · Repaso del evento (spec)

- **Ingenio:** práctica mezclada (M3). El informe de cierre del evento tiene ocho casillas,
  intercaladas T2 y T3 como en Saber Pro, cada una con su subtema escrito. m4 vuelve al ingreso
  de h02 con x = 10 (hilo). Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007).
- **Contexto (19):** «El evento terminó. El informe de cierre tiene ocho casillas con cuentas de los
  temas 2 y 3, mezcladas.» **Rol:** analista de presupuestos.
- **Reto (7):** «Llena las ocho casillas del informe de cierre.»
- **Visual:** portada con Teo, el tablero de corcho ilustrado y el gato; en juego, Teo con el
  informe de 8 casillas (✓/✗ además del color) y la hoja de cada caso.
- **Ítems:** m1 (3x² − 2x + 1) − (x² − 5x + 4) → 2x² + 3x − 3 · m2 2x³·(−3x²) → −6x⁵ · m3 (x − 5)(x + 5) → x² − 25 ·
  m4 ingreso con x = 10 → 7 500 · m5 (2x + 1)(x − 3) → 2x² − 5x − 3 · m6 (x + 4)² → x² + 8x + 16 ·
  m7 (12x³ − 8x²) ÷ 4x → 3x² − 2x · m8 residuo de (x² + 2x + 5) ÷ (x + 1) con cociente x + 1 → 4.
- **Caso del día y sala:** sí (3 preguntas con su dato completo).
- **Puntaje:** medio, 25 FP × % al primer intento.

## Pasada de alineación con los Aprender (polinomios.alinear)

Hecha el 14-dic con P1–P9 en main y P10 en el PR #1014 de Noether. Ids, puntajes, ítems y
respuestas intactos.

- [x] **h08 pasa a la galera de P9** (el único cambio de forma): P9, P10 y el video de Jane
  dividen en la galera colombiana (dividendo | divisor, cociente DEBAJO del divisor); h08 usaba
  la caja de EE. UU. (cociente arriba, divisor a la izquierda). Dos disposiciones distintas en el
  mismo tema confunden, así que h08 ahora arma la galera: divisor rosa arriba a la derecha con
  sus dos rayas, cociente cian debajo; el dividendo sigue en columnas por grado. Textos: «Va
  arriba» → «Va debajo del divisor: es el cociente»; «¿Qué va arriba?» → «¿Qué va en el cociente?».
- [x] **h08, el «resta» de P9:** P9 dice «Restar es cambiar el signo a TODO el renglón y sumar».
  «Resta (el menos va a los dos) y baja el 6.» → «Resta: cambia el signo a los dos, suma y baja
  el 6.»; la retro «El menos va a los dos» → «Cambia el signo a los dos». La fila «−( )» se queda.
- [x] **h06, «molde»:** P4–P7 llaman *molde* a la fórmula del producto notable. «Sí tiene forma»
  → «Sí tiene molde»; «aquí no hay atajo» → «aquí no hay molde»; «Ahora el atajo» → «Ahora el
  molde». Las cuatro formas ya eran las de P7, tal cual.
- [x] **h04, h05, h06, h10, «el término del medio»:** los Aprender nunca dicen «doble producto»;
  P4 dice «el término del medio son los dos productos cruzados». Siete retros cambiadas.
- [x] Vocabulario que ya coincidía y no se toca: tabla de productos y «Juntar semejantes» (P3),
  el monomio que reparte (P2), cuadrado de un binomio / suma por diferencia / cubo de un binomio
  (P4–P7), la fracción que se parte (P8), dividendo = divisor · cociente + residuo y «el residuo
  aún cabe» (P10, h09).
- [x] Personajes: Teo organiza el evento en los dos; Sofía solo aparece en los Aprender (P7, P8,
  P10) y el que se equivoca por escrito en los Hacer sigue siendo el conejo pasante.
- [x] Números distintos de los ejemplos de P1–P10 (P10 eligió los suyos distintos de h09).

Evidencia a 320 y 375 px (h08 completo con un error de signo, h06 a 375) en la carpeta del
proyecto `precalculo-polinomios/gen-hacer/alinear/`: sin errores de consola ni desborde; la galera
de dl3 (x³ + 0x² + 0x − 8) cabe a 320 (296 de 296 px).
