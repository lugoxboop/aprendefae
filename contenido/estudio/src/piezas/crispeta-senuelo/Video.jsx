/*
 * crispeta-senuelo · «La crispeta mediana» — efecto señuelo. Voz: Juan. ~36 s. Nivel Toby (1-dic-2026).
 * Historia: en el cine, pequeña $10.000, mediana $17.000, grande $18.000 (precios de ejemplo).
 * Pausa que reta. Toby pide la grande. Giro: la mediana cuelga de un anzuelo: es el señuelo.
 * Dato: experimento de Dan Ariely (2008): con señuelo 84 % elige la opción cara; sin él, 32 %.
 * Cifras y fuentes en fuentes.md. Kit visual y de sonido: src/comun/pro.jsx y sonido/sfx-pro.py.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mascota, TINTA, CREMA, MANGO } from "../../comun/base.jsx";
import { Reel } from "../../comun/Reel.jsx";
import { crearTiempo, clamp01, lerp, suave, sale, rampa, rebote, pulso, FPS } from "../../comun/tiempo.js";
import { Logo, CORAL, VERDE, ARTE_MARCA } from "../../comun/marca.jsx";
import { Acabado, SombraPro, Polvo, Texto3D, Destello, MusicaPro, azar } from "../../comun/pro.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.2, 0.25, 1.5, 0.15, 0.2, 0.25, 0.2], cola: 1.7, recorta: true, ritmo: 1.08 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro";
const ROJO = "#D7263D", ROJO_O = "#8E1426";

/* ── caja de crispetas con rayas, crispetas con volumen y vapor ── */
function Crispeta({ x, y, h = 320, t = 0, brillo = 0, op = 1, giro = 0, semilla = 0, gris = 0 }) {
  const w = h * 0.72;
  const granos = Array.from({ length: 16 }, (_, k) => {
    const a = (k / 16) * Math.PI, r = 0.5 + 0.5 * azar(k + semilla);
    return { cx: w * 0.5 + Math.cos(a) * w * 0.42 * r * (k % 2 ? 1 : -1), cy: -h * 0.06 - Math.sin(a) * h * 0.18 * r - 10 * azar(k + 3), r: w * (0.1 + 0.05 * azar(k + 7)) };
  });
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, opacity: op, transform: `rotate(${giro}deg)`, transformOrigin: "50% 100%", filter: `drop-shadow(0 26px 24px rgba(0,0,0,.45)) grayscale(${gris})` }}>
      {/* vapor */}
      {[0, 1, 2].map((k) => (
        <div key={k} style={{ position: "absolute", left: w * (0.3 + 0.2 * k) - 10, top: -h * 0.45 - 30 * ((t * 0.7 + k * 0.33) % 1), width: 20, height: 70, borderRadius: 20, background: "rgba(255,255,255,.35)", filter: "blur(8px)", opacity: 1 - ((t * 0.7 + k * 0.33) % 1) }} />
      ))}
      {/* crispetas */}
      <svg width={w} height={h * 0.4} viewBox={`0 ${-h * 0.32} ${w} ${h * 0.4}`} style={{ position: "absolute", left: 0, top: -h * 0.32, overflow: "visible" }}>
        <defs><radialGradient id={`cr${semilla}`} cx="38%" cy="30%" r="70%"><stop offset="0" stopColor="#FFFDF2" /><stop offset=".7" stopColor="#FBE7B5" /><stop offset="1" stopColor="#E9C578" /></radialGradient></defs>
        {granos.map((g, k) => <circle key={k} cx={g.cx} cy={g.cy + 2 * Math.sin(t * 3 + k)} r={g.r} fill={`url(#cr${semilla})`} stroke={TINTA} strokeWidth="5" />)}
      </svg>
      {/* caja */}
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 100% 0, 86% 100%, 14% 100%)", background: `repeating-linear-gradient(90deg, ${ROJO} 0 ${w / 7}px, #FFF6EA ${w / 7}px ${(2 * w) / 7}px)` }} />
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(0 0, 100% 0, 86% 100%, 14% 100%)", background: "linear-gradient(90deg, rgba(0,0,0,.18), transparent 30%, transparent 65%, rgba(0,0,0,.25))" }} />
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}><polygon points={`0,0 ${w},0 ${w * 0.86},${h} ${w * 0.14},${h}`} fill="none" stroke={TINTA} strokeWidth="9" strokeLinejoin="round" /></svg>
      {brillo > 0 && <div style={{ position: "absolute", left: -w * 0.4, top: -h * 0.5, width: w * 1.8, height: h * 1.6, borderRadius: "50%", background: `radial-gradient(rgba(255,240,150,${0.55 * brillo}), transparent 65%)`, mixBlendMode: "screen" }} />}
    </div>
  );
}

