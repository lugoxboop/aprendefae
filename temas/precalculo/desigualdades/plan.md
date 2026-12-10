# Precálculo · T8 Intervalos y desigualdades — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-10 07:10 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesiones 35 (operaciones entre
> intervalos), 36 (desigualdades lineales) y 37 (desigualdades cuadráticas); mapa en
> [`../plan-curso.md`](../plan-curso.md). Texto guía: Stewart, Redlin y Watson, *Precálculo* 6.ª ed.,
> §1.1 (conjuntos e intervalos) y §1.7 (desigualdades). Aplicaciones de ingreso y costo: Haeussler y
> Paul (apoyo del sílabo). Estética: `temas/sistema-visual.md` (PR #853).
> **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**Una desigualdad no tiene una respuesta: tiene un pedazo de recta.** Resolver 2x + 1 < 7 no da
«x = 3»; da **todos** los números a la izquierda de 3. Por eso el tema arranca con los intervalos
(cómo se escribe y se dibuja un pedazo de recta), sigue con las reglas para despejar sin romper el
sentido de la desigualdad y cierra con las cuadráticas, donde la pregunta es **dónde un producto es
positivo o negativo**.

Hilo concreto: **la oficina de una delegación que prepara una cumbre** (la misma de T7): el presupuesto
que no se puede pasar («a lo sumo»), el mínimo de votos para aprobar («al menos»), el rango de
temperaturas del salón, la utilidad de vender las memorias del evento (I − C ≥ 0). Cifras inventadas
y dichas como tales.

Fidelidad (regla 10): la **recta numérica** con la franja sombreada es exacta para intervalos. El
«espejo en 0» para multiplicar por −1 es exacto (x ↦ −x refleja la recta y voltea el orden). La
**parábola sobre el eje** es exacta para el signo de ax² + bx + c. La balanza **no** se usa aquí: una
balanza inclinada sugiere que multiplicar por un negativo la sigue dejando inclinada al mismo lado,
que es justo lo falso.

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| D1 | **Intervalos**: tres formas del mismo conjunto: desigualdad (−2 < x ≤ 5), recta (punto hueco o lleno) e intervalo (−2, 5] | Paréntesis contra corchete; [3, ∞]; confundir (2, 5) con el punto (2, 5) | **FI** con ejemplos y contraejemplos + **SIM**: arrastras los extremos y tocas cada uno para abrirlo o cerrarlo; las tres formas cambian juntas, mismo color por extremo | T1 N1, N13 | `precalculo/intervalos` |
| D2 | **Unión e intersección de intervalos**: ∪ = está en uno **o** en otro; ∩ = está en los dos | Unión como «lo que queda en medio»; no ver que la intersección puede ser ∅; extremos al cruzar abierto con cerrado | **SIM**: dos franjas de color sobre la recta; un interruptor ∪ / ∩ pinta el resultado y lo escribe en notación de intervalo | D1, T1 N13 | `precalculo/operaciones-intervalos` |
| D3 | **Qué es resolver una desigualdad**: el conjunto solución es todo lo que la cumple | Dar un número («x = 3») como respuesta; tratar «<» como «=» | **PyR** (problema antes de la explicación): «¿qué números cumplen 2x + 1 < 7?»; quien da 3 lo prueba y falla, luego prueba 0, −10, 2,9; la recta se va pintando punto a punto hasta la franja | D1, T6 Q1 | `precalculo/solucion-desigualdad` |
| D4 | **Propiedades**: sumar o restar conserva el sentido; multiplicar o dividir por positivo lo conserva; **por negativo lo invierte**, con su porqué | Olvidar voltear; voltear al restar un negativo; voltear al dividir entre un positivo cuando hay un signo menos en otro término | **PyR** «−2 < 5; multiplica por −1: ¿sigue siendo menor?» + **SIM** del espejo en 0: los dos puntos se reflejan y el orden se invierte delante del estudiante + **VID** corto de Jane del espejo (el movimiento ayuda) | D3, T1 N1 | `precalculo/propiedades-desigualdad` |
| D5 | **Desigualdades lineales**: despejar como en una ecuación, con la regla del negativo | Los mismos de T6 Q2 + no voltear | **ER que se retira** (procedimiento): uno completo → falta el paso de voltear → faltan dos → solo. Autoexplicación en el paso clave: «¿por qué se voltea aquí y no antes?». Termina siempre en las tres formas (D1) | D4, T6 Q2 | `precalculo/desigualdad-lineal` |
| D6 | **Desigualdades dobles**: a < bx + c ≤ d se opera en **las tres partes** a la vez | Operar solo en el centro; voltear solo un lado; escribir 5 < x < 2 | **ER que se retira**: cada operación **se mueve** a las tres partes a la vez (regla 7); si se divide por negativo, se ve el orden invertirse y la doble se reescribe de menor a mayor | D5 | `precalculo/desigualdad-doble` |
| D7 | **Plantear desde un problema**: «a lo sumo» ≤, «al menos» ≥, «más de» >, «menos de» < | Traducir «al menos» como ≤; responder con un decimal cuando la incógnita son personas o unidades | **ER** con la tabla de traducción + **FI** de las cuatro frases con contraejemplos («no más de» = ≤). Contexto: presupuesto de la cumbre | D5, T6 Q13 | `precalculo/plantear-desigualdad` |
| D8 | **Desigualdades cuadráticas por factores**: pasar todo a un lado, factorizar, puntos de corte, **tabla de signos**, elegir | Resolverla como ecuación y quedarse con x = 2, x = 3; tomar el intervalo equivocado | **ER que se retira** con el porqué: un producto solo cambia de signo donde un factor vale 0, así que entre dos puntos de corte el signo no cambia y basta un punto de prueba | D2, D3, T4 (factorizar), T6 Q6 | `precalculo/desigualdad-cuadratica` |
| D9 | **La raíz no reparte la desigualdad**: x² < 9 es −3 < x < 3; x² > 9 es x < −3 o x > 3 | Escribir x < ±3; sacar raíz «como en la ecuación» | **PyR** «¿x = −5 cumple x² < 9 si x < 3?» → revela que −5 < 3 pero 25 > 9; la franja correcta aparece en la recta | D8, T6 Q7 | `precalculo/desigualdad-cuadrado` |
| D10 | **La parábola lo dice**: ax² + bx + c > 0 es donde la gráfica está **encima** del eje | No conectar la tabla de signos con la gráfica | **SIM** (relación entre variables): deslizas a, b, c; la parábola se mueve y la parte encima del eje se pinta sobre la recta de abajo, con su intervalo escrito | D8, T6 Q10 | `precalculo/desigualdad-cuadratica-grafica` |
| D11 | **Sin puntos de corte**: si el discriminante es negativo, la solución es todo ℝ o ∅ | Escribir «no tiene solución» siempre; buscar raíces que no existen | **PyR** con x² + 1 > 0 y x² + 1 < 0, revelado en el SIM de D10 | D10, T6 Q10 | `precalculo/desigualdad-sin-raices` |
| D12 | **Aplicación cuadrática**: utilidad U = I − C ≥ 0; rango de producción que no da pérdida | Plantear I ≥ C y dejarlo sin pasar a un lado; responder con el intervalo de x sin decir qué significa | **ER** en el contexto (memorias de la cumbre: ingreso cuadrático, costo lineal; cifras inventadas) y la respuesta dicha en palabras | D8, T6 Q13 | `precalculo/aplicacion-desigualdad-cuadratica` |
| D13 | **Elegir el camino**: lineal, doble o cuadrática; ¿cuándo se voltea? | Usar la tabla de signos en una lineal o despejar x² como si fuera lineal | **Diagrama** de decisión (como F9 del piloto) + práctica **mezclada** (Rohrer y Taylor, 2007) | D1–D12 | `precalculo/elegir-desigualdad` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-D1 | x ≤ 5 escrito como (−∞, 5) | D1 |
| E-D2 | [3, ∞] con corchete en ∞ | D1 |
| E-D3 | (−∞, 2] ∪ [4, ∞) = [2, 4] | D2 |
| E-D4 | Respuesta «x = 3» a una desigualdad | D3 |
| E-D5 | −2x < 6 → x < −3 (no voltear) | D4, D5 |
| E-D6 | x − 4 > −1 → x < 3 (voltear al sumar) | D4 |
| E-D7 | −1 < 2x + 3 ≤ 5 → restar 3 solo en el centro | D6 |
| E-D8 | «al menos 12 votos» → v ≤ 12 | D7 |
| E-D9 | (x − 2)(x − 3) > 0 → x > 2 y x > 3 | D8 |
| E-D10 | x² < 9 → x < ±3 | D9 |
| E-D11 | x² + 1 > 0 «no tiene solución» | D11 |

## 3. Bases (mapa de bases)

- Del tema 1: `precalculo/enteros` (recta y orden, N1), `precalculo/conjuntos-numericos` (∪, ∩, ∈; N13).
- Del tema 4: factorizar trinomios (F5–F7 del piloto) para D8.
- Del tema 6: `precalculo/ecuacion-lineal` (Q2), `precalculo/cuadratica-factorizacion` (Q6),
  dividir entre x (Q7), discriminante (Q10), plantear (Q13).
- Prepara: tema 9 (dominio y rango de funciones se escriben como intervalos) y tema 10 (signo de
  la función cuadrática).
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 13 de «Etiqueta».
- **Subtemas**: `intervalos` (D1–D2, sesión 35) · `desigualdades-lineales` (D3–D7, sesión 36) ·
  `desigualdades-cuadraticas` (D8–D12, sesión 37); D13 cierra el tema.

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| D1 | Tres formas, un conjunto | Arrastrar los extremos en la recta y escribir el intervalo | facil | 10 |
| D2 | ¿Unión o intersección? | Pintar el resultado en la recta y escribirlo | medio | 25 |
| D3–D4 | ¿Se voltea o no? | Tocar el signo final después de cada operación | facil | 10 |
| D5 | Despeja la desigualdad | Escribir el intervalo (revisor acepta formas equivalentes) | medio | 25 |
| D4–D6 | Encuentra el error (E-D5, E-D6, E-D7) | Tocar el paso malo y corregir | medio | 25 |
| D7 | ¿Cuántos delegados caben en el presupuesto? | Plantear y escribir el número entero | medio | 25 |
| D7 | ¿«Al menos» o «a lo sumo»? | A-B-C-D (la única del tema) | facil | 10 |
| D8–D9 | Llena la tabla de signos | Tocar + / − en cada casilla y elegir los intervalos | medio | 25 |
| D8–D11 | Encuentra el error (E-D9, E-D10, E-D11) | Tocar y corregir | dificil | 50 |
| D12 | ¿Cuántas memorias sin perder? | Escribir el intervalo y la respuesta en palabras | dificil | 50 |
| D13 | Problema tipo Saber Pro (mezclado) | Decidir el camino y escribir | dificil | 50 |
| Repaso | Práctica mezclada T6–T8 | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 12.

## 5. Orden en el camino

D1 → H «Tres formas» → D2 → H «¿Unión o intersección?» → D3 → D4 (+ VID) → H «¿Se voltea?» → D5 →
H «Despeja» → D6 → H «Encuentra el error» → D7 → H «¿Cuántos delegados?» → H «¿Al menos o a lo
sumo?» → D8 → D9 → H «Tabla de signos» → D10 → D11 → H «Encuentra el error» → D12 →
H «¿Cuántas memorias?» → D13 → H «Saber Pro» → repaso.

## 6. Colores de este tema (tokens de `sistema-visual.md`)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| El conjunto solución (la franja, el intervalo escrito) | `.t-lin` | cian #4FC9E0 | todo el tema |
| El segundo intervalo (D2) y la parábola (D10) | `.t-cuad` | violeta #B9A4FF | D2, D8–D11 |
| Los extremos y los puntos de corte (números que delimitan) | `.t-cte` | ámbar #F2C14E | todo el tema |
| El factor negativo que voltea el sentido (× −1, ÷ −2) | `.t-fac` | rosa #F592CF | D4–D6: el signo < se gira con el mismo rosa |

Máximo 4 colores; coral solo para error. Punto **hueco** = extremo abierto, punto **lleno** = cerrado,
siempre con el color del extremo (no se usa el color para decir abierto/cerrado: daltonismo).
Mascota: el zorro de la delegación solo en los problemas (D3, D7, D12, D13), fiel porque es quien
pregunta; en la recta, el espejo y la parábola, **sin mascota** (la gráfica sola).

## 7. Las cuatro preguntas

**Noether.** Idea: una desigualdad describe un pedazo de recta; despejarla es como en una ecuación
salvo que multiplicar por un negativo refleja la recta y voltea el sentido; las cuadráticas se
resuelven mirando dónde el producto (o la parábola) es positivo. Confunde: dar un número como
respuesta, no voltear, operar solo en una parte de la doble, repartir la raíz (x < ±3) y quedarse con
los puntos de corte. Formatos: FI + SIM para la notación (D1–D2); PyR donde la intuición falla (D3,
D4, D9, D11); ER que se retira en los procedimientos (D5, D6, D8, D12); SIM donde hay relación entre
variables (D10); diagrama + práctica mezclada para elegir (D13). Respaldo: problema antes de la
explicación (Kapur, 2014); ejemplo resuelto que se retira (Renkl y Atkinson, 2003); varias
representaciones enlazadas con el mismo color (Ainsworth, 2006; Mayer, principio de contigüidad);
práctica intercalada (Rohrer y Taylor, 2007). Errores de desigualdades documentados en Tsamir y
Almog (2001) y Blanco y Garrote (2007).
**Jane.** _(pendiente: D4, el espejo en 0 en 20–30 s)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

1. **Valor absoluto en desigualdades (|x − a| < c) no entra**: el sílabo nombra solo lineales y
   cuadráticas. Stewart lo trae en §1.7; si Mateo o el profesor lo piden, se agrega como D14 sin
   tocar nada más.
2. **Desigualdades racionales (con x en el denominador) no entran**, por la misma razón; la tabla de
   signos de D8 las dejaría listas si se agregan.
3. **La operación entre intervalos se queda en ∪ e ∩** (lo que pide la sesión 35); la diferencia y el
   complemento no entran.
4. **La gráfica de la parábola (D10) entra antes del tema 10**: se usa solo como dibujo del signo, sin
   vértice ni forma canónica, que son del tema 10.
5. **Respuestas en tres formas**: en todo el tema la respuesta final se muestra como desigualdad,
   recta e intervalo; el revisor de Gen acepta cualquiera de las tres.
