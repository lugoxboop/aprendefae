/*
 * repaso-espaciado · «¿Seis horas o seis días?» — práctica espaciada. Voz: David. Nivel Toby (1-dic-2026).
 * Dilema: 6 horas la noche antes o 1 hora durante 6 días. Toby a las 2 a. m. con la pila de fotocopias.
 * Pausa que reta. Curva del olvido de Ebbinghaus (≈ 2/3 olvidado en 24 h) y la curva con repasos.
 * Práctica espaciada: metaanálisis de 317 experimentos (Cepeda et al., 2006). Fuentes en fuentes.md.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mascota, TINTA, CREMA, MANGO, AZUL } from "../../comun/base.jsx";
import { Reel } from "../../comun/Reel.jsx";
import { crearTiempo, clamp01, lerp, suave, sale, rampa, rebote, pulso, FPS } from "../../comun/tiempo.js";
import { Logo, CORAL, VERDE, ARTE_MARCA } from "../../comun/marca.jsx";
import { Acabado, SombraPro, Polvo, Texto3D, Destello, MusicaPro, azar } from "../../comun/pro.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.2, 0.25, 1.5, 0.2, 0.2, 0.25, 0.2], cola: 1.7, recorta: true, ritmo: 1.06 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro";
const NOCHE = "#141B3D";

/* ── piezas dibujadas ── */
function Reloj({ x, y, txt = "2:00", t, w = 300 }) {
  const parpadea = Math.floor(t * 2) % 2 === 0;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.22, width: w, height: w * 0.44, borderRadius: 24, border: `8px solid ${TINTA}`, background: "#16121E", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 50px rgba(255,60,60,.35), 0 20px 30px rgba(0,0,0,.5)" }}>
      <span style={{ fontFamily: "Sora", fontWeight: 800, fontSize: w * 0.32, color: "#FF4D4D", textShadow: "0 0 18px #FF4D4D", letterSpacing: 4 }}>{parpadea ? txt : txt.replace(":", " ")}</span>
    </div>
  );
}

function Pila({ x, y, n = 12, w = 260, vuela = 0, t = 0 }) {
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w }}>
      {Array.from({ length: n }, (_, k) => (
        <div key={k} style={{ position: "absolute", left: 6 * Math.sin(k * 1.7), top: -k * 22, width: w, height: 30, background: k % 3 ? "#FFFFFF" : "#F3EEE2", border: `5px solid ${TINTA}`, borderRadius: 6, transform: `rotate(${3 * Math.sin(k * 2.3)}deg)`, boxShadow: "0 6px 0 rgba(0,0,0,.15)" }} />
      ))}
      {vuela > 0 && Array.from({ length: 6 }, (_, k) => {
        const g = (t * 0.9 + k / 6) % 1;
        return <div key={"v" + k} style={{ position: "absolute", left: w / 2 - 60 + (azar(k) - 0.5) * 400 * g, top: -n * 22 - 380 * g, width: 120, height: 150, background: "#FFF", border: `5px solid ${TINTA}`, borderRadius: 6, transform: `rotate(${g * 260 * (k % 2 ? 1 : -1)}deg)`, opacity: vuela * (1 - g) }} />;
      })}
    </div>
  );
}

function Taza({ x, y, t, w = 120 }) {
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w, width: w, height: w }}>
      {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: w * (0.3 + 0.3 * k) - 8, top: -60 - 20 * ((t * 0.8 + k * 0.5) % 1), width: 16, height: 60, borderRadius: 12, background: "rgba(255,255,255,.4)", filter: "blur(6px)", opacity: 1 - ((t * 0.8 + k * 0.5) % 1) }} />)}
      <div style={{ position: "absolute", left: 0, top: 10, width: w * 0.8, height: w * 0.9, background: `linear-gradient(90deg, ${CORAL}, #C9573D)`, border: `7px solid ${TINTA}`, borderRadius: "10px 10px 30px 30px" }} />
      <div style={{ position: "absolute", left: w * 0.72, top: w * 0.3, width: w * 0.32, height: w * 0.4, border: `7px solid ${TINTA}`, borderRadius: "0 30px 30px 0", borderLeft: "none" }} />
    </div>
  );
}

