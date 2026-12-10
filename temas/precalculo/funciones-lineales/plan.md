# Precálculo · T9 Funciones, recta y sistemas 2 × 2 — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-10 09:11 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesiones 38–39 y 44: «funciones»,
> «recta y función lineal», «sistemas 2 × 2» y «paralelismo y ortogonalidad»; mapa en
> [`../plan-curso.md`](../plan-curso.md). Texto guía: Stewart, Redlin y Watson, *Precálculo*
> (rectas, §1.10 de la 7.ª ed.; funciones y sus gráficas, cap. 2; sistemas de dos ecuaciones,
> cap. 10). Modelos de costo e ingreso: Haeussler y Paul (apoyo del sílabo).
> Estética: `temas/sistema-visual.md` (PR #853). **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**Una función es una regla que a cada entrada le da una sola salida; la función lineal es la que
cambia siempre al mismo ritmo, y por eso su gráfica es una recta.** El tema va en tres pasos:
qué es una función (la regla, su notación, su dominio y su gráfica), la recta (su pendiente, sus
ecuaciones, cuándo dos rectas son paralelas o perpendiculares) y los sistemas 2 × 2 (dos rectas a la
vez: el punto donde se cruzan es lo que cumple las dos).

Hilo concreto: **la oficina de la delegación** (la misma de T7 y T8), ahora con dinero que cambia
con la cantidad: el costo de imprimir las memorias (cargo fijo + costo por ejemplar), el cambio de
pesos a dólares, dos proveedores de transporte que cobran distinto («¿desde cuántos delegados
conviene el segundo?»). Cifras inventadas y dichas como tales.

Fidelidad (regla 10): la **máquina de entrada y salida** es fiel para «función» (cada entrada da una
sola salida; dos entradas pueden dar la misma salida) y es la que nombra la skill. El **triángulo de
subida y avance** es exacto para la pendiente. **Girar 90° el triángulo** es exacto para la
perpendicular (la subida pasa a avance y el avance pasa a subida con signo cambiado). La balanza
**no** se usa en los sistemas: dos balanzas no muestran por qué la solución es un punto; las dos
rectas que se cruzan sí.

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| L1 | **Qué es una función**: una regla que a cada elemento del dominio le asigna **exactamente un** valor | Creer que dos entradas no pueden dar la misma salida; creer que toda tabla es una función | **FI** (definición) con ejemplos y contraejemplos (tabla con una entrada repetida que da dos salidas) + **SIM** de la máquina: echas una entrada, sale una salida; si la tabla obliga a sacar dos, la máquina se traba | T1 N13 | `precalculo/funcion` |
| L2 | **Notación y evaluar**: f(x), f(3), f(a + 1) | Leer f(x) como «f por x»; creer que f(a + 1) = f(a) + 1; olvidar el paréntesis al cambiar x por −2 | **ER que se retira** (procedimiento): la entrada **se mueve** hasta cada x de la regla, entre paréntesis (regla 7). Autoexplicación: «¿por qué va entre paréntesis?» | L1, T2 (evaluar), T1 N4 | `precalculo/evaluar-funcion` |
| L3 | **Dominio y rango**: qué entradas se pueden echar y qué salidas pueden salir; se escriben como intervalos (T8) | Dar todos los reales siempre; olvidar que no se divide entre 0 ni hay raíz par de un negativo (en ℝ); confundir dominio con rango | **FI** con las dos prohibiciones y su porqué + **ER** corto que termina en notación de intervalo | L1, T8 D1, T1 N12 | `precalculo/dominio-rango` |
| L4 | **Gráfica y prueba de la recta vertical** | Pensar que una circunferencia es función; usar una recta horizontal para probar | **PyR** «¿esta curva es función?» + **SIM**: arrastras una recta vertical por la gráfica; si en algún sitio toca dos puntos, se marcan y la máquina de L1 se traba igual | L1 | `precalculo/grafica-funcion` |
| L5 | **Pendiente**: m = (y₂ − y₁)/(x₂ − x₁), la razón de cambio («cuánto sube y por cada 1 que avanza x») | Poner avance sobre subida; restar en distinto orden arriba y abajo; creer que la pendiente depende de los dos puntos elegidos | **SIM** (relación entre variables): arrastras dos puntos de la recta; el triángulo de subida y avance se redibuja y la fracción cambia pero la pendiente no. Problema antes: «¿cuál sube más rápido?» con dos rectas | T1 N8–N10, T7 P1 | `precalculo/pendiente` |
| L6 | **Ecuaciones de la recta**: punto-pendiente y − y₁ = m(x − x₁), pendiente-intersección y = mx + b, general Ax + By + C = 0 | Creer que son rectas distintas; no saber pasar de una forma a otra; tomar −b por la intersección | **ER que se retira**: de dos puntos a la pendiente, de ahí a punto-pendiente y de ahí a y = mx + b; los términos se mueven al despejar. **FI** con las tres formas de la misma recta | L5, T6 Q2, Q5 | `precalculo/ecuacion-recta` |
| L7 | **Función lineal** f(x) = mx + b: m dice cuánto cambia, b dónde empieza | Tomar b por el corte con el eje x; creer que una m negativa «sube hacia la izquierda más rápido»; creer que toda recta pasa por el origen | **SIM**: deslizas m y b; la recta gira (m) o se desplaza (b) y la tabla cambia en vivo, mismo color por término. Conecta con T7 P3: si b = 0 es proporcional | L6, T7 P3 | `precalculo/funcion-lineal` |
| L8 | **Rectas horizontales y verticales**: y = b tiene pendiente 0; x = a no tiene pendiente (no está definida) y **no es función** | Decir que la vertical tiene pendiente 0; escribir la horizontal como x = b | **PyR** «¿qué pendiente tiene x = 3?»: el triángulo de L5 da avance 0 y la división entre 0 aparece; la prueba de L4 la marca | L4, L5 | `precalculo/rectas-horizontal-vertical` |
| L9 | **Modelar con la función lineal**: costo C(q) = costo fijo + costo por unidad · q; leer m y b en palabras | Cambiar los papeles de m y b; responder con el número sin unidades ni significado | **VID** de Jane (historia: la cotización de la imprenta crece con cada ejemplar) + **ER** en el contexto que termina con la respuesta en palabras («cada ejemplar cuesta…, aunque no se imprima ninguno se pagan…») | L7, T6 Q13 | `precalculo/modelo-lineal` |
| L10 | **Paralelas y perpendiculares**: paralelas ⇔ misma pendiente; perpendiculares ⇔ m₁ · m₂ = −1 (pendiente recíproca y de signo opuesto), con su porqué | Dar −m o solo 1/m como perpendicular; creer que paralelas exige la misma b; olvidar el caso vertical-horizontal | **PyR** «la perpendicular a y = 2x, ¿tiene pendiente −2?» + **SIM**: giras 90° el triángulo de subida y avance; la subida pasa a avance y el avance a subida con el signo cambiado. **VID** corto de Jane del giro (el movimiento ayuda) | L5, L8, T1 N2 | `precalculo/paralelas-perpendiculares` |
| L11 | **Recta paralela o perpendicular por un punto** | Usar la pendiente original para la perpendicular; usar el punto de la otra recta | **ER que se retira**: de la recta dada a la pendiente nueva, luego punto-pendiente (L6). Autoexplicación en el paso de la pendiente | L6, L10 | `precalculo/recta-por-punto` |
| L12 | **Qué es resolver un sistema 2 × 2**: el par (x, y) que cumple **las dos** ecuaciones; en la gráfica, el punto donde se cruzan las rectas. Tres casos: una solución, ninguna (paralelas), infinitas (la misma recta) | Dar solo x; probar el par en una sola ecuación; creer que siempre hay una solución | **PyR** (problema antes): «¿(2, 1) cumple x + y = 3 y x − y = 1? ¿y (3, 0)?» → (3, 0) cumple una sola. **SIM**: deslizas m y b de cada recta y ves los tres casos; conecta con L10 y T6 Q4 | L7, L10, T6 Q1, Q4 | `precalculo/sistema-2x2` |
| L13 | **Método de sustitución** (y su variante, **igualación**) | Sustituir en la misma ecuación de donde se despejó (sale 0 = 0); olvidar el paréntesis; parar en x sin calcular y | **ER que se retira**: la expresión despejada **viaja** a la otra ecuación entre paréntesis. Autoexplicación: «¿por qué en la otra ecuación y no en la misma?». Igualación se muestra como el caso en que las dos ya están despejadas | L12, L2, T6 Q2 | `precalculo/sistema-sustitucion` |
| L14 | **Método de eliminación (o reducción)**: multiplicar para que una variable tenga coeficientes opuestos y sumar | Multiplicar solo un lado o un término; sumar cuando había que restar; creer que 0 = 5 es un error de cuentas (es el caso sin solución) | **ER que se retira** con el porqué: sumar dos igualdades da otra igualdad (la misma cantidad a los dos lados). Al final, la lectura de 0 = 5 y 0 = 0 en la gráfica de L12 | L12, T6 Q4 | `precalculo/sistema-eliminacion` |
| L15 | **Plantear un sistema desde un problema**: dos incógnitas, dos datos que las relacionan | Plantear una sola ecuación con dos incógnitas; mezclar unidades (cantidad con dinero) | **ER** en el contexto: dos proveedores de transporte (cargo fijo + valor por delegado; ¿desde cuántos conviene el segundo?) y una compra de bonos a dos tasas (Finanzas); respuesta en palabras | L9, L13, L14, T6 Q13 | `precalculo/plantear-sistema` |
| L16 | **Elegir el camino**: ¿función o no?, ¿qué forma de la recta?, ¿sustitución o eliminación? | Usar siempre el mismo método aunque otro sea más corto | **Diagrama** de decisión (como F9 del piloto) + práctica **mezclada** (Rohrer y Taylor, 2007) | L1–L15 | `precalculo/elegir-funciones-lineales` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-L1 | «No es función porque f(1) = f(3) = 5» | L1 |
| E-L2 | f(x) = x² − 3x, f(−2) = −2² − 3 · −2 = 2 (sin paréntesis; lo correcto es 10) | L2 |
| E-L3 | f(a + 1) = f(a) + 1 | L2 |
| E-L4 | Dominio de 1/(x − 2) = ℝ | L3 |
| E-L5 | m = (x₂ − x₁)/(y₂ − y₁) | L5 |
| E-L6 | Con los puntos (2, 5) y (6, 1): m = (5 − 1)/(6 − 2) = 1, restando en distinto orden arriba y abajo (lo correcto es −1) | L5 |
| E-L7 | En y = 3x − 4, «corta el eje x en −4» | L7 |
| E-L8 | La recta x = 3 tiene pendiente 0 | L8 |
| E-L9 | Perpendicular a y = 2x + 1 → pendiente −2 | L10 |
| E-L10 | Sustituir y = 3 − x en x + y = 3 (la misma ecuación) y concluir «infinitas soluciones» | L13 |
| E-L11 | Multiplicar 2x + y = 5 por 3 y escribir 6x + y = 15 | L14 |
| E-L12 | Responder «x = 2» a un sistema (falta y) | L12 |

## 3. Bases (mapa de bases)

- Del tema 1: `precalculo/enteros` (N1, ejes), signos (N2), fracciones (N8–N10) para la pendiente,
  irracionales y reales (N12–N13) para el dominio.
- Del tema 2: evaluar expresiones (L2).
- Del tema 6: `precalculo/ecuacion-lineal` (Q2), sin solución e infinitas (Q4), despejar una variable
  de una fórmula (Q5, pasar a y = mx + b), plantear (Q13).
- Del tema 7: razón (P1) y magnitudes directamente proporcionales (P3: la recta por el origen).
- Del tema 8: intervalos (D1) para el dominio y el rango.
- Prepara: tema 10 (función cuadrática: dominio, rango, gráfica y evaluar ya vienen de aquí).
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 16 de «Etiqueta».
- **Subtemas**: `funciones` (L1–L4, sesión 38) · `recta-y-funcion-lineal` (L5–L9, sesión 39) ·
  `sistemas-y-rectas` (L10–L15, sesión 44: sistemas 2 × 2 y paralelismo y ortogonalidad); L16 cierra
  el tema. Si el profesor parte la sesión 44 distinto, solo cambia la etiqueta de subtema.

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| L1 | ¿Función o no? | Clasificar tablas y diagramas en dos cajas | facil | 10 |
| L2 | Evalúa la función | Escribir f(−2), f(1/2) (revisor acepta equivalentes) | facil | 10 |
| L3 | ¿Qué entradas se pueden echar? | Escribir el dominio en intervalo | medio | 25 |
| L4–L8 | La prueba de la recta vertical | Arrastrar la recta vertical y decidir | facil | 10 |
| L5 | Calcula la pendiente | Tocar dos puntos de la gráfica y escribir m | medio | 25 |
| L6–L7 | De dos puntos a y = mx + b | Escribir la ecuación (revisor acepta las tres formas) | medio | 25 |
| L2–L8 | Encuentra el error (E-L2, E-L5, E-L7, E-L8) | Tocar el paso malo y corregir | medio | 25 |
| L9 | ¿Cuánto cuestan 300 memorias? | Plantear C(q), escribir el valor y elegir qué significa b | medio | 25 |
| L10 | ¿Paralelas, perpendiculares o ninguna? | A-B-C-D (la única del tema) | facil | 10 |
| L11 | La perpendicular por el punto | Escribir la ecuación | dificil | 50 |
| L12–L14 | Resuelve el sistema | Escribir el par (x, y); el revisor detecta E-L12 | medio | 25 |
| L13–L14 | Encuentra el error (E-L10, E-L11) | Tocar y corregir | dificil | 50 |
| L15 | ¿Desde cuántos delegados conviene el otro transporte? | Plantear, resolver y responder en palabras | dificil | 50 |
| L16 | Problema tipo Saber Pro (mezclado) | Decidir el camino y escribir | dificil | 50 |
| Repaso | Práctica mezclada T7–T9 | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 15.

## 5. Orden en el camino

L1 → H «¿Función o no?» → L2 → H «Evalúa» → L3 → H «¿Qué entradas?» → L4 → L5 → H «Pendiente» →
L6 → L7 → H «De dos puntos a y = mx + b» → L8 → H «Recta vertical» → H «Encuentra el error» → L9
(+ VID) → H «¿Cuánto cuestan?» → L10 (+ VID) → H «¿Paralelas?» → L11 → H «La perpendicular» → L12 →
L13 → H «Resuelve» → L14 → H «Encuentra el error» → L15 → H «¿Desde cuántos?» → L16 →
H «Saber Pro» → repaso.

## 6. Colores de este tema (tokens de `sistema-visual.md`)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| La entrada x (y el avance del triángulo) | `.t-lin` | cian #4FC9E0 | L1–L11 |
| La salida y o f(x) (y la subida del triángulo) | `.t-cuad` | violeta #B9A4FF | L1–L11 |
| La pendiente m | `.t-fac` | rosa #F592CF | L5–L11: el número m y el triángulo comparten color |
| La intersección b y las constantes | `.t-cte` | ámbar #F2C14E | L6–L11 |

**En los sistemas (L12–L15) el color pasa a ser de cada recta**: la primera ecuación y su recta en
cian, la segunda en violeta, el punto de corte en ámbar. Se avisa con la leyenda de la pantalla, no
con texto aparte. Máximo 4 colores; coral solo para error. Mascota: el zorro de la delegación solo
en los problemas (L9, L12, L15, L16), fiel porque es quien pregunta; la máquina de L1 es una máquina
sin mascota; en las gráficas, **sin mascota** (la gráfica sola).

## 7. Las cuatro preguntas

**Noether.** Idea: una función le da a cada entrada una sola salida; la lineal cambia a ritmo
constante (la pendiente), su gráfica es una recta, y dos rectas a la vez forman un sistema cuya
solución es el punto de cruce. Confunde: que dos entradas puedan dar la misma salida, f(x) como
producto, la pendiente al revés, b como corte con el eje x, la perpendicular como −m, sustituir en la
misma ecuación y responder solo x. Formatos: FI + SIM para las definiciones (L1, L3, L4); SIM donde
hay relación entre variables (L5, L7, L12); PyR donde la intuición falla (L8, L10, L12); ER que se
retira en los procedimientos (L2, L6, L11, L13, L14); VID donde hay historia o movimiento (L9, L10);
diagrama + práctica mezclada para elegir (L16). Respaldo: problema antes de la explicación (Kapur,
2014); ejemplo resuelto que se retira (Renkl y Atkinson, 2003); varias representaciones enlazadas
(tabla, gráfica, fórmula) con el mismo color (Ainsworth, 2006; Mayer, contigüidad); práctica
intercalada (Rohrer y Taylor, 2007). Dificultades con el concepto de función documentadas en Vinner
y Dreyfus (1989) y con la pendiente en Stump (2001).
**Jane.** _(pendiente: L9, la cotización de la imprenta, y L10, el giro de 90°, 20–30 s cada uno)_ ·
**Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

1. **Métodos de sistemas: sustitución, igualación y eliminación (reducción).** Regla de Cramer y
   determinantes no entran (el sílabo dice solo «sistemas 2 × 2»); si el profesor la pide, entra
   como L14b sin tocar nada más.
2. **Funciones: solo la definición, notación, dominio y rango, gráfica y prueba de la recta
   vertical.** Composición, inversa y transformaciones de gráficas no entran (no están en el sílabo);
   la función cuadrática es del tema 10.
3. **Las tres formas de la recta** (punto-pendiente, pendiente-intersección y general) entran
   porque el revisor de Gen debe aceptar cualquiera; la de dos puntos se trata como un paso de L6.
4. **Distancia entre puntos y punto medio no entran** (Stewart los trae antes de las rectas; el
   sílabo no los nombra).
5. **Nombres del profesor**: «pendiente», «función lineal», «paralelismo», «ortogonalidad»
   (y su sinónimo de Stewart, «perpendicular», se dice junto la primera vez: «ortogonales, es decir,
   perpendiculares»).
