/*
 * Logística · LG-04 «Cincuenta al día» (lg04-cincuenta-al-dia).
 * Una idea: demanda diaria y requerimiento promedio. Render 2014, cap. 13, ejemplo 1 (pp. 526-527),
 * tabla 13.2: demanda ene-jun 900, 700, 800, 1200, 1500, 1100; días 22, 18, 21, 21, 22, 20;
 * demanda por día 41, 39, 38, 57, 68, 55; requerimiento promedio = 6200 / 124 = 50 unidades por
 * día; figura 13.3: de enero a marzo la demanda esperada es menor que el promedio, de abril a junio
 * mayor.
 */
import { CREMA, MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, PilaTejas, sfxReto, RETO_S, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Barras, Calculo, Hoja, DEM, DIAS, DIARIA, MESES, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  marzo: W(1, "Marzo", 0.05), febrero: W(1, "febrero.", 0.3), aprieta: W(1, "aprieta", 0.6), como: W(1, "¿Cómo", 0.9),
  f18: W(2, "18", 0.3), m21: W(2, "21.", 0.85),
  c700: W(3, "700", 0.05), c39: W(3, "39", 0.35), c800: W(3, "800", 0.55), c38: W(3, "38.", 0.95),
  divide: W(4, "divide", 0.3), diaria: W(4, "diaria.", 0.95),
  ene: W(5, "Enero,", 0.05), abr: W(5, "Abril,", 0.3), may: W(5, "Mayo,", 0.55), jun: W(5, "Junio,", 0.8),
  semestre: W(6, "semestre:", 0.1), t6200: W(6, "6.200", 0.4), t124: W(6, "124", 0.8),
  parejo: W(7, "parejo,", 0.3),
  cincuenta: W(8, "50:", 0.02), entre: W(8, "entre", 0.35), requerimiento: W(8, "requerimiento", 0.75),
  debajo: W(9, "debajo", 0.35), encima: W(9, "encima.", 0.95),
  brecha: W(10, "brecha", 0.2), cubrir: W(10, "cubrir.", 0.95),
  ejemplo: W(11, "ejemplo", 0.2), excel: W(11, "Excel", 0.7), grafica: W(11, "gráfica.", 0.95),
};
const RETO = { t0: E(7) + 0.2, a: "45 al día", b: "50 al día", gana: "b", y: 470 };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.aprieta - 0.1, f: 0.7 }, { t: M.c39 - 0.05, f: 0.5 }, { t: M.c38 - 0.2, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.7 }, { t: M.brecha, f: 0.5 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "calcula", desde: S(2) - 0.3, entra: "barrido" },
  { tipo: "grafica", desde: S(4) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "barrido-izq" },
];

function Pila({ x, n, alto, p, color }) {
  if (p <= 0) return null;
  return (
    <svg width="300" height="900" style={{ position: "absolute", left: x - 150, top: 1490 - 900, overflow: "visible" }}>
      <g transform={`translate(0 ${(1 - sale(p)) * 300})`} opacity={Math.min(1, p * 3)}>
        <PilaTejas x={150} y={890} n={Math.round(n * Math.min(1, p * 1.5))} w={230} color={color} />
      </g>
    </svg>
  );
}

