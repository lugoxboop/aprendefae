# Cálculo 1 · T10 Razones de cambio y marginalidad · los Hacer de Gen — casillas

> Etapa `razones-de-cambio.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/razones-de-cambio/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1: el costo de una política pública.** El estudiante es
   **analista de presupuesto del subsidio de transporte** (estudiantil). Teo trae los encargos del
   tablero del programa; el conejo es el pasante que redacta el informe y se equivoca; el gato
   comprueba con la tangente y la calculadora. Costo de los Hacer: K(q) = 72 + 6q + 0,5q²
   (millones, q en miles de beneficiarios; cifras de ejemplo). Es OTRO costo que el de los
   Aprender (C(q) = 100 + 12q + 0,5q², talleres) para que los Hacer sean recuperación y no copia;
   se llama K para no chocar con la C de Noether. Su promedio tiene el mínimo en q = 12 (k = K′ = 18).
2. **q en miles de beneficiarios.** Con q en unidades, K tendría coeficientes ilegibles. Por eso
   h02 se llama «Mil beneficiarios más» (el plan decía «Un beneficiario más»): la «unidad más»
   es un bloque de mil. El id sigue siendo `c1-raz-h02-uno-mas`.
3. **Lo común no se copia:** todo viene de T8 (`derivada/piezas/comun-hacer.jsx`). Lo nuevo va en
   `piezas/comun-hacer.jsx`: K, dK, kProm y `<FraseTasa>` (la frase de la derivada en cinco
   casillas, sin cuento dentro: sirve a cualquier materia que interprete una derivada).
4. **Un Hacer por fila del plan §4 (5). A-B-C-D: solo h05** (1 de 5), que va al caso del día y a
   la sala. Z3 (ingreso y utilidad marginal) no tiene Hacer propio en el plan; h05 lo usa como
   distractor («ingreso marginal») y la retro lo nombra.
5. **Imágenes:** este turno no tiene el generador de Gemini; se usan ilustrados del catálogo ya
   revisados (`public/gestion-proyectos/ilustrados/`). A mano solo lo exacto: curvas, tangentes,
   barras de costo, aguja del velocímetro y la tarjeta de unidades, sobre la pizarra.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-raz-h01-ritmo | Z1 (E-Z3) | ¿A qué ritmo crece? | Escribir el número y tocar su unidad; la tarjeta arma la unidad con los ejes | medio |
| [x] | c1-raz-h02-uno-mas | Z2 (E-Z2) | Mil beneficiarios más | Escribir K′(q); dos barras comparan el costo exacto del mil siguiente con K′(q) | medio |
| [x] | c1-raz-h03-encuentra-error | Z4 (E-Z1) | Encuentra el error | Tocar el renglón malo del informe y elegir el arreglo; el gato compara promedio y marginal | medio |
| [x] | c1-raz-h04-frase | Z5 (E-Z3) | Escribe la frase | Llenar las cinco casillas de la frase con fichas | medio |
| [x] | c1-raz-h05-cual-costo | repaso | ¿Marginal, promedio o total? | A-B-C-D (la única); la pizarra lo muestra como altura, recta desde el origen o tangente | fácil |

## Pasada de alineación con los Aprender

Los Aprender Z1–Z5 de Noether ya estaban en main, así que la pasada se hizo en el mismo turno.

- [x] Vocabulario igual al de Z1–Z5: «razón de cambio», «costo marginal», «costo promedio»,
  «costo total», «ingreso marginal», «aumenta / disminuye a razón de …», «salida por entrada».
  El promedio se escribe con minúscula (k(q) = K(q)/q), como c(q) = C(q)/q en Z4.
- [x] La frase de h04 usa las mismas cinco piezas y preguntas de Z5 (¿dónde?, ¿qué cambia?,
  ¿sube o baja?, ¿qué tan rápido?, ¿en qué unidades?) y el mismo caso del signo doble.
- [x] h02 muestra la misma diferencia de 0,5 entre el costo exacto y el marginal que Z2, y lo dice.
- [x] h03 cierra con la nota del curso de Z4 (sacar 3,0 con promedio 4,0).
- [x] Cifras distintas de las de los Aprender (recuperación, no copia); cada cabecera anota con
  qué números de Z1–Z5 no choca. Ningún Hacer usa un concepto fuera del plan (las derivadas de
  h01 usan reglas de T9, que el plan pone como base).

## Prueba en frío (preguntas de h05 para caso del día y sala)

Las 4 preguntas de `piezas.json` siguen la plantilla de preguntas claras (rol → situación con
todos los datos → una sola pregunta, ≤ 240 caracteres). Pendiente la prueba con un agente nuevo:
este turno no usa subagentes (regla del proyecto); la hace Erwin al integrar, o el próximo turno.

## Evidencia

Videos a 320 y 375 px de las 5 piezas y el arnés de prueba en la carpeta del proyecto
`calculo-1/razones-de-cambio-gen/` (no en el repo). Recorridos: 5/5 terminan, 0 errores de
consola, 0 desborde horizontal a 320 y 375.
