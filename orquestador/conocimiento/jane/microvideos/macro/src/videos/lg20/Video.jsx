/*
 * Logística · LG-20 «La cantidad económica de pedido» (lg20-eoq).
 * Una idea: la EOQ equilibra el costo de ordenar y el de mantener; el modelo es robusto.
 * Render 2014, cap. 12, ejemplos 3 a 5 (Sharp: D 1.000, S 10 $, H 0,50 $ → Q* = √(2·1.000·10/0,5) = 200;
 * N = 5 pedidos; T = 250/5 = 50 días; ordenar 50 $ + mantener 50 $ = 100 $) y «modelo robusto» (con D 1.500 y
 * Q = 200: 75 + 50 = 125 $ contra 122,47 $ con la Q* correcta, apenas 2 % más).
 * Mismos datos que las actividades de Gen log26-inv-h04-eoq y log26-inv-h05-robusto.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Pizarron, Lineas, Calculo, Bodega, Tarjeta, Hoja, rampa, pulso, sale, lerp } from "../lg/piezas.jsx";
import { Pieza } from "../../comun/base.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  mucho: W(1, "mucho", 0.1), llena: W(1, "bodega.", 0.3), poco: W(1, "poco", 0.45), tiempo: W(1, "tiempo.", 0.7), cuanto: W(1, "¿Cuánto", 0.85),
  sharp: W(2, "Sharp", 0.05), d1000: W(2, "1.000", 0.15), s10: W(2, "10", 0.5), h50: W(2, "50", 0.9),
  seguido: W(3, "seguido,", 0.15), ordenar: W(3, "ordenar.", 0.45), grandes: W(3, "grandes,", 0.7), mantener: W(3, "mantener.", 0.95),
  punto: W(4, "punto", 0.1), cruzan: W(4, "cruzan:", 0.45), eoq: W(4, "EOQ.", 0.95),
  raiz: W(5, "Raíz", 0.05), dos: W(5, "2,", 0.2), dem: W(5, "demanda,", 0.35), ord: W(5, "ordenar,", 0.65), man: W(5, "mantener.", 0.95),
  r1000: W(6, "1.000", 0.3), r05: W(6, "0,5.", 0.6),
  r200: W(7, "200:", 0.05), raiz2: W(7, "raíz.", 0.3), cinco: W(7, "5", 0.55), c50: W(7, "50", 0.9),
  o50: W(8, "50", 0.25), m50: W(8, "50.", 0.55), t100: W(8, "100.", 0.95),
  d1500: W(9, "1.500,", 0.15), q125: W(9, "125:", 0.35), p2: W(9, "2", 0.55), robusto: W(9, "robusto.", 0.95),
  ahora: W(10, "Ahora", 0.05), excel: W(10, "Excel.", 0.95),
};
const RETO = { t0: E(6) + 0.2, a: "40.000", b: "200", gana: "b", y: 440, pregunta: "√(2 × 1.000 × 10 ÷ 0,5) =" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.cruzan, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.t100, f: 0.6 }, { t: M.robusto, f: 0.6 }];
const im = golpe(GOLPES);

/* costos según el tamaño del pedido Q (50 a 400) */
const QS = Array.from({ length: 15 }, (_, i) => 50 + i * 25);
const ORD = QS.map((q) => (1000 / q) * 10), MAN = QS.map((q) => (q / 2) * 0.5), TOT = QS.map((q, i) => ORD[i] + MAN[i]);
const GW = 1000, GH = 620, GTOP = 130, GMIN = 0, GMAX = 230;
const gx = (i) => 70 + (i * (GW - 140)) / 14;
const gy = (v) => GH - 70 - ((GH - 70 - GTOP) * (v - GMIN)) / (GMAX - GMIN);

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "curvas", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "formula", desde: S(5) - 0.3, entra: "zoom" },
  { tipo: "excel", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: E(10) - 0.9, entra: "fundido" },
];

