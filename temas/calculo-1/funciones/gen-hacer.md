# Cálculo 1 · T3 Funciones · los Hacer de Gen — casillas

> Etapa `funciones.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/funciones/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1 y de los Aprender de Noether:** la encuesta de una
   campaña al Senado (a cada semana, una aprobación) y el impuesto por tramos que propone la
   campaña (las tarifas inventadas de U6, dichas como tales). El estudiante es **analista de
   datos de la campaña**. **Teo** (zorro) trae las encuestas; el **conejo** es el pasante de
   la libreta; el **gato** comprueba con un número. Cifras de los Hacer distintas de las del
   Aprender (A = 30 + 3t), para que sea recuperación y no copia; el impuesto usa la MISMA
   regla de U6 con otros ingresos.
2. **Lo común no se copia:** personajes, plano, pizarra, campos y libreta vienen de
   Precálculo T9 (`temas/precalculo/funciones-lineales/piezas/comun/`, en main). Lo nuevo,
   sin cuento, va en `piezas/comun-hacer.jsx` (cajones para clasificar, tabla entrada →
   salida, cortes de una recta vertical).
3. **Distinto de Precálculo T9** (los mismos alumnos de GRI ven los dos): T9 ya tiene «¿función
   o no?» con la sumadora y la recta vertical que arrastra el alumno. Aquí otro hilo, otras
   cifras y otras mecánicas (cajones con tablas y gráficas mezcladas, la vertical como prueba
   que se revela, sombras sobre los ejes para dominio y rango).
4. **h01 va después del Aprender U5** (orden 9), no después de U1: sus gráficas se juzgan con la recta vertical, y ninguna actividad usa un concepto antes de su Aprender.
5. **Un Hacer por fila del plan §4 (7). A-B-C-D: solo h06** (1 de 7), con la gráfica
   animada; h06 va al caso del día y a la sala.
6. **U10 (modelo matemático) no tiene Hacer propio** porque el plan §4 no lo pide.
7. **Imágenes:** este turno no tiene acceso al generador de Gemini; se usan ilustrados del
   catálogo ya revisados (`public/gestion-proyectos/ilustrados/`), elegidos por tema (urna,
   ficha de voto, sumadora, espejo…). A mano solo lo exacto: plano, curvas, tablas, tramos.
   Pendiente para un turno con Gemini: escena propia de la campaña (tarima, encuestadores).
8. **Teclado (#849):** los campos de número y de intervalo ya traen sus teclas (−, /, ∞, ∪).

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-fun-h01-es-funcion | U1, U5 | ¿Es función? | Mandar tablas y gráficas a su cajón; la vertical lo prueba | fácil |
| [x] | c1-fun-h02-tabla-grafica | U2 | De la tabla a la gráfica | Arrastrar los puntos desde la tabla y desde la frase; leer la gráfica | fácil |
| [x] | c1-fun-h03-dominio-rango | U3 | Dominio y rango | Escribir el intervalo; la sombra lo pinta sobre el eje | medio |
| [x] | c1-fun-h04-libreta | U4 | La libreta de f(a + h) | Tocar la línea mala (E-U1) y corregir | medio |
| [x] | c1-fun-h05-impuesto | U6 | ¿Cuánto impuesto pagas? | Ubicar el tramo y escribir T(i) | medio |
| [x] | c1-fun-h06-lee-grafica | U7, U8 | Lee la gráfica | A-B-C-D (la única) con la gráfica animada | medio |
| [x] | c1-fun-h07-que-funcion | U9 | ¿Qué función es? | Unir cada fórmula con su gráfica | fácil |

## Pasada de alineación con los Aprender (funciones.alinear)

- [x] Vocabulario igual al de U1–U10: «tramo» y «lo que pasa de» (U6, h05), «dominio» y «rango» con intervalos en la entrada (U3, U8: h03, h06), «espejo» en el eje vertical y «girar 180°» (U7, h06), «prueba de la recta vertical» (U5, h01), exponencial «no es potencia» (U9, h07). La «sombra» de h03 viene del plan U3 (lectura en la gráfica).

## Prueba en frío (preguntas de h06 para caso del día y sala, 11-dic)

Un agente nuevo que solo conocía la teoría respondió las 3: **3/3 bien**. P2 sin dudar. P1: dudó
si la aprobación «sube sin bajar» entre 0 y 6 → se agregó «sube sin parar» a la consigna. P3:
dudó por el concepto (el +1 rompe la imparidad), que es justo lo que evalúa; se deja.
