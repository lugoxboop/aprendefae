# Cálculo 1 · T1 Desigualdades lineales y no lineales — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesiones 2–4 · Stewart Cálculo 7.ª, Apéndice A (ej. 1–38, 43–60) · «Revisar casos de factorización».
> Plan del curso y colores: [`../plan-curso.md`](../plan-curso.md). Leyenda: **ER** ejemplo resuelto · **SIM** simulador · **FI** ficha · **PyR** predice y revela · **VID** video (Jane) · **H** Hacer (Gen).

## 1. La idea que une el tema

**Una desigualdad no pregunta «¿cuál número?», pregunta «¿qué números?»: la respuesta es un pedazo de recta.**

Contexto: el **umbral electoral**. Un partido necesita al menos cierto porcentaje de votos para
conservar su personería; «al menos» es ≥, y la respuesta es todo un intervalo de resultados posibles.
(Datos de ejemplo inventados y dichos como tales; no se afirma la cifra legal vigente.)

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| D1 | **Intervalos**: notación de intervalo, corchete vs. paréntesis, ∞ siempre abierto | [3, ∞]; confundir (2, 5) con el punto (2, 5) | **FI** con la recta numérica: punto lleno ↔ corchete, punto vacío ↔ paréntesis. Ejemplo: «al menos 3 %» = [3, 100] | leer-grafica | `calculo-1/intervalos` |
| D2 | **Desigualdad lineal**: se despeja como una ecuación, salvo una cosa | Tratar «<» como «=» y dar un solo número | **ER** que se retira (procedimiento). Primer ejemplo: costo de campaña ≤ tope | ecuacion | `calculo-1/desigualdad-lineal` |
| D3 | **Multiplicar o dividir por un negativo invierte el sentido** | Olvidarlo: −2x < 6 → x < −3 | **PyR**: «si 2 < 5, ¿qué pasa con −2 y −5?». Revela en la recta numérica: multiplicar por −1 es **reflejar** la recta, y el orden se voltea. (La balanza no sirve aquí y se dice) | D2 | `calculo-1/desigualdad-signo` |
| D4 | **Desigualdad doble**: a < bx + c ≤ d, se opera en las tres partes | Operar solo en el centro; invertir solo un lado | **ER** con retirada | D2, D3 | `calculo-1/desigualdad-doble` |
| D5 | **Desigualdad no lineal (polinomial)**: factorizar, puntos críticos, **tabla de signos** | Resolver x² < 9 como x < ±3; «dividir» entre x | **SIM** «la tabla de signos viva»: mueves x por la recta y cada factor muestra su signo; el producto se pinta. Es una relación (x ↔ signo). + **ER**. + **VID** corto de Jane (la parábola sube y baja cruzando el eje: el signo cambia en las raíces) | D1, precalculo/factorizar | `calculo-1/desigualdad-polinomial` |
| D6 | **Desigualdad racional**: el denominador también da puntos críticos y **nunca** se incluye | Multiplicar en cruz sin saber el signo; incluir el cero del denominador | **PyR** «¿puedo multiplicar por x−1?» (si es negativo se invierte: no sé) → ER con tabla de signos | D5, precalculo/fracciones-algebraicas | `calculo-1/desigualdad-racional` |
| D7 | **Valor absoluto como distancia**: \|x − a\| = distancia de x a a | \|x\| = x siempre; \|−x\| = −x | **FI** + mini **SIM**: arrastras x y ves la distancia a «a» medida. Contexto: margen de error de una encuesta, \|p − 52\| ≤ 3 | D1, valor-absoluto | `calculo-1/valor-absoluto` |
| D8 | **Ecuaciones y desigualdades con valor absoluto**: \|x−a\| < r ↔ a−r < x < a+r; \|x−a\| > r ↔ dos pedazos | \|x\| > 3 → −3 < x < 3; olvidar la rama negativa | **ER** con retirada, siempre con la imagen de la distancia. Cierre: la encuesta 52 % ± 3 → [49, 55] | D4, D7 | `calculo-1/desigualdad-valor-absoluto` |
| D9 | **Estrategia**: ¿qué tipo es y qué hago primero? | Aplicar tabla de signos a todo, o despejar una racional en cruz | **Diagrama** de decisión: ¿lineal? ¿polinomio? ¿fracción? ¿valor absoluto? Se practica mezclado (Gen) | D2–D8 | `calculo-1/desigualdades` |

