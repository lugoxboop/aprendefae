/*
 * Logística · LG-17 «Sin historia: técnicas cualitativas y CPFR» (lg17-cualitativas).
 * Una idea: sin datos de ventas se pronostica con juicio organizado.
 * Jacobs y Chase 2014, cap. 18, «Técnicas cualitativas»: investigación de mercado, consenso de panel, analogía
 * histórica y método Delphi (anónimo, por rondas); CPFR: planeación, pronóstico y resurtido en colaboración.
 * Mismos casos que la actividad de Gen log26-pro-h11-cualitativas.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Pizarron, Lineas, Tarjeta, rampa, pulso, sale, lerp } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  nueva: W(1, "nueva.", 0.1), cero: W(1, "Cero", 0.25), nunca: W(1, "nunca", 0.85),
  datos: W(2, "datos,", 0.3), juicio: W(2, "juicio.", 0.6), org: W(2, "organizado.", 0.95),
  uno: W(3, "Uno:", 0.05), cliente: W(3, "cliente.", 0.3), e500: W(3, "500", 0.55), mercado: W(3, "mercado.", 0.95),
  dos: W(4, "Dos:", 0.05), sentar: W(4, "sentar", 0.15), cifra: W(4, "cifra:", 0.65), panel: W(4, "panel.", 0.95),
  tres: W(5, "Tres:", 0.05), tostadora: W(5, "tostadora:", 0.55), analogia: W(5, "histórica.", 0.95),
  cuatro: W(6, "Cuatro:", 0.05), anonimos: W(6, "anónimos", 0.25), rondas: W(6, "rondas.", 0.5),
  delphi: W(7, "Delphi:", 0.05), acercan: W(7, "acercan.", 0.5), jefe: W(7, "jefe.", 0.95),
  algo: W(8, "algo", 0.05), cadena: W(8, "cadena", 0.2), comparten: W(8, "comparten", 0.45), resurtido: W(8, "resurtido.", 0.95),
  cpfr: W(9, "CPFR:", 0.1), colab: W(9, "colaboración.", 0.95),
  sin: W(10, "Sin", 0.05), adivina: W(10, "adivina:", 0.35), org2: W(10, "organizado.", 0.95),
  ahora: W(11, "Ahora", 0.05), equipo: W(11, "equipo.", 0.95),
};
const RETO = { t0: E(6) + 0.2, a: "Consenso de panel", b: "Delphi", gana: "b", y: 440, pregunta: "Anónimos, por rondas…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.org, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.cpfr, f: 0.6 }];
const im = golpe(GOLPES);

const TEC = [
  { ic: "📋", t: "Investigación de mercado", s: "encuesta a 500 clientes", k: "mercado" },
  { ic: "🤝", t: "Consenso de panel", s: "ventas, finanzas y gerencia", k: "panel" },
  { ic: "🍞", t: "Analogía histórica", s: "como la tostadora", k: "analogia" },
  { ic: "🕶️", t: "Delphi", s: "anónimo, por rondas", k: "delphi" },
];

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "tecnicas", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "cpfr", desde: S(8) - 0.3, entra: "zoom" },
  { tipo: "resumen", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* ═════ 1–2 · Una cafetera sin pasado ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.08, x: 540, y: 760 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.04, x: 700, y: 1000 }]);
  const caja = cierre ? 1 : rampa(t, -0.05, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Tarjeta x={300} y={200} w={380} ic="☕✨" titulo="cafetera nueva" sub="lanzamiento" p={caja} fondo="#FFF1C4" giro={-3} />
      <Pizarron x={760} y={230} w={440} h={340} p={cierre ? 1 : rampa(t, M.cero - 0.3, 0.3)} titulo="ventas pasadas">
        <Lineas w={440} h={340} min={0} max={10} top={100} n={6} etiq={["", "", "", "", "", ""]} series={[{ vals: [0, 0, 0, 0, 0, 0], color: ROJO3, p: cierre ? 1 : rampa(t, M.cero, 0.6), grosor: 8 }]} />
      </Pizarron>
      <Cifra x={760} y={660} txt="0" p={cierre ? 1 : rampa(t, M.cero - 0.2, 0.3)} tam={150} color={ROJO3} />
      <Rotulo x={540} y={830} txt="¿cómo pronosticar lo que nunca se vendió?" p={cierre ? 0 : rampa(t, M.nunca - 0.4, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} tam={40} giro={-2} />
      <Rotulo x={540} y={830} txt="juicio… pero organizado" p={cierre ? 1 : rampa(t, M.org - 0.4, 0.3)} tam={48} fondo={VERDE3} color="#fff" giro={2} />
      <Actor esp="conejo" x={540} t={t} alto={300} cara={cierre ? "guino" : t > M.cero && t < S(2) ? "triste" : "feliz"} cab={10 * pulso(t, M.nunca - 0.2, 1.2)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 3–7 · Cuatro técnicas ═════ */
