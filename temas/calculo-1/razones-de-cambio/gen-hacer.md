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