> Nota de conteo: D9 es diagrama de cierre; el tema tiene 9 ideas.

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea | Señal |
|---|---|---|---|
| E-D1 | −2x < 6 → x < −3 | D3 | Prueba x = 0: cumple −0 < 6 y no cumple 0 < −3 |
| E-D2 | x² < 9 → x < 3 | D5 | Prueba x = −5: 25 < 9 es falso, pero −5 < 3 |
| E-D3 | (x+1)/(x−1) ≥ 0 multiplicando por (x−1) sin más | D6 | ¿Y si x − 1 es negativo? |
| E-D4 | x = 1 en la solución de algo/(x−1) | D6 | No se divide entre 0 |
| E-D5 | \|x\| > 3 → −3 < x < 3 | D8 | Lejos del 0 son dos pedazos |
| E-D6 | [3, ∞] | D1 | ∞ no es un número: no se alcanza |

## 3. Bases

`fundamentos/igualdad`, `fundamentos/ecuacion`, `fundamentos/leer-grafica` (existen) ·
`precalculo/factorizar` y `precalculo/fracciones-algebraicas` (piloto) · **nuevas**:
`fundamentos/intervalos`, `fundamentos/valor-absoluto` (ficha corta: distancia al 0).

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| D1 | Pinta el intervalo | Arrastrar extremos y tocar lleno/vacío en la recta | facil | 10 |
| D2–D3 | Despeja (con E-D1) | Escribir el intervalo | facil | 10 |
| D3 | Encuentra el error (E-D1) | Tocar el paso malo y corregir | medio | 25 |
| D4 | El presupuesto entre dos topes | Escribir | medio | 25 |
| D5 | Arma la tabla de signos | Tocar + / − por casilla y escribir la solución | medio | 25 |
| D6 | ¿Lo incluyo o no? | Clasificar puntos críticos | medio | 25 |
| D7–D8 | El margen de error | Escribir el intervalo (A-B-C-D, la única de la tanda) | medio | 25 |
| D9 | Mezclado | 6 ítems al azar | dificil | 50 |

## 5. Orden

D1 → H «Pinta el intervalo» → D2 → D3 (PyR) → H «Despeja» + «Encuentra el error» → D4 → H → D5 (SIM + ER + VID) →
H «Tabla de signos» → D6 → H → D7 → D8 → H «Margen de error» → D9 → H mezclado. Repaso a los 2 y 7 días.

## 6. Las cuatro preguntas

**Noether.** Idea: la respuesta es un conjunto, no un número. Confunde: el signo al multiplicar por
negativo (D3) y tratar x² < 9 como lineal (D5). Formatos: PyR para D3 y D6 porque son intuiciones que
fallan (error predicho y refutado se recuerda, hipercorrección: Butterfield y Metcalfe, 2001); SIM para
D5 (signo ↔ posición es una relación); ER que se retira para los procedimientos (Renkl y Atkinson).
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 9 (D1–D9) en `piezas/`, con `piezas.json` (ids `c1-des-a01…a09`). Vista previa solo en
desarrollo: `/piloto-calculo/`. Recorridos como estudiante, con un error típico cada uno
(`scripts/calculo-1-recorrido.cjs`), a 320 y 375 px: 9/9 terminan, 0 errores de consola, 0 desborde.
Pendiente: aprobación de Mateo, revisión de Jane y Gen, nodos `calculo-1/*` en el mapa de bases (Erwin)
y la prueba en frío de los enunciados de práctica.
