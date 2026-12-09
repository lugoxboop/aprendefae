/*
 * Gestión de Proyectos · GP-22 «Desarrollar el plan para la dirección del proyecto», formato «Felicidades» (gp22f).
 * Una idea: el plan para la dirección integra los planes de gestión y las líneas base en un solo documento que dice
 *   cómo se ejecuta, monitorea, controla y cierra el proyecto; los documentos del proyecto van aparte.
 * Fuente: PMBOK 6.ª ed., Parte 1, 4.2.3.1 Plan para la Dirección del Proyecto (pp. 86-89): «integra y consolida todos
 *   los planes de gestión y líneas base subsidiarias»; líneas base del alcance, del cronograma y de costos; Tabla 4-1:
 *   el registro de supuestos es un documento del proyecto, no un componente del plan (p. 89).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, arco, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.25, 0.25, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  papeles: W(1, "papeles", 0.2), horario: W(1, "horario", 0.45), plata: W(1, "plata", 0.6), riesgos1: W(1, "riesgos", 0.75), manda: W(1, "manda", 0.95),
  suelto: W(2, "suelto", 0.35), seguir: W(2, "seguir", 0.95),
  junta: W(3, "junta", 0.15), alcance3: W(3, "alcance", 0.55), cronograma3: W(3, "cronograma", 0.65), costos3: W(3, "costos", 0.78), riesgos3: W(3, "riesgos", 0.9),
  lineas: W(4, "líneas", 0.2), alcance4: W(4, "alcance", 0.5), cronograma4: W(4, "cronograma", 0.7), costos4: W(4, "costos", 0.92),
  aprobada: W(5, "aprobada", 0.3), planeado: W(5, "planeado", 0.7), real: W(5, "real", 0.95),
  amarra: W(6, "amarra", 0.2), ejecuta: W(6, "ejecuta", 0.5), controla: W(6, "controla", 0.7), cierra: W(6, "cierra", 0.9),
  trampa: W(7, "trampa", 0.2), supuestos7: W(7, "supuestos", 0.6),
  no: W(8, "No", 0.05), documento: W(8, "documento", 0.35), parte: W(8, "parte", 0.8),
  feli: W(9, "Felicidades", 0.05),
  integra: W(10, "Integra", 0.1), uno: W(10, "uno", 0.95),
  sirve: W(11, "sirve", 0.1), manda11: W(11, "manda", 0.5), buscar: W(11, "buscar", 0.95),
  ahora: W(12, "Ahora", 0.05), indice: W(12, "índice", 0.6),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, va dentro", b: "No, va aparte", gana: "b", y: 1000, pregunta: "¿Los supuestos van en el plan?" };
const GOLPES = [{ t: M.manda, f: 0.5 }, { t: M.junta + 0.3, f: 0.4 }, { t: M.lineas, f: 0.4 }, { t: M.amarra, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.documento, f: 0.45 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "carpeta", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

/* hojas sueltas que vuelan: cada una es un plan de gestión */
const PLANES = [
  { ic: "🎯", txt: "alcance", c: "#DDF5E6", m: () => M.alcance3 },
  { ic: "🗓️", txt: "cronograma", c: "#DDE3FF", m: () => M.cronograma3 },
  { ic: "💰", txt: "costos", c: "#FFF0C8", m: () => M.costos3 },
  { ic: "⚠️", txt: "riesgos", c: "#FFE1D8", m: () => M.riesgos3 },
];
const SUELTAS = [
  { x: 250, y: 420, g: -14 }, { x: 760, y: 360, g: 11 }, { x: 330, y: 820, g: 8 }, { x: 800, y: 760, g: -9 },
];
function Papel({ x, y, w = 300, h = 210, ic, txt, c, giro = 0, p = 1, op = 1, tam = 44 }) {
  if (p <= 0 || op <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${giro}deg) scale(${rebote(Math.min(1, p))})`, opacity: op,
      background: "#FFFDF6", border: `7px solid ${TINTA}`, borderRadius: 16, boxShadow: "12px 16px 0 rgba(60,35,15,.2)" }}>
      <div style={{ height: 54, background: c, borderBottom: `5px solid ${TINTA}`, borderRadius: "9px 9px 0 0" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 66, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: tam, color: TINTA }}>{ic}<br />{txt}</div>
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 950 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {SUELTAS.map((s, k) => {
        const pl = PLANES[k];
        const t0 = [-0.3, M.horario - 0.3, M.plata - 0.3, M.riesgos1 - 0.3][k];
        const viento = t > S(2) - 0.3 ? 14 * Math.sin(t * 3 + k) : 4 * Math.sin(t * 2 + k);
        return <Papel key={k} x={s.x + 10 * Math.sin(t * 1.5 + k)} y={s.y + 12 * Math.cos(t * 1.7 + k)} giro={s.g + viento} p={rampa(t, t0, 0.35)} {...pl} />;
      })}
      <Rotulo x={540} y={1060} txt="🤔 ¿cuál manda?" p={rampa(t, M.manda - 0.4, 0.3)} tam={60} fondo="#FFF0C8" giro={-2} />
      <Actor esp={CARMEN.esp} x={190} y={1560} t={t} alto={420} semilla={CARMEN.semilla} cara="tranquila" ladeo={8 * pulso(t, M.manda - 0.3, 1.2)} />
      <Actor esp={PIA.esp} x={880} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t > M.manda - 0.3 ? "triste" : "tranquila"}
        bi={-90 * pulso(t, M.suelto - 0.3, 1.2)} bd={-90 * pulso(t, M.suelto - 0.3, 1.2)} ladeo={-6 * Math.sin(t * 2) * rampa(t, S(2) - 0.3, 0.3)} />
    </EscenaV3>
  );
}

/* la carpeta del plan: entran los planes, luego tres reglas (líneas base) */
const CX = 540, CY = 250, CW = 900, CH = 900;
function Carpeta({ t, p = 1, brillo = 0, encuadernada = 0 }) {
  if (p <= 0) return null;
  return (
    <Tablon x={CX} y={CY} w={CW} h={CH} txt="" p={p} alto={700} color="#F2D9A6" giro={-0.5} brillo={brillo}>
      <div style={{ position: "absolute", left: 24, right: 24, top: 18, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, lineHeight: 1.05 }}>📘 Plan para la dirección<br />del proyecto</div>
      {encuadernada > 0 && [0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: -26, top: 180 + k * 150, width: 52, height: 52, borderRadius: "50%", background: "#8E8A84", border: `6px solid ${TINTA}`, transform: `scale(${rebote(Math.min(1, encuadernada * 3 - k * 0.4))})` }} />)}
    </Tablon>
  );
}
const LINEAS = [
  { txt: "alcance", c: VERDE3, m: () => M.alcance4 },
  { txt: "cronograma", c: AZUL3, m: () => M.cronograma4 },
  { txt: "costos", c: MANGO, m: () => M.costos4 },
];
function CarpetaPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(5) - 0.2, b: S(5) + 0.5, s: 1.04, x: 540, y: 860 }, { a: S(8) - 0.2, b: S(8) + 0.5, s: 1.05, x: 560, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.3;
  const comp = rampa(t, M.real - 0.6, 0.8);
  const amarra = rampa(t, M.amarra - 0.3, 0.8);
  const sup = rampa(t, M.supuestos7 - 0.4, 0.4);
  const fuera = rampa(t, M.documento - 0.4, 0.8);
  const supA = arco(fuera, 540, 720, 540, 1190, 160, 15);
  const lado = t > RETO.t0 - 0.2 && t < E(8) + 0.5;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Carpeta t={t} p={rampa(t, S(3) - 0.35, 0.5)} encuadernada={amarra} />
      <Polvo x={CX} y={CY + CH} w={CW} t={t} t0={S(3) - 0.05} />
      {/* planes de gestión: vuelan del piso a su lugar en la carpeta */}
      {PLANES.map((pl, k) => {
        const e = rampa(t, pl.m() - 0.45, 0.6);
        const a = arco(e, 540, 1500, 290 + (k % 2) * 500, 470 + Math.floor(k / 2) * 230, 260, 0);
        return e > 0 && <Papel key={pl.txt} x={a.x} y={a.y} w={420} h={200} ic={pl.ic} txt={pl.txt} c={pl.c} tam={40} giro={a.giro * 0.3} op={enReto ? 0.4 : 1} />;
      })}
      {/* líneas base: tres reglas con la marca de lo planeado y de lo real */}
      {LINEAS.map((l, k) => {
        const e = rampa(t, l.m() - 0.35, 0.5);
        if (e <= 0) return null;
        const y = 930 + k * 80;
        return <div key={l.txt} style={{ position: "absolute", left: 150, top: y, width: 780 * sale(e), height: 56, background: "#FFFDF6", border: `6px solid ${l.c}`, borderRadius: 12, overflow: "hidden", opacity: enReto ? 0.4 : 1 }}>
          <div style={{ position: "absolute", left: 14, top: 4, fontFamily: "Sora", fontWeight: 800, fontSize: 34, color: TINTA }}>📏 línea base · {l.txt}</div>
          {comp > 0 && <div style={{ position: "absolute", left: 560, top: 4, width: 10, height: 38, background: TINTA, opacity: comp }} />}
          {comp > 0 && <div style={{ position: "absolute", left: 560 + [60, -40, 90][k] * sale(comp), top: 4, width: 10, height: 38, background: ROJO3 }} />}
        </div>;
      })}
      <Rotulo x={540} y={1210} txt="✅ versión aprobada · planeado vs real" p={rampa(t, M.aprobada - 0.3, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={40} fondo="#FFF0C8" giro={-1} />
      <Rotulo x={540} y={1210} txt="▶️ ejecuta · 👀 monitorea y controla · 🏁 cierra" p={rampa(t, M.ejecuta - 0.3, 0.3) * (1 - rampa(t, S(7) - 0.3, 0.3))} tam={36} fondo="#DDF5E6" giro={1} />
      {/* reto: el registro de supuestos */}
      {sup > 0 && <Papel x={fuera > 0 ? supA.x : 540} y={fuera > 0 ? supA.y : 720} w={360} h={200} ic="📋" txt="supuestos" c="#EEE6FF" tam={40} giro={fuera > 0 ? supA.giro * 0.4 : -4} p={sup} />}
      <Chip x={540} y={1360} ic="📂" txt="documento del proyecto" p={rampa(t, M.documento - 0.2, 0.3) * (1 - rampa(t, E(8) + 0.4, 0.3))} tam={44} fondo="#EEE6FF" giro={-2} />
      <Actor esp={CARMEN.esp} x={lado ? 110 : 150} y={1600} t={t} alto={360} semilla={CARMEN.semilla} cara="feliz" op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={lado ? 990 : 930} y={1600} t={t} alto={380} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"}
        bd={-80 * pulso(t, M.junta - 0.2, 1) - 80 * pulso(t, M.lineas - 0.2, 1)} salto={50 * pulso(t, M.amarra, 0.5)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Carpeta t={t} p={1} brillo={luz} encuadernada={1} />
      {PLANES.map((pl, k) => <Papel key={pl.txt} x={290 + (k % 2) * 500} y={470 + Math.floor(k / 2) * 230} w={420} h={200} ic={pl.ic} txt={pl.txt} c={pl.c} tam={40} />)}
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="PLAN" nombre="para la dirección del proyecto" x={540} y={1010} tam={190} />
      <Chip x={540} y={1010} ic="🧩" txt="todo en uno solo" p={rampa(t, M.uno - 0.5, 0.3) * (t > fin - 0.3 ? 1 : 0)} tam={48} fondo="#DDF5E6" giro={-2} />
      <Chispas x={540} y={600} t={t} t0={M.feli} color={MANGO} r={360} />
      <Actor esp={CARMEN.esp} x={170} y={1580} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" op={rampa(t, M.integra, 0.4)} />
      <Actor esp={PIA.esp} x={910} y={1560} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, []);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={260} w={780} h={600} txt="📘" sub="un solo documento manda" tam={140} p={rampa(t, S(11) - 0.2, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {["🐶", "🐱", "🐹"].map((e, k) => {
        const p = rampa(t, M.buscar - 0.8 + k * 0.2, 0.4);
        return p > 0 && <div key={k} style={{ position: "absolute", left: [160, 820, 480][k], top: lerp(1250, 950, sale(p)), fontSize: 110, transform: `scale(${rebote(p)})` }}>{e}<span style={{ fontSize: 60 }}>👉</span></div>;
      })}
      <Actor esp={PIA.esp} x={900} y={1600} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-80 * pulso(t, M.manda11 - 0.3, 1)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={220} w={780} h={200} txt="📘 índice de tu plan" tam={56} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {["1. planes de gestión: ___", "2. líneas base: ___", "3. cómo se controla: ___"].map((s, k) =>
        <Chip key={k} x={540} y={600 + k * 150} ic="" txt={s} p={rampa(t, M.indice - 0.3 + k * 0.18, 0.3)} tam={44} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "carpeta") return <CarpetaPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.0, "el-papeles-caen", 0.3); [M.horario, M.plata, M.riesgos1].forEach((m) => fx(m - 0.3, "el-papel", 0.25)); fx(M.manda - 0.4, "el-hueco", 0.3);
fx(S(2) - 0.3, "el-whoosh", 0.2);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-caja-pesada", 0.3);
PLANES.forEach((pl) => fx(pl.m() - 0.45 + 0.5, "el-papel", 0.28));
LINEAS.forEach((l) => fx(l.m() - 0.35, "el-marcador", 0.26));
fx(M.real - 0.4, "pop-suave", 0.25);
fx(M.amarra - 0.3, "el-mazo", 0.25); fx(M.ejecuta - 0.3, "pop-suave", 0.25);
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.supuestos7 - 0.4, "el-papel", 0.28);
sfxReto(fx, RETO.t0);
fx(M.documento - 0.4, "el-whoosh", 0.28); fx(M.documento - 0.2, "pop-suave", 0.28);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.uno - 0.5, "pop-suave", 0.28);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.2 + 0.3, "el-bloque-cae", 0.28); [0, 1, 2].forEach((k) => fx(M.buscar - 0.8 + k * 0.2, "pop-suave", 0.2));
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.indice - 0.3 + k * 0.18, "pop-suave", 0.22));

const CLAVE = /^(planes|gestión:?|líneas|base:?|aprobada,?|amarra|No\.?|documento|plan|Felicidades:?|Integra|manda,?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP22F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp22f-plan.mp3", golpes: GOLPES, reto: RETO });
