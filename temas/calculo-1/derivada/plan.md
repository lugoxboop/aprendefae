# Cálculo 1 · T8 La derivada — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesión 25 («Tangentes y derivadas. La derivada como una función») · Stewart Cálculo 7.ª §2.7 (ej. 1, 5–10, 17–32), §2.8 (ej. 1–11, 19–34). Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**La derivada es la pendiente de la recta tangente: qué tan rápido cambia la salida justo en ese instante.**

Metáfora fiel: el **velocímetro**. La velocidad media de un viaje es una secante; lo que marca el
velocímetro ahora es la tangente. En la campaña: «la aprobación subió 6 puntos en 3 semanas» (tasa
promedio, 2 por semana) vs. «hoy está subiendo a 3,5 puntos por semana» (derivada).

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| V1 | **Tasa de cambio promedio** = pendiente de la secante [f(b) − f(a)]/(b − a) | Restar en desorden; olvidar dividir | **ER** + vínculo a T2 R2 (la misma pendiente) | T2 R2, T3 U4 | `calculo-1/tasa-promedio` |
| V2 | **De secante a tangente**: h → 0 | La tangente «toca en un solo punto» (falso en general) | **SIM** clave del curso: arrastras el segundo punto hacia el primero; la secante (gris) gira hasta la tangente (rosa) y la tabla de pendientes converge. + **VID** de Jane (es un acercamiento en el tiempo) | V1, T7 M1 | `calculo-1/recta-tangente` |
| V3 | **Definición de derivada** f′(a) = lím_{h→0} [f(a+h) − f(a)]/h | f(a + h) = f(a) + h (E-U1 vuelve aquí) | **FI** con la definición + **ER** que se retira con f(x) = x² y una cuadrática de la campaña | V2, T3 U4, T7 M5 | `calculo-1/definicion-derivada` |
| V4 | **Interpretación: razón de cambio instantánea**, con unidades | Leer f′(a) como f(a); perder unidades | **PyR**: «A′(10) = 3,5: ¿qué dice?» (la aprobación en la semana 10 sube a 3,5 puntos por semana, no «es 3,5») + **FI** de unidades | V3 | `calculo-1/razon-instantanea` |
| V5 | **La derivada como una función**: f′ grafica las pendientes de f | Creer que f′ «se parece» a f | **SIM**: un punto recorre f con su tangente; abajo, la gráfica de f′ se va dibujando con la pendiente. (Donde f sube, f′ > 0; en la cima, f′ = 0) | V4, T3 U8 | `calculo-1/derivada-funcion` |
| V6 | **Dónde no hay derivada**: picos, saltos, tangente vertical; derivable ⇒ continua | Continua ⇒ derivable | **PyR** con \|x\| en 0 + **FI** | V5, T7 M2 | `calculo-1/derivabilidad` |

### Errores típicos

| Código | Error | Idea |
|---|---|---|
| E-V1 | f′(a) es el valor de f en a | V4 |
| E-V2 | f(a+h) − f(a) = h (por E-U1) | V3 |
| E-V3 | La tangente corta la curva en un solo punto | V2 |
| E-V4 | Si es continua, es derivable | V6 |

## 3. Bases
T2 (pendiente), T3 (f(a+h)), T7 (límite, 0/0 por factorización).

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| V1 | Tasa promedio de la encuesta | Escribir el número con unidades | facil | 10 |
| V3 | Deriva con la definición | Escribir f′(x), con un paso dado | dificil | 50 |
| V4 | ¿Qué dice f′? | A-B-C-D (la única) | medio | 25 |
| V5 | Empareja f con f′ | Unir gráficas | medio | 25 |
| V6 | ¿Derivable aquí? | Tocar los puntos sin derivada | medio | 25 |

## 5. Orden
V1 → H → V2 (SIM + VID) → V3 → H «Deriva con la definición» → V4 → H → V5 → H «Empareja» → V6 → H.

## 6. Las cuatro preguntas
**Noether.** Idea: pendiente de la tangente = tasa instantánea. Confunde: f′ vs f, la tangente «que toca una vez».
Formatos: SIM para el paso secante → tangente y para f → f′ (son relaciones dinámicas; el paso al límite se ve);
PyR para la interpretación y la derivabilidad. Respaldo: el enfoque de razón de cambio con representaciones
dinámicas mejora la comprensión de la derivada (Zandieh, 2000, marco de la derivada en cuatro capas).
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 6 (V1–V6) en `piezas/`, con `piezas.json` (ids `c1-der-a01…a06`). Todo el tema usa la
misma aprobación de ejemplo de T3 U8, A(t) = 40 + 8t − t² (`piezas/comun-aprobacion.js`), para que la
cima de U8 sea aquí A′ = 0. V2 (secante → tangente) y V5 (dibujar A′ bajo A) son los simuladores clave.
Recorridos a 320 y 375 px: 6/6 terminan, 0 errores, 0 desborde.
