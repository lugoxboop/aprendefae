# Cálculo 1 · T5 Funciones exponenciales, inversas y logaritmos — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesiones 14, 16–18 · Stewart Cálculo 7.ª §1.4–1.6 (sesión 14 cita §1.6) · Precálculo 6.ª cap. 4 (sesión 16 cita §4.5). Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**Exponencial: cada paso multiplica por lo mismo. Logaritmo: la pregunta al revés, «¿cuántos pasos?».**

Contexto: **población y difusión**. Un país cuya población crece un porcentaje fijo cada año; una noticia
falsa que cada hora la comparte el doble de gente. Logaritmo: «¿en cuántos años se duplica la población?».

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| L1 | **Función exponencial** f(x) = aˣ: crecimiento (a > 1) y decaimiento (0 < a < 1) | Confundir 2ˣ con x²; creer que aˣ puede ser negativa | **PyR**: «¿qué crece más rápido a la larga, x² o 2ˣ?» (en x = 3 gana x²; en x = 10, 2ˣ por mucho) + **SIM** deslizador a | T3 U9, potencias | `calculo-1/funcion-exponencial` |
| L2 | **El número e** y eˣ | e es «una variable» | **FI** + **VID** de Jane: capitalizar cada vez más seguido acerca a e (puente a T6) | L1 | `calculo-1/numero-e` |
| L3 | **Funciones inversas**: uno a uno, prueba de la recta horizontal, f⁻¹ deshace lo que hace f | **f⁻¹(x) = 1/f(x)** | **PyR** sobre f⁻¹ vs 1/f + **SIM**: la máquina al revés y el reflejo en y = x (entrada y salida cambian de color/eje) | T3, T4 X3 | `calculo-1/funcion-inversa` |
| L4 | **Logaritmo** log_a x = y ⟺ aʸ = x (la inversa de aˣ) | log_a x como «a por x»; log de negativos | **FI** + ER corto de traducir entre las dos formas. Gráfica: el reflejo de aˣ | L1, L3 | `calculo-1/logaritmo` |
| L5 | **Leyes de los logaritmos** | **log(x + y) = log x + log y**; (log x)ⁿ = n log x | **PyR** con números («log 10 + log 10 vs log 20») + **ER**. El porqué: cada ley es una ley de potencias leída al revés | L4, potencias | `calculo-1/leyes-logaritmos` |
| L6 | **Logaritmo natural ln y cambio de base** | ln e = 0; ln(0) existe | **FI** | L4 | `calculo-1/logaritmo-natural` |
| L7 | **Ecuaciones exponenciales**: aplicar ln a ambos lados | Bajar el exponente sin aplicar logaritmo | **ER** que se retira: «¿en cuántos años la población llega a 60 millones?» | L5, L6 | `calculo-1/ecuacion-exponencial` |
| L8 | **Ecuaciones logarítmicas** y soluciones extrañas | No comprobar; aceptar x que hace negativo el argumento | **ER** + paso de comprobación obligatorio (gato con gafas) | L5, T3 U3 | `calculo-1/ecuacion-logaritmica` |
| L9 | **Modelos de crecimiento y decaimiento** A(t) = A₀eᵏᵗ; tiempo de duplicación | Usar k como porcentaje sin convertir | **SIM**: deslizas k y ves el tiempo de duplicación ln 2 / k | L7 | `calculo-1/crecimiento-exponencial` |

### Errores típicos

| Código | Error | Idea |
|---|---|---|
| E-L1 | f⁻¹(x) = 1/f(x) | L3 |
| E-L2 | log(x + y) = log x + log y | L5 |
| E-L3 | log(x)/log(y) = log(x − y) | L5 |
| E-L4 | eˣ = 5 → x = 5/e | L7 |
| E-L5 | Aceptar x con log de un negativo | L8 |
| E-L6 | 2ˣ = x² son la misma idea | L1 |

## 3. Bases
T3, T4 (reflexión en y = x) · `fundamentos/potencias` (leyes de potencias: el porqué de L5).

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| L1 | ¿Crece o decrece? | Clasificar | facil | 10 |
| L3 | Deshaz la máquina | Escribir f⁻¹ | medio | 25 |
| L4 | Traduce | Escribir la forma exponencial ↔ logarítmica | facil | 10 |
| L5 | Encuentra el error (E-L2, E-L3) | Tocar y corregir | medio | 25 |
| L7 | ¿Cuándo se duplica? | Escribir el número | medio | 25 |
| L8 | ¿Sirve esta solución? | A-B-C-D (la única) | medio | 25 |
| Repaso | Mezclado exp/log | 6 ítems | dificil | 50 |

## 5. Orden
L1 → H → L2 → L3 → H «Deshaz la máquina» → L4 → H «Traduce» → L5 → H «Encuentra el error» → L6 → L7 → H → L8 → H → L9 → mezclado.

## 6. Las cuatro preguntas
**Noether.** Idea: multiplicar por lo mismo / contar pasos. Confunde: f⁻¹ vs 1/f, leyes de logaritmos inventadas.
Formatos: PyR para las leyes falsas (refutar con números), FI para las definiciones, ER para las ecuaciones.
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 9 (L1–L9) en `piezas/`, con `piezas.json` (ids `c1-exp-a01…a09`). Las respuestas con
decimales usan `tolerancia` (nueva en `Respuesta`): se acepta el redondeo pedido. Contextos: noticia falsa
que se duplica, población, deuda municipal; cifras de ejemplo y dichas. Recorridos a 320 y 375 px: 9/9
terminan, 0 errores, 0 desborde. Video: `/mnt/project-files/calculo-1/lote3-aprender-{320,375}px.mp4`.
