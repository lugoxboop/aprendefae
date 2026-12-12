# Cálculo 1 · T7 Límites · los Hacer de Gen — casillas

> Etapa `limites.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/limites/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** la semana del escándalo. La aprobación de la candidata
   día a día (hueco, dato mal registrado y el salto del día del escándalo) y el costo promedio
   por votante cuando la campaña crece. El estudiante sigue siendo **analista de datos de la
   campaña** (T3 a T6). Teo (zorro) trae los encargos; el conejo es el pasante que se equivoca;
   el gato comprueba **acercándose con números** (x a 0,1, 0,01 y 0,001 de a, nunca en a).
2. **Lo común no se copia:** personajes, escena, ronda, pizarra, libreta y botones vienen de T5
   (`exponenciales-logaritmos/piezas/comun-hacer.jsx`). Lo nuevo, sin cuento, va en
   `piezas/comun-hacer.jsx`: `PreguntaLimite` (número, fracción, «No existe», +∞, −∞, con
   típicos por valor) y el dibujo del **acercamiento** (punto cian por la izquierda, cuadro rosa
   a guiones por la derecha, cada uno con su guía hasta el eje). Derivada (T8) los puede usar.
3. **Un Hacer por fila del plan §4 (6). A-B-C-D: solo h05** (1 de 6), que va al caso del día y
   a la sala. Los botones «No existe», «+∞» y «−∞» salen siempre los tres, para no delatar.
4. **Imágenes:** este turno no tiene el generador de Gemini; se usan ilustrados del catálogo ya
   revisados (`public/gestion-proyectos/ilustrados/`). A mano solo lo exacto: curvas, huecos,
   tablas y fórmulas, sobre la pizarra.
5. **Cifras distintas de las de los Aprender M1–M9** (recuperación, no copia).

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-lim-h01-lee-limite | M1–M2 (E-M1) | Lee el límite | Escribir el valor o «No existe»; los dos lados se acercan en la gráfica | fácil |
| [ ] | c1-lim-h02-encuentra-error | M1 (E-M1, E-M2) | Encuentra el error | Tocar el renglón malo de la libreta y escribir el límite bien | medio |
| [ ] | c1-lim-h03-destapa | M5–M6 (E-M2) | Destapa el 0/0 | Sustituir, ver el 0/0, simplificar y escribir el límite (ejemplos que se retiran) | medio |
| [ ] | c1-lim-h04-asintotas | M3, M7–M8 (E-M3, E-M4, E-M5) | Asíntotas del costo promedio | Escribir asíntotas y lados; zoom que aleja la gráfica | medio |
| [ ] | c1-lim-h05-que-tecnica | M9 | ¿Qué técnica? | A-B-C-D (la única); el gato sustituye y muestra qué da | medio |
| [ ] | c1-lim-h06-cierre | Repaso M1–M9 | El cierre de la noche | 6 límites mezclados (M3 de la skill) | difícil |
