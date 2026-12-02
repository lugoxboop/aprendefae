/*
 * Logística · LG-10 «Suavización exponencial» (lg10-suavizacion).
 * Una idea: el nuevo pronóstico corrige solo una fracción alfa del error.
 * Jacobs y Chase 2014, cap. 18, «Suavización exponencial» (pp. 452-453): Ft = Ft−1 + α(At−1 − Ft−1);
 * ejemplo: Ft−1 = 1.050, At−1 = 1.000, α = 0,05 → Ft = 1.050 + 0,05(1.000 − 1.050) = 1.047,5.
 * Cuanto mayor es α, más rápido responde a los cambios; solo requiere el pronóstico anterior, la
 * demanda real y α. La gráfica de las escenas 8-9 es ilustrativa (demanda que sube de nivel).
 */
import { CREMA, MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, miles, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Calculo, Lineas, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  f1050: W(1, "1.050.", 0.1), a1000: W(1, "1.000.", 0.4), todo: W(1, "todo", 0.6), pedacito: W(1, "pedacito?", 0.95),
  suav: W(2, "suavización", 0.1), numero: W(2, "número:", 0.7), alfa: W(2, "alfa.", 0.9),
  nuevo: W(3, "Nuevo", 0.05), anterior: W(3, "anterior,", 0.4), malfa: W(3, "alfa", 0.7), error: W(3, "error.", 0.95),
  err: W(4, "error", 0.05), real: W(4, "real", 0.2), m1000: W(4, "1.000", 0.6), m50: W(4, "50.", 0.95),
  con: W(5, "alfa", 0.1), a005: W(5, "0,05:", 0.2), b1050: W(5, "1.050", 0.4),
  r: W(6, "1.047,5.", 0.05), corrigio: W(6, "Corrigió", 0.5), apenas: W(6, "apenas", 0.6),
  va: W(7, "Alfa", 0.05), cero: W(7, "0", 0.2), uno: W(7, "1.", 0.3),
  mas: W(8, "Más:", 0.05), alto: W(8, "alto", 0.3), bajo: W(8, "bajo", 0.75), lento: W(8, "lento.", 0.95),
  estable: W(9, "estable", 0.2), pequeno: W(9, "pequeño,", 0.4), crece: W(9, "crece,", 0.7), grande: W(9, "grande.", 0.95),
  tres: W(10, "tres", 0.2), dPron: W(10, "pronóstico", 0.4), dDem: W(10, "demanda", 0.65), dAlfa: W(10, "alfa.", 0.95),
  ahora: W(11, "Ahora", 0.05), taller: W(11, "taller", 0.2), p02: W(11, "0,2", 0.5), p04: W(11, "0,4,", 0.7),
};
const RETO = { t0: E(7) + 0.2, a: "Corrige más", b: "Corrige menos", gana: "a", y: 470, pregunta: "Alfa 0,4 frente a 0,2…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.a1000, f: 0.7 }, { t: M.alfa, f: 0.5 }, { t: M.m50, f: 0.5 }, { t: M.r, f: 0.7 }, { t: RETO.t0 + RETO_S, f: 0.8 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "formula", desde: S(3) - 0.3, entra: "zoom" },
  { tipo: "lineas", desde: S(8) - 0.3, entra: "barrido" },
  { tipo: "datos", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "fundido" },
];

/* ── recta numérica 990 – 1.060 ── */
const RX0 = 120, RX1 = 900, V0 = 985, V1 = 1065;
const rx = (v) => RX0 + ((v - V0) * (RX1 - RX0)) / (V1 - V0);
function Recta({ y, p, F, A, N, pN, pErr, punto = null }) {
  if (p <= 0) return null;
  const marca = (v, color, txt, arriba, q) => q <= 0 ? null : (
    <div style={{ position: "absolute", left: rx(v), top: y, transform: `translate(-50%, ${arriba ? "-100%" : "0"}) scale(${rebote(Math.min(1, q))})`, transformOrigin: arriba ? "50% 100%" : "50% 0%" }}>
      <div style={{ display: "flex", flexDirection: arriba ? "column" : "column-reverse", alignItems: "center" }}>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: "#fff", background: color, border: `6px solid ${TINTA}`, borderRadius: 18, padding: "4px 18px 8px", whiteSpace: "nowrap" }}>{txt}</div>
        <div style={{ width: 10, height: 70, background: TINTA }} />
      </div>
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, p * 2) }}>
      <div style={{ position: "absolute", left: RX0 - 30, top: y - 8, width: (RX1 - RX0 + 60) * sale(p), height: 16, background: TINTA, borderRadius: 8 }} />
      {[1000, 1010, 1020, 1030, 1040, 1050].map((v) => <div key={v} style={{ position: "absolute", left: rx(v) - 3, top: y - 22, width: 6, height: 44, background: TINTA, opacity: sale(p) }} />)}
      {pErr > 0 && <div style={{ position: "absolute", left: rx(A), top: y + 90, width: (rx(F) - rx(A)) * sale(pErr), height: 0, borderTop: `10px dashed ${ROJO3}` }} />}
      {pErr > 0 && <div style={{ position: "absolute", left: (rx(A) + rx(F)) / 2 - 160, width: 320, top: y + 160, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: ROJO3, opacity: rampa(pErr, 0.5, 0.5) }}>error −50</div>}
      {punto != null && <div style={{ position: "absolute", left: rx(punto) - 26, top: y - 26, width: 52, height: 52, borderRadius: "50%", background: VERDE3, border: `7px solid ${TINTA}`, boxSizing: "border-box" }} />}
      {marca(F, TEJA, `pronóstico ${miles(F)}`, true, 1)}
      {marca(A, AZUL3, `real ${miles(A)}`, false, rampa(p, 0.3, 0.3) * (A ? 1 : 0))}
      {pN > 0 && marca(N, VERDE3, miles(N, N % 1 ? 1 : 0), false, pN)}
    </div>
  );
}

