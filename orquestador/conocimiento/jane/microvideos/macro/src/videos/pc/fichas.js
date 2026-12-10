/*
 * Precálculo · factorización: las expresiones del video F7 (método ac), término por término.
 * Cada estado es una lista de fichas {k, tex, rol, desde?, hacia?}:
 *   k = identidad (la misma k en dos estados = el mismo término, que VIAJA de su sitio al nuevo),
 *   desde = nace de otra ficha del estado anterior (sale de su sitio, estilo Manim),
 *   hacia = en el estado siguiente se funde con esa ficha (viaja y se desvanece encima).
 * rol = papel del término (temas/sistema-visual.md §4): cuad, lin, cte, fac; sin rol = tinta.
 */
export const EST = {
  orig: [
    { k: "a", tex: "2x^2", rol: "cuad" }, { k: "o1", tex: "+" }, { k: "b", tex: "7x", rol: "lin" }, { k: "o2", tex: "+" }, { k: "c", tex: "3", rol: "cte" },
  ],
  parte: [
    { k: "a", tex: "2x^2", rol: "cuad" }, { k: "o1", tex: "+" }, { k: "b1", tex: "x", rol: "lin", desde: "b" }, { k: "o3", tex: "+", desde: "b" },
    { k: "b2", tex: "6x", rol: "lin", desde: "b" }, { k: "o2", tex: "+" }, { k: "c", tex: "3", rol: "cte" },
  ],
  grupo1: [
    { k: "F1", tex: "x", rol: "fac", desde: "a" }, { k: "p1", tex: "(", desde: "a" }, { k: "q1", tex: "2x", rol: "lin", desde: "a" }, { k: "o4", tex: "+", desde: "o1" },
    { k: "r1", tex: "1", rol: "cte", desde: "b1" }, { k: "p2", tex: ")", desde: "b1" },
    { k: "o3", tex: "+" }, { k: "b2", tex: "6x", rol: "lin" }, { k: "o2", tex: "+" }, { k: "c", tex: "3", rol: "cte" },
  ],
  grupo2: [
    { k: "F1", tex: "x", rol: "fac" }, { k: "p1", tex: "(" }, { k: "q1", tex: "2x", rol: "lin" }, { k: "o4", tex: "+" }, { k: "r1", tex: "1", rol: "cte" }, { k: "p2", tex: ")" },
    { k: "o3", tex: "+" },
    { k: "F2", tex: "3", rol: "fac", desde: "c" }, { k: "p3", tex: "(", desde: "b2" }, { k: "q2", tex: "2x", rol: "lin", desde: "b2" }, { k: "o5", tex: "+", desde: "o2" },
    { k: "r2", tex: "1", rol: "cte", desde: "c" }, { k: "p4", tex: ")", desde: "c" },
  ],
  final: [
    { k: "p1", tex: "(" }, { k: "q1", tex: "2x", rol: "lin" }, { k: "o4", tex: "+" }, { k: "r1", tex: "1", rol: "cte" }, { k: "p2", tex: ")" },
    { k: "p5", tex: "(", desde: "o3" }, { k: "F1", tex: "x", rol: "fac" }, { k: "o3", tex: "+" }, { k: "F2", tex: "3", rol: "fac" }, { k: "p6", tex: ")", desde: "p4" },
  ],
  /* el error típico (E-F7): usar el 1 y el 6 como si a fuera 1 */
  error: [
    { k: "e1", tex: "(" }, { k: "e2", tex: "x", rol: "lin" }, { k: "e3", tex: "+" }, { k: "e4", tex: "1", rol: "cte" }, { k: "e5", tex: ")" },
    { k: "e6", tex: "(" }, { k: "e7", tex: "x", rol: "lin" }, { k: "e8", tex: "+" }, { k: "e9", tex: "6", rol: "cte" }, { k: "e10", tex: ")" },
  ],
  errorDes: [
    { k: "d0", tex: "=" }, { k: "d1", tex: "x^2", rol: "cuad" }, { k: "d2", tex: "+" }, { k: "d3", tex: "7x", rol: "lin" }, { k: "d4", tex: "+" }, { k: "d5", tex: "6", rol: "cte" },
  ],
  /* ── F1 · qué es factorizar: lados → área (multiplicar) y área → lados (factorizar) ── */
  f1lados: [
    { k: "p1", tex: "(" }, { k: "x1", tex: "x", rol: "lin" }, { k: "o1", tex: "+" }, { k: "u1", tex: "1", rol: "cte" }, { k: "p2", tex: ")" },
    { k: "p3", tex: "(" }, { k: "x2", tex: "x", rol: "lin" }, { k: "o2", tex: "+" }, { k: "u2", tex: "2", rol: "cte" }, { k: "p4", tex: ")" },
  ],
  f1area: [
    { k: "A", tex: "x^2", rol: "cuad", desde: "x1" }, { k: "oa", tex: "+", desde: "o1" }, { k: "B", tex: "3x", rol: "lin", desde: "x2" }, { k: "ob", tex: "+", desde: "o2" }, { k: "C", tex: "2", rol: "cte", desde: "u2" },
  ],
  f1vuelta: [
    { k: "r1", tex: "(", desde: "A" }, { k: "y1", tex: "x", rol: "lin", desde: "A" }, { k: "q1", tex: "+", desde: "oa" }, { k: "v1", tex: "1", rol: "cte", desde: "B" }, { k: "r2", tex: ")", desde: "B" },
    { k: "r3", tex: "(", desde: "B" }, { k: "y2", tex: "x", rol: "lin", desde: "B" }, { k: "q2", tex: "+", desde: "ob" }, { k: "v2", tex: "2", rol: "cte", desde: "C" }, { k: "r4", tex: ")", desde: "C" },
  ],
  /* ── F4 · diferencia de cuadrados ── */
  f4dif: [
    { k: "A", tex: "x^2", rol: "cuad" }, { k: "m", tex: "-" }, { k: "B", tex: "9", rol: "cte" },
  ],
  f4fac: [
    { k: "p1", tex: "(", desde: "A" }, { k: "x1", tex: "x", rol: "lin", desde: "A" }, { k: "o1", tex: "+", desde: "m" }, { k: "t1", tex: "3", rol: "cte", desde: "B" }, { k: "p2", tex: ")", desde: "B" },
    { k: "p3", tex: "(", desde: "A" }, { k: "x2", tex: "x", rol: "lin", desde: "A" }, { k: "m", tex: "-" }, { k: "t2", tex: "3", rol: "cte", desde: "B" }, { k: "p4", tex: ")", desde: "B" },
  ],
  /* ── Números reales N4 · jerarquía de las operaciones: 20 − 12 ÷ 3 · 2 + 3² ── */
  nr4a: [
    { k: "a", tex: "20" }, { k: "m1", tex: "-" }, { k: "b", tex: "12" }, { k: "d", tex: "\\div" }, { k: "c", tex: "3" }, { k: "x", tex: "\\cdot" }, { k: "e", tex: "2" },
    { k: "s", tex: "+" }, { k: "p", tex: "3^2" },
  ],
  nr4b: [
    { k: "a", tex: "20" }, { k: "m1", tex: "-" }, { k: "b", tex: "12" }, { k: "d", tex: "\\div" }, { k: "c", tex: "3" }, { k: "x", tex: "\\cdot" }, { k: "e", tex: "2" },
    { k: "s", tex: "+" }, { k: "n9", tex: "9", desde: "p" },
  ],
  nr4c: [
    { k: "a", tex: "20" }, { k: "m1", tex: "-" }, { k: "q4", tex: "4", desde: "b" }, { k: "x", tex: "\\cdot" }, { k: "e", tex: "2" }, { k: "s", tex: "+" }, { k: "n9", tex: "9" },
  ],
  nr4d: [
    { k: "a", tex: "20" }, { k: "m1", tex: "-" }, { k: "r8", tex: "8", desde: "q4" }, { k: "s", tex: "+" }, { k: "n9", tex: "9" },
  ],
  nr4e: [
    { k: "v12", tex: "12", desde: "a" }, { k: "s", tex: "+" }, { k: "n9", tex: "9" },
  ],
  nr4f: [
    { k: "w21", tex: "21", desde: "v12" },
  ],
};
/* en el paso a la forma final, el paréntesis repetido se funde con el primero */
export const HACIA_FINAL = { q2: "q1", r2: "r1", p3: "p1", p4: "p2", o5: "o4" };
/* tamaño de la fórmula grande en el cuadro de 1080 px (a 320 px de ancho queda ×0,296) */
export const TAM = 92;
/* el TeX de una ficha suelta: los signos llevan {} a los lados para conservar su espacio de operador */
export const texDe = (f) => (f.tex === "+" || f.tex === "=" || f.tex === "-" ? `{}${f.tex}{}` : f.tex);
