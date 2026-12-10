/*
 * Gestión de Proyectos · GP-44 «Planificar la gestión de las adquisiciones», formato «Felicidades» (gp44f).
 * Una idea: análisis de hacer o comprar (costo, plazo, capacidad), enunciado del trabajo solo con la parte que se compra
 *   y criterios de selección de proveedores; salen el plan de gestión de las adquisiciones y esos documentos.
 * Fuente: PMBOK 6.ª ed., Parte 1, 12.1 Planificar la Gestión de las Adquisiciones (pp. 466-481): 12.1.2.3 análisis de
 *   hacer o comprar; 12.1.3.1 plan de gestión de las adquisiciones; 12.1.3.4 enunciados del trabajo relativo a
 *   adquisiciones («describe el artículo… con suficiente detalle»; solo la porción del alcance incluida en el contrato);
 *   12.1.3.5 criterios de selección de proveedores; 12.1.3.6 decisiones de hacer o comprar.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, Hoja, Flecha, arco, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  toldo1: W(1, "toldo", 0.3), cose: W(1, "cose", 0.55), compra1: W(1, "compra", 0.85),
  ojo: W(2, "ojo", 0.4), caro: W(2, "caro", 0.95),
  analisis: W(3, "análisis", 0.15), hacerlo: W(3, "hacerlo", 0.4), tres: W(3, "tres", 0.6), comprarlo: W(3, "comprarlo,", 0.72), una: W(3, "una", 0.92),
  maquina: W(4, "máquina", 0.35), decide: W(4, "decide", 0.8),
  enunciado5: W(5, "enunciado", 0.2), roja: W(5, "roja", 0.45), metros: W(5, "metros", 0.65), viernes: W(5, "viernes", 0.95),
  criterios: W(6, "criterios", 0.15), costo6: W(6, "costo", 0.6), plazo: W(6, "plazo", 0.75), experiencia: W(6, "experiencia", 0.95),
  trampa: W(7, "trampa", 0.15), alcance7: W(7, "alcance", 0.75),
  no: W(8, "No", 0.03), compra8: W(8, "compra,", 0.4), contrato: W(8, "contrato", 0.95),
  feli: W(9, "Felicidades", 0.05),
  plan10: W(10, "plan", 0.15), decision: W(10, "decisión", 0.45), enunciado10: W(10, "enunciado", 0.7), criterios10: W(10, "criterios", 0.9),
  sirve: W(11, "sirve", 0.1), conviene: W(11, "conviene", 0.4), entregar: W(11, "entregar", 0.95),
  ahora: W(12, "Ahora", 0.05), decide12: W(12, "decide", 0.2), que12: W(12, "qué", 0.95),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, todo", b: "No, solo lo que se compra", gana: "b", y: 1000, pregunta: "¿Lleva todo el alcance del proyecto?" };
const GOLPES = [{ t: M.caro, f: 0.45 }, { t: M.analisis, f: 0.4 }, { t: M.decide, f: 0.5 }, { t: M.enunciado5, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "balanza", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "enunciado", desde: S(5) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

/* toldo de rayas */
function Toldo({ x, y, w = 360, p = 1, roto = 0, giro = 0 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.2, width: w, height: w * 0.4, transform: `rotate(${giro}deg) scale(${rebote(Math.min(1, p))})`,
      background: `repeating-linear-gradient(90deg, ${ROJO3} 0 ${w / 8}px, #FFFDF6 ${w / 8}px ${w / 4}px)`, border: `8px solid ${TINTA}`, borderRadius: `16px 16px ${w * 0.12}px ${w * 0.12}px`,
      clipPath: roto ? "polygon(0 0,100% 0,100% 70%,80% 100%,62% 60%,45% 100%,0 100%)" : "none" }} />
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 950 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 900 }]);
  const caro = rampa(t, M.caro - 0.4, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Toldo x={540} y={330} w={460} p={rampa(t, M.toldo1 - 0.5, 0.4)} roto={1} giro={-3} />
      <Rotulo x={540} y={490} txt="toldo nuevo" p={rampa(t, M.toldo1 - 0.3, 0.3)} tam={50} fondo="#FFFDF6" giro={2} />
      <Chip x={420} y={660} ic="🧵" txt="lo cose el equipo" p={rampa(t, M.cose - 0.3, 0.3)} tam={44} fondo="#DDE3FF" giro={-3} />
      <Chip x={660} y={770} ic="🛒" txt="lo compra hecho" p={rampa(t, M.compra1 - 0.3, 0.3)} tam={44} fondo="#FFF0C8" giro={3} />
      <Rotulo x={540} y={900} txt="👀 ¿a ojo?" p={rampa(t, M.ojo - 0.4, 0.3)} tam={56} fondo="#FFE1D8" giro={-2} />
      {caro > 0 && [0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 300 + k * 110, top: 980 + ((t * 300 + k * 90) % 220), fontSize: 70, opacity: caro * (1 - ((t * 300 + k * 90) % 220) / 220) }}>💸</div>)}
      <Actor esp={RAMON.esp} x={190} y={1590} t={t} alto={410} semilla={RAMON.semilla} cara="tranquila" bd={-90 * pulso(t, M.cose - 0.3, 1)} />
      <Actor esp={PIA.esp} x={880} y={1590} t={t} alto={430} semilla={PIA.semilla} cara={t > M.caro - 0.4 ? "triste" : "tranquila"} ladeo={-8 * pulso(t, M.compra1 - 0.3, 1.2)} />
    </EscenaV3>
  );
}

