# Prospectiva · T8 Delphi · los Hacer de Gen — casillas

> Etapa `delphi.actividades` de la orden `0005-prospectiva-fae`.
> Plan: `temas/prospectiva/delphi/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo, fidelidad) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Mismo hilo que T1–T7**: la Cooperativa Altomira (inventada) prepara su propio mini-Delphi sobre
   el café al 2035 y, para aprender, estudia el Delphi real de Acero (2015). El estudiante es su
   analista de prospectiva. La gerente encarga, el pasante se equivoca, el gato comprueba.
2. **Mascotas como expertos**: el plan §6 dice «sin mascotas», pero la regla maestra pide mascotas en
   la acción. Los expertos del panel son mascotas con su oficio (clima, suelos, mercados, roya); en
   el caso de Acero el rótulo dice el grupo real (inteligencia, directivos, oficiales, academia), sin
   uniformes ni símbolos institucionales.
3. **Sale de main** (no apilado sobre T7, PR #988): lo del Delphi va en su propio común
   `temas/prospectiva/comun/delphi.jsx` (`Panel`, `RONDAS`, `Barras`, `Medidor`, `CSS_DE`), como
   `actores.jsx` de T7, para no chocar con `hacer.jsx`.
4. **Imágenes:** este turno no tiene generador de Gemini; se usan mascotas-marioneta e ilustrados del
   catálogo ya revisados. La escena del plan §6 (expertos aislados recibiendo un sobre) se arma con
   esas piezas. Barras, umbral y cifras llevan datos exactos de Acero y van con código.
5. **Difícil = 50 FP** (Kit de Puntajes) en h06, no 40 como en el plan §4.
6. **Nodos del mapa de bases**: DE1–DE6 en `src/bases/mapa.js` como `provisional`; DE4 enlaza
   `precalculo/porcentaje` (plan §3: matemática mínima).

## Casillas (una por Hacer)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pro-de-h01-delphi-o-no | DE1 (E-DE1, E-DE2) | ¿Delphi o no? | Clasificar cinco consultas; el panel revela cómo fue cada una | facil |
| [x] | pro-de-h02-ordena-rondas | DE2 (E-DE2) | Ordena las rondas | Ordenar los ocho pasos de Acero; el cuestionario viaja en el panel | medio |
| [ ] | pro-de-h03-pasa-el-umbral | DE4 | ¿Pasa el umbral? | Marcar en las barras los hechos que pasan el umbral (cifras de Acero) | medio |
| [ ] | pro-de-h04-encuentra-error | DE4 (E-DE4, E-DE2) | Encuentra el error | Tocar el renglón errado de tres informes del pasante | medio |
| [ ] | pro-de-h05-delphi-o-abaco | DE5 (E-DE5) | ¿Delphi o ábaco? | A-B-C-D (la única del tema) con el comparador animado | medio |
| [ ] | pro-de-h06-arregla-la-pregunta | DE6 (E-DE6) | Arregla la pregunta | Encontrar la pregunta mala del cuestionario y rehacerla con fichas | dificil |
| [ ] | pro-de-h07-repaso | T5–T8 | Repaso mezclado T5–T8 | 6 microdesafíos con mecánicas mezcladas | medio |

## Pasada de alineación con los Aprender

- [ ] Cuando estén los Aprender de Noether del tema: alinear términos y textos (etapa `delphi.alinear`).