/* cuarto de noche: pared, ventana con luna, lámpara con cono de luz, escritorio */
function Cuarto({ t, children, lampara = 1 }) {
  return (
    <AbsoluteFill style={{ background: NOCHE, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: "linear-gradient(#1B2552, #0F1430)" }} />
      <div style={{ position: "absolute", left: 640, top: 300, width: 340, height: 420, borderRadius: 22, border: "16px solid #2B3770", background: "linear-gradient(#0B1030, #24306A)", overflow: "hidden", filter: "blur(1.5px)" }}>
        <div style={{ position: "absolute", left: 190, top: 60, width: 100, height: 100, borderRadius: "50%", background: "#FFF3C4", boxShadow: "0 0 80px 10px rgba(255,243,196,.6)" }} />
        {Array.from({ length: 10 }, (_, k) => <div key={k} style={{ position: "absolute", left: 20 + azar(k) * 280, top: 20 + azar(k + 4) * 360, width: 5, height: 5, borderRadius: "50%", background: "#fff", opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + k)) }} />)}
      </div>
      <div style={{ position: "absolute", left: 790, top: 300, width: 16, height: 420, background: "#2B3770" }} />
      {/* cono de la lámpara */}
      <div style={{ position: "absolute", left: 40, top: 640, width: 700, height: 700, background: `radial-gradient(60% 60% at 40% 20%, rgba(255,214,140,${0.45 * lampara}), transparent 70%)`, mixBlendMode: "screen" }} />
      {children}
      {/* escritorio */}
      <div style={{ position: "absolute", left: -40, right: -40, top: 1180, height: 44, background: "linear-gradient(#A8754A, #8A5A35)", borderTop: `8px solid ${TINTA}`, boxShadow: "0 18px 30px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: -40, right: -40, top: 1224, height: 900, background: "linear-gradient(#4E3220, #2A1A10)" }} />
      {/* lámpara */}
      <div style={{ position: "absolute", left: 120, top: 760, width: 16, height: 420, background: "#3A3F55", border: `5px solid ${TINTA}`, transform: "rotate(-12deg)", transformOrigin: "50% 100%" }} />
      <div style={{ position: "absolute", left: 120, top: 690, width: 200, height: 110, background: `linear-gradient(${MANGO}, #D99A12)`, border: `7px solid ${TINTA}`, borderRadius: "100px 100px 20px 20px", transform: "rotate(18deg)", boxShadow: `0 40px 60px rgba(255,200,90,${0.35 * lampara})` }} />
    </AbsoluteFill>
  );
}

/* tarjeta A o B */
function Opcion({ x, y, k, p, gana = 0, pierde = 0, t }) {
  const A = k === 0;
  const e = rebote(Math.min(1, p));
  return (
    <div style={{ position: "absolute", left: x - 220, top: y, width: 440, height: 540, transform: `rotate(${(A ? -4 : 4) * (1 - gana)}deg) scale(${e * (1 + 0.1 * gana - 0.1 * pierde)}) translateY(${4 * Math.sin(t * 2.5 + k)}px)`, opacity: 1 - 0.5 * pierde, filter: pierde ? `grayscale(${pierde})` : "none" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 40, border: `9px solid ${TINTA}`, background: A ? `linear-gradient(160deg, #FF8E6E, ${CORAL})` : `linear-gradient(160deg, #6F86FF, ${AZUL})`, boxShadow: gana ? `0 0 ${70 * gana}px rgba(120,170,255,.9), 0 26px 0 rgba(0,0,0,.3)` : "0 26px 0 rgba(0,0,0,.3)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center" }}>
        <span style={{ display: "inline-block", width: 110, height: 110, lineHeight: "100px", borderRadius: "50%", background: CREMA, border: `7px solid ${TINTA}`, fontFamily: "Sora", fontWeight: 800, fontSize: 70, color: TINTA }}>{A ? "A" : "B"}</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 104, lineHeight: 1, color: "#fff", textShadow: "0 8px 0 rgba(0,0,0,.25)" }}>{A ? "6 h" : "1 h"}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: "#fff", lineHeight: 1.1 }}>{A ? "la noche antes" : "× 6 días"}</div>
      {/* iconos: una luna o seis soles */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 410, display: "flex", justifyContent: "center", gap: 12 }}>
        {A ? <div style={{ width: 80, height: 80, borderRadius: "50%", boxShadow: "inset -22px -6px 0 0 #FFF3C4", transform: "rotate(-20deg)" }} />
          : Array.from({ length: 6 }, (_, i) => <div key={i} style={{ width: 44, height: 44, borderRadius: "50%", background: MANGO, border: `5px solid ${TINTA}`, transform: `scale(${0.9 + 0.1 * Math.sin(t * 4 + i)})` }} />)}
      </div>
    </div>
  );
}

