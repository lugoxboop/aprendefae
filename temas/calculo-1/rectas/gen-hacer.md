# Cálculo 1 · T2 Rectas · los Hacer de Gen — casillas

> Etapa `rectas.actividades` de la orden `0004-calculo-1-gri`.
> Plan: `temas/calculo-1/rectas/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1 y de los Aprender de Noether:** el presupuesto de un
   ministerio (cifras de ejemplo, y se dice). El estudiante es **analista de presupuesto del
   ministerio**. x = años desde 2020; y = miles de millones. **Teo** (zorro) trae los datos;
   el **conejo** es el pasante de la libreta; el **gato** comprueba con un número. Las cifras
   de los Hacer son otras que las del Aprender (P = 3t + 40), para que sea recuperación y no copia.
2. **Lo común no se copia:** plano, revisor de rectas, campo de número, personajes y libreta
   vienen de Precálculo T9 (`temas/precalculo/funciones-lineales/piezas/comun/`, en main). Lo
   nuevo, sin cuento, va en `piezas/comun-hacer.jsx` (escalón Δx/Δy y marca de ángulo recto).
   A la libreta de T9 se le agregó la prop `papel` (con el valor de antes por defecto).
3. **Distinto de Precálculo T9** (los mismos alumnos de GRI ven los dos): otro hilo, otras
   cifras y otras mecánicas (ubicar los puntos desde los datos, cada intento de ecuación
   dibujado sobre los datos, clasificar deslizando a cajones).
4. **Un Hacer por fila del plan §4 (5). A-B-C-D: solo h05** (1 de 5), con la recta animada;
   h05 va al caso del día y a la sala (3 `preguntas`).
5. **R1 (distancia) no tiene Hacer propio** porque el plan §4 no lo pide; h01 sí entrena R1
   (ubicar puntos sin invertir (x, y)).
6. **Imágenes:** este turno no tiene acceso al generador de Gemini; se usan ilustrados del
   catálogo ya revisados (`public/gestion-proyectos/ilustrados/`), elegidos por tema (escalera,
   papel milimetrado, libro contable…). A mano solo lo exacto: plano, rectas, escalón.
7. **Teclado (#849):** el campo de ecuación ya trae sus teclas (x, y, =, /, paréntesis).

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | c1-rec-h01-mide-pendiente | R2 (R1) | Mide la pendiente | Arrastrar A y B a su lugar; aparece el escalón; escribir m | fácil |
| [x] | c1-rec-h02-escribe-recta | R3–R4 | Escribe la recta del presupuesto | Escribir la ecuación; cada intento se dibuja sobre los datos | medio |
| [x] | c1-rec-h03-clasifica | R5 | ¿Paralelas, perpendiculares o ninguna? | Deslizar cada par a su cajón; el plano lo revela | medio |
| [x] | c1-rec-h04-libreta | R2–R5 | La libreta de las rectas | Tocar la línea mala (E-R1 a E-R4) y corregir | medio |
| [x] | c1-rec-h05-lee-recta | R6 | Lee la recta | A-B-C-D: qué dicen m y b, con la recta animada | fácil |

## Pasada de alineación con los Aprender (rectas.alinear)

- [x] Vocabulario igual al de R1–R6: Δx y Δy (sin «avance/subida» en la leyenda de h01), «recíproca opuesta» (h03, h04), «la pendiente no existe» para x = c (h04), P en miles de millones y t = años desde 2020 (h05). Lo demás ya coincidía (escalón, punto-pendiente).
