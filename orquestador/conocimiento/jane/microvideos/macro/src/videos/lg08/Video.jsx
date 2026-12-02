/*
 * Logística · LG-08 «Promedio móvil» (lg08-promedio-movil).
 * Una idea: promedio móvil simple y el efecto del número de periodos.
 * Jacobs y Chase 2014, cap. 18, «Promedio móvil simple» (pp. 450-451) y ejercicio de las cafeteras (p. 488):
 * cafeteras en Atlanta; semanas −3 a −1: 30, 58, 37 → promedio de 3 semanas = 41,67; semanas 1 a 13:
 * 33, 45, 37, 38, 55, 30, 18, 58, 47, 37, 23, 55, 40. «Cuanto más largo el periodo, más se suavizan
 * los elementos aleatorios, pero más lento responde a los cambios.»
 */
import { CREMA, MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, miles, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Barras, Calculo, Hoja, Lineas, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  v30: W(1, "30,", 0.02), v58: W(1, "58,", 0.1), v37: W(1, "37.", 0.2), cuantas: W(1, "¿Cuántas", 0.4),
  lia: W(2, "Lía", 0.05), atlanta: W(2, "Atlanta", 0.5), pedir: W(2, "pedir", 0.7), saberlo: W(2, "saberlo.", 0.9),
  promediar: W(3, "promediar", 0.6),
  s30: W(4, "30", 0.05), s58: W(4, "58", 0.3), s37: W(4, "37,", 0.5), entre: W(4, "entre", 0.7), r4167: W(4, "41,67.", 0.9),
  movil: W(5, "móvil", 0.4), simple: W(5, "simple", 0.6),
  entra: W(6, "entra", 0.4), nuevo: W(6, "nuevo", 0.5), sale: W(6, "sale", 0.7), viejo: W(6, "viejo.", 0.9),
  llega: W(7, "Llega", 0.05), v33: W(7, "33.", 0.3), suelta: W(7, "suelta", 0.6), suma: W(7, "suma", 0.85),
  lento: W(9, "lento:", 0.05), suave: W(9, "suave,", 0.6), tarda: W(9, "tarda", 0.8),
  pocas: W(10, "pocas", 0.05), rapido: W(10, "rápido,", 0.3), ruido: W(10, "ruido.", 0.9),
  ahora: W(11, "Ahora", 0.05), excel: W(11, "Excel", 0.3), trece: W(11, "13", 0.4),
};
const RETO = { t0: E(8) + 0.2, a: "Más rápido", b: "Más lento", gana: "b", y: 470, pregunta: "Con 5 semanas, el pronóstico…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.cuantas, f: 0.5 }, { t: M.r4167, f: 0.7 }, { t: M.suelta, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.ruido, f: 0.4 }];
const im = golpe(GOLPES);

const PREV = [45, 38, 30, 58, 37];
const SEM = [33, 45, 37, 38, 55, 30, 18, 58, 47, 37, 23, 55, 40];
const TODO = [...PREV, ...SEM];
const prom = (j, n) => (j < n ? null : TODO.slice(j - n, j).reduce((a, b) => a + b, 0) / n);
const MA3 = SEM.map((_, i) => prom(i + 5, 3));
const MA5 = SEM.map((_, i) => prom(i + 5, 5));

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "ventana", desde: S(4) - 0.3, entra: "zoom" },
  { tipo: "lineas", desde: S(9) - 0.3, entra: "barrido" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "barrido-izq" },
];

/* barras de semanas con ventana de 3 */
const BW = 1000, BH = 620, BTOP = 175, BMAX = 70;
const bx = (k, n) => 60 + k * ((BW - 120) / n);
const by = (v) => (BH - 70) - ((BH - 70 - BTOP) * v) / BMAX;

