# Prospectiva · T5 Factores de cambio · los Hacer de Gen — casillas

> Etapa `factores-de-cambio.actividades` de la orden `0005-prospectiva-fae`.
> Plan: `temas/prospectiva/factores-de-cambio/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo, fidelidad) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Mismo hilo que T1–T4**: Altomira (inventada) hace su taller de factores de cambio para 2035; el
   estudiante es su analista de prospectiva. La gerente encarga, el pasante se equivoca, el gato
   comprueba. h02 usa la panadería del pueblo como caso de práctica (el plan §4 pide otra empresa).
2. **Apilado sobre el PR de T4 (#981)**: lo reutilizable de T5 va al común
   `temas/prospectiva/comun/hacer.jsx` (`Arbol`, `CAMBIOS`, `DOFA`, `REGNIER` + `Mosaico` + `Leyenda`,
   `PlanoIGO` + `CUADRANTES`, `FAMILIAS`, `CSS_PH6`). T6 vuelve a usar el ábaco y el IGO; T10, el IGO.
3. **Difícil = 50 FP** (Kit de Puntajes) en h07, no 40 como en el plan §4.
4. **A-B-C-D principal: solo h08** (repaso, 1 de 8). h05 y h06 cierran con una microdecisión de
   opciones, pero su mecánica principal es leer el mosaico y ubicar en el plano.
5. **FC2 (puntos críticos) sin Hacer propio** (el plan no le da): entra como origen en h07 y en el repaso h08.
6. **IGO**: nombres de cuadrantes provisionales de Noether (plan §8.1); si la profesora los nombra
   distinto, se cambia el texto de `CUADRANTES` sin tocar la mecánica.
7. **Imágenes:** este turno no tiene generador de Gemini; se usan ilustrados del catálogo ya
   revisados (GP y Macro), entre ellos el árbol con raíces, tronco y ramas visibles. Pendiente:
   cafeto-árbol propio y escena de la asamblea (plan §6) cuando haya generador.
8. **Orden en el camino** (`orden` en piezas.json): plan §5, con huecos para los Aprender de Noether.

## Casillas (una por Hacer)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pro-fc-h01-factor-actor-opinion | FC1 (E-FC1) | ¿Factor, actor u opinión? | Clasificar ocho frases del taller en tres cajones | facil |
| [x] | pro-fc-h02-arma-el-arbol | FC3 (E-FC3) | Arma el árbol | Llevar ocho tarjetas de la panadería a raíces, tronco o ramas del árbol | medio |
| [x] | pro-fc-h03-encuentra-error | FC4 (E-FC4) | Encuentra el error | Tocar la tarjeta mal puesta en la matriz del cambio y moverla a su columna | medio |
| [ ] | pro-fc-h04-dentro-o-fuera | FC5 (E-FC5) | ¿Dentro o fuera? | Clasificar nueve hallazgos en la DOFA y cruzar una amenaza con su debilidad | facil |
| [ ] | pro-fc-h05-lee-el-mosaico | FC6 (E-FC6) | Lee el mosaico | Tocar en el ábaco la fila de más divergencia y de más acuerdo; leerlo sin votar | medio |
| [ ] | pro-fc-h06-reto-o-exito | FC7 (E-FC7) | ¿Reto o éxito? | Ubicar seis factores en el plano IGO; no descartar el reto | medio |
| [ ] | pro-fc-h07-depura-el-listado | FC8 (E-FC8) | Depura el listado | Unir repetidos, nombrar lo que varía y asignar familias | dificil |
| [ ] | pro-fc-h08-repaso | T3–T5 | Repaso mezclado T3–T5 | 6 microdesafíos mezclados | medio |

## Pasada de alineación con los Aprender

- [ ] Cuando estén los Aprender de Noether del tema: alinear términos y textos (etapa `factores-de-cambio.alinear`).
