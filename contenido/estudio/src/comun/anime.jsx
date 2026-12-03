/*
 * Kit «anime» (3-dic-2026), sacado de empanada-saiyajin para la serie de episodios: líneas de
 * velocidad, aura de transformación, rastreador sobre el ojo, lectura HUD, onomatopeyas, cuadro de
 * impacto en negativo y Toby con el pelo en puntas (Disfraz «puntas»).
 */
import { AbsoluteFill } from "remotion";
import { Mascota, TINTA } from "./base.jsx";
import { sale, rebote } from "./tiempo.js";
import { SombraPro, Texto3D, azar } from "./pro.jsx";
import { Disfraz } from "./explica.jsx";

export const ORO = "#FFD23F", SCOUT = "#38F28A", ROJO = "#E8333B";
const TOBY = "perro";

/* líneas de velocidad de manga: rayos desde un centro, temblando cuadro a cuadro */
export function Velocidad({ t, cx = 540, cy = 900, color = "rgba(255,255,255,.55)", n = 44, fondo = "#1A1240", hueco = 260 }) {
  const f = Math.floor(t * 12);
  return (
    <AbsoluteFill style={{ background: fondo, overflow: "hidden" }}>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: n }, (_, k) => {
          const a = (k / n) * Math.PI * 2 + azar(k + f * 0.37) * 0.08;
          const r0 = hueco + azar(k * 3 + f) * 180, r1 = 1500;
          const w = 4 + azar(k * 7 + f) * 18;
          const dx = Math.cos(a), dy = Math.sin(a), nx = -dy * w, ny = dx * w;
          return <path key={k} d={`M${cx + dx * r0} ${cy + dy * r0} L${cx + dx * r1 + nx} ${cy + dy * r1 + ny} L${cx + dx * r1 - nx} ${cy + dy * r1 - ny} Z`} fill={color} />;
        })}
      </svg>
    </AbsoluteFill>
  );
}

/* aura de transformación: llamas doradas que laten detrás de la mascota */
export function Aura({ x, y, h, t, p = 1, color = ORO }) {
  if (p <= 0) return null;
  const w = h * 1.25, alto = h * 1.45;
  const llama = (k, esc, op) => {
    const n = 9, pts = [];
    for (let i = 0; i <= n * 2; i++) {
      const a = Math.PI + (i / (n * 2)) * Math.PI;
      const pico = i % 2 === 0 ? 1 + 0.28 * Math.sin(t * 14 + i * 1.7 + k) : 0.78;
      const rx = (w / 2) * esc * (i % 2 === 0 ? 0.9 : 1), ry = alto * esc * pico;
      pts.push(`${w / 2 + Math.cos(a) * rx} ${alto + Math.sin(a) * ry}`);
    }
    return <path key={k} d={`M${pts.join(" L")} Z`} fill={color} opacity={op} />;
  };
  return (
    <svg width={w} height={alto} style={{ position: "absolute", left: x - w / 2, top: y - alto + h * 0.05, overflow: "visible", opacity: p, filter: `blur(${2 + 2 * Math.sin(t * 20)}px) drop-shadow(0 0 40px ${color})`, transform: `scale(${0.9 + 0.1 * p + 0.02 * Math.sin(t * 25)})`, transformOrigin: "50% 100%" }}>
      {llama(0, 1, 0.35)}{llama(2, 0.82, 0.5)}{llama(4, 0.62, 0.7)}
    </svg>
  );
}

