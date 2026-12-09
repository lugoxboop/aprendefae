/*
 * Gestión de Proyectos · GP-52 «Gestionar las comunicaciones», formato «Felicidades» (gp52f).
 * Una idea: comunicar no es mandar más mensajes; cada interesado recibe lo que necesita, con el formato, el detalle
 *   y el medio que dice el plan de comunicaciones. Salida: comunicaciones del proyecto.
 * Fuente: PMBOK 6.ª ed., Parte 1, 10.2 Gestionar las Comunicaciones (10.2.3.1 comunicaciones del proyecto).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Hoja, Chispas, Logro, Globo, Flecha, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  largo: W(1, "largo", 0.5), nadie: W(1, "nadie", 0.75), entero: W(1, "entero", 0.95),
  ninguno: W(2, "ninguno", 0.9),
  mira: W(3, "mira", 0.15), tito3: W(3, "Tito", 0.4), corto: W(3, "corto", 0.6), equipo3: W(3, "equipo", 0.75), detalles: W(3, "detalles", 0.95),
  linea: W(4, "línea", 0.3), siete: W(4, "siete", 0.95),
  turno: W(5, "turno", 0.2), cambia: W(5, "cambia", 0.55), cuando: W(5, "cuándo", 0.9),
  medio: W(6, "medio", 0.2), plan6: W(6, "plan", 0.35), llamada: W(6, "llamada", 0.6), chat: W(6, "chat", 0.9),
  trampa: W(7, "trampa", 0.2),
  no: W(8, "No", 0.03), necesita: W(8, "necesita", 0.5), formato: W(8, "formato", 0.75), detalle8: W(8, "detalle", 0.92),
  feli: W(9, "Felicidades", 0.05), proyecto9: W(9, "proyecto", 0.95),
  informes: W(10, "informes", 0.15), avance: W(10, "avance", 0.4), costos: W(10, "costos", 0.6), adaptados: W(10, "adaptados", 0.8),
  sirve: W(11, "sirve", 0.1), rapido: W(11, "rápido", 0.6), toca11: W(11, "toca", 0.95),
  ahora: W(12, "Ahora", 0.05), jefe: W(12, "jefe", 0.75), equipo12: W(12, "equipo", 0.95),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, más es mejor", b: "No, lo justo para cada uno", gana: "b", y: 1000, pregunta: "¿Mandar más mensajes es comunicar mejor?" };
const GOLPES = [{ t: M.entero, f: 0.4 }, { t: M.ninguno, f: 0.45 }, { t: M.siete, f: 0.35 }, { t: M.chat, f: 0.35 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "audiencia", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const TITO = { esp: "panda", semilla: 4 };

/* pergamino eterno: el mensaje largo que se desenrolla y nadie lee */
function Pergamino({ x, y, t, t0, largo = 1 }) {
  const p = rampa(t, t0, 0.3);
  if (p <= 0) return null;
  const h = 120 + 760 * sale(largo);
  return (
    <div style={{ position: "absolute", left: x - 230, top: y, width: 460, height: h, background: "#FFFDF6", border: `8px solid ${TINTA}`, borderRadius: 18, overflow: "hidden", opacity: Math.min(1, p * 3), boxShadow: "14px 20px 0 rgba(60,35,15,.2)" }}>
      {Array.from({ length: 22 }, (_, k) => <div key={k} style={{ position: "absolute", left: 30, width: `${60 + 30 * Math.abs(Math.sin(k * 1.7))}%`, top: 30 + k * 38, height: 14, borderRadius: 7, background: "#B9C3E8" }} />)}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const largo = rampa(t, 0.1, Math.max(0.6, M.entero - 0.2));
  const zz = rampa(t, M.nadie - 0.2, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Pergamino x={540} y={170} t={t} t0={0.05} largo={largo} />
      <Chip x={540} y={130} ic="📢" txt="a: TODOS" p={rampa(t, 0.05, 0.3)} tam={44} fondo="#FFF0C8" giro={-2} />
      {zz > 0 && [200, 540, 880].map((x, k) => <div key={k} style={{ position: "absolute", left: x - 50 + (k === 1 ? 260 : 0), top: 1080 + 20 * Math.sin(t * 3 + k), fontSize: 90, opacity: zz }}>😴</div>)}
      <Rotulo x={540} y={1060} txt="❌ uno para todos = para ninguno" p={rampa(t, M.ninguno - 0.6, 0.35)} tam={50} fondo="#FFE1D8" giro={-1} />
      <Actor esp={TITO.esp} x={170} y={1640} t={t} alto={380} semilla={TITO.semilla} cara={t > M.nadie ? "triste" : "tranquila"} />
      <Actor esp={RAMON.esp} x={420} y={1680} t={t} alto={330} semilla={RAMON.semilla} cara={t > M.nadie ? "triste" : "tranquila"} />
      <Actor esp={CARMEN.esp} x={660} y={1680} t={t} alto={330} semilla={CARMEN.semilla} cara={t > M.nadie ? "triste" : "tranquila"} />
      <Actor esp={PIA.esp} x={920} y={1700} t={t} alto={300} semilla={PIA.semilla} cara={t > S(2) ? "triste" : "feliz"} bd={-90 * pulso(t, 0.05, 1.2)} />
    </EscenaV3>
  );
}

function Audiencia({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.04, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  const dos = rampa(t, M.tito3 - 0.3, 0.4);
  const no8 = rampa(t, M.no - 0.2, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 538, top: 160, width: 6, height: 1200 * sale(dos), background: TINTA, opacity: 0.25 }} />
      <Chip x={270} y={190} ic="⚡" txt="lo corto" p={rampa(t, M.corto - 0.3, 0.3)} tam={46} fondo="#FFF0C8" giro={-2} />
      <Chip x={810} y={190} ic="🔍" txt="los detalles" p={rampa(t, M.detalles - 0.3, 0.3)} tam={46} fondo="#DDE3FF" giro={2} />
      <Tablon x={270} y={300} w={440} h={240} txt="«Desde el lunes abrimos a las 7»" tam={44} p={rampa(t, M.linea - 0.3, 0.4)} alto={500} color="#FFFDF6" giro={-1} brillo={0.5 * pulso(t, M.siete, 0.8)} />
      <Hoja x={810} y={300} w={460} h={520} titulo="👥 equipo" t={t} p={rampa(t, M.turno - 0.4, 0.4)} giro={1} filas={[
        { ic: "🐶", txt: "Ramón 6–12", t0: M.turno, tam: 44, y: 120 },
        { ic: "🐱", txt: "Carmen 12–6", t0: M.turno + 0.4, tam: 44, y: 200 },
        { ic: "🔄", txt: "abre a las 7", t0: M.cambia, tam: 44, y: 280 },
        { ic: "📅", txt: "desde el lunes", t0: M.cuando - 0.2, tam: 44, y: 360 },
      ]} />
      <Chip x={540} y={600} ic="📗" txt="según el plan" p={rampa(t, M.plan6 - 0.3, 0.3) * (1 - no8)} tam={42} fondo="#DDF5E6" marca={VERDE3} giro={-1} />
      <Chip x={270} y={900} ic="📞" txt="llamada" p={rampa(t, M.llamada - 0.3, 0.3)} tam={52} fondo="#FFFDF6" giro={-3} />
      <Chip x={810} y={900} ic="💬" txt="chat del grupo" p={rampa(t, M.chat - 0.3, 0.3)} tam={48} fondo="#FFFDF6" giro={3} />
      <Flecha x1={270} y1={960} x2={220} y2={1180} p={rampa(t, M.llamada, 0.4)} curva={-30} grosor={10} />
      <Flecha x1={810} y1={960} x2={800} y2={1180} p={rampa(t, M.chat, 0.4)} curva={30} grosor={10} />
      <Rotulo x={540} y={600} txt="✅ lo que necesita · formato · detalle" p={no8 * (t > RETO.t0 + RETO_S ? 1 : 0)} tam={44} fondo="#DDF5E6" giro={1} />
      <Actor esp={TITO.esp} x={220} y={1660} t={t} alto={380} semilla={TITO.semilla} cara={t > M.siete ? "feliz" : "tranquila"} op={enReto ? 0.5 : 1} salto={40 * pulso(t, M.siete, 0.5)} />
      <Actor esp={PIA.esp} x={540} y={1720} t={t} alto={280} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"} op={enReto ? 0.5 : 1} bi={-90 * pulso(t, M.mira - 0.2, 1)} />
      <Actor esp={RAMON.esp} x={740} y={1680} t={t} alto={330} semilla={RAMON.semilla} cara={t > M.chat ? "feliz" : "tranquila"} op={enReto ? 0.5 : 1} />
      <Actor esp={CARMEN.esp} x={940} y={1680} t={t} alto={330} semilla={CARMEN.semilla} cara={t > M.chat ? "feliz" : "tranquila"} op={enReto ? 0.5 : 1} salto={40 * pulso(t, M.chat + 0.1, 0.5)} />
    </EscenaV3>
  );
}

