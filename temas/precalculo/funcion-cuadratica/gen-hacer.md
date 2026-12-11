# Función cuadrática (Precálculo, T10) · los Hacer de Gen — casillas

> Etapa `funcion-cuadratica.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/funcion-cuadratica/plan.md` (Noether, en main). **Se marca cada casilla
> al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** la misma delegación de T7 a T9; la oficina vende las
   memorias de la cumbre y el ingreso es cuadrático. El estudiante sigue siendo el
   **coordinador de logística de la delegación**. **Teo** (zorro) trae los problemas; el
   **conejo** es el pasante que se equivoca (las dos libretas); el **gato** comprueba.
   Cifras inventadas, y se dice. En las gráficas no hay mascota (plan §6): la mascota va en la
   escena de arriba y la parábola dibujada es la función.
2. **Lo común no se copia:** todo viene del común de T9 (`../funciones-lineales/piezas/comun/
   rectas.jsx`, que trae T6–T8 y el plano de Cálculo 1). Lo nuevo, sin cuento, vive en
   `piezas/comun/parabolas.jsx`: `cuad`, `vertice`, `cortesX`, `texCuad` y `PreguntaPunto`
   (el vértice escrito, con retro por signo de h, h bien y k mal, solo un número). En el común
   de T9 solo se exportaron `Campo` y `Acciones` (antes eran internos).
3. **Rama:** sale de la de T9 (#918, que lleva #916 y #911 dentro). Fusionar en ese orden.
4. **Colores del plan §6:** a violeta, b cian, c y k ámbar, h y el eje rosa (a guiones). Nunca
   solo color: cada punto lleva rótulo y el eje va punteado.
5. **Un Hacer por fila del plan §4 (11). A-B-C-D: solo h05** «¿Cuántos cortes?» (1 de 11), con
   la parábola animada; h05 va al caso del día y a la sala.
6. **h01 clasifica con dos bandejas** (lineal / cuadrática) y luego pide predecir el valor
   siguiente: la clasificación sola sería un sí/no; predecir obliga a usar las diferencias.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-fc-h01-lineal-o-cuadratica | C1 | ¿Lineal o cuadrática? | Clasificar en dos bandejas y predecir el siguiente valor; se revelan Δ y Δ² | fácil |
| [x] | pc-fc-h02-empareja-parabola | C2 | Empareja la parábola | Unir cada f(x) con su curva en una sola pizarra | fácil |
| [x] | pc-fc-h03-encuentra-vertice | C3–C4 | Encuentra el vértice | Escribir (h, k); la parábola se dibuja al acertar | medio |
| [ ] | pc-fc-h04-libreta-vertice | C3–C4 | La libreta del vértice | Tocar la línea mala (E-C3, E-C4) y corregir | medio |
| [ ] | pc-fc-h05-cuantos-cortes | C5 | ¿Cuántos cortes con el eje x? | A-B-C-D con la parábola animada (la única) | fácil |
| [ ] | pc-fc-h06-grafica-cinco-puntos | C6 | Grafica con cinco puntos | Arrastrar vértice, corte y, punto espejo y cortes x | medio |
| [ ] | pc-fc-h07-maximo-rango | C7–C8 | Máximo, mínimo y rango | Escribir el valor y el rango en intervalo | medio |
| [ ] | pc-fc-h08-libreta-maximo | C6–C8 | La libreta del máximo | Tocar la línea mala (E-C6, E-C7) y corregir | difícil |
| [ ] | pc-fc-h09-precio-memorias | C9 | ¿A qué precio vender las memorias? | Microdesafíos: ventas, ingreso, precio, ingreso máximo, qué significa | difícil |
| [ ] | pc-fc-h10-saber-pro | C10 | Problema tipo Saber Pro | Elegir el camino y escribir | difícil |
| [ ] | pc-fc-h11-repaso-mezclado | T8–T10 | Repaso mezclado | Escribir, tipos mezclados | medio |