/* ═════ 1–3 · ¿Cuántas cafeteras? ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: T.DURACION_S, s: 1.05, x: 540, y: 950 }])
    : mover(t, { s: 1.06, x: 540, y: 940 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.04, x: 700, y: 1000 }, { a: S(3), b: E(3), s: 1.0, x: 540, y: 968 }]);
  const tB = [0, 0.15, 0.3];
  const pB = (k) => (cierre ? 1 : k < 3 ? rampa(t, tB[k], 0.35) : 0);
  const preg = cierre ? 0 : rampa(t, 0.45, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={170} w={BW} h={BH} p={cierre ? 1 : rampa(t, -0.05, 0.3)} titulo="cafeteras vendidas por semana">
        <Barras w={BW} h={BH} vals={[30, 58, 37, 0]} max={BMAX} pB={pB} etiq={["sem −3", "sem −2", "sem −1", "próxima"]} txt={(v) => v} color={() => TEJA} top={BTOP} />
        {!cierre && preg > 0 && <div style={{ position: "absolute", left: bx(3, 4), width: (BW - 120) / 4, top: 200, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 190, color: ROJO3, transform: `scale(${rebote(preg)}) rotate(${6 * Math.sin(t * 5)}deg)` }}>?</div>}
      </Pizarron>
      {cierre && <Hoja x={540} y={830} titulo="Excel · taller: 13 semanas" cols={["Sem.", "Real", "Prom. 3", "Prom. 5"]} anchos={[110, 140, 190, 190]} filas={SEM.slice(0, 5).map((v, i) => [i + 1, v, "?", "?"]).concat([["…", "", "", ""]])} p={rampa(t, S(11) - 0.1, 0.35)} pf={(i) => rampa(t, M.excel - 0.3 + i * 0.1, 0.3)} tam={32} />}
      <Rotulo x={700} y={890} txt="📦 hay que pedir antes de saberlo" p={cierre ? 0 : rampa(t, M.pedir - 0.3, 0.3) * (1 - rampa(t, S(3) - 0.3, 0.3))} tam={38} fondo="#FFE1D8" giro={-2} />
      <Rotulo x={540} y={890} txt="idea: promediar las últimas" p={cierre ? 0 : rampa(t, M.promediar - 0.3, 0.3)} tam={42} fondo="#DDF5E6" giro={2} />
      <Actor esp="conejo" x={cierre ? 900 : lerp(1250, 900, sale(rampa(t, M.lia - 0.6, 0.8)))} t={t} alto={300} cara={cierre ? "guino" : t > M.cuantas - 0.3 && t < S(3) ? "triste" : "feliz"} cab={10 * pulso(t, M.cuantas - 0.2, 1.2)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 4–8 · La ventana que se mueve ═════ */
