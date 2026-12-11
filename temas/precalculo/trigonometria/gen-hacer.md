# Trigonometría y algunas identidades (Precálculo, T12) · los Hacer de Gen — casillas

> Etapa `trigonometria.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/trigonometria/plan.md` (Noether, en main). **Se marca cada casilla al
> subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** la misma delegación de T7 a T11, ya en la cumbre: el
   foco giratorio del escenario (radianes), la escalera y la rampa de acceso (Pitágoras y la
   inclinación), el asta de las banderas medida con su sombra y la noria del parque de la sede
   (circunferencia unitaria). El estudiante sigue siendo el **coordinador de logística de la
   delegación**. **Teo** (zorro) trae los encargos; el **conejo** es el pasante que se equivoca
   (las libretas); el **gato** comprueba. Cifras inventadas, y se dice.
2. **Mascota en los triángulos:** el plan §6 pide triángulos y circunferencia sin mascota; la
   regla maestra pide mascotas en la acción. Se cumplen las dos: el triángulo y la
   circunferencia van en la lámina clara SIN mascota encima, y Teo trae el encargo en la
   escena de arriba.
3. **Imágenes:** no se generaron nuevas. El catálogo ya revisado (Gemini, lotes GP y Macro
   2026) tiene lo que pide el hilo: foco de teatro, escalera, rampa metálica, mástil de
   banderas, noria, calculadora, mirador, faro, cinta métrica. Lo exacto (triángulos con los
   lados que salen del ángulo, circunferencia unitaria, arcos) va a mano en la lámina, encima
   de la escena ilustrada (paso 6).
4. **Lo común no se copia:** personajes, escena, ronda, Elige, Lámina y campos vienen de T11 →
   T10 → T9 → T6–T8. Lo nuevo, sin cuento, vive en `piezas/comun/triangulos.jsx`: `leerValor`
   (π, √, fracciones, coma decimal), `<PreguntaValor>` (con tolerancia y unidad tocada),
   `<Triangulo>` exacto con lados por papel y tocables, `<Circunferencia>` unitaria con el punto
   que se arrastra (y deslizador para teclado) y `<LibretaTrig>`. Cálculo 1 puede importarlos.
5. **Colores del plan §6:** opuesto y sen violeta, adyacente y cos cian, hipotenusa y radio
   ámbar, θ rosa. Nunca solo color: cada lado lleva su rótulo y las marcas llevan ✓/✗.
6. **Respuestas con π o √:** se acepta la forma exacta (π/2, √3/2) o el decimal con dos
   cifras (tolerancia de redondeo de 0,6 %). Grados y radianes se tocan como unidad.
7. **Sin teclado de expresiones (issue #849):** donde el plan pide escribir un paso de una
   identidad (R9), se arma con fichas tocables (sen θ, cos θ, 1…) en vez de escribir
   símbolos; el revisor de expresiones trigonométricas no existe aún.
8. **Rama:** sale de la de T11 (#929, que lleva #922, #918, #916 y #911 dentro). Fusionar en
   ese orden.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-tr-h01-grados-radianes | R1 | Grados ↔ radianes | Escribir el giro y tocar la unidad; el arco se barre sobre las marcas de cada radián | fácil |
| [x] | pc-tr-h02-hipotenusa | R2 | ¿Cuánto mide la hipotenusa? | Escribir el lado; aparecen los cuadrados sobre los lados | fácil |
| [x] | pc-tr-h03-lados | R3 | Opuesto, adyacente, hipotenusa | Tocar cada lado según dónde está θ | fácil |
| [ ] | pc-tr-h04-que-razon | R3–R4 | ¿Qué razón es? | A-B-C-D con el triángulo animado (la única) | fácil |
| [ ] | pc-tr-h05-resuelve | R5 | Resuelve el triángulo | Elegir la razón y escribir el lado o el ángulo | medio |
| [ ] | pc-tr-h06-libreta-razones | R3–R5 | La libreta de las razones | Tocar la línea mala (E-R3, E-R4, E-R5) y corregir | medio |
| [ ] | pc-tr-h07-rampa | R6 | ¿Cumple la rampa? | Marcar el ángulo, elegir la razón, calcular y decidir | difícil |
| [ ] | pc-tr-h08-noria | R7 | La noria y los signos | Arrastrar el punto y marcar signos y cuadrantes | medio |
| [ ] | pc-tr-h09-libreta-identidades | R8–R9 | La libreta de las identidades | Tocar la línea mala (E-R6, E-R7) y corregir | difícil |
| [ ] | pc-tr-h10-completa-identidad | R9 | Completa la identidad | Armar el paso que falta con fichas | difícil |
| [ ] | pc-tr-h11-saber-pro | R10 | Problema tipo Saber Pro | Elegir el camino y escribir | difícil |
| [ ] | pc-tr-h12-repaso | T7, T9–T12 | Repaso de la materia | Escribir, tipos mezclados | medio |
