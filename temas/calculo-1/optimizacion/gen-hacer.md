# Cálculo 1 · T11 Máximos, mínimos, gráficas y optimización · los Hacer de Gen — casillas

> Etapa `optimizacion.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/optimizacion/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1: el recaudo.** El estudiante es **analista de la Secretaría
   de Hacienda** de una ciudad. Teo trae los encargos; el conejo es el pasante que se equivoca; el
   gato comprueba en la pizarra. Modelos de ejemplo, y se dice: peaje I(p) = 12p − p²; impuesto
   R(t) = (t/100)(800 − 20t) = 8t − 0,2t²; fiscalización C(f) = 2f + 200/f. Son OTRAS fórmulas
   que las de los Aprender (100t(1 − t), g + 400/g, x³ − 3x): recuperación, no copia.
2. **Lo común no se copia:** todo viene de T8 (`derivada/piezas/comun-hacer.jsx`). Lo nuevo va en
   `piezas/comun-hacer.jsx`: `candidatos` + `<Candidatos>` (método del intervalo cerrado como
   columnas de altura), `<MiniGrafica>` (gráfica chica para emparejar) y `<Deslizador>`.
3. **Un Hacer por fila del plan §4 (7). A-B-C-D: solo h04** (l'Hospital), como dice el plan;
   va al caso del día y a la sala.
4. **Imágenes:** este turno no tiene el generador de Gemini; se usan ilustrados del catálogo ya
   revisados (`public/gestion-proyectos/ilustrados/`). A mano solo lo exacto: curvas, tangentes,
   cuerdas, columnas de candidatos y el nivel de la urna, sobre la pizarra o un ilustrado.
5. El «repaso Parcial 3» del orden del plan §5 no tiene fila en §4: no se inventa una pieza; el
   repaso final (h07) mezcla todo el curso.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-opt-h01-encuentra-maximo | O1–O2 (E-O1, E-O2) | Encuentra el máximo | Escribir x y el valor; el gato levanta los candidatos como columnas | medio |
| [x] | c1-opt-h02-encuentra-error | O1 (E-O1, E-O2) | Encuentra el error | Tocar el renglón malo y elegir el arreglo; el gato lo muestra en la curva | medio |
| [x] | c1-opt-h03-empareja | O3–O4 (E-O3) | Empareja f, f′ y f″ | Tocar la gráfica de f′ y luego la de f″; barrido sincronizado de las tres | dificil |
| [x] | c1-opt-h04-lhospital | O6 (E-O4) | ¿Se puede usar l'Hospital? | A-B-C-D (la única); la fracción se acerca en una tabla | medio |
| [x] | c1-opt-h05-tasa-recaudo | O8 (E-O5) | La tasa que más recauda | Escribir (problema completo con un paso dado); urna que se llena con R(t) | dificil |
| [x] | c1-opt-h06-averso | O9 | ¿Averso, neutral o amante? | Clasificar en tres cajones; la cuerda contra la curva | medio |
| [x] | c1-opt-h07-repaso-final | repaso | Repaso final | 8 microdesafíos mezclados de todo el curso | dificil |

## Pasada de alineación con los Aprender

Los Aprender O1–O9 de Noether ya estaban en main, así que la pasada se hizo en el mismo turno.

- [x] Vocabulario igual al de O1–O9: «número crítico», «borde», «candidatos», «máximo / mínimo
  local y absoluto», «cóncava hacia arriba / abajo», «punto de inflexión», «0/0, ∞/∞», «averso
  al riesgo», «neutral al riesgo», «amante del riesgo», «la cuerda contra la curva».
- [x] Las mismas pruebas que enseñan los Aprender: tabla de candidatos (O2), signo de f′ (O3),
  tangente encima/debajo y f″ (O4–O5), sustituir antes de l'Hospital (O6), plantear-derivar-
  verificar (O8), punto medio de la cuerda vs. curva en 50 con lotería 0/100 (O9).
- [x] Cifras distintas de las de los Aprender (recuperación, no copia); cada cabecera anota con
  qué números de O1–O9 no choca. Ningún Hacer usa un concepto fuera del plan (h07 repasa T1–T10,
  que el plan pone como bases o que son temas anteriores del curso).

## Prueba en frío (preguntas de h04 para caso del día y sala)

Las 4 preguntas de `piezas.json` siguen la plantilla de preguntas claras (rol → situación con
todos los datos → una sola pregunta, ≤ 240 caracteres). Pendiente la prueba con un agente nuevo:
este turno no usa subagentes (regla del proyecto); la hace Erwin al integrar, o el próximo turno.

## Evidencia

Videos a 320 y 375 px de las 7 piezas y el arnés de prueba en la carpeta del proyecto
`calculo-1/optimizacion-gen/` (no en el repo). Recorridos: 7/7 terminan, 0 errores de consola,
0 desborde horizontal a 320 y 375.
