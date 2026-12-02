/*
 * Logística · LG-12 «Plan 4: tiempo extra» (lg12-plan4-tiempo-extra).
 * Una idea: 8 trabajadores fijos (40 al día); lo que falta se cubre con tiempo extra y lo que sobra va a bodega.
 * Render 2014, cap. 13, problema resuelto 13.1 (el del taller): producción 880, 720, 840, 840, 880, 800;
 * tiempo extra 20, 0, 0, 300, 620, 300 = 1.240 unidades × 1,6 h = 1.984 h × 17 $ = 33.728 $;
 * inventario al cierre 0, 20, 60, 0, 0, 0 = 80 × 5 $ = 400 $; regular 8 × 80 $ × 124 = 79.360 $; total 113.488 $.
 * Mismos datos que la actividad de Gen log26-pla-h08-plan-extra.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, cuenta, miles, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Calculo, Cuadrilla, Plan, Hoja, Pizarron, Barras, MESES, DEM, rampa, pulso, sale } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  ocho: W(1, "8", 0), fijos: W(1, "fijos,", 0.2), falte: W(1, "falte,", 0.4), extra: W(1, "extra.", 0.55), ganador: W(1, "ganador?", 0.95),
  plan4: W(2, "4,", 0.15), pr: W(2, "13.1.", 0.4), deja: W(2, "8", 0.6), cuarenta: W(2, "40", 0.85),
  e22: W(3, "22", 0.15), e880: W(3, "880.", 0.45), pide: W(3, "900.", 0.7), faltan: W(3, "20.", 0.95),
  falta: W(4, "falta", 0.15), tiempo: W(4, "extra.", 0.45), sobra: W(4, "sobra", 0.65), bodega: W(4, "bodega.", 0.95),
  abril: W(5, "Abril", 0.05), a60: W(5, "60", 0.2), a840: W(5, "840", 0.5), a1200: W(5, "1.200.", 0.75), a300: W(5, "300.", 0.95),
  semestre: W(6, "semestre", 0.2), t1240: W(6, "1.240", 0.5),
  h16: W(7, "1,6", 0.25), h17: W(7, "17", 0.55), cuanto: W(7, "¿Cuánto", 0.75),
  r1240: W(8, "1.240", 0.05), r1984: W(8, "1.984", 0.35), r17: W(8, "17:", 0.6), r33: W(8, "33.728", 0.8),
  nomina: W(9, "nómina", 0.2), n79: W(9, "79.360,", 0.5), n400: W(9, "400", 0.85),
  t113: W(10, "113.488.", 0.2), plan2: W(10, "2", 0.6), ganando: W(10, "ganando.", 0.95),
  ahora: W(11, "Ahora", 0.05), excel: W(11, "Excel.", 0.4),
};
const RETO = { t0: E(7) + 0.2, a: "$21.080", b: "$33.728", gana: "b", y: 440, pregunta: "¿Cuánto cuesta el tiempo extra?" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.cuarenta, f: 0.5 }, { t: M.faltan, f: 0.6 }, { t: M.a300, f: 0.6 }, { t: M.t1240, f: 0.7 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.t113, f: 1 }];
const im = golpe(GOLPES);

const PROD = [880, 720, 840, 840, 880, 800];
const EXTRA = [20, 0, 0, 300, 620, 300];
const FIN = [0, 20, 60, 0, 0, 0];
/* cuándo aparece cada fila de la hoja */
const TF = () => [M.e22 - 0.2, M.sobra - 0.2, M.bodega - 0.1, M.abril - 0.2, S(6) - 0.1, S(6) + 0.4];

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "hoja", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "horas", desde: S(7) - 0.3, entra: "zoom" },
  { tipo: "total", desde: S(9) - 0.3, entra: "barrido-izq" },
  { tipo: "excel", desde: S(11) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* reloj de horas extra: manecillas que giran */
function Reloj({ x, y, r = 90, t, p = 1 }) {
  if (p <= 0) return null;
  const a = t * 240, b = t * 20;
  return (
    <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, transform: `scale(${Math.min(1, p * 1.3)})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "#fff", border: `10px solid ${TINTA}`, boxShadow: `0 10px 0 rgba(30,18,10,.25), 0 0 0 ${8 * pulso(t % 1, 0, 1)}px rgba(229,72,77,.35)` }} />
      {[0, 90, 180, 270].map((g) => <div key={g} style={{ position: "absolute", left: r - 4, top: 16, width: 8, height: 18, background: TINTA, transformOrigin: `4px ${r - 16}px`, transform: `rotate(${g}deg)` }} />)}
      <div style={{ position: "absolute", left: r - 5, top: r * 0.3, width: 10, height: r * 0.7, background: ROJO3, borderRadius: 5, transformOrigin: `5px ${r * 0.7}px`, transform: `rotate(${a}deg)` }} />
      <div style={{ position: "absolute", left: r - 6, top: r * 0.5, width: 12, height: r * 0.5, background: TINTA, borderRadius: 6, transformOrigin: `6px ${r * 0.5}px`, transform: `rotate(${b}deg)` }} />
      <div style={{ position: "absolute", left: r - 12, top: r - 12, width: 24, height: 24, borderRadius: "50%", background: TINTA }} />
    </div>
  );
}

/* ═════ 1–2 · Ocho fijos y horas extra ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.07, x: 540, y: 930 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.04, x: 540, y: 1000 }]);
  const tic = cierre ? 0 : Math.max(0, Math.sin(t * Math.PI * 2)) ** 8;
  const pReloj = cierre ? 1 : rampa(t, M.falte - 0.2, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Cifra x={340} y={300} txt="8 fijos" p={cierre ? 1 : rampa(t, -0.05, 0.3)} tam={130} color={MANGO} />
      <Reloj x={800} y={300} r={110} t={t} p={pReloj} />
      <Rotulo x={800} y={470} txt="+ horas extra" p={cierre ? 1 : rampa(t, M.extra - 0.2, 0.3)} tam={44} fondo={ROJO3} color="#fff" giro={3} />
      <Rotulo x={540} y={600} txt="¿el plan ganador?" p={cierre ? 0 : rampa(t, M.ganador - 0.4, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} tam={48} giro={-3} />
      <Plan x={540} y={560} w={380} p={cierre ? 0 : rampa(t, M.plan4 - 0.3, 0.35)} titulo="PLAN 4 · PR 13.1" lineas={3} />
      <Calculo x={540} y={1110} partes="8 × 5 =" res="40 al día" p={cierre ? 0 : rampa(t, M.deja - 0.2, 0.3)} pr={rampa(t, M.cuarenta - 0.2, 0.3)} tam={56} />
      <Cuadrilla x={150} y={1420 - 8 * tic} n={8} t={t} alto={210} sep={140} col={4} entra={cierre ? 1 : rampa(t, M.ocho - 0.1, 0.9)} />
      <Actor esp="zorro-corbata" x={930} t={t} alto={290} cara={cierre ? "guino" : t > M.ganador - 0.3 && t < S(2) ? "triste" : "feliz"} cab={10 * pulso(t, M.ganador - 0.2, 1.2)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 3–6 · La hoja: faltante a tiempo extra, sobrante a bodega ═════ */
function HojaEsc({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.05, x: 540, y: 820 }, { a: S(4), b: E(4), s: 1.0, x: 540, y: 968 }, { a: S(5), b: E(5), s: 1.05, x: 540, y: 900 }, { a: S(6), b: E(6), s: 1.0, x: 540, y: 968 }]);
  const tf = TF();
  const pf = (i) => rampa(t, tf[i], 0.35);
  const fila = tf.reduce((m, tt, k) => (t > tt ? k : m), -1);
  const pExtraTot = rampa(t, M.t1240 - 0.5, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={150} titulo="Plan 4 · 40 al día" cols={["Mes", "Produce", "Pide", "Extra", "Bodega"]} anchos={[120, 190, 190, 170, 170]}
        filas={MESES.map((m, k) => [m, miles(PROD[k]), miles(DEM[k]), EXTRA[k] ? miles(EXTRA[k]) : "0", miles(FIN[k])])} p={rampa(t, S(3) - 0.3, 0.35)} pf={pf} resalta={pExtraTot > 0 ? -1 : fila} tam={38} />
      {pExtraTot > 0 && <div style={{ position: "absolute", left: 540 - 420 + 120 + 190 + 190 - 6, top: 150 + 58 + 50, width: 182, height: 6 * 57 + 8, border: `8px solid ${ROJO3}`, borderRadius: 16, opacity: Math.min(1, pExtraTot * 2), boxShadow: `0 0 0 ${6 * pulso(t, M.t1240, 0.8)}px rgba(229,72,77,.45)` }} />}
      <Calculo x={540} y={720} partes="22 × 40 =" res="880" p={rampa(t, M.e22 - 0.2, 0.3) * (1 - rampa(t, S(4) - 0.4, 0.2))} pr={rampa(t, M.e880 - 0.2, 0.3)} tam={56} />
      <Calculo x={540} y={850} partes="900 − 880 =" res="faltan 20" p={rampa(t, M.pide - 0.2, 0.3) * (1 - rampa(t, S(4) - 0.4, 0.2))} pr={rampa(t, M.faltan - 0.2, 0.3)} tam={56} fondo="#FFE1D8" />
      <Rotulo x={330} y={760} txt="falta → ⏰ extra" p={rampa(t, M.falta - 0.2, 0.3) * (1 - rampa(t, S(5) - 0.4, 0.2))} tam={44} fondo="#FFE1D8" giro={-3} />
      <Rotulo x={760} y={860} txt="sobra → 📦 bodega" p={rampa(t, M.sobra - 0.2, 0.3) * (1 - rampa(t, S(5) - 0.4, 0.2))} tam={44} fondo="#DDE3FF" giro={2} />
      <Calculo x={540} y={790} partes="60 + 840 − 1.200 =" res="−300" p={rampa(t, M.a60 - 0.2, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.2))} pr={rampa(t, M.a300 - 0.2, 0.3)} tam={52} fondo="#FFE1D8" />
      <Cifra x={540} y={840} txt={miles(cuenta(t, M.t1240 - 0.5, 0.8, 0, 1240))} p={pExtraTot} tam={150} color={ROJO3} />
      <Rotulo x={540} y={960} txt="unidades en tiempo extra" p={rampa(t, M.t1240 + 0.3, 0.3)} tam={40} />
      <Reloj x={180} y={1130} r={80} t={t} p={rampa(t, M.tiempo - 0.3, 0.3)} />
      <Actor esp="zorro-corbata" x={880} t={t} alto={300} cara={t > M.a300 - 0.2 && t < S(6) ? "triste" : "feliz"} bi={-40 * pulso(t, M.faltan - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 7–8 · De unidades a horas, de horas a dólares ═════ */
function Horas({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(8), b: E(8), s: 1.05, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ opacity: enReto ? 0 : 1 }}>
        <Cifra x={540} y={260} txt="1.240" p={rampa(t, S(7) - 0.3, 0.3)} tam={120} color={ROJO3} />
        <Rotulo x={540} y={370} txt="unidades en extra" p={rampa(t, S(7) - 0.2, 0.3)} tam={36} />
        <Rotulo x={320} y={500} txt="⏱ 1,6 h c/u" p={rampa(t, M.h16 - 0.3, 0.3)} tam={46} />
        <Rotulo x={760} y={500} txt="⏰ $17 la hora" p={rampa(t, M.h17 - 0.3, 0.3)} tam={46} fondo="#FFE1D8" />
      </div>
      <Calculo x={540} y={720} partes="1.240 × 1,6 =" res="1.984 h" p={rampa(t, M.r1240 - 0.2, 0.3)} pr={rampa(t, M.r1984 - 0.2, 0.3)} tam={58} />
      <Calculo x={540} y={890} partes="1.984 × $17 =" res="$33.728" p={rampa(t, M.r17 - 0.4, 0.3)} pr={rampa(t, M.r33 - 0.2, 0.3)} tam={58} />
      <Rotulo x={540} y={1030} txt="primero horas, luego dólares" p={rampa(t, M.r33 + 0.6, 0.3)} tam={38} fondo="#FFF1C4" giro={-2} />
      <Reloj x={180} y={1180} r={90} t={t} p={rampa(t, S(7) - 0.2, 0.3)} />
      <Actor esp="zorro-corbata" x={880} t={t} alto={300} cara={t > M.r33 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.r33 - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 9–10 · Total y comparación ═════ */
function Total({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(10), b: M.t113 + 1, s: 1.05, x: 540, y: 900 }, { a: M.plan2 - 0.3, b: E(10), s: 1.0, x: 540, y: 968 }]);
  const pB = rampa(t, M.plan2 - 0.3, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Calculo x={540} y={200} partes="⏰ extra" res="$33.728" p={rampa(t, S(9) - 0.3, 0.3)} pr={1} tam={50} fondo="#FFE1D8" />
      <Calculo x={540} y={330} partes="8 × $80 × 124 =" res="$79.360" p={rampa(t, M.nomina - 0.3, 0.3)} pr={rampa(t, M.n79 - 0.2, 0.3)} tam={50} />
      <Calculo x={540} y={460} partes="📦 80 × $5 =" res="$400" p={rampa(t, M.n400 - 0.3, 0.3)} pr={rampa(t, M.n400, 0.3)} tam={50} fondo="#DDE3FF" />
      <div style={{ position: "absolute", left: 140, top: 550, width: 800, borderTop: `8px solid ${TINTA}`, transform: `scaleX(${sale(rampa(t, S(10) - 0.3, 0.4))})` }} />
      <Cifra x={540} y={680} txt={`$${miles(cuenta(t, M.t113 - 0.9, 1.0, 0, 113488))}`} p={rampa(t, M.t113 - 0.9, 0.3)} tam={130} color={MANGO} />
      <Pizarron x={420} y={830} w={620} h={520} p={pB} titulo="plan 2 vs plan 4">
        <Barras w={620} h={520} vals={[105152, 113488]} max={120000} pB={(k) => rampa(t, M.plan2 - 0.1 + k * 0.25, 0.5)} etiq={["plan 2", "plan 4"]} txt={(v) => `$${miles(v)}`} color={(k) => (k ? TEJA : VERDE3)} top={130} marca={t > M.ganando - 0.3 ? 0 : -1} />
      </Pizarron>
      <Actor esp="zorro-corbata" x={900} t={t} alto={290} cara={t > M.ganando - 0.3 ? "guino" : "tranquila"} cab={-10 * pulso(t, M.t113 + 0.6, 1)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 11 · Ahora tú ═════ */
function Excel({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={240} titulo="Excel · problema resuelto 13.1" cols={["Mes", "Produce", "Extra", "Bodega"]} anchos={[130, 220, 200, 200]}
        filas={MESES.map((m, k) => [m, `=${["22", "18", "21", "21", "22", "20"][k]}*40`, miles(EXTRA[k]), miles(FIN[k])])} p={rampa(t, S(11) - 0.3, 0.35)} pf={(i) => rampa(t, S(11) + i * 0.25, 0.3)} tam={40} />
      <Rotulo x={540} y={860} txt="8 fijos + horas extra" p={rampa(t, M.excel, 0.3)} tam={46} fondo="#FFF1C4" giro={-2} />
      <Actor esp="zorro-corbata" x={870} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={2} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "hoja") return <HojaEsc t={t} />;
  if (p.tipo === "horas") return <Horas t={t} />;
  if (p.tipo === "total") return <Total t={t} />;
  if (p.tipo === "excel") return <Excel t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.2, "pasos", 0.3); fx(M.falte - 0.2, "campana", 0.3); fx(M.extra - 0.2, "pop", 0.3); fx(M.ganador - 0.4, "toc-grave", 0.3);
fx(M.plan4 - 0.3, "papel", 0.35); fx(M.deja - 0.2, "pop", 0.3); fx(M.cuarenta - 0.2, "ding", 0.35);
fx(S(3) - 0.3, "whoosh", 0.35);
TF().forEach((tt) => fx(tt, "toc", 0.22));
fx(M.e880 - 0.2, "ding", 0.3); fx(M.faltan - 0.2, "golpe", 0.3); fx(M.falta - 0.2, "pop", 0.28); fx(M.sobra - 0.2, "caja", 0.3);
fx(M.a300 - 0.2, "golpe", 0.3); fx(M.t1240 - 0.5, "tiza-larga", 0.3);
fx(S(7) - 0.3, "whoosh", 0.35); fx(M.h16 - 0.3, "pop", 0.3); fx(M.h17 - 0.3, "monedas", 0.28);
sfxReto(fx, RETO.t0);
fx(M.r1984 - 0.2, "ding", 0.3); fx(M.r33 - 0.2, "monedas", 0.35);
fx(S(9) - 0.3, "whoosh", 0.35); fx(M.n79 - 0.2, "ding", 0.3); fx(M.n400 - 0.3, "caja", 0.28); fx(S(10) - 0.3, "tiza-larga", 0.3);
fx(M.t113 - 0.9, "monedas", 0.35); fx(M.t113 + 0.2, "golpe", 0.4); fx(M.plan2 - 0.3, "sube", 0.3); fx(M.ganando - 0.3, "ding-doble", 0.3);
fx(S(11) - 0.3, "whoosh", 0.35); fx(M.excel, "pop", 0.3); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(extra\.?|1\.240|1\.984|33\.728|113\.488\.?|ganando\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG12 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg12-plan4-tiempo-extra.mp3", golpes: GOLPES, reto: RETO });
