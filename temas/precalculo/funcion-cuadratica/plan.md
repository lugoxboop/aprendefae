# Precálculo · T10 Función cuadrática — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-10 09:13 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesión 41 «función cuadrática»; mapa en
> [`../plan-curso.md`](../plan-curso.md). Texto guía: Stewart, Redlin y Watson, *Precálculo*
> (funciones cuadráticas, máximos y mínimos, cap. 3 de la 7.ª ed.). Ingreso y utilidad: Haeussler y
> Paul (apoyo del sílabo). Estética: `temas/sistema-visual.md` (PR #853).
> **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**La función cuadrática no cambia a ritmo constante como la lineal: sube cada vez menos, se
detiene en el vértice y se devuelve.** Ese punto de giro es el máximo o el mínimo, y casi todo el
tema consiste en encontrarlo y leerlo. Es una sola sesión: el tema reúne lo ya construido (evaluar,
dominio y rango de T9; completar el cuadrado, fórmula y discriminante de T6; signo de la parábola de
T8) alrededor de la gráfica.

Hilo concreto: **la oficina de la delegación** vende las memorias de la cumbre: si sube el precio,
vende menos ejemplares; el ingreso I(p) = p · (ventas) es cuadrático y tiene un precio que lo hace
máximo. Cifras inventadas y dichas como tales.

Fidelidad (regla 10): la **parábola** dibujada es la función, no una metáfora. La **tabla de
diferencias** (las diferencias de las salidas cambian, las segundas diferencias son constantes) es
exacta para distinguirla de la lineal. No se usa el «lanzamiento de una pelota» como contexto
principal: es física, no del mundo de Finanzas y RR. II.; solo puede aparecer como ejemplo extra.

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| C1 | **Qué es una función cuadrática**: f(x) = ax² + bx + c con a ≠ 0; su gráfica es una parábola | Creer que a puede ser 0; creer que crece como la lineal | **PyR** (problema antes): tabla de una lineal y de una cuadrática; «¿cuánto sube la siguiente?»; las primeras diferencias de la cuadrática cambian, las segundas no. **FI** con ejemplos y contraejemplos (x² + 1/x, 3x + 2) | T9 L1, L7 | `precalculo/funcion-cuadratica` |
| C2 | **Qué hace cada coeficiente**: el signo de a abre hacia arriba o hacia abajo, \|a\| la hace más angosta o más ancha, c es el corte con el eje y | Creer que c mueve la parábola de lado; creer que b sola mueve el vértice hacia arriba | **SIM** (relación entre variables): deslizas a, b, c; la parábola cambia en vivo con el mismo color por coeficiente; c marca siempre el punto (0, c) | C1, T9 L7 | `precalculo/coeficientes-parabola` |
| C3 | **Vértice y eje de simetría**: x = −b/(2a); el vértice es (−b/(2a), f(−b/(2a))) | Olvidar el signo menos; dar solo la x del vértice; creer que el eje es y = … | **ER que se retira** con el porqué: el eje queda justo en medio de las dos raíces (−b/(2a) es el promedio de las dos soluciones de la fórmula). Autoexplicación: «¿por qué el promedio de las raíces?» | C2, T6 Q9 | `precalculo/vertice` |
| C4 | **Forma canónica** f(x) = a(x − h)² + k: el vértice se lee directo, (h, k) | Leer el vértice de a(x − 3)² + 2 como (−3, 2) | **ER que se retira**: completar el cuadrado (T6 Q8) con los términos que se mueven; luego **PyR** «¿dónde está el vértice de (x − 3)²?» revelado en la gráfica: x = 3 hace 0 el paréntesis | C3, T6 Q8 | `precalculo/forma-canonica` |
| C5 | **Cortes con el eje x**: las soluciones de ax² + bx + c = 0; el discriminante dice si son 2, 1 o 0 | Creer que toda parábola corta el eje x; confundir corte con el eje x y con el eje y | **SIM** de C2 con el discriminante a la vista: al bajar la parábola, los dos cortes se juntan en uno y desaparecen. Conecta con T6 Q10 y T8 D11 | C2, T6 Q6, Q9, Q10 | `precalculo/cortes-parabola` |
| C6 | **Graficar a mano**: vértice, corte con y, cortes con x, simetría | Calcular muchos puntos sin orden; no usar la simetría para el punto espejo | **ER que se retira**: los puntos aparecen en orden y el punto espejo **salta** al otro lado del eje (regla 7) | C3, C5 | `precalculo/graficar-cuadratica` |
| C7 | **Máximo o mínimo**: si a > 0 el vértice es mínimo, si a < 0 es máximo; el valor es k | Decir «máximo en x = 3» cuando lo pedido es el valor; confundir máximo con mínimo | **PyR** «¿cuál es el mayor valor de −x² + 6x?» + **FI** de las dos aperturas | C3, C4 | `precalculo/maximo-minimo` |
| C8 | **Dominio y rango**: dominio ℝ; rango [k, ∞) o (−∞, k] | Dar ℝ como rango; usar h en lugar de k | **ER** corto que termina en intervalo (T8 D1), con la franja del rango pintada en el eje y | C7, T9 L3, T8 D1 | `precalculo/dominio-rango-cuadratica` |
| C9 | **Optimizar**: ingreso I(p) = p(200 − 4p), utilidad U = I − C; el precio o la cantidad que da el máximo | Responder con el ingreso cuando se pide el precio, o al revés; no decir qué significa | **VID** de Jane (historia: subir el precio vende menos, hasta que el ingreso empieza a caer) + **ER** en el contexto con la respuesta en palabras | C7, T9 L9, T8 D12 | `precalculo/optimizar-cuadratica` |
| C10 | **Elegir el camino**: ¿vértice con −b/(2a) o con forma canónica?, ¿qué pide la pregunta: x del vértice o valor? | Hacer siempre todo el procedimiento aunque baste una lectura | **Diagrama** de decisión + práctica **mezclada** (Rohrer y Taylor, 2007) | C1–C9 | `precalculo/elegir-cuadratica` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-C1 | f(x) = 0x² + 3x + 1 «es cuadrática» | C1 |
| E-C2 | En x² + 2x + 5, «c = 5 sube la parábola y también la corre a la derecha» | C2 |
| E-C3 | Vértice de x² − 6x + 1 en x = −3 (sin el signo menos de −b) | C3 |
| E-C4 | Vértice de 2(x − 3)² + 1 en (−3, 1) | C4 |
| E-C5 | x² + 4 «corta el eje x en ±2» | C5 |
| E-C6 | Máximo de −x² + 6x «es 3» (es la x; el valor es 9) | C7 |
| E-C7 | Rango de (x − 1)² + 2 = [1, ∞) | C8 |
| E-C8 | I(p) = p(200 − 4p): «el ingreso máximo es 25» (es el precio; el ingreso es 2 500) | C9 |

## 3. Bases (mapa de bases)

- Del tema 3: cuadrado de un binomio (para expandir la forma canónica).
- Del tema 4: factorizar trinomios (cortes por factorización).
- Del tema 6: cuadráticas por factorización (Q6), completar el cuadrado (Q8), fórmula (Q9),
  discriminante (Q10).
- Del tema 8: intervalos (D1), signo de la parábola (D10), sin puntos de corte (D11).
- Del tema 9: función y evaluar (L1–L2), dominio y rango (L3), función lineal (L7), modelo
  lineal (L9).
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 10 de «Etiqueta».
- **Subtemas**: una sola sesión (41): `grafica-cuadratica` (C1–C6) · `maximo-y-aplicaciones`
  (C7–C9); C10 cierra el tema.

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| C1 | ¿Lineal o cuadrática? | Clasificar tablas por sus diferencias | facil | 10 |
| C2 | Empareja la parábola | Unir cada f(x) con su gráfica | facil | 10 |
| C3–C4 | Encuentra el vértice | Escribir (h, k) (revisor acepta fracciones equivalentes) | medio | 25 |
| C3–C4 | Encuentra el error (E-C3, E-C4) | Tocar el paso malo y corregir | medio | 25 |
| C5 | ¿Cuántos cortes con el eje x? | A-B-C-D (la única del tema) | facil | 10 |
| C6 | Grafica con cinco puntos | Arrastrar los puntos a la cuadrícula | medio | 25 |
| C7–C8 | Máximo, mínimo y rango | Escribir el valor y el rango en intervalo | medio | 25 |
| C6–C8 | Encuentra el error (E-C6, E-C7) | Tocar y corregir | dificil | 50 |
| C9 | ¿A qué precio vender las memorias? | Plantear, escribir el precio y el ingreso máximo en palabras | dificil | 50 |
| C10 | Problema tipo Saber Pro (mezclado) | Decidir el camino y escribir | dificil | 50 |
| Repaso | Práctica mezclada T8–T10 | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 11.

## 5. Orden en el camino

C1 → H «¿Lineal o cuadrática?» → C2 → H «Empareja» → C3 → C4 → H «Encuentra el vértice» →
H «Encuentra el error» → C5 → H «¿Cuántos cortes?» → C6 → H «Grafica» → C7 → C8 →
H «Máximo, mínimo y rango» → H «Encuentra el error» → C9 (+ VID) → H «¿A qué precio?» → C10 →
H «Saber Pro» → repaso.

## 6. Colores de este tema (tokens de `sistema-visual.md`)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| a y el término ax² (la apertura) | `.t-cuad` | violeta #B9A4FF | todo el tema |
| b y el término bx | `.t-lin` | cian #4FC9E0 | C2–C3 |
| c y el corte con el eje y; k y el vértice | `.t-cte` | ámbar #F2C14E | todo el tema |
| h y el eje de simetría | `.t-fac` | rosa #F592CF | C3–C6 |

Coherente con el piloto: x² violeta, x cian, constante ámbar. Máximo 4 colores; coral solo para
error. Mascota: el zorro de la delegación solo en C9 y C10 (quien pregunta); en las gráficas, **sin
mascota**.

## 7. Las cuatro preguntas

**Noether.** Idea: la cuadrática cambia a ritmo que cambia, tiene un punto de giro (el vértice) que
es su máximo o mínimo, y su gráfica se lee desde sus coeficientes o desde la forma canónica.
Confunde: a = 0, el signo de −b/(2a), el vértice de a(x − h)² + k con h cambiado de signo, que toda
parábola corta el eje x, y responder con la x cuando se pide el valor. Formatos: PyR + FI para
la definición (C1); SIM donde hay relación entre variables (C2, C5); ER que se retira en los
procedimientos (C3, C4, C6, C8); PyR en las intuiciones falsas (C4, C7); VID + ER en la historia de
optimizar (C9); diagrama + práctica mezclada (C10). Respaldo: problema antes de la explicación
(Kapur, 2014); ejemplo resuelto que se retira (Renkl y Atkinson, 2003); representaciones enlazadas
con el mismo color (Ainsworth, 2006); práctica intercalada (Rohrer y Taylor, 2007). Dificultades con
la parábola y sus parámetros documentadas en Zaslavsky (1997).
**Jane.** _(pendiente: C9, subir el precio vende menos, 20–30 s)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

1. **Una sola sesión → 10 ideas**, apoyadas en lo ya hecho en T6, T8 y T9; no se repiten
   completar el cuadrado ni la fórmula: se enlazan (botón «¿Te perdiste?»).
2. **Transformaciones generales de gráficas no entran** (traslaciones y reflexiones de cualquier
   función); solo lo que la forma canónica dice de la parábola.
3. **La deducción del vértice** se muestra como el promedio de las raíces (sale de la fórmula de
   T6) y, para las que no cortan el eje x, por la forma canónica; no se usa derivada.
4. **Contexto principal: ingreso y utilidad** (Finanzas); el tiro parabólico no entra como
   contexto principal.
