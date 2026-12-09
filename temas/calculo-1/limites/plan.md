# Cálculo 1 · T7 Límites — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesiones 21–23 · Stewart Cálculo 7.ª §2.2 («El límite de una función»), §2.3 («Cálculo de límites usando las leyes de los límites»), §2.6 («Límites al infinito; asíntotas horizontales»; límites infinitos y asíntotas verticales vienen de §2.2). Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**El límite pregunta a qué valor se acerca f(x) cuando x se acerca a a, no cuánto vale f en a.**

Fidelidad (regla 10): no se dice «se acerca sin llegar nunca» (falso: f puede tomar el valor L);
se dice «tan cerca como queramos, tomando x suficientemente cerca de a (pero distinto de a)», como Stewart.
La escena: un punto cian que camina por el eje hacia a desde ambos lados, y su salida violeta que se
acerca a un nivel ámbar L. El hueco en la gráfica (f no definida en a) muestra que f(a) no importa.

Contexto: la **aprobación** en el día de un escándalo (salto: límites laterales distintos); el costo
promedio por votante cuando la campaña crece sin fin (límite al infinito).

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| M1 | **Límite de una función: forma gráfica y numérica** | lím = f(a); «nunca se alcanza» | **SIM** «acércate»: arrastras x hacia a por ambos lados; la tabla numérica se llena sola. + **PyR**: «si f(2) = 5 pero la curva va hacia 3, ¿cuál es el límite?» + **VID** de Jane (el acercamiento en el tiempo) | T3 | `calculo-1/limite` |
| M2 | **Límites laterales** y cuándo el límite no existe | Creer que existe si existe uno de los lados | **SIM** con un salto (el día del escándalo): izquierda y derecha en dos colores de trazo | M1 | `calculo-1/limites-laterales` |
| M3 | **Límites infinitos y asíntotas verticales** | ∞ es un número; 1/0 = ∞ siempre (el signo depende del lado) | **SIM** 1/(x − a) por ambos lados + **FI** | M2, T1 D6 | `calculo-1/limite-infinito` |
| M4 | **Leyes de los límites** (suma, producto, cociente, potencia) y sustitución directa | Usar la del cociente cuando el denominador → 0 | **FI** con las leyes + **ER** corto | M1 | `calculo-1/leyes-limites` |
| M5 | **Forma 0/0: factorizar y simplificar** | Concluir «0/0 = 0» o «no existe» | **PyR** «¿qué vale lím (x²−9)/(x−3) en x → 3?» → **ER** con factorización (el hueco en la gráfica de una recta) | M4, precalculo/factorizar, precalculo/fracciones-algebraicas | `calculo-1/limite-factorizar` |
| M6 | **Forma 0/0 con raíces: racionalizar** | Multiplicar solo el numerador | **ER** que se retira | M5, precalculo/racionalizar | `calculo-1/limite-racionalizar` |
| M7 | **Límites al infinito y asíntotas horizontales** (dividir por la mayor potencia) | ∞/∞ = 1; «la asíntota no se puede cruzar» | **SIM** zoom out: la curva se pega al nivel L (y puede cruzarlo) + **ER** | M4 | `calculo-1/limite-al-infinito` |
| M8 | **Comparación de grados** en racionales (atajo) | Aplicar el atajo cuando x → a finito | **FI** de tres casos con contraejemplo | M7 | `calculo-1/limite-grados` |
| M9 | **Estrategia: qué hago con este límite** | Aplicar siempre la misma técnica | **Diagrama**: ¿sustitución directa? → ¿0/0? (factorizar/racionalizar) → ¿k/0? (infinito, mirar signos) → ¿x → ∞? (dividir) | M3–M8 | `calculo-1/limites` |

### Errores típicos

| Código | Error | Idea |
|---|---|---|
| E-M1 | lím f(x) = f(a) siempre | M1 |
| E-M2 | 0/0 = 0 | M5 |
| E-M3 | ∞/∞ = 1 | M7 |
| E-M4 | La curva nunca cruza su asíntota horizontal | M7 |
| E-M5 | lím en x → 3 de 1/(x−3) = +∞ (sin mirar lados) | M3 |

## 3. Bases
T3 (función, notación), T1 (signos) · `precalculo/factorizar`, `precalculo/fracciones-algebraicas` · **nueva**: `precalculo/racionalizar`.

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| M1–M2 | Lee el límite en la gráfica | Escribir el valor o «no existe» | facil | 10 |
| M1 | Encuentra el error (E-M1) | Tocar y corregir | medio | 25 |
| M5–M6 | Destapa el 0/0 | Escribir el límite | medio | 25 |
| M3/M7 | Asíntotas del costo promedio | Escribir las asíntotas | medio | 25 |
| M9 | ¿Qué técnica? | A-B-C-D (la única) | medio | 25 |
| Repaso | Mezclado de límites | 6 ítems | dificil | 50 |

## 5. Orden
M1 (SIM + PyR + VID) → H «Lee el límite» + «Encuentra el error» → M2 → M3 → M4 → M5 → H «Destapa el 0/0» → M6 → M7 → M8 → H «Asíntotas» → M9 → H mezclado.

## 6. Las cuatro preguntas
**Noether.** Idea: a qué se acerca, no cuánto vale. Confunde: lím = f(a), 0/0, ∞/∞. Formatos: SIM para el
acercamiento (es una relación x → f(x) que se entiende manipulando), PyR para la confusión lím vs f(a) (concepción
errónea muy documentada: Tall y Vinner, 1981), ER para las técnicas algebraicas, diagrama para decidir.
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 9 (M1–M9) en `piezas/`, con `piezas.json` (ids `c1-lim-a01…a09`). Los acercamientos
(M1, M3) usan un deslizador de distancias 1 → 0,001 y una tabla que muestra las tres más cercanas. El salto
de M2 es «el día del escándalo». M9 mezcla cinco límites para elegir método (práctica mezclada).
Recorridos a 320 y 375 px: 9/9 terminan, 0 errores, 0 desborde. Video: `lote4-aprender-*`.
