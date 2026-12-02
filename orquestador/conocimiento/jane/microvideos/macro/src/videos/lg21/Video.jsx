/*
 * Logística · LG-21 «El punto de reorden» (lg21-punto-reorden).
 * Una idea: se pide antes de que se acabe: ROP = demanda diaria × tiempo de entrega.
 * Render 2014, cap. 12, ejemplo 7 (iPods: D 8.000, 250 días → d = 32; L = 3 días → ROP = 96; con un día de
 * inventario de seguridad, 96 + 32 = 128). La gráfica de dientes de sierra es ilustrativa (lote de 224).
 * Mismos datos que la actividad de Gen log26-inv-h06-reorden.
 */
import { MANGO, TINTA, Pieza } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Calculo, Tarjeta, Hoja, rampa, pulso, sale, lerp, clamp01 } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  cuantos: W(1, "¿Con", 0.05), pedir: W(1, "pedir?", 0.6), acaban: W(1, "acaban.", 0.95),
  d8000: W(2, "8.000", 0.2), d250: W(2, "250", 0.55), d32: W(2, "32", 0.9),
  tarda: W(3, "tarda", 0.3), tres: W(3, "3", 0.6),
  vacio: W(4, "vacío,", 0.45), sin: W(4, "sin", 0.75), vender: W(4, "vender.", 0.95),
  antes: W(5, "antes:", 0.3), cubrir: W(5, "cubrir", 0.7),
  q32: W(6, "32", 0.35), q96: W(6, "96?", 0.9),
  r96: W(7, "96:", 0.05), r32: W(7, "32", 0.3), r3: W(7, "3", 0.6),
  rop: W(8, "reorden:", 0.3), formula: W(8, "diaria,", 0.6),
  colchon: W(9, "colchón,", 0.3), suma: W(9, "suma", 0.5), r128: W(9, "128.", 0.95),
  cuando: W(10, "cuándo", 0.3), cuanto: W(10, "cuánto.", 0.95),
  ahora: W(11, "Ahora", 0.05),
};
const RETO = { t0: E(6) + 0.2, a: "con 32", b: "con 96", gana: "b", y: 440, pregunta: "¿Con cuántos en el estante pide?" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.d32, f: 0.5 }, { t: M.vender, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.r128, f: 0.6 }];
const im = golpe(GOLPES);

