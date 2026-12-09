# Cálculo 1 · T11 Máximos, mínimos, gráficas y optimización — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesiones 40, 44–47 · Stewart Cálculo 7.ª §4.1 («Valores máximos y mínimos»), §4.3 («¿Cómo afecta la derivada la forma de una gráfica?»), §4.4 («Formas indeterminadas y regla de l'Hospital»), §4.5 («Resumen de trazado de curvas»), §4.7 («Problemas de optimización», ej. 57–62: negocios y economía) · competencias: **aversión al riesgo** (ver §7). Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**En la cima de una colina el suelo es plano: donde hay un máximo o un mínimo suave, f′ = 0.** La derivada dice la forma de la gráfica sin dibujarla.

Contexto: el **recaudo** como función de la tasa de impuesto en un modelo dado (estilizado, con fórmula
inventada y dicho como modelo, no como dato del mundo): hay una tasa que lo maximiza. Y el gasto de
campaña que minimiza el costo por voto.

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| O1 | **Máximos y mínimos absolutos y locales**; números críticos (f′ = 0 o no existe) | f′ = 0 ⇒ hay máximo o mínimo (x³ en 0) | **PyR** con x³ + **FI** con ejemplos y contraejemplos | T8 V5 | `calculo-1/maximos-minimos` |
| O2 | **Método del intervalo cerrado** (críticos + extremos) | Olvidar evaluar los extremos | **PyR** «¿dónde está el máximo de esta curva en [0, 5]?» (está en el borde) + **ER** que se retira | O1 | `calculo-1/intervalo-cerrado` |
| O3 | **Crece/decrece con f′** (prueba de la primera derivada) | Mirar el signo de f en vez del de f′ | **SIM**: tabla de signos de f′ (la de T1 D5) junto a la gráfica; las flechas de f salen de los signos | O1, T1 D5 | `calculo-1/primera-derivada` |
| O4 | **Concavidad y puntos de inflexión** (f″) | Cóncava hacia arriba = creciente | **SIM**: la tangente recorre la curva; si queda **debajo**, cóncava hacia arriba (f′ crece). + **FI** | O3 | `calculo-1/concavidad` |
| O5 | **Prueba de la segunda derivada** | f″ = 0 ⇒ inflexión | **ER** | O4 | `calculo-1/segunda-derivada` |
| O6 | **Formas indeterminadas y regla de l'Hospital** | Derivar el cociente con la regla del cociente; aplicarla sin 0/0 o ∞/∞ | **PyR** «¿sirve l'Hospital aquí?» (un caso que no es indeterminado) + **ER** | T7 M5, T9 | `calculo-1/lhospital` |
| O7 | **Trazado de curvas** (dominio, cortes, simetría, asíntotas, f′, f″) | Saltar pasos o hacerlos en desorden | **ER** de una curva completa con la **lista de Stewart** como checklist que se va marcando; la curva se arma por capas | O3–O6, T7 | `calculo-1/trazado-curvas` |
| O8 | **Optimización: aplicaciones en negocios y economía** (plantear, derivar, verificar) | No verificar que es máximo; optimizar la variable equivocada | **ER** que se retira con el recaudo y el costo por voto + **VID** de Jane (el problema que se plantea) + **SIM** del recaudo vs tasa | O2, O5, T10 | `calculo-1/optimizacion` |
| O9 | **Aversión al riesgo** con la derivada: utilidad cóncava (u″ < 0) averso, lineal neutral, convexa amante | Confundir la forma con el nivel de utilidad | **SIM**: dos premios con la misma ganancia esperada; la cuerda vs. la curva muestra por qué el cóncavo prefiere lo seguro + **FI** de clasificación. *(Confirmado por Mateo, §7)* | O4 | `calculo-1/aversion-riesgo` |

### Errores típicos

| Código | Error | Idea |
|---|---|---|
| E-O1 | f′(c) = 0 ⇒ extremo | O1 |
| E-O2 | No evaluar los extremos del intervalo | O2 |
| E-O3 | Cóncava hacia arriba = creciente | O4 |
| E-O4 | l'Hospital = regla del cociente | O6 |
| E-O5 | Optimizar sin comprobar que es máximo | O8 |

## 3. Bases
T7 (límites, asíntotas), T8–T10, T1 D5 (tabla de signos).

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| O1–O2 | Encuentra el máximo | Escribir x y el valor | medio | 25 |
| O1 | Encuentra el error (E-O1) | Tocar y corregir | medio | 25 |
| O3–O4 | Empareja f, f′, f″ | Unir gráficas | dificil | 50 |
| O6 | ¿Se puede usar l'Hospital? | A-B-C-D (la única) | medio | 25 |
| O8 | La tasa que más recauda | Escribir (problema completo, con un paso dado) | dificil | 50 |
| O9 | ¿Averso, neutral o amante? | Clasificar funciones de utilidad | medio | 25 |
| Repaso | Final, mezclado | 8 ítems de todo el curso | dificil | 50 |

## 5. Orden
O1 (PyR) → O2 → H «Encuentra el máximo» + «Encuentra el error» → **repaso Parcial 3** → O3 → O4 → O5 → H «Empareja» → O6 → H → O7 → O8 → H «La tasa que más recauda» → O9 → H → repaso final.

## 6. Las cuatro preguntas
**Noether.** Idea: f′ = 0 en la cima; la derivada dibuja la forma. Confunde: crítico ⇒ extremo, olvidar extremos,
concavidad vs crecimiento. Formatos: PyR para las intuiciones falsas, SIM para leer forma ↔ signos, ER para los
procedimientos largos (trazado y optimización, efecto del ejemplo resuelto y retirada).
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Decisión de Mateo (2026-12-09)
O9 (aversión al riesgo) **entra**, al final del tema, aunque no tenga sesión propia en el programa.

## 8. Estado de los Aprender de Noether (2026-12-09)

Construidos los 9 (O1–O9) en `piezas/`, con `piezas.json` (ids `c1-opt-a01…a09`). La cúbica de trabajo
x³ − 3x (`comun-cubica.js`) atraviesa O1, O3, O4 y O5: los mismos críticos (±1) e inflexión (0) vistos
desde cada prueba. O7 arma x²/(x² − 1) capa por capa con la lista de Stewart. O8 usa un recaudo de
ejemplo R(t) = 100t(1 − t) (se dice que es modelo) y el costo g + 400/g. O9 (aversión al riesgo, decisión
de Mateo) compara la cuerda con la curva para utilidad cóncava, lineal y convexa. Recorridos a 320 y
375 px: 9/9 terminan, 0 errores, 0 desborde. Video: `lote6-aprender-*`.
