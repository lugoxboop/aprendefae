# Cálculo 1 · T2 Geometría de coordenadas y ecuaciones de recta — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesión 5 · Stewart Cálculo 7.ª, Apéndice B (ej. 7–10, 21–42, 57–58, 61). Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**La pendiente es «cuánto sube la salida por cada unidad que avanza la entrada».** Es la semilla de la derivada (T8): aquí la tasa es constante; en cálculo deja de serlo.

Contexto: el **presupuesto de un ministerio** que crece una cantidad fija por año (recta) y la
**aprobación** de dos candidatos que suben al mismo ritmo (paralelas).

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| R1 | **Plano cartesiano y distancia** entre dos puntos | Invertir (x, y); restar en desorden | **FI** breve + mini SIM (arrastras dos puntos, el triángulo rectángulo muestra Δx, Δy y la distancia) | leer-grafica | `calculo-1/plano-distancia` |
| R2 | **Pendiente** m = Δy/Δx = (y₂−y₁)/(x₂−x₁) | Δx/Δy; mezclar el orden de los puntos; «pendiente negativa = baja hacia la derecha» al revés | **SIM**: arrastras un punto, el «escalón» Δx (cian) y Δy (violeta) cambia y m (rosa) se recalcula. Es una relación entre variables | R1, fracciones | `calculo-1/pendiente` |
| R3 | **Forma punto-pendiente** y − y₁ = m(x − x₁) | Signos: y − 3 = 2(x + 1) con el punto (1, 3) | **ER** que se retira. Contexto: el presupuesto era 40 en 2020 y crece 3 por año | R2 | `calculo-1/recta-punto-pendiente` |
| R4 | **Forma pendiente-intersección** y = mx + b, y rectas horizontales y verticales | Creer que x = 2 es una función o que su pendiente es 0 | **SIM** con deslizadores m y b (la recta gira y se desplaza) + **PyR** «¿cuál es la pendiente de x = 2?» | R2 | `calculo-1/recta-pendiente-interseccion` |
| R5 | **Paralelas y perpendiculares**: m₁ = m₂; m₁·m₂ = −1 | Perpendicular = pendiente opuesta (−m) en vez de recíproca opuesta (−1/m) | **PyR**: «predice la pendiente de la perpendicular a m = 2»; revela girando la recta 90° (el escalón Δx, Δy rota y se intercambia: por eso es −1/m) + **VID** corto de Jane (el giro, que es movimiento) | R4 | `calculo-1/paralelas-perpendiculares` |
| R6 | **La recta como modelo**: leer m y b en contexto (tasa y valor inicial) | Leer b como «el final»; perder las unidades de m | **ER** + **FI** «m tiene unidades: millones por año». Puente explícito a T8 | R3, R4 | `calculo-1/modelo-lineal` |

### Errores típicos

| Código | Error | Idea | Señal |
|---|---|---|---|
| E-R1 | m = Δx/Δy | R2 | «Cuánto sube» va arriba |
| E-R2 | y − 3 = 2(x + 1) con el punto (1, 3) | R3 | Reemplaza x = 1: debe dar y = 3 |
| E-R3 | Perpendicular a m = 2 tiene m = −2 | R5 | Multiplica: 2·(−2) ≠ −1 |
| E-R4 | La pendiente de x = 2 es 0 | R4 | Δx = 0: no se puede dividir |

## 3. Bases
`fundamentos/leer-grafica`, `fundamentos/fracciones` · **nueva**: `fundamentos/plano-cartesiano`.

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| R2 | Mide la pendiente | Escribir m a partir de dos puntos en la gráfica | facil | 10 |
| R3–R4 | Escribe la recta del presupuesto | Escribir la ecuación (revisor acepta formas equivalentes) | medio | 25 |
| R5 | ¿Paralelas, perpendiculares o ninguna? | Clasificar pares (deslizar) | medio | 25 |
| R5 | Encuentra el error (E-R3) | Tocar y corregir | medio | 25 |
| R6 | Lee la recta | A-B-C-D: qué significa m en contexto | facil | 10 |

## 5. Orden
R1 → R2 (SIM) → H «Mide la pendiente» → R3 → R4 → H «Escribe la recta» → R5 (PyR + VID) → H → R6 → H «Lee la recta».

## 6. Las cuatro preguntas
**Noether.** Idea: pendiente = tasa constante. Confunde: −m vs −1/m, y Δx/Δy. Formatos: SIM para m (relación),
PyR para perpendiculares (intuición falsa), ER para las formas de la recta. Bases: plano y fracciones.
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 6 (R1–R6) en `piezas/`, con `piezas.json` (ids `c1-rec-a01…a06`). Los planos van con
la misma escala en los dos ejes (si no, una perpendicular no se ve perpendicular). Recorridos a 320 y
375 px: 6/6 terminan, 0 errores, 0 desborde. Pendiente: lo mismo que T1.