function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: T.DURACION_S, s: 1.05, x: 540, y: 950 }])
    : mover(t, { s: 1.05, x: 540, y: 950 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }]);
  const pF = cierre ? 1 : rampa(t, -0.05, 0.3), pM = cierre ? 1 : rampa(t, -0.05, 0.3);
  const aprieta = cierre ? 0 : rampa(t, M.aprieta - 0.2, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Pila x={300} n={14} p={pF} color={AZUL3} />
      <Pila x={780} n={16} p={pM} color={TEJA} />
      <Cifra x={300} y={470} txt="700" p={pF} tam={130} color={AZUL3} />
      <Rotulo x={300} y={570} txt="febrero" p={pF} tam={42} />
      <Cifra x={780} y={420} txt="800" p={pM} tam={130} color={TEJA} />
      <Rotulo x={780} y={520} txt="marzo" p={pM} tam={42} />
      {!cierre && <Rotulo x={300} y={680} txt="🔥 aprieta más" p={aprieta} tam={46} fondo={ROJO3} color="#fff" giro={-5} />}
      {cierre && <Hoja x={540} y={180} titulo="Excel · ejemplo 1 (Render)" cols={["Mes", "Demanda", "Días", "Por día"]} anchos={[170, 260, 170, 230]} filas={MESES.map((m, k) => [m, DEM[k], DIAS[k], DIARIA[k]])} p={rampa(t, M.excel - 0.5, 0.35)} pf={(i) => rampa(t, M.excel - 0.3 + i * 0.1, 0.3)} tam={42} />}
      <Actor esp="zorro-corbata" x={540} t={t} alto={360} cara={cierre ? "guino" : t > M.como - 0.4 ? "triste" : "tranquila"} cab={cierre ? 0 : 10 * pulso(t, M.como - 0.3, 1.2)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 2–3 · Días de trabajo y la división ═════ */
function Cal({ x, y, dias, total, p, t, t0, color, mes }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 210, top: y, width: 420, height: 400, transform: `scale(${rebote(Math.min(1, p))})`, fontFamily: "Sora", fontWeight: 800 }}>
      <div style={{ position: "absolute", inset: 0, background: "#fff", border: `8px solid ${TINTA}`, borderRadius: 22, boxShadow: "0 12px 0 rgba(30,18,10,.25)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 70, background: color, borderRadius: "14px 14px 0 0", color: "#fff", fontSize: 44, textAlign: "center", lineHeight: "64px", border: `8px solid ${TINTA}` }}>{mes}</div>
      {Array.from({ length: total }, (_, k) => {
        const on = k < dias && t > t0 + k * 0.05;
        return <div key={k} style={{ position: "absolute", left: 22 + (k % 7) * 54, top: 92 + Math.floor(k / 7) * 64, width: 44, height: 44, borderRadius: 10, background: on ? color : "#EEE6DA", border: `4px solid ${TINTA}`, transform: `scale(${on ? 1 : 0.8})` }} />;
      })}
      <div style={{ position: "absolute", right: 16, bottom: 10, fontSize: 40, color: TINTA }}>{dias} días</div>
    </div>
  );
}
function Calcula({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.04, x: 540, y: 1000 }]);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Cal x={300} y={220} dias={18} total={28} mes="Febrero" color={AZUL3} p={rampa(t, S(2) - 0.2, 0.35)} t={t} t0={M.f18 - 0.8} />
      <Cal x={780} y={220} dias={21} total={28} mes="Marzo" color={TEJA} p={rampa(t, M.m21 - 0.8, 0.35)} t={t} t0={M.m21 - 0.8} />
      <Calculo x={300} y={790} partes="700 ÷ 18 =" res="39" p={rampa(t, M.c700 - 0.3, 0.3)} pr={rampa(t, M.c39 - 0.15, 0.3)} tam={56} />
      <Calculo x={780} y={930} partes="800 ÷ 21 =" res="38" p={rampa(t, M.c800 - 0.3, 0.3)} pr={rampa(t, M.c38 - 0.25, 0.3)} tam={56} />
      <Rotulo x={300} y={920} txt="🔥 por día, más" p={rampa(t, M.c38 + 0.2, 0.3)} tam={40} fondo={ROJO3} color="#fff" giro={-4} />
      <Actor esp="zorro-corbata" x={540} t={t} alto={330} cara={t > M.c38 ? "feliz" : "tranquila"} bi={-50 * pulso(t, M.c39 - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 4–10 · La gráfica y el promedio ═════ */
function Grafica({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(6), b: E(6), s: 1.03, x: 540, y: 990 }, { a: S(9), b: E(9), s: 1.05, x: 540, y: 820 }, { a: S(10), b: E(10), s: 1.0, x: 540, y: 968 }]);
  const tw = [M.ene, M.c39 - 99, M.c38 - 99, M.abr, M.may, M.jun];
  const pB = (k) => (k === 1 || k === 2 ? rampa(t, S(4) - 0.1, 0.4) : rampa(t, tw[k] - 0.2, 0.4));
  const pL = rampa(t, M.cincuenta - 0.1, 0.8);
  const col = (k) => (t > M.debajo - 0.3 ? (DIARIA[k] < 50 ? AZUL3 : ROJO3) : TEJA);
  const pulsa = t > M.brecha - 0.3 && t < E(10) + 0.3 ? 0.5 + 0.5 * Math.sin((t - M.brecha) * 8) : 0;
  const enReto = t > S(8) - 0.6 && t < E(8) + 0.5;
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={200} w={1000} h={620} p={rampa(t, S(4) - 0.3, 0.4)} titulo="demanda diaria = demanda ÷ días">
        <Barras w={1000} h={620} vals={DIARIA} max={80} pB={pB} color={col} txt={(v) => v} linea={50} pL={pL} top={130} />
        {pulsa > 0 && <div style={{ position: "absolute", left: 50, right: 50, top: 130, bottom: 70, borderRadius: 14, boxShadow: `inset 0 0 0 ${6 + 6 * pulsa}px ${MANGO}` }} />}
      </Pizarron>
      <Cifra x={330} y={960} txt="6.200" p={rampa(t, M.t6200 - 0.2, 0.3) * (enReto ? 0 : 1) * (1 - rampa(t, M.debajo - 0.6, 0.3))} tam={120} color={MANGO} />
      <Rotulo x={330} y={1060} txt="unidades" p={rampa(t, M.t6200, 0.3) * (enReto ? 0 : 1) * (1 - rampa(t, M.debajo - 0.6, 0.3))} tam={36} />
      <Cifra x={780} y={960} txt="124" p={rampa(t, M.t124 - 0.2, 0.3) * (enReto ? 0 : 1) * (1 - rampa(t, M.debajo - 0.6, 0.3))} tam={120} color={CREMA} />
      <Rotulo x={780} y={1060} txt="días" p={rampa(t, M.t124, 0.3) * (enReto ? 0 : 1) * (1 - rampa(t, M.debajo - 0.6, 0.3))} tam={36} />
      <Calculo x={540} y={1180} partes="6.200 ÷ 124 =" res="50" p={rampa(t, M.entre - 0.3, 0.3) * (1 - rampa(t, M.debajo - 0.4, 0.3))} pr={rampa(t, M.entre + 0.4, 0.3)} tam={60} />
      <Rotulo x={540} y={1180} txt="requerimiento promedio" p={rampa(t, M.requerimiento - 0.3, 0.3) * (1 - rampa(t, M.debajo - 0.4, 0.3)) * 0} tam={40} />
      <Rotulo x={540} y={1000} txt="ene-mar: por debajo ⬇" p={rampa(t, M.debajo - 0.3, 0.3)} tam={40} fondo="#DDE3FF" />
      <Rotulo x={540} y={1090} txt="abr-jun: por encima ⬆" p={rampa(t, M.encima - 0.5, 0.3)} tam={40} fondo="#FFE1D8" />
      <Rotulo x={540} y={1190} txt="esa brecha la cubre el plan agregado" p={rampa(t, M.brecha - 0.2, 0.3)} tam={38} fondo={MANGO} />
      <Actor esp="zorro-corbata" x={150} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.cincuenta - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "calcula") return <Calcula t={t} />;
  if (p.tipo === "grafica") return <Grafica t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(M.aprieta - 0.2, "golpe", 0.35); fx(M.como - 0.3, "toc", 0.25);
