/*
 * ═══════════════════════════════════════════════════════════════════════════
 * MACRO 2026 · DE DÓNDE SALE CADA MICROVIDEO
 *
 * Formato común de src/fuentes/. La fuente de Macro son las presentaciones del
 * profesor; el localizador es la diapositiva.
 *
 * RASTREO (29-nov-2026): cada concepto que nombra la voz se buscó en la ficha
 * del tema (orquestador/conocimiento/macro-2026/fichas/1-… y 2-…), que cita la
 * diapositiva de cada concepto. Es rastreo por la ficha, no contra el PDF: el
 * PDF del profesor no está en el repositorio.
 *
 * SIN FUENTE RASTREABLE (no se adivina, no se muestra cita):
 *   da26-a0-ley-demanda («El mango de Toby»): el material del profesor no trae
 *   la ley de la demanda; el guion siguió un manual estándar sin página anotada.
 *   Pendiente: que Mateo confirme qué libro o diapositiva la respalda.
 * ═══════════════════════════════════════════════════════════════════════════
 */
export const FUENTES = {
  /* C + I + G + (X − M): ficha 1, `da-componentes` */
  "da26-a1-carrito": { obra: "pyem-demanda-agregada", paginas: "6" },
  /* renta disponible, c, C̄, T = tY, TR: `da-consumo` */
  "da26-a2-vaso-renta": { obra: "pyem-demanda-agregada", paginas: "7" },
  /* I = Ī − b·i: `da-inversion` */
  "da26-a3-columpio-tasa": { obra: "pyem-demanda-agregada", paginas: "8" },
  /* G autónomo y déficit, XN = f(tc): `da-gasto-publico` y `da-exportaciones-netas` */
  "da26-a4-no-miran-renta": { obra: "pyem-demanda-agregada", paginas: "9" },
  /* equilibrio Y = DA (11) y giros vs. desplazamientos de la recta (12) */
  "da26-a5-bisagra-ascensor": { obra: "pyem-demanda-agregada", paginas: "11–12" },
  /* multiplicador 1 / [1 − c(1 − t)] y Y₀ = multiplicador × gasto autónomo: `da-multiplicador` */
  "da26-a6-eco-multiplicador": { obra: "pyem-demanda-agregada", paginas: "11" },
  /* autorregulación frente a intervención externa (7) y fallos del mercado y del Estado (8) */
  "pe26-a1-mecanico": { obra: "pyem-politica-economica", paginas: "7–8" },
  /* los problemas económicos (8–9) y el flujo circular «enfermo» (10): `pe-problemas` */
  "pe26-a2-fiebre": { obra: "pyem-politica-economica", paginas: "8–10" },
  /* el objetivo como problema resuelto y la estabilización: `pe-objetivos` */
  "pe26-a3-problema-resuelto": { obra: "pyem-politica-economica", paginas: "11" },
};

/* Microvideos publicados sin fuente rastreable: se marcan, no se inventan. */
export const SIN_FUENTE = {
  "da26-a0-ley-demanda": "La ley de la demanda no está en las presentaciones del profesor; falta confirmar el libro y la página.",
};
