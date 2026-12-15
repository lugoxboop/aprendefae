# Precálculo · T5 Fracciones algebraicas — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-09 21:45 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesiones 22 («Suma y resta de expresiones
> algebraicas») y 23 («Multiplicación y división de expresiones algebraicas»), que siguen a factorización:
> son las expresiones **fraccionarias** (mapa en [`../plan-curso.md`](../plan-curso.md)). Texto guía:
> Stewart, Redlin y Watson, *Precálculo* 6.ª ed., §1.4 («Expresiones racionales»). Nombre en la app:
> «Fracciones algebraicas»; el término de Stewart, «expresión racional», se usa tal cual en la ficha.
> Estética: `temas/sistema-visual.md` (PR #853). **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**Una fracción algebraica se opera exactamente como una fracción de números; lo único nuevo es que, para
ver sus factores, primero hay que factorizar.** Todo el tema es una **pantalla partida**: a la izquierda la
cuenta con números del tema 1 (que ya saben), a la derecha la misma cuenta con polinomios, paso a paso y
con los mismos colores. Los primos de un número hacen el papel de los factores de un polinomio.

Hilo concreto: **la cumbre** de la oficina de cooperación. Costo promedio por delegado = costo total ÷
delegados (cociente de polinomios) y **dos traductores** que, juntos, terminan un documento: si uno tarda
a horas y el otro b, en una hora avanzan 1/a + 1/b (suma de fracciones algebraicas). Cifras inventadas y
dichas como tales.

Fidelidad (regla 10): la comparación número ↔ polinomio es exacta (es la misma aritmética); se advierte en
pantalla lo único que cambia: **los valores que anulan un denominador quedan prohibidos** (restricciones).

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| R1 | **Expresión racional y su dominio**: cociente de polinomios; el denominador no puede valer 0 | Olvidar las restricciones; creer que el numerador también las pone | **FI** con ejemplos y contraejemplos + mini **SIM**: mueves x y, donde el denominador se anula, la expresión «no existe» (hueco en la recta) | T1 N8, F (factorización) | `precalculo/expresion-racional` |
| R2 | **Simplificar**: factorizar y cancelar **factores**, nunca términos | (x + 2)/x = 2; (x² − 9)/(x − 3) = x − 3 | **Ya hecho: F11 del piloto #853** (PyR + ER). Aquí solo se enlaza; no se rehace | R1, F11 | `precalculo/simplificar-racional` |
| R3 | **Multiplicar**: factorizar todo, cancelar factores comunes, multiplicar lo que queda | Multiplicar primero y quedar con un polinomio enorme imposible de simplificar | **ER que se retira** en pantalla partida (⁴⁄₉ · ³⁄₈ junto a la algebraica) | R2, T1 N10 | `precalculo/producto-racional` |
| R4 | **Dividir**: multiplicar por el recíproco del divisor | Invertir la primera fracción o las dos | **ER** con el porqué («¿cuántas veces cabe?», como T1 N10) + autoexplicación | R3 | `precalculo/division-racional` |
| R5 | **Sumar y restar con igual denominador**: se opera el numerador **completo**, entre paréntesis | (x + 1)/(x − 2) − (x − 3)/(x − 2) = (x + 1 − x − 3)/(x − 2) | **PyR**: «¿cuánto da?» con x = 5 en las dos versiones; el paréntesis **se mueve** y reparte el signo | T2 A5 | `precalculo/suma-mismo-denominador` |
| R6 | **Mínimo común denominador**: el m. c. m. de los denominadores, con sus factores | Multiplicar todos los denominadores siempre (sale, pero enorme); tomar factores comunes sin el exponente mayor | **ER en pantalla partida**: m. c. m. de 12 y 18 con primos ↔ m. c. m. de x² − 4 y x + 2 con factores (misma tabla, mismos colores) | T1 N7, F (factorización) | `precalculo/mcd-algebraico` |
| R7 | **Sumar y restar con distinto denominador**: llevar al m. c. d., amplificar cada fracción, operar el numerador, simplificar | a/b + c/d = (a + c)/(b + d); amplificar solo el denominador | **ER que se retira** (procedimiento) con el problema de los traductores primero (problema antes de la explicación) | R5, R6 | `precalculo/suma-racional` |
| R8 | **Errores de reparto**: 1/x + 1/y ≠ 1/(x + y) y a/(b + c) ≠ a/b + a/c | Repartir el denominador como si fuera distributiva | **PyR** con números (x = 2, y = 3): ½ + ⅓ = ⅚, pero 1/5 ≠ ⅚. Luego «encuentra el error» de Gen | R7, T1 N9 | `precalculo/errores-racionales` |
| R9 | **Fracciones complejas** (una fracción dentro de otra): simplificar arriba y abajo, o multiplicar todo por el m. c. d. | Perderse en los niveles; cancelar entre pisos distintos | **ER que se retira** con los dos métodos lado a lado; el estudiante elige (autoexplicación: «¿por qué da lo mismo?») | R4, R7 | `precalculo/fraccion-compleja` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-R1 | Olvidar las restricciones del dominio | R1 |
| E-R2 | (x + 2)/x = 2 (cancelar términos) | R2 (F11) |
| E-R3 | Invertir la primera fracción al dividir | R4 |
| E-R4 | No repartir el signo menos en el numerador restado | R5 |
| E-R5 | a/b + c/d = (a + c)/(b + d) | R7 |
| E-R6 | 1/x + 1/y = 1/(x + y) | R8 |
| E-R7 | a/(b + c) = a/b + a/c | R8 |

## 3. Bases (mapa de bases)

- Del tema 1: `precalculo/mcd-mcm`, `precalculo/suma-fracciones`, `precalculo/producto-fracciones`,
  `precalculo/fracciones-combinadas`.
- Del tema 2: `precalculo/suma-resta-polinomios`.
- De factorización (ya en el mapa): `precalculo/factorizar`, `precalculo/factor-comun`,
  `precalculo/diferencia-de-cuadrados`, `precalculo/trinomio-x2-bx-c`.
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 9 de «Etiqueta». `precalculo/simplificar-racional`
  puede ser el nodo que ya tenga F11 en la integración (Erwin decide).
- **Subtemas**: `suma-resta` (R5–R8, sesión 22) · `multiplicacion-division` (R1–R4, R9, sesión 23). R1–R2
  se enseñan primero aunque el sílabo empiece por suma: sin dominio ni simplificación no se puede sumar.

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| R1 | ¿Qué valores no puede tomar x? | Escribir los valores | facil | 10 |
| R2 | ¿Se puede cancelar? | Ya propuesta en el piloto (F11) | medio | 25 |
| R3–R4 | Costo promedio por delegado | Escribir el resultado simplificado | medio | 25 |
| R4 | Encuentra el error (E-R3) | Tocar y corregir | medio | 25 |
| R5 | Encuentra el error (E-R4) | Tocar y corregir | medio | 25 |
| R6 | ¿Cuál es el m. c. d.? | Escribir el denominador común | medio | 25 |
| R7 | Los dos traductores | Escribir la suma simplificada | dificil | 50 |
| R8 | ¿Igual o distinto? (1/x + 1/y vs 1/(x + y)) | A-B-C-D (la única del tema) | facil | 10 |
| R9 | Simplifica la fracción compleja | Escribir el resultado | dificil | 50 |
| Repaso | Práctica mezclada T1 (fracciones) + T4 + T5, estilo Saber Pro | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 10.

## 5. Orden en el camino

R1 → H «¿Qué valores no?» → R2 (F11) → H «¿Se puede cancelar?» → R3 → R4 → H «Costo promedio» →
H «Encuentra el error» → R5 → H «Encuentra el error» → R6 → H «¿Cuál es el m. c. d.?» → R7 →
H «Los dos traductores» → R8 → H «¿Igual o distinto?» → R9 → H «Simplifica» → repaso mezclado.

## 6. Colores de este tema (tokens de `sistema-visual.md`; los del tema 1 para fracciones)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| Factor común que se cancela | `.t-fac` | rosa #F592CF | R2–R4, R6, R9 (el mismo rosa que en factorización y en los primos de T1) |
| Numerador | `.t-lin` | cian #4FC9E0 | R3–R9 |
| Denominador | `.t-cte` | ámbar #F2C14E | R3–R9 (como en T1 N8) |
| La fracción que divide (se voltea) | `.t-cuad` | violeta #B9A4FF | R4 (y R9 si hace falta): deja ver adónde va cada piso al voltearla. Decisión de Noether, 14-dic |
| El menos que reparte y su paréntesis | `.t-fac` | rosa #F592CF | R5 (y R7): como en el Hacer h05 de Gen («el menos rosa cae sobre él»). En R5 no se cancelan factores salvo al final de P4, sin menos rosa en esa pantalla. Decisión de Noether, 14-dic |
| Restricción (valor prohibido) | marco y rótulo «x ≠ …» en tinta | — | R1: posición y texto, **nunca coral** (no es un error del estudiante) |

Pantalla partida: los dos lados usan los mismos colores para el mismo papel. Máximo 4 colores. Mascota: el
zorro en la cumbre (R3, R7); en fracciones complejas, sin mascota.

## 7. Las cuatro preguntas

**Noether.** Idea: es la aritmética de fracciones del tema 1 con polinomios; factorizar es lo que deja ver
los factores. Confunde: cancelar términos, repartir el denominador, el signo menos en la resta y elegir el
común denominador. Formatos: ER que se retira en los procedimientos (multiplicar, dividir, sumar, fracciones
complejas), en **pantalla partida** con la versión numérica (aprender por analogía con un caso conocido:
Richland, Zur y Holyoak, 2007; comparación de procedimientos, Rittle-Johnson y Star, 2007); PyR en las
intuiciones falsas, comprobando con números (refutación); FI para la definición y el dominio.
**Jane.** _(pendiente: quizá ninguno; es procedimiento puro y lo cubre el ER animado)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

1. **F11 del piloto #853 es R2**: no se rehace; Erwin lo enlaza en la integración.
2. Se enseña dominio y simplificar (R1–R2) antes de sumar, aunque el sílabo ponga la suma en la sesión 22.
3. Las ecuaciones con fracciones algebraicas son del tema 6 (ecuaciones); aquí solo se opera.
4. **R6 dice «mínimo común denominador» completo** en pantalla: la sigla MCD de Stewart choca con el M. C. D. (máximo común divisor) de T1 N7; solo la ficha aclara la sigla. Los ejemplos de R6 cambian los x² − 4 y x + 2 del borrador porque ya los usa el Hacer h06 de Gen. Decisión de Noether, 14-dic.
