# Cálculo 1 · T4 Nuevas funciones a partir de funciones viejas — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesiones 8, 10 y 11 · Stewart Cálculo 7.ª §1.3 (ej. 1–7, 9–13, 16, 18–21, 23, 28, 29–32, 34–35, 39, 41, 43–44, 47–48, 50–52, 59–64). Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**Lo que se hace fuera de f mueve la salida (vertical, intuitivo); lo que se hace dentro, junto a x, mueve la entrada (horizontal, al revés de lo que parece).**

Contexto: la **curva de aprobación** de un candidato. Si todo el país sube 5 puntos, la curva sube
(f(x) + 5); si la campaña empieza 2 semanas tarde, la curva se corre **a la derecha** (f(x − 2)).

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| X1 | **Desplazamientos verticales** y = f(x) + k | — (es la intuitiva; sirve de ancla) | **SIM** con deslizador k (rosa): la curva sube y baja | T3 | `calculo-1/desplazamiento-vertical` |
| X2 | **Desplazamientos horizontales** y = f(x − h) | f(x − 2) se va a la **izquierda** | **PyR**: «¿hacia dónde se va f(x − 2)?». Revela con la tabla: para que la máquina reciba lo mismo, x tiene que ser 2 más grande. + **SIM** con deslizador h + **VID** de Jane (la campaña que empieza tarde) | X1, T3 U4 | `calculo-1/desplazamiento-horizontal` |
| X3 | **Reflexiones**: −f(x) (en el eje x) y f(−x) (en el eje y) | Confundir cuál refleja en cuál eje | **SIM** espejo con dos botones; el color dice qué se cambió (salida violeta → eje x; entrada cian → eje y) | X1, T3 U7 | `calculo-1/reflexiones` |
| X4 | **Alargamientos y contracciones verticales** c·f(x) | c entre 0 y 1 «alarga» | **SIM** deslizador c | X1 | `calculo-1/alargamiento-vertical` |
| X5 | **Contracciones y alargamientos horizontales** f(cx) | f(2x) se ve más ancha | **PyR** (mismo razonamiento al revés de X2) + **SIM** | X2, X4 | `calculo-1/alargamiento-horizontal` |
| X6 | **Combinar transformaciones** (el orden importa) | Aplicar en cualquier orden: y = 2f(x − 1) + 3 | **ER** que se retira: de adentro hacia afuera, con la curva animándose paso a paso (estilo Manim) | X1–X5 | `calculo-1/combinar-transformaciones` |
| X7 | **Combinaciones y composición** f ∘ g | (f ∘ g)(x) = f(x)·g(x); el orden | **PyR** «¿f(g(2)) = g(f(2))?» + **ER**. Metáfora fiel: dos máquinas en cadena (la salida de una entra a la otra). Es la base de la regla de la cadena (T9) | T3 U1 | `calculo-1/composicion` |

### Errores típicos

| Código | Error | Idea |
|---|---|---|
| E-X1 | f(x − 2) se mueve a la izquierda | X2 |
| E-X2 | −f(x) refleja en el eje y | X3 |
| E-X3 | f(2x) es el doble de ancha | X5 |
| E-X4 | (f ∘ g)(x) = f(x)·g(x) | X7 |
| E-X5 | f(g(x)) = g(f(x)) siempre | X7 |

## 3. Bases
T3 (función, notación, simetría) · T2 (recta, para ver transformaciones de y = x).

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| X1–X2 | Mueve la curva | Arrastrar la curva para que coincida con la fórmula | facil | 10 |
| X2 | Encuentra el error (E-X1) | Tocar y corregir | medio | 25 |
| X3–X5 | Escribe la fórmula de la gráfica | Escribir (teclado) | medio | 25 |
| X6 | El orden de las transformaciones | Ordenar pasos (deslizar) | medio | 25 |
| X7 | Máquinas en cadena | Escribir f(g(2)) | medio | 25 |
| Repaso | ¿Qué le pasó a la curva? | A-B-C-D (la única) | dificil | 50 |

## 5. Orden
X1 → X2 (PyR + SIM + VID) → H «Mueve la curva» + «Encuentra el error» → X3 → X4 → X5 → H «Escribe la fórmula» → X6 → H «El orden» → X7 → H «Máquinas en cadena» → repaso Parcial 1 (T1–T4, mezclado).

## 6. Las cuatro preguntas
**Noether.** Idea: afuera mueve la salida, adentro la entrada (al revés). Confunde: la dirección horizontal y la
composición. Formatos: SIM porque cada transformación es una relación parámetro → curva (manipular un parámetro y ver
el efecto: simulaciones interactivas, de Jong y van Joolingen, 1998); PyR para X2, X5 y X7, que contradicen la intuición.
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 7 (X1–X7) en `piezas/`, con `piezas.json` (ids `c1-tra-a01…a07`). La función vieja de
todo el tema es √x (asimétrica: deja ver hacia dónde se mueve). En X3 el eje que se ilumina lleva el
color de lo que se cambió: salida violeta → eje x; entrada cian → eje y. Recorridos a 320 y 375 px:
7/7 terminan, 0 errores, 0 desborde. Video en `/mnt/project-files/calculo-1/lote2-aprender-*`.
