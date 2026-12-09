/*
 * Gestión de Proyectos · GP-46 «Dirigir y gestionar el trabajo del proyecto», formato «Felicidades» (gp46f).
 * Una idea: al ejecutar, lo inesperado se anota en el registro de incidentes (descripción, prioridad, responsable,
 *   fecha). Si la solución cambia una línea base, primero va una solicitud de cambio.
 * Fuente: PMBOK 6.ª ed., Parte 1, 4.3 Dirigir y Gestionar el Trabajo del Proyecto: 4.3.3.1 entregables; 4.3.3.2 datos
 *   de desempeño del trabajo; 4.3.3.3 registro de incidentes (tipo, quién lo planteó, descripción, prioridad, a quién
 *   se asignó, fecha objetivo, estado, solución); 4.3.3.4 solicitudes de cambio → 4.6 Control Integrado de Cambios.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Hoja, Flecha, rampa, sale, pulso, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  feria: W(1, "feria", 0.1), dana: W(1, "daña", 0.4), batidora: W(1, "batidora", 0.5), arregla: W(1, "arregla", 0.75), cuando1: W(1, "cuándo", 0.95),
  anota: W(2, "anota", 0.4), olvida: W(2, "olvida", 0.9),
  incidente: W(3, "incidente", 0.45), gira: W(3, "gira", 0.95),
  prioridad: W(4, "prioridad", 0.25), alta: W(4, "alta", 0.4), pan4: W(4, "pan", 0.95),
  quien5: W(5, "quién", 0.2), ramon5: W(5, "Ramón", 0.7), once: W(5, "once", 0.95),
  trampa: W(6, "trampa", 0.15), nueva: W(6, "nueva", 0.55), preguntar: W(6, "preguntar", 0.95),
  no: W(7, "No", 0.03), presupuesto: W(7, "presupuesto", 0.4), solicitud: W(7, "solicitud", 0.8),
  feli: W(8, "Felicidades", 0.05),
  dirigir: W(9, "dirigir", 0.2), entregables: W(9, "entregables", 0.65), datos: W(9, "datos", 0.85),
  sirve: W(10, "sirve", 0.1), dueno: W(10, "dueño", 0.9),
  ahora: W(11, "Ahora", 0.05), incidente11: W(11, "incidente", 0.35), prioridad11: W(11, "prioridad", 0.7), responsable: W(11, "responsable", 0.95),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, que la compre", b: "No, sin cambio aprobado", gana: "b", y: 1000, pregunta: "¿Compra una batidora cara sin preguntar?" };
const GOLPES = [{ t: M.dana, f: 0.5 }, { t: M.olvida, f: 0.35 }, { t: M.alta, f: 0.45 }, { t: M.once, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "plan", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(8) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

/* batidora: gira hasta que se daña; luego humo */
function Batidora({ x, y, t, rota }) {
  const giro = t < rota ? t * 900 : rota * 900 + 6 * Math.sin(t * 30) * Math.max(0, 1 - (t - rota));
  const humo = rampa(t, rota, 0.4);
  return (
    <div style={{ position: "absolute", left: x - 200, top: y - 200, width: 400, height: 420 }}>
      <div style={{ position: "absolute", left: 40, top: 360, width: 320, height: 34, borderRadius: "50%", background: "rgba(60,35,15,.22)" }} />
      <div style={{ position: "absolute", left: 60, top: 200, width: 280, height: 170, background: "#DDE3FF", border: `9px solid ${TINTA}`, borderRadius: "0 0 120px 120px" }} />
      <div style={{ position: "absolute", left: 150, top: 20, width: 100, height: 200, background: "#BFC6D8", border: `9px solid ${TINTA}`, borderRadius: 20 }} />
      <div style={{ position: "absolute", left: 130, top: 190, width: 140, height: 140, fontSize: 120, lineHeight: "140px", textAlign: "center", transform: `rotate(${giro}deg)` }}>⚙️</div>
      {humo > 0 && [0, 1, 2].map((k) => { const f = ((t - rota) * 0.8 + k * 0.33) % 1; return <div key={k} style={{ position: "absolute", left: 180 + 40 * Math.sin(k * 2 + t), top: -40 - 160 * f, fontSize: 90, opacity: humo * (1 - f) }}>💨</div>; })}
      {humo > 0 && <div style={{ position: "absolute", left: 270, top: 0, fontSize: 110, transform: `scale(${rebote(humo)})` }}>❌</div>}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: M.dana - 0.1, b: M.dana + 0.4, s: 1.14, x: 540, y: 900 }, { a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const nota = rampa(t, M.anota - 0.3, 0.4);
  const vuela = rampa(t, M.olvida - 0.5, 0.8);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={230} txt="🎪 feria · 10:00" p={rampa(t, 0.05, 0.35)} tam={54} fondo="#FFF0C8" giro={-2} />
      <Batidora x={540} y={760} t={t} rota={M.dana} />
      <Chip x={300} y={420} ic="🙋" txt="¿quién?" p={rampa(t, M.arregla - 0.4, 0.3) * (1 - nota)} tam={50} fondo="#FFFDF6" giro={-4} />
      <Chip x={780} y={420} ic="⏰" txt="¿cuándo?" p={rampa(t, M.cuando1 - 0.4, 0.3) * (1 - nota)} tam={50} fondo="#FFFDF6" giro={4} />
      {nota > 0 && <div style={{ position: "absolute", left: 640 + 300 * vuela, top: 360 - 260 * vuela, width: 260, height: 220, background: "#FFE08A", border: `7px solid ${TINTA}`, borderRadius: 8, transform: `rotate(${8 + 200 * vuela}deg) scale(${rebote(nota) * (1 - 0.6 * vuela)})`, opacity: 1 - vuela, fontFamily: "Caveat", fontWeight: 700, fontSize: 52, textAlign: "center", paddingTop: 50, color: TINTA }}>batidora… ¿?</div>}
      <Chip x={540} y={1180} ic="💨" txt="sin anotar, se olvida" p={rampa(t, M.olvida - 0.3, 0.3)} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Actor esp={RAMON.esp} x={180} y={1640} t={t} alto={380} semilla={RAMON.semilla} cara={t > M.dana ? "triste" : "feliz"} />
      <Actor esp={PIA.esp} x={890} y={1640} t={t} alto={400} semilla={PIA.semilla} cara={t > M.dana ? "triste" : "feliz"} salto={50 * pulso(t, M.dana, 0.4)} />
    </EscenaV3>
  );
}

function PlanPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(5) - 0.2, b: S(5) + 0.6, s: 1.04, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8);
  const filas = [
    { ic: "⚠️", txt: "batidora no gira", t0: M.incidente - 0.2, y: 150, tam: 54 },
    { ic: "🔴", txt: "prioridad: alta", t0: M.alta - 0.4, y: 240, tam: 54 },
    { ic: "🙋", txt: "Ramón · antes de las 11", t0: M.ramon5 - 0.4, y: 330, tam: 54 },
  ];
  const fuera = 1 - rampa(t, M.trampa - 0.4, 0.3);
  const compra = rampa(t, M.nueva - 0.4, 0.4) * (1 - rampa(t, M.solicitud - 0.7, 0.3));
  const sol = rampa(t, M.solicitud - 0.4, 0.45);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={100} w={920} h={460} titulo="📒 registro de incidentes" filas={filas} t={t} p={rampa(t, S(3) - 0.35, 0.5)} giro={-0.5} />
      <Chip x={540} y={700} ic="🍞" txt="sin masa, no hay pan" p={rampa(t, M.pan4 - 0.4, 0.35) * (1 - rampa(t, M.quien5 - 0.4, 0.3))} tam={52} fondo="#FFE1D8" marca={ROJO3} giro={-2} />
      <Chip x={540} y={700} ic="🕚" txt="fecha: hoy, 11:00" p={rampa(t, M.once - 0.4, 0.35) * fuera} tam={52} fondo="#DDE3FF" marca={AZUL3} giro={2} />
      {compra > 0 && <div style={{ position: "absolute", left: 340, top: 600, width: 400, textAlign: "center", transform: `scale(${rebote(compra)})` }}>
        <div style={{ fontSize: 150 }}>🛒</div>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: ROJO3 }}>nueva: $ $ $</div>
      </div>}
      <Tablon x={540} y={560} w={640} h={160} txt="📝 solicitud de cambio" tam={52} p={sol} alto={520} color="#FFE08A" giro={-1} />
      <Chip x={540} y={800} ic="➡️" txt="se decide en el control de cambios" p={rampa(t, M.solicitud + 0.3, 0.35)} tam={40} fondo="#FFFDF6" giro={1} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 160} y={1620} t={t} alto={350} semilla={RAMON.semilla} cara={t > M.ramon5 - 0.4 ? "feliz" : "tranquila"} op={enReto ? 0.5 : 1}
        bd={-90 * pulso(t, M.ramon5 - 0.4, 1)} salto={40 * pulso(t, M.ramon5, 0.5)} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 930} y={1620} t={t} alto={380} semilla={PIA.semilla} cara={t > M.no && t < E(7) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.incidente - 0.2, 1) - 80 * pulso(t, M.alta - 0.4, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const proc = rampa(t, M.dirigir - 0.4, 0.45);
  const sal = [{ ic: "📦", txt: "entregables", m: M.entregables }, { ic: "📊", txt: "datos de desempeño", m: M.datos }, { ic: "📒", txt: "registro de incidentes", m: M.dirigir + 0.2 }];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={160} w={780} h={150} txt="⚙️ dirigir y gestionar el trabajo" tam={44} p={proc} alto={520} color="#F2D9A6" giro={-1} />
      {sal.map((s, k) => <Chip key={k} x={540} y={400 + k * 110} ic={s.ic} txt={s.txt} p={rampa(t, s.m - 0.3, 0.35)} tam={42} fondo={k === 2 ? "#FFE08A" : "#FFFDF6"} giro={[-2, 1, -1][k]} />)}
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="REGISTRO" nombre="de incidentes" x={540} y={1010} tam={150} ancho={52} />
      <Chispas x={540} y={500} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara="estrellas"
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 860 }]);
  const R0 = M.sirve + 0.3;
  const P = [{ ic: "⚙️", txt: "batidora", d: "Ramón" }, { ic: "🔌", txt: "enchufe", d: "Carmen" }, { ic: "🧾", txt: "factura", d: "Pía" }];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={230} txt="✅ cada problema tiene dueño" p={rampa(t, M.dueno - 0.6, 0.35)} tam={52} fondo="#DDF5E6" giro={-1} />
      {P.map((p, k) => <Chip key={k} x={540} y={450 + k * 150} ic={p.ic} txt={`${p.txt} → 🙋 ${p.d}`} p={rampa(t, R0 + k * 0.3, 0.3)} tam={50} fondo="#FFFDF6" giro={[-2, 1, -1][k]} />)}
      <Actor esp={RAMON.esp} x={180} y={1620} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.1, 0.5)} />
      <Actor esp={CARMEN.esp} x={540} y={1660} t={t} alto={340} semilla={CARMEN.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.4, 0.5)} />
      <Actor esp={PIA.esp} x={900} y={1620} t={t} alto={380} semilla={PIA.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.7, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="📒 tu incidente" tam={60} p={rampa(t, S(11) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Chip x={540} y={620} ic="⚠️" txt="qué pasó: ________" p={rampa(t, M.incidente11 - 0.3, 0.3)} tam={48} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      <Chip x={540} y={770} ic="🔴" txt="prioridad: ______" p={rampa(t, M.prioridad11 - 0.3, 0.3)} tam={48} fondo="#FFFDF6" giro={1 + 2 * Math.sin(t * 4 + 1)} />
      <Chip x={540} y={920} ic="🙋" txt="responsable: ____" p={rampa(t, M.responsable - 0.3, 0.3)} tam={48} fondo="#FFFDF6" giro={-1 + 2 * Math.sin(t * 4 + 2)} />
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
fx(0.05, "pop-suave", 0.22); fx(M.dana - 0.05, "el-esfuerzo-crujido", 0.3); fx(M.dana + 0.1, "golpe", 0.24);
fx(M.arregla - 0.4, "pop-suave", 0.22); fx(M.cuando1 - 0.4, "pop-suave", 0.22);
fx(M.anota - 0.3, "el-papel", 0.22); fx(M.olvida - 0.5, "viento", 0.2); fx(M.olvida - 0.3, "el-hueco", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-papel", 0.28);
[M.incidente - 0.2, M.alta - 0.4, M.ramon5 - 0.4].forEach((m) => fx(m, "el-marcador", 0.24));
fx(M.pan4 - 0.4, "pop-suave", 0.22); fx(M.once - 0.4, "el-tictac", 0.22);
fx(M.trampa - 0.15, "el-hueco", 0.3); fx(M.nueva - 0.4, "el-caja-registradora", 0.24);
sfxReto(fx, RETO.t0);
fx(M.solicitud - 0.4, "el-madera-cae", 0.28); fx(M.solicitud + 0.3, "pop-suave", 0.22);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.dirigir - 0.4, "el-madera-cae", 0.24); fx(M.dirigir - 0.1, "pop-suave", 0.2); fx(M.entregables - 0.3, "pop-suave", 0.2); fx(M.datos - 0.3, "pop-suave", 0.2);
fx(S(10) - 0.3, "el-whoosh", 0.3); [0, 1, 2].forEach((k) => fx(M.sirve + 0.3 + k * 0.3, "pop-suave", 0.22)); fx(M.dueno - 0.6, "el-correcto", 0.26);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.3 + 0.28, "el-bloque-cae", 0.3); [M.incidente11, M.prioridad11, M.responsable].forEach((m) => fx(m - 0.3, "pop-suave", 0.22));

const CLAVE = /^(batidora|incidente:?|prioridad:?|alta,?|Ramón,?|No\.?|solicitud|cambio\.?|Felicidades:?|incidentes\.?|dueño\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP46F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp46f-incidentes.mp3", golpes: GOLPES, reto: RETO });
