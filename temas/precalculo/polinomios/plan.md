# Precálculo · T3 Operaciones con polinomios — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-09 21:35 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesiones 10 y 11 (multiplicación de monomios
> y de polinomios), 12 (productos notables, división de polinomios) y 16 (división de polinomios); mapa en
> [`../plan-curso.md`](../plan-curso.md). Texto guía: Stewart, Redlin y Watson, *Precálculo* 6.ª ed., §1.3
> (multiplicar polinomios, fórmulas de productos especiales) y §3.2 (división larga de polinomios).
> La división sintética es del tema 4 (sesión 21). Estética: `temas/sistema-visual.md` (PR #853).
> **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**Multiplicar polinomios es la película de factorización al derecho: tienes los lados del rectángulo y
buscas el área.** Cada término de un lado multiplica a cada término del otro: la **tabla de productos**
(cuadrícula) no deja que se escape ninguno. Dividir es preguntar «¿cuántas veces cabe?», igual que en la
división larga de números que ya saben hacer.

Hilo concreto: **el ingreso de un evento** de la oficina de cooperación. Si cada boleta sube de precio, se
venden menos: ingreso = (precio)(boletas) = (20 + x)(300 − 5x) (cifras inventadas y dichas). Multiplicar da
el polinomio del ingreso. Para dividir: **costo promedio** = costo total ÷ número de asistentes.

Fidelidad (regla 10): la escena de área es exacta solo con términos positivos (como en el piloto). Con
signos, la misma cuadrícula se vuelve **tabla de productos** sin baldosas, y se dice en pantalla por qué.
El cubo de un binomio se ve como un cubo partido en 8 bloques (exacto con lados positivos).

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| P1 | **Multiplicación de monomios**: coeficientes por coeficientes, exponentes de igual base se suman | 3x² · 4x³ = 12x⁶ o 7x⁵ | **ER** corto (despliega factores, como en T2 A6) | T2 A6 | `precalculo/producto-monomios` |
| P2 | **Monomio por polinomio** (distributiva): el monomio multiplica a **cada** término | 2x(x + 3) = 2x² + 3 | **SIM** del rectángulo partido (reutiliza B3 del piloto) | P1, T1 N14 | `precalculo/monomio-por-polinomio` |
| P3 | **Polinomio por polinomio**: cada término por cada término; la tabla de productos | (x + 2)(x + 3) = x² + 6; perder términos con trinomios | **SIM** de la tabla de productos (reutiliza B6): llenas las casillas y los términos semejantes **se mueven** a juntarse | P2, T2 A4 | `precalculo/producto-polinomios` |
| P4 | **Cuadrado de un binomio**: (a ± b)² = a² ± 2ab + b² | Olvidar 2ab; (a − b)² = a² − b² | **PyR** «¿(x + 3)² = x² + 9?» → el cuadrado de lado x + 3 revela los dos rectángulos 3x (sigue a T2 A9) + **FI** de la fórmula | P3, T2 A9 | `precalculo/cuadrado-binomio` |
| P5 | **Suma por diferencia**: (a + b)(a − b) = a² − b² | (a + b)(a − b) = a² + b², o con término en ab | **SIM** de recorte: el rectángulo (a + b) × (a − b) se corta y se recoloca como a² menos b² (fiel). Puente directo a diferencia de cuadrados (F4) | P3 | `precalculo/suma-por-diferencia` |
| P6 | **Cubo de un binomio**: (a + b)³ = a³ + 3a²b + 3ab² + b³ | (a + b)³ = a³ + b³ | **VID** de Jane: el cubo se arma con 8 bloques (movimiento en 3D, causa → efecto) + **FI** de la fórmula y del signo en (a − b)³ | P4 | `precalculo/cubo-binomio` |
| P7 | **Productos notables como atajo**: reconocer cuál es antes de multiplicar | Multiplicar todo «a mano» o aplicar el patrón equivocado | **FI** «¿qué forma tiene?» (cuadrado, suma por diferencia, cubo, ninguno) con ejemplos y contraejemplos | P4–P6 | `precalculo/productos-notables` |
| P8 | **Polinomio entre monomio**: cada término entre el monomio | (6x³ + 3x)/3x = 2x² + 3x (divide solo el primero) | **ER** corto + prueba multiplicando de vuelta | P1, T2 A6 | `precalculo/polinomio-entre-monomio` |
| P9 | **División larga de polinomios**: dividir el primer término, multiplicar, restar, bajar; hasta que el residuo tenga menor grado | Olvidar el término que falta (0x); restar sin cambiar todos los signos; parar antes | **ER que se retira**, con la división larga de números (1 573 ÷ 12) al lado, paso por paso (concreto → símbolo); cada término **baja** moviéndose. + **VID** corto de Jane si el movimiento ayuda | P3, P8, T2 A5 | `precalculo/division-larga` |
| P10 | **Algoritmo de la división**: dividendo = divisor · cociente + residuo, con grado del residuo menor que el del divisor | Creer que la división «salió mal» si queda residuo; no comprobar | **FI** + comprobación en el SIM de P3 (multiplicas divisor · cociente, sumas residuo y vuelves al dividendo). Puente a división sintética y teorema del residuo (tema 4, F12) | P9 | `precalculo/algoritmo-division` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-P1 | 3x² · 4x³ = 12x⁶ | P1 |
| E-P2 | 2x(x + 3) = 2x² + 3 | P2 |
| E-P3 | (x + 2)(x + 3) = x² + 6 | P3 |
| E-P4 | (x + 3)² = x² + 9 | P4 |
| E-P5 | (x − 4)² = x² − 16 | P4, P5 |
| E-P6 | (a + b)³ = a³ + b³ | P6 |
| E-P7 | (6x³ + 3x)/3x = 2x² + 3x | P8 |
| E-P8 | En x³ − 8 ÷ (x − 2), no dejar lugar para x² y x | P9 |
| E-P9 | Al restar en la división larga, cambiar solo el signo del primer término | P9 |

## 3. Bases (mapa de bases)

- Del tema 1: `precalculo/propiedades-reales` (distributiva), `precalculo/operaciones-con-signos`.
- Del tema 2: `precalculo/terminos-semejantes`, `precalculo/leyes-exponentes`, `precalculo/suma-resta-polinomios`,
  `precalculo/potencia-de-suma`.
- Ya en el mapa: `precalculo/distributiva`, `precalculo/producto-de-binomios` (B6 del piloto: P3 lo
  reutiliza; Erwin decide si el nodo se fusiona con `precalculo/producto-polinomios`).
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 10 de «Etiqueta». Son base de factorización:
  `cuadrado-binomio` → `trinomio-cuadrado-perfecto`; `suma-por-diferencia` → `diferencia-de-cuadrados`;
  `algoritmo-division` → la división sintética (F12).
- **Subtemas**: `multiplicacion` (P1–P3, sesiones 10–11) · `productos-notables` (P4–P7, sesión 12) ·
  `division` (P8–P10, sesiones 12 y 16).

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| P1–P2 | Multiplica y reparte | Escribir el producto (revisor acepta equivalentes) | facil | 10 |
| P3 | El ingreso del evento | Llenar la tabla de productos y escribir el polinomio | medio | 25 |
| P2–P3 | Encuentra el error (E-P2, E-P3) | Tocar y corregir | medio | 25 |
| P4–P5 | ¿Cuál producto notable? | Unir expresión con su desarrollo | facil | 10 |
| P4 | Encuentra el error (E-P4, E-P5) | Tocar y corregir | medio | 25 |
| P6–P7 | Desarrolla sin multiplicar término a término | Escribir el desarrollo | medio | 25 |
| P8 | Costo promedio | Escribir el cociente | facil | 10 |
| P9 | Completa la división larga | Escribir los pasos que faltan (retirada) | dificil | 50 |
| P10 | ¿Está bien la división? | A-B-C-D (la única del tema): comprobar con el algoritmo | medio | 25 |
| Repaso | Práctica mezclada T2 + T3 (estilo Saber Pro) | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 10.

## 5. Orden en el camino

P1 → P2 → H «Multiplica y reparte» → P3 → H «El ingreso del evento» → H «Encuentra el error» → P4 → P5 →
H «¿Cuál producto notable?» → H «Encuentra el error» → P6 → P7 → H «Desarrolla» → P8 → H «Costo promedio» →
P9 → H «Completa la división» → P10 → H «¿Está bien?» → repaso mezclado T2 + T3.

## 6. Colores de este tema (los de factorización, a propósito: es la misma película al derecho)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| Término de mayor grado (x², x³) | `.t-cuad` | violeta #B9A4FF | P1–P7 |
| Término con x | `.t-lin` | cian #4FC9E0 | P2–P7 |
| Constante | `.t-cte` | ámbar #F2C14E | P2–P7 |
| Lo que reparte (monomio de P2) | `.t-fac` | rosa #F592CF | P2, igual que «factor común» en F2 |

En la **división** (P8–P10) los papeles cambian y se dicen en la leyenda de la pantalla: divisor rosa,
cociente cian, residuo ámbar, dividendo en tinta. Máximo 4 colores por pantalla. Mascota: el zorro organiza
el evento en P3 y P8; en productos notables y en la división, **sin mascota** (las áreas y la cuadrícula).

## 7. Las cuatro preguntas

**Noether.** Idea: multiplicar es pasar de los lados al área (cada término por cada término); dividir es
«¿cuántas veces cabe?», como con números. Confunde: el término que se pierde (2x(x + 3), (x + 3)²), el
cubo que se cree igual a la suma de cubos, y la división larga (huecos y signos). Formatos: SIM en las
relaciones de área (P2, P3, P5), PyR en la intuición falsa (P4), VID de Jane donde el movimiento en 3D
explica (P6), ER que se retira en los procedimientos (P1, P8, P9), FI en las fórmulas y el algoritmo.
Respaldo: concreto → dibujo → símbolo (Fyfe, McNeil y Borjas, 2014); comparar con la división de números
que ya dominan (comparación de procedimientos, Rittle-Johnson y Star, 2007); ejemplo resuelto que se
retira (Renkl y Atkinson, 2003).
**Jane.** _(pendiente: P6 cubo; P9 corto si ayuda)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

1. **Se reutiliza el piloto #853:** B3 (rectángulo partido) en P2 y B6 (multiplicar binomios con la tabla
   de productos) en P3; no se rehacen.
2. **El cubo de un binomio entra** (Stewart lo lista entre los productos especiales y factorización
   necesita la suma y diferencia de cubos).
3. División sintética y teorema del residuo van en factorización (sesión 21 del sílabo), como F12; P10
   deja el algoritmo de la división como puente.
