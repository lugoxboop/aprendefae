# Rama `cola` — estado de la línea de producción de materias

Esta rama **solo guarda estado**: qué materias están en la línea, en qué etapa va
cada tema y qué casillas (piezas) están hechas. **Nunca** material del profesor
(sílabos, PDF, notas): ese vive en el buzón privado de Drive «Planck · Entrada».

- **Tablero:** [`TABLERO.md`](TABLERO.md) — se regenera solo.
- **Cómo funciona:** `orquestador/conocimiento/linea-de-produccion.md` y
  `orquestador/conocimiento/linea-tecnica.md` en `main`.
- **No se edita a mano.** Todo cambio entra con `node scripts/cola/marcar.mjs`
  (desde una copia de `main`), que valida el dueño de cada etapa y sube aquí.

```
ordenes/<orden>/orden.json             la orden (solo Erwin)
ordenes/<orden>/etapas/<clave>.json    una etapa (solo su dueño)
```
