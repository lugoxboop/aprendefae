/*
 * GEOMETRÍA: ÁREAS Y VOLÚMENES · lo común de los Hacer de Gen (Precálculo T11).
 *
 * Hilo de historia (plan.md §1): la MISMA delegación de T7 a T10, ahora preparando la
 * cumbre: la alfombra de la mesa redonda, el salón con forma de paralelogramo, las cajas
 * de las memorias, los frascos de café y los globos terráqueos de regalo. El estudiante
 * sigue siendo el COORDINADOR DE LOGÍSTICA. Teo (zorro) trae los problemas; el conejo
 * pasante se equivoca en su libreta; el gato comprueba. Cifras inventadas, y se dice.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): personajes,
 * escena, ronda, campos, Elige y libreta vienen de T10 → T9 → T6–T8. Lo NUEVO de este
 * tema vive aquí, sin cuento dentro (el contexto entra por props):
 *   leerMedida(texto)    lee «12,57», «4π», «4pi», «3/2 π», «π» → número (o null)
 *   <PreguntaMedida>     una medida escrita CON SU UNIDAD (M1): número (acepta π o decimal,
 *                        con tolerancia de redondeo) + la unidad tocada (m, m², m³, L…).
 *                        Detecta: unidad equivocada con el número bien, π ≈ 3 (muy grueso),
 *                        diámetro por radio (×4 en área, ×2 en longitud) y los típicos propios.
 *   <Lamina>             la hoja clara donde van las figuras exactas (paso 6: lo exacto a mano,
 *                        encima de la escena ilustrada).
 *   <FiguraRect>         rectángulo con cuadritos de 1 × 1 que se llenan (área) o borde que
 *                        se recorre (perímetro).
 *   <FiguraPara>         paralelogramo con altura punteada; el triángulo de la izquierda se
 *                        DESLIZA a la derecha y queda un rectángulo b × h (plan G2, exacto).
 *   <FiguraCirc>         círculo con radio o diámetro rotulado, área o borde resaltados.
 *   <Caja3D>             paralelepípedo de cubitos 1 × 1 × 1 que se apilan capa por capa.
 *   <Cilindro>           cilindro con radio y altura; la etiqueta se desenrolla en un
 *                        rectángulo 2πr × h (área lateral, plan G5).
 *   <Objeto>             un objeto ilustrado de los catálogos (GP y Macro 2026), por id.
 * Colores (plan §6): longitudes cian (.t-lin), áreas violeta (.t-cuad), altura rosa
 * (.t-fac), constantes y resultados ámbar (.t-cte). Nunca solo color: cada medida lleva su
 * rótulo con letra (r, d, b, h) y la altura va punteada.
 */
import { useRef, useState } from "react";
import { Objeto } from "../../../../../src/gestion-proyectos/comun/objetos.jsx";
import { Acciones, Campo, RetroOF } from "../../../funcion-cuadratica/piezas/comun/parabolas.jsx";

export { Acciones, BotonSeguir, Campo, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_LIB, CSS_OF, CSS_PR, Conejo, Elige, Escena, Gato, Hoja, Ilustrado, Pizarra, Portada, PreguntaConjunto, PreguntaNumero, PreguntaPunto, Progreso, RetroOF, Teo, barajar, cuad, num, texCuad, useRonda, vertice } from "../../../funcion-cuadratica/piezas/comun/parabolas.jsx";
export { Objeto };

/* Colores del plan §6 (sobre fondo oscuro) y sus versiones para la hoja clara. */
export const GC = { lin: "#4FC9E0", cuad: "#B9A4FF", h: "#F592CF", cte: "#F2C14E", bien: "#4FC2B2", mal: "#F28B6A" };
export const GH = { lin: "#0b7d93", cuad: "#6b4fd8", cuadFondo: "rgba(185,164,255,.45)", h: "#b3277f", cte: "#9a6b00", tinta: "#1c2a5c", tenue: "#565C66" };

/* ─── Números con π ─── */
const PI = Math.PI;
/** Lee una medida escrita: «12,57», «12.57», «4π», «4pi», «4 π», «π», «3/2π», «2/3 π», «1.000».
 *  Devuelve { valor, conPi } o null si no se entiende. */