/* gráfica de inventario: baja 32 al día; se pide en 96 y el pedido llega a los 3 días */
const GW = 1000, GH = 560, X0 = 80, X1 = 940, Y0 = 470, YTOP = 120, DIAS = 16, LOTE = 224;
const gx = (d) => X0 + (d * (X1 - X0)) / DIAS;
const gy = (v) => Y0 - ((Y0 - YTOP) * v) / 260;
function Sierra({ p, rop = 96, colchon = 0, pRop = 0, pLlega = 0, tardio = false }) {
  /* tardio: pedir al llegar a 0 → 3 días en cero */
  const pts = [];
  let v = LOTE + colchon, d = 0;
  while (d <= DIAS) {
    pts.push([gx(d), gy(v)]);
    const sig = v - 32;
    if (tardio) {
      if (sig < 0) { pts.push([gx(d + 1), gy(0)]); pts.push([gx(d + 4), gy(0)]); pts.push([gx(d + 4), gy(LOTE)]); v = LOTE; d += 4; continue; }
    } else if (sig < colchon + 1e-6 && v - 32 <= colchon) { pts.push([gx(d + 1), gy(colchon)]); pts.push([gx(d + 1), gy(colchon + LOTE)]); v = colchon + LOTE; d += 1; continue; }
    v = sig; d += 1;
  }
  const dd = pts.map((q, i) => `${i ? "L" : "M"}${q[0]},${q[1]}`).join(" ");
  return (
    <svg width={GW} height={GH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={X0} x2={X1} y1={Y0} y2={Y0} stroke={TINTA} strokeWidth={6} />
      <path d={dd} fill="none" stroke={tardio ? ROJO3 : TINTA} strokeWidth={8} strokeLinejoin="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />
      {tardio && p > 0.45 && <rect x={gx(7)} y={gy(0) - 30} width={gx(10) - gx(7)} height={30} fill={ROJO3} opacity={0.35 * clamp01((p - 0.45) * 4)} />}
      {pRop > 0 && <line x1={X0} x2={X0 + (X1 - X0) * sale(pRop)} y1={gy(rop + colchon)} y2={gy(rop + colchon)} stroke={VERDE3} strokeWidth={7} strokeDasharray="20 12" />}
    </svg>
  );
}

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "datos", desde: S(2) - 0.3, entra: "barrido" },
  { tipo: "rop", desde: S(5) - 0.3, entra: "zoom" },
  { tipo: "excel", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* estante de iPods que se vacía */
function Estante({ x, y, n, max = 12, p = 1 }) {
  return (
    <div style={{ position: "absolute", left: x - 230, top: y, width: 460, height: 360, opacity: p }}>
      <div style={{ position: "absolute", inset: 0, background: "#F4EBDD", border: `8px solid ${TINTA}`, borderRadius: 16 }} />
      {[0, 1, 2].map((f) => <div key={f} style={{ position: "absolute", left: 0, right: 0, top: 110 + f * 110, height: 8, background: TINTA }} />)}
      {Array.from({ length: max }, (_, k) => k < n && <div key={k} style={{ position: "absolute", left: 26 + (k % 4) * 106, top: 30 + Math.floor(k / 4) * 110, width: 72, height: 76, borderRadius: 12, background: "#E9EEF5", border: `6px solid ${TINTA}`, fontSize: 40, textAlign: "center", lineHeight: "64px" }}>🎵</div>)}
    </div>
  );
}

/* ═════ 1 · ¿Cuándo volver a pedir? ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.08, x: 540, y: 820 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }]);
  const n = cierre ? 12 : Math.max(0, 12 - Math.floor(t * 3.2));
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="iPODS" icono="♪">
      <Estante x={330} y={380} n={n} />
      <Cifra x={330} y={300} txt={`${n}`} p={1} tam={110} color={n < 4 ? ROJO3 : TINTA} />
      <Rotulo x={760} y={380} txt="¿cuándo pido?" p={cierre ? 1 : rampa(t, M.pedir - 0.4, 0.3)} tam={50} fondo={MANGO} giro={3} />
      <Rotulo x={760} y={520} txt="✗ cuando se acaban" p={cierre ? 0 : rampa(t, M.acaban - 0.4, 0.3)} tam={42} fondo={ROJO3} color="#fff" giro={-2} />
      <Actor esp="hamster-gorra" x={800} t={t} alto={300} cara={cierre ? "guino" : n < 3 ? "triste" : "tranquila"} cab={10 * pulso(t, M.pedir - 0.3, 1.2)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 2–4 · 32 al día y 3 días de entrega ═════ */
function Datos({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(4), b: E(4), s: 1.04, x: 540, y: 900 }]);
  const camion = sale(rampa(t, M.tarda - 0.3, 1.6));
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero={null} icono="♪">
      <Calculo x={540} y={230} partes="8.000 ÷ 250 =" res="32 al día" p={rampa(t, M.d8000 - 0.3, 0.3)} pr={rampa(t, M.d32 - 0.3, 0.3)} tam={60} />
      {[0, 1, 2].map((k) => <Tarjeta key={k} x={250 + k * 290} y={380} w={250} ic="📅" titulo={`día ${k + 1}`} p={rampa(t, M.tres - 0.3 + k * 0.15, 0.3)} fondo={t > M.sin - 0.3 ? "#FFE1D8" : "#FFF6E0"} tam={40} />)}
      <Pieza src="art/camion-lleno.png" x={lerp(-200, 820, camion)} y={830} w={300} op={rampa(t, M.tarda - 0.4, 0.2)} />
      <Rotulo x={540} y={970} txt="entrega: 3 días" p={rampa(t, M.tres, 0.3)} tam={46} fondo="#DDE3FF" />
      <Pizarron x={540} y={1060} w={GW} h={GH * 0.7} p={rampa(t, M.vacio - 0.5, 0.3)} titulo="">
        <div style={{ position: "absolute", inset: 0, transform: "scale(.7)", transformOrigin: "0 0" }}><Sierra p={rampa(t, M.vacio - 0.3, 1.6)} tardio /></div>
      </Pizarron>
      <Rotulo x={540} y={1440} txt="3 días sin nada que vender" p={rampa(t, M.vender - 0.4, 0.3)} tam={42} fondo={ROJO3} color="#fff" giro={-2} />
      <Actor esp="hamster-gorra" x={930} y={1560} t={t} alto={240} cara={t > M.sin - 0.3 ? "triste" : "feliz"} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 5–10 · El punto de reorden ═════ */