fx(S(2) - 0.3, "whoosh", 0.35); fx(M.f18 - 0.8, "tiza-larga", 0.25); fx(M.m21 - 0.8, "tiza-larga", 0.25);
fx(M.c700 - 0.3, "pop", 0.3); fx(M.c39 - 0.15, "ding", 0.35); fx(M.c800 - 0.3, "pop", 0.3); fx(M.c38 - 0.25, "ding", 0.3);
fx(S(4) - 0.3, "whoosh", 0.35); [M.ene, M.abr, M.may, M.jun].forEach((w) => fx(w - 0.2, "pop-suave", 0.25));
fx(M.t6200 - 0.2, "golpe", 0.3); fx(M.t124 - 0.2, "golpe", 0.25);
sfxReto(fx, RETO.t0);
fx(M.cincuenta - 0.1, "tiza-larga", 0.35); fx(M.entre + 0.4, "ding", 0.3); fx(M.debajo - 0.3, "baja", 0.3); fx(M.encima - 0.5, "sube", 0.3); fx(M.brecha - 0.2, "campana", 0.3);
fx(S(11) - 0.3, "whoosh", 0.35); fx(M.excel - 0.5, "papel", 0.3);

const CLAVE = /^(diaria\.?|requerimiento|promedio\.?|brecha|Excel)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG04 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg04-cincuenta-al-dia.mp3", golpes: GOLPES, reto: RETO });