export function leerMedida(texto) {
  let t = String(texto ?? "").trim().toLowerCase().replace(/\s+/g, "").replace(/−/g, "-").replace(/pi/g, "π").replace(/·|\*|x(?=π)/g, "");
  if (!t) return null;
  t = t.replace(/(m³|m²|m3|m2|cm³|cm3|cm²|cm2|cm|m|l|litros?)$/u, "");
  const conPi = t.includes("π");
  const sinPi = t.replace("π", "");
  if ((t.match(/π/g) ?? []).length > 1) return null;
  let base;
  if (sinPi === "" || sinPi === "-") base = sinPi === "-" ? -1 : 1;
  else {
    let s = sinPi;
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ""); // 1.000 = mil (punto de miles)
    s = s.replace(",", ".");
    const fr = s.match(/^(-?\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/);
    if (fr) { const d = Number(fr[2]); if (!d) return null; base = Number(fr[1]) / d; }
    else if (/^-?\d+(\.\d+)?$/.test(s) || /^-?\.\d+$/.test(s)) base = Number(s);
    else return null;
  }
  if (!Number.isFinite(base)) return null;
  return { valor: conPi ? base * PI : base, conPi };
}
/** ¿a y b son la misma medida, salvo el redondeo (π ≈ 3,14 o dos decimales)? */
export const mismaMedida = (a, b) => Math.abs(a - b) <= Math.max(0.006 * Math.abs(b), 0.011);
/** Escribe un número a la colombiana: coma decimal, punto de miles, máximo 2 decimales. */
export function verMedida(v) {
  const r = Math.round(v * 100) / 100;
  const [e, d] = Math.abs(r).toFixed(2).replace(/\.?0+$/, "").split(".");
  const ent = e.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${r < 0 ? "−" : ""}${ent}${d ? "," + d : ""}`;
}
/** Cómo se dice la medida exacta: «25π ≈ 78,54». */
export const verPi = (coef) => `${coef === 1 ? "" : verMedida(coef)}π ≈ ${verMedida(coef * PI)}`;

export const CSS_GM = `
.gm-unidades { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.gm-unidades > span { font: 600 12px/1.2 "Geist Mono", monospace; letter-spacing: .08em; text-transform: uppercase; color: #B6BBC5; margin-right: 2px; }
.gm-unidad { min-width: 58px; min-height: 44px; padding: 0 10px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #1B1E24; color: #F4F5F7;
  font: 700 18px/1 "Geist Mono", monospace; cursor: pointer; touch-action: manipulation; }
.gm-unidad[aria-pressed="true"] { border-color: #6F86FF; background: rgba(111,134,255,.22); box-shadow: 0 0 0 2px #6F86FF inset; }
.gm-unidad[aria-pressed="true"]::before { content: "● "; font-size: 11px; vertical-align: 2px; color: #C9D2FF; }
.gm-unidad:disabled { opacity: .6; cursor: default; }
.gm-unidad:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.gm-lamina { position: relative; padding: 8px 8px 6px; border-radius: 14px; background: #F6F1E7; color: ${GH.tinta}; box-shadow: 0 10px 24px rgba(0,0,0,.35); border: 1px solid #d9cfbd;
  background-image: linear-gradient(rgba(111,134,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(111,134,255,.08) 1px, transparent 1px); background-size: 16px 16px; }
.gm-lamina .of-rotulo { color: ${GH.tenue}; margin: 0 4px 2px; }
.gm-lamina svg { display: block; width: 100%; height: auto; overflow: visible; }
.gm-lamina svg text { font-family: "Geist Mono", ui-monospace, monospace; font-weight: 700; }
.gm-lamina .katex { color: ${GH.tinta}; }
.gm-pie { margin: 4px 4px 0; font: 600 13.5px/1.35 Geist, Inter, sans-serif; color: ${GH.tenue}; }
.gm-cuadrito { animation: gm-aparece 260ms cubic-bezier(.3,.9,.4,1) both; transform-box: fill-box; transform-origin: center; }
@keyframes gm-aparece { from { opacity: 0; transform: scale(.4); } }
.gm-recorre { stroke-dasharray: var(--L) var(--L); stroke-dashoffset: var(--L); animation: gm-recorre 1300ms ease-in-out forwards; }
@keyframes gm-recorre { to { stroke-dashoffset: 0; } }
.gm-desliza { transition: transform 1100ms cubic-bezier(.45,.05,.3,1); }
.gm-capa { animation: gm-cae 520ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes gm-cae { from { opacity: 0; transform: translateY(-26px); } }
.gm-desenrolla { transition: transform 1100ms cubic-bezier(.45,.05,.3,1), opacity 500ms; transform-box: fill-box; transform-origin: left center; }
.gm-late { animation: gm-late 900ms ease-in-out 2; transform-box: fill-box; transform-origin: center; }
@keyframes gm-late { 50% { transform: scale(1.12); } }
.gm-escena-obj { filter: drop-shadow(0 8px 14px rgba(0,0,0,.45)); }
@media (prefers-reduced-motion: reduce) {
  .gm-cuadrito, .gm-capa, .gm-late { animation: none; } .gm-recorre { animation: none; stroke-dashoffset: 0; }
  .gm-desliza, .gm-desenrolla { transition: none; }
}
`;

/* ─── La hoja clara de las figuras ─── */
export function Lamina({ rotulo, pie, children, etiqueta }) {
  return (
    <div className="gm-lamina of-cae" data-lamina role="img" aria-label={etiqueta}>
      {rotulo && <p className="of-rotulo">{rotulo}</p>}
      {children}
      {pie && <p className="gm-pie">{pie}</p>}
    </div>
  );
}

const fmt = (v) => verMedida(v);
function Rotulo({ x, y, children, color = GH.tinta, ancla = "middle", tam = 15 }) {
  return (
    <text x={x} y={y} textAnchor={ancla} dominantBaseline="middle" fontSize={tam} fill={color} paintOrder="stroke" stroke="#F6F1E7" strokeWidth={4} strokeLinejoin="round">{children}</text>
  );
}
function Angulo({ x, y, dir = 1, tam = 9 }) {
  return <path d={`M${x + dir * tam} ${y} V${y - tam} H${x}`} fill="none" stroke={GH.h} strokeWidth={1.5} />;
}

/*
 * Rectángulo b × h. cuadritos: pinta los cuadritos de 1 × 1 uno a uno (área).
 * borde: recorre el borde (perímetro). unidad: «m» (rótulos «8 m»).
 */
export function FiguraRect({ b, h, cuadritos = false, borde = false, unidad = "m", ancho = 300, alto = 170, rotulos = true }) {
  const M = 30;
  const u = Math.min((ancho - 2 * M) / b, (alto - 2 * M) / h);
  const W = b * u, H = h * u;
  const x0 = (ancho - W) / 2, y0 = (alto - H) / 2 + 4;
  const celdas = [];
  if (cuadritos) for (let j = 0; j < h; j++) for (let i = 0; i < b; i++) celdas.push([i, j]);
  const L = 2 * (W + H);
  return (
    <svg viewBox={`0 0 ${ancho} ${alto}`} aria-hidden="true">
      <rect x={x0} y={y0} width={W} height={H} fill="#fff" stroke={GH.tinta} strokeWidth={2} />
      {celdas.map(([i, j], k) => (
        <rect key={i + "-" + j} className="gm-cuadrito" style={{ animationDelay: `${Math.min(k * (900 / celdas.length), 40 * k)}ms` }}
          x={x0 + i * u + 1.5} y={y0 + j * u + 1.5} width={u - 3} height={u - 3} rx={2} fill={GH.cuadFondo} stroke={GH.cuad} strokeWidth={1} />
      ))}
      {borde && <rect className="gm-recorre" style={{ "--L": L }} x={x0} y={y0} width={W} height={H} fill="none" stroke={GH.lin} strokeWidth={6} strokeLinejoin="round" />}
      {rotulos && <>
        <Rotulo x={x0 + W / 2} y={y0 + H + 14} color={GH.lin}>{`b = ${fmt(b)} ${unidad}`}</Rotulo>
        <Rotulo x={x0 - 8} y={y0 + H / 2} color={GH.h} ancla="end">{`${fmt(h)} ${unidad}`}</Rotulo>
      </>}
    </svg>
  );
}

/*
 * Paralelogramo de base b, altura h y lado inclinado `lado`.
 * desliza: el triángulo de la izquierda viaja b a la derecha (queda el rectángulo b × h).
 * marcaLado: resalta el lado inclinado (para la retro de «base por lado»).
 */
export function FiguraPara({ b, h, lado, desliza = false, marcaLado = false, unidad = "m", ancho = 300, alto = 170 }) {
  const s = Math.sqrt(Math.max(lado * lado - h * h, 0));
  const M = 28;
  const u = Math.min((ancho - 2 * M - 56) / (b + s), (alto - 2 * M) / h);
  const W = (b + s) * u;
  const x0 = (ancho - W) / 2 + 26, yB = (alto + h * u) / 2 + 2, yT = yB - h * u;
  const P = (x, y) => `${(x0 + x * u).toFixed(1)},${y.toFixed(1)}`;
  const tri = `${P(0, yB)} ${P(s, yB)} ${P(s, yT)}`;
  const resto = `${P(s, yB)} ${P(b, yB)} ${P(b + s, yT)} ${P(s, yT)}`;
  return (
    <svg viewBox={`0 0 ${ancho} ${alto}`} aria-hidden="true">
      <polygon points={`${P(0, yB)} ${P(b, yB)} ${P(b + s, yT)} ${P(s, yT)}`} fill="none" stroke={GH.tenue} strokeWidth={1} strokeDasharray="3 4" opacity={desliza ? 1 : 0} />
      <polygon points={resto} fill="rgba(185,164,255,.35)" stroke={GH.tinta} strokeWidth={2} strokeLinejoin="round" />
      <g className="gm-desliza" style={{ transform: desliza ? `translateX(${b * u}px)` : "none" }}>
        <polygon points={tri} fill="rgba(185,164,255,.6)" stroke={GH.tinta} strokeWidth={2} strokeLinejoin="round" />
      </g>
      <line x1={x0 + s * u} y1={yT} x2={x0 + s * u} y2={yB} stroke={GH.h} strokeWidth={2.5} strokeDasharray="6 4" />
      <Angulo x={x0 + s * u} y={yB} />
      <Rotulo x={x0 + s * u + 8} y={(yT + yB) / 2} color={GH.h} ancla="start">{`h = ${fmt(h)} ${unidad}`}</Rotulo>
      <Rotulo x={x0 + (s + b / 2) * u} y={yB + 14} color={GH.lin}>{`b = ${fmt(b)} ${unidad}`}</Rotulo>
      {!desliza && <Rotulo x={x0 + (s * u) / 2 - 6} y={(yT + yB) / 2 - 14} color={marcaLado ? "#b0402a" : GH.tenue} ancla="end">{`lado ${fmt(lado)} ${unidad}`}</Rotulo>}
      {marcaLado && !desliza && <line x1={x0} y1={yB} x2={x0 + s * u} y2={yT} stroke="#b0402a" strokeWidth={5} strokeLinecap="round" opacity={0.75} />}
    </svg>
  );
}

/*
 * Círculo de radio r. medida: "r" (rotula el radio) o "d" (rotula el diámetro).
 * area: rellena el disco · borde: recorre la circunferencia.
 */
export function FiguraCirc({ r, medida = "r", area = false, borde = false, unidad = "m", ancho = 300, alto = 170 }) {
  const R = (alto - 40) / 2;
  const cx = ancho / 2, cy = alto / 2;
  const L = 2 * PI * R;
  return (
    <svg viewBox={`0 0 ${ancho} ${alto}`} aria-hidden="true">
      <circle cx={cx} cy={cy} r={R} fill={area ? GH.cuadFondo : "#fff"} stroke={GH.tinta} strokeWidth={2} style={{ transition: "fill 600ms" }} />
      {borde && <circle className="gm-recorre" style={{ "--L": L }} cx={cx} cy={cy} r={R} fill="none" stroke={GH.lin} strokeWidth={6} transform={`rotate(-90 ${cx} ${cy})`} />}
      <circle cx={cx} cy={cy} r={3.5} fill={GH.tinta} />
      {medida === "r" ? (
        <>
          <line x1={cx} y1={cy} x2={cx + R} y2={cy} stroke={GH.lin} strokeWidth={3} />
          <Rotulo x={cx + R / 2} y={cy + 14} color={GH.lin} tam={12}>{`r = ${fmt(r)} ${unidad}`}</Rotulo>
        </>
      ) : (
        <>
          <line x1={cx - R} y1={cy} x2={cx + R} y2={cy} stroke={GH.lin} strokeWidth={3} />
          <Rotulo x={cx} y={cy - 12} color={GH.lin}>{`d = ${fmt(2 * r)} ${unidad}`}</Rotulo>
        </>
      )}
    </svg>
  );
}

/*
 * Paralelepípedo de l × a × h cubitos. capas: cuántas capas se ven (0..h); cada capa cae.
 * soloBase: pinta la base en violeta (área de la base). Dibujo isométrico exacto: un
 * cubito por unidad, de atrás hacia adelante.
 */
export function Caja3D({ l, a, h, capas = h, soloBase = false, ancho = 300, alto = 190, rotulos = true, unidad = "" }) {
  const k = Math.min((ancho - 40) / (l + a * 0.6), (alto - 30) / (h + a * 0.45));
  const dx = 0.6 * k, dy = 0.45 * k;
  const x0 = (ancho - (l * k + a * dx)) / 2;
  const yBase = alto - 22;
  const cubo = (i, j, z) => {
    const x = x0 + i * k + j * dx, y = yBase - z * k - j * dy;
    const f = `M${x},${y} h${k} v${-k} h${-k}z`;
    const t = `M${x},${y - k} l${dx},${-dy} h${k} l${-dx},${dy}z`;
    const s = `M${x + k},${y} l${dx},${-dy} v${-k} l${-dx},${dy}z`;
    return { f, t, s };
  };
  const capasVis = [];
  for (let z = 0; z < capas; z++) {
    const c = [];
    for (let j = a - 1; j >= 0; j--) for (let i = 0; i < l; i++) {
      const { f, t, s } = cubo(i, j, z);
      c.push(<g key={`${i}-${j}`}><path d={s} fill="#9fb0e8" stroke={GH.tinta} strokeWidth={1} /><path d={t} fill="#dfe5fb" stroke={GH.tinta} strokeWidth={1} /><path d={f} fill="#c3cdf5" stroke={GH.tinta} strokeWidth={1} /></g>);
    }
    capasVis.push(<g key={z} className="gm-capa" style={{ animationDelay: `${z * 260}ms` }}>{c}</g>);
  }
  /* contorno de la caja completa (a guiones) para ver lo que falta por llenar */
  const X = (i, j) => x0 + i * k + j * dx, Y = (j, z) => yBase - z * k - j * dy;
  const contorno = [
    [X(0, 0), Y(0, 0), X(l, 0), Y(0, 0)], [X(l, 0), Y(0, 0), X(l, a), Y(a, 0)], [X(0, 0), Y(0, h), X(l, 0), Y(0, h)],
    [X(0, 0), Y(0, 0), X(0, 0), Y(0, h)], [X(l, 0), Y(0, 0), X(l, 0), Y(0, h)], [X(l, a), Y(a, 0), X(l, a), Y(a, h)],
    [X(0, 0), Y(0, h), X(0, a), Y(a, h)], [X(l, 0), Y(0, h), X(l, a), Y(a, h)], [X(0, a), Y(a, h), X(l, a), Y(a, h)],
  ];
  const base = `M${X(0, 0)},${Y(0, 0)} L${X(l, 0)},${Y(0, 0)} L${X(l, a)},${Y(a, 0)} L${X(0, a)},${Y(a, 0)}z`;
  const u = unidad ? ` ${unidad}` : "";
  return (
    <svg viewBox={`0 0 ${ancho} ${alto}`} aria-hidden="true">
      {soloBase && <path d={base} fill={GH.cuadFondo} stroke={GH.cuad} strokeWidth={2} />}
      {capasVis}
      {contorno.map(([x1, y1, x2, y2], n) => <line key={n} x1={x1} y1={y1} x2={x2} y2={y2} stroke={GH.tinta} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.7} />)}
      {rotulos && <>
        <Rotulo x={X(l / 2, 0)} y={Y(0, 0) + 13} color={GH.lin}>{`${l}${u}`}</Rotulo>
        <Rotulo x={X(l, a / 2) + 8} y={Y(a / 2, 0) + 4} color={GH.lin} ancla="start">{`${a}${u}`}</Rotulo>
        <Rotulo x={X(0, 0) - 7} y={Y(0, h / 2)} color={GH.h} ancla="end">{`${h}${u}`}</Rotulo>
      </>}
    </svg>
  );
}

/*
 * Cilindro de radio r y altura h (en las unidades dadas). conEtiqueta: deja espacio debajo
 * para la etiqueta desenrollada, A ESCALA (base 2πr, altura h); desenrolla: la etiqueta
 * sale de izquierda a derecha. llenar: 0..1 del volumen pintado en violeta; capas: rayas
 * de los círculos apilados.
 */
export function Cilindro({ r, h, unidad = "cm", rotuloH = null, conEtiqueta = false, desenrolla = false, llenar = 0, capas = 0, ancho = 300, alto = 190 }) {
  const escala = conEtiqueta ? Math.min(270 / (2 * PI * r), 70 / h, 95 / r) : Math.min(70 / r, (alto - 50) / h, 95 / r);
  const R = r * escala, H = h * escala, e = R * 0.32;
  const cx = ancho / 2 + (conEtiqueta ? 0 : 24), yT = conEtiqueta ? e + 22 : (alto - H) / 2 + 4, yB = yT + H;
  const yE = yB + e + 18, anchoEt = 2 * PI * R, xE = (ancho - anchoEt) / 2;
  const altoT = conEtiqueta ? yE + H + 34 : alto;
  const lleno = H * llenar;
  const rayas = []; for (let q = 1; q < capas; q++) rayas.push(yB - (H * q) / capas);
  return (
    <svg viewBox={`0 0 ${ancho} ${altoT}`} aria-hidden="true">
      <path d={`M${cx - R},${yT} V${yB} A${R},${e} 0 0 0 ${cx + R},${yB} V${yT}`} fill="#fff" stroke={GH.tinta} strokeWidth={2} />
      {conEtiqueta && <path d={`M${cx - R},${yT} V${yB} A${R},${e} 0 0 0 ${cx + R},${yB} V${yT} A${R},${e} 0 0 1 ${cx - R},${yT}`} fill={desenrolla ? "#fff" : "rgba(185,164,255,.4)"} stroke={GH.tinta} strokeWidth={2} style={{ transition: "fill 700ms" }} />}
      {llenar > 0 && <path d={`M${cx - R},${yB - lleno} V${yB} A${R},${e} 0 0 0 ${cx + R},${yB} V${yB - lleno} A${R},${e} 0 0 1 ${cx - R},${yB - lleno}`} fill={GH.cuadFondo} stroke={GH.cuad} strokeWidth={1.5} />}
      {rayas.map((y, n) => <path key={n} d={`M${cx - R},${y} A${R},${e} 0 0 0 ${cx + R},${y}`} fill="none" stroke={GH.cuad} strokeWidth={1.2} className="gm-capa" style={{ animationDelay: `${n * 120}ms` }} />)}
      <ellipse cx={cx} cy={yT} rx={R} ry={e} fill="#eef1fb" stroke={GH.tinta} strokeWidth={2} />
      <line x1={cx} y1={yT} x2={cx + R} y2={yT} stroke={GH.lin} strokeWidth={3} />
      <circle cx={cx} cy={yT} r={3} fill={GH.tinta} />
      <Rotulo x={cx + R + 6} y={yT - 2} color={GH.lin} ancla="start" tam={13}>{`r = ${fmt(r)} ${unidad}`}</Rotulo>
      <line x1={cx - R - 10} y1={yT} x2={cx - R - 10} y2={yB} stroke={GH.h} strokeWidth={2} strokeDasharray="5 4" />
      <Rotulo x={cx - R - 14} y={(yT + yB) / 2} color={GH.h} ancla="end" tam={13}>{rotuloH ?? `h = ${fmt(h)} ${unidad}`}</Rotulo>
      {conEtiqueta && (
        <g className="gm-desenrolla" style={{ transform: desenrolla ? "scaleX(1)" : "scaleX(0.02)", opacity: desenrolla ? 1 : 0 }}>
          <rect x={xE} y={yE} width={anchoEt} height={H} fill="rgba(185,164,255,.4)" stroke={GH.cuad} strokeWidth={2} />
          <line x1={xE} y1={yE + H + 9} x2={xE + anchoEt} y2={yE + H + 9} stroke={GH.lin} strokeWidth={2.5} />
          <Rotulo x={xE + anchoEt / 2} y={yE + H + 23} color={GH.lin} tam={13}>{`2πr = ${fmt(2 * r)}π ${unidad}`}</Rotulo>
          <Rotulo x={xE + anchoEt / 2} y={yE + H / 2} color={GH.cuad} tam={13}>etiqueta desenrollada</Rotulo>
          <line x1={xE - 7} y1={yE} x2={xE - 7} y2={yE + H} stroke={GH.h} strokeWidth={2} strokeDasharray="5 4" />
        </g>
      )}
    </svg>
  );
}

/* ─── Una medida escrita con su unidad (M1) ─── */
const TECLAS_MEDIDA = [["π", "π", "Pi"], [",", ",", "Coma decimal"], ["/", "/", "Fracción"], ["⌫", null, "Borrar"]];

/**
 * pedida: el valor exacto (número) · coefPi: si la respuesta exacta es «coef · π», para
 *   mostrarla al ver la respuesta · unidad: la correcta · unidades: las que se ofrecen.
 * tipicos: [{ valor, retro, unidad? }] — un error del plan con su retro (≤ 15 palabras).
 * pistas: { unidad, pi3, radio, nada } — retros del tema para los casos de base.
 * onResuelta({ ok, respuesta, vio }) una sola vez (ok = al primer intento).
 */
export function PreguntaMedida({ pedida, coefPi = null, unidad, unidades = ["m", "m²", "m³"], tipicos = [], pistas = {}, retroBien, onResuelta, onFallo, onIntento, etiqueta = "Tu medida", placeholder = "número" }) {
  const [texto, setTexto] = useState("");
  const [uni, setUni] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function fallar(t) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: t }); }
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe el número; puedes usar π o decimales." }); return; }
    const m = leerMedida(texto);
    if (!m) { setRetro({ estado: "mal", texto: "No logro leerlo. Escribe así: 12,57 o 4π." }); return; }
    if (!uni && unidades.length) { setRetro({ estado: "mal", texto: "Falta la unidad: tócala debajo del número." }); return; }
    onIntento?.({ valor: m.valor, unidad: uni });
    const v = m.valor;
    for (const t of tipicos) if (mismaMedida(v, t.valor) && (!t.unidad || t.unidad === uni)) { fallar(t.retro); return; }
    if (mismaMedida(v, pedida)) {
      if (unidades.length && uni !== unidad) { fallar(pistas.unidad ?? `El número está bien; la unidad no. Va en ${unidad}.`); return; }
      setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." }); onResuelta?.({ ok: fallos === 0, respuesta: `${texto} ${uni ?? ""}`.trim(), vio: false }); return;
    }
    if (coefPi != null && mismaMedida(v, coefPi * 3)) { fallar(pistas.pi3 ?? "Con π = 3 queda muy lejos. Usa π o 3,14."); return; }
    if (pistas.radio && (mismaMedida(v, pedida * 4) || mismaMedida(v, pedida / 4))) { fallar(pistas.radio); return; }
    fallar(pistas.nada ?? "Ese no es el valor. Revisa la fórmula y los datos.");
  }
  function ver() {
    const t = coefPi != null ? `${coefPi === 1 ? "" : verMedida(coefPi)}π` : verMedida(pedida);
    setHecha(true); setTexto(t); setUni(unidad);
    setRetro({ estado: "bien", texto: `La respuesta: ${coefPi != null ? verPi(coefPi) : verMedida(pedida)} ${unidad}. ${retroBien ?? ""}`.trim() });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  return (
    <div className="of-entrada">
      <Campo texto={texto} setTexto={setTexto} hecha={hecha} retro={retro} etiqueta={etiqueta} placeholder={placeholder} teclas={TECLAS_MEDIDA} onEnter={comprobar} refCampo={ref} />
      {unidades.length > 0 && (
        <div className="gm-unidades" role="group" aria-label="La unidad">
          <span>Unidad</span>
          {unidades.map((u) => (
            <button key={u} type="button" className="gm-unidad" aria-pressed={uni === u} disabled={hecha} onClick={() => setUni(u)} data-unidad={u}>{u}</button>
          ))}
        </div>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}
