# Factorización (Precálculo) · preparación de los Hacer (Gen)

> Estado 2026-12-09: **en espera del `plan.md` de Noether.** Este archivo NO es
> el plan ni diseña actividades finales: deja listo lo que Gen puede adelantar
> sin inventar conceptos. Cuando exista `temas/precalculo/factorizacion/plan.md`,
> cada actividad de aquí se confirma, se ajusta o se descarta según las ideas,
> el orden, los personajes y el contexto que fije el plan.
>
> Reglas que mandan: Regla Maestra (5 partes + checklist), máx. 1 de cada 5
> piezas con A-B-C-D, **ninguna actividad usa un concepto sin su Aprender en el
> plan**, misma estética (`temas/sistema-visual.md`, aún no existe), nada
> visible a estudiantes sin el visto bueno de Mateo.

## 1. Para Noether: lo que Gen necesita que diga el plan

1. **Las ideas del tema y su orden.** Las ideas candidatas de abajo son las de
   un curso estándar de Precálculo; no hay aún fuente del profesor. Si el
   profesor no ve alguna (p. ej. suma y diferencia de cubos), se borra aquí.
2. **El contexto y los personajes** del tema (los mismos en Aprender y Hacer).
   Sugerencia de Gen, solo sugerencia: un **taller de baldosas** donde una
   mascota arma pisos rectangulares. Es fiel (factorizar = hallar los lados de
   un rectángulo de área conocida, la imagen que ya trae el skill de Noether) y
   da escena física para casi todo el tema.
3. **El código de colores** de cada término (x², x, constante) para que los
   Hacer pinten igual que los Aprender.
4. **Qué Aprender cubre cada idea**, con su etiqueta de concepto, para que cada
   Hacer apunte a uno y el botón «¿Te perdiste?» sepa adónde llevar.

## 2. Ideas candidatas (a confirmar en el plan)

| # | Idea | Hacer que la practicaría |
|---|---|---|
| I1 | Factorizar = distributiva al revés (rectángulo de área conocida) | H1 |
| I2 | Factor común (monomio, completo: número **y** letra) | H2, H3 |
| I3 | Agrupación | H8 |
| I4 | Diferencia de cuadrados (y que la suma de cuadrados no factoriza en los reales) | H5 |
| I5 | Trinomio cuadrado perfecto | H3, H7 |
| I6 | Trinomio x² + bx + c (par que multiplica c y suma b) | H4 |
| I7 | Trinomio ax² + bx + c (método AC) | H6 |
| I8 | Suma y diferencia de cubos (si el profesor lo incluye) | H7, H9 |
| I9 | Factorizar completamente (hasta que nada se pueda partir más) | H9 |
| I10 | Elegir el método ante una expresión cualquiera | H7, H10 |

## 3. Inventario de errores típicos (materia prima de «encuentra el error» y del revisor)

Cada error lleva: cómo se ve, la idea que lo explica y la retroalimentación
(≤ 15 palabras) que dará el revisor de respuestas abiertas cuando lo detecte.

| Código | Error | Ejemplo | Idea | Retroalimentación |
|---|---|---|---|---|
| F1 | Cuadrado sin el doble producto | (x+3)² = x²+9 · «x²+9 = (x+3)²» | I5 | Multiplica tus factores: falta el término del medio, 6x. |
| F2 | Factor común incompleto | 6x²+9x = 3(2x²+3x) | I2 | Dentro aún hay algo común: la x. Sácala también. |
| F3 | Se pierde el 1 | x²+x = x(x) · 4x+4 = 4(x) | I2 | Al sacar todo un término, queda un 1 en su lugar. |
| F4 | Signos iguales en diferencia de cuadrados | x²−9 = (x−3)(x−3) | I4 | (x−3)(x−3) da −6x. Un factor suma y el otro resta. |
| F5 | Suma de cuadrados «factorizada» | x²+9 = (x+3)(x−3) | I4 | Multiplica: da x²−9. x²+9 no se parte en los reales. |
| F6 | Par que suma y multiplica al revés | x²+7x+6 = (x+2)(x+3) | I6 | Ese par multiplica 6 pero suma 5, no 7. |
| F7 | Signos del par invertidos | x²−x−6 = (x+3)(x−2) | I6 | Casi: tu par suma +1. Cambia los dos signos. |
| F8 | Se ignora el coeficiente a | 2x²+7x+3 = (x+1)(x+3) | I7 | Tus factores dan x², no 2x². ¿Dónde quedó el 2? |
| F9 | Par de a·c mal colocado | 2x²+7x+3 = (2x+3)(x+1) | I7 | Da 5x en el medio. Prueba el 1 y el 3 al revés. |
| F10 | Se detiene antes de terminar | x⁴−16 = (x²−4)(x²+4) | I9 | Bien, pero x²−4 todavía se puede partir. |
| F11 | Signo perdido al agrupar | x³+2x²−3x−6 = x²(x+2)−3(x−2) | I3 | Sacar −3 cambia el signo de adentro: −3(x+2). |
| F12 | Fórmula de cubos con signos cambiados | a³+b³ = (a+b)(a²+ab+b²) | I8 | El término del medio lleva el signo contrario: −ab. |
| F13 | Cubo de binomio por suma de cubos | a³+b³ = (a+b)³ | I8 | (a+b)³ trae términos de más. Multiplícalo y compara. |
| F14 | Resolver en vez de factorizar | x²+5x+6 → «x=−2, x=−3» | I10 | Eso son soluciones. Se pedía el producto: (x+2)(x+3). |
| F15 | Devolver la misma expresión expandida | escribe 2x+2 cuando se pide factorizar | todas | Es equivalente, pero aún es una suma. Conviértela en producto. |

