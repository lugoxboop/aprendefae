# Funciones, recta y sistemas 2 × 2 (Precálculo, T9) · los Hacer de Gen — casillas

> Etapa `funciones-lineales.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/funciones-lineales/plan.md` (Noether, en main). **Se marca cada casilla
> al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** la misma delegación de T7 y T8, ahora con dinero que
   cambia con la cantidad. El estudiante sigue siendo el **coordinador de logística de la
   delegación**. **Teo** (zorro) trae los problemas; el **conejo** es el pasante que se
   equivoca (las dos libretas); el **gato** comprueba con un número. Cifras inventadas, y se dice.
2. **La máquina de L1 es la sumadora ilustrada** (paso 6): entra x en cian, sale f(x) impresa en
   violeta; si una entrada pide dos salidas, la máquina se traba. Sin mascota dentro de la
   máquina ni de las gráficas (plan §6).
3. **Lo común no se copia:** personajes, escena, ronda y campos vienen del común de T6–T8
   (`../desigualdades/piezas/comun/intervalos.jsx`); el plano en SVG y el revisor de rectas
   (acepta punto-pendiente, pendiente-intersección y general) vienen de **Cálculo 1**
   (`temas/calculo-1/comun/`). Lo nuevo, sin cuento, vive en `piezas/comun/rectas.jsx`:
   `Sumadora`, `Pizarra`, `PreguntaRecta` (errores típicos por pendiente y corte) y
   `PreguntaPar` (detecta «solo x», E-L12, y el par al revés). Cálculo 1 lo puede importar
   para su `rectas.actividades` y `funciones.actividades` (orden 0004).
4. **Rama:** sale de la de T8 (#916, que lleva #911 dentro): importa su común.
5. **Colores del plan §6:** x y avance cian, y y subida violeta, m rosa, b ámbar; en sistemas,
   recta 1 cian continua, recta 2 violeta a guiones, corte ámbar. Nunca solo color.
6. **Un Hacer por fila del plan §4 (15). A-B-C-D: solo h09** (1 de 15), con las rectas animadas;
   h09 va al caso del día y a la sala.
7. **El par se escribe con coma entre x e y** «(2, −1)»; por eso los sistemas tienen soluciones
   enteras o fracciones (nunca decimales con coma). También se acepta «x = 2, y = −1» o «;».

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-fl-h01-funcion-o-no | L1 | ¿Función o no? | Decidir y tocar la entrada con dos salidas; la sumadora se traba | fácil |
| [x] | pc-fl-h02-evalua | L2 | Evalúa la función | Escribir f(a); la entrada viaja entre paréntesis | fácil |
| [x] | pc-fl-h03-que-entradas | L3 | ¿Qué entradas se pueden echar? | Escribir el dominio en intervalo | medio |
| [x] | pc-fl-h04-recta-vertical | L4, L8 | La prueba de la recta vertical | Arrastrar la recta vertical y decidir | fácil |
| [x] | pc-fl-h05-pendiente | L5 | Calcula la pendiente | Tocar dos puntos y escribir m | medio |
| [x] | pc-fl-h06-dos-puntos | L6–L7 | De dos puntos a y = mx + b | Escribir la ecuación (revisor por recta) | medio |
| [x] | pc-fl-h07-libreta-rectas | L2–L8 | La libreta de las rectas | Tocar la línea mala (E-L2, E-L5, E-L6, E-L7, E-L8) y corregir | medio |
| [x] | pc-fl-h08-memorias | L9 | ¿Cuánto cuestan 300 memorias? | Leer m y b, escribir C(q) y el valor | medio |
| [x] | pc-fl-h09-paralelas | L10 | ¿Paralelas, perpendiculares o ninguna? | A-B-C-D con las rectas animadas (la única) | fácil |
| [x] | pc-fl-h10-perpendicular | L11 | La perpendicular por el punto | Escribir la ecuación | difícil |
| [x] | pc-fl-h11-resuelve | L12–L14 | Resuelve el sistema | Escribir el par (x, y) | medio |
| [x] | pc-fl-h12-libreta-sistemas | L13–L14 | La libreta de los sistemas | Tocar la línea mala (E-L10, E-L11, E-L12) y corregir | difícil |
| [x] | pc-fl-h13-transporte | L15 | ¿Desde cuántos delegados conviene el otro transporte? | Plantear, resolver y responder en palabras | difícil |
| [x] | pc-fl-h14-saber-pro | L16 | Problema tipo Saber Pro | Elegir el camino y escribir | difícil |
| [x] | pc-fl-h15-repaso-mezclado | T7–T9 | Repaso mezclado | Escribir, tipos mezclados | medio |

## Evidencia y pendientes

- Videos y capturas a 320 y 375 px de las 15 piezas (con errores a propósito para mostrar la
  retro): carpeta del proyecto `precalculo-funciones-lineales/gen-hacer/` (no va al repo). Sin
  desborde horizontal ni errores de consola en las 30 corridas; camino correcto probado en h02,
  h06, h08, h10, h11 y h13 (100 %).
- `indexar --revisar`: solo avisa por los conceptos nuevos del plan (los 16 de «Etiqueta»,
  pedidos a Erwin en #880) y los de T7–T8 que siguen pendientes.
- Pendiente de Gen: `funciones-lineales.alinear` cuando estén los Aprender de Noether, y la
  prueba en frío de las preguntas de h09 (caso del día y sala).