function Tecnicas({ t }) {
  const g = im(t);
  const foco = [M.uno, M.dos, M.tres, M.cuatro];
  const k = foco.reduce((m, tt, i) => (t > tt - 0.3 ? i : m), 0);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(4), b: E(4), s: 1.03, x: 540, y: 940 }, { a: S(7), b: E(7), s: 1.05, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const nombre = (i) => [M.mercado, M.panel, M.analogia, M.delphi][i];
  /* Delphi: tres cifras que se acercan ronda a ronda */
  const r = sale(rampa(t, M.delphi + 0.3, 1.6));
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      {TEC.map((c, i) => {
        const vis = rampa(t, foco[i] - 0.3, 0.3);
        const nom = i === 3 ? (t > M.delphi - 0.3 ? 1 : 0) : rampa(t, nombre(i) - 0.4, 0.3);
        return (
          <div key={i} style={{ opacity: enReto && i === 3 ? 0 : 1 }}>
            <Tarjeta x={i % 2 ? 790 : 290} y={170 + Math.floor(i / 2) * 400} w={440} ic={c.ic} titulo={nom > 0 ? c.t : "…"} sub={c.s} p={vis} marca={i === k ? MANGO : null} tam={40} fondo={nom > 0 ? "#DDF3E6" : "#FFF6E0"} />
          </div>
        );
      })}
      {t > M.delphi && <div style={{ position: "absolute", left: 0, top: 0 }}>
        {[[3000, 0], [6000, 1], [9000, 2]].map(([v, j]) => {
          const val = Math.round(lerp(v, 5800 + j * 200, r) / 100) * 100;
          return <Rotulo key={j} x={300 + j * 240} y={1000} txt={`🕶️ ${val.toLocaleString("es-CO")}`} p={rampa(t, M.delphi, 0.3)} tam={38} fondo="#EBDDFB" giro={j - 1} />;
        })}
        <Rotulo x={540} y={1100} txt="ronda tras ronda, se acercan" p={rampa(t, M.acercan - 0.3, 0.3)} tam={36} />
      </div>}
      <Actor esp="conejo" x={920} y={1560} t={t} alto={240} cara={t > M.jefe - 0.4 ? "risa" : "feliz"} bd={-40 * pulso(t, nombre(k) - 0.3, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 8–9 · CPFR: tienda y marca planean juntas ═════ */
function Cpfr({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(9), b: E(9), s: 1.05, x: 540, y: 880 }]);
  const pF = rampa(t, M.comparten - 0.3, 0.6);
  const letras = ["C", "P", "F", "R"];
  const pal = ["colaboración", "planeación", "pronóstico", "resurtido"];
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      <Tarjeta x={250} y={220} w={340} ic="🏬" titulo="cadena de tiendas" p={rampa(t, M.cadena - 0.3, 0.3)} tam={38} />
      <Tarjeta x={830} y={220} w={340} ic="☕" titulo="la marca" p={rampa(t, M.cadena, 0.3)} tam={38} fondo="#FFF1C4" />
      <svg width={1080} height={700} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M 430 330 C 520 270 560 270 650 330" fill="none" stroke={AZUL3} strokeWidth={10} pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - sale(pF)} />
        <path d="M 650 400 C 560 460 520 460 430 400" fill="none" stroke={VERDE3} strokeWidth={10} pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - sale(rampa(t, M.comparten, 0.6))} />
      </svg>
      <Rotulo x={540} y={300} txt="📈" p={pF} tam={50} />
      {letras.map((l, i) => {
        const q = rampa(t, M.cpfr + 0.1 + i * 0.35, 0.3);
        return (
          <div key={l}>
            <Cifra x={200 + i * 230} y={680} txt={l} p={rampa(t, M.cpfr - 0.3 + i * 0.08, 0.3)} tam={150} color={[MANGO, AZUL3, VERDE3, TEJA][i]} />
            <Rotulo x={200 + i * 230} y={800} txt={pal[i]} p={q} tam={28} />
          </div>
        );
      })}
      <Actor esp="conejo" x={540} t={t} alto={300} cara="feliz" bi={-40 * pulso(t, M.resurtido - 0.3, 1)} semilla={4} />
    </EscenaV3>
  );
}

/* ═════ 10–11 · Juicio organizado ═════ */
function Resumen({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 920 }]);
  const todos = [...TEC, { ic: "🤝📈", t: "CPFR", s: "tienda y marca juntas" }];
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy}>
      {todos.map((c, i) => <Tarjeta key={i} x={i % 2 ? 790 : 290} y={140 + Math.floor(i / 2) * 290} w={420} ic={c.ic} titulo={c.t} p={rampa(t, S(10) - 0.2 + i * 0.12, 0.3)} tam={34} fondo="#DDF3E6" />)}
      <Rotulo x={540} y={1010} txt="no se adivina" p={rampa(t, M.adivina - 0.3, 0.3)} tam={48} fondo={ROJO3} color="#fff" giro={-3} />
      <Actor esp="conejo" x={860} t={t} alto={280} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={4} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "tecnicas") return <Tecnicas t={t} />;
  if (p.tipo === "cpfr") return <Cpfr t={t} />;
  if (p.tipo === "resumen") return <Resumen t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(0.1, "caja", 0.3); fx(M.cero - 0.2, "toc-grave", 0.32); fx(M.nunca - 0.4, "pop", 0.25); fx(M.org - 0.4, "ding", 0.3);
fx(S(3) - 0.3, "whoosh", 0.35);
[M.uno, M.dos, M.tres, M.cuatro].forEach((tt) => fx(tt - 0.3, "papel", 0.3));
[M.mercado, M.panel, M.analogia].forEach((tt) => fx(tt - 0.4, "sello", 0.3));
sfxReto(fx, RETO.t0);
fx(M.delphi - 0.3, "sello", 0.3); fx(M.delphi + 0.3, "rebobina", 0.25); fx(M.acercan - 0.3, "ding", 0.28);
fx(S(8) - 0.3, "whoosh", 0.35); fx(M.cadena - 0.3, "pop", 0.28); fx(M.comparten - 0.3, "desliza", 0.3);
for (let i = 0; i < 4; i++) fx(M.cpfr - 0.3 + i * 0.08, "pop", 0.22); fx(M.colab - 0.3, "ding-doble", 0.3);
fx(S(10) - 0.3, "whoosh", 0.35); fx(M.adivina - 0.3, "golpe", 0.3); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(organizado|mercado|panel|histórica|Delphi:?|CPFR:?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG17 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg17-cualitativas.mp3", golpes: GOLPES, reto: RETO });
