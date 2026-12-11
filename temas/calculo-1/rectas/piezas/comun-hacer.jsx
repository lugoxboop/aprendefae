/*
 * CÁLCULO 1 · RECTAS · lo común de los Hacer de Gen (T2).
 *
 * Hilo (plan §1): el PRESUPUESTO DE UN MINISTERIO que crece una cantidad fija por año, el
 * mismo de los Aprender de Noether (P = 3t + 40 allí; aquí otras cifras, todas de ejemplo,
 * y se dice). El estudiante es ANALISTA DE PRESUPUESTO DEL MINISTERIO. Teo (zorro) trae los
 * datos; el conejo es el pasante que se equivoca en su libreta; el gato comprueba con un
 * número. x = años desde 2020; y = presupuesto en miles de millones.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): personajes,
 * escena, ronda, campo de número, plano, revisor de rectas y libreta vienen de Precálculo T9
 * (`temas/precalculo/funciones-lineales/piezas/comun/`), que a su vez usa el plano y el
 * revisor de Cálculo 1 (`../../comun/graficos.jsx`, `revisar.js`). Aquí solo vive lo NUEVO,
 * sin cuento dentro (el contexto entra por props):
 *   escalon(A, B)   los dos segmentos del escalón: avance Δx (cian, horizontal) y subida Δy
 *                   (violeta, vertical, a guiones: nunca solo color), con su rótulo.
 *   <Angulo>        la marca de ángulo recto en el cruce de dos rectas (para ⊥).
 * Colores (plan-curso): entrada x / Δx cian; salida y / Δy violeta; pendiente m rosa;
 * constante b ámbar; error coral.
 */
export * from "../../../precalculo/funciones-lineales/piezas/comun/rectas.jsx";

export const PAPEL = "analista de presupuesto del ministerio";

const v = (n) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100).replace(".", ",")).replace("-", "−");

/* El escalón entre A y B (B a la derecha o no: se dibuja desde el de menor x). */
export function escalon(A, B) {
  const [P, Q] = A.x <= B.x ? [A, B] : [B, A];
  const dx = Q.x - P.x, dy = Q.y - P.y;
  return [
    { x1: P.x, y1: P.y, x2: Q.x, y2: P.y, color: "e", ancho: 4, rotulo: `Δx = ${v(dx)}`, dy: dy >= 0 ? 18 : -10 },
    { x1: Q.x, y1: P.y, x2: Q.x, y2: Q.y, color: "s", ancho: 4, guion: true, rotulo: `Δy = ${v(dy)}`, dx: 34 },
  ];
}

/* Marca de ángulo recto en el cruce de r1 y r2 (para usar en `hijos` del Plano). */
export function Angulo({ r1, r2, X, Y, lado = 0.5 }) {
  let cx, cy;
  if (r1.vertical != null || r2.vertical != null) {
    const ver = r1.vertical != null ? r1 : r2, hor = r1.vertical != null ? r2 : r1;
    cx = ver.vertical; cy = hor.m * cx + hor.b;
    const p = [[cx, cy], [cx + lado, cy], [cx + lado, cy + lado], [cx, cy + lado]];
    return <path d={`M${X(p[1][0])} ${Y(p[1][1])} L${X(p[2][0])} ${Y(p[2][1])} L${X(p[3][0])} ${Y(p[3][1])}`} fill="none" stroke="#F2C14E" strokeWidth="2.4" />;
  }
  cx = (r2.b - r1.b) / (r1.m - r2.m); cy = r1.m * cx + r1.b;
  const u = (m) => { const n = Math.hypot(1, m); return [lado / n, (lado * m) / n]; };
  const [a1, a2] = u(r1.m), [b1, b2] = u(r2.m);
  const p1 = [cx + a1, cy + a2], p3 = [cx + b1, cy + b2], p2 = [cx + a1 + b1, cy + a2 + b2];
  return <path d={`M${X(p1[0])} ${Y(p1[1])} L${X(p2[0])} ${Y(p2[1])} L${X(p3[0])} ${Y(p3[1])}`} fill="none" stroke="#F2C14E" strokeWidth="2.4" />;
}

export const CSS_C1R = `
.c1r-dato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 9px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #1c2333, #161b27); border: 1.5px solid #34507a; }
.c1r-dato p { margin: 0; }
.c1r-dato .c1r-frase { font-size: 15.5px; line-height: 1.4; color: #F4F5F7; }
.c1r-fichas { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.c1r-ficha { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 10px; font: 700 15px/1.3 "Geist Mono", monospace; border: 1.5px solid #3A3F49; color: #F4F5F7; background: #1B1E24; }
.c1r-ficha[data-ok="1"] { border-color: #4FC2B2; }
.c1r-ficha[data-ok="1"]::after { content: "✓"; color: #4FC2B2; }
.c1r-m { color: #F592CF; } .c1r-b { color: #F2C14E; } .c1r-x { color: #4FC9E0; } .c1r-y { color: #B9A4FF; }
`;
