/*
 * Logística · LG-15 «Suavización con tendencia» (lg15-tendencia).
 * Una idea: si la demanda sube, al suavizamiento hay que sumarle la tendencia (α para el nivel, δ para la subida).
 * Jacobs y Chase 2014, cap. 18, ejemplo 18.1: PIT anterior 110, T anterior 10, real 115, α 0,2, δ 0,3 →
 * F = 110 + 0,2(115 − 110) = 111; T = 10 + 0,3(111 − 110) = 10,3; PIT = 121,3. Mes siguiente con real 120:
 * F 121,04, T 10,22, PIT 131,26. Las gráficas de las escenas 1 y 10 son ilustrativas.
 * Mismos datos que la actividad de Gen log26-pro-h07-tendencia.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Lineas, Calculo, Hoja, Tarjeta, rampa, pulso, sale } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  suben: W(1, "suben", 0.1), tarde: W(1, "tarde.", 0.6), falta: W(1, "falta?", 0.95),
  suav: W(2, "suavización", 0.2), mas: W(2, "más.", 0.5), atras: W(2, "atrás.", 0.95),
  tend: W(3, "tendencia:", 0.3), sube: W(3, "sube", 0.7),
  p110: W(4, "110,", 0.25), t10: W(4, "10.", 0.55), r115: W(4, "115.", 0.95),
  alfa: W(5, "alfa", 0.35), a02: W(5, "0,2:", 0.45), x5: W(5, "5.", 0.8), f111: W(5, "111.", 0.95),
  delta: W(6, "delta,", 0.2), d03: W(6, "0,3:", 0.3), subio: W(6, "subió,", 0.65), t103: W(6, "10,3.", 0.95),
  q111: W(7, "111,", 0.6), q121: W(7, "121,3?", 0.9),
  r121: W(8, "121,3:", 0.1), mt: W(8, "tendencia,", 0.6), r103: W(8, "10,3.", 0.9),
  nombre: W(9, "tendencia:", 0.4), nivel: W(9, "nivel,", 0.7), subida: W(9, "subida.", 0.95),
  persigue: W(10, "persigue", 0.35), atras2: W(10, "atrás.", 0.95),
  ahora: W(11, "Ahora", 0.05), r120: W(11, "120.", 0.5), pasos: W(11, "pasos.", 0.95),
};
const RETO = { t0: E(7) + 0.2, a: "111", b: "121,3", gana: "b", y: 440, pregunta: "Pronóstico del próximo mes…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.atras, f: 0.5 }, { t: M.f111, f: 0.6 }, { t: M.t103, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.r121, f: 0.7 }];
const im = golpe(GOLPES);

/* ilustrativo: ventas que suben, suavización simple (α 0,2) y con tendencia (α 0,2, δ 0,3) */
const REAL = [100, 108, 113, 122, 128, 137, 143, 152, 158, 167];
const SIMPLE = [100]; for (let i = 1; i < REAL.length; i++) SIMPLE.push(SIMPLE[i - 1] + 0.2 * (REAL[i - 1] - SIMPLE[i - 1]));
const PIT = [100]; let Tn = 8;
for (let i = 1; i < REAL.length; i++) { const F = PIT[i - 1] + 0.2 * (REAL[i - 1] - PIT[i - 1]); Tn = Tn + 0.3 * (F - PIT[i - 1]); PIT.push(F + Tn); }
const GW = 1000, GH = 600;

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "calculo", desde: S(4) - 0.3, entra: "barrido" },
  { tipo: "grafica", desde: S(10) - 0.3, entra: "zoom" },
  { tipo: "excel", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

function Grafica({ t, pR, pS, pP, titulo }) {
  return (
    <Lineas w={GW} h={GH} min={90} max={175} top={110} n={REAL.length} etiq={REAL.map((_, i) => `m${i + 1}`)}
      series={[{ vals: REAL, color: TINTA, p: pR, grosor: 7, puntos: 10 }, { vals: SIMPLE, color: ROJO3, p: pS, grosor: 9, guion: true }, { vals: PIT, color: VERDE3, p: pP, grosor: 10 }]} />
  );
}

/* ═════ 1–3 · El pronóstico que siempre llega tarde ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(3), b: E(3), s: 1.04, x: 600, y: 860 }]);
  const pFl = cierre ? 0 : rampa(t, M.tend - 0.3, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={180} w={GW} h={GH} p={1} titulo="ventas de cafeteras">
        <Grafica t={t} pR={cierre ? 1 : rampa(t, -0.1, 1.4)} pS={cierre ? 1 : rampa(t, M.tarde - 0.6, 1.0)} pP={cierre ? 1 : 0} />
        {pFl > 0 && <svg width={GW} height={GH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d="M 700 330 L 880 180" stroke={VERDE3} strokeWidth={14} strokeLinecap="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - sale(pFl)} />
          <path d="M 845 180 L 885 176 L 875 216" fill="none" stroke={VERDE3} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" opacity={pFl > 0.9 ? 1 : 0} />
        </svg>}
      </Pizarron>
      <Rotulo x={760} y={860} txt="siempre llega tarde" p={cierre ? 0 : rampa(t, M.tarde - 0.3, 0.3) * (1 - rampa(t, S(3) - 0.4, 0.3))} tam={44} fondo={ROJO3} color="#fff" giro={-3} />
      <Rotulo x={760} y={860} txt="+ tendencia: cuánto sube" p={cierre ? 1 : rampa(t, M.sube - 0.3, 0.3)} tam={44} fondo={VERDE3} color="#fff" giro={2} />
      <Rotulo x={300} y={980} txt="— — suavización simple" p={cierre ? 0 : rampa(t, M.suav - 0.2, 0.3)} tam={34} fondo="#FFE1D8" />
      <Actor esp="conejo" x={900} t={t} alto={280} cara={cierre ? "guino" : t > M.tarde - 0.3 && t < S(3) ? "triste" : "feliz"} cab={10 * pulso(t, M.falta - 0.3, 1.2)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 4–9 · Tres pasos: F, T y PIT ═════ */
function CalculoEsc({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(5), b: E(5), s: 1.04, x: 540, y: 900 }, { a: S(6), b: E(6), s: 1.04, x: 540, y: 960 }, { a: S(8), b: E(8), s: 1.06, x: 540, y: 900 }, { a: S(9), b: E(9), s: 1.0, x: 540, y: 968 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Tarjeta x={190} y={200} w={330} titulo="PIT 110" sub="pronóstico anterior" p={rampa(t, M.p110 - 0.3, 0.3)} tam={50} />
      <Tarjeta x={540} y={200} w={330} titulo="T 10" sub="tendencia anterior" p={rampa(t, M.t10 - 0.3, 0.3)} tam={50} fondo="#DDF3E6" />
      <Tarjeta x={890} y={200} w={330} titulo="real 115" sub="lo que se vendió" p={rampa(t, M.r115 - 0.3, 0.3)} tam={50} fondo="#FFF1C4" />
      <div style={{ opacity: enReto ? 0 : 1 }}>
        <Rotulo x={70} y={520} txt="1" p={rampa(t, M.alfa - 0.4, 0.3)} tam={56} fondo={TINTA} color="#fff" />
        <Calculo x={570} y={520} partes={`F = 110 + 0,2 × ${t > M.x5 - 0.3 ? "5" : "(115 − 110)"} =`} res="111" p={rampa(t, M.alfa - 0.3, 0.3)} pr={rampa(t, M.f111 - 0.2, 0.3)} tam={52} />
        <Rotulo x={70} y={700} txt="2" p={rampa(t, M.delta - 0.4, 0.3)} tam={56} fondo={TINTA} color="#fff" />
        <Calculo x={570} y={700} partes="T = 10 + 0,3 × (111 − 110) =" res="10,3" p={rampa(t, M.delta - 0.3, 0.3)} pr={rampa(t, M.t103 - 0.2, 0.3)} tam={46} fondo="#DDF3E6" />
      </div>
      <Rotulo x={70} y={880} txt="3" p={rampa(t, M.r121 - 0.4, 0.3)} tam={56} fondo={TINTA} color="#fff" />
      <Calculo x={570} y={880} partes="PIT = 111 + 10,3 =" res="121,3" p={rampa(t, M.r121 - 0.3, 0.3)} pr={rampa(t, M.r103 - 0.2, 0.3)} tam={60} />
      <Rotulo x={330} y={1050} txt="α → el nivel" p={rampa(t, M.nivel - 0.4, 0.3)} tam={46} fondo="#FFF1C4" giro={-2} />
      <Rotulo x={740} y={1050} txt="δ → la subida" p={rampa(t, M.subida - 0.4, 0.3)} tam={46} fondo="#DDF3E6" giro={2} />
      <Actor esp="conejo" x={900} t={t} alto={260} cara={t > M.r103 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.f111 - 0.2, 1)} bd={-40 * pulso(t, M.t103 - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 10 · Ahora sí persigue la subida ═════ */
function GraficaEsc({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 900 }, [{ a: S(10), b: E(10), s: 1.0, x: 540, y: 968 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={180} w={GW} h={GH} p={1} titulo="con tendencia">
        <Grafica t={t} pR={1} pS={0.35} pP={rampa(t, M.persigue - 0.5, 1.2)} />
      </Pizarron>
      <Rotulo x={700} y={880} txt="— con tendencia" p={rampa(t, M.persigue - 0.2, 0.3)} tam={40} fondo={VERDE3} color="#fff" giro={-2} />
      <Actor esp="conejo" x={260} t={t} alto={280} cara="feliz" salto={30 * pulso(t, M.atras2 - 0.3, 0.6)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 11 · Ahora tú ═════ */
function Excel({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={260} titulo="Excel · ejemplo 18.1" cols={["Paso", "Mes 1", "Mes 2"]} anchos={[180, 340, 340]}
        filas={[["real", "115", "120"], ["F", "111", "?"], ["T", "10,3", "?"], ["PIT", "121,3", "?"]]} p={rampa(t, S(11) - 0.3, 0.35)} pf={(i) => rampa(t, S(11) + i * 0.25, 0.3)} resalta={rampa(t, M.r120 - 0.3, 0.2) > 0 ? 0 : -1} tam={56} />
      <Rotulo x={540} y={820} txt="repite los 3 pasos" p={rampa(t, M.pasos - 0.4, 0.3)} tam={46} fondo="#FFF1C4" giro={-2} />
      <Actor esp="conejo" x={860} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "calculo") return <CalculoEsc t={t} />;
  if (p.tipo === "grafica") return <GraficaEsc t={t} />;
  if (p.tipo === "excel") return <Excel t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.1, "tiza-larga", 0.3); fx(M.tarde - 0.6, "tiza-larga", 0.25); fx(M.tarde - 0.3, "toc-grave", 0.3);
fx(M.tend - 0.3, "sube", 0.32); fx(M.sube - 0.3, "pop", 0.28);
fx(S(4) - 0.3, "whoosh", 0.35); fx(M.p110 - 0.3, "pop", 0.25); fx(M.t10 - 0.3, "pop", 0.25); fx(M.r115 - 0.3, "pop", 0.25);
fx(M.alfa - 0.3, "toc", 0.25); fx(M.f111 - 0.2, "ding", 0.3); fx(M.delta - 0.3, "toc", 0.25); fx(M.t103 - 0.2, "ding", 0.3);
sfxReto(fx, RETO.t0);
fx(M.r121 - 0.3, "toc", 0.25); fx(M.r103 - 0.2, "ding-doble", 0.32); fx(M.nivel - 0.4, "pop", 0.25); fx(M.subida - 0.4, "pop", 0.25);
fx(S(10) - 0.3, "whoosh", 0.35); fx(M.persigue - 0.5, "tiza-larga", 0.3);
fx(S(11) - 0.3, "whoosh", 0.35); fx(M.r120 - 0.3, "pop", 0.25); fx(M.pasos - 0.4, "pop", 0.28); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(tendencia:?|111|10,3|121,3|alfa|delta)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG15 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg15-tendencia.mp3", golpes: GOLPES, reto: RETO });