F1 a F15 son errores ampliamente documentados en la enseñanza del álgebra; el
profesor o Noether pueden agregar los que vean en sus grupos (si Mateo dice
cuál confunde más, ese manda).

## 4. Mecánicas candidatas (borrador, se cierran con el plan)

Respaldo general: práctica de recuperación (escribir la respuesta en vez de
reconocerla), efecto del ejemplo resuelto y su retirada gradual (Sweller,
Renkl), práctica mezclada (Rohrer y Taylor: mejora elegir el método) y
principio de coherencia de Mayer (el visual enseña, no decora).

| H | Nombre de trabajo | Mecánica | Idea | Dific. | A-B-C-D |
|---|---|---|---|---|---|
| H1 | El piso de baldosas | **Construir**: arrastrar fichas x², x y 1 hasta formar un rectángulo; los lados se leen como los factores y la expresión se escribe sola | I1 | Fácil | no |
| H2 | Lo que se repite en todos | **Respuesta abierta con ejemplos que se retiran**: completo → falta un paso → faltan dos → solo | I2 | Fácil | no |
| H3 | La libreta del aprendiz | **Encuentra el error**: tocar la línea mala de una factorización (F1, F2, F3) y escribir la corrección | I2, I5 | Medio | no |
| H4 | El par que cuadra | **Simulador**: girar dos ruedas con los divisores de c; el rectángulo se arma solo cuando el par suma b | I6 | Medio | no |
| H5 | El cuadrado con hueco | **Predice y revela**: apuesta si a²−b² se puede reacomodar en un rectángulo; la animación corta y reacomoda | I4 | Medio | **sí** (la única) |
| H6 | El método AC, de la mano a solo | **Ejemplos que se retiran** en 4 pantallas, con una autoexplicación «¿por qué se hizo esto?» en cada paso clave | I7 | Difícil | no |
| H7 | El taller de clasificación | **Arrastrar y clasificar** expresiones por método, incluida la caja «no se puede» (F5) | I10 | Medio | no |
| H8 | Los dos grupos | **Construir**: agrupar los cuatro términos en dos pares y sacar el común de cada uno (F11) | I3 | Difícil | no |
| H9 | Hasta el fondo | **Microdesafíos encadenados**: partir una expresión, luego otra vez, hasta que nada se pueda partir (F10) | I9 | Difícil | no |
| H10 | Repaso mezclado | **Respuesta abierta, mezclada y espaciada**: 5 expresiones de métodos distintos en orden aleatorio | I10 | Experto | no |

Tope A-B-C-D: 1 de 10 (cumple «máx. 1 de cada 5»). Ninguna se construye hasta
que su idea tenga Aprender en el plan.

## 5. El revisor de respuestas abiertas: lo que necesita (para la Célula A)

Aceptar equivalentes **no basta** en factorización: «2x+2» es equivalente a
«2(x+1)» pero no está factorizada (F15). El revisor debe comprobar dos cosas:

1. **Equivalencia** con la expresión pedida (expandir ambas y comparar), y
2. **Forma**: que la respuesta sea un producto de factores que ya no se pueden
   partir en los reales.

Acepta, sin descontar: orden de factores (x+2)(x+3) = (x+3)(x+2); orden dentro
del factor (3+x); signos repartidos (−(x−2) = (2−x)); potencias (x+3)² =
(x+3)(x+3). Detecta, por patrón, F1, F2, F3, F4, F5, F6, F7, F8, F9, F10, F14 y
F15, y responde con el texto de la tabla 3. Si no reconoce el error, una pista
genérica de respaldo: «Multiplica tus factores y compara con la original».

Dependencias (no existen aún en el repo, verificado 2026-12-09): **teclado
matemático** para celular (x, ², ³, paréntesis, signos, fracción) y **KaTeX**
para mostrar fórmulas legibles a 320 px. Pedidos a Erwin en el issue #849.

## 6. Preguntas abiertas

- ¿Fuente del profesor de Precálculo? Sin ella, I1-I10 son candidatas.
- ¿Entran los cubos (I8) y la simplificación de fracciones algebraicas?
- ¿Personajes y contexto del tema? (sugerencia: taller de baldosas)
