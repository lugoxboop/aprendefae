# Prospectiva · T10 Estrategias y plan vigía · los Hacer de Gen — casillas

> Etapa `estrategias.actividades` de la orden `0005-prospectiva-fae`.
> Plan: `temas/prospectiva/estrategias/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo, fidelidad) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Mismo hilo que T1–T9**: Altomira 2035 (inventada); el estudiante es su analista de prospectiva;
   la gerente encarga, el pasante trae borradores con errores, el gato comprueba y vigila.
   Escenario apuesta de juguete: «En 2035 Altomira vende café especial con marca propia, y los jóvenes
   relevan a los mayores» (los dos objetivos de la rama del árbol salen de ahí).
2. **Sale de main, no apilado sobre T9 (#997)**: lo del tema va en un común propio,
   `temas/prospectiva/comun/estrategias.jsx` (`APUESTA`, `NIVELES`, `ArbolP`, `CRITERIOS`, `ACCIONES`,
   `POLITICAS`, `puntaje10`, `Pesos`, `TablaNotas`, `Ranking`, `Tablero`, `CSS_ET`), que importa
   `hacer.jsx` tal como está en main.
3. **Árbol de pertinencia de arriba abajo** (regla de fidelidad del plan §1): franjas numeradas 1
   Finalidad → 2 Objetivos → 3 Medios → 4 Acciones, cada nudo dice de quién cuelga («↑ de …»). Cuatro
   niveles de los 5–7 de Godet: el plan (ER de Noether) usa apuesta → objetivos → medios → acciones.
4. **Nodos del mapa de bases**: `prospectiva/objetivos-metas`, `arbol-pertinencia`, `multicriterio`,
   `priorizar-acciones`, `plan-vigia` y `cierre-modelo` como `provisional`. `prospectiva/smic` y
   `escenario-apuesta-elegir` (T9) aún no están en main: el plan vigía se apoya en `imponderables` y
   el T10 en `escenario-apuesta` hasta que se integre T9. Promedio ponderado: no hay nodo propio en el
   mapa; se enlaza `precalculo/porcentaje` (los pesos son porcentajes) en vez de crear otro.
5. **Imágenes:** este turno no tiene generador de Gemini; los objetos van del catálogo ilustrado ya
   revisado (bandera, letrero de meta, escalera, caja de herramientas, cinta métrica, balanza,
   binoculares…). Las dos imágenes del plan §6 (asamblea de cierre y tablero de vigía) quedan
   pendientes. Árbol, tabla multicriterio, pesos, ranking y medidor llevan datos exactos y van con código.
6. **Multicriterio de juguete**: 4 acciones × 3 criterios (bajo costo, impacto en la apuesta, rapidez),
   notas 1–5; políticas «Apuesta primero» (20/60/20) y «Caja corta» (50/20/30). Con la primera gana la
   escuela de catación; con la segunda, las sillas jóvenes: cambia el orden (ET3).
7. **ET4 (IGO sobre acciones) sin Hacer propio** (el plan no le da): entra en el repaso h06 con el
   plano IGO de T5 reutilizado. ET6 (cierre) también entra en el repaso.
8. **Difícil = 50 FP** (Kit de Puntajes) en el repaso h06, no 40 como en el plan §4.
9. **A-B-C-D principal: solo h05** (1 de 6), como dice el plan.
10. **Orden en el camino** (`orden` en piezas.json): plan §5, con huecos para los Aprender
    (h01 = 2, h02 = 4, h03 = 5, h04 = 7, h05 = 10, h06 = 12).

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pro-et-h01-objetivo-meta-accion | ET1 (E-ET1) | ¿Objetivo, meta o acción? | Clasificar ocho frases de la junta en tres cajones ilustrados | facil |
| [x] | pro-et-h02-arma-la-rama | ET2 | Arma la rama | Soltar cada tarjeta en su nivel del árbol de pertinencia | medio |
| [x] | pro-et-h03-encuentra-error | ET2 (E-ET2) | Encuentra el error | Tocar el nudo (o el nexo) mal puesto en tres árboles del pasante | medio |
| [x] | pro-et-h04-calcula-el-puntaje | ET3 (E-ET3) | Calcula el puntaje | Respuesta numérica: promedio ponderado; el ranking se reordena al cambiar de política | medio |
| [x] | pro-et-h05-senal-util | ET5 (E-ET5, E-ET6) | ¿Señal útil? | A-B-C-D (la única) sobre el tablero del plan vigía que se enciende | medio |
| [x] | pro-et-h06-repaso | T1–T10 (ET4, ET6) | Repaso final T1–T10 | Microdesafíos con mecánicas mezcladas | dificil |

## Evidencia y pruebas

Videos y capturas a 320 y 375 px de las 6 piezas, y el arnés de prueba, en la carpeta del proyecto
`prospectiva/estrategias-gen/`. Recorridos: 6/6 terminan, 0 errores de consola, 0 desborde
horizontal. `indexar --revisar` en regla; `npm test`: 1437/1438, solo el rojo esperado de
`catalogo.test` (la migración del catálogo la genera Erwin al integrar).

Pendiente: las dos imágenes de Gemini del plan §6 (asamblea de cierre y tablero de vigía) y prueba en
frío de las 18 preguntas de caso del día y sala (este turno no usa subagentes).

## Pasada de alineación con los Aprender

- [ ] Cuando estén los Aprender de Noether del tema: alinear términos y textos (etapa `estrategias.alinear`).
