/*
 * Logística · LG-09 «Ponderado» (lg09-ponderado).
 * Una idea: promedio móvil ponderado; los pesos suman 1 y lo reciente pesa más.
 * Jacobs y Chase 2014, cap. 18, «Promedio móvil ponderado» (p. 452), ejemplo: pesos 0,4 (t−1),
 * 0,3 (t−2), 0,2 (t−3), 0,1 (t−4); ventas meses 1-4: 100, 90, 105, 95 → F5 = 0,4·95 + 0,3·105 +
 * 0,2·90 + 0,1·100 = 97,5; si el mes 5 vende 110 → F6 = 0,4·110 + 0,3·95 + 0,2·105 + 0,1·90 = 102,5.
 * «La experiencia y el método de prueba y error son las formas más sencillas de elegir los pesos.»
 */
import { CREMA, MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, miles, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Calculo, Pizarron, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  pasado: W(1, "pasado,", 0.2), pesa: W(1, "¿pesa", 0.4), cuatro: W(1, "cuatro", 0.8),
  no: W(2, "no.", 0.2), reciente: W(2, "reciente", 0.5), futuro: W(2, "futuro.", 0.9),
  peso: W(3, "peso", 0.15), p40: W(3, "40", 0.4), p30: W(3, "30", 0.55), p20: W(3, "20", 0.75), p10: W(3, "10", 0.85),
  sumar: W(4, "sumar", 0.3), cien: W(4, "100", 0.8),
  v100: W(5, "100,", 0.3), v90: W(5, "90,", 0.5), v105: W(5, "105", 0.7), v95: W(5, "95.", 0.9),
  a95: W(6, "95", 0.05), r38: W(6, "38.", 0.3), a105: W(6, "105", 0.55), r315: W(6, "31,5.", 0.9),
  a90: W(7, "90", 0.05), r18: W(7, "18.", 0.3), a100: W(7, "100", 0.6), r10: W(7, "10.", 0.95),
  r975: W(9, "97,5.", 0.05), ponderado: W(9, "ponderado.", 0.9),
  vende: W(10, "vende", 0.2), v110: W(10, "110,", 0.3), corre: W(10, "corre", 0.5), puesto: W(10, "puesto", 0.6), r1025: W(10, "102,5.", 0.95),
  como: W(11, "¿Cómo", 0.05), experiencia: W(11, "experiencia,", 0.5), probando: W(11, "probando", 0.7), menos: W(11, "menos.", 0.95),
};
const RETO = { t0: E(8) + 0.2, a: "97,5", b: "95 (el último)", gana: "a", y: 470, pregunta: "¿Pronóstico del mes 5?" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.no, f: 0.7 }, { t: M.cien, f: 0.5 }, { t: M.r38, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.r1025, f: 0.7 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "pesos", desde: S(3) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "barrido-izq" },
];

/* ── Balanza: ang > 0 baja el plato derecho ── */
function Balanza({ x, y, ang, izq, der, p = 1 }) {
  if (p <= 0) return null;
  const L = 330;
  const r = (ang * Math.PI) / 180;
  const ly = -Math.sin(r) * L, ry = Math.sin(r) * L;
  const plato = (px, py, txt, color) => (
    <g transform={`translate(${px} ${py})`}>
      <line x1={-80} y1={0} x2={0} y2={-150} stroke={TINTA} strokeWidth={5} />
      <line x1={80} y1={0} x2={0} y2={-150} stroke={TINTA} strokeWidth={5} />
      <path d="M-130,0 L130,0 Q110,50 0,54 Q-110,50 -130,0 Z" fill="#B8C2CA" stroke={TINTA} strokeWidth={8} />
      <rect x={-145} y={-118} width={290} height={110} rx={18} fill={color} stroke={TINTA} strokeWidth={7} />
      <text x={0} y={-50} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={36} fill="#fff">{txt}</text>
    </g>
  );
  return (
    <svg width="1080" height="900" style={{ position: "absolute", left: x - 540, top: y - 200, overflow: "visible", opacity: Math.min(1, p * 2) }}>
      <ellipse cx={540} cy={860} rx={170} ry={22} fill="rgba(30,18,10,.25)" />
      <rect x={520} y={260} width={40} height={590} fill="#6B5B4E" stroke={TINTA} strokeWidth={7} />
      <path d="M440,860 L640,860 L600,820 L480,820 Z" fill="#6B5B4E" stroke={TINTA} strokeWidth={7} />
      <g transform={`translate(540 230)`}>
        <line x1={-L} y1={ly} x2={L} y2={ry} stroke={TINTA} strokeWidth={22} strokeLinecap="round" />
        <line x1={-L} y1={ly} x2={L} y2={ry} stroke="#9AA5AD" strokeWidth={10} strokeLinecap="round" />
        <circle cx={0} cy={0} r={22} fill={MANGO} stroke={TINTA} strokeWidth={7} />
        {plato(-L, ly + 150, izq, "#A99A8C")}
        {plato(L, ry + 150, der, TEJA)}
      </g>
    </svg>
  );
}