/* el rastreador de felicidad sobre el ojo (lente verde + auricular) */
export function Rastreador({ x, y, h, t, p = 1, roto = 0 }) {
  if (p <= 0) return null;
  const lx = x + h * 0.14, ly = y - h * 0.7, lw = h * 0.3, lh = h * 0.2;
  return (
    <div style={{ position: "absolute", left: lx - lw / 2, top: ly - lh / 2, width: lw, height: lh, opacity: p, transform: `translateX(${(1 - sale(p)) * 120}px) rotate(${-6 + roto * 18}deg)` }}>
      <div style={{ position: "absolute", left: -h * 0.12, top: lh * 0.3, width: h * 0.16, height: lh * 0.5, background: "#C9CED8", border: `6px solid ${TINTA}`, borderRadius: 10 }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "14px 30px 30px 14px", border: `7px solid ${TINTA}`, background: `linear-gradient(135deg, rgba(56,242,138,${0.75 - 0.4 * roto}), rgba(20,140,80,.6))`, boxShadow: `0 0 ${30 + 10 * Math.sin(t * 8)}px rgba(56,242,138,.8)`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "15%", top: "18%", width: "30%", height: "20%", background: "rgba(255,255,255,.55)", borderRadius: 8 }} />
        {roto > 0 && <svg width="100%" height="100%" viewBox="0 0 100 60" style={{ position: "absolute", inset: 0 }}><path d="M50 0 L44 22 L58 30 L40 60 M58 30 L90 40 M44 22 L10 14" stroke="#fff" strokeWidth="4" fill="none" /></svg>}
      </div>
    </div>
  );
}

/* lectura del rastreador, en grande, estilo HUD */
export function Lectura({ x, y, valor, p = 1, t, roto = 0, etiqueta, texto }) {
  if (p <= 0) return null;
  const neg = valor < 0;
  const txt = texto ?? (valor >= 9000 ? "+9.000" : (neg ? "−" : "") + Math.abs(valor).toLocaleString("es-CO"));
  const col = neg ? ROJO : SCOUT;
  const tiembla = roto ? 10 * Math.sin(t * 90) : 0;
  return (
    <div style={{ position: "absolute", left: x - 400, top: y, width: 800, opacity: p, transform: `translateX(${tiembla}px) scale(${0.8 + 0.2 * rebote(p)})` }}>
      <div style={{ position: "relative", borderRadius: 30, border: `8px solid ${TINTA}`, background: "rgba(6,22,14,.88)", padding: "18px 30px 22px", boxShadow: `0 0 50px ${neg ? "rgba(232,51,59,.6)" : "rgba(56,242,138,.45)"}, 0 18px 0 rgba(0,0,0,.35)`, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(56,242,138,.08) 0 4px, transparent 4px 9px)" }} />
        <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 30, letterSpacing: 2, color: col, opacity: 0.9, whiteSpace: "nowrap" }}>{etiqueta || "NIVEL DE FELICIDAD"}</div>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 150, lineHeight: 1.05, color: col, textShadow: `0 0 24px ${col}`, fontVariantNumeric: "tabular-nums" }}>{txt}</div>
      </div>
    </div>
  );
}

/* onomatopeya de manga */
export function Onoma({ x, y, txt, p, giro = -10, color = "#fff", tam = 120 }) {
  if (p <= 0 || p >= 1) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${0.5 + 0.8 * sale(Math.min(1, p * 3))})`, opacity: p < 0.7 ? 1 : (1 - p) / 0.3 }}>
      <Texto3D tam={tam} color={color} lado={ROJO} prof={8}>{txt}</Texto3D>
    </div>
  );
}

/* cuadro de impacto: un fotograma en negativo, como en el anime */
export function Impacto({ t, t0, d = 0.1 }) {
  if (t < t0 || t > t0 + d) return null;
  return <AbsoluteFill style={{ backdropFilter: "invert(1) contrast(1.3)", WebkitBackdropFilter: "invert(1) contrast(1.3)" }} />;
}

export function TobyAnime({ x, y, h, t, oro = 1, cara = "feliz", aura = 0, scout = 0, roto = 0, extra = {} }) {
  return (
    <>
      <Aura x={x} y={y} h={h} t={t} p={aura} />
      <SombraPro x={x} y={y} w={h * 0.6} op={0.4} />
      <Mascota esp={TOBY} x={x} y={y} alto={h} t={t} cara={cara} {...extra} />
      <Disfraz tipo="puntas" x={x} y={y - h * 0.16} h={h} t={t} color={oro > 0.5 ? ORO : "#2A2233"} />
      <Rastreador x={x} y={y} h={h} t={t} p={scout} roto={roto} />
    </>
  );
}

