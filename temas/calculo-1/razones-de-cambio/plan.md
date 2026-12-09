# Cálculo 1 · T10 Razones de cambio y marginalidad — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesión 39 · Stewart Cálculo 7.ª §2.7 (ej. 43–45, 47, 50), §3.7 («Razones de cambio en las ciencias naturales y sociales», ej. 27–28, 31–33: economía, costo marginal) · Arya y Lardner / Haeussler (marginalidad). Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**El costo marginal es la derivada del costo: lo que cuesta, aproximadamente, producir una unidad más.**

Contexto: el **costo de una política pública** C(q) (q = número de beneficiarios de un subsidio, cifras inventadas):
¿cuánto cuesta atender a un beneficiario más cuando ya se atienden 10 000?

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| Z1 | **Razón de cambio en contexto** (población, aprobación, gasto) y sus unidades | Unidades de la derivada | **ER** que se retira con tres contextos (mismo procedimiento, distinto disfraz) | T8 V4 | `calculo-1/razon-de-cambio` |
| Z2 | **Costo marginal** C′(q) ≈ C(q + 1) − C(q) | Marginal = costo total; = costo promedio | **SIM**: barra del costo de la unidad q+1 al lado de la tangente; se ven casi iguales (y por qué difieren) + **FI** con los nombres de la fuente | Z1 | `calculo-1/costo-marginal` |
| Z3 | **Ingreso marginal y utilidad marginal** (U = I − C) | Utilidad marginal = I′ solamente | **ER** | Z2 | `calculo-1/ingreso-utilidad-marginal` |
| Z4 | **Costo promedio vs. marginal** c(q) = C(q)/q | Confundirlos (E-Z1) | **PyR**: «si el marginal es menor que el promedio, ¿el promedio sube o baja?» (la nota de un curso: sacar menos que tu promedio lo baja) | Z2 | `calculo-1/costo-promedio` |
| Z5 | **Leer la tasa**: interpretar f′ en una frase con unidades y signo | Decir solo el número | **FI** con la plantilla de la frase («cuando q = …, C aumenta a razón de … por …») — competencia comunicativa del programa | Z1–Z4 | `calculo-1/interpretar-derivada` |

### Errores típicos

| Código | Error | Idea |
|---|---|---|
| E-Z1 | Costo marginal = costo promedio | Z4 |
| E-Z2 | C′(100) es el costo de 100 unidades | Z2 |
| E-Z3 | Dar f′ sin unidades | Z5 |

## 3. Bases
T8 (interpretación de f′), T9 (reglas) · `fundamentos/fracciones`.

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| Z1 | ¿A qué ritmo crece? | Escribir número y elegir unidades | medio | 25 |
| Z2 | Un beneficiario más | Escribir C′(q) | medio | 25 |
| Z4 | Encuentra el error (E-Z1) | Tocar y corregir | medio | 25 |
| Z5 | Escribe la frase | Completar la frase con número, unidades y sentido | medio | 25 |
| Repaso | ¿Marginal, promedio o total? | A-B-C-D (la única) | facil | 10 |

## 5. Orden
Z1 → H → Z2 → H «Un beneficiario más» → Z3 → Z4 (PyR) → H «Encuentra el error» → Z5 → H «Escribe la frase» → repaso Parcial 3.

## 6. Las cuatro preguntas
**Noether.** Idea: marginal = derivada = «una unidad más». Confunde: marginal vs promedio vs total. Formatos: SIM para ver
la aproximación, PyR para promedio vs marginal (analogía de la nota: fiel), FI para la frase de interpretación.
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 5 (Z1–Z5) en `piezas/`, con `piezas.json` (ids `c1-raz-a01…a05`). Todos usan el mismo
programa de talleres de ejemplo (`comun-costo.js`: C = 100 + 12q + 0,5q², I = 50q − q²), así Z2, Z3 y Z4
son una sola historia. Z2 compara con dos barras el costo exacto del taller q + 1 y C′(q) (difieren en 0,5
siempre, y se dice por qué). Z4 parte de la nota de un curso para predecir si el promedio sube o baja.
Z5 arma la frase de la derivada en cinco piezas de color. Recorridos a 320 y 375 px: 5/5 terminan,
0 errores, 0 desborde. Video: `lote6-aprender-*`.