/* gráfica de la curva del olvido (y la de los repasos) */
function Curva({ t, a, b, rep, nota }) {
  const X0 = 160, Y0 = 1180, AN = 780, AL = 640;
  const px = (d) => X0 + (d / 6) * AN, py = (m) => Y0 - m * AL;
  const olvido = (d) => 0.25 + 0.75 * Math.exp(-d / 0.75);         /* forma de Ebbinghaus: ≈ 1/3 a las 24 h */
  const ptsA = Array.from({ length: 121 }, (_, i) => { const d = (i / 120) * 6; return [px(d), py(olvido(d) > 1 ? 1 : olvido(d) * 0.99 + 0.01)]; });
  const conRep = (d) => { const k = Math.floor(d); const f = d - k; return 0.25 + 0.75 * Math.exp(-f / (0.75 * (1 + 1.1 * k))) * 1 + 0 * k; };
  const ptsB = Array.from({ length: 241 }, (_, i) => { const d = (i / 240) * 6; return [px(d), py(Math.min(1, conRep(d)))]; });
  const camino = (pts, p) => { const n = Math.max(2, Math.round(pts.length * p)); return "M" + pts.slice(0, n).map((q) => q.join(" ")).join(" L"); };
  return (
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id="neon"><feGaussianBlur stdDeviation="8" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <line x1={X0} y1={Y0} x2={X0 + AN + 20} y2={Y0} stroke="rgba(255,255,255,.6)" strokeWidth="6" strokeLinecap="round" />
      <line x1={X0} y1={Y0} x2={X0} y2={Y0 - AL - 30} stroke="rgba(255,255,255,.6)" strokeWidth="6" strokeLinecap="round" />
      {Array.from({ length: 7 }, (_, d) => <text key={d} x={px(d)} y={Y0 + 54} fill="rgba(255,255,255,.7)" fontFamily="Inter" fontWeight="800" fontSize="34" textAnchor="middle">{d === 0 ? "hoy" : `día ${d}`}</text>).filter((_, d) => d % 2 === 0)}
      <text x={X0 - 20} y={Y0 - AL - 46} fill="rgba(255,255,255,.75)" fontFamily="Inter" fontWeight="800" fontSize="34">lo que recuerdas</text>
      {a > 0 && <path d={camino(ptsA, a)} fill="none" stroke={CORAL} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" filter="url(#neon)" />}
      {b > 0 && <path d={camino(ptsB, b)} fill="none" stroke="#5CF2A6" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" filter="url(#neon)" />}
      {rep.map((p, d) => p > 0 && p < 1 && <circle key={d} cx={px(d + 1)} cy={py(1)} r={20 + 60 * p} fill="none" stroke="#5CF2A6" strokeWidth={8 * (1 - p)} />)}
      {nota > 0 && (
        <g opacity={nota}>
          <circle cx={px(1)} cy={py(olvido(1))} r="18" fill={CORAL} stroke={TINTA} strokeWidth="6" />
          <line x1={px(1)} y1={py(1)} x2={px(1)} y2={py(olvido(1))} stroke={CORAL} strokeWidth="6" strokeDasharray="14 12" />
        </g>
      )}
    </svg>
  );
}

const PLANOS = [
  { id: "dilema", desde: 0, entra: "corte" },
  { id: "cuarto", desde: S(2) - 0.25, entra: "barrido" },
  { id: "pausa", desde: S(3) - 0.2, entra: "zoom" },
  { id: "curva", desde: S(4) - 0.25, entra: "barrido-izq" },
  { id: "nombre", desde: S(6) - 0.2, entra: "corte" },
  { id: "resultado", desde: S(7) - 0.25, entra: "zoom" },
  { id: "cierre", desde: S(8) - 0.25, entra: "barrido" },
];

function PlanoDilema({ t }) {
  const ent = (k) => sale(rampa(t, 0.02 + k * 0.1, 0.35));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg, #20183F, #0D0A22)", overflow: "hidden" }}>
      <Polvo t={t} n={20} color="200,210,255" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center", transform: `scale(${1.1 - 0.1 * ent(0)})` }}>
        <Texto3D tam={96} color={MANGO} lado="#B88A12">¿6 HORAS O 6 DÍAS?</Texto3D>
      </div>
      <Opcion x={290} y={520} k={0} p={Math.max(0.85, ent(0))} t={t} />
      <Opcion x={790} y={520} k={1} p={Math.max(0.85, ent(1))} t={t} />
      <div style={{ position: "absolute", left: 540 - 70, top: 720, width: 140, height: 140, borderRadius: "50%", background: TINTA, border: `7px solid ${CREMA}`, fontFamily: "Sora", fontWeight: 800, fontSize: 60, color: CREMA, display: "flex", alignItems: "center", justifyContent: "center" }}>VS</div>
      <Acabado t={t} luz={[540, 800]} tono="rgba(160,170,255,.18)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function PlanoCuarto({ t, t0 }) {
  const s = lerp(1.0, 1.12, suave(rampa(t, t0, 4)));
  const vuela = rampa(t, W(2, "todo", 0.7) - 0.1, 0.4);
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 60%" }}>
      <Cuarto t={t}>
        <Polvo t={t} n={14} />
        <Reloj x={300} y={420} t={t} />
        <Mascota esp={TOBY} x={540} y={1210} alto={520} t={t} cara={vuela > 0 ? "triste" : "tranquila"} ojos={0.75 + 0.25 * Math.abs(Math.sin(t * 0.8))} orejas={6} cab={6 * Math.sin(t * 1.5)} />
        <Pila x={780} y={1170} n={Math.round(lerp(8, 22, rampa(t, t0, 2.5)))} w={240} vuela={vuela} t={t} />
        <Taza x={280} y={1185} t={t} />
      </Cuarto>
      <Acabado t={t} luz={[300, 800]} tono="rgba(255,210,140,.18)" vineta={0.65} />
    </AbsoluteFill>
  );
}

function PlanoPausa({ t, t0 }) {
  const c0 = E(3), c1 = S(4) - 0.15;
  const cuenta = clamp01((t - c0) / (c1 - c0));
  const num = t >= c0 && t < c1 ? 3 - Math.min(2, Math.floor(cuenta * 3)) : null;
  const ent = (k) => rampa(t, t0 + 0.05 + 0.1 * k, 0.4);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg, #20183F, #0D0A22)", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", justifyContent: "center", transform: `scale(${rebote(ent(0))})` }}>
        <Texto3D tam={96} color={MANGO} lado="#B88A12">⏸ PAUSA</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 410, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: "#fff", opacity: rampa(t, W(3, "quién", 0.3) - 0.1, 0.3) }}>¿Quién recuerda más en el parcial?</div>
      <Opcion x={290} y={540} k={0} p={ent(0)} t={t} />
      <Opcion x={790} y={540} k={1} p={ent(1)} t={t} />
      {num && (
        <div style={{ position: "absolute", left: 540 - 85, top: 1120, width: 170, height: 170 }}>
          <svg width="170" height="170" style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
            <circle cx="85" cy="85" r="70" stroke="rgba(255,255,255,.15)" strokeWidth="16" fill="none" />
            <circle cx="85" cy="85" r="70" stroke={MANGO} strokeWidth="16" fill="none" strokeDasharray={440} strokeDashoffset={440 * cuenta} strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 90, color: "#fff", transform: `scale(${1 + 0.25 * pulso((cuenta * 3) % 1, 0, 0.3)})` }}>{num}</div>
        </div>
      )}
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,230,180,.15)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function PlanoCurva({ t, t0 }) {
  const a = suave(rampa(t, W(4, "midió", 0.2) - 0.1, 2.4));
  const nota = rampa(t, W(4, "tercios", 0.5) - 0.2, 0.3);
  const b0 = W(5, "repasas", 0.2) - 0.1, b1 = E(5) + 0.1;
  const b = clamp01((t - b0) / (b1 - b0));
  const rep = Array.from({ length: 5 }, (_, d) => clamp01((t - (b0 + ((d + 1) / 6) * (b1 - b0))) / 0.5));
  const frena = rampa(t, W(5, "frena", 0.6) - 0.1, 0.3);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, #1D2A5E, #0B0F26 75%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.05) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.05) 2px, transparent 2px)", backgroundSize: "60px 60px", transform: `translateY(${(t * 10) % 60}px)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 280, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: "#fff", opacity: rampa(t, t0 + 0.1, 0.3) }}>La curva del olvido</div>
      <div style={{ position: "absolute", left: 540, top: 360, transform: `translateX(-50%) scale(${rebote(rampa(t, W(4, "ebbinghaus", 0.2) - 0.05, 0.4))})` }}>
        <div style={{ background: CREMA, border: `6px solid ${TINTA}`, borderRadius: 20, padding: "6px 22px", fontFamily: "Inter", fontWeight: 800, fontSize: 32, color: TINTA, whiteSpace: "nowrap" }}>Hermann Ebbinghaus · 1885</div>
      </div>
      <Curva t={t} a={a} b={b} rep={rep} nota={nota} />
      {nota > 0 && (
        <div style={{ position: "absolute", left: 360, top: 700, transform: `scale(${rebote(Math.min(1, nota))})`, transformOrigin: "0 50%" }}>
          <div style={{ background: CORAL, border: `7px solid ${TINTA}`, borderRadius: 22, padding: "8px 24px 12px", fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: "#fff", boxShadow: "0 12px 0 rgba(0,0,0,.3)", whiteSpace: "nowrap" }}>−⅔ en 1 día</div>
        </div>
      )}
      {frena > 0 && (
        <div style={{ position: "absolute", left: 600, top: 470, transform: `scale(${rebote(Math.min(1, frena))}) rotate(4deg)`, transformOrigin: "50% 50%" }}>
          <div style={{ background: VERDE, border: `7px solid ${TINTA}`, borderRadius: 22, padding: "8px 24px 12px", fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: "#fff", boxShadow: "0 12px 0 rgba(0,0,0,.3)", whiteSpace: "nowrap" }}>con repasos</div>
        </div>
      )}
      <Acabado t={t} luz={[540, 800]} tono="rgba(120,200,255,.14)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function PlanoNombre({ t, t0 }) {
  const hit = t0 + 0.25;
  const g = Math.max(0, t - hit);
  const temblor = t >= hit ? 18 * Math.exp(-g * 7) : 0;
  const chip = rampa(t, W(6, "trescientos", 0.5) - 0.2, 0.35);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 46%, #3FD08C, #1E7A4E 60%, #0B3A24)", overflow: "hidden", transform: `translate(${temblor * Math.sin(t * 80)}px, ${temblor * Math.cos(t * 67)}px)` }}>
      <div style={{ position: "absolute", left: 540 - 1400, top: 860 - 1400, width: 2800, height: 2800, transform: `rotate(${(t - t0) * 12}deg)`, opacity: 0.18, background: "repeating-conic-gradient(#fff 0deg 8deg, transparent 8deg 22deg)", borderRadius: "50%" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", transform: `scale(${g < 0.2 ? 2.4 - 1.4 * sale(g / 0.2) : 1 + 0.04 * Math.sin(g * 6) * Math.exp(-g)}) rotate(-3deg)`, opacity: t >= hit ? 1 : 0 }}>
        <Texto3D tam={112} color="#fff" lado="#0E5A36" prof={14} estilo={{ textAlign: "center", lineHeight: 1.02 }}>PRÁCTICA<br />ESPACIADA</Texto3D>
      </div>
      {chip > 0 && (
        <div style={{ position: "absolute", left: 540, top: 900, transform: `translateX(-50%) scale(${rebote(Math.min(1, chip))})` }}>
          <div style={{ background: CREMA, border: `7px solid ${TINTA}`, borderRadius: 28, padding: "10px 30px", textAlign: "center", boxShadow: "0 12px 0 rgba(0,0,0,.3)", whiteSpace: "nowrap" }}>
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 84, lineHeight: 1, color: VERDE }}>317</div>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 32, color: "#6B6356" }}>experimentos · Cepeda et al., 2006</div>
          </div>
        </div>
      )}
      <Mascota esp={TOBY} x={830} y={1360} alto={250} t={t} cara="feliz" salto={30 * pulso(t, hit, 0.4)} bi={-70} bd={-70} />
      <Destello t={t} t0={hit} d={0.28} op={0.9} />
      <Acabado t={t} luz={[540, 760]} tono="rgba(220,255,220,.2)" vineta={0.5} />
    </AbsoluteFill>
  );
}