function Rop({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(7), b: E(8), s: 1.04, x: 540, y: 900 }, { a: S(10), b: E(10), s: 1.0, x: 540, y: 968 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const col = rampa(t, M.colchon - 0.3, 0.6) > 0 ? 32 * sale(rampa(t, M.colchon - 0.3, 0.6)) : 0;
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="iPODS" icono="♪">
      <Pizarron x={540} y={170} w={GW} h={GH} p={1} titulo="iPods en el estante">
        <Sierra p={rampa(t, S(5) - 0.2, 1.4)} rop={96} colchon={col} pRop={rampa(t, M.cubrir - 0.3, 0.5)} />
        <div style={{ position: "absolute", left: X1 - 40, top: gy(96 + col) - 70, fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: VERDE3, opacity: rampa(t, M.r96 - 0.2, 0.3) }}>{col > 16 ? "128" : "96"}</div>
      </Pizarron>
      <div style={{ opacity: enReto ? 0 : 1 }}>
        <Rotulo x={540} y={820} txt="pedir antes: lo justo para 3 días" p={rampa(t, M.antes - 0.3, 0.3) * (1 - rampa(t, S(7) - 0.3, 0.3))} tam={42} fondo="#DDF3E6" />
      </div>
      <Calculo x={540} y={830} partes="32 × 3 =" res="96" p={rampa(t, M.r32 - 0.3, 0.3)} pr={rampa(t, M.r96, 0.3)} tam={64} />
      <Rotulo x={540} y={960} txt="ROP = demanda diaria × entrega" p={rampa(t, M.rop - 0.3, 0.3)} tam={44} fondo={VERDE3} color="#fff" />
      <Calculo x={540} y={1090} partes="96 + 32 =" res="128" p={rampa(t, M.suma - 0.3, 0.3)} pr={rampa(t, M.r128 - 0.3, 0.3)} tam={56} fondo="#FFF1C4" />
      <Tarjeta x={300} y={1200} w={420} titulo="ROP: cuándo" p={rampa(t, M.cuando - 0.3, 0.3)} tam={44} fondo="#DDF3E6" />
      <Tarjeta x={780} y={1200} w={420} titulo="EOQ: cuánto" p={rampa(t, M.cuanto - 0.4, 0.3)} tam={44} fondo="#DDE3FF" />
      <Actor esp="hamster-gorra" x={930} y={1560} t={t} alto={230} cara={t > M.r96 ? "feliz" : "tranquila"} bd={-40 * pulso(t, M.r96, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 11 · Ahora tú ═════ */
function Excel({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="iPODS" icono="♪">
      <Hoja x={540} y={170} titulo="Excel · punto de reorden" cols={["", "Fórmula", "Valor"]} anchos={[260, 440, 220]}
        filas={[["d", "=8000/250", "32"], ["ROP", "=d*3", "96"], ["+ colchón", "=ROP+d", "128"]]} p={rampa(t, S(11) - 0.3, 0.35)} pf={(i) => rampa(t, S(11) + i * 0.25, 0.3)} tam={54} />
      <Actor esp="hamster-gorra" x={860} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "datos") return <Datos t={t} />;
  if (p.tipo === "rop") return <Rop t={t} />;
  if (p.tipo === "excel") return <Excel t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); for (let k = 0; k < 12; k++) fx(k / 3.2, "pop-suave", 0.12); fx(M.pedir - 0.4, "toc-grave", 0.3); fx(M.acaban - 0.4, "golpe", 0.3);
fx(S(2) - 0.3, "whoosh", 0.35); fx(M.d32 - 0.3, "ding", 0.3); fx(M.tarda - 0.3, "camion", 0.3); for (let k = 0; k < 3; k++) fx(M.tres - 0.3 + k * 0.15, "papel", 0.22);
fx(M.vacio - 0.3, "tiza-larga", 0.28); fx(M.vender - 0.4, "bocina-grave", 0.22);
fx(S(5) - 0.3, "whoosh", 0.35); fx(M.cubrir - 0.3, "tiza-larga", 0.28);
sfxReto(fx, RETO.t0);
fx(M.r96, "ding-doble", 0.32); fx(M.rop - 0.3, "sello", 0.3); fx(M.colchon - 0.3, "sube", 0.3); fx(M.r128 - 0.3, "ding", 0.3);
fx(M.cuando - 0.3, "pop", 0.25); fx(M.cuanto - 0.4, "pop", 0.25);
fx(S(11) - 0.3, "whoosh", 0.35); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(32|96:?|reorden:?|128\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG21 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg21-punto-reorden.mp3", golpes: GOLPES, reto: RETO });