function Columna({ x, tit, ic, filas, p, c, b, sello = 0, op = 1 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 230, top: 220, width: 460, height: 640, background: "#FFFDF6", border: `8px solid ${TINTA}`, borderRadius: 22, boxShadow: `0 0 0 ${sello ? 10 : 0}px ${b}, 12px 16px 0 rgba(60,35,15,.2)`,
      transform: `scale(${rebote(Math.min(1, p))})`, opacity: op, textAlign: "center", fontFamily: "Sora", fontWeight: 800, color: TINTA }}>
      <div style={{ height: 96, background: c, borderBottom: `6px solid ${TINTA}`, borderRadius: "14px 14px 0 0", fontSize: 52, lineHeight: "90px" }}>{ic} {tit}</div>
      {filas.map((f, k) => f.p > 0 && <div key={k} style={{ marginTop: 34, fontSize: f.tam || 48, color: f.color || TINTA, whiteSpace: "pre-line", lineHeight: 1.1, transform: `scale(${rebote(Math.min(1, f.p))})` }}>{f.txt}</div>)}
      {sello > 0 && <div style={{ position: "absolute", left: 60, bottom: 40, padding: "6px 20px 10px", border: `10px solid ${VERDE3}`, borderRadius: 16, color: VERDE3, background: "rgba(255,255,255,.9)", fontSize: 56, transform: `rotate(-10deg) scale(${lerp(2.4, 1, sale(sello))})`, opacity: Math.min(1, sello * 3) }}>✅ COMPRAR</div>}
    </div>
  );
}
function BalanzaPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(4) - 0.2, b: S(4) + 0.6, s: 1.04, x: 540, y: 860 }]);
  const sello = rampa(t, M.decide - 0.3, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={130} txt="⚖️ hacer o comprar" p={rampa(t, M.analisis - 0.3, 0.35)} tam={56} fondo="#FFF0C8" giro={-1} />
      <Columna x={300} tit="hacer" ic="🧵" c="#DDE3FF" b={AZUL3} p={rampa(t, M.hacerlo - 0.4, 0.4)} op={1 - 0.4 * sello}
        filas={[{ txt: "$ 300 mil", p: rampa(t, M.hacerlo - 0.1, 0.3) }, { txt: "3 semanas", p: rampa(t, M.tres - 0.2, 0.3) }, { txt: "❌ sin máquina\npara lona", p: rampa(t, M.maquina - 0.3, 0.3), tam: 40, color: ROJO3 }]} />
      <Columna x={780} tit="comprar" ic="🛒" c="#FFF0C8" b={VERDE3} p={rampa(t, M.comprarlo - 0.4, 0.4)} sello={sello}
        filas={[{ txt: "$ 400 mil", p: rampa(t, M.comprarlo, 0.3) }, { txt: "1 semana", p: rampa(t, M.una - 0.2, 0.3) }]} />
      <Actor esp={RAMON.esp} x={170} y={1600} t={t} alto={390} semilla={RAMON.semilla} cara={t > M.maquina ? "triste" : "feliz"} ladeo={8 * pulso(t, M.maquina - 0.2, 1.2)} />
      <Actor esp={PIA.esp} x={910} y={1590} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-90 * pulso(t, M.analisis - 0.2, 1) - 90 * pulso(t, M.decide - 0.3, 0.8)} salto={40 * pulso(t, M.decide - 0.1, 0.5)} />
    </EscenaV3>
  );
}

