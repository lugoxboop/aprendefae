# Cálculo 1 · T4 Transformaciones · los Hacer de Gen — casillas

> Etapa `transformaciones.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/transformaciones/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1 y de T3:** la curva de aprobación de la campaña. La
   función vieja es √x, como en los Aprender X1–X7 de Noether. El estudiante sigue siendo
   **analista de datos de la campaña** (mismo papel que en los Hacer de T3). Teo (zorro) trae
   las noticias; el conejo es el pasante que dibuja; el gato comprueba con un número.
2. **Lo común no se copia:** personajes, plano, pizarra, campos y botones vienen de Precálculo
   T9 (en main); el evaluador con √ es el de Cálculo 1 (`comun/revisar.js`). Lo nuevo, sin
   cuento, va en `piezas/comun-hacer.jsx` (pasos de transformación como datos, revisor de
   fórmulas por función, máquinas en cadena).
3. **Un Hacer por fila del plan §4 (6). A-B-C-D: solo h06** (1 de 6), con la animación de
   los puntos que viajan; h06 va al caso del día y a la sala.
4. **«Encuentra el error» (h02) es sobre el boceto del pasante, no sobre una libreta de
   líneas:** E-X1 se ve en la gráfica, así que el error se juzga en el dibujo y se corrige
   arrastrando (más visual que una libreta y distinto de h01, que no juzga).
5. **Imágenes:** este turno no tiene acceso al generador de Gemini; se usan ilustrados del
   catálogo ya revisados (`public/gestion-proyectos/ilustrados/`): pantalla de proyección,
   marcador, sumadora, libreta, tablero. A mano solo lo exacto: plano y curvas.
6. **Teclado (#849):** la fórmula se escribe con teclas propias (√, x, paréntesis, ·, /) y
   se corrige por función: √(4x), 2√x y 2·√(x) valen igual.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-tra-h01-mueve-curva | X1, X2 | Mueve la curva | Arrastrar el arranque; la curva lo sigue en vivo | fácil |
| [x] | c1-tra-h02-boceto | X2 (E-X1) | El boceto del pasante | Juzgar el dibujo y corregirlo arrastrando | medio |
| [x] | c1-tra-h03-escribe-formula | X3–X5 | Escribe la fórmula | Escribir la fórmula de la gráfica (teclado) | medio |
| [x] | c1-tra-h04-orden | X6 | El orden de los pasos | Ordenar los pasos y ver la curva aplicarlos | medio |
| [x] | c1-tra-h05-cadena | X7 | Máquinas en cadena | Escribir f(g(2)) y (f ∘ g)(x) | medio |
| [x] | c1-tra-h06-que-paso | Repaso | ¿Qué le pasó a la curva? | A-B-C-D (la única) con los puntos viajando | difícil |

## Pasada de alineación con los Aprender (transformaciones.alinear)

- [ ] Vocabulario igual al de X1–X7.