/* ═════ 1–2 · ¿todo el error o un pedacito? ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: T.DURACION_S, s: 1.05, x: 540, y: 950 }])
    : mover(t, { s: 1.06, x: 540, y: 940 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }]);
  const pA = cierre ? 1 : rampa(t, M.a1000 - 0.3, 0.3);
  const duda = cierre ? 0 : rampa(t, M.todo - 0.3, 0.3);
  const vaiven = duda > 0 && t < S(2) ? 0.5 + 0.5 * Math.sin((t - M.todo) * 3) : 0;
  const N = lerp(1050, 1000, vaiven);
  const perilla = cierre ? 1 : rampa(t, M.numero - 0.3, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={180} w={1010} h={560} p={1}>
        <div style={{ position: "absolute", inset: 0 }}>
          <Recta y={300} p={cierre ? 1 : rampa(t, -0.05, 0.35)} F={1050} A={pA > 0 ? 1000 : 0} N={N} pN={0} pErr={0} punto={duda > 0 && t < S(2) ? N : null} />
        </div>
      </Pizarron>
      {!cierre && <Rotulo x={540} y={820} txt="¿corrige todo o un pedacito?" p={duda * (1 - rampa(t, M.suav - 0.3, 0.3))} tam={46} fondo={ROJO3} color="#fff" giro={-2} />}
      <Rotulo x={540} y={820} txt="suavización exponencial" p={cierre ? 0 : rampa(t, M.suav - 0.2, 0.3)} tam={50} fondo={MANGO} giro={-2} />
      <Perilla x={540} y={1060} v={cierre ? 0.2 + 0.2 * sale(rampa(t, M.p04 - 0.3, 0.5)) : 0.05 + 0.25 * pulso(t, M.alfa - 0.3, 1.4)} p={perilla} />
      {cierre && <Rotulo x={540} y={1250} txt="taller: prueba α = 0,2 y α = 0,4" p={rampa(t, M.taller - 0.3, 0.3)} tam={42} fondo="#DDF5E6" />}
      <Actor esp="conejo" x={920} t={t} alto={280} cara={cierre ? "guino" : t > M.a1000 - 0.2 && t < S(2) ? "triste" : "feliz"} cab={10 * pulso(t, M.todo - 0.2, 1.2)} semilla={4} />
    </EscenaV3>
  );
}

/* perilla α de 0 a 1 */
function Perilla({ x, y, v, p }) {
  if (p <= 0) return null;
  const ang = -135 + 270 * clamp01(v);
  return (
    <div style={{ position: "absolute", left: x - 150, top: y - 150, width: 300, height: 300, transform: `scale(${rebote(Math.min(1, p))})` }}>
      <svg width="300" height="300" style={{ overflow: "visible" }}>
        <circle cx="150" cy="150" r="130" fill="#5C6770" stroke={TINTA} strokeWidth="10" />
        <path d={`M ${150 + 112 * Math.cos((-225 * Math.PI) / 180)} ${150 + 112 * Math.sin((-225 * Math.PI) / 180)} A 112 112 0 1 1 ${150 + 112 * Math.cos((45 * Math.PI) / 180)} ${150 + 112 * Math.sin((45 * Math.PI) / 180)}`} fill="none" stroke="#9AA5AD" strokeWidth="10" />
        {v > 0.004 && <path d={`M ${150 + 112 * Math.cos((135 * Math.PI) / 180)} ${150 + 112 * Math.sin((135 * Math.PI) / 180)} A 112 112 0 ${v > 2 / 3 ? 1 : 0} 1 ${150 + 112 * Math.cos(((135 + 270 * clamp01(v)) * Math.PI) / 180)} ${150 + 112 * Math.sin(((135 + 270 * clamp01(v)) * Math.PI) / 180)}`} fill="none" stroke={MANGO} strokeWidth="16" strokeLinecap="round" />}
        {[0, 0.5, 1].map((m) => { const a = ((135 + 270 * m) * Math.PI) / 180; return <line key={m} x1={150 + 96 * Math.cos(a)} y1={150 + 96 * Math.sin(a)} x2={150 + 128 * Math.cos(a)} y2={150 + 128 * Math.sin(a)} stroke={TINTA} strokeWidth="7" />; })}
        <circle cx="150" cy="150" r="84" fill={CREMA} stroke={TINTA} strokeWidth="9" />
        <line x1="150" y1="150" x2={150 + 70 * Math.cos(((ang - 90) * Math.PI) / 180)} y2={150 + 70 * Math.sin(((ang - 90) * Math.PI) / 180)} stroke={ROJO3} strokeWidth="14" strokeLinecap="round" />
        <circle cx="150" cy="150" r="22" fill={TINTA} />
        <circle cx={150 + 74 * Math.cos(((ang - 90) * Math.PI) / 180)} cy={150 + 74 * Math.sin(((ang - 90) * Math.PI) / 180)} r="10" fill={ROJO3} stroke={TINTA} strokeWidth="4" />
        <text x="40" y="290" fontFamily="Sora" fontWeight="800" fontSize="40" fill={TINTA}>0</text>
        <text x="240" y="290" fontFamily="Sora" fontWeight="800" fontSize="40" fill={TINTA}>1</text>
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: -70, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: TINTA }}>α = {String(Math.round(v * 100) / 100).replace(".", ",")}</div>
    </div>
  );
}

