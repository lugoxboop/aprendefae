# Cálculo 1 · T3 Funciones — plan del tema

> Arquitecto: **Noether**. Revisan: Jane, Gen. Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador**.
> Fuente: programa, sesiones 6, 7 y 12 · Stewart Cálculo 7.ª §1.1 («Cuatro maneras de representar una función»), §1.2 («Un catálogo de funciones esenciales»); el programa cita §1.5 para la sesión 12, pero «funciones definidas por secciones, simetría, crecientes y decrecientes» están en §1.1: sigo el **tema** del programa y anoto la sección. Leyenda y colores: [`../plan-curso.md`](../plan-curso.md).

## 1. La idea que une el tema

**Una función es una regla que a cada entrada le asigna exactamente una salida.** Metáfora fiel
(regla 10): la **máquina de entrada y salida** (Stewart, fig. 1.1.2). Entra una x (cian), sale una f(x) (violeta).

Contexto: **la encuesta**. A cada semana de campaña (entrada) le corresponde una aprobación (salida).
Y el **impuesto por tramos** como función definida por secciones.

## 2. Ideas y tabla de formato

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| U1 | **Qué es una función** (máquina; una sola salida por entrada) | Creer que dos entradas no pueden dar la misma salida | **FI** con ejemplos y contraejemplos (votante → candidato votado sí es función; candidato → votantes no) + **VID** corto de Jane: la máquina | T1 | `calculo-1/funcion` |
| U2 | **Las cuatro maneras de representar una función: verbal, tabular, gráfica y algebraica** | Creer que «función» = «fórmula» | **SIM** «cuatro ventanas»: la misma función (aprobación por semana) en las cuatro; tocas una semana y se ilumina en las cuatro, mismo color | U1 | `calculo-1/representaciones` |
| U3 | **Dominio y rango** | Dominio de √(x−2) y de 1/(x−3); rango leído en el eje equivocado | **ER** que se retira (procedimiento: ¿qué no puede entrar a la máquina?) + lectura en la gráfica (sombra sobre cada eje) | U1, T1 | `calculo-1/dominio-rango` |
| U4 | **Notación f(x) y evaluar**, incluido f(a + h) | f(a+h) = f(a) + h; f(x) = f·x | **PyR**: «si f(x) = x², ¿f(3+1) = f(3)+1?» → revela 16 ≠ 10. Es la base de la derivada | U1 | `calculo-1/notacion-funcional` |
| U5 | **Prueba de la recta vertical** | Usar la horizontal | **SIM**: arrastras una recta vertical; si toca la curva dos veces, se marca | U1 | `calculo-1/recta-vertical` |
| U6 | **Funciones definidas por secciones** (y el valor absoluto) | Evaluar en el tramo equivocado; el punto lleno/vacío en el borde | **ER** con el **impuesto por tramos** (tarifas inventadas y dichas como tales): primero ubica el tramo, luego evalúa | U4, T1 D1 | `calculo-1/por-secciones` |
| U7 | **Simetría**: par f(−x) = f(x), impar f(−x) = −f(x) | «Par» porque el exponente es par en una parte | **SIM** con espejo: reflejas la gráfica en el eje y (par) o la giras 180° (impar) + **FI** | U4 | `calculo-1/simetria` |
| U8 | **Crecientes y decrecientes** (en intervalos de x) | Dar el intervalo en y; «crece» porque está arriba del eje | **SIM**: un punto recorre la curva; la flecha sube o baja y el intervalo (cian) se pinta | U2 | `calculo-1/creciente-decreciente` |
| U9 | **Catálogo de funciones esenciales: lineales, polinomiales, potencia, racionales, raíz, algebraicas** | Confundir potencia (x³) con exponencial (3ˣ) | **FI** de clasificación con la forma de cada gráfica + juego de reconocimiento (Gen) | U2 | `calculo-1/catalogo-funciones` |
| U10 | **Modelo matemático**: escoger el tipo de función que describe datos | Unir los puntos «porque sí» | **ER**: tabla de población o de gasto → ¿lineal o no? (diferencias constantes) | U9, T2 R6 | `calculo-1/modelo-matematico` |

### Errores típicos

| Código | Error | Idea |
|---|---|---|
| E-U1 | f(a + h) = f(a) + h | U4 |
| E-U2 | Dominio de 1/(x−3) = todos los reales | U3 |
| E-U3 | Rango leído sobre el eje x | U3 |
| E-U4 | Evaluar el impuesto en el tramo equivocado | U6 |
| E-U5 | x³ + 1 es impar | U7 |
| E-U6 | x³ y 3ˣ son el mismo tipo | U9 |

## 3. Bases
T1 (intervalos, desigualdades), T2 (rectas) · `fundamentos/leer-grafica`, `fundamentos/potencias`.

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| U1/U5 | ¿Es función? | Clasificar tablas y gráficas | facil | 10 |
| U2 | De la tabla a la gráfica | Arrastrar puntos | facil | 10 |
| U3 | Dominio de la máquina | Escribir el intervalo | medio | 25 |
| U4 | Encuentra el error (E-U1) | Tocar y corregir | medio | 25 |
| U6 | ¿Cuánto impuesto pagas? | Escribir el número | medio | 25 |
| U7–U8 | Lee la gráfica | A-B-C-D (la única) | medio | 25 |
| U9 | ¿Qué función es? | Unir fórmula con gráfica | facil | 10 |

## 5. Orden
U1 → H «¿Es función?» → U2 → H → U3 → H → U4 → H «Encuentra el error» → U5 → U6 → H «Impuesto» → U7 → U8 → H «Lee la gráfica» → U9 → U10 → H «¿Qué función es?» → mezclado.

## 6. Las cuatro preguntas
**Noether.** Idea: regla entrada → salida única. Confunde: f(a+h), dominio, tramos. Formatos: SIM en las relaciones
(representaciones, simetría, crecimiento), PyR en f(a+h) (intuición falsa y base de la derivada), ER en dominio y
por secciones, FI en catálogo. Representaciones múltiples conectadas: Ainsworth (2006), Mayer (señalización por color).
**Jane.** _(pendiente)_ · **Gen.** _(pendiente)_

## 7. Estado de los Aprender de Noether (2026-12-09)

Construidos los 10 (U1–U10) en `piezas/`, con `piezas.json` (ids `c1-fun-a01…a10`). El impuesto de U6 es
inventado y se dice. La regla por tramos se muestra como lista de tres tarjetas (condición + regla): una
llave `cases` no cabe a 320 px. Recorridos a 320 y 375 px: 10/10 terminan, 0 errores, 0 desborde.
Video: `/mnt/project-files/calculo-1/lote2-aprender-{320,375}px.mp4`. Mateo aprobó el lote 1 y pide una
sola aprobación al final de los 84.
