/*
 * Ayudas de geometría para dibujar las piezas del elenco como trazos SVG.
 * Todas devuelven el atributo `d` de un <path>. Unidades del personaje:
 * mide 1000 de alto, los pies en y=0 y la cabeza hacia y negativo.
 */
export const elipse = (cx, cy, rx, ry) =>
  `M ${cx - rx} ${cy} a ${rx} ${ry} 0 1 0 ${2 * rx} 0 a ${rx} ${ry} 0 1 0 ${-2 * rx} 0 Z`;

export const circulo = (cx, cy, r) => elipse(cx, cy, r, r);

/* cápsula vertical que cuelga de (x, y) con largo l y ancho w (extremos redondos) */
export const capsula = (x, y, l, w) => {
  const r = w / 2;
  return `M ${x - r} ${y} L ${x - r} ${y + l} A ${r} ${r} 0 0 0 ${x + r} ${y + l} L ${x + r} ${y} A ${r} ${r} 0 0 0 ${x - r} ${y} Z`;
};

/* curva cerrada suave que pasa por los puntos (Catmull-Rom → Bézier) */
export function cerrada(pts, tension = 1) {
  const n = pts.length;
  const P = (i) => pts[(i + n) % n];
  let d = `M ${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < n; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * tension, p1[1] + ((p2[1] - p0[1]) / 6) * tension];
    const c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * tension, p2[1] - ((p3[1] - p1[1]) / 6) * tension];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d + " Z";
}

/* curva abierta suave (para cejas, bocas, pliegues) */
export function abierta(pts, tension = 1) {
  const n = pts.length;
  const P = (i) => pts[Math.max(0, Math.min(n - 1, i))];
  let d = `M ${P(0)[0]} ${P(0)[1]}`;
  for (let i = 0; i < n - 1; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * tension, p1[1] + ((p2[1] - p0[1]) / 6) * tension];
    const c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * tension, p2[1] - ((p3[1] - p1[1]) / 6) * tension];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

/* puntos sobre una elipse (para armar siluetas con cerrada()) */
export const sobreElipse = (cx, cy, rx, ry, angulos) =>
  angulos.map((a) => [cx + rx * Math.cos((a * Math.PI) / 180), cy + ry * Math.sin((a * Math.PI) / 180)]);

/* espejo horizontal de un conjunto de puntos */
export const espejo = (pts) => pts.map(([x, y]) => [-x, y]);
