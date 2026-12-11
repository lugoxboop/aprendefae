# Intervalos y desigualdades (Precálculo, T8) · los Hacer de Gen — casillas

> Etapa `desigualdades.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/desigualdades/plan.md` (Noether, en main). **Se marca cada casilla
> al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** la misma delegación de T7 que prepara la cumbre. El
   estudiante sigue siendo el **coordinador de logística de la delegación**. **Teo** (zorro)
   trae las reglas y los problemas; el **conejo** es el pasante que se equivoca (las dos
   libretas); el **gato** prueba con un número. Cifras inventadas, y se dice.
2. **Lo común no se copia** (regla del 10-dic): personajes, ronda, escena y botones vienen
   del común de T6/T7 (`../proporciones/piezas/comun/`, PR #911); leer y comparar conjuntos
   y la recta en SVG vienen del común de **Cálculo 1** (`temas/calculo-1/comun/revisar.js` y
   `graficos.jsx`), que ya corrige intervalos: así Precálculo y Cálculo 1 corrigen igual y
   Cálculo 1 puede usar lo nuevo de aquí para su propio `desigualdades.actividades`.
   Lo nuevo, sin cuento dentro, vive en `piezas/comun/intervalos.jsx`: campo de conjuntos con
   teclas ( [ ) ] ∞ ∪ < ≤ > ≥ y revisor por conjunto, recta armable (arrastrar extremos y
   elegir ● ○ ∞), recta tocable por tramos y puntos, y tabla de signos que se toca.
3. **Rama:** sale de main con #911 fusionado dentro (importa su común). Si #911 entra antes,
   el PR queda solo con T8.
4. **Colores del plan §6:** solución cian, segundo intervalo / parábola violeta (con rayas o
   guiones: nunca solo color), extremos y puntos de corte ámbar, factor que voltea rosa.
   Abierto / cerrado se dice con la FORMA (● lleno, ○ hueco).
5. **Paso 6:** objetos de escena de los ilustrados de Gemini ya revisados
   (`public/gestion-proyectos/ilustrados/`). A mano solo lo exacto: la recta, la tabla de
   signos, el espejo en 0 y la parábola.
6. **Un Hacer por fila del plan §4 (12). A-B-C-D: solo h07** (1 de 12), con la recta animada.
   h07 es también la que va al caso del día y a la sala (con 3 `preguntas`).
7. **El revisor acepta las tres formas** (plan, decisión 5): intervalo, desigualdad o unión;
   ∅ y ℝ con teclas propias donde hacen falta (D11). Donde el reto pide «escribe el
   intervalo», una desigualdad no cuenta como fallo: se pide reescribirla.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-de-h01-tres-formas | D1 | Tres formas, un conjunto | Arrastrar los extremos (● ○ ∞) y escribir el intervalo | fácil |
| [x] | pc-de-h02-union-interseccion | D2 | ¿Unión o intersección? | Tocar los tramos del resultado en la recta y escribirlo | medio |
| [x] | pc-de-h03-se-voltea | D3–D4 | ¿Se voltea o no? | Tocar el signo tras cada operación; el espejo en 0 lo muestra | fácil |
| [x] | pc-de-h04-despeja | D5 | Despeja la desigualdad | Escribir el conjunto (revisor por conjunto) | medio |
| [x] | pc-de-h05-libreta-lineales | D4–D6 | La libreta de las desigualdades | Tocar la línea mala (E-D5, E-D6, E-D7) y corregir | medio |
| [x] | pc-de-h06-cuantos-delegados | D7 | ¿Cuántos delegados caben? | Elegir el signo de la frase, plantear y escribir el entero | medio |
| [x] | pc-de-h07-al-menos-a-lo-sumo | D7 | ¿Al menos o a lo sumo? | A-B-C-D con la recta animada (la única) | fácil |
| [x] | pc-de-h08-tabla-signos | D8–D9 | La tabla de signos | Tocar + / − en cada casilla y luego los tramos | medio |
| [x] | pc-de-h09-libreta-cuadraticas | D8–D11 | La libreta de las cuadráticas | Tocar la línea mala (E-D9, E-D10, E-D11) y corregir | difícil |
| [x] | pc-de-h10-memorias | D12 | ¿Cuántas memorias sin perder? | Escribir el intervalo sobre la parábola y decirlo en palabras | difícil |
| [x] | pc-de-h11-saber-pro | D13 | Problema tipo Saber Pro | Elegir el camino y escribir | difícil |
| [x] | pc-de-h12-repaso-mezclado | T6–T8 | Repaso mezclado | Escribir, tipos mezclados | medio |

## Evidencia y pendientes

- Videos y capturas a 320 y 375 px de las 12 piezas (con errores a propósito para mostrar la
  retro): carpeta del proyecto `precalculo-desigualdades/gen-hacer/` (no va al repo).
- `indexar --revisar`: solo avisa por los conceptos nuevos del plan (los 13 de «Etiqueta»,
  pedidos a Erwin en #880).
- Pendiente de Gen: `desigualdades.alinear` cuando estén los Aprender de Noether, y la
  prueba en frío de las preguntas de h07 (caso del día y sala).
- Para Cálculo 1 (`desigualdades.actividades` de la orden 0004): `piezas/comun/intervalos.jsx`
  no tiene cuento dentro; se puede importar tal cual.
