/*
 * empanada-saiyajin · «La empanada Saiyajin» — utilidad marginal decreciente en formato anime. Voz: Brian. 1-dic-2026.
 * Formato nuevo (Mateo, 1-dic): episodio de anime. Rótulo de episodio, líneas de velocidad, transformación con aura,
 * rastreador de felicidad sobre el ojo, cuadros de impacto en cada mordisco, el rastreador que revienta,
 * nombre de la «técnica» en franja diagonal y cierre «Mándaselo». Cifras de ejemplo; fuente: Gossen (1854).
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mascota, TINTA, CREMA, MANGO } from "../../comun/base.jsx";
import { Reel } from "../../comun/Reel.jsx";
import { crearTiempo, clamp01, lerp, suave, sale, rampa, rebote, pulso, FPS } from "../../comun/tiempo.js";
import { Logo, CORAL, VERDE, ARTE_MARCA } from "../../comun/marca.jsx";
import { Acabado, SombraPro, Polvo, Texto3D, Destello, MusicaPro, azar } from "../../comun/pro.jsx";
import { Disfraz } from "../../comun/explica.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.2, 0.25, 1.5, 0.15, 0.2, 0.25, 0.2], cola: 1.7, recorta: true, ritmo: 1.14 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro";
const ORO = "#FFD23F";
const SCOUT = "#38F28A";
const ROJO = "#E8333B";

/* ── piezas dibujadas ── */

