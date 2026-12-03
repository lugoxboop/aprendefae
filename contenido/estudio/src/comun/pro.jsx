/* Kit «pro» de Nino (1-dic-2026), sacado de «Las 12 cuotas de Toby», el nivel que aprobó Mateo:
 * luz + viñeta + grano (Acabado), sombra de contacto y proyectada (SombraPro), partículas (Polvo),
 * texto con volumen (Texto3D), destello de impacto (Destello) y música con ducking (MusicaPro). */
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { TINTA } from "./base.jsx";
import { clamp01, rampa, FPS } from "./tiempo.js";

export const azar = (k) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };


export function Acabado({ t, luz = [540, 520], tono = "rgba(255,214,140,.22)", vineta = 0.55, grano = 0.07 }) {
  const f = Math.floor(t * 12) % 6;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: `radial-gradient(900px 900px at ${luz[0]}px ${luz[1]}px, ${tono}, transparent 70%)`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: `radial-gradient(120% 85% at 50% 45%, transparent 55%, rgba(10,6,20,${vineta}) 100%)` }} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: grano, mixBlendMode: "overlay" }}>
        <filter id={`g${f}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f * 7 + 1} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="1080" height="1920" filter={`url(#g${f})`} />
      </svg>
    </AbsoluteFill>
  );
}

/* sombra de contacto + sombra proyectada (larga, se aleja de la luz) */
export function SombraPro({ x, y, w, largo = 0.6, ang = -18, op = 0.32 }) {
  return (
    <>
      <div style={{ position: "absolute", left: x - w * 0.5, top: y - w * 0.06, width: w, height: w * 0.12, borderRadius: "50%", background: `rgba(15,8,25,${op * 1.4})`, filter: "blur(5px)" }} />
      <div style={{ position: "absolute", left: x - w * 0.42, top: y - w * 0.05, width: w * 0.84, height: w * largo * 0.35, borderRadius: "50%", background: `rgba(15,8,25,${op * 0.7})`, filter: "blur(18px)", transformOrigin: "50% 0", transform: `skewX(${ang}deg)` }} />
    </>
  );
}

/* partículas de polvo que flotan en la luz */
export function Polvo({ t, n = 26, color = "255,235,200", zona = [140, 240, 800, 1100] }) {
  return (
    <>
      {Array.from({ length: n }, (_, k) => {
        const x = zona[0] + azar(k) * zona[2] + 30 * Math.sin(t * 0.6 + k);
        const y = zona[1] + ((azar(k + 9) * zona[3] - t * (14 + 20 * azar(k + 3))) % zona[3] + zona[3]) % zona[3];
        const r = 3 + 7 * azar(k + 5), op = 0.25 + 0.5 * azar(k + 7);
        return <div key={k} style={{ position: "absolute", left: x, top: y, width: r, height: r, borderRadius: "50%", background: `rgba(${color},${op})`, filter: `blur(${r > 7 ? 3 : 1}px)` }} />;
      })}
    </>
  );
}

/* texto con volumen (extrusión) */
export function Texto3D({ children, tam = 140, color = "#fff", lado = "#B8442C", prof = 10, estilo = {} }) {
  const capas = Array.from({ length: prof }, (_, k) => `0 ${(k + 1) * 1.6}px 0 ${lado}`).join(", ");
  return (
    <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: tam, lineHeight: 1, color, letterSpacing: "-0.03em", textShadow: `${capas}, 0 ${prof * 1.6 + 14}px 30px rgba(0,0,0,.45)`, WebkitTextStroke: `${Math.max(4, tam / 22)}px ${TINTA}`, paintOrder: "stroke fill", whiteSpace: "nowrap", ...estilo }}>
      {children}
    </div>
  );
}

/* destello blanco de impacto */
export const Destello = ({ t, t0, d = 0.22, op = 0.85 }) => {
  const p = rampa(t, t0, d);
  if (p <= 0 || p >= 1) return null;
  return <AbsoluteFill style={{ background: "#fff", opacity: op * (1 - p) ** 2, mixBlendMode: "screen" }} />;
};


/* música propia con ducking bajo la voz y silencio en los tramos de `silencio` ([[t0, t1], …]) */
export function MusicaPro({ T, silencio = [], archivo = "sfx/p-musica.wav", base = 0.5, baja = 0.32 }) {
  const vol = (f) => {
    const t = f / FPS;
    let habla = 0;
    T.TRAMOS.forEach((tr) => { habla = Math.max(habla, Math.min(clamp01((t - tr.habla + 0.25) / 0.25), clamp01((tr.calla + 0.3 - t) / 0.3))); });
    let calla = 1;
    silencio.forEach(([a, b]) => { calla = Math.min(calla, 1 - Math.min(clamp01((t - a) / 0.15), clamp01((b - t) / 0.1))); });
    return (base - baja * habla) * calla * clamp01(t / 0.1) * clamp01((T.DURACION_S - t) / 0.8);
  };
  return <Audio src={staticFile(archivo)} volume={vol} />;
}

/* ── Principios de animación (lista de Mateo, 2-dic; ver contenido/animaciones.md) ── */
/* squash & stretch: escala [sx, sy] al caer/impactar en t0 (aplasta y rebota, volumen constante) */
export function estira(t, t0, fuerza = 0.22, d = 0.45) {
  const g = t - t0;
  if (g < 0 || g > d) return [1, 1];
  const k = fuerza * Math.exp(-g * 9) * Math.cos(g * 26);
  return [1 + k, 1 / (1 + k)];
}
/* anticipación: un pequeño retroceso antes del gesto grande que empieza en t0 (devuelve -1..0..1) */
export function anticipa(t, t0, pre = 0.18, d = 0.35) {
  if (t < t0 - pre) return 0;
  if (t < t0) return -0.25 * Math.sin(((t - (t0 - pre)) / pre) * Math.PI / 2);
  const p = Math.min(1, (t - t0) / d);
  return -0.25 + 1.25 * (1 - Math.pow(1 - p, 3));
}
/* follow-through: algo que sigue moviéndose y se asienta después de que el cuerpo para en t0 */
export const sigue = (t, t0, amp = 1, frec = 14, amort = 6) => (t < t0 ? 0 : amp * Math.exp(-(t - t0) * amort) * Math.sin((t - t0) * frec));
/* slow in & slow out */
export const entraSale = (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
/* moverse en arco: punto entre a y b sobre una curva con `alto` de flecha */
export function arco(p, [x0, y0], [x1, y1], alto = 160) {
  const q = entraSale(p);
  return [x0 + (x1 - x0) * q, y0 + (y1 - y0) * q - alto * Math.sin(Math.PI * q)];
}
