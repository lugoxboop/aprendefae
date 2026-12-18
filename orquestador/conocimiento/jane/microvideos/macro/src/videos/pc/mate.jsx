/*
 * Matemáticas en video (Precálculo): fórmulas KaTeX cuyos términos VIAJAN de su sitio al nuevo
 * (regla 3 de matemáticas, estilo Manim) y baldosas de álgebra con peso.
 * Colores por papel del término: temas/sistema-visual.md §4 (versión oscura, sobre pizarra oscura).
 */
import katex from "katex";
import "katex/dist/katex.min.css";
import G from "./geometria.json";
import { EST, texDe } from "./fichas.js";
import { TINTA } from "../../comun/base.jsx";
import { clamp01, lerp, rampa, sale, suave, rebote } from "../../comun/tiempo.js";

export const COL = { cuad: "#B9A4FF", lin: "#4FC9E0", cte: "#F2C14E", fac: "#F592CF", tinta: "#F4F5F7", tinta2: "#B6BBC5", error: "#F28B6A", bien: "#4FC2B2" };
export const SUP = { fondo: "#121418", tarjeta: "#1B1E24", hundido: "#262A32", borde: "#3A3F49" };

const CACHE = {};
export const K = (tex) => (CACHE[tex] ||= katex.renderToString(tex, { throwOnError: true, trust: true, strict: false }));
/* curva de la casa cubic-bezier(.3,.9,.4,1), aproximada: sale rápido y se asienta suave */
const casa = (p) => { p = clamp01(p); return 1 - Math.pow(1 - p, 2.6); };

/* tamaño con que se pinta un estado para caber en «ancho» */
export const tamDe = (est, ancho, tamMax) => Math.min(tamMax, (ancho / G.estados[est].W) * G.tam);
function lugar(est, k, cx, cy, tam) {
  const g = G.estados[est], s = tam / G.tam;
  return { x: cx - (g.W * s) / 2 + g.f[k].x * s, y: cy - (g.H * s) / 2 + g.f[k].y * s };
}

function Ficha({ f, x, y, tam, op = 1, esc = 1, color, brillo = 0, tachar = 0 }) {
  if (op <= 0.001) return null;
  const c = color || COL[f.rol] || COL.tinta;
  const halo = brillo > 0 ? `0 0 ${18 * brillo}px ${c}, 0 0 ${40 * brillo}px ${c}` : "none";
  return (
    <div style={{ position: "absolute", left: x, top: y, fontSize: tam, lineHeight: 1.2, whiteSpace: "nowrap", color: c, opacity: op,
      transform: `scale(${esc})`, transformOrigin: "50% 60%", textShadow: halo }}>
      <span dangerouslySetInnerHTML={{ __html: K(`\\htmlClass{tk}{${texDe(f)}}`) }} />
      {tachar > 0 && <div style={{ position: "absolute", left: -6, top: "52%", height: tam * 0.07, width: `calc(${100 * tachar}% + 12px)`, background: COL.error, borderRadius: 6, transform: "rotate(-8deg)" }} />}
    </div>
  );
}

/*
 * Una línea de fórmula que pasa por varios estados.
 * pasos = [{ t0, est, dur?, hacia?: {k: kDestino} }]; el primero puede traer `nace: {k: {x, y}}`
 * (cada ficha sale de ese punto del cuadro: de lo concreto al símbolo) o `entra: true` (escalonado).
 * brillo(k, t) → 0..1 para iluminar una ficha; color(k) para pisar el color (error).
 * sale_ = momento en que toda la línea se va.
 */
