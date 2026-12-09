# Cálculo 1 · T6 Interés compuesto — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesión 20 («Taller Interés compuesto») · Precálculo 6.ª §4.5 ej. 75–80 (y el desarrollo de interés compuesto del cap. 4). Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**Interés compuesto: los intereses empiezan a ganar intereses.** Es una exponencial con dinero.

Contexto: la **deuda pública** de un país (cifras inventadas) y el ahorro de un fondo de un municipio.
Fórmulas con los nombres de la fuente: **A = P(1 + r/n)ⁿᵗ** y **A = Peʳᵗ** (capitalización continua).

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| I1 | **Simple vs. compuesto**: sumar lo mismo vs. multiplicar por lo mismo | Creer que dan casi lo mismo a largo plazo | **PyR**: «a 30 años al 8 %, ¿cuánto más da el compuesto?» + **VID** de Jane (la bola de nieve de la deuda: es algo que pasa en el tiempo) | T2 R6, T5 L1 | `calculo-1/interes-simple-compuesto` |
| I2 | **A = P(1 + r/n)ⁿᵗ**: qué es cada letra | Usar r = 8 en vez de 0,08; n·t mal | **ER** que se retira con la deuda; cada letra con su color y unidad | I1, porcentajes | `calculo-1/interes-compuesto` |
| I3 | **Frecuencia de capitalización** y **capitalización continua** A = Peʳᵗ | Creer que capitalizar más seguido hace crecer sin límite | **SIM**: deslizador n (anual → mensual → diario → …) y el monto que se acerca a Peʳᵗ, sin pasarlo (puente a límites) | I2, T5 L2 | `calculo-1/capitalizacion-continua` |
| I4 | **Despejar el tiempo o la tasa** con logaritmos | Despejar t sin logaritmos | **ER** que se retira: «¿en cuántos años se duplica la deuda al 6 %?» | I2, T5 L7 | `calculo-1/despejar-interes` |
| I5 | **Comparar opciones** (tasa efectiva anual) | Elegir por la tasa nominal | **ER** + **FI**: dos préstamos al país, nominal igual, capitalización distinta | I3 | `calculo-1/tasa-efectiva` |

### Errores típicos

| Código | Error | Idea |
|---|---|---|
| E-I1 | r = 8 en vez de 0,08 | I2 |
| E-I2 | (1 + r)/n en vez de 1 + r/n | I2 |
| E-I3 | t = log(2)/r sin el ln(1 + r/n) | I4 |
| E-I4 | Comparar solo la tasa nominal | I5 |

## 3. Bases
T5 (exponencial, e, logaritmos) · `fundamentos/porcentajes`.

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| I2 | ¿Cuánto se debe en 10 años? | Escribir el monto | medio | 25 |
| I2 | Encuentra el error (E-I1, E-I2) | Tocar y corregir | medio | 25 |
| I4 | ¿Cuándo se duplica? | Escribir t | dificil | 50 |
| I5 | ¿Qué préstamo conviene? | A-B-C-D (la única) | medio | 25 |

## 5. Orden
I1 (PyR + VID) → I2 → H → H «Encuentra el error» → I3 (SIM) → I4 → H → I5 → H → repaso Parcial 2 (parte de T5–T6).

## 6. Las cuatro preguntas
**Noether.** Idea: intereses sobre intereses = exponencial. Confunde: unidades de r y la fórmula. Formatos: PyR + VID
para la intuición del crecimiento (sesgo de crecimiento exponencial, Stango y Zinman, 2009: la gente lo subestima);
ER para los cálculos; SIM para n → ∞.
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 5 (I1–I5) en `piezas/`, con `piezas.json` (ids `c1-int-a01…a05`). Cada letra de
A = P(1 + r/n)ⁿᵗ lleva su color (A violeta, P ámbar, r rosa, t cian). I3 muestra el techo P·eʳᵗ como
puente a límites. Recorridos a 320 y 375 px: 5/5 terminan, 0 errores, 0 desborde.
