/*
 * Logística · LG-16 «La recta y las estaciones» (lg16-regresion-estaciones).
 * Una idea: la regresión da la tendencia (Y = a + bt) y el factor estacional la reparte por temporada.
 * Jacobs y Chase 2018, cap. 18, ejemplo 18.2 (12 trimestres: 600, 1.550, 1.500, 1.500, 2.400, 3.100, 2.600,
 * 2.900, 3.800, 4.500, 4.000, 4.900; Σty 268.200, Σt² 650; b = 359,6; a = 441,67; Y13 = 5.116,5) y ejemplo 18.3
 * (estaciones 200, 350, 300, 150 de un año de 1.000 → factores 0,8, 1,4, 1,2, 0,6; con 1.100 al año: 220, 385,
 * 330, 165). Mismos datos que la actividad de Gen log26-pro-h10-regresion.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, cuenta, miles, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Pizarron, Lineas, Barras, Calculo, Hoja, rampa, pulso, sale, lerp } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2] });
const { S, E, W } = T;
const M = {
  doce: W(1, "12", 0), crecen: W(1, "crecen.", 0.4), t13: W(1, "13?", 0.95),
  recta: W(2, "recta", 0.15), regresion: W(2, "regresión", 0.45), formula: W(2, "igual", 0.75),
  b: W(3, "b,", 0.2), sube: W(3, "sube", 0.45), b359: W(3, "359,6.", 0.95),
  a: W(4, "a:", 0.4), a441: W(4, "441,67.", 0.95),
  para: W(5, "Para", 0.05), por13: W(5, "13.", 0.6), y5116: W(5, "5.116,5.", 0.95),
  pero: W(6, "Pero", 0.05), verano: W(6, "verano", 0.55), invierno: W(6, "invierno.", 0.95),
  mil: W(7, "1.000:", 0.2), p250: W(7, "250", 0.4), v350: W(7, "350.", 0.95),
  factor: W(8, "factor", 0.2), div: W(8, "250.", 0.6), f14: W(8, "1,4.", 0.95),
  esperan: W(9, "1.100,", 0.3), verano2: W(9, "verano?", 0.95),
  r1100: W(10, "1.100", 0.05), r275: W(10, "275,", 0.35), r14: W(10, "1,4:", 0.6), r385: W(10, "385.", 0.95),
  ahora: W(11, "Ahora", 0.05), factores: W(11, "factores", 0.7),
};
const RETO = { t0: E(9) + 0.2, a: "275", b: "385", gana: "b", y: 440, pregunta: "Verano, con 1.100 al año…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.b359, f: 0.5 }, { t: M.y5116, f: 0.7 }, { t: M.f14, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.r385, f: 0.6 }];
const im = golpe(GOLPES);

const Y = [600, 1550, 1500, 1500, 2400, 3100, 2600, 2900, 3800, 4500, 4000, 4900];
const A = 441.67, B = 359.6;
const RECTA = Array.from({ length: 13 }, (_, i) => A + B * (i + 1));
const GW = 1000, GH = 640, GTOP = 120, GMIN = 0, GMAX = 5600;
const gx = (i) => 70 + (i * (GW - 140)) / 12;
const gy = (v) => GH - 70 - ((GH - 70 - GTOP) * (v - GMIN)) / (GMAX - GMIN);
const EST = [200, 350, 300, 150], FAC = ["0,8", "1,4", "1,2", "0,6"], NOMEST = ["Prim.", "Verano", "Otoño", "Invierno"];

const PLANOS = [
  { tipo: "recta", desde: 0 },
  { tipo: "estaciones", desde: S(6) - 0.3, entra: "barrido" },
  { tipo: "excel", desde: S(11) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* ═════ 1–5 · Doce puntos y una recta ═════ */
