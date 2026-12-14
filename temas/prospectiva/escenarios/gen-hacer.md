# Prospectiva · T9 Escenarios · los Hacer de Gen — casillas

> Etapa `escenarios.actividades` de la orden `0005-prospectiva-fae`.
> Plan: `temas/prospectiva/escenarios/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo, fidelidad) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Mismo hilo que T1–T8**: Altomira 2035 (inventada); el estudiante es su analista de prospectiva;
   la gerente encarga, el pasante trae borradores con errores, el gato comprueba.
2. **Sale de main, no apilado sobre T8 (#995)**: lo de escenarios va en un común propio,
   `temas/prospectiva/comun/escenarios.jsx` (`CONDICIONES`, `Camino`, `Conos`, `MORFO`,
   `TablaMorfo`, `cuenta`, `EJES`, `PlanoEjes`, `CSS_ES`), que importa `hacer.jsx` tal como está en main.
3. **Nodos del mapa de bases**: `prospectiva/escenario`, `tipos-escenarios`, `analisis-morfologico`,
   `ejes-schwartz`, `smic` y `escenario-apuesta-elegir` como `provisional`. `prospectiva/delphi` (T8)
   aún no está en main: el SMIC se apoya en `analisis-morfologico` hasta que se integre T8.
4. **Imágenes:** este turno no tiene generador de Gemini; los objetos van del catálogo ilustrado ya
   revisado. Las cuatro ilustraciones de Altomira 2035 por cuadrante (plan §6) quedan pendientes. Tabla
   morfológica, cono, contador y plano llevan datos exactos y van con código.
5. **Tabla morfológica de Altomira** (plan EC3: 4 componentes × 3 configuraciones): precio, crecimiento,
   relevo y clima. Exclusión del plan: «precio bajo» + «expansión agresiva».
6. **Difícil = 50 FP** (Kit de Puntajes) en h05, no 40 como en el plan §4.
7. **A-B-C-D principal: solo h06** (1 de 7), como dice el plan.
8. **EC5 (SMIC) sin Hacer propio** (el plan no le da): entra como pregunta en h06 (E-EC5 y la
   probabilidad condicional en palabras) y en el repaso h07.
9. **Orden en el camino** (`orden` en piezas.json): plan §5, con huecos para los Aprender de Noether
   (h01 = 2, h02 = 4, h03 = 6, h04 = 7, h05 = 9, h06 = 12, h07 = 13).

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pro-es-h01-cumple-las-cinco | EC1 (E-EC1) | ¿Cumple las cinco? | Sellar qué condición falla en cuatro borradores con su camino dibujado | medio |
| [x] | pro-es-h02-que-tipo-es | EC2 (E-EC2) | ¿Qué tipo es? | Clasificar seis escenarios; cada uno cae en su lugar del cono de futuros | facil |
| [x] | pro-es-h03-cuantos-futuros | EC3 | ¿Cuántos futuros? | Respuesta numérica sobre la tabla morfológica: producto, casilla nueva, exclusión | medio |
| [x] | pro-es-h04-encuentra-error | EC3 (E-EC3) | Encuentra el error | Tocar el renglón errado en tres memos del pasante | medio |
| [x] | pro-es-h05-elige-tus-ejes | EC4 (E-EC4) | Elige tus ejes | Escoger dos incertidumbres; el plano de Schwartz se arma o se rompe | dificil |
| [x] | pro-es-h06-cual-apuestas | EC6 (E-EC6, E-EC5) | ¿Cuál apuestas? | A-B-C-D (la única) sobre los cuatro espacios con su probabilidad | medio |
| [x] | pro-es-h07-repaso | T6–T9 | Repaso mezclado T6–T9 | Microdesafíos con mecánicas mezcladas | medio |

## Evidencia y pruebas

Videos y capturas a 320 y 375 px de las 7 piezas, y el arnés de prueba, en la carpeta del proyecto
`prospectiva/escenarios-gen/`. Recorridos: 7/7 terminan, 0 errores de consola, 0 desborde
horizontal. `indexar --revisar` en regla; `npm test`: 1437/1438, solo el rojo esperado de
`catalogo.test` (la migración del catálogo la genera Erwin al integrar).

Pendiente: las cuatro ilustraciones de Altomira 2035 por cuadrante con Gemini (plan §6) y prueba en
frío de las 21 preguntas de caso del día y sala (este turno no usa subagentes).

## Pasada de alineación con los Aprender

- [ ] Cuando estén los Aprender de Noether del tema: alinear términos y textos (etapa `escenarios.alinear`).
