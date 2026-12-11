# Geometría: áreas y volúmenes (Precálculo, T11) · los Hacer de Gen — casillas

> Etapa `geometria.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/geometria/plan.md` (Noether, en main). **Se marca cada casilla al
> subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** la misma delegación de T7 a T10 prepara la cumbre:
   la alfombra de la mesa redonda, el salón en paralelogramo, las cajas de las memorias, los
   frascos de café y los globos terráqueos de regalo. El estudiante sigue siendo el
   **coordinador de logística de la delegación**. **Teo** (zorro) trae los encargos; el
   **conejo** es el pasante que se equivoca (la libreta); el **gato** comprueba. Cifras
   inventadas, y se dice.
2. **El «termo» del plan es un frasco cilíndrico de café.** El catálogo de ilustrados ya
   revisados tiene un frasco cilíndrico con etiqueta y no tiene termo; un frasco es un
   cilindro igual de fiel y su etiqueta es justo la que se desenrolla (área lateral). Los
   globos terráqueos sí existen (catálogo de Macro 2026).
3. **Lo común no se copia:** personajes, escena, ronda, Elige y libreta vienen de T10 → T9 →
   T6–T8. Lo nuevo, sin cuento, vive en `piezas/comun/medidas.jsx`: `leerMedida` (acepta π o
   decimal), `<PreguntaMedida>` (número + unidad tocada; detecta unidad equivocada, π = 3 y
   diámetro por radio) y las figuras exactas (`FiguraRect`, `FiguraPara` con el triángulo que
   se desliza, `FiguraCirc`, `Caja3D` de cubitos que se apilan, `Cilindro` con la etiqueta
   que se desenrolla). Cálculo 1 puede importarlas.
4. **Respuestas con π:** se acepta la forma exacta (25π) o el decimal con π ≈ 3,14 o más
   cifras (tolerancia de redondeo de 0,6 %). π = 3 se rechaza con su propia retro.
5. **Unidades:** toda medida se escribe con su unidad tocada (m, m², m³, cm³, L). El número
   bien con la unidad mal cuenta como error, con retro propia: el plan dice que la unidad
   distingue la magnitud (G9).
6. **Colores del plan §6:** longitudes cian, áreas violeta, altura rosa (siempre punteada),
   constantes y resultados ámbar. Nunca solo color: cada medida lleva su letra y su número.
7. **Rama:** sale de la de T10 (#922, que lleva #918, #916 y #911 dentro). Fusionar en ese
   orden.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-ge-h01-area-o-perimetro | G1 | ¿Área o perímetro? | Seis encargos a dos bandejas; la figura se llena de cuadritos o se recorre el borde; cierra con predice y revela (mismo borde, distinta área) | fácil |
| [x] | pc-ge-h02-calcula-area | G2–G3 | Calcula el área | Escribir la medida con su unidad; el paralelogramo se recorta y se vuelve rectángulo | medio |
| [x] | pc-ge-h03-libreta-areas | G2–G3 | La libreta de las áreas | Tocar la línea mala (E-G1, E-G2, E-G3) y corregir | medio |
| [x] | pc-ge-h04-cuantas-cajas | G4–G5 | ¿Cuántas cajas caben? | Microdesafíos: capa, capas, volumen; el frasco y su etiqueta | medio |
| [x] | pc-ge-h05-que-formula | G5–G6 | ¿Qué fórmula es? | A-B-C-D con el objeto animado (la única) | fácil |
| [x] | pc-ge-h06-si-se-duplica | G7 | Si se duplica el radio | Predecir el factor y verlo crecer en cubitos | medio |
| [x] | pc-ge-h07-cuantos-litros | G8 | ¿Cuántos litros caben? | Escribir con conversión, paso a paso | difícil |
| [x] | pc-ge-h08-saber-pro | G9 | Problema tipo Saber Pro | Elegir la magnitud y escribir la medida | difícil |
| [ ] | pc-ge-h09-repaso-mezclado | T7, T9–T11 | Repaso mezclado | Escribir, tipos mezclados | medio |