function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: T.DURACION_S, s: 1.05, x: 540, y: 950 }])
    : mover(t, { s: 1.06, x: 540, y: 940 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.04, x: 600, y: 980 }]);
  const osc = cierre ? 0 : (1 - rampa(t, M.no - 0.3, 0.2)) * 6 * Math.sin(t * 3.2);
  const inclina = cierre ? 1 : sale(rampa(t, M.no - 0.3, 0.6));
  const ang = osc + 14 * inclina + (inclina > 0 ? 3 * Math.sin((t - M.no) * 6) * Math.exp(-3 * Math.max(0, t - M.no)) : 0);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Balanza x={540} y={430} ang={ang} izq="hace 4 meses" der="mes pasado" p={cierre ? 1 : rampa(t, -0.05, 0.25)} />
      {!cierre && <Rotulo x={540} y={320} txt="¿pesan igual?" p={rampa(t, M.pesa - 0.3, 0.3) * (1 - rampa(t, M.no - 0.3, 0.3))} tam={54} fondo={ROJO3} color="#fff" giro={-3} />}
      {!cierre && <Rotulo x={540} y={320} txt="lo reciente dice más del futuro" p={rampa(t, M.reciente - 0.3, 0.3)} tam={42} fondo="#DDF5E6" giro={-2} />}
      {cierre && <Rotulo x={540} y={300} txt="¿cómo elegir los pesos?" p={rampa(t, M.como - 0.3, 0.3)} tam={48} fondo={MANGO} giro={-2} />}
      {cierre && <Rotulo x={300} y={1180} txt="🧠 experiencia" p={rampa(t, M.experiencia - 0.3, 0.3)} tam={42} fondo="#DDE3FF" giro={-3} />}
      {cierre && <Rotulo x={420} y={1290} txt="🔁 probar cuál falla menos" p={rampa(t, M.probando - 0.3, 0.3)} tam={42} fondo="#FFF1C4" giro={2} />}
      <Actor esp="conejo" x={900} t={t} alto={300} cara={cierre ? "guino" : t > M.no - 0.3 ? "feliz" : "tranquila"} cab={-12 * pulso(t, M.no - 0.3, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 3–10 · Los pesos y las cuentas ═════ */
const XC = [180, 400, 620, 840];
const PESO = [0.1, 0.2, 0.3, 0.4];
const V1 = [100, 90, 105, 95], V2 = [90, 105, 95, 110];
function Pesa({ x, y, w, p, txt, activa }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.8, width: w, height: w * 0.8, transform: `scale(${rebote(Math.min(1, p))})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: w * 0.32, top: -w * 0.18, width: w * 0.36, height: w * 0.26, border: `${Math.max(6, w * 0.06)}px solid ${TINTA}`, borderBottom: "none", borderRadius: "40px 40px 0 0", boxSizing: "border-box" }} />
      <div style={{ position: "absolute", inset: 0, clipPath: "polygon(14% 0, 86% 0, 100% 100%, 0 100%)", background: TINTA }} />
      <div style={{ position: "absolute", inset: 7, clipPath: "polygon(14% 0, 86% 0, 100% 100%, 0 100%)", background: activa ? MANGO : "#5C6770" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: Math.max(30, w * 0.26), color: activa ? TINTA : "#fff", paddingTop: w * 0.1 }}>{txt}</div>
    </div>
  );
}
function Pesos({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(4), b: E(4), s: 1.03, x: 540, y: 900 }, { a: S(6), b: E(7), s: 1.04, x: 540, y: 1000 }, { a: S(10), b: E(10), s: 1.0, x: 540, y: 968 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.6;
  const tP = [M.p10, M.p20, M.p30, M.p40];
  const tV = [M.v100, M.v90, M.v105, M.v95];
  const tCalc = [M.a100, M.a90, M.a105, M.a95];
  const tRes = [M.r10, M.r18, M.r315, M.r38];
  const res = ["10", "18", "31,5", "38"];
  const corre = sale(rampa(t, M.corre - 0.3, 0.9));
  const activo = [3, 2, 1, 0].find((k) => t > tCalc[k] - 0.3 && t < tRes[k] + 0.7) ?? -1;
  const yPesa = 700, yCaja = 560;
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ opacity: enReto ? 0.15 : 1 }}>
        <Pizarron x={540} y={190} w={1010} h={1010} p={rampa(t, S(3) - 0.4, 0.4)} />
        {/* repisa */}
        <div style={{ position: "absolute", left: 60, top: yPesa, width: 960, height: 26, background: "#8A6A4E", border: `7px solid ${TINTA}`, borderRadius: 10, opacity: rampa(t, S(3) - 0.2, 0.3) }} />
        {XC.map((x, k) => (
          <div key={k}>
            <Pesa x={x} y={yPesa} w={110 + 170 * PESO[k]} p={rampa(t, tP[k] - 0.3, 0.35)} txt={`${Math.round(PESO[k] * 100)} %`} activa={k === activo} />
            <div style={{ position: "absolute", left: x - 90, top: yPesa + 40, width: 180, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 34, color: TINTA, opacity: rampa(t, tP[k] - 0.3, 0.3) }}>{["más viejo", "", "", "último"][k] || " "}</div>
          </div>
        ))}
        {/* ventas: se corren un puesto en la escena 10 */}
        {[0, 1, 2, 3, 4].map((k) => {
          const v = k < 4 ? V1[k] : 110;
          const xx = lerp(k < 4 ? XC[k] : 1260, k === 0 ? -180 : XC[k - 1], corre);
          const p = k < 4 ? rampa(t, tV[k] - 0.3, 0.3) : rampa(t, M.v110 - 0.4, 0.3);
          if (p <= 0) return null;
          return (
            <div key={k} style={{ position: "absolute", left: xx - 85, top: yCaja - (yPesa - yCaja) - 110, width: 170, height: 120, transform: `scale(${rebote(Math.min(1, p))})`, background: "#E2B984", border: `7px solid ${TINTA}`, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: TINTA, boxShadow: "0 10px 0 rgba(30,18,10,.25)" }}>{v}<div style={{ position: "absolute", left: 0, right: 0, top: -50, textAlign: "center", fontSize: 32, color: TINTA }}>mes {k + 1}</div></div>
          );
        })}
        <Rotulo x={540} y={215} txt="ventas por mes" p={rampa(t, M.v100 - 0.5, 0.3) * (1 - corre)} tam={36} />
        <Rotulo x={540} y={215} txt="todo corre un puesto ⬅" p={rampa(t, M.corre - 0.3, 0.3)} tam={38} fondo="#FFF1C4" />
        <Calculo x={540} y={830} partes="0,1 + 0,2 + 0,3 + 0,4 =" res="1 = 100 %" p={rampa(t, M.sumar - 0.3, 0.3) * (1 - rampa(t, M.v100 - 0.6, 0.3))} pr={rampa(t, M.cien - 0.4, 0.3)} tam={46} />
        {/* productos */}
        {[3, 2, 1, 0].map((k, j) => (
          <Calculo key={k} x={540} y={830 + j * 92} partes={`${V1[k]} × ${String(PESO[k]).replace(".", ",")} =`} res={res[k]} p={rampa(t, tCalc[k] - 0.3, 0.3) * (1 - rampa(t, M.vende - 0.4, 0.3))} pr={rampa(t, tRes[k] - 0.3, 0.3)} tam={40} />
        ))}
      </div>
      <div style={{ position: "absolute", left: 340, top: 1200, width: 400, height: 0, borderTop: `7px solid ${TINTA}`, transform: `scaleX(${sale(rampa(t, S(9) - 0.3, 0.3)) * (1 - rampa(t, M.vende - 0.4, 0.3))})` }} />
      <Cifra x={540} y={1290} txt="97,5" p={rampa(t, M.r975 - 0.25, 0.3) * (1 - rampa(t, M.vende - 0.4, 0.3))} tam={130} color={MANGO} />
      <Rotulo x={540} y={1400} txt="promedio móvil ponderado" p={rampa(t, M.ponderado - 0.6, 0.3) * (1 - rampa(t, M.vende - 0.4, 0.3))} tam={42} fondo={MANGO} giro={-2} />
      <Calculo x={540} y={900} partes="0,4·110 + 0,3·95 + 0,2·105 + 0,1·90 =" res="" p={rampa(t, M.corre + 0.4, 0.3)} pr={0} tam={38} />
      <Cifra x={540} y={1080} txt="102,5" p={rampa(t, M.r1025 - 0.3, 0.3)} tam={130} color={VERDE3} />
      <Rotulo x={540} y={1190} txt="pronóstico del mes 6" p={rampa(t, M.r1025, 0.3)} tam={36} />
      <Actor esp="conejo" x={940} t={t} alto={260} cara={t > M.r975 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.r975 - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "pesos") return <Pesos t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(M.pesa - 0.3, "toc", 0.3); fx(M.no - 0.3, "golpe", 0.4); fx(M.reciente - 0.3, "pop", 0.3);
fx(S(3) - 0.3, "whoosh", 0.35); [M.p40, M.p30, M.p20, M.p10].forEach((w) => fx(w - 0.3, "toc-grave", 0.3)); fx(M.cien - 0.4, "ding", 0.35);
[M.v100, M.v90, M.v105, M.v95].forEach((w) => fx(w - 0.3, "caja", 0.25));
[M.r38, M.r315, M.r18, M.r10].forEach((w) => fx(w - 0.3, "ding", 0.25));
sfxReto(fx, RETO.t0);
fx(S(9) - 0.3, "tiza-larga", 0.3); fx(M.ponderado - 0.6, "sello", 0.35);
fx(M.v110 - 0.4, "caja", 0.3); fx(M.corre - 0.3, "barrido", 0.35); fx(M.r1025 - 0.3, "ding-doble", 0.35);
fx(S(11) - 0.3, "whoosh", 0.35); fx(M.experiencia - 0.3, "pop", 0.3); fx(M.probando - 0.3, "pop", 0.3);

const CLAVE = /^(peso|pesos\??|reciente|ponderado\.?|100)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG09 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg09-ponderado.mp3", golpes: GOLPES, reto: RETO });