/* líneas de velocidad de manga: rayos desde un centro, temblando cuadro a cuadro */
function Velocidad({ t, cx = 540, cy = 900, color = "rgba(255,255,255,.55)", n = 44, fondo = "#1A1240", hueco = 260 }) {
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

/* empanada colombiana: media luna dorada con repulgue */
function Empanada({ x, y, w = 200, giro = 0, brillo = 0, gris = 0, mordida = 0, op = 1 }) {
  const h = w * 0.62;
  return (
    <svg width={w} height={h} viewBox="0 0 200 124" style={{ position: "absolute", left: x - w / 2, top: y - h / 2, transform: `rotate(${giro}deg)`, overflow: "visible", opacity: op, filter: `${gris ? `grayscale(${gris}) brightness(${1 - 0.3 * gris})` : ""} ${brillo ? `drop-shadow(0 0 ${30 * brillo}px rgba(255,210,63,.95))` : ""} drop-shadow(0 10px 0 rgba(0,0,0,.25))` }}>
      <defs>
        <linearGradient id="emp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC94A" /><stop offset="1" stopColor="#D98A1E" /></linearGradient>
        <mask id={`mord${Math.round(mordida * 10)}`}>
          <rect width="200" height="124" fill="#fff" />
          {mordida > 0 && [0, 1, 2].map((k) => <circle key={k} cx={188 - k * 4} cy={40 + k * 22} r={18 + 26 * mordida} fill="#000" />)}
        </mask>
      </defs>
      <g mask={`url(#mord${Math.round(mordida * 10)})`}>
        <path d="M10 112 Q10 8 100 8 Q190 8 190 112 Z" fill="url(#emp)" stroke={TINTA} strokeWidth="7" strokeLinejoin="round" />
        <path d="M30 70 Q60 40 100 38" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="8" strokeLinecap="round" />
        {Array.from({ length: 11 }, (_, k) => {
          const a = Math.PI + (k / 10) * Math.PI, r = 88;
          return <circle key={k} cx={100 + Math.cos(a) * r} cy={112 + Math.sin(a) * r * 1.1 + 2} r="4" fill="#B06B12" />;
        }).slice(1, 10)}
        <path d="M10 112 L190 112" stroke={TINTA} strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* aura de transformación: llamas doradas que laten detrás de la mascota */
function Aura({ x, y, h, t, p = 1, color = ORO }) {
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
function Rastreador({ x, y, h, t, p = 1, roto = 0 }) {
  if (p <= 0) return null;
  const lx = x + h * 0.14, ly = y - h * 0.6, lw = h * 0.3, lh = h * 0.2;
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
function Lectura({ x, y, valor, p = 1, t, roto = 0, etiqueta }) {
  if (p <= 0) return null;
  const neg = valor < 0;
  const txt = valor >= 9000 ? "+9.000" : (neg ? "−" : "") + Math.abs(valor).toLocaleString("es-CO");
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
function Onoma({ x, y, txt, p, giro = -10, color = "#fff", tam = 120 }) {
  if (p <= 0 || p >= 1) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${giro}deg) scale(${0.5 + 0.8 * sale(Math.min(1, p * 3))})`, opacity: p < 0.7 ? 1 : (1 - p) / 0.3 }}>
      <Texto3D tam={tam} color={color} lado={ROJO} prof={8}>{txt}</Texto3D>
    </div>
  );
}

/* cuadro de impacto: un fotograma en negativo, como en el anime */
function Impacto({ t, t0, d = 0.1 }) {
  if (t < t0 || t > t0 + d) return null;
  return <AbsoluteFill style={{ backdropFilter: "invert(1) contrast(1.3)", WebkitBackdropFilter: "invert(1) contrast(1.3)" }} />;
}

function Mesa({ y = 1250, children }) {
  return (
    <>
      {children}
      <div style={{ position: "absolute", left: -40, right: -40, top: y, height: 46, background: "linear-gradient(#C2563A, #9C3E26)", borderTop: `8px solid ${TINTA}`, boxShadow: "0 18px 30px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: -40, right: -40, top: y + 46, height: 900, background: "repeating-linear-gradient(90deg, #6B2A1A 0 120px, #5A2214 120px 240px)" }} />
    </>
  );
}

/* pila de empanadas en la mesa; `quedan` baja con cada mordisco */
function Pila({ x, y, quedan = 20, w = 150 }) {
  const items = [];
  let k = 0;
  for (let fila = 0; fila < 5 && k < quedan; fila++) {
    const n = 5 - fila;
    for (let i = 0; i < n && k < quedan; i++, k++) items.push(<Empanada key={k} x={x + (i - (n - 1) / 2) * w * 0.82} y={y - fila * w * 0.42} w={w} giro={(azar(k) - 0.5) * 10} />);
  }
  return <>{items}</>;
}

function Toby({ x, y, h, t, oro = 1, cara = "feliz", aura = 0, scout = 0, roto = 0, extra = {} }) {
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

const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "transforma", desde: S(2) - 0.2, entra: "zoom" },
  { id: "pausa", desde: S(3) - 0.2, entra: "barrido" },
  { id: "lectura", desde: S(4) - 0.2, entra: "corte" },
  { id: "tecnica", desde: S(6) - 0.2, entra: "corte" },
  { id: "gossen", desde: S(7) - 0.25, entra: "barrido-izq" },
  { id: "cierre", desde: S(8) - 0.25, entra: "barrido" },
];

function PlanoGancho({ t }) {
  const ent = (k) => sale(rampa(t, 0.02 + k * 0.12, 0.35));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Velocidad t={t} cy={980} fondo="radial-gradient(circle at 50% 50%, #3B2A8C, #120C30)" color="rgba(255,255,255,.22)" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 262, display: "flex", justifyContent: "center", transform: `scale(${rebote(ent(0))}) rotate(-2deg)` }}>
        <div style={{ background: ROJO, border: `6px solid ${TINTA}`, borderRadius: 14, padding: "6px 22px", fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: "#fff", letterSpacing: 3 }}>EPISODIO 1 · MODO ANIME</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 350, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `scale(${1.15 - 0.15 * ent(0)})` }}>
        <Texto3D tam={92} color="#fff" lado="#5A2A9C">¿POR QUÉ LA 10.ª</Texto3D>
        <Texto3D tam={92} color={ORO} lado="#B07A0A">YA NO SABE IGUAL?</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 250 - 120, top: 640, width: 240, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: ORO, opacity: ent(1) }}>1.ª</div>
      <div style={{ position: "absolute", left: 830 - 120, top: 640, width: 240, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: "#9AA0B4", opacity: ent(2) }}>10.ª</div>
      <Empanada x={250} y={820} w={300 * ent(1)} brillo={0.7 + 0.3 * Math.sin(t * 6)} giro={-8 + 3 * Math.sin(t * 3)} />
      <Empanada x={830} y={830} w={300 * ent(2)} gris={0.9} giro={10} />
      {Array.from({ length: 6 }, (_, k) => {
        const a = t * 2 + k;
        return <div key={k} style={{ position: "absolute", left: 250 + Math.cos(a) * 190, top: 820 + Math.sin(a) * 110, fontSize: 40, opacity: ent(1) * (0.5 + 0.5 * Math.sin(t * 5 + k)) }}>✨</div>;
      })}
      <Toby x={540} y={1330} h={380} t={t} aura={0.7} cara="estrellas" extra={{ salto: 6 * Math.abs(Math.sin(t * 6)) }} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,210,63,.2)" vineta={0.55} />
    </AbsoluteFill>
  );
}

function PlanoTransforma({ t, t0 }) {
  const grita = W(2, "saiyajin", 0.6) - 0.15;
  const oro = t >= grita ? 1 : 0;
  const aura = sale(rampa(t, grita - 0.1, 0.5));
  const scout = rampa(t, W(2, "rastreador", 0.2) - 0.1, 0.4);
  const g = Math.max(0, t - grita);
  const temblor = t >= grita ? 22 * Math.exp(-g * 5) : 0;
  const s = lerp(1.0, 1.12, suave(rampa(t, t0, 4)));
  return (
    <AbsoluteFill style={{ overflow: "hidden", transform: `translate(${temblor * Math.sin(t * 80)}px, ${temblor * Math.cos(t * 63)}px)` }}>
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 60%" }}>
        {oro ? <Velocidad t={t} cy={900} fondo="radial-gradient(circle at 50% 55%, #FFB52E, #8A3A0A 70%)" color="rgba(255,240,180,.35)" hueco={320} />
          : <AbsoluteFill style={{ background: "linear-gradient(170deg, #2A1E5C, #0F0A26)" }} />}
        <Polvo t={t} n={18} color="255,230,150" zona={[100, 400, 880, 900]} />
        <Mesa y={1250}>
          <Toby x={360} y={1260} h={560} t={t} oro={oro} aura={aura} scout={scout} cara={oro ? "racha" : "tranquila"} extra={{ bi: oro ? -40 : 0, bd: oro ? -40 : 0, aplasta: 0.06 * pulso(t, grita, 0.3) }} />
          <Pila x={790} y={1200} quedan={Math.round(lerp(6, 15, rampa(t, t0, 1.4)))} w={150} />
        </Mesa>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center", opacity: scout, transform: `scale(${rebote(scout)})` }}>
        <div style={{ background: "rgba(6,22,14,.9)", border: `6px solid ${TINTA}`, borderRadius: 18, padding: "10px 26px", fontFamily: "Inter", fontWeight: 800, fontSize: 40, letterSpacing: 3, color: SCOUT, boxShadow: "0 0 30px rgba(56,242,138,.5)" }}>RASTREADOR DE FELICIDAD: ON</div>
      </div>
      <Onoma x={760} y={560} txt="¡FUUUM!" p={rampa(t, grita, 0.9)} giro={8} color={ORO} />
      <Destello t={t} t0={grita} d={0.3} op={0.95} />
      <Impacto t={t} t0={grita + 0.04} d={0.08} />
      <Acabado t={t} luz={[360, 850]} tono="rgba(255,210,63,.25)" vineta={0.55} />
    </AbsoluteFill>
  );
}

function PlanoPausa({ t, t0 }) {
  const c0 = E(3), c1 = S(4) - 0.15;
  const cuenta = clamp01((t - c0) / (c1 - c0));
  const num = t >= c0 && t < c1 ? 3 - Math.min(2, Math.floor(cuenta * 3)) : null;
  const ent = (k) => rampa(t, t0 + 0.1 + 0.12 * k, 0.4);
  const ops = [["9.000", ORO], ["800", "#6FD3FF"], ["0", "#B6B9C8"]];
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Velocidad t={t * 0.3} cy={900} fondo="linear-gradient(170deg, #1E1650, #0B0820)" color="rgba(255,255,255,.07)" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", justifyContent: "center", transform: `scale(${rebote(ent(0))})` }}>
        <Texto3D tam={96} color={ORO} lado="#B07A0A">⏸ PAUSA</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 410, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: "#fff", opacity: rampa(t, W(3, "cuánta", 0.2) - 0.1, 0.3) }}>¿Cuánta felicidad da la 10.ª?</div>
      <Empanada x={540} y={600} w={180} giro={-6 + 4 * Math.sin(t * 2)} />
      {ops.map(([v, c], k) => (
        <div key={k} style={{ position: "absolute", left: 540 - 450 + k * 300, top: 760, width: 260, height: 220, transform: `scale(${rebote(ent(k + 1))}) rotate(${(k - 1) * 4}deg) translateY(${5 * Math.sin(t * 2.4 + k)}px)` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 32, border: `8px solid ${TINTA}`, background: "rgba(6,22,14,.9)", boxShadow: `0 0 30px ${c}55, 0 18px 0 rgba(0,0,0,.35)` }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 24, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>
            <span style={{ display: "inline-block", width: 70, height: 70, lineHeight: "64px", borderRadius: "50%", background: CREMA, border: `6px solid ${TINTA}` }}>{"ABC"[k]}</span>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 112, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 76, color: c, textShadow: `0 0 18px ${c}` }}>{v}</div>
        </div>
      ))}
      {num && (
        <div style={{ position: "absolute", left: 540 - 85, top: 1110, width: 170, height: 170 }}>
          <svg width="170" height="170" style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
            <circle cx="85" cy="85" r="70" stroke="rgba(255,255,255,.15)" strokeWidth="16" fill="none" />
            <circle cx="85" cy="85" r="70" stroke={ORO} strokeWidth="16" fill="none" strokeDasharray={440} strokeDashoffset={440 * cuenta} strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 90, color: "#fff", transform: `scale(${1 + 0.25 * pulso((cuenta * 3) % 1, 0, 0.3)})` }}>{num}</div>
        </div>
      )}
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,230,180,.15)" vineta={0.6} />
    </AbsoluteFill>
  );
}

/* mordiscos: [palabra que lo dispara, línea, valor, cara] */
const MORDISCOS = [
  ["primera", 4, 9000, "estrellas"],
  ["segunda", 4, 6000, "feliz"],
  ["tercera", 4, 3000, "tranquila"],
  ["quinta", 5, 800, "tranquila"],
  ["décima", 5, 0, "triste"],
  ["once", 5, -500, "triste"],
];
const tMordisco = (k) => W(MORDISCOS[k][1], MORDISCOS[k][0], 0.1) - 0.05;

function PlanoLectura({ t }) {
  let k = -1;
  MORDISCOS.forEach((_, i) => { if (t >= tMordisco(i)) k = i; });
  const cur = Math.max(0, k);
  const valor = k < 0 ? 0 : MORDISCOS[k][2];
  const roto = k === 5 ? rampa(t, tMordisco(5), 0.3) : 0;
  const gk = k < 0 ? 0 : t - tMordisco(k);
  const temblor = k >= 0 ? (k === 5 ? 26 : 12) * Math.exp(-gk * 7) : 0;
  const etiquetas = ["1.ª", "2.ª", "3.ª", "5.ª", "10.ª", "11.ª"];
  const BX = 130, BW = 820, B0 = 900, BH = 300;
  const max = 9000;
  return (
    <AbsoluteFill style={{ overflow: "hidden", transform: `translate(${temblor * Math.sin(t * 85)}px, ${temblor * Math.cos(t * 61)}px)` }}>
      <Velocidad t={t} cy={1000} fondo={k === 5 ? "radial-gradient(circle, #5A0E14, #1A0306)" : `radial-gradient(circle at 50% 60%, ${["#FFB52E", "#E39A2A", "#B7792A", "#6E5A3A", "#3A3550", "#3A3550"][cur]}, #120C26 75%)`} color={`rgba(255,255,255,${0.32 - cur * 0.045})`} hueco={360} />
      <Lectura x={540} y={265} valor={valor} p={k >= 0 ? 1 : 0} t={t} roto={roto} etiqueta={k >= 0 ? `EMPANADA ${etiquetas[k]} · FELICIDAD` : undefined} />
      {/* barras: cada mordisco suma una barra más baja */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <line x1={BX - 10} y1={B0} x2={BX + BW} y2={B0} stroke="rgba(255,255,255,.5)" strokeWidth="5" />
        {MORDISCOS.map((m, i) => {
          if (i > k) return null;
          const p = sale(rampa(t, tMordisco(i), 0.35));
          const v = m[2], hgt = (Math.abs(v) / max) * BH * p + (v === 0 ? 6 : 0);
          const x = BX + 20 + i * (BW / 6), w = BW / 6 - 34;
          const col = v < 0 ? ROJO : v === 0 ? "#8A8FA3" : SCOUT;
          return (
            <g key={i}>
              <rect x={x} y={v < 0 ? B0 : B0 - hgt} width={w} height={Math.max(6, v < 0 ? (500 / max) * BH * 6 * p : hgt)} rx="10" fill={col} stroke={TINTA} strokeWidth="5" />
              <text x={x + w / 2} y={v < 0 ? B0 - 16 : B0 + 44} fill="rgba(255,255,255,.85)" fontFamily="Inter" fontWeight="800" fontSize="32" textAnchor="middle">{etiquetas[i]}</text>
            </g>
          );
        })}
      </svg>
      <Mesa y={1300}>
        <Toby x={300} y={1310} h={330} t={t} oro={k < 4 ? 1 : 0} aura={k < 0 ? 1 : Math.max(0, 1 - cur * 0.22)} scout={1} roto={roto} cara={k < 0 ? "racha" : MORDISCOS[cur][3]} extra={{ cab: k >= 4 ? 10 : 0, orejas: k >= 4 ? 8 : 0, aplasta: 0.05 * (k >= 0 ? pulso(t, tMordisco(cur), 0.25) : 0) }} />
        <Pila x={800} y={1250} quedan={Math.max(4, 15 - (k + 1) * 2)} w={130} />
        {k >= 0 && <Empanada x={560} y={1150} w={170} mordida={clamp01((t - tMordisco(cur)) / 0.2)} gris={k >= 4 ? 0.6 : 0} giro={-12} />}
      </Mesa>
      {MORDISCOS.map((m, i) => <Onoma key={i} x={i % 2 ? 780 : 300} y={760} txt={i === 5 ? "¡CRACK!" : i >= 3 ? "ñam…" : "¡ÑAM!"} p={rampa(t, tMordisco(i), 0.7)} giro={i % 2 ? 10 : -10} tam={i >= 3 && i < 5 ? 80 : 110} color={i === 5 ? ROJO : "#fff"} />)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 525, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 28, color: "rgba(255,255,255,.6)" }}>cifras de ejemplo</div>
      {MORDISCOS.map((_, i) => <Impacto key={i} t={t} t0={tMordisco(i)} d={i === 5 ? 0.12 : 0.07} />)}
      <Destello t={t} t0={tMordisco(5)} d={0.3} op={0.6} />
      <Acabado t={t} luz={[330, 900]} tono="rgba(255,210,63,.15)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function PlanoTecnica({ t, t0 }) {
  const hit = t0 + 0.25;
  const g = Math.max(0, t - hit);
  const temblor = t >= hit ? 20 * Math.exp(-g * 6) : 0;
  const banda = sale(rampa(t, t0, 0.3));
  const def = rampa(t, W(6, "cada", 0.1) - 0.1, 0.4);
  const curva = sale(rampa(t, W(6, "cada", 0.1), 1.6));
  const pts = Array.from({ length: 61 }, (_, i) => { const u = i / 60; return [170 + u * 740, 1240 - 300 * Math.exp(-u * 3.2) + 40 * u]; });
  const n = Math.max(2, Math.round(pts.length * curva));
  return (
    <AbsoluteFill style={{ overflow: "hidden", transform: `translate(${temblor * Math.sin(t * 80)}px, ${temblor * Math.cos(t * 67)}px)` }}>
      <Velocidad t={t} cy={700} fondo="#0B0716" color="rgba(232,51,59,.35)" hueco={200} />
      <div style={{ position: "absolute", left: -200, right: -200, top: 430, height: 330, background: `linear-gradient(90deg, ${ROJO}, #FF5A3C)`, borderTop: `10px solid ${TINTA}`, borderBottom: `10px solid ${TINTA}`, transform: `rotate(-7deg) translateX(${(1 - banda) * -1400}px)`, boxShadow: "0 0 60px rgba(232,51,59,.6)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 40, letterSpacing: 6, color: ORO, opacity: banda }}>TÉCNICA ECONÓMICA</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 455, display: "flex", flexDirection: "column", alignItems: "center", transform: `rotate(-7deg) scale(${g < 0.18 ? 2.2 - 1.2 * sale(g / 0.18) : 1})`, opacity: t >= hit ? 1 : 0 }}>
        <Texto3D tam={96} color="#fff" lado="#7A0E14" prof={12}>UTILIDAD</Texto3D>
        <Texto3D tam={96} color={ORO} lado="#7A0E14" prof={12}>MARGINAL</Texto3D>
        <Texto3D tam={84} color="#fff" lado="#7A0E14" prof={12}>DECRECIENTE</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 90, right: 90, top: 860, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 46, lineHeight: 1.15, color: "#fff", opacity: def, transform: `translateY(${(1 - sale(def)) * 30}px)` }}>cada unidad extra te da <span style={{ color: ORO }}>menos</span> que la anterior</div>
      {curva > 0 && (
        <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
          <line x1="160" y1="1290" x2="940" y2="1290" stroke="rgba(255,255,255,.45)" strokeWidth="5" />
          <path d={"M" + pts.slice(0, n).map((q) => q.join(" ")).join(" L")} fill="none" stroke={ORO} strokeWidth="14" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 14px rgba(255,210,63,.8))" }} />
        </svg>
      )}
      <Destello t={t} t0={hit} d={0.28} op={0.9} />
      <Impacto t={t} t0={hit + 0.03} d={0.08} />
      <Acabado t={t} luz={[540, 600]} tono="rgba(255,90,60,.18)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function Tinto({ x, y, w = 200, t, apagado = 0, p = 1 }) {
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w, width: w, height: w, opacity: p, transform: `scale(${rebote(p)})`, filter: apagado ? `grayscale(${apagado}) brightness(${1 - 0.35 * apagado})` : "none" }}>
      {!apagado && [0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: w * (0.2 + 0.22 * k), top: -90 - 26 * ((t * 0.7 + k * 0.33) % 1), width: 18, height: 80, borderRadius: 12, background: "rgba(255,255,255,.55)", filter: "blur(7px)", opacity: 1 - ((t * 0.7 + k * 0.33) % 1) }} />)}
      <div style={{ position: "absolute", left: 0, top: 0, width: w * 0.86, height: w * 0.18, borderRadius: "50%", background: "#3B1F10", border: `7px solid ${TINTA}`, zIndex: 2 }} />
      <div style={{ position: "absolute", left: 0, top: w * 0.08, width: w * 0.86, height: w * 0.82, background: "linear-gradient(90deg, #FFFFFF, #E9E2D2)", border: `7px solid ${TINTA}`, borderTop: "none", borderRadius: "0 0 40px 40px" }} />
      <div style={{ position: "absolute", left: w * 0.78, top: w * 0.25, width: w * 0.3, height: w * 0.36, border: `7px solid ${TINTA}`, borderRadius: "0 30px 30px 0", borderLeft: "none" }} />
    </div>
  );
}

function PlanoGossen({ t, t0 }) {
  const ficha = rampa(t, t0 + 0.1, 0.45);
  const t1 = rampa(t, W(7, "tinto", 0.2) - 0.3, 0.4);
  const t2 = rampa(t, W(7, "segundo", 0.1) - 0.1, 0.4);
  const apaga = rampa(t, W(7, "nunca", 0.2), 0.5);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #3A2A60, #120C26 70%)", overflow: "hidden" }}>
      <Polvo t={t} n={18} color="255,220,170" />
      <div style={{ position: "absolute", left: 140, right: 140, top: 300, transform: `translateY(${(1 - sale(ficha)) * 60}px) rotate(-2deg)`, opacity: ficha }}>
        <div style={{ background: CREMA, border: `8px solid ${TINTA}`, borderRadius: 34, padding: "26px 34px", boxShadow: "0 16px 0 rgba(0,0,0,.3)", textAlign: "center" }}>
          <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 32, color: "#6B6356", letterSpacing: 3 }}>LA DESCRIBIÓ</div>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 70, color: TINTA, lineHeight: 1.1 }}>Hermann Gossen</div>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 92, color: ROJO, lineHeight: 1 }}>1854</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 300 - 110, top: 760, width: 220, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: ORO, opacity: t1 }}>1.er tinto</div>
      <div style={{ position: "absolute", left: 780 - 110, top: 760, width: 220, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: "#9AA0B4", opacity: t2 }}>2.º tinto</div>
      <Tinto x={300} y={1100} w={220} t={t} p={t1} />
      <Tinto x={780} y={1100} w={220} t={t} p={t2} apagado={apaga} />
      {t1 > 0 && <div style={{ position: "absolute", left: 300 - 160, top: 840, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,210,63,.35), transparent 70%)", opacity: t1 }} />}
      <Mascota esp={TOBY} x={540} y={1320} alto={240} t={t} cara={apaga > 0.5 ? "triste" : "feliz"} cab={apaga * 10} />
      <SombraPro x={540} y={1320} w={150} op={0.35} />
      <Acabado t={t} luz={[300, 900]} tono="rgba(255,210,140,.2)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function PlanoCierre({ t, t0 }) {
  const vuela = rampa(t, W(8, "mándaselo", 0.2) + 0.1, 1.1);
  const logo = rampa(t, E(8) + 0.1, 0.45);
  const px = lerp(620, 1250, sale(vuela)), py = lerp(900, 380, vuela) - 160 * Math.sin(Math.PI * vuela);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Velocidad t={t * 0.5} cy={900} fondo="radial-gradient(circle at 40% 55%, #4A2C9C, #120C30 75%)" color="rgba(255,255,255,.12)" />
      <Mesa y={1250}>
        <Toby x={400} y={1260} h={540} t={t} oro={1} aura={0.5} cara="feliz" extra={{ cab: 6 * Math.sin(t * 3), bd: -55 + 6 * Math.sin(t * 5), salto: 24 * pulso(t, W(8, "mándaselo", 0.2), 0.35) }} />
        <div style={{ position: "absolute", left: 540, top: 820, width: 120, height: 210, borderRadius: 24, border: `7px solid ${TINTA}`, background: "linear-gradient(160deg, #3C4160, #1E2136)", transform: "rotate(14deg)", boxShadow: "0 18px 20px rgba(0,0,0,.3)" }}>
          <div style={{ position: "absolute", inset: 10, borderRadius: 14, background: "linear-gradient(160deg, #A9F0FF, #5CC8E8)" }} />
        </div>
        <Pila x={840} y={1200} quedan={6} w={130} />
      </Mesa>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center", transform: `scale(${rebote(rampa(t, t0 + 0.1, 0.4))}) rotate(-3deg)`, opacity: 1 - Math.min(1, logo * 4) }}>
        <Texto3D tam={112} color="#fff" lado="#5A2A9C">MÁNDASELO</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 430, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: "#fff", opacity: rampa(t, W(8, "dice", 0.2), 0.3) * (1 - Math.min(1, logo * 4)) }}>al que dice que se come <span style={{ color: ORO }}>diez empanadas</span></div>
      <Logo p={rampa(t, E(8) + 0.25, 0.4)} y={300} />
      {vuela > 0 && vuela < 1 && Array.from({ length: 8 }, (_, k) => {
        const q = Math.max(0, vuela - k * 0.03);
        const x = lerp(620, 1250, sale(q)), y = lerp(900, 380, q) - 160 * Math.sin(Math.PI * q);
        return <div key={k} style={{ position: "absolute", left: x - 8, top: y - 8, width: 16, height: 16, borderRadius: "50%", background: "#fff", opacity: 0.6 - k * 0.07 }} />;
      })}
      {vuela > 0 && vuela < 1 && (
        <svg width="140" height="140" viewBox="0 0 24 24" style={{ position: "absolute", left: px - 70, top: py - 70, transform: `rotate(${-20 - 20 * vuela}deg)`, filter: "drop-shadow(0 14px 10px rgba(0,0,0,.3))" }}>
          <path d="M2 11 L22 3 L15 21 L11 13 Z" fill="#fff" stroke={TINTA} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11 13 L22 3" stroke={TINTA} strokeWidth="1.4" />
        </svg>
      )}
      <Acabado t={t} luz={[400, 800]} tono="rgba(255,210,63,.2)" vineta={0.55} />
    </AbsoluteFill>
  );
}