export function Linea({ t, pasos, cx, cy, ancho = 900, tamMax = 92, brillo, color, tachar, op = 1 }) {
  if (op <= 0) return null;
  let i = -1;
  pasos.forEach((p, n) => { if (t >= p.t0) i = n; });
  if (i < 0) return null;
  const P = pasos[i], B = P.est, FB = EST[B];
  const dur = P.dur ?? 0.9;
  const tamB = tamDe(B, ancho, tamMax);
  const q = (t - P.t0) / dur;
  const out = [];
  const pinta = (f, x, y, tam, o = 1, e = 1) => out.push(<Ficha key={f.k + "-" + out.length} f={f} x={x} y={y} tam={tam} op={o * op} esc={e}
    brillo={brillo ? brillo(f.k, t) : 0} color={color ? color(f.k) : undefined} tachar={tachar ? tachar(f.k, t) : 0} />);
  if (i === 0) {
    FB.forEach((f, n) => {
      const L = lugar(B, f.k, cx, cy, tamB);
      const d = n * 0.08, p = casa((t - P.t0 - d) / Math.max(0.3, dur - 0.08 * FB.length));
      if (P.nace && P.nace[f.k]) {
        const o = P.nace[f.k];
        const xx = lerp(o.x, L.x, p), yy = lerp(o.y, L.y, p) - 120 * Math.sin(Math.PI * clamp01(p));
        pinta(f, xx, yy, tamB, clamp01(p * 4), lerp(0.5, 1, p));
      } else pinta(f, L.x, L.y + 30 * (1 - p), tamB, clamp01(p * 2), lerp(0.7, 1, rebote(p)));
    });
    return <>{out}</>;
  }
  const A = pasos[i - 1].est, FA = EST[A];
  const tamA = tamDe(A, ancho, tamMax);
  if (q >= 1) { FB.forEach((f) => { const L = lugar(B, f.k, cx, cy, tamB); pinta(f, L.x, L.y, tamB); }); return <>{out}</>; }
  const enA = new Set(FA.map((f) => f.k));
  const usados = new Set(FB.filter((f) => f.desde).map((f) => f.desde));
  const hacia = P.hacia || {};
  /* lo que se va: se funde con su destino, o se desvanece si de él nacen otras fichas */
  FA.forEach((f) => {
    if (FB.some((g) => g.k === f.k)) return;
    const LA = lugar(A, f.k, cx, cy, tamA);
    if (hacia[f.k]) {
      const LB = lugar(B, hacia[f.k], cx, cy, tamB), p = casa(q / 0.85);
      pinta(f, lerp(LA.x, LB.x, p), lerp(LA.y, LB.y, p) - 90 * Math.sin(Math.PI * clamp01(p)), lerp(tamA, tamB, p), 1 - rampa(q, 0.6, 0.3));
    } else if (usados.has(f.k)) pinta(f, LA.x, LA.y, tamA, 1 - rampa(q, 0, 0.25));
    else pinta(f, LA.x, LA.y + 30 * q, tamA, 1 - rampa(q, 0, 0.3));
  });
  FB.forEach((f, n) => {
    const LB = lugar(B, f.k, cx, cy, tamB);
    const d = Math.min(0.35, n * 0.04), p = casa((q - d) / (1 - d));
    let src = null;
    if (enA.has(f.k)) src = lugar(A, f.k, cx, cy, tamA);
    else if (f.desde && enA.has(f.desde)) src = lugar(A, f.desde, cx, cy, tamA);
    if (src) {
      const arco = enA.has(f.k) ? 0 : 110;
      pinta(f, lerp(src.x, LB.x, p), lerp(src.y, LB.y, p) - arco * Math.sin(Math.PI * clamp01(p)), lerp(tamA, tamB, p), enA.has(f.k) ? 1 : clamp01(p * 3));
    } else pinta(f, LB.x, LB.y, tamB, clamp01((q - 0.35) * 3), lerp(0.6, 1, rebote(clamp01((q - 0.35) * 2))));
  });
  return <>{out}</>;
}