/* etiqueta de precio que cae y rebota */
function Precio({ x, y, p, txt, color = TINTA, fondo = CREMA, tam = 58 }) {
  if (p <= 0) return null;
  const e = rebote(Math.min(1, p));
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, ${(1 - Math.min(1, p * 1.5)) * -80}px) scale(${e}) rotate(${-4 + 8 * azar(x)}deg)`, opacity: Math.min(1, p * 3) }}>
      <div style={{ background: fondo, border: `7px solid ${TINTA}`, borderRadius: 22, padding: "6px 20px 10px", fontFamily: "Sora", fontWeight: 800, fontSize: tam, color, whiteSpace: "nowrap", boxShadow: "0 12px 0 rgba(0,0,0,.3)" }}>{txt}</div>
    </div>
  );
}

/* fondo de cine: telón con pliegues, marquesina con bombillos, mostrador con brillo */
function Cine({ t, luces = 1, children, mostrador = 1130 }) {
  const bombillos = Array.from({ length: 13 }, (_, k) => {
    const on = (Math.floor(t * 6) + k) % 3 !== 0;
    return <div key={k} style={{ position: "absolute", left: 90 + k * 75, top: 300, width: 26, height: 26, borderRadius: "50%", background: on ? "#FFE58A" : "#7A5A2A", boxShadow: on ? `0 0 ${22 * luces}px #FFD84A` : "none" }} />;
  });
  return (
    <AbsoluteFill style={{ background: "#2A0A12", overflow: "hidden" }}>
      {/* telón del fondo (desenfocado) */}
      <AbsoluteFill style={{ background: `repeating-linear-gradient(90deg, #6E0F1F 0 40px, #9E1C30 40px 80px, #6E0F1F 80px 120px)`, filter: "blur(4px) brightness(.75)", transform: `translateX(${6 * Math.sin(t * 0.5)}px)` }} />
      <AbsoluteFill style={{ background: "radial-gradient(70% 45% at 50% 40%, rgba(255,200,120,.25), transparent 70%)" }} />
      {/* marquesina */}
      <div style={{ position: "absolute", left: 60, top: 250, width: 960, height: 130, borderRadius: 26, background: "linear-gradient(#3B1A10, #24100A)", border: `8px solid ${TINTA}`, boxShadow: "0 20px 40px rgba(0,0,0,.5)" }} />
      {bombillos}
      {children}
      {/* mostrador */}
      <div style={{ position: "absolute", left: -40, right: -40, top: mostrador, height: 60, background: "linear-gradient(#E9D4B4, #CBB08A)", borderTop: `8px solid ${TINTA}`, boxShadow: "0 16px 30px rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", left: -40, right: -40, top: mostrador + 60, height: 900, background: `linear-gradient(${ROJO_O}, #4A0A14)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: mostrador + 8, height: 8, background: "rgba(255,255,255,.45)" }} />
    </AbsoluteFill>
  );
}

/* granos que saltan (palomitas reventando) */
function Saltos({ t, x, y, desde, n = 10 }) {
  return Array.from({ length: n }, (_, k) => {
    const t0 = desde + k * 0.17 + 0.1 * azar(k);
    const g = t - t0;
    if (g < 0 || g > 0.9) return null;
    const vx = (azar(k + 2) - 0.5) * 500, vy = -700 - 300 * azar(k + 5);
    return <div key={k} style={{ position: "absolute", left: x + vx * g - 16, top: y + vy * g + 1500 * g * g - 16, width: 32, height: 28, borderRadius: "45% 55% 50% 50%", background: "radial-gradient(circle at 35% 30%, #FFFDF2, #F1D493)", border: `4px solid ${TINTA}`, transform: `rotate(${g * 400}deg)` }} />;
  });
}

const PLANOS = [
  { id: "cine", desde: 0, entra: "corte" },
  { id: "pausa", desde: S(3) - 0.2, entra: "zoom" },
  { id: "elige", desde: S(4) - 0.25, entra: "barrido" },
  { id: "anzuelo", desde: S(5) - 0.25, entra: "barrido-izq" },
  { id: "datos", desde: S(7) - 0.25, entra: "zoom" },
  { id: "cierre", desde: S(8) - 0.25, entra: "barrido" },
];
const XS = [235, 540, 845], HS = [270, 350, 430];

function PlanoCine({ t }) {
  const ent = (k) => sale(rampa(t, 0.02 + k * 0.08, 0.35));
  const precios = [W(2, "diez", 0.2), W(2, "diecisiete", 0.5), W(2, "dieciocho", 0.8)];
  const s = 1.06 - 0.04 * suave(rampa(t, 0, 3));
  return (
    <AbsoluteFill style={{ transform: `scale(${s})` }}>
      <Cine t={t}>
        <Polvo t={t} n={20} />
        {XS.map((x, k) => <SombraPro key={"s" + k} x={x} y={1135} w={HS[k] * 0.8} op={0.4} />)}
        {XS.map((x, k) => <Crispeta key={k} x={x} y={1135 + 40 * (1 - ent(k))} h={HS[k] * (0.85 + 0.15 * ent(k))} t={t} semilla={k} />)}
        <Saltos t={t} x={845} y={700} desde={0.2} n={8} />
      </Cine>
      {XS.map((x, k) => <Precio key={"p" + k} x={x} y={1170} p={rampa(t, precios[k] - 0.05, 0.3)} txt={["$10.000", "$17.000", "$18.000"][k]} tam={50} />)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, display: "flex", justifyContent: "center", transform: `scale(${1.1 - 0.1 * ent(0)})` }}>
        <Texto3D tam={80} color={MANGO} lado="#B88A12" estilo={{ textAlign: "center", lineHeight: 1.05 }}>¿PEQUEÑA, MEDIANA<br />O GRANDE?</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1275, textAlign: "center", fontFamily: "Inter", fontWeight: 700, fontSize: 30, color: "rgba(255,255,255,.6)", opacity: rampa(t, precios[0], 0.3) }}>precios de ejemplo</div>
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,200,130,.22)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function PlanoPausa({ t, t0 }) {
  const c0 = E(3), c1 = S(4) - 0.15;
  const cuenta = clamp01((t - c0) / (c1 - c0));
  const foco = t < c0 ? -1 : Math.min(2, Math.floor(cuenta * 3));
  const num = t >= c0 && t < c1 ? 3 - foco : null;
  return (
    <AbsoluteFill>
      <Cine t={t} luces={0.4}>
        {XS.map((x, k) => <SombraPro key={"s" + k} x={x} y={1135} w={HS[k] * 0.8} op={0.4} />)}
        {XS.map((x, k) => <Crispeta key={k} x={x} y={1135 - (foco === k ? 30 : 0)} h={HS[k] * (foco === k ? 1.08 : 1)} t={t} semilla={k} brillo={foco === k ? 1 : 0} op={foco === -1 || foco === k ? 1 : 0.55} />)}
      </Cine>
      {XS.map((x, k) => <Precio key={"p" + k} x={x} y={1170} p={1} txt={["$10.000", "$17.000", "$18.000"][k]} tam={50} />)}
      <AbsoluteFill style={{ background: "rgba(10,2,6,.45)" }} />
      {foco >= 0 && <div style={{ position: "absolute", left: XS[foco] - 260, top: -200, width: 520, height: 1500, background: "linear-gradient(rgba(255,240,190,.35), rgba(255,240,190,0) 90%)", clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)", filter: "blur(14px)" }} />}
      <div style={{ position: "absolute", left: 0, right: 0, top: 440, display: "flex", justifyContent: "center", transform: `scale(${rebote(rampa(t, t0 + 0.05, 0.4))})` }}>
        <Texto3D tam={96} color={MANGO} lado="#B88A12">⏸ PAUSA</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 570, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 60, color: "#fff", opacity: rampa(t, W(3, "cuál", 0.3) - 0.1, 0.3) }}>¿Cuál escoges tú?</div>
      {num && (
        <div style={{ position: "absolute", left: 540 - 85, top: 640, width: 170, height: 170 }}>
          <svg width="170" height="170" style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}>
            <circle cx="85" cy="85" r="70" stroke="rgba(255,255,255,.15)" strokeWidth="16" fill="none" />
            <circle cx="85" cy="85" r="70" stroke={MANGO} strokeWidth="16" fill="none" strokeDasharray={440} strokeDashoffset={440 * cuenta} strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 90, color: "#fff", transform: `scale(${1 + 0.25 * pulso((cuenta * 3) % 1, 0, 0.3)})` }}>{num}</div>
        </div>
      )}
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,220,170,.15)" vineta={0.7} />
    </AbsoluteFill>
  );
}

function PlanoElige({ t, t0 }) {
  const coge = W(4, "grande", 0.3);
  const g = sale(rampa(t, coge - 0.1, 0.4));
  const mil = rampa(t, W(4, "mil", 0.5) - 0.1, 0.3);
  const s = lerp(1.0, 1.08, suave(rampa(t, t0, 3)));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${s})` }}>
        <Cine t={t} mostrador={1240}>
          <Polvo t={t} n={16} />
          <SombraPro x={440} y={1250} w={320} op={0.4} />
          <Mascota esp={TOBY} x={440} y={1250} alto={560} t={t} cara={t > coge ? "feliz" : "tranquila"} bd={t > coge ? -95 : -20} bi={t > coge ? -30 : 0} salto={40 * pulso(t, coge, 0.4)} cab={4 * Math.sin(t * 3)} />
          <Crispeta x={lerp(830, 650, g)} y={lerp(1245, 960, g)} h={lerp(390, 470, g)} t={t} semilla={2} giro={lerp(0, 10, g)} brillo={g} />
          <Saltos t={t} x={650} y={560} desde={coge} n={12} />
        </Cine>
      </AbsoluteFill>
      {mil > 0 && (
        <div style={{ position: "absolute", left: 540, top: 410, transform: `translateX(-50%) scale(${rebote(Math.min(1, mil))}) rotate(-4deg)` }}>
          <div style={{ background: VERDE, border: `8px solid ${TINTA}`, borderRadius: 30, padding: "10px 34px 16px", textAlign: "center", boxShadow: "0 14px 0 rgba(0,0,0,.3)" }}>
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 90, color: "#fff", lineHeight: 1 }}>+$1.000</div>
            <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: "#E9FFF2" }}>por la grande</div>
          </div>
        </div>
      )}
      <Destello t={t} t0={coge} d={0.2} op={0.5} />
      <Acabado t={t} luz={[620, 800]} tono="rgba(255,220,150,.25)" vineta={0.55} />
    </AbsoluteFill>
  );
}

