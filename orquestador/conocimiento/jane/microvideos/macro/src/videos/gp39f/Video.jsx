/*
 * Gestión de Proyectos · GP-39 «Planificar la gestión de los riesgos», formato «Felicidades» (gp39f).
 * Una idea: antes de buscar riesgos se decide CÓMO se gestionarán: roles, financiamiento, calendario, categorías,
 *   definiciones de probabilidad e impacto y la matriz de probabilidad e impacto. Encontrarlos es otro proceso.
 * Fuente: PMBOK 6.ª ed., Parte 1, 11.1 Planificar la Gestión de los Riesgos (pp. 401-408): «definir cómo realizar
 *   las actividades de gestión de riesgos»; 11.1.3.1 plan de gestión de los riesgos: estrategia, metodología, roles y
 *   responsabilidades, financiamiento, calendario, categorías de riesgo (EDR), apetito al riesgo, definiciones de la
 *   probabilidad e impactos, matriz de probabilidad e impacto. 11.2 Identificar los Riesgos es el proceso siguiente.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, Hoja, Globo, Cuadricula, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  feria: W(1, "feria", 0.2), llueve: W(1, "llueve", 0.45), pedido: W(1, "pedido", 0.8),
  manera: W(2, "manera", 0.45), acuerdo: W(2, "acuerdo", 0.95),
  decide: W(3, "decide", 0.15), quien3: W(3, "quién", 0.55), dinero3: W(3, "dinero", 0.75), cuanto3: W(3, "cuánto", 0.95),
  categorias: W(4, "categorías", 0.2), tecnicos: W(4, "técnicos", 0.4), clima: W(4, "clima", 0.55), dinero4: W(4, "dinero", 0.72), personas: W(4, "personas", 0.92),
  alta: W(5, "alta", 0.25), mitad: W(5, "mitad", 0.6), baja: W(5, "Baja", 0.85),
  impacto6: W(6, "impacto", 0.2), atraso: W(6, "atraso", 0.5), pesos: W(6, "pesos", 0.95),
  matriz: W(7, "matriz", 0.4),
  trampa: W(8, "trampa", 0.2), riesgos8: W(8, "riesgos", 0.7),
  no: W(9, "No", 0.03), gestionar: W(9, "gestionar", 0.35), encontrarlos: W(9, "Encontrarlos", 0.55),
  feli: W(10, "Felicidades", 0.05),
  sirve: W(11, "sirve", 0.1), regla: W(11, "regla", 0.9),
  ahora: W(12, "Ahora", 0.05), impacto12: W(12, "impacto", 0.35), categorias12: W(12, "categorías", 0.85),
};
const RETO = { t0: E(8) + 0.2, a: "Sí, ya los dice", b: "No, solo el cómo", gana: "b", y: 1000, pregunta: "¿Este plan ya dice qué riesgos hay?" };
const GOLPES = [{ t: M.acuerdo, f: 0.45 }, { t: M.decide, f: 0.4 }, { t: M.categorias, f: 0.4 }, { t: M.matriz, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "plan", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 950 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 900 }]);
  const gota = (k) => (t * 1.4 + k * 0.37) % 1;
  const lluvia = rampa(t, M.llueve - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={260} txt="🎪 feria del domingo" p={rampa(t, M.feria - 0.4, 0.35)} tam={56} fondo="#FFF0C8" giro={-2} />
      {lluvia > 0 && <div style={{ position: "absolute", left: 120, top: 400, width: 360, height: 400, transform: `scale(${rebote(lluvia)})` }}>
        <div style={{ fontSize: 200, textAlign: "center" }}>🌧️</div>
        {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 60 + k * 60, top: 200 + 150 * gota(k), width: 10, height: 34, borderRadius: 5, background: AZUL3, opacity: 1 - gota(k) }} />)}
      </div>}
      {rampa(t, M.pedido - 0.4, 0.4) > 0 && <div style={{ position: "absolute", left: 600, top: 440, width: 380, textAlign: "center", transform: `scale(${rebote(rampa(t, M.pedido - 0.4, 0.4))})` }}>
        <div style={{ fontSize: 180 }}>📦</div>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 60, color: TINTA }}>× 300 panes</div>
      </div>}
      <Globo x={300} y={900} w={400} txt="«¡muy probable!»" p={rampa(t, M.manera - 0.6, 0.3)} cx={220} tam={42} />
      <Globo x={780} y={980} w={400} txt="«¡casi nunca!»" p={rampa(t, M.manera - 0.2, 0.3)} cx={860} tam={42} />
      <Actor esp={RAMON.esp} x={190} y={1590} t={t} alto={420} semilla={RAMON.semilla} cara={t > M.acuerdo - 0.4 ? "triste" : "tranquila"} bd={-90 * pulso(t, M.manera - 0.6, 1)} />
      <Actor esp={CARMEN.esp} x={880} y={1590} t={t} alto={400} semilla={CARMEN.semilla} cara={t > M.acuerdo - 0.4 ? "triste" : "tranquila"} bi={-90 * pulso(t, M.manera - 0.2, 1)} />
    </EscenaV3>
  );
}

const CATS = [{ ic: "⚙️", txt: "técnicos", m: () => M.tecnicos }, { ic: "🌧️", txt: "clima", m: () => M.clima }, { ic: "💰", txt: "dinero", m: () => M.dinero4 }, { ic: "👥", txt: "personas", m: () => M.personas }];
const MX = 330, MY = 620, MW = 600, MH = 420;
const colorPI = (f, c) => { const v = (2 - f) + c; return v >= 3 ? "#F7B3A6" : v >= 2 ? "#FFE08A" : "#BFE8C9"; };
function PlanPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(7) - 0.2, b: S(7) + 0.6, s: 1.04, x: 560, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9) + 0.2;
  const filas = [
    { ic: "🙋", txt: "quién · 💰 con qué · 🗓️ cada cuánto", t0: M.quien3 - 0.3, y: 140, tam: 46 },
    { ic: "🗂️", txt: "categorías de riesgo", t0: M.categorias - 0.2, y: 220, tam: 46 },
    { ic: "🎲", txt: "probabilidad: alta / media / baja", t0: M.alta - 0.4, y: 300, tam: 46 },
    { ic: "💥", txt: "impacto: alto / medio / bajo", t0: M.impacto6 - 0.3, y: 380, tam: 46 },
  ];
  const fuera6 = 1 - rampa(t, M.matriz - 0.6, 0.3);
  const fueraCat = 1 - rampa(t, M.mitad - 0.8, 0.3);
  const pM = rampa(t, M.matriz - 0.4, 0.8);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={100} w={920} h={480} titulo="📘 plan de gestión de los riesgos" filas={filas} t={t} p={rampa(t, S(3) - 0.35, 0.5)} giro={-0.5} />
      {CATS.map((c, k) => <Chip key={k} x={[300, 780, 300, 780][k]} y={[700, 700, 830, 830][k]} ic={c.ic} txt={c.txt} p={rampa(t, c.m() - 0.3, 0.3) * fueraCat} tam={52} fondo="#FFFDF6" giro={[-3, 2, 2, -2][k]} />)}
      <Chip x={320} y={700} ic="🎲" txt="alta: > 50 %" p={rampa(t, M.mitad - 0.4, 0.3) * fuera6} tam={50} fondo="#FFE1D8" marca={ROJO3} giro={-2} />
      <Chip x={760} y={700} ic="🎲" txt="baja: < 10 %" p={rampa(t, M.baja - 0.3, 0.3) * fuera6} tam={46} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      <Chip x={540} y={850} ic="💥" txt="alto: > 1 día de atraso" p={rampa(t, M.atraso - 0.4, 0.3) * fuera6} tam={50} fondo="#FFE1D8" marca={ROJO3} giro={-1} />
      <Chip x={540} y={970} ic="💥" txt="o > $ 500 mil" p={rampa(t, M.pesos - 0.4, 0.3) * fuera6} tam={50} fondo="#FFE1D8" marca={ROJO3} giro={1} />
      <Cuadricula x={MX} y={MY} w={MW} h={MH} filas={3} cols={3} p={pM} t={t} color={colorPI} ejeX="impacto" ejeY="probabilidad" />
      <Chip x={MX + MW / 2} y={MY + MH / 2} ic="❔" txt="aún sin riesgos" p={rampa(t, M.gestionar - 0.3, 0.35)} tam={46} fondo="#FFFDF6" giro={-3} />
      <Chip x={540} y={1210} ic="🔎" txt="encontrarlos: Identificar los Riesgos" p={rampa(t, M.encontrarlos - 0.3, 0.35)} tam={40} fondo="#DDE3FF" marca={AZUL3} giro={1} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 140} y={1620} t={t} alto={350} semilla={RAMON.semilla} cara="feliz" op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 940} y={1620} t={t} alto={380} semilla={PIA.semilla} cara={t > M.no && t < E(9) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.decide - 0.2, 1) - 80 * pulso(t, M.matriz - 0.3, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Cuadricula x={MX} y={260} w={MW} h={MH} filas={3} cols={3} p={1} t={t} color={colorPI} ejeX="impacto" ejeY="probabilidad" brillo={luz} />
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="PLAN" nombre="de gestión de los riesgos" x={540} y={1010} tam={190} ancho={44} />
      <Chispas x={540} y={470} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara="estrellas"
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const R0 = M.sirve + 0.4;
  const regla = rampa(t, R0, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={300} txt="🌧️ lluvia: ¿probable?" p={rampa(t, S(11) - 0.1, 0.35)} tam={54} fondo="#FFFDF6" giro={-1} />
      {regla > 0 && <div style={{ position: "absolute", left: 140, top: 520, width: 800, height: 110, background: "#FFE08A", border: `8px solid ${TINTA}`, borderRadius: 14, transform: `scaleX(${sale(regla)})`,
        backgroundImage: `repeating-linear-gradient(90deg, ${TINTA} 0 4px, transparent 4px 80px)`, backgroundSize: "100% 40px", backgroundRepeat: "no-repeat" }} />}
      <Chip x={540} y={760} ic="📏" txt="la misma regla para todos" p={rampa(t, R0 + 0.4, 0.35)} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      <Globo x={300} y={900} w={360} txt="«alta»" p={rampa(t, R0 + 0.9, 0.3)} cx={220} tam={46} />
      <Globo x={780} y={900} w={360} txt="«alta»" p={rampa(t, R0 + 1.1, 0.3)} cx={860} tam={46} />
      <Actor esp={RAMON.esp} x={190} y={1590} t={t} alto={420} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, M.regla + 0.2, 0.5)} />
      <Actor esp={CARMEN.esp} x={880} y={1590} t={t} alto={400} semilla={CARMEN.semilla} cara="feliz" salto={40 * pulso(t, M.regla + 0.35, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="📘 tu plan de riesgos" tam={56} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Chip x={540} y={600} ic="💥" txt="impacto alto: ______" p={rampa(t, M.impacto12 - 0.3, 0.3)} tam={48} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      {[0, 1, 2].map((k) => <Chip key={k} x={540} y={760 + k * 130} ic="🗂️" txt={`categoría ${k + 1}: ____`} p={rampa(t, M.categorias12 - 0.3 + k * 0.18, 0.3)} tam={44} fondo="#FFFDF6" giro={[2, -1, 1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "plan") return <PlanPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.feria - 0.4, "pop-suave", 0.25); fx(M.llueve - 0.3, "trueno", 0.2); fx(M.pedido - 0.4, "el-caja-pesada", 0.25);
fx(M.manera - 0.6, "pop-suave", 0.24); fx(M.manera - 0.2, "pop-suave", 0.24); fx(M.acuerdo - 0.4, "el-hueco", 0.28);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-papel", 0.28);
[M.quien3, M.categorias, M.alta, M.impacto6].forEach((m, k) => fx(m - [0.3, 0.2, 0.4, 0.3][k], "el-marcador", 0.24));
CATS.forEach((c) => fx(c.m() - 0.3, "pop-suave", 0.22));
[M.mitad, M.baja, M.atraso, M.pesos].forEach((m, k) => fx(m - [0.4, 0.3, 0.4, 0.4][k], "pop-suave", 0.22));
fx(M.matriz - 0.4, "el-bloque-cae", 0.28);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.gestionar - 0.3, "pop-suave", 0.26); fx(M.encontrarlos - 0.3, "el-whoosh", 0.24);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.sirve + 0.4, "el-sube", 0.24); fx(M.sirve + 0.8, "el-correcto", 0.26);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.impacto12 - 0.3, "pop-suave", 0.22); [0, 1, 2].forEach((k) => fx(M.categorias12 - 0.3 + k * 0.18, "pop-suave", 0.22));

const CLAVE = /^(categorías:?|probabilidad|alta:?|impacto|matriz|No\.?|gestionar\.?|Identificar|Felicidades:?|riesgos\.?|regla\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP39F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp39f-plan-riesgos.mp3", golpes: GOLPES, reto: RETO });