/* ═════ 1–2 · Mucho o poco ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(10) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.07, x: 300, y: 1000 }, [{ a: M.poco - 0.4, b: M.poco + 0.4, s: 1.07, x: 780, y: 1000 }, { a: M.cuanto - 0.3, b: E(1), s: 1.0, x: 540, y: 968 }]);
  /* camión que va y viene sin parar */
  const vaiven = (Math.sin(t * 5) + 1) / 2;
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="SHARP" icono="✦">
      <Bodega x={270} y={1300} w={380} h={560} nivel={cierre ? 400 : lerp(100, 720, sale(rampa(t, M.mucho - 0.2, 0.8)))} max={700} etiqueta={false} />
      <Rotulo x={270} y={640} txt="pedir mucho: llena" p={cierre ? 1 : rampa(t, M.mucho - 0.2, 0.3)} tam={38} fondo="#FFE1D8" giro={-3} />
      <Pieza src="art/camion-vacio.png" x={lerp(640, 960, vaiven)} y={980} w={260} esc={vaiven > 0.5 ? -1 : 1} op={cierre ? 1 : rampa(t, M.poco - 0.3, 0.3)} />
      <Rotulo x={800} y={640} txt="pedir poco: viaje tras viaje" p={cierre ? 1 : rampa(t, M.poco - 0.2, 0.3)} tam={36} fondo="#DDE3FF" giro={3} />
      <Cifra x={540} y={330} txt="¿cuánto pedir?" p={cierre ? 1 : rampa(t, M.cuanto - 0.3, 0.3)} tam={84} color={MANGO} />
      <Tarjeta x={200} y={1350} w={300} titulo="D 1.000" sub="cajas al año" p={cierre ? 0 : rampa(t, M.d1000 - 0.3, 0.3)} tam={42} />
      <Tarjeta x={540} y={1350} w={300} titulo="S $10" sub="por pedido" p={cierre ? 0 : rampa(t, M.s10 - 0.3, 0.3)} tam={42} fondo="#DDE3FF" />
      <Tarjeta x={880} y={1350} w={300} titulo="H $0,50" sub="guardar 1 caja al año" p={cierre ? 0 : rampa(t, M.h50 - 0.3, 0.3)} tam={42} fondo="#FFE1D8" />
      <Actor esp="hamster-gorra" x={560} y={1320} t={t} alto={260} cara={cierre ? "guino" : t > M.cuanto - 0.2 && t < S(2) ? "triste" : "feliz"} cab={10 * pulso(t, M.cuanto, 1.2)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 3–4 · Dos costos que se cruzan ═════ */
function Curvas({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(4), b: E(4), s: 1.06, x: 540, y: 760 }]);
  const pC = rampa(t, M.cruzan - 0.3, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="SHARP" icono="✦">
      <Pizarron x={540} y={170} w={GW} h={GH} p={1} titulo="costo anual según el tamaño del pedido">
        <Lineas w={GW} h={GH} min={GMIN} max={GMAX} top={GTOP} n={15} etiq={QS.map((q) => (q % 100 === 0 ? `${q}` : null))}
          series={[{ vals: ORD, color: AZUL3, p: rampa(t, M.seguido - 0.2, 0.9), grosor: 9 }, { vals: MAN, color: ROJO3, p: rampa(t, M.grandes - 0.2, 0.9), grosor: 9 }, { vals: TOT, color: TINTA, p: rampa(t, M.punto - 0.2, 0.9), grosor: 7, guion: true }]} />
        <svg width={GW} height={GH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {pC > 0 && <g opacity={sale(pC)}><line x1={gx(6)} x2={gx(6)} y1={gy(0)} y2={gy(100)} stroke={VERDE3} strokeWidth={6} strokeDasharray="14 10" />
            <circle cx={gx(6)} cy={gy(50)} r={20 + 8 * pulso(t, M.cruzan, 0.8)} fill={MANGO} stroke={TINTA} strokeWidth={5} /></g>}
        </svg>
      </Pizarron>
      <Rotulo x={290} y={880} txt="ordenar: pedir seguido" p={rampa(t, M.ordenar - 0.4, 0.3)} tam={38} fondo="#DDE3FF" giro={-2} />
      <Rotulo x={790} y={880} txt="mantener: lotes grandes" p={rampa(t, M.mantener - 0.4, 0.3)} tam={38} fondo="#FFE1D8" giro={2} />
      <Rotulo x={540} y={1000} txt="EOQ: donde se cruzan" p={rampa(t, M.eoq - 0.4, 0.3)} tam={52} fondo={VERDE3} color="#fff" />
      <Actor esp="hamster-gorra" x={900} t={t} alto={270} cara={t > M.eoq ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.cruzan - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 5–9 · La fórmula, los costos y el modelo robusto ═════ */
function Formula({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(7), b: E(7), s: 1.04, x: 540, y: 900 }, { a: S(9), b: E(9), s: 1.04, x: 540, y: 1000 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const frac = (num, den, p, tam = 60) => p <= 0 ? null : (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", fontFamily: "Sora", fontWeight: 800, fontSize: tam, color: TINTA, opacity: Math.min(1, p * 3) }}>
      <div>{num}</div><div style={{ alignSelf: "stretch", height: 7, background: TINTA, borderRadius: 4 }} /><div>{den}</div>
    </div>
  );
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero={null} icono="✦">
      <div style={{ position: "absolute", left: 0, right: 0, top: 170, display: "flex", justifyContent: "center", alignItems: "center", gap: 20, opacity: enReto ? 0 : 1, transform: `scale(${sale(rampa(t, S(5) - 0.3, 0.4))})` }}>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 90, color: TINTA }}>Q* = √</div>
        <div style={{ borderTop: `8px solid ${TINTA}`, paddingTop: 10 }}>
          {frac(<span>2 · <span style={{ color: AZUL3 }}>{t > M.r1000 - 0.3 ? "1.000" : "D"}</span> · <span style={{ color: AZUL3 }}>{t > M.r1000 ? "10" : "S"}</span></span>, <span style={{ color: ROJO3 }}>{t > M.r05 - 0.3 ? "0,5" : "H"}</span>, rampa(t, M.dos - 0.3, 0.3))}
        </div>
      </div>
      <Calculo x={540} y={560} partes="√40.000 =" res="200" p={rampa(t, M.r200 - 0.3, 0.3)} pr={rampa(t, M.r200 - 0.1, 0.3)} tam={66} />
      <Tarjeta x={300} y={680} w={400} titulo="5 pedidos" sub="1.000 ÷ 200" p={rampa(t, M.cinco - 0.3, 0.3)} tam={46} fondo="#DDE3FF" />
      <Tarjeta x={780} y={680} w={400} titulo="cada 50 días" sub="250 ÷ 5" p={rampa(t, M.c50 - 0.3, 0.3)} tam={46} fondo="#FFF1C4" />
      <Calculo x={540} y={980} partes="ordenar $50 + mantener $50 =" res="$100" p={rampa(t, M.o50 - 0.4, 0.3)} pr={rampa(t, M.t100 - 0.3, 0.3)} tam={46} />
      <Calculo x={540} y={1110} partes="si D = 1.500 →" res="$125" p={rampa(t, M.d1500 - 0.3, 0.3)} pr={rampa(t, M.q125 - 0.3, 0.3)} tam={48} fondo="#FFE1D8" />
      <Rotulo x={540} y={1230} txt="mejor posible $122,47 · solo +2 %" p={rampa(t, M.p2 - 0.3, 0.3)} tam={38} />
      <Rotulo x={540} y={1330} txt="modelo robusto" p={rampa(t, M.robusto - 0.4, 0.3)} tam={52} fondo={VERDE3} color="#fff" giro={-2} />
      <Actor esp="hamster-gorra" x={930} y={1560} t={t} alto={240} cara={t > M.robusto - 0.2 ? "guino" : t > M.r200 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.r200, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 10 · Ahora tú ═════ */
function Excel({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="SHARP" icono="✦">
      <Hoja x={540} y={170} titulo="Excel · Sharp" cols={["", "Fórmula", "Valor"]} anchos={[150, 450, 200]}
        filas={[["Q*", "=RAIZ(2*D*S/H)", "200"], ["N", "=D/Q*", "5"], ["T", "=250/N", "50"], ["Costo", "=(D/Q)*S+(Q/2)*H", "$100"]]} p={rampa(t, S(10) - 0.3, 0.35)} pf={(i) => rampa(t, S(10) + i * 0.25, 0.3)} tam={44} />
      <Actor esp="hamster-gorra" x={860} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "curvas") return <Curvas t={t} />;
  if (p.tipo === "formula") return <Formula t={t} />;
  if (p.tipo === "excel") return <Excel t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(M.mucho - 0.2, "caja", 0.32); fx(M.poco - 0.3, "camion", 0.3); fx(M.cuanto - 0.3, "toc-grave", 0.3);
fx(M.d1000 - 0.3, "pop", 0.25); fx(M.s10 - 0.3, "pop", 0.25); fx(M.h50 - 0.3, "pop", 0.25);
fx(S(3) - 0.3, "whoosh", 0.35); fx(M.seguido - 0.2, "tiza-larga", 0.3); fx(M.grandes - 0.2, "tiza-larga", 0.3); fx(M.punto - 0.2, "tiza", 0.25); fx(M.cruzan - 0.3, "ding-doble", 0.32);
fx(S(5) - 0.3, "whoosh", 0.35); fx(M.dos - 0.3, "pop", 0.28); fx(M.r1000 - 0.3, "toc", 0.25); fx(M.r05 - 0.3, "toc", 0.25);
sfxReto(fx, RETO.t0);
fx(M.r200 - 0.1, "ding", 0.3); fx(M.cinco - 0.3, "pop", 0.25); fx(M.c50 - 0.3, "pop", 0.25); fx(M.t100 - 0.3, "monedas", 0.3);
fx(M.d1500 - 0.3, "toc", 0.25); fx(M.q125 - 0.3, "ding", 0.28); fx(M.robusto - 0.4, "sello", 0.32);
fx(S(10) - 0.3, "whoosh", 0.35); fx(E(10) - 0.9, "whoosh", 0.3);

const CLAVE = /^(EOQ\.?|200:?|100\.?|robusto\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG20 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg20-eoq.mp3", golpes: GOLPES, reto: RETO });
