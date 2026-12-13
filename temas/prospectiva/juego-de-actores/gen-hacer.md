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
7. **A-B-C-D principal: solo h06** (1 de 7). h02–h05 cierran con una respuesta al pasante, pero su
   mecánica principal es la matriz, la red, el plano o el error.
8. **Fuerza de los actores en h06** con la fórmula de Godet (r = M/(M+D) · M/ΣM, normalizada a 1) y
   las cifras de juguete de h04; el deslizador junta las fases 4 y 6 (plan §8.3). Con s = 0 las tres
   alianzas empatan en 2; con s = 1, 0,5 · 2 · 3,5.
9. **JA2 y JA6 sin Hacer propio** (el plan no les da): E-JA6 entra en el repaso h07; JA2 queda en el
   contexto de h02 («objetivos del reto de cómo vender el café»).
10. **Orden en el camino** (`orden` en piezas.json): plan §5, con huecos para los Aprender de Noether
    (h01 = 2, h02 = 5, h03 = 6, h04 = 8, h05 = 9, h06 = 11, h07 = 13).

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pro-ja-h01-actor-o-no | JA1 (E-JA1) | ¿Actor o no? | Clasificar diez tarjetas; los actores se sientan en la mesa | facil |
| [x] | pro-ja-h02-llena-la-matriz | JA3 (E-JA3) | Llena la matriz de posiciones | Poner +1/0/−1 desde cuatro declaraciones; el gráfico de convergencias se dibuja en vivo | medio |
| [x] | pro-ja-h03-quienes-se-alian | JA3 (E-JA3) | ¿Quiénes se alían? | Leer la matriz y unir el par que más converge y el que más diverge | medio |
| [x] | pro-ja-h04-dominante-o-dominado | JA4 | ¿Dominante o dominado? | Ubicar seis actores en el plano de poder | medio |
| [x] | pro-ja-h05-encuentra-error | JA4 (E-JA4) | Encuentra el error | Tocar la zona mal nombrada y el renglón errado | medio |
| [x] | pro-ja-h06-que-alianza-crece | JA5 (E-JA5) | ¿Qué alianza crece? | Predecir (A-B-C-D, la única) y mover el deslizador de poder | dificil |
| [x] | pro-ja-h07-repaso | T5–T7 | Repaso mezclado T5–T7 | Microdesafíos con mecánicas mezcladas | medio |

## Evidencia y pruebas

Videos y capturas a 320 y 375 px de las 7 piezas, y el arnés de prueba, en la carpeta del proyecto
`prospectiva/juego-de-actores-gen/`. Recorridos: 7/7 terminan, 0 errores de consola, 0 desborde
horizontal. `indexar --revisar` en regla; `npm test`: solo el rojo esperado de `catalogo.test`
(la migración del catálogo la genera Erwin al integrar).

Pendiente: retratos de los seis actores con Gemini (plan §6) y prueba en frío de las 21 preguntas
de caso del día y sala (este turno no usa subagentes).

## Pasada de alineación con los Aprender

- [ ] Cuando estén los Aprender de Noether del tema: alinear términos y textos (etapa `juego-de-actores.alinear`).
