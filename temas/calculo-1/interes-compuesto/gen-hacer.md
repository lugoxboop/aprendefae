# Cálculo 1 · T6 Interés compuesto · los Hacer de Gen — casillas

> Etapa `interes-compuesto.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/interes-compuesto/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** la deuda pública del país (cifras inventadas). El
   estudiante es **analista de la deuda pública del Ministerio de Hacienda** en las cinco piezas.
   Teo (zorro), el tesorero, trae las fichas; el conejo es el pasante que hace cuentas y se
   equivoca; el gato comprueba con la calculadora.
2. **Cinco Hacer, no cuatro.** El plan §4 propone cuatro y una de ellas es la A-B-C-D: con
   cuatro, la A-B-C-D sería 1 de 4 y la regla pide como máximo 1 de cada 5. Se agrega **h03, el
   techo de la capitalización** (idea I3, capitalización continua, que no tenía Hacer): un
   simulador, no una pregunta de opciones. Así la A-B-C-D (h05) queda en 1 de 5.
3. **Lo común no se copia:** oficina, ronda, pizarra, PreguntaAprox y libreta vienen de T5
   (`exponenciales-logaritmos/piezas/comun-hacer.jsx`, PR #947, por eso esta rama va apilada
   sobre la de T5). Lo nuevo, sin cuento, en `piezas/comun-hacer.jsx`: `monto()` y `efectiva()`
   (A = P(1 + r/n)ⁿᵗ, A = Peʳᵗ, tasa efectiva), la fórmula con los colores de los Aprender
   (A violeta, P ámbar, r rosa, t cian) y la ficha del préstamo (cada dato con letra y color, no
   solo color). Lo puede reutilizar cualquier materia con interés compuesto.
4. **Imágenes:** este turno no tiene acceso al generador de Gemini; se usan ilustrados del
   catálogo ya revisados y publicados (Macro: edificio de gobierno, fajo de billetes, pila de
   monedas, alcancía, ventanilla, frasco del banco; GP: calculadora, libreta, reloj de arena). A mano
   solo lo exacto: escaleras de capitalización, curvas, barras y fórmulas.
5. **Teclado (#849):** los montos y tiempos se escriben con el campo numérico y se corrigen con
   tolerancia de redondeo (una cifra decimal), como los Aprender de Noether.

## Casillas (una por Hacer)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-int-h01-cuanto-se-debe | I2 (E-I1, E-I2) | ¿Cuánto se debe en 10 años? | Escribir el monto; el fajo sube por la escalera de capitalizaciones | medio |
| [x] | c1-int-h02-encuentra-error | I2 (E-I1, E-I2) | Encuentra el error | Tocar el renglón malo de la libreta y elegir el arreglo | medio |
| [x] | c1-int-h03-techo | I3 | El techo de la capitalización | Simulador: mover n y escribir el techo P·eʳᵗ | medio |
| [ ] | c1-int-h04-cuando-duplica | I4 (E-I3) | ¿Cuándo se duplica? | Escribir t; las barras año a año cruzan la meta | difícil |
| [ ] | c1-int-h05-que-prestamo | I5 (E-I4) | ¿Qué préstamo conviene? | A-B-C-D (la única) y la carrera de un año de los préstamos | medio |