const PIEZAS = [{ ic: "🪟", txt: "vitrina" }, { ic: "⛱️", txt: "toldo" }, { ic: "💵", txt: "caja" }, { ic: "📋", txt: "menú" }];
function EnunciadoPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: M.no - 0.2, b: M.no + 0.6, s: 1.04, x: 540, y: 920 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.2;
  const filas = [
    { ic: "🟥", txt: "lona roja", t0: M.roja - 0.3, y: 140 },
    { ic: "📏", txt: "4 metros", t0: M.metros - 0.3, y: 230 },
    { ic: "📅", txt: "entrega: el viernes", t0: M.viernes - 0.4, y: 320 },
  ];
  const alc = rampa(t, M.alcance7 - 0.5, 0.4);
  const marca = rampa(t, M.compra8 - 0.3, 0.35);
  const crit = 1 - rampa(t, M.trampa - 0.3, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={110} w={760} h={440} titulo="📄 enunciado del trabajo" filas={filas} t={t} p={rampa(t, S(5) - 0.3, 0.5)} giro={-1} />
      {[{ ic: "💰", txt: "costo", m: M.costo6 }, { ic: "⏱️", txt: "plazo", m: M.plazo }, { ic: "🏅", txt: "experiencia", m: M.experiencia }].map((c, k) =>
        <Chip key={k} x={[240, 540, 830][k]} y={760 + (k === 1 ? 70 : 0)} ic={c.ic} txt={c.txt} p={rampa(t, c.m - 0.3, 0.3) * crit} tam={46} fondo="#DDF5E6" giro={[-3, 2, 3][k]} />)}
      <Rotulo x={540} y={640} txt="🏪 ¿qué proveedor?" p={rampa(t, M.criterios - 0.3, 0.3) * crit} tam={50} fondo="#FFF0C8" giro={-1} />
      {/* alcance del proyecto: 4 piezas; solo el toldo va al contrato */}
      {alc > 0 && <div style={{ position: "absolute", left: 90, top: 600, width: 900, height: 280, background: "#FFFDF6", border: `8px solid ${TINTA}`, borderRadius: 20, transform: `scale(${rebote(alc)})`, opacity: enReto ? 0.5 : 1 }}>
        <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, marginTop: 10 }}>🧩 alcance del proyecto</div>
        {PIEZAS.map((q, k) => <div key={k} style={{ position: "absolute", left: 30 + k * 215, top: 80, width: 190, height: 170, borderRadius: 16, border: `6px solid ${k === 1 && marca > 0 ? VERDE3 : TINTA}`, background: k === 1 && marca > 0 ? "#DDF5E6" : "#F6EFE2",
          boxShadow: k === 1 && marca > 0 ? `0 0 0 ${8 * marca}px ${VERDE3}` : "none", opacity: k !== 1 && marca > 0 ? 1 - 0.55 * marca : 1, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 38, color: TINTA, paddingTop: 16, boxSizing: "border-box" }}>
          <div style={{ fontSize: 70 }}>{q.ic}</div>{q.txt}
        </div>)}
      </div>}
      <Flecha x1={430} y1={890} x2={430} y2={1170} p={rampa(t, M.contrato - 0.6, 0.4)} curva={-30} />
      <Chip x={600} y={1210} ic="✍️" txt="solo esto va al contrato" p={rampa(t, M.contrato - 0.3, 0.35)} tam={44} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 150} y={1620} t={t} alto={360} semilla={RAMON.semilla} cara="feliz" op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 930} y={1610} t={t} alto={390} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"} bd={-90 * pulso(t, M.enunciado5 - 0.2, 1)} />
    </EscenaV3>
  );
}

