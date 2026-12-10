# Precálculo · T6 Ecuaciones — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-09 21:55 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesiones 24 (ecuaciones lineales), 25
> (cuadráticas) y 26 (aplicaciones); mapa en [`../plan-curso.md`](../plan-curso.md). Texto guía: Stewart,
> Redlin y Watson, *Precálculo* 6.ª ed., §1.5 («Ecuaciones») y §1.6 («Modelado con ecuaciones»).
> Estética: `temas/sistema-visual.md` (PR #853). **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**Resolver una ecuación es encontrar los números que la vuelven verdadera, sin romper el equilibrio.**
Cada paso cambia la ecuación por otra **equivalente** (mismas soluciones): lo que haces a un lado lo haces
al otro. La balanza del piloto (B0) es la escena para las lineales; para las cuadráticas, el cuadrado que
se completa (área) y el producto cero (F10).

Hilo concreto: **decisiones de la oficina de cooperación**: ¿cuántos días alcanza el presupuesto? (lineal),
¿qué tasa de interés simple hace falta? (despejar una fórmula), ¿qué ancho de pasillo deja un salón de
cierta área? (cuadrática). Cifras inventadas y dichas como tales. El sílabo pide el estilo Saber Pro:
plantear desde el texto y concluir en el contexto.

Fidelidad (regla 10): la balanza es exacta para sumar, restar, multiplicar y dividir **por un número
distinto de 0** en ambos lados. No representa bien multiplicar por una expresión con x (puede agregar
soluciones): ahí se cambia a la comprobación numérica y se dice por qué.

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| Q1 | **Qué es resolver**: solución, ecuaciones equivalentes, operar en ambos lados | Hacer la operación en un solo lado; «pasar al otro lado» como magia | **SIM** balanza (reutiliza B0 del piloto) + comprobación: el valor hallado se mete en la ecuación original | T2 A2, B0 | `precalculo/resolver-ecuacion` |
| Q2 | **Ecuaciones lineales**: deshacer en orden inverso | 2x + 6 = 10 → x + 6 = 5 (dividir solo un término); signo al «pasar» | **ER que se retira**; cada término **se mueve** de lado (regla 7) y el signo cambia en el movimiento, con su porqué (se sumó el opuesto a ambos lados) | Q1, T2 A4 | `precalculo/ecuacion-lineal` |
| Q3 | **Lineales con fracciones**: multiplicar **todos** los términos por el m. c. d. | Multiplicar solo las fracciones y no los enteros | **ER** + PyR con comprobación | Q2, T1 N7 | `precalculo/lineal-con-fracciones` |
| Q4 | **Sin solución e infinitas soluciones** | Creer que 0 = 5 es «un error de cuentas»; que 0 = 0 da x = 0 | **PyR**: «¿qué x cumple x + 1 = x + 2?» → la balanza nunca se equilibra | Q2 | `precalculo/casos-especiales-ecuacion` |
| Q5 | **Despejar una variable de una fórmula** (I = P·r·t → r) | Despejar a medias; dividir solo un factor | **ER que se retira** con el interés simple (Finanzas): cada letra es un número, mismo procedimiento que Q2 | Q2 | `precalculo/despejar-formula` |
| Q6 | **Cuadráticas por factorización** (producto cero) | (x − 2)(x − 3) = 6 → x − 2 = 6; dividir entre x | **Ya hecho: F10 del piloto #853.** Se enlaza; no se rehace | F10 | `precalculo/producto-cero` |
| Q7 | **Dividir entre x pierde soluciones**: x² = 3x | Dar solo x = 3 | **PyR** («¿cuántas soluciones?») → revela x = 0; pasa todo a un lado y factoriza | Q6 | `precalculo/perder-soluciones` |
| Q8 | **Completar el cuadrado** | Sumar (b/2)² solo a un lado; olvidar ± al sacar raíz | **SIM** de área (exacta con términos positivos): x² + 6x se parte y le falta la esquina de 9 para ser un cuadrado | T3 P4, Q1 | `precalculo/completar-cuadrado` |
| Q9 | **Fórmula cuadrática**: sale de completar el cuadrado en ax² + bx + c = 0 | Signo de −b; dividir solo la raíz entre 2a | **ER** de la deducción en pasos que se mueven + **FI** de la fórmula | Q8 | `precalculo/formula-cuadratica` |
| Q10 | **Discriminante**: b² − 4ac dice cuántas soluciones reales hay | Creer que siempre hay dos | **SIM**: deslizas a, b, c; el discriminante cambia de signo y el número de soluciones (0, 1, 2) cambia en vivo, con la parábola como apoyo (anticipa el tema 10) | Q9 | `precalculo/discriminante` |
| Q11 | **Elegir el método**: factorizar, raíz cuadrada, completar el cuadrado o fórmula | Usar siempre la fórmula, o el último método visto | **Diagrama** de decisión (como F9 del piloto); se practica **mezclado** | Q6–Q9 | `precalculo/elegir-metodo-cuadratica` |
| Q12 | **Ecuaciones con fracciones algebraicas** y **soluciones extrañas** | No comprobar; aceptar un valor que anula un denominador | **ER** + **PyR** «¿sirve x = 2?» con la restricción de T5 R1 | Q3, T5 R7 | `precalculo/ecuacion-racional` |
| Q13 | **Plantear desde un problema**: leer → nombrar la incógnita → traducir → resolver → responder en el contexto | Traducir «el doble de la suma» mal; no descartar soluciones sin sentido (−4 personas) | **ER que se retira** con cuatro problemas (presupuesto, interés, salón, mezcla) + **VID** de Jane: la historia de un problema que se traduce a ecuación, escena a escena | Q2, Q9 | `precalculo/plantear-ecuacion` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-Q1 | 2x + 6 = 10 → x + 6 = 5 | Q2 |
| E-Q2 | 3x − 4 = 8 → 3x = 4 (signo al pasar) | Q2 |
| E-Q3 | x/2 + 3 = 5 → x + 3 = 10 | Q3 |
| E-Q4 | (x − 2)(x − 3) = 6 → x = 8 o x = 9 | Q6 |
| E-Q5 | x² = 3x → x = 3 (se pierde x = 0) | Q7 |
| E-Q6 | x² = 16 → x = 4 (se pierde −4) | Q8 |
| E-Q7 | Fórmula: x = −b ± √(b² − 4ac) / 2a (divide solo la raíz) | Q9 |
| E-Q8 | Aceptar una solución que anula un denominador | Q12 |
| E-Q9 | Responder −4 personas | Q13 |

## 3. Bases (mapa de bases)

- Del tema 1: `precalculo/mcd-mcm`, `precalculo/operaciones-con-signos`, `precalculo/potencias-y-raices`.
- Del tema 2: `precalculo/evaluar-expresion`, `precalculo/terminos-semejantes`.
- Del tema 3: `precalculo/cuadrado-binomio`. De factorización (en el mapa): `precalculo/factorizar`.
- Del tema 5: `precalculo/expresion-racional`, `precalculo/suma-racional`.
- De Fundamentos: `fundamentos/igualdad`, `fundamentos/ecuacion`.
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 13 de «Etiqueta» (`producto-cero` puede ser el
  nodo de F10 en la integración).
- **Subtemas**: `lineales` (Q1–Q5, sesión 24) · `cuadraticas` (Q6–Q11, sesión 25) · `aplicaciones` (Q12–Q13,
  sesión 26).

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| Q1–Q2 | Equilibra y despeja | Escribir x (revisor acepta equivalentes) | facil | 10 |
| Q2–Q3 | Encuentra el error (E-Q1, E-Q2, E-Q3) | Tocar y corregir | medio | 25 |
| Q4 | ¿Una, ninguna o infinitas? | A-B-C-D (la única del tema) | facil | 10 |
| Q5 | ¿Qué tasa hace falta? | Despejar y escribir el número | medio | 25 |
| Q6–Q7 | Encuentra el error (E-Q4, E-Q5) | Tocar y corregir | medio | 25 |
| Q8–Q9 | Resuelve la cuadrática | Escribir las soluciones | medio | 25 |
| Q10 | ¿Cuántas soluciones? | Escribir el discriminante y decidir | facil | 10 |
| Q11 | Elige el método (mezclado) | Decidir y resolver | dificil | 50 |
| Q12 | ¿Sirve esa solución? | Tocar la que se descarta | medio | 25 |
| Q13 | Plantea y resuelve (estilo Saber Pro) | Escribir la ecuación y la respuesta | dificil | 50 |
| Repaso | Práctica mezclada T4–T6 | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 11.

## 5. Orden en el camino

Q1 → Q2 → H «Equilibra y despeja» → H «Encuentra el error» → Q3 → Q4 → H «¿Una, ninguna o infinitas?» →
Q5 → H «¿Qué tasa?» → Q6 (F10) → Q7 → H «Encuentra el error» → Q8 → Q9 → H «Resuelve» → Q10 →
H «¿Cuántas soluciones?» → Q11 → H «Elige el método» → Q12 → H «¿Sirve?» → Q13 → H «Plantea» → repaso.

## 6. Colores de este tema (tokens de `sistema-visual.md`)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| Término con x² | `.t-cuad` | violeta #B9A4FF | Q6–Q12 |
| Término con x / la incógnita | `.t-lin` | cian #4FC9E0 | todo el tema |
| Constante | `.t-cte` | ámbar #F2C14E | todo el tema |
| La operación que se aplica a ambos lados | `.t-fac` | rosa #F592CF | Q1–Q5, Q8: aparece **igual** en los dos platos de la balanza |

Máximo 4 colores. Mascota: el panda de la balanza (B0, fiel) en Q1–Q4; el zorro en los problemas de Q13;
en completar el cuadrado y la fórmula, sin mascota.

## 7. Las cuatro preguntas

**Noether.** Idea: resolver es encontrar los números que hacen verdadera la igualdad, con pasos que no
cambian las soluciones; y comprobar. Confunde: operar en un solo lado o en un solo término, perder
soluciones (dividir entre x, olvidar ±), la fórmula mal escrita, y traducir el problema. Formatos: SIM
donde hay relación (balanza, completar el cuadrado, discriminante), ER que se retira en los procedimientos
(lineales, despejar, plantear), PyR en las intuiciones falsas (casos especiales, perder soluciones,
soluciones extrañas), diagrama de decisión para elegir método con práctica mezclada (Rohrer y Taylor, 2007).
Respaldo: ejemplo resuelto que se retira (Renkl y Atkinson, 2003); comparar métodos de solución
(Rittle-Johnson y Star, 2007); autoexplicación en cada paso (Chi y otros, 1994).
**Jane.** _(pendiente: Q13 historia del problema)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

1. **Se reutiliza el piloto #853:** B0 (balanza) en Q1 y F10 (producto cero) como Q6; no se rehacen.
2. **Despejar fórmulas (Q5) y ecuaciones con fracciones algebraicas (Q12) entran**: Stewart los trae en
   §1.5 y el énfasis del sílabo (problemas de la profesión) los necesita.
3. Ecuaciones con radicales y con valor absoluto **no** entran (el sílabo no las nombra).
