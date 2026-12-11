# Cálculo 1 · T1 Desigualdades · los Hacer de Gen — casillas

> Etapa `desigualdades.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/desigualdades/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1 (umbral electoral):** unas elecciones de Concejo
   inventadas. El estudiante es **analista del observatorio electoral**. **Teo** (zorro) trae
   las reglas y los datos; el **conejo** es el pasante del escrutinio que se equivoca en su
   libreta; el **gato** prueba con un número. Todas las cifras son de ejemplo y se dice: no
   se afirma ninguna cifra legal vigente.
2. **Lo común no se copia:** campo de conjuntos, recta armable, recta tocable, tabla de
   signos y libreta vienen de `temas/precalculo/desigualdades/piezas/comun/intervalos.jsx`
   (en main, sin cuento). Lo nuevo de Cálculo 1, también sin cuento, va en
   `piezas/comun-hacer.jsx` (escrutinio de casos sobre la recta, tres partes de una doble,
   puntos críticos con candado, banda de distancia).
3. **Gancho visual distinto del de Precálculo T8** (los mismos alumnos de GRI pueden ver los
   dos): urna, marcador de escrutinio, megáfono, pancarta y tarima de los ilustrados ya
   revisados (`public/gestion-proyectos/ilustrados/`). A mano solo lo exacto: recta, tabla
   de signos, curva y banda de distancia. Este turno no tiene acceso al generador de Gemini:
   no hay imágenes nuevas; se usan las del catálogo, revisadas una a una.
4. **Un Hacer por fila del plan §4 (8). A-B-C-D: solo h07** (1 de 8), con la banda de
   distancia animada; h07 es la que va al caso del día y a la sala (3 `preguntas`).
5. **El revisor acepta intervalo, desigualdad o unión**; donde el reto pide «escribe el
   intervalo», una desigualdad no cuenta como fallo: se pide reescribirla.
6. **Teclado matemático (#849):** el campo de conjuntos ya trae sus teclas propias; no
   hace falta esperar a Erwin.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-des-h01-umbral | D1 | El umbral en la recta | Arrastrar extremos (● ○ ∞), escribir el intervalo y ver el escrutinio | fácil |
| [x] | c1-des-h02-despeja | D2–D3 | Despeja el tope | Escribir el conjunto; el gato prueba un número | fácil |
| [ ] | c1-des-h03-libreta | D3 | La libreta del escrutinio | Tocar la línea mala (E-D1) y corregir | medio |
| [ ] | c1-des-h04-dos-topes | D4 | Entre dos topes | Elegir la operación para las tres partes y escribir | medio |
| [ ] | c1-des-h05-tabla-viva | D5 | La tabla de signos viva | Tocar + / − por casilla, la curva confirma, escribir | medio |
| [ ] | c1-des-h06-incluyo | D6 | ¿Lo incluyo o no? | Clasificar puntos críticos (● / candado) y tocar tramos | medio |
| [ ] | c1-des-h07-margen | D7–D8 | El margen de error | A-B-C-D con la banda de distancia (la única) | medio |
| [ ] | c1-des-h08-mezclado | D9 | Mezclado: ¿qué tipo es? | Elegir el tipo en el diagrama y escribir, 6 al azar | difícil |
