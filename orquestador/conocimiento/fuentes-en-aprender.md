---
id: fuentes-en-aprender
titulo: Cómo se cita la fuente en un Aprender (formato común de todas las materias)
procedencia: pedido de Mateo, 29-nov-2026; formato de Jane
---

# Cómo se cita la fuente en un Aprender

**Pedido de Mateo (29-nov-2026):** cada microvideo y pantalla de Aprender dice de
dónde sale lo que enseña («de tal a tal página, de tal libro»). Visible, pero
**secundario**: no entra al video y no compite con él.

## Cómo se ve

- Una sola línea pequeña (12 px, gris secundario `#b6bbc5`, 9:1 contra el fondo),
  de último, debajo del video y de «Leer lo que dice el video»:
  `📖 Fuente · Guía del PMBOK® 6.ª ed., págs. 4–5 y 16  ⌄`
- Al tocarla se despliega: la referencia completa, páginas, secciones, tablas o
  gráficos, entradas del glosario, y la nota «Los personajes y las cifras de la
  historia son ejemplos; las definiciones salen de aquí».
- `<details>` nativo (Baseline amplio, teclado y lector de pantalla gratis),
  área táctil de 24 px. Nunca dentro del video.
- Medido a 320 y 375 px: sin desborde horizontal; la línea ocupa 1 o 2 renglones.

## Cómo se escribe

1. **La obra, una vez**, en `src/fuentes/obras.js`: `corta`, `completa` y `unidad`
   (`pág./págs.` para libros, `diap.` para presentaciones).
2. **La cita, por pieza**, en el `fuentes.js` de la materia, por id de la pieza:
   `{ obra, paginas, secciones?, tablas?, ademas? }`. `paginas` es texto:
   `"5"`, `"4–5 y 16"`, `"18, 22–23 y 554–555"` (guion largo «–» en los rangos).
3. Se pinta con `<Fuente cita={FUENTES[id]} />` (`src/fuentes/Fuente.jsx`).
4. La prueba `src/fuentes/__tests__/fuentes.test.mjs` exige que todo microvideo
   publicado tenga cita **o** esté en `SIN_FUENTE` con su motivo.

## Reglas

- **Medir, no copiar.** Una página entra solo si alguien la comprobó contra la
  fuente. Para la Guía del PMBOK hay sonda: `jane/fuentes/sonda-pmbok.py`.
- **No se adivina.** Si la fuente no se puede rastrear, la pieza no lleva cita,
  se anota en `SIN_FUENTE` y se le pregunta a Mateo.
- Páginas = numeración **impresa** del libro, no la del PDF.

## Dónde está aplicado (29-nov-2026)

| Materia | Piezas | Obra | Cómo se rastreó |
|---|---|---|---|
| Gestión de Proyectos | 68 microvideos (GP-01 a GP-68) | Guía del PMBOK® 6.ª ed. | Sonda contra el texto: 68/68. Corrigió GP-08 (554 → 554–555) y GP-07 (faltaba p. 10). |
| Macro 2026 | 9 microvideos (DA A1–A6, PE A1–A3) | Presentaciones del profesor | Por la ficha del tema (cita diapositiva por concepto); el PDF no está en el repo. |
| Macro 2026 | «El mango de Toby» (ley de la demanda) | — | **Sin fuente rastreable**: no está en las presentaciones; pendiente que Mateo diga el libro. |

**Siguiente:** las pantallas interactivas de Aprender (Macro y Contabilidad). En
Contabilidad la obra es el libro de Mendoza y Ortiz (`fuente.md`) y muchas piezas
ya anotan su página en los datos (`fuente: "p. 90 …"`).