/* fórmula fija (una sola pieza KaTeX), centrada en (x, y) */
export function Tex({ x, y, tex, tam = 64, p = 1, color = COL.tinta, giro = 0, halo }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${rebote(Math.min(1, p))}) rotate(${giro}deg)`, opacity: Math.min(1, p * 3),
      fontSize: tam, lineHeight: 1.2, whiteSpace: "nowrap", color, textShadow: halo ? `0 0 18px ${halo}` : "none" }}>
      <span dangerouslySetInnerHTML={{ __html: K(tex) }} />
    </div>
  );
}
/* \htmlClass por papel → color: en el video los colores se ponen con \textcolor sobre la pizarra oscura */
export const c = (rol, tex) => `\\textcolor{${COL[rol]}}{${tex}}`;

/* Pizarra oscura con cuadrícula (sistema visual §1), colgada en la pared con sombra */
export function Pizarra({ x, y, w, h, p = 1, children, marco = SUP.borde }) {
  if (p <= 0) return null;
  const e = rebote(Math.min(1, p));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `scale(${e})`, transformOrigin: "50% 0%" }}>
      <div style={{ position: "absolute", left: w * 0.18, top: -54, width: 8, height: 58, background: TINTA }} />
      <div style={{ position: "absolute", left: w * 0.82, top: -54, width: 8, height: 58, background: TINTA }} />
      <div style={{ position: "absolute", inset: 0, background: SUP.tarjeta, border: `6px solid ${marco}`, borderRadius: 30, boxShadow: "0 22px 0 rgba(30,18,10,.32), 0 30px 50px rgba(30,18,10,.35)",
        backgroundImage: "linear-gradient(rgba(244,245,247,.06) 2px, transparent 2px), linear-gradient(90deg, rgba(244,245,247,.06) 2px, transparent 2px)", backgroundSize: "48px 48px", overflow: "hidden" }} />
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
}

/* ── Baldosas de álgebra: x² (cuadrado), x (tira), 1 (cuadrito) ── */
export const BX = 200, BU = 56;
const MEDIDA = { Q: [BX, BX], L: [BU, BX], U: [BU, BU] };
const ROL_B = { Q: "cuad", L: "lin", U: "cte" };
export function Baldosa({ tipo, x, y, giro = 0, alza = 0, op = 1, brillo = 0, borde }) {
  if (op <= 0) return null;
  const [w, h] = MEDIDA[tipo];
  const col = COL[ROL_B[tipo]];
  return (
    <>
      {/* sombra en el piso: se achica cuando la baldosa sube */}
      <div style={{ position: "absolute", left: x + 10 + alza * 0.25, top: y + 14 + alza * 0.5, width: w, height: h, borderRadius: 10, background: `rgba(30,18,10,${0.3 * op * (1 - Math.min(0.6, alza / 300))})`,
        filter: `blur(${4 + alza / 20}px)`, transform: `rotate(${giro}deg) scale(${1 - Math.min(0.25, alza / 800)})` }} />
      <div style={{ position: "absolute", left: x, top: y - alza, width: w, height: h, opacity: op, transform: `rotate(${giro}deg)`, borderRadius: 10,
        background: `linear-gradient(145deg, ${col} 0%, ${col} 62%, rgba(0,0,0,.18) 100%), ${col}`, border: `5px solid ${borde || TINTA}`,
        boxShadow: `inset 6px 6px 0 rgba(255,255,255,.35), inset -6px -6px 0 rgba(0,0,0,.18)${brillo ? `, 0 0 ${30 * brillo}px ${col}` : ""}` }} />
    </>
  );
}

/*
 * Trayecto de una baldosa: claves [{a, b, x, y, g}] (sale en a, llega en b) con arco, y alza (px) para la sombra.
 * Antes de la primera clave está en `ini`.
 */
export function trayecto(t, ini, claves, arco = 140) {
  let est = ini;
  for (const m of claves) {
    if (t >= m.b) { est = { ...est, ...m }; continue; }
    if (t > m.a) {
      const p = (t - m.a) / (m.b - m.a), q = suave(p);
      const h = (m.arco ?? arco) * Math.sin(Math.PI * p);
      return { x: lerp(est.x, m.x, q), y: lerp(est.y, m.y, q), g: lerp(est.g || 0, m.g ?? est.g ?? 0, q), alza: h, op: m.op != null ? lerp(est.op ?? 1, m.op, q) : est.op ?? 1 };
    }
    break;
  }
  return { x: est.x, y: est.y, g: est.g || 0, alza: 0, op: est.op ?? 1 };
}

/* medida en el piso: barra con topes y su fórmula (horizontal o vertical) */
export function Medida({ x, y, largo, vertical = false, tex, p = 1, tam = 62 }) {
  if (p <= 0) return null;
  const e = sale(Math.min(1, p));
  const L = largo * e;
  const linea = vertical
    ? <div style={{ position: "absolute", left: x - 3, top: y + (largo - L) / 2, width: 6, height: L, background: COL.tinta, borderRadius: 3, boxShadow: "0 0 0 3px rgba(18,20,24,.7)" }} />
    : <div style={{ position: "absolute", left: x + (largo - L) / 2, top: y - 3, width: L, height: 6, background: COL.tinta, borderRadius: 3, boxShadow: "0 0 0 3px rgba(18,20,24,.7)" }} />;
  const cx = vertical ? x - 18 : x + largo / 2, cy = vertical ? y + largo / 2 : y - 18;
  return (<>
    {linea}
    <div style={{ position: "absolute", left: vertical ? x - 46 : cx, top: cy, transform: vertical ? `translate(-50%, -50%) rotate(-90deg) scale(${rebote(Math.min(1, p))})` : `translate(-50%, -100%) scale(${rebote(Math.min(1, p))})`, transformOrigin: vertical ? "50% 50%" : "50% 100%",
      fontSize: tam, lineHeight: 1.2, whiteSpace: "nowrap", color: COL.tinta, background: "rgba(18,20,24,.92)", border: `4px solid ${SUP.borde}`, borderRadius: 16, padding: "0 14px", opacity: Math.min(1, p * 3) }}>
      <span dangerouslySetInnerHTML={{ __html: K(tex) }} />
    </div>
  </>);
}

/* sello de devolución (✓ correcto en verde azulado, ✗ error en coral): siempre con ícono y texto */
export function Sello({ x, y, bien, txt, p = 1, tam = 46, giro = -3 }) {
  if (p <= 0) return null;
  const col = bien ? COL.bien : COL.error;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${rebote(Math.min(1, p))}) rotate(${giro}deg)`, opacity: Math.min(1, p * 3), whiteSpace: "nowrap",
      fontFamily: "Sora", fontWeight: 800, fontSize: tam, color: "#121418", background: col, border: `6px solid ${TINTA}`, borderRadius: 20, padding: "4px 22px 8px", boxShadow: "0 8px 0 rgba(30,18,10,.3)" }}>
      {bien ? "✓ " : "✗ "}{txt}
    </div>
  );
}
