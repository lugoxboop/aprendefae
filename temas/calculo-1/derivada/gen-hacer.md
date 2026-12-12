# Cálculo 1 · T8 La derivada · los Hacer de Gen — casillas

> Etapa `derivada.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/derivada/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1: el velocímetro de la campaña.** El estudiante sigue siendo
   **analista de datos de la campaña** (T3 a T7). Llega una encuesta nueva, B(t) = 30 + 10t − t²
   (%, t en meses, cifras de ejemplo, con la cima en t = 5). Es OTRA encuesta que la de los
   Aprender (A(t) = 40 + 8t − t²), para que los Hacer sean recuperación y no copia. Teo (zorro)
   trae los encargos; el conejo es el pasante que se equivoca; el gato comprueba con la regla
   (la tangente) y con el velocímetro (la pendiente en vivo).
2. **Lo común no se copia:** personajes, escena, ronda, pizarra, campos y botones vienen de T5
   (`exponenciales-logaritmos/piezas/comun-hacer.jsx`). Lo nuevo, sin cuento, va en
   `piezas/comun-hacer.jsx`: `tangenteSeg`, `<Velocimetro>` y `<PreguntaTasa>` (número con
   unidad). T9 y T10 los pueden usar. A `PreguntaFuncion` y `PreguntaAprox` de T5 se les agregó,
   sin cambiar lo que ya hacían, `variable` (escribir con t), `retroOtro` y `placeholder`.
3. **Un Hacer por fila del plan §4 (5). A-B-C-D: solo h03** (1 de 5), que va al caso del día y a
   la sala.
4. **Imágenes:** este turno no tiene el generador de Gemini; se usan ilustrados del catálogo ya
   revisados (`public/gestion-proyectos/ilustrados/`). A mano solo lo exacto: curvas, secantes,
   tangentes, escalones y la aguja del velocímetro (indicador en vivo), sobre la pizarra.
5. **Unidad en la respuesta (h01):** la tasa se escribe y se elige su unidad con fichas
   («puntos por mes», «%», «meses», «meses por punto»): el plan pide «escribir el número con
   unidades» y el teclado de unidades de Erwin (issue #849) aún no existe.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-der-h01-tasa-promedio | V1 | Tasa promedio de la encuesta | Escribir el número y tocar su unidad; se dibuja el escalón y la secante | fácil |
| [x] | c1-der-h02-deriva-definicion | V3 (E-V2) | Deriva con la definición | Escribir f′(x); ejemplos que se retiran (2 pasos, 1, ninguno); la regla del gato muestra la tangente | difícil |
| [x] | c1-der-h03-que-dice | V4 (E-V1) | ¿Qué dice B′? | A-B-C-D (la única); el velocímetro marca la lectura | medio |
| [x] | c1-der-h04-empareja | V5 | Empareja f con f′ | Unir cada gráfica con la de sus pendientes; un punto recorre f y dibuja f′ | medio |
| [x] | c1-der-h05-derivable | V6 (E-V4) | ¿Derivable aquí? | Tocar los puntos sin derivada; la regla del gato no se asienta en picos ni saltos | medio |

## Pasada de alineación con los Aprender (derivada.alinear)

Los Aprender V1–V6 de Noether ya estaban en main, así que la pasada se hizo en el mismo turno.

- [x] Vocabulario igual al de V1–V6: «tasa de cambio promedio» (h01 decía «tasa promedio» en la
  consigna y h03 en una retro → cambiado), «secante», «tangente», «razón de cambio»,
  «derivable», «pico», «salto», «tangente vertical», «puntos por mes». El nombre corto «Tasa
  promedio de la encuesta» es el del plan §4 y se deja.
- [x] Fidelidad del plan: ningún Hacer dice que la tangente toca la curva en un solo punto; h05
  separa continua de derivable (E-V4) con el pico de g en x = −1, como V6 con |x|.
- [x] Cifras distintas de las de los Aprender (recuperación, no copia): B(t) = 30 + 10t − t² en
  vez de A(t) = 40 + 8t − t²; cada cabecera anota con qué números de V1–V6 no choca.
- [x] Ningún Hacer usa un concepto fuera del plan (no aparecen reglas de derivación, que son T9:
  en h02 la derivada sale solo con la definición).

## Prueba en frío (preguntas de h03 para caso del día y sala)

Las 4 preguntas de `piezas.json` siguen la plantilla de preguntas claras (rol → situación con
todos los datos → una sola pregunta). Pendiente la prueba con un agente nuevo: este turno no usa
subagentes (regla del proyecto); la hace Erwin al integrar, o el próximo turno de Gen.

## Evidencia

Videos a 320 y 375 px de las 5 piezas y el arnés de prueba en la carpeta del proyecto
`calculo-1/derivada-gen/` (no en el repo). Recorridos: 5/5 terminan, 0 errores de consola,
0 desborde horizontal a 320 y 375.
