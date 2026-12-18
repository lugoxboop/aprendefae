# Razones, proporciones y porcentajes (Precálculo, T7) · los Hacer de Gen — casillas

> Etapa `proporciones.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/proporciones/plan.md` (Noether, en main). **Se marca cada casilla
> al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en `ITEMS` de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** la delegación que viaja a la cumbre. El estudiante es
   el **coordinador de logística de la delegación**. **Teo** (zorro) trae los problemas; el
   **conejo** es el pasante que se equivoca (los «encuentra el error»); el **gato** comprueba
   con números. Cifras inventadas, y se dice; el IVA de 19 % es real.
2. **Lo común no se copia** (regla del 10-dic, PR #909): los personajes, el campo de número,
   la ronda y la hoja se **importan** del común de T6 (`../ecuaciones/piezas/comun/`, PR #908).
   Por eso esta rama sale de la de #908 y su PR apunta a ella; cuando #908 entre a main, el PR
   pasa solo a main. Pedido a Erwin: subir ese común a la casa de matemáticas (#880).
   Lo nuevo de este tema, separado del cuento, vive en `piezas/comun/delegacion.jsx`:
   barra de cintas, tabla de razones, rectángulo de área fija y botones de decisión.
3. **Colores del plan §6:** primera magnitud cian, segunda violeta **con rayas** (nunca solo
   color: además letra o rótulo), constante ámbar, la operación de las dos columnas rosa
   con borde punteado.
4. **Paso 6:** objetos de escena de los ilustrados de Gemini ya revisados
   (`public/gestion-proyectos/ilustrados/`, `public/macro2026/ilustrados/`). A mano solo lo
   exacto: las cintas, la tabla, el rectángulo de área fija y las gráficas.
5. **Un Hacer por fila del plan §4 (12).** Los dos «Encuentra el error» se llaman «La libreta
   de las proporciones» (h05) y «La libreta de los porcentajes» (h08). E-P7 (dos descuentos
   de 10 %) entra en h08 junto a E-P6 y E-P9; E-P8 (puntos contra por ciento) vive en h09.
6. **A-B-C-D: solo h09** (1 de 12), con barras animadas.
7. **Cifras sin separador de miles** (el campo lee la coma como decimal): el dinero va en
   «miles de pesos» o en dólares.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-pr-h01-arma-delegacion | P1 | Arma la delegación | Construir la barra de cintas (+/−) y escribir la fracción o el número | fácil |
| [x] | pc-pr-h02-tabla-razones | P2 | Completa la tabla de razones | Predecir el hueco; la tabla muestra la operación en las dos columnas | fácil |
| [x] | pc-pr-h03-directa-inversa | P3–P4 | ¿Directa, inversa o ninguna? | Clasificar tarjetas con tabla en tres cajas; el gato calcula y/x y x·y | medio |
| [x] | pc-pr-h04-cuantos-dias | P5–P6 | ¿Cuántos días alcanza? | ¿Sube o baja? y escribir; directa con tabla, inversa con área fija | medio |
| [x] | pc-pr-h05-libreta-proporciones | P2–P6 | La libreta de las proporciones | Tocar la línea mala (E-P2, E-P4, E-P5) y corregir | medio |
| [x] | pc-pr-h06-comision-crece | P7 | La comisión que crece | Flecha por magnitud contra la incógnita y escribir | difícil |
| [x] | pc-pr-h07-tres-preguntas | P8 | Las tres preguntas del porcentaje | Barra de 100 con la incógnita y escribir | fácil |
| [x] | pc-pr-h08-libreta-porcentajes | P9–P11 | La libreta de los porcentajes | Tocar la línea mala (E-P6, E-P7, E-P9) y corregir | medio |
| [x] | pc-pr-h09-puntos-o-porciento | P10 | ¿Puntos o por ciento? | A-B-C-D con barras animadas (la única) | medio |
| [x] | pc-pr-h10-cambia-unidad | P12–P13 | Cambia la unidad | Elegir el factor que cancela y escribir | medio |
| [x] | pc-pr-h11-saber-pro | P14 | Problema tipo Saber Pro | Elegir la herramienta y escribir | difícil |
| [x] | pc-pr-h12-repaso-mezclado | T6–T7 | Repaso mezclado | Escribir, tipos mezclados | medio |

## Alineación con los Aprender P1–P14 (etapa `proporciones.alinear`, 18-dic)

Solo texto; ids, puntajes, ítems y respuestas intactos. P14 comparado en la rama de #1095.
Comprobado a 320 y 375 px (sin desborde horizontal, sin errores) en h03, h06, h09, h10 y h11.

- **h03 · P3:** el costo fijo del taxi y del hotel se nombra **arranque**, como P3 (retros y el gato).
- **h06 · P7:** fracciones **nuevo/viejo** (directa) y **viejo/nuevo** (inversa), filas «viejo» y
  «nuevo»; «cada magnitud se compara con la incógnita, una a la vez, con las demás fijas»; las
  flechas son ↑ D / ↓ I respecto de la incógnita, como la tabla de flechas de P7 (texto corto por
  el ancho a 320 con cuatro columnas).
- **h07 · P8:** «la **parte**» y «el **todo**» en vez de «total» en las retros de visa y anticipo.
- **h08 · P9:** «los % de **cambios sucesivos**» en el contexto.
- **h09 · P10:** «cambio relativo» → **cambio porcentual** (contexto y tres retros).
- **h10 · P12–P13:** **factor unitario** y **cancelar** la unidad (contexto, reto, consigna, una
  retro); «factor lineal» → **factor de la longitud**, como P13.
- **h11 · P14:** el contexto remite a las **cuatro preguntas** del diagrama de P14 (unidad, por
  ciento, razón, cómo se mueven). Los nombres de las herramientas ya eran los mismos.
- h01, h02, h04, h05 y h12 ya usaban las palabras de P1, P2, P5 y P6 (razón por cociente,
  se conserva multiplicando, «¿sube o baja?», producto de cada fila): sin cambios.