/* ═════ 3–7 · La fórmula y la cuenta ═════ */
function Formula({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(4), b: E(4), s: 1.03, x: 540, y: 900 }, { a: S(6), b: E(6), s: 1.05, x: 600, y: 820 }, { a: S(7), b: E(7), s: 1.0, x: 540, y: 968 }]);
  const enReto = t > RETO.t0 - 1.0;
  const pN = rampa(t, M.r - 0.3, 0.5);
  const N = lerp(1050, 1047.5, sale(rampa(t, M.r - 0.3, 0.8)));
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ opacity: enReto ? 0.15 : 1 }}>
        <Pizarron x={540} y={180} w={1010} h={560} p={1}>
          <Recta y={300} p={1} F={1050} A={1000} N={N} pN={pN} pErr={rampa(t, M.err - 0.2, 0.8) * (1 - rampa(t, M.r - 0.4, 0.3))} />
        </Pizarron>
        <Calculo x={540} y={850} partes="nuevo = anterior + α × error" res="" p={rampa(t, M.nuevo - 0.3, 0.35)} pr={0} tam={46} fondo="#FFF1C4" />
        <Calculo x={540} y={990} partes="error = 1.000 − 1.050 =" res="−50" p={rampa(t, M.err - 0.3, 0.3) * (1 - rampa(t, M.a005 - 0.5, 0.3))} pr={rampa(t, M.m50 - 0.3, 0.3)} tam={46} />
        <Calculo x={540} y={990} partes="1.050 + 0,05 × (−50) =" res="1.047,5" p={rampa(t, M.a005 - 0.3, 0.3)} pr={rampa(t, M.r - 0.3, 0.3)} tam={46} />
        <Rotulo x={560} y={700} txt="corrigió apenas 2,5" p={rampa(t, M.apenas - 0.3, 0.3) * (1 - rampa(t, S(7) - 0.4, 0.3))} tam={44} fondo={VERDE3} color="#fff" giro={-3} />
        <Perilla x={540} y={1250} v={t > M.va - 0.3 ? 0.05 + 0.95 * pulso(t, M.cero - 0.2, 1.6) : 0.05} p={rampa(t, M.con - 0.4, 0.35)} />
      </div>
      <Actor esp="conejo" x={920} t={t} alto={280} cara={t > M.r ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.r - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 8–9 · α alto contra α bajo ═════ */
const DEMANDA = [100, 104, 97, 101, 99, 103, 98, 100, 128, 132, 127, 131, 129, 133, 128, 130];
const suaviza = (a) => DEMANDA.reduce((acc, d, i) => (i === 0 ? [100] : [...acc, acc[i - 1] + a * (DEMANDA[i - 1] - acc[i - 1])]), []);
const ALTO = suaviza(0.5), BAJO = suaviza(0.1);
function LineasEsc({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(9), b: E(9), s: 1.03, x: 540, y: 940 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={170} w={1010} h={720} p={rampa(t, S(8) - 0.4, 0.35)} titulo="la demanda sube de nivel">
        <Lineas w={1010} h={720} min={90} max={140} top={120} series={[
          { vals: DEMANDA, color: "#A99A8C", p: rampa(t, S(8) - 0.2, 1.2), grosor: 5, puntos: 9 },
          { vals: ALTO, color: TEJA, p: rampa(t, M.alto - 0.2, 1.4), grosor: 11 },
          { vals: BAJO, color: AZUL3, p: rampa(t, M.bajo - 0.2, 1.4), grosor: 11 },
        ]} />
      </Pizarron>
      <Rotulo x={540} y={980} txt="α alto: rápido" p={rampa(t, M.alto - 0.2, 0.3)} tam={42} fondo="#FFE1D8" />
      <Rotulo x={540} y={1080} txt="α bajo: estable y lento" p={rampa(t, M.bajo - 0.2, 0.3)} tam={42} fondo="#DDE3FF" />
      <Rotulo x={330} y={1200} txt="producto estable → α pequeño" p={rampa(t, M.estable - 0.3, 0.3)} tam={34} />
      <Rotulo x={420} y={1290} txt="producto que crece → α grande" p={rampa(t, M.crece - 0.3, 0.3)} tam={34} />
      <Actor esp="conejo" x={920} t={t} alto={280} cara={t > M.alto ? "feliz" : "tranquila"} cab={8 * pulso(t, M.lento - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 10 · Solo tres datos ═════ */
function Datos({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 900 }]);
  const cartas = [["📈", "pronóstico anterior", M.dPron, TEJA], ["📦", "demanda real", M.dDem, AZUL3], ["α", "alfa", M.dAlfa, VERDE3]];
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Cifra x={540} y={300} txt="3 datos" p={rampa(t, M.tres - 0.3, 0.3)} tam={140} color={MANGO} />
      {cartas.map(([ic, txt, tt, col], k) => {
        const p = rampa(t, tt - 0.3, 0.35);
        if (p <= 0) return null;
        return (
          <div key={k} style={{ position: "absolute", left: 540 - 420, top: 470 + k * 200, width: 840, height: 160, transform: `scale(${rebote(Math.min(1, p))}) rotate(${k % 2 ? 1.5 : -1.5}deg)`, background: CREMA, border: `8px solid ${TINTA}`, borderRadius: 26, boxShadow: "0 12px 0 rgba(30,18,10,.28)", display: "flex", alignItems: "center", gap: 30, padding: "0 30px", boxSizing: "border-box" }}>
            <div style={{ width: 110, height: 110, borderRadius: 24, background: col, border: `6px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64, fontFamily: "Sora", fontWeight: 800, color: "#fff" }}>{ic}</div>
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: TINTA, whiteSpace: "nowrap" }}>{txt}</div>
          </div>
        );
      })}
      <Actor esp="conejo" x={920} t={t} alto={280} cara="estrellas" bi={-40 * pulso(t, M.dAlfa - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "formula") return <Formula t={t} />;
  if (p.tipo === "lineas") return <LineasEsc t={t} />;
  if (p.tipo === "datos") return <Datos t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(M.a1000 - 0.3, "golpe", 0.35); fx(M.todo - 0.3, "desliza", 0.3); fx(M.pedacito - 0.2, "toc", 0.25);
fx(M.suav - 0.2, "sello", 0.35); fx(M.numero - 0.3, "pop", 0.3); fx(M.alfa - 0.3, "barrido", 0.3);
fx(S(3) - 0.3, "whoosh", 0.35); fx(M.nuevo - 0.3, "tiza-larga", 0.3); fx(M.err - 0.2, "tiza-larga", 0.3); fx(M.m50 - 0.3, "ding", 0.3);
fx(M.a005 - 0.3, "pop", 0.3); fx(M.r - 0.3, "ding-doble", 0.35); fx(M.apenas - 0.3, "pop-suave", 0.3); fx(M.cero - 0.2, "barrido", 0.3);
sfxReto(fx, RETO.t0);
fx(S(8) - 0.3, "whoosh", 0.35); fx(M.alto - 0.2, "sube", 0.3); fx(M.bajo - 0.2, "baja", 0.3); fx(M.estable - 0.3, "pop", 0.25); fx(M.crece - 0.3, "pop", 0.25);
fx(S(10) - 0.3, "whoosh", 0.35); fx(M.tres - 0.3, "golpe", 0.3); [M.dPron, M.dDem, M.dAlfa].forEach((w) => fx(w - 0.3, "pop", 0.3));
fx(S(11) - 0.3, "whoosh", 0.3); fx(M.p04 - 0.3, "barrido", 0.3);

const CLAVE = /^(suavización|exponencial|alfa\.?|error\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG10 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg10-suavizacion.mp3", golpes: GOLPES, reto: RETO });