function pinta(pl, t) {
  if (pl.id === "gancho") return <PlanoGancho t={t} />;
  if (pl.id === "transforma") return <PlanoTransforma t={t} t0={pl.desde} />;
  if (pl.id === "pausa") return <PlanoPausa t={t} t0={pl.desde} />;
  if (pl.id === "lectura") return <PlanoLectura t={t} t0={pl.desde} />;
  if (pl.id === "tecnica") return <PlanoTecnica t={t} t0={pl.desde} />;
  if (pl.id === "gossen") return <PlanoGossen t={t} t0={pl.desde} />;
  return <PlanoCierre t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.4)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><PlanoGancho t={0.6} /></AbsoluteFill>;
}

export function EmpanadaSaiyajin({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.5) => sfx.push({ t: Math.max(0, t), f, vol });
  fx(0, "p-impacto", 0.6); fx(0.05, "p-golpe-texto", 0.5); fx(0.15, "p-brillo", 0.35); fx(0.3, "p-pop", 0.35);
  const grita = W(2, "saiyajin", 0.6) - 0.15;
  fx(PLANOS[1].desde - 0.05, "p-whoosh", 0.4); fx(grita - 0.9, "p-riser", 0.5); fx(grita, "p-impacto", 0.9); fx(grita + 0.05, "p-tension", 0.35);
  fx(W(2, "rastreador", 0.2) - 0.1, "p-beep", 0.45); fx(W(2, "rastreador", 0.2) + 0.15, "p-beep", 0.35);
  fx(PLANOS[2].desde - 0.05, "p-whoosh", 0.4); fx(E(3) - 0.3, "p-tension", 0.4);
  const c0 = E(3), c1 = S(4) - 0.15;
  for (let k = 0; k < 3; k++) fx(c0 + (k * (c1 - c0)) / 3, k % 2 ? "p-tac" : "p-tic", 0.55);
  fx(PLANOS[3].desde - 0.05, "p-whoosh-corto", 0.45);
  MORDISCOS.forEach((_, i) => {
    const t0 = tMordisco(i);
    if (i === 5) { fx(t0, "p-error", 0.5); fx(t0, "p-impacto", 0.8); fx(t0 + 0.05, "p-caja", 0.4); }
    else { fx(t0, i < 3 ? "p-golpe-texto" : "p-pop", i < 3 ? 0.55 - i * 0.08 : 0.3); fx(t0 + 0.05, "p-beep", 0.3); }
  });
  fx(PLANOS[4].desde - 0.6, "p-riser", 0.45); fx(PLANOS[4].desde + 0.25, "p-impacto", 0.9); fx(PLANOS[4].desde + 0.3, "p-golpe-texto", 0.5);
  fx(W(6, "cada", 0.1), "p-sube", 0.3);
  fx(PLANOS[5].desde - 0.05, "p-whoosh", 0.4); fx(PLANOS[5].desde + 0.15, "p-pagina", 0.4);
  fx(W(7, "tinto", 0.2) - 0.3, "p-pop", 0.4); fx(W(7, "segundo", 0.1) - 0.1, "p-pop", 0.35); fx(W(7, "nunca", 0.2), "p-error", 0.25);
  fx(PLANOS[6].desde - 0.05, "p-whoosh", 0.4); fx(W(8, "mándaselo", 0.2) + 0.1, "p-whoosh-corto", 0.45);
  fx(E(8) + 0.1, "p-pop", 0.5); fx(E(8) + 0.15, "p-brillo", 0.35);
  const silencio = [[E(3) - 0.2, S(4) - 0.05]];
  return (
    <AbsoluteFill>
      <Reel T={T} planos={PLANOS} pinta={pinta} sfx={sfx} arte={ARTE_MARCA} musica={null} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} subY={1430} encima={() => <Bucle />} />
      {!sinSonido && <MusicaPro T={T} silencio={silencio} />}
    </AbsoluteFill>
  );
}
export { VOZ };