function Ventana({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(5), b: E(5), s: 1.04, x: 540, y: 900 }, { a: S(6), b: E(7), s: 1.0, x: 540, y: 968 }]);
  const enReto = t > RETO.t0 - 1.0;
  const nuevo = rampa(t, M.v33 - 0.3, 0.4);
  const mueve = sale(rampa(t, M.suelta - 0.3, 0.7));
  const demo = t > S(6) - 0.2 && t < M.llega - 0.2 ? (Math.sin((t - S(6)) * 2.4) > 0 ? 1 : 0) : 0; /* el vaivén mientras se explica */
  const vx = lerp(0, 1, t > M.llega - 0.2 ? mueve : sale(clamp01(demo)));
  const n = 4, aw = (BW - 120) / n;
  const pF = rampa(t, S(4) - 0.2, 0.35);
  const val = [30, 58, 37, 33];
  const pB = (k) => (k < 3 ? 1 : nuevo);
  const col = (k) => (k === 0 && mueve > 0.5 ? "#D9CFC2" : k === 3 ? AZUL3 : TEJA);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ opacity: enReto ? 0.15 : 1 }}>
        <Pizarron x={540} y={170} w={BW} h={BH} titulo="cafeteras vendidas por semana">
          <Barras w={BW} h={BH} vals={val} max={BMAX} pB={pB} etiq={["sem −3", "sem −2", "sem −1", "sem 1"]} txt={(v) => v} color={col} top={BTOP} />
          {pF > 0 && <div style={{ position: "absolute", left: 60 + vx * aw - 6, top: BTOP - 20, width: aw * 3 + 12, height: BH - 70 - BTOP + 70, border: `9px solid ${MANGO}`, borderRadius: 22, boxShadow: "0 0 0 6px rgba(255,200,60,.35)", opacity: pF }} />}
          {pF > 0 && <div style={{ position: "absolute", left: 60 + vx * aw + aw * 1.5 - 120, top: BTOP - 78, width: 240, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 34, color: TINTA, background: MANGO, borderRadius: 14, border: `5px solid ${TINTA}`, opacity: pF }}>3 semanas</div>}
          {t > M.entra - 0.2 && t < M.llega && <div style={{ position: "absolute", left: bx(3, 4), width: aw, top: 260, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: AZUL3, opacity: rampa(t, M.entra - 0.2, 0.3) }}>entra ⬅</div>}
          {t > M.sale - 0.2 && t < M.llega && <div style={{ position: "absolute", left: bx(0, 4), width: aw, top: 300, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: ROJO3, opacity: rampa(t, M.sale - 0.2, 0.3) }}>⬅ sale</div>}
        </Pizarron>
        <Calculo x={540} y={890} partes="(30 + 58 + 37) ÷ 3 =" res="41,67" p={rampa(t, M.s30 - 0.3, 0.3) * (1 - rampa(t, M.suelta - 0.3, 0.3))} pr={rampa(t, M.r4167 - 0.2, 0.3)} tam={52} />
        <Calculo x={540} y={890} partes="(58 + 37 + 33) ÷ 3 =" res="42,67" p={rampa(t, M.suelta - 0.1, 0.3)} pr={rampa(t, M.suma + 0.2, 0.3)} tam={52} />
        <Rotulo x={540} y={1040} txt="promedio móvil simple" p={rampa(t, M.movil - 0.4, 0.3)} tam={48} fondo={MANGO} giro={-2} />
      </div>
      <Actor esp="conejo" x={900} t={t} alto={300} cara={t > M.r4167 ? "feliz" : "tranquila"} bi={-50 * pulso(t, M.r4167 - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 9–10 · 3 semanas contra 5 ═════ */
function LineasEsc({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(10), b: E(10), s: 1.03, x: 540, y: 940 }]);
  const pR = rampa(t, S(9) - 0.3, 1.4);
  const p5 = rampa(t, M.lento - 0.1, 1.6);
  const p3 = rampa(t, M.pocas - 0.2, 1.6);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={170} w={BW} h={700} p={rampa(t, S(9) - 0.4, 0.35)} titulo="real vs. pronóstico">
        <Lineas w={BW} h={700} min={10} max={65} top={120} etiq={SEM.map((_, i) => (i % 2 ? null : i + 1))} series={[
          { vals: SEM, color: "#A99A8C", p: pR, grosor: 5, puntos: 9 },
          { vals: MA5, color: AZUL3, p: p5, grosor: 11 },
          { vals: MA3, color: TEJA, p: p3, grosor: 11 },
        ]} />
      </Pizarron>
      <Rotulo x={300} y={950} txt="● real" p={pR} tam={36} />
      <Rotulo x={540} y={1040} txt="5 semanas: suave y lento" p={rampa(t, M.lento - 0.1, 0.3)} tam={40} fondo="#DDE3FF" />
      <Rotulo x={540} y={1150} txt="3 semanas: rápido, pero con ruido" p={rampa(t, M.pocas - 0.2, 0.3)} tam={40} fondo="#FFE1D8" />
      <Actor esp="conejo" x={900} t={t} alto={300} cara={t > M.ruido - 0.4 ? "risa" : "tranquila"} cab={8 * pulso(t, M.tarda - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "ventana") return <Ventana t={t} />;
  if (p.tipo === "lineas") return <LineasEsc t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.15, "pop", 0.3); fx(0.3, "pop", 0.3); fx(0.45, "toc-grave", 0.35);
fx(M.lia - 0.6, "pasos", 0.3); fx(M.pedir - 0.3, "caja", 0.3); fx(M.promediar - 0.3, "pop", 0.3);
fx(S(4) - 0.3, "whoosh", 0.35); fx(M.s30 - 0.3, "pop", 0.3); fx(M.r4167 - 0.2, "ding", 0.35); fx(M.movil - 0.4, "sello", 0.3);
fx(M.entra - 0.2, "desliza", 0.3); fx(M.sale - 0.2, "desliza", 0.3); fx(M.v33 - 0.3, "pop", 0.3); fx(M.suelta - 0.3, "barrido", 0.3); fx(M.suma + 0.2, "ding", 0.3);
sfxReto(fx, RETO.t0);
fx(S(9) - 0.3, "whoosh", 0.35); fx(M.lento - 0.1, "tiza-larga", 0.3); fx(M.pocas - 0.2, "tiza-larga", 0.3); fx(M.ruido - 0.3, "toc", 0.3);
fx(S(11) - 0.3, "whoosh", 0.35); fx(M.excel - 0.3, "papel", 0.3);

const CLAVE = /^(promediar|móvil|simple|suave,?|ruido\.?|Excel)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG08 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg08-promedio-movil.mp3", golpes: GOLPES, reto: RETO, musica: "musica" });
