# Cálculo 1 · T9 Reglas de derivación — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesiones 28, 31–33, 36–37 · Stewart Cálculo 7.ª §3.1 («Derivadas de funciones polinomiales y exponenciales»), §3.2 («Reglas del producto y el cociente»), §3.3 (trigonométricas; el programa las pone en la sesión 31), §3.4 («Regla de la cadena»), §3.5 («Derivación implícita»), §3.6 («Derivadas de funciones logarítmicas» y «derivación logarítmica»). Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**Las reglas son atajos de la definición: cada una tiene un porqué que cabe en una imagen.** Primero el porqué, luego la soltura (regla de matemáticas 1).

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| G1 | **Regla de la potencia, múltiplo constante, suma y diferencia** | d/dx(x⁵) = 5x⁵; derivar la constante como 1 | **ER** que se retira + porqué con la definición en x² y x³ (el patrón aparece) | T8 V3 | `calculo-1/regla-potencia` |
| G2 | **Derivada de eˣ** (es ella misma) y de aˣ | d/dx(eˣ) = x·eˣ⁻¹ (aplicar potencia a una exponencial) | **PyR**: «¿se aplica la regla de la potencia a eˣ?» + SIM: la pendiente de eˣ en cada punto = su altura | G1, T5 L2 | `calculo-1/derivada-exponencial` |
| G3 | **Regla del producto** (fg)′ = f′g + fg′ | **(fg)′ = f′g′** | **PyR** con f = g = x (x² → 2x, no 1) + porqué con el **rectángulo que crece** (área f·g; las dos franjas nuevas: f′g y fg′; la esquinita se desprecia). Fiel cuando f, g > 0; se dice. + **VID** de Jane | G1, precalculo/distributiva | `calculo-1/regla-producto` |
| G4 | **Regla del cociente** | Orden del numerador; olvidar g² | **ER** que se retira + regla nemotécnica de la fuente | G3 | `calculo-1/regla-cociente` |
| G5 | **Derivadas trigonométricas** (sen, cos) | d/dx(cos x) = sen x (signo) | Un solo Aprender corto (decisión de Mateo, 9-dic): **SIM** breve, la pendiente de sen x dibuja cos x + **FI** | T8 V5 | `calculo-1/derivada-trigonometrica` |
| G6 | **Regla de la cadena** (f∘g)′ = f′(g(x))·g′(x) | Olvidar g′; derivar adentro y afuera a la vez mal | **VID** de Jane (engranajes: si A gira 3 veces por cada vuelta de B y B 2 por cada vuelta de C, A gira 6: las razones se multiplican; Stewart usa este ejemplo) + **ER** que se retira con «afuera / adentro» en colores | G1, T4 X7 | `calculo-1/regla-cadena` |
| G7 | **Derivación implícita** | Olvidar dy/dx al derivar y² | **ER** que se retira (y como función escondida: cada y que derivas pide su y′ por la cadena) | G6 | `calculo-1/derivacion-implicita` |
| G8 | **Derivadas de funciones logarítmicas** (ln x, ln g(x)) | d/dx(ln x) = 1/x pero d/dx(ln 3x) = 1/(3x) (olvidar la cadena) | **ER** + **PyR** «d/dx ln(3x)» (sale 1/x: ln 3x = ln 3 + ln x) | G6, T5 L5 | `calculo-1/derivada-logaritmo` |
| G9 | **Derivación logarítmica** y **estrategia: qué regla uso** | Aplicar potencia a xˣ | **ER** (y = xˣ) + **Diagrama** de decisión: ¿suma? ¿producto? ¿cociente? ¿algo dentro de algo? ¿exponente variable? — se practica mezclado | G1–G8 | `calculo-1/reglas-derivacion` |

### Errores típicos

| Código | Error | Idea |
|---|---|---|
| E-G1 | (fg)′ = f′g′ | G3 |
| E-G2 | (f/g)′ = f′/g′ | G4 |
| E-G3 | d/dx (3x+1)⁴ = 4(3x+1)³ (sin el 3) | G6 |
| E-G4 | d/dx eˣ = x eˣ⁻¹ | G2 |
| E-G5 | d/dx y² = 2y (sin y′) | G7 |
| E-G6 | d/dx xˣ = x·xˣ⁻¹ | G9 |

## 3. Bases
T8 (definición de derivada), T4 X7 (composición), T5 (exponencial y logaritmos) · `precalculo/distributiva`.

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| G1–G2 | Deriva rápido | Escribir (contrarreloj suave) | facil | 10 |
| G3 | Encuentra el error (E-G1) | Tocar y corregir | medio | 25 |
| G3–G4 | Producto y cociente | Escribir | medio | 25 |
| G6 | Afuera y adentro | Escribir con un paso dado | medio | 25 |
| G6 | Encuentra el error (E-G3) | Tocar y corregir | medio | 25 |
| G7 | La y escondida | Escribir dy/dx | dificil | 50 |
| G9 | ¿Qué regla uso? | A-B-C-D (la única) | medio | 25 |
| Repaso | Mezclado de reglas (espaciado) | 6 ítems | dificil | 50 |

## 5. Orden
G1 → H «Deriva rápido» → G2 → **repaso Parcial 2** (T5–T8 y §3.1) → G3 (PyR + VID) → H → G4 → H → G5 → G6 (VID + ER) → H ×2 → G7 → H → G8 → G9 → H «¿Qué regla?» → mezclado.

## 6. Las cuatro preguntas
**Noether.** Idea: cada regla es un atajo con porqué. Confunde: (fg)′ = f′g′, olvidar la derivada de adentro. Formatos:
ER que se retira (procedimientos: efecto del ejemplo resuelto), PyR en los errores de «linealidad ilusoria» (aplicar
reglas que se parecen: Van Dooren et al., 2008), video de Jane para producto y cadena (movimiento).
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 9 (G1–G9) en `piezas/`, con `piezas.json` (ids `c1-reg-a01…a09`). G5 (seno y coseno) es
un solo Aprender corto, como decidió Mateo. El revisor de expresiones ahora entiende e, ln, sen, cos y √
(y compara solo donde las dos expresiones existen); `Respuesta` acepta `teclas` para un teclado con e y ln.
G3 explica el producto con el rectángulo que crece (se dice que es fiel con f, g > 0). Recorridos a 320 y
375 px: 9/9 terminan, 0 errores, 0 desborde. Video: `lote5-aprender-*`.