function Recta({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.06, x: 540, y: 800 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(3), b: E(3), s: 1.03, x: 560, y: 900 }, { a: S(4), b: E(4), s: 1.03, x: 500, y: 960 }, { a: S(5), b: E(5), s: 1.04, x: 580, y: 880 }]);
  const pP = cierre ? 1 : rampa(t, -0.05, 1.2);
  const pR = cierre ? 1 : rampa(t, M.recta - 0.2, 1.0);
  const p13 = cierre ? 0 : rampa(t, M.y5116 - 0.4, 0.3);
  const pTri = cierre ? 0 : rampa(t, M.sube - 0.3, 0.4) * (1 - rampa(t, S(5) - 0.3, 0.3));
  const pA = cierre ? 0 : rampa(t, M.a - 0.3, 0.3);
  const ox = 40, oy = 170;
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={oy} w={GW} h={GH} p={1} titulo="ventas por trimestre">
        <Lineas w={GW} h={GH} min={GMIN} max={GMAX} top={GTOP} n={13} etiq={Array.from({ length: 13 }, (_, i) => (i % 2 === 0 || i === 12 ? `${i + 1}` : null))}
          series={[{ vals: RECTA, color: VERDE3, p: pR, grosor: 10 }, { vals: Y, color: TINTA, p: pP, grosor: 0.01, puntos: 13 }]} />
        <svg width={GW} height={GH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {pTri > 0 && <g opacity={sale(pTri)}>
            <line x1={gx(4)} y1={gy(RECTA[4])} x2={gx(5)} y2={gy(RECTA[4])} stroke={AZUL3} strokeWidth={8} />
            <line x1={gx(5)} y1={gy(RECTA[4])} x2={gx(5)} y2={gy(RECTA[5])} stroke={AZUL3} strokeWidth={8} />
          </g>}
          {false && <circle cx={70 - (GW - 140) / 12} cy={gy(A)} r={16 + 6 * pulso(t, M.a441 - 0.2, 0.8)} fill={MANGO} stroke={TINTA} strokeWidth={5} opacity={sale(pA)} />}
          {p13 > 0 && <circle cx={gx(12)} cy={gy(RECTA[12])} r={20 + 8 * pulso(t, M.y5116, 0.8)} fill={ROJO3} stroke={TINTA} strokeWidth={5} opacity={sale(p13)} />}
          {!cierre && t < M.y5116 - 0.4 && <text x={gx(12)} y={gy(5000)} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={70} fill={ROJO3} opacity={rampa(t, M.t13 - 0.4, 0.3)}>?</text>}
        </svg>
      </Pizarron>
      <Rotulo x={540} y={900} txt="Y = a + b·t" p={cierre ? 1 : rampa(t, M.formula - 0.3, 0.3)} tam={62} fondo="#FFF1C4" />
      <Rotulo x={280} y={1020} txt="b = 359,6 por trimestre" p={cierre ? 0 : rampa(t, M.b359 - 0.4, 0.3)} tam={38} fondo="#DDE3FF" giro={-2} />
      <Rotulo x={780} y={1020} txt="a = 441,67" p={cierre ? 0 : rampa(t, M.a441 - 0.4, 0.3)} tam={38} fondo="#FFF1C4" giro={2} />
      <Calculo x={540} y={1150} partes="441,67 + 359,6 × 13 =" res="5.116,5" p={cierre ? 0 : rampa(t, M.para - 0.2, 0.3)} pr={rampa(t, M.y5116 - 0.3, 0.3)} tam={44} />
      <Actor esp="conejo" x={940} y={1560} t={t} alto={230} cara={cierre ? "guino" : t > M.y5116 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.y5116 - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 6–10 · Las estaciones: factor = ventas ÷ promedio ═════ */
function Estaciones({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(8), b: E(8), s: 1.05, x: 540, y: 880 }, { a: S(10), b: E(10), s: 1.04, x: 540, y: 960 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const pF = rampa(t, M.f14 + 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={170} w={900} h={560} p={1} titulo="un año: 1.000">
        <Barras w={900} h={560} vals={EST} max={400} pB={(k) => rampa(t, S(6) - 0.2 + k * 0.2, 0.5)} etiq={NOMEST} color={(k) => [VERDE3, MANGO, TEJA, AZUL3][k]} top={120} marca={t > M.v350 - 0.3 ? 1 : -1}
          linea={t > M.p250 - 0.3 ? "250" : null} pL={rampa(t, M.p250 - 0.3, 0.5)} pie={(k) => (pF > 0 ? `× ${FAC[k]}` : "")} />
      </Pizarron>
      <div style={{ opacity: enReto ? 0 : 1 }}>
        <Calculo x={540} y={860} partes="350 ÷ 250 =" res="1,4" p={rampa(t, M.factor - 0.3, 0.3)} pr={rampa(t, M.f14 - 0.3, 0.3)} tam={58} />
        <Rotulo x={540} y={980} txt="factor estacional del verano" p={rampa(t, M.factor, 0.3)} tam={40} fondo="#FFF1C4" />
      </div>
      <Calculo x={540} y={1100} partes="1.100 ÷ 4 =" res="275" p={rampa(t, M.r1100 - 0.2, 0.3)} pr={rampa(t, M.r275 - 0.2, 0.3)} tam={52} />
      <Calculo x={540} y={1230} partes="275 × 1,4 =" res="385" p={rampa(t, M.r14 - 0.3, 0.3)} pr={rampa(t, M.r385 - 0.2, 0.3)} tam={52} fondo="#FFF1C4" />
      <Actor esp="conejo" x={940} y={1560} t={t} alto={240} cara={t > M.r385 ? "feliz" : t > M.invierno - 0.5 && t < S(7) ? "triste" : "tranquila"} bd={-40 * pulso(t, M.f14 - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 11 · Ahora tú ═════ */
function Excel({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={240} titulo="Excel · ejemplos 18.2 y 18.3" cols={["Estación", "Ventas", "Factor", "Con 1.100"]} anchos={[200, 170, 170, 220]}
        filas={NOMEST.map((n, k) => [n, `${EST[k]}`, FAC[k], `${[220, 385, 330, 165][k]}`])} p={rampa(t, S(11) - 0.3, 0.35)} pf={(i) => rampa(t, S(11) + i * 0.25, 0.3)} tam={40} />
      <Rotulo x={540} y={720} txt="Y = 441,67 + 359,6·t" p={rampa(t, S(11) + 0.6, 0.3)} tam={48} fondo="#DDF3E6" giro={-2} />
      <Actor esp="conejo" x={860} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "recta") return <Recta t={t} />;
  if (p.tipo === "estaciones") return <Estaciones t={t} />;
  if (p.tipo === "excel") return <Excel t={t} />;
  return <Recta t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); for (let i = 0; i < 12; i++) fx(0.1 + i * 0.1, "toc", 0.14); fx(M.t13 - 0.4, "toc-grave", 0.3);
fx(M.recta - 0.2, "tiza-larga", 0.32); fx(M.formula - 0.3, "pop", 0.28); fx(M.sube - 0.3, "tiza", 0.3); fx(M.b359 - 0.4, "ding", 0.3);
fx(M.a - 0.3, "pop", 0.28); fx(M.a441 - 0.4, "ding", 0.3); fx(M.para - 0.2, "toc", 0.25); fx(M.y5116 - 0.4, "ding-doble", 0.32);
fx(S(6) - 0.3, "whoosh", 0.35); for (let k = 0; k < 4; k++) fx(S(6) - 0.2 + k * 0.2, "pop-suave", 0.25);
fx(M.p250 - 0.3, "tiza-larga", 0.28); fx(M.v350 - 0.3, "pop", 0.28); fx(M.factor - 0.3, "toc", 0.25); fx(M.f14 - 0.3, "ding", 0.3);
sfxReto(fx, RETO.t0);
fx(M.r275 - 0.2, "ding", 0.28); fx(M.r385 - 0.2, "ding-doble", 0.32);
fx(S(11) - 0.3, "whoosh", 0.35); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(regresión|359,6|441,67|5\.116,5|estacional|1,4|385)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG16 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg16-regresion-estaciones.mp3", golpes: GOLPES, reto: RETO });