function PlanoResultado({ t, t0 }) {
  const tiempo = sale(rampa(t, W(7, "tiempo", 0.3) - 0.2, 0.6));
  const memoria = sale(rampa(t, W(7, "mucha", 0) - 0.1, 0.8));
  const col = (x, k) => {
    const A = k === 0;
    const c = A ? [CORAL, "#7E2414"] : ["#5CF2A6", "#0E5A36"];
    return (
      <div style={{ position: "absolute", left: x - 190, top: 520, width: 380 }}>
        <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: "#fff" }}>{A ? "A · 6 h" : "B · 1 h × 6"}</div>
        {[["estudio", tiempo, 0.8], ["memoria", memoria, A ? 0.3 : 0.85]].map(([lbl, p, v], i) => (
          <div key={lbl} style={{ marginTop: 30 }}>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 32, color: "rgba(255,255,255,.75)", textAlign: "center" }}>{lbl}</div>
            <div style={{ height: 70, marginTop: 8, borderRadius: 20, border: `7px solid ${TINTA}`, background: "rgba(0,0,0,.35)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${v * p * 100}%`, background: i === 0 ? "linear-gradient(90deg, #A9B6FF, #6F86FF)" : `linear-gradient(90deg, ${c[0]}, ${c[0]})` }} />
            </div>
          </div>
        ))}
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: "linear-gradient(170deg, #20183F, #0D0A22)", overflow: "hidden" }}>
      <Polvo t={t} n={16} color="200,210,255" />
      {col(290, 0)}
      {col(790, 1)}
      <SombraPro x={290} y={1300} w={200} op={0.4} />
      <Mascota esp={TOBY} x={290} y={1300} alto={260} t={t} cara="triste" ojos={0.5} orejas={8} cab={10} />
      <SombraPro x={790} y={1300} w={200} op={0.4} />
      <Mascota esp={TOBY} x={790} y={1300} alto={260} t={t} semilla={3} cara="feliz" bi={-60} salto={24 * pulso(t, W(7, "memoria", 0.8), 0.4)} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(200,220,255,.15)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function PlanoCierre({ t, t0 }) {
  const vuela = rampa(t, W(8, "mándaselo", 0.2) + 0.1, 1.1);
  const logo = rampa(t, E(8) + 0.1, 0.45);
  const px = lerp(620, 1250, sale(vuela)), py = lerp(900, 380, vuela) - 160 * Math.sin(Math.PI * vuela);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Cuarto t={t} lampara={0.6}>
        <div style={{ position: "absolute", left: 540 - 700, top: 900 - 700, width: 1400, height: 1400, borderRadius: "50%", background: "repeating-conic-gradient(rgba(255,230,170,.08) 0deg 10deg, transparent 10deg 24deg)", transform: `rotate(${t * 8}deg)` }} />
        <Mascota esp={TOBY} x={420} y={1210} alto={540} t={t} cara="feliz" cab={6 * Math.sin(t * 3)} bd={-55 + 6 * Math.sin(t * 5)} salto={24 * pulso(t, W(8, "mándaselo", 0.2), 0.35)} />
        <div style={{ position: "absolute", left: 540, top: 780, width: 120, height: 210, borderRadius: 24, border: `7px solid ${TINTA}`, background: "linear-gradient(160deg, #3C4160, #1E2136)", transform: "rotate(14deg)", boxShadow: "0 18px 20px rgba(0,0,0,.3)" }}>
          <div style={{ position: "absolute", inset: 10, borderRadius: 14, background: "linear-gradient(160deg, #A9F0FF, #5CC8E8)" }} />
        </div>
        <Pila x={820} y={1170} n={6} w={220} />
      </Cuarto>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center", transform: `scale(${rebote(rampa(t, t0 + 0.1, 0.4))}) rotate(-3deg)`, opacity: 1 - Math.min(1, logo * 4) }}>
        <Texto3D tam={112} color="#fff" lado="#2B3770">MÁNDASELO</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: "#fff", opacity: rampa(t, W(8, "estudia", 0.4), 0.3) * (1 - Math.min(1, logo * 4)) }}>al que estudia todo la noche antes</div>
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
      <Acabado t={t} luz={[300, 800]} tono="rgba(255,220,160,.2)" vineta={0.55} />
    </AbsoluteFill>
  );
}