function PlanoAnzuelo({ t, t0 }) {
  const sube = sale(rampa(t, W(5, "mediana", 0.2) - 0.05, 0.6));
  const ganga = rampa(t, W(5, "ganga", 0.9) - 0.15, 0.35);
  const hit = W(6, "señuelo", 0.6) - 0.05;
  const g = Math.max(0, t - hit);
  const temblor = t >= hit ? 18 * Math.exp(-g * 7) : 0;
  const balanceo = 6 * Math.sin(t * 2.4) * (1 - 0.5 * sube);
  const yM = lerp(1135, 860, sube);
  return (
    <AbsoluteFill style={{ transform: `translate(${temblor * Math.sin(t * 80)}px, ${temblor * Math.cos(t * 67)}px)` }}>
      <Cine t={t} luces={0.7}>
        <SombraPro x={250} y={1135} w={200} op={0.4} />
        <Crispeta x={250} y={1135} h={250} t={t} semilla={0} gris={0.6 * ganga} op={1 - 0.3 * ganga} />
        <SombraPro x={830} y={1135} w={310} op={0.4} />
        <Crispeta x={830} y={1135} h={390 * (1 + 0.08 * ganga)} t={t} semilla={2} brillo={ganga} />
        {/* hilo + anzuelo: la mediana sube colgada */}
        <div style={{ position: "absolute", left: 540, top: 0, transformOrigin: "50% 0", transform: `rotate(${balanceo}deg)` }}>
          <div style={{ position: "absolute", left: -2, top: 0, width: 4, height: yM - 320 - 60, background: "rgba(255,255,255,.8)" }} />
          <svg width="80" height="110" viewBox="0 0 40 55" style={{ position: "absolute", left: -40, top: yM - 320 - 70 }}>
            <path d="M20 0 L20 30 Q20 48 8 46 Q0 44 2 36" fill="none" stroke="#C9D1E4" strokeWidth="5" strokeLinecap="round" />
            <path d="M2 36 L8 33" stroke="#C9D1E4" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <div style={{ position: "absolute", left: 0, top: 0 }}>
            <Crispeta x={0} y={yM} h={320} t={t} semilla={1} />
          </div>
        </div>
      </Cine>
      {ganga > 0 && t < hit && <div style={{ position: "absolute", left: 830, top: 560, transform: `translateX(-50%) scale(${rebote(Math.min(1, ganga))}) rotate(6deg)` }}>
        <div style={{ background: MANGO, border: `8px solid ${TINTA}`, borderRadius: 24, padding: "6px 26px 12px", fontFamily: "Sora", fontWeight: 800, fontSize: 62, color: TINTA, boxShadow: "0 12px 0 rgba(0,0,0,.3)" }}>¡GANGA!</div>
      </div>}
      {t >= hit && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 420, display: "flex", justifyContent: "center", transform: `scale(${g < 0.2 ? 2.4 - 1.4 * sale(g / 0.2) : 1 + 0.04 * Math.sin(g * 6) * Math.exp(-g)}) rotate(-4deg)` }}>
          <Texto3D tam={112} color="#fff" lado="#7E2414" prof={14}>EFECTO<br />SEÑUELO</Texto3D>
        </div>
      )}
      <Destello t={t} t0={hit} d={0.28} op={0.9} />
      <Acabado t={t} luz={[540, 760]} tono="rgba(255,210,150,.22)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function PlanoDatos({ t, t0 }) {
  const a = sale(rampa(t, W(7, "ochenta", 0.4) - 0.3, 0.9));
  const b = sale(rampa(t, W(7, "treinta", 0.85) - 0.3, 0.9));
  const fuente = rampa(t, W(7, "ariely", 0.2) - 0.1, 0.3);
  const barra = (x, p, val, color, tit) => (
    <div style={{ position: "absolute", left: x - 160, top: 560, width: 320, height: 680 }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 36, letterSpacing: 2, color: "#FFE3D8" }}>{tit}</div>
      <div style={{ position: "absolute", left: 40, right: 40, bottom: 0, height: 560, borderRadius: 26, border: `8px solid ${TINTA}`, background: "rgba(0,0,0,.35)", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${val * p}%`, background: `linear-gradient(90deg, ${color[0]}, ${color[1]})`, borderTop: p > 0 ? `6px solid ${TINTA}` : "none" }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 560 * (val / 100) * p + 20, textAlign: "center", opacity: p > 0 ? 1 : 0 }}>
        <Texto3D tam={96} color="#fff" lado={color[2]} prof={8}>{Math.round(val * p)} %</Texto3D>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 40%, #6E1A2A, #2A0A12 75%)", overflow: "hidden" }}>
      <Polvo t={t} n={18} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: "#fff", opacity: rampa(t, t0 + 0.1, 0.3) }}>Eligieron la opción cara</div>
      {fuente > 0 && <div style={{ position: "absolute", left: 540, top: 380, transform: `translateX(-50%) scale(${rebote(Math.min(1, fuente))})` }}>
        <div style={{ background: CREMA, border: `6px solid ${TINTA}`, borderRadius: 20, padding: "6px 22px", fontFamily: "Inter", fontWeight: 800, fontSize: 32, color: TINTA, whiteSpace: "nowrap" }}>Experimento de Dan Ariely · 2008</div>
      </div>}
      {barra(310, a, 84, ["#FF8E6E", CORAL, "#7E2414"], "CON SEÑUELO")}
      {barra(770, b, 32, ["#7C8BFF", "#2747F5", "#14207A"], "SIN SEÑUELO")}
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,200,160,.18)" vineta={0.6} />
    </AbsoluteFill>
  );
}

function PlanoCierre({ t, t0 }) {
  const vuela = rampa(t, W(8, "mándaselo", 0.2) + 0.1, 1.1);
  const logo = rampa(t, E(8) + 0.1, 0.45);
  const px = lerp(620, 1250, sale(vuela)), py = lerp(900, 380, vuela) - 160 * Math.sin(Math.PI * vuela);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Cine t={t} mostrador={1300}>
        <div style={{ position: "absolute", left: 540 - 700, top: 900 - 700, width: 1400, height: 1400, borderRadius: "50%", background: "repeating-conic-gradient(rgba(255,220,150,.12) 0deg 10deg, transparent 10deg 24deg)", transform: `rotate(${t * 8}deg)` }} />
        <SombraPro x={400} y={1300} w={320} op={0.4} />
        <Mascota esp={TOBY} x={400} y={1300} alto={540} t={t} cara="feliz" cab={6 * Math.sin(t * 3)} bd={-55 + 6 * Math.sin(t * 5)} salto={24 * pulso(t, W(8, "mándaselo", 0.2), 0.35)} />
        <div style={{ position: "absolute", left: 520, top: 860, width: 120, height: 210, borderRadius: 24, border: `7px solid ${TINTA}`, background: "linear-gradient(160deg, #3C4160, #1E2136)", transform: "rotate(14deg)", boxShadow: "0 18px 20px rgba(0,0,0,.3)" }}>
          <div style={{ position: "absolute", inset: 10, borderRadius: 14, background: "linear-gradient(160deg, #A9F0FF, #5CC8E8)" }} />
        </div>
        <Crispeta x={800} y={1300} h={360} t={t} semilla={2} brillo={0.4} />
      </Cine>
      <div style={{ position: "absolute", left: 0, right: 0, top: 430, display: "flex", justifyContent: "center", transform: `scale(${rebote(rampa(t, t0 + 0.1, 0.4))}) rotate(-3deg)`, opacity: 1 - logo }}>
        <Texto3D tam={112} color="#fff" lado="#7E2414">MÁNDASELO</Texto3D>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 570, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: "#fff", opacity: rampa(t, W(8, "siempre", 0.4), 0.3) * (1 - logo) }}>al que siempre pide la grande</div>
      <Logo p={logo} y={430} />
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
      <Acabado t={t} luz={[540, 600]} tono="rgba(255,230,170,.25)" vineta={0.5} />
    </AbsoluteFill>
  );
}

function pinta(pl, t) {
  if (pl.id === "cine") return <PlanoCine t={t} />;
  if (pl.id === "pausa") return <PlanoPausa t={t} t0={pl.desde} />;
  if (pl.id === "elige") return <PlanoElige t={t} t0={pl.desde} />;
  if (pl.id === "anzuelo") return <PlanoAnzuelo t={t} t0={pl.desde} />;
  if (pl.id === "datos") return <PlanoDatos t={t} t0={pl.desde} />;
  return <PlanoCierre t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.4)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><PlanoCine t={0.4} /></AbsoluteFill>;
}

export function CrispetaSenuelo({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.5) => sfx.push({ t: Math.max(0, t), f, vol });
  fx(0, "p-whoosh-corto", 0.35); fx(0.05, "p-golpe-texto", 0.5);
  [0.02, 0.1, 0.18].forEach((d) => fx(d + 0.1, "p-pop", 0.35));
  for (let k = 0; k < 8; k++) fx(0.2 + k * 0.17, "p-pop", 0.15);
  fx(W(2, "diez", 0.2) - 0.05, "p-golpe-texto", 0.4); fx(W(2, "diecisiete", 0.5) - 0.05, "p-golpe-texto", 0.4); fx(W(2, "dieciocho", 0.8) - 0.05, "p-golpe-texto", 0.45);
  fx(PLANOS[1].desde - 0.05, "p-whoosh", 0.4);
  const c0 = E(3), c1 = S(4) - 0.15;
  for (let k = 0; k < 3; k++) fx(c0 + (k * (c1 - c0)) / 3, k % 2 ? "p-tac" : "p-tic", 0.55);
  fx(E(3) - 0.3, "p-tension", 0.4);
  fx(PLANOS[2].desde - 0.05, "p-whoosh", 0.4); fx(W(4, "grande", 0.3), "p-caja", 0.4);
  for (let k = 0; k < 12; k++) fx(W(4, "grande", 0.3) + k * 0.17, "p-pop", 0.18);
  fx(W(4, "mil", 0.5) - 0.1, "p-brillo", 0.4);
  fx(PLANOS[3].desde - 0.05, "p-whoosh-corto", 0.45); fx(W(5, "mediana", 0.2) - 0.05, "p-riser", 0.3);
  fx(W(5, "ganga", 0.9) - 0.15, "p-brillo", 0.45);
  const hit = W(6, "señuelo", 0.6) - 0.05;
  fx(hit - 1.2, "p-riser", 0.4); fx(hit, "p-impacto", 0.85);
  fx(PLANOS[4].desde - 0.05, "p-whoosh", 0.4); fx(W(7, "ariely", 0.2) - 0.1, "p-pop", 0.4);
  fx(W(7, "ochenta", 0.4) - 0.3, "p-sube", 0.4); fx(W(7, "treinta", 0.85) - 0.3, "p-sube", 0.3);
  fx(PLANOS[5].desde - 0.05, "p-whoosh", 0.4); fx(W(8, "mándaselo", 0.2) + 0.1, "p-whoosh-corto", 0.45);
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