const SAL = [["📊", "informes de desempeño", "informes"], ["📅", "avance del cronograma", "avance"], ["💰", "costos", "costos"]];
function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 300, top: 230, fontSize: 240, transform: `scale(${1 + 0.08 * luz}) rotate(${4 * Math.sin(t * 2)}deg)` }}>📨</div>
      <div style={{ position: "absolute", left: 560, top: 260, fontSize: 200, transform: `rotate(${-6 * Math.sin(t * 2.4)}deg)` }}>📞</div>
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="COMUNICACIONES" nombre="del proyecto" x={540} y={620} tam={84} ancho={48} />
      {SAL.map(([ic, txt, w], k) => <Chip key={k} x={540} y={880 + k * 120} ic={ic} txt={txt} p={rampa(t, M[w] - 0.3, 0.3)} tam={42} fondo="#FFFDF6" giro={[-2, 2, -1][k]} />)}
      <Chip x={540} y={1250} ic="🎯" txt="adaptados a cada interesado" p={rampa(t, M.adaptados - 0.3, 0.3)} tam={40} fondo="#FFF0C8" marca={MANGO} giro={1} />
      <Chispas x={540} y={500} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={TITO.esp} x={150} y={1660} t={t} alto={340} semilla={TITO.semilla} cara="feliz" salto={50 * pulso(t, M.feli + 0.4, 0.5)} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={320} semilla={PIA.semilla} cara="estrellas"
        salto={110 * pulso(t, M.feli, 0.6)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25)} bi={-90 * luz} bd={-90 * luz} />
      <Actor esp={CARMEN.esp} x={930} y={1660} t={t} alto={340} semilla={CARMEN.semilla} cara="estrellas" salto={50 * pulso(t, M.feli + 0.2, 0.5)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const ent = rampa(t, M.rapido - 0.4, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={280} txt="⚡ cada quien entiende rápido" p={rampa(t, M.sirve - 0.1, 0.35)} tam={54} fondo="#DDF5E6" giro={-1} />
      {[200, 540, 880].map((x, k) => <div key={k} style={{ position: "absolute", left: x - 60, top: 980, fontSize: 120, transform: `scale(${rebote(rampa(t, M.rapido - 0.4 + k * 0.15, 0.3))})` }}>💡</div>)}
      <Actor esp={TITO.esp} x={200} y={1640} t={t} alto={380} semilla={TITO.semilla} cara={ent > 0.5 ? "feliz" : "tranquila"} />
      <Actor esp={RAMON.esp} x={540} y={1660} t={t} alto={360} semilla={RAMON.semilla} cara={ent > 0.5 ? "feliz" : "tranquila"} />
      <Actor esp={CARMEN.esp} x={880} y={1640} t={t} alto={380} semilla={CARMEN.semilla} cara={ent > 0.5 ? "estrellas" : "tranquila"} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={180} txt="📢 el mismo aviso, dos formas" tam={48} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Hoja x={290} y={480} w={420} h={460} titulo="👔 tu jefe" t={t} p={rampa(t, M.jefe - 0.4, 0.4)} giro={-2} filas={[{ txt: "1 línea: ____", t0: M.jefe + 0.2, tam: 44, y: 140 }]} />
      <Hoja x={790} y={480} w={420} h={460} titulo="👥 tu equipo" t={t} p={rampa(t, M.equipo12 - 0.4, 0.4)} giro={2} filas={[{ txt: "quién: ____", t0: M.equipo12, tam: 40, y: 130 }, { txt: "qué: ____", t0: M.equipo12 + 0.2, tam: 40, y: 200 }, { txt: "cuándo: ____", t0: M.equipo12 + 0.4, tam: 40, y: 270 }]} />
      <Actor esp={PIA.esp} x={880} y={1580} t={t} alto={400} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "audiencia") return <Audiencia t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-papel", 0.26); fx(0.5, "desliza", 0.2); fx(M.nadie - 0.2, "suspiro", 0.22); fx(M.ninguno - 0.6, "el-hueco", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.corto - 0.3, "pop-suave", 0.2); fx(M.detalles - 0.3, "pop-suave", 0.2);
fx(M.linea - 0.3, "el-madera-cae", 0.24); fx(M.siete, "ding", 0.2); fx(M.turno - 0.4, "el-papel", 0.24); fx(M.turno, "el-marcador", 0.2); fx(M.cambia, "el-marcador", 0.2);
fx(M.plan6 - 0.3, "pop-suave", 0.2); fx(M.llamada - 0.3, "campana", 0.16); fx(M.chat - 0.3, "pop-suave", 0.22);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.no - 0.2, "el-correcto", 0.26);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); SAL.forEach(([, , w]) => fx(M[w] - 0.3, "pop-suave", 0.2)); fx(M.adaptados - 0.3, "ding", 0.18);
fx(S(11) - 0.3, "el-whoosh", 0.3); [0, 1, 2].forEach((k) => fx(M.rapido - 0.4 + k * 0.15, "pop-suave", 0.18));
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.jefe - 0.4, "el-papel", 0.22); fx(M.equipo12 - 0.4, "el-papel", 0.22);

const CLAVE = /^(largo|nadie|ninguno\.?|corto;?|detalles\.?|línea:?|siete»?|medio|No\.?|necesita,?|Felicidades:?|comunicaciones|rápido|jefe)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP52F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp52f-comunicar.mp3", golpes: GOLPES, reto: RETO });
