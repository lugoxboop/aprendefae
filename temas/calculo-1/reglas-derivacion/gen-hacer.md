# Cálculo 1 · T9 Reglas de derivación · los Hacer de Gen — casillas

> Etapa `reglas-derivacion.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/reglas-derivacion/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia: el tablero de velocímetros de la campaña.** El estudiante sigue siendo
   **analista de datos de la campaña** (T3 a T8). En T8 cada derivada salió con la definición;
   ahora el tablero tiene muchas fórmulas y se derivan con las reglas (plan §1: «las reglas son
   atajos de la definición»). Teo (zorro) trae los encargos; el conejo es el pasante que usa
   reglas que se parecen pero no existen (E-G1 a E-G6); el gato comprueba con la tangente y con
   números. Fórmulas de ejemplo, distintas de las de los Aprender G1–G9.
2. **Rama apilada sobre la de T8 (PR #957)**: T9 usa lo común de T8 (velocímetro, tangente) y el
   arreglo de «²» en `PreguntaFuncion`. Lo nuevo, sin cuento, va en `piezas/comun-hacer.jsx`:
   `texMate`, `teclas`, `derivadaNum`, `<PreguntaImplicita>` (revisa y′ sobre puntos de la
   curva, para aceptar formas equivalentes en la curva). A `PreguntaFuncion` (T5) se le agregó
   `aTex`, sin cambiar lo que ya hacía.
3. **Un Hacer por fila del plan §4 (8). A-B-C-D: solo h07** (1 de 8), que va al caso del día y a
   la sala. G5 (sen, cos) y G8 (ln) no tienen Hacer propio en el plan: entran en el mezclado (h08).
4. **Imágenes:** este turno no tiene el generador de Gemini; se usan ilustrados del catálogo ya
   revisados (`public/gestion-proyectos/ilustrados/`). A mano solo lo exacto: curvas, tangentes,
   el rectángulo del producto y la aguja del velocímetro (indicador en vivo), sobre la pizarra.
5. **Teclado y KaTeX:** se usa el teclado de pantalla por pieza y `src/mate/Formula.jsx`; el
   teclado común de Erwin (issue #849) no hace falta para cerrar estas piezas.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-reg-h01-deriva-rapido | G1–G2 | Deriva rápido | Escribir f′(x) con reloj sin castigo; se enciende el tablero, la tangente y el velocímetro | fácil |
| [x] | c1-reg-h02-error-producto | G3 (E-G1) | Encuentra el error del producto | Tocar el renglón malo y elegir el arreglo; el gato refuta con números | medio |
| [x] | c1-reg-h03-producto-cociente | G3–G4 (E-G2) | Producto y cociente | Escribir; el rectángulo que crece / el cociente se arma por partes | medio |
| [x] | c1-reg-h04-afuera-adentro | G6 | Afuera y adentro | Escribir con un paso dado (que se retira); dos velocímetros se multiplican | medio |
| [x] | c1-reg-h05-error-cadena | G6 (E-G3) | Encuentra el error de la cadena | Tocar el renglón malo y escribir el arreglo; la recta del pasante corta, la buena toca | medio |
| [x] | c1-reg-h06-y-escondida | G7 (E-G5) | La y escondida | Escribir y′ en x e y; la tangente se apoya en la curva | difícil |
| [x] | c1-reg-h07-que-regla | G9 | ¿Qué regla uso? | A-B-C-D (la única); la caja de herramientas muestra el primer paso | medio |
| [x] | c1-reg-h08-mezclado | G1–G9 | Mezclado de reglas | 6 derivadas mezcladas; el mapa de decisión se ilumina con la regla usada | difícil |

## Pasada de alineación con los Aprender (reglas-derivacion.alinear)

Los Aprender G1–G9 de Noether ya estaban en main, así que la pasada se hizo en el mismo turno.

- [x] Vocabulario igual al de G1–G9: «regla del producto» y sus dos **franjas** (G3), «abajo por
  la derivada de arriba, menos arriba por la derivada de abajo, sobre abajo al cuadrado» (G4),
  **afuera / adentro** (G6), la **y escondida** que pide su y′ (G7), «derivación logarítmica» y
  el diagrama «¿qué regla uso?» (G9).
- [x] Fidelidad del plan: el rectángulo del producto se dibuja solo con f, g > 0 (en h02-b3,
  g(1) = 0, se dice y no se dibuja); ningún Hacer usa una regla antes de su Aprender en el orden
  del camino (sen/cos y ln solo en h07 y h08, que van después de G5 y G8).
- [x] Fórmulas distintas de las de los Aprender (recuperación, no copia); cada cabecera dice con
  cuáles no choca.
- [x] Mapa de decisión de h08: el exponente variable se pregunta PRIMERO (si no, xˣ parecería
  «algo dentro de algo»); es el mismo mapa de G9 con ese orden, y se anota aquí.

## Prueba en frío (preguntas de h07 para caso del día y sala)

Las 4 preguntas de `piezas.json` siguen la plantilla de preguntas claras (rol → situación con
todos los datos → una sola pregunta). Pendiente la prueba con un agente nuevo: este turno no usa
subagentes (regla del proyecto); la hace Erwin al integrar, o el próximo turno de Gen.

## Evidencia

Videos a 320 y 375 px de las 8 piezas y el arnés de prueba en la carpeta del proyecto
`calculo-1/reglas-derivacion-gen/` (no en el repo). Recorridos: 8/8 terminan, 0 errores de
consola, 0 desborde horizontal a 320 y 375.
