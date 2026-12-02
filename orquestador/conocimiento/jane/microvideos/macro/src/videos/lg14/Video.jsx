/*
 * Logística · LG-14 «Táctico o estratégico, y las seis caras de la demanda» (lg14-tipos-componentes).
 * Dos ideas cortas que van juntas en la actividad: el horizonte del pronóstico y los componentes de la demanda.
 * Jacobs y Chase 2014, cap. 18: pronósticos estratégicos (mediano y largo plazo, demanda agregada) y tácticos
 * (corto plazo, un artículo); componentes: promedio, tendencia, estacional, cíclico, aleatorio y autocorrelación.
 * La gráfica de ventas es ilustrativa (no son datos del libro). Actividades de Gen log26-pro-h01 y h02.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Pizarron, Lineas, Tarjeta, rampa, pulso, sale, lerp } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  semana: W(1, "semana.", 0.3), planta: W(1, "planta", 0.6), mismo: W(1, "mismo", 0.9),
  lia: W(2, "Lía", 0.05), areas: W(2, "áreas.", 0.95),
  corto: W(3, "Corto", 0.05), articulo: W(3, "artículo,", 0.3), tactico: W(3, "táctico.", 0.95),
  mediano: W(4, "Mediano", 0.05), sumada: W(4, "sumada,", 0.35), estrategico: W(4, "estratégico.", 0.95),
  anos: W(5, "años", 0.4), caras: W(5, "caras.", 0.95),
  promedio: W(6, "promedio.", 0.4), tendencia: W(6, "tendencia.", 0.95),
  estacional: W(7, "estacional.", 0.4), caida: W(7, "caída", 0.55), ciclico: W(7, "cíclico.", 0.95),
  s30: W(8, "30", 0.2), s55: W(8, "55,", 0.45), causa: W(8, "causa.", 0.6),
  aleatorio: W(9, "Aleatorio:", 0.1), nadie: W(9, "nadie", 0.7),
  sexta: W(10, "sexta", 0.1), alto1: W(10, "alto,", 0.35), alto2: W(10, "alto", 0.65, 1), auto: W(10, "autocorrelación.", 0.95),
  ahora: W(11, "Ahora", 0.05), pedido: W(11, "pedido,", 0.5), nota: W(11, "nota", 0.8),
};
const RETO = { t0: E(8) + 0.2, a: "Estacional", b: "Aleatorio", gana: "b", y: 440, pregunta: "30 una semana, 55 la otra, sin causa…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.tactico, f: 0.5 }, { t: M.estrategico, f: 0.5 }, { t: M.caras, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.auto, f: 0.6 }];
const im = golpe(GOLPES);

/* cuatro años de ventas ilustrativas (como la ilustración 18.1 de Jacobs): tendencia, diciembre alto, una recesión en el año 3 y ruido */
const EST = [0, -2, -1, 0, 1, 2, 1, 0, 1, 3, 6, 14];
const RUIDO = [2, -3, 4, -1, -4, 3, 0, 5, -2, -3, 1, 0, -1, 4, -3, 2, 1, -4, 3, -2, 0, 2, -1, 1, 3, -2, 1, -3, 2, 0, -4, 3, 1, -1, 2, -2, 0, 3, -3, 1, 4, 3, -2, 0, 2, -3, 1, 0];
const N = 48;
const VENTAS = Array.from({ length: N }, (_, i) => 34 + 0.4 * i + EST[i % 12] + (i >= 25 && i <= 33 ? -8 * Math.sin(((i - 24) / 10) * Math.PI) : 0) + RUIDO[i]);
const GW = 1000, GH = 640, GTOP = 140, GMIN = 18, GMAX = 76;
const gx = (i) => 70 + (i * (GW - 140)) / (N - 1);
const gy = (v) => GH - 70 - ((GH - 70 - GTOP) * (v - GMIN)) / (GMAX - GMIN);

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "horizonte", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "caras", desde: S(5) - 0.3, entra: "zoom" },
  { tipo: "clasifica", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* ═════ 1–2 · Dos preguntas que no son la misma ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.07, x: 540, y: 900 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.03, x: 540, y: 1000 }]);
  const llegan = (k) => cierre ? 0 : rampa(t, M.lia + 0.3 + k * 0.35, 0.3) * (1 - rampa(t, S(3) - 0.4, 0.2));
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Tarjeta x={285} y={330} w={470} ic="📅" titulo="la próxima semana" sub="¿cuántas cafeteras pedir?" tam={50} p={cierre ? 1 : rampa(t, -0.05, 0.3)} giro={-3} />
      <Tarjeta x={795} y={330} w={470} ic="🏭" titulo="en 3 años" sub="¿hace falta otra planta?" tam={50} p={cierre ? 1 : rampa(t, M.planta - 0.5, 0.3)} giro={3} />
      <Cifra x={540} y={780} txt="≠ ?" p={cierre ? 0 : rampa(t, M.mismo - 0.3, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} tam={120} color={ROJO3} />
      {["Ventas", "Compras", "Finanzas", "Gerencia"].map((a, k) => (
        <Rotulo key={a} x={200 + (k % 2) * 300} y={900 + Math.floor(k / 2) * 110} txt={`✉ ${a}`} p={llegan(k)} tam={40} giro={k % 2 ? 3 : -3} />
      ))}
      <Actor esp="conejo" x={cierre ? 860 : lerp(1250, 860, sale(rampa(t, M.lia - 0.6, 0.8)))} t={t} alto={300} cara={cierre ? "guino" : t > M.mismo - 0.3 && t < S(2) ? "triste" : "feliz"} cab={10 * pulso(t, M.mismo - 0.2, 1.2)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 3–4 · Táctico y estratégico ═════ */
function Horizonte({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.04, x: 470, y: 920 }, { a: S(4), b: E(4), s: 1.04, x: 610, y: 920 }]);
  const pT = rampa(t, M.tactico - 0.3, 0.3), pE = rampa(t, M.estrategico - 0.3, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      {/* línea del tiempo: semanas → años */}
      <div style={{ position: "absolute", left: 90, top: 900, width: 900 * sale(rampa(t, S(3) - 0.3, 0.6)), height: 14, background: TINTA, borderRadius: 7 }} />
      <Rotulo x={170} y={970} txt="semanas" p={rampa(t, S(3) - 0.1, 0.3)} tam={34} />
      <Rotulo x={540} y={970} txt="meses" p={rampa(t, S(4) - 0.4, 0.3)} tam={34} />
      <Rotulo x={900} y={970} txt="años" p={rampa(t, S(4) - 0.2, 0.3)} tam={34} />
      <Tarjeta x={280} y={260} w={460} ic="☕" titulo="1 artículo" tam={50} sub="corto plazo · Atlanta, próxima semana" p={rampa(t, M.corto - 0.2, 0.3)} marca={pT > 0 ? AZUL3 : null} />
      <Rotulo x={280} y={720} txt="TÁCTICO" p={pT} tam={60} fondo={AZUL3} color="#fff" giro={-3} />
      <Tarjeta x={800} y={260} w={460} ic="☕☕☕" titulo="toda la demanda" tam={50} sub="mediano y largo plazo · el próximo año, otra planta" p={rampa(t, M.mediano - 0.2, 0.3)} marca={pE > 0 ? MANGO : null} />
      <Rotulo x={800} y={720} txt="ESTRATÉGICO" p={pE} tam={60} fondo={MANGO} giro={3} />
      <Actor esp="conejo" x={540} t={t} alto={270} cara={t > M.estrategico ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.tactico - 0.2, 1)} bd={-40 * pulso(t, M.estrategico - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 5–10 · Las seis caras en la gráfica ═════ */
function Caras({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(6), b: E(7), s: 1.03, x: 540, y: 900 }, { a: S(8), b: E(8), s: 1.06, x: 540, y: 820 }, { a: S(10), b: E(10), s: 1.04, x: 600, y: 860 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const pG = rampa(t, M.anos - 0.4, 1.2);
  const cara = (k) => [M.promedio, M.tendencia, M.estacional, M.ciclico, M.aleatorio, M.auto][k];
  const NOM = ["promedio", "tendencia", "estacional", "cíclico", "aleatorio", "autocorrelación"];
  const COL = [AZUL3, VERDE3, MANGO, TEJA, ROJO3, "#8E5CD9"];
  const pc = (k) => rampa(t, cara(k) - 0.4, 0.3);
  const ox = 40, oy = 170;
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={oy} w={GW} h={GH} p={rampa(t, S(5) - 0.3, 0.35)} titulo="4 años de ventas">
        <Lineas w={GW} h={GH} min={GMIN} max={GMAX} top={GTOP} series={[{ vals: VENTAS, color: TINTA, p: pG, grosor: 6, puntos: 6 }]} etiq={VENTAS.map((_, i) => (i % 12 === 0 ? `año ${i / 12 + 1}` : null))} />
        <svg width={GW} height={GH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {/* promedio */}
          {pc(0) > 0 && <line x1={70} x2={70 + (GW - 140) * sale(pc(0))} y1={gy(44)} y2={gy(44)} stroke={AZUL3} strokeWidth={8} strokeDasharray="22 14" />}
          {/* tendencia */}
          {pc(1) > 0 && <line x1={gx(0)} y1={gy(36)} x2={lerp(gx(0), gx(N - 1), sale(pc(1)))} y2={lerp(gy(36), gy(36 + 0.4 * (N - 1)), sale(pc(1)))} stroke={VERDE3} strokeWidth={10} strokeLinecap="round" />}
          {/* estacional: diciembres */}
          {[11, 23, 35, 47].map((i) => pc(2) > 0 && <circle key={i} cx={gx(i)} cy={gy(VENTAS[i])} r={26 + 6 * pulso(t, M.estacional - 0.2, 0.8)} fill="none" stroke={MANGO} strokeWidth={9} opacity={sale(pc(2))} />)}
          {/* cíclico: la recesión */}
          {pc(3) > 0 && <path d={`M${gx(24)},${gy(38)} Q${gx(29)},${gy(16)} ${gx(34)},${gy(38)}`} fill="none" stroke={TEJA} strokeWidth={9} strokeDasharray="1 1" pathLength="1" strokeDashoffset={1 - sale(pc(3))} />}
          {/* aleatorio: dos saltos sin causa */}
          {(t > S(8) - 0.2) && [[3, 4]].map(([a, b]) => <g key={a} opacity={sale(rampa(t, S(8) - 0.2, 0.3))}><circle cx={gx(a)} cy={gy(VENTAS[a])} r={20} fill="none" stroke={ROJO3} strokeWidth={8} /><circle cx={gx(b)} cy={gy(VENTAS[b])} r={20} fill="none" stroke={ROJO3} strokeWidth={8} /></g>)}
          {/* autocorrelación: alto, y luego alto */}
          {pc(5) > 0 && <path d={`M${gx(40)},${gy(VENTAS[40]) - 30} Q${gx(40.5)},${gy(VENTAS[40]) - 90} ${gx(41)},${gy(VENTAS[41]) - 30}`} fill="none" stroke="#8E5CD9" strokeWidth={8} pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - sale(pc(5))} />}
        </svg>
      </Pizarron>
      <Cifra x={540} y={140} txt="6 caras" p={rampa(t, M.caras - 0.3, 0.3) * (1 - rampa(t, S(6) + 0.3, 0.3))} tam={90} color={MANGO} />
      <div style={{ opacity: enReto ? 0 : 1 }}>
        {NOM.map((n, k) => (
          <Rotulo key={n} x={200 + (k % 3) * 340} y={900 + Math.floor(k / 3) * 100} txt={`${k + 1}. ${n}`} p={pc(k)} tam={36} fondo={COL[k]} color={k === 2 ? TINTA : "#fff"} giro={k % 2 ? 2 : -2} />
        ))}
        <Rotulo x={540} y={1110} txt="30 → 55, sin causa" p={rampa(t, M.s55 - 0.2, 0.3) * (1 - rampa(t, S(10) - 0.3, 0.3))} tam={40} fondo="#FFE1D8" />
        <Rotulo x={540} y={1110} txt="alto → y luego alto" p={rampa(t, M.alto2 - 0.2, 0.3)} tam={40} fondo="#EBDDFB" />
      </div>
      <Actor esp="conejo" x={900} t={t} alto={250} cara={t > M.aleatorio ? "risa" : "tranquila"} cab={8 * pulso(t, M.causa, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 11 · Ahora tú: clasifica ═════ */
function Clasifica({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 920 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Tarjeta x={285} y={300} w={460} titulo="TÁCTICO" sub="semanas · un artículo" p={rampa(t, S(11) - 0.2, 0.3)} fondo="#DDE3FF" tam={56} />
      <Tarjeta x={795} y={300} w={460} titulo="ESTRATÉGICO" sub="meses o años · agregado" p={rampa(t, S(11), 0.3)} fondo="#FFF1C4" tam={50} />
      <Tarjeta x={540} y={620} w={920} titulo="promedio · tendencia · estacional" sub="cíclico · aleatorio · autocorrelación" p={rampa(t, M.nota - 0.4, 0.3)} tam={50} />
      <Actor esp="conejo" x={860} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "horizonte") return <Horizonte t={t} />;
  if (p.tipo === "caras") return <Caras t={t} />;
  if (p.tipo === "clasifica") return <Clasifica t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.1, "papel", 0.3); fx(M.planta - 0.5, "papel", 0.3); fx(M.mismo - 0.3, "toc-grave", 0.3);
fx(M.lia - 0.6, "pasos", 0.3); for (let k = 0; k < 4; k++) fx(M.lia + 0.3 + k * 0.35, "pop-suave", 0.3);
fx(S(3) - 0.3, "whoosh", 0.35); fx(M.corto - 0.2, "pop", 0.28); fx(M.tactico - 0.3, "sello", 0.32); fx(M.mediano - 0.2, "pop", 0.28); fx(M.estrategico - 0.3, "sello", 0.32);
fx(S(5) - 0.3, "whoosh", 0.35); fx(M.anos - 0.4, "tiza-larga", 0.3); fx(M.caras - 0.3, "ding", 0.3);
[M.promedio, M.tendencia, M.estacional, M.ciclico].forEach((tt) => fx(tt - 0.4, "tiza", 0.3));
fx(M.s30 - 0.1, "toc", 0.25); fx(M.s55 - 0.2, "toc", 0.25);
sfxReto(fx, RETO.t0);
fx(M.aleatorio - 0.4, "tiza", 0.3); fx(M.alto1 - 0.1, "pop", 0.25); fx(M.alto2 - 0.2, "pop", 0.25); fx(M.auto - 0.4, "ding-doble", 0.3);
fx(S(11) - 0.3, "whoosh", 0.35); fx(M.nota - 0.4, "papel", 0.3); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(táctico|estratégico|promedio|tendencia|estacional|cíclico|aleatorio|autocorrelación)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG14 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg14-tipos-componentes.mp3", golpes: GOLPES, reto: RETO });
