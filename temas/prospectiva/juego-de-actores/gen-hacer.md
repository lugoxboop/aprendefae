# Prospectiva · T7 Juego de actores · los Hacer de Gen — casillas

> Etapa `juego-de-actores.actividades` de la orden `0005-prospectiva-fae`.
> Plan: `temas/prospectiva/juego-de-actores/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo, fidelidad) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Mismo hilo que T1–T6**: Altomira (inventada); el estudiante es su analista de prospectiva; la
   gerente encarga, el pasante se equivoca, el gato comprueba. Los seis actores del plan §1, con
   papeles reales del sector y nombres genéricos: caficultores asociados, gerencia, comprador
   internacional, tostadora nacional, gobierno local y asociación ambiental.
2. **Sale de main, no apilado sobre T6 (#987)**: lo de actores va en un común propio,
   `temas/prospectiva/comun/actores.jsx` (`ACTORES`, `Postura`, `MatrizPosiciones`, `Grafo`,
   `PlanoActores`, `ZONAS_ACTORES`, `CSS_JA`), que importa `hacer.jsx` tal como está en main. Así T7
   se integra sin esperar a T6. El plano de actores es propio: sus zonas no son las de variables
   (E-JA4), así que no reutilizar `PlanoMicmac` evita mezclar nombres.
3. **Nodos del mapa de bases**: `prospectiva/actores`, `matriz-posiciones`, `grados-poder` y
   `alianzas-conflictos` como `provisional`, con base en `prospectiva/listado-factores` (T5, en main)
   mientras T6 no esté integrado. Al integrar T6, Erwin puede cambiar la base a `prospectiva/retos`.
4. **Imágenes:** este turno no tiene generador de Gemini; los actores van con un objeto del catálogo
   ilustrado ya revisado (rama de cafeto, edificio de oficinas, portacontenedores, tostadora, edificio
   de gobierno, edificio ambiental). Los retratos de actores del plan §6 quedan pendientes. Matriz,
   gráfico de convergencias y plano llevan datos exactos y van con código.
5. **Postura sin depender del color**: +1 violeta en círculo, −1 rosa en cuadrado, 0 gris con borde
   punteado; siempre con el número escrito.
6. **Difícil = 50 FP** (Kit de Puntajes) en h06, no 40 como en el plan §4.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pro-ja-h01-actor-o-no | JA1 (E-JA1) | ¿Actor o no? | Clasificar diez tarjetas; los actores se sientan en la mesa | facil |
| [x] | pro-ja-h02-llena-la-matriz | JA3 (E-JA3) | Llena la matriz de posiciones | Poner +1/0/−1 desde cuatro declaraciones; el gráfico de convergencias se dibuja en vivo | medio |
| [x] | pro-ja-h03-quienes-se-alian | JA3 (E-JA3) | ¿Quiénes se alían? | Leer la matriz y unir el par que más converge y el que más diverge | medio |
| [x] | pro-ja-h04-dominante-o-dominado | JA4 | ¿Dominante o dominado? | Ubicar seis actores en el plano de poder | medio |
| [ ] | pro-ja-h05-encuentra-error | JA4 (E-JA4) | Encuentra el error | Tocar la zona mal nombrada y el renglón errado | medio |
| [ ] | pro-ja-h06-que-alianza-crece | JA5 (E-JA5) | ¿Qué alianza crece? | Predecir (A-B-C-D, la única) y mover el deslizador de poder | dificil |
| [ ] | pro-ja-h07-repaso | T5–T7 | Repaso mezclado T5–T7 | Microdesafíos con mecánicas mezcladas | medio |

## Pasada de alineación con los Aprender

- [ ] Cuando estén los Aprender de Noether del tema: alinear términos y textos (etapa `juego-de-actores.alinear`).