function pinta(pl, t) {
  if (pl.id === "dilema") return <PlanoDilema t={t} />;
  if (pl.id === "cuarto") return <PlanoCuarto t={t} t0={pl.desde} />;
  if (pl.id === "pausa") return <PlanoPausa t={t} t0={pl.desde} />;
  if (pl.id === "curva") return <PlanoCurva t={t} t0={pl.desde} />;
  if (pl.id === "nombre") return <PlanoNombre t={t} t0={pl.desde} />;
  if (pl.id === "resultado") return <PlanoResultado t={t} t0={pl.desde} />;
  return <PlanoCierre t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.4)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><PlanoDilema t={0.4} /></AbsoluteFill>;
}

export function RepasoEspaciado({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.5) => sfx.push({ t: Math.max(0, t), f, vol });
  fx(0, "p-whoosh-corto", 0.35); fx(0.05, "p-golpe-texto", 0.5); fx(0.15, "p-pop", 0.35); fx(0.25, "p-pop", 0.35);
  fx(PLANOS[1].desde - 0.05, "p-whoosh", 0.4);
  for (let k = 0; k < 6; k++) fx(S(2) + k * 0.5, k % 2 ? "p-tac" : "p-tic", 0.25);
  fx(W(2, "todo", 0.7) - 0.1, "p-pagina", 0.5); fx(W(2, "todo", 0.7) + 0.2, "p-pagina", 0.45);
  fx(PLANOS[2].desde - 0.05, "p-whoosh", 0.4); fx(E(3) - 0.3, "p-tension", 0.4);
  const c0 = E(3), c1 = S(4) - 0.15;
  for (let k = 0; k < 3; k++) fx(c0 + (k * (c1 - c0)) / 3, k % 2 ? "p-tac" : "p-tic", 0.55);
  fx(PLANOS[3].desde - 0.05, "p-whoosh-corto", 0.45); fx(W(4, "ebbinghaus", 0.2) - 0.05, "p-pop", 0.4);
  fx(W(4, "tercios", 0.5) - 0.2, "p-error", 0.3);
  const b0 = W(5, "repasas", 0.2) - 0.1, b1 = E(5) + 0.1;
  for (let d = 0; d < 5; d++) fx(b0 + ((d + 1) / 6) * (b1 - b0), "p-pop", 0.35);
  fx(W(5, "frena", 0.6) - 0.1, "p-brillo", 0.4);
  fx(PLANOS[4].desde - 0.6, "p-riser", 0.4); fx(PLANOS[4].desde + 0.25, "p-impacto", 0.85);
  fx(W(6, "trescientos", 0.5) - 0.2, "p-golpe-texto", 0.45);
  fx(PLANOS[5].desde - 0.05, "p-whoosh", 0.4); fx(W(7, "tiempo", 0.3) - 0.2, "p-sube", 0.3); fx(W(7, "memoria", 0.8) - 0.3, "p-brillo", 0.4);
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
