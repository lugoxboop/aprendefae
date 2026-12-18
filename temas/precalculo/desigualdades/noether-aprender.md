# T8 Intervalos y desigualdades · Aprender de Noether (casillas)

> Una casilla por Aprender del [plan](plan.md). Se marca al subir cada pieza (commit + push) y en la
> cola con `node scripts/cola/marcar.mjs pieza noether 0001-precalculo-fae desigualdades.aprender <id>`.
> Base técnica: `src/precalculo/comun/` (piloto #853), lo exportado de T1–T7 y lo común del tema que
> armó Gen (`temas/precalculo/desigualdades/piezas/comun/intervalos.jsx`: `RectaConjunto`,
> `RectaArmable`, `leer`/`mismoConjunto`, `RectaEspejo`, `TablaSignos`): mismos componentes, misma
> recta, mismo revisor de conjuntos. Código en `src/precalculo/desigualdades/` (exports `D1`…), ids
> `pc-de-aNN-…` (los Hacer de Gen son `pc-de-hNN-…`), preguntas `de<N>-q*`, rol `DELEGACION`.
> Historia común con Gen: la delegación que prepara la cumbre (Teo); números distintos de los Hacer.

- [x] D1 Intervalos — `src/precalculo/desigualdades/D1Intervalos.jsx` (+ `desigualdades.css`) · paquete `piezas/a01-intervalos.jsx` (nodo `precalculo/intervalos`, bases enteros y conjuntos numéricos) · exportados `texDes`/`texInt` (desigualdad e intervalo de un tramo, conjunto cian y extremos ámbar) · `EntradaIntervalo` local (campo + 8 teclas al estilo de EntradaMate, revisor de conjuntos de Gen/Cálculo 1) · P1 predice y revela (de1-q1): «más de 4 °C y a lo sumo 10 °C» → ¿cuántas temperaturas? Los puntos de prueba caen uno a uno (4,1 · 7,5 · 9,99 · 10 ✓; 4 ✗ hueco) y se vuelven la franja: infinitas; aparecen las tres formas · P2 simulador: `RectaArmable` de Gen (arrastrar extremos; ● ○ ∞), desigualdad e intervalo cambian juntos; sigue al mover, cambiar lleno/hueco y mandar un lado a ∞; transferencia abierta (de1-q2: pasaporte que vence en más de 6 meses → (6, ∞)) · P3 la nota de Teo (de1-q3: «al menos 3 noches» como [3, ∞]; el corchete del ∞ sale y entra el paréntesis, moviéndose) · P4 tú solo (de1-q4: −3 ≤ t < 2 → [−3, 2); detecta extremos al revés) + ficha (definición, 3 ejemplos, 3 contraejemplos: [3, ∞], (2, 5) = {2, 5}, (10, 4]) · números distintos de h01 · frío: q2, q4 PASA 1.ª; q3 PASA 1.ª (distractor «el orden» se descartaba solo → «Los dos: va (3, ∞)»); q1 NO PASA 1.ª (devolución de «Dos» daba a entender que el 4 cumple), 2.ª («temperaturas» se leía en grados enteros), 3.ª («el termómetro marca decimales» abría una lectura finita) → «la temperatura del agua puede tomar cualquier valor, con decimales» (largo justificado); PASA 4.ª · verificador NO PASA 1.ª (rótulos de la recta a 11,5 px a 320; en P1 el 4.º y 5.º punto y la franja quedaban bajo la barra) → texto del SVG a 17 (≈ 14 px), fila de puntos reservada y la pizarra baja a la vista al caer el último punto y al pintarse la franja; medido: la recta termina sobre la barra en 320×700 y 375×700; c–f PASA · videos precalculo/d1-intervalos-*.mp4 · recorrido `scripts/precalculo/recorrido-d1.cjs`
- [ ] D2 Unión e intersección
- [ ] D3 Qué es resolver una desigualdad
- [ ] D4 Propiedades (el espejo en 0)
- [ ] D5 Desigualdades lineales
- [ ] D6 Desigualdades dobles
- [ ] D7 Plantear desde un problema
- [ ] D8 Cuadráticas por factores (tabla de signos)
- [ ] D9 La raíz no reparte la desigualdad
- [ ] D10 La parábola lo dice
- [ ] D11 Sin puntos de corte
- [ ] D12 Aplicación cuadrática
- [ ] D13 Elegir el camino