const SALIDAS = [{ ic: "📘", txt: "plan de gestión de las adquisiciones", m: () => M.plan10 }, { ic: "⚖️", txt: "decisión: hacer o comprar", m: () => M.decision }, { ic: "📄", txt: "enunciado del trabajo", m: () => M.enunciado10 }, { ic: "🏅", txt: "criterios de selección", m: () => M.criterios10 }];
function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = M.plan10 - 0.35;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Toldo x={540} y={420} w={520} p={1} giro={-2} />
      <Chispas x={540} y={420} t={t} t0={M.feli} color={MANGO} r={360} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="PLANIFICADAS" nombre="las adquisiciones" x={540} y={950} tam={96} ancho={48} />
      {SALIDAS.map((s, k) => <Chip key={k} x={540} y={680 + k * 130} ic={s.ic} txt={s.txt} p={rampa(t, s.m() - 0.3, 0.3)} tam={k ? 46 : 40} fondo={["#DDE3FF", "#FFF0C8", "#FFE1D8", "#DDF5E6"][k]} giro={[-2, 2, -1, 1][k]} />)}
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const llega = rampa(t, S(11) - 0.1, 1.0);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: lerp(1150, 560, sale(llega)), top: 860, fontSize: 200, transform: "scaleX(-1)" }}>🚚</div>
      <Toldo x={540} y={500} w={500} p={rampa(t, M.conviene - 0.4, 0.4)} />
      {["🟥 lona roja ✅", "📏 4 metros ✅", "📅 el viernes ✅"].map((s, k) => <Chip key={k} x={[250, 830, 540][k]} y={[720, 720, 300][k]} ic="" txt={s} p={rampa(t, M.conviene + k * 0.3, 0.3)} tam={42} fondo="#DDF5E6" giro={[-3, 3, -1][k]} />)}
      <Rotulo x={540} y={1180} txt="sabe exactamente qué entregar" p={rampa(t, M.entregar - 0.6, 0.35)} tam={44} fondo="#FFF0C8" giro={1} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, M.conviene, 0.5)} />
      <Actor esp={PIA.esp} x={920} y={1600} t={t} alto={410} semilla={PIA.semilla} cara={t > M.conviene ? "estrellas" : "feliz"} bd={-80 * pulso(t, M.sirve - 0.2, 1)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="⚖️ ¿hacer o comprar?" tam={56} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {["🧩 la pieza: ______", "🧵 hacer  /  🛒 comprar", "💬 por qué: ______"].map((s, k) =>
        <Chip key={k} x={540} y={620 + k * 150} ic="" txt={s} p={rampa(t, M.decide12 - 0.2 + k * 0.3, 0.3)} tam={46} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "balanza") return <BalanzaPlano t={t} />;
  if (p.tipo === "enunciado") return <EnunciadoPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.toldo1 - 0.5, "el-tela", 0.25); fx(M.cose - 0.3, "pop-suave", 0.24); fx(M.compra1 - 0.3, "pop-suave", 0.24); fx(M.ojo - 0.4, "el-hueco", 0.26); fx(M.caro - 0.4, "el-monedas", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.hacerlo - 0.4, "el-bloque-cae", 0.24); fx(M.comprarlo - 0.4, "el-bloque-cae", 0.24); fx(M.tres - 0.2, "pop-suave", 0.2); fx(M.una - 0.2, "pop-suave", 0.2);
fx(M.maquina - 0.3, "el-hueco", 0.26); fx(M.decide - 0.3, "sello", 0.3);
fx(S(5) - 0.3, "el-whoosh", 0.28); [M.roja, M.metros, M.viernes].forEach((m, k) => fx(m - [0.3, 0.3, 0.4][k], "el-marcador", 0.24));
fx(M.criterios - 0.3, "pop-suave", 0.24); [M.costo6, M.plazo, M.experiencia].forEach((m) => fx(m - 0.3, "pop-suave", 0.22));
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.alcance7 - 0.5, "el-bloque-cae", 0.26);
sfxReto(fx, RETO.t0);
fx(M.compra8 - 0.3, "el-correcto", 0.26); fx(M.contrato - 0.3, "firma", 0.28);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); SALIDAS.forEach((s) => fx(s.m() - 0.3, "pop-suave", 0.24));
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.1, "el-ruedas", 0.26); [0, 1, 2].forEach((k) => fx(M.conviene + k * 0.3, "el-correcto", 0.2));
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.decide12 - 0.2 + k * 0.3, "pop-suave", 0.22));

const CLAVE = /^(análisis|hacer|comprar:?|comprar\.?|enunciado|trabajo:?|criterios|No\.?|contrato\.?|Felicidades:?|adquisiciones[.,]?|conviene,?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP44F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp44f-adquisiciones.mp3", golpes: GOLPES, reto: RETO });
