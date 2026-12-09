/*
 * Gestión de Proyectos · GP-63 «Controlar los recursos», formato «Felicidades» (gp63f).
 * Una idea: comparar lo planificado con lo real (recursos físicos), buscar la causa, comparar alternativas con
 *   costo-beneficio y pedir el cambio (acción correctiva); al terminar, liberar los recursos.
 * Fuente: PMBOK 6.ª ed., Parte 1, 9.6 Controlar los Recursos (9.6.2.1 análisis de alternativas, costo-beneficio,
 *   desempeño, tendencias; 9.6.3.3 solicitudes de cambio; liberación de recursos en la introducción de 9.6).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Hoja, Chispas, Logro, Flecha, huecos, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: huecos(11, 6, RETO_S) });
const { S, E, W } = T;
const M = {
  manana: W(1, "mañana", 0.4), cinco1: W(1, "cinco", 0.8), mesas1: W(1, "mesas", 0.95),
  asignadas: W(2, "asignadas", 0.3), llegaron: W(2, "llegaron", 0.95),
  compara3: W(3, "compara", 0.12), real: W(3, "real", 0.45), diez: W(3, "diez", 0.6), disponibles: W(3, "disponibles", 0.95),
  causa: W(4, "causa", 0.25), grupo: W(4, "grupo", 0.45), liberó: W(4, "liberó", 0.7), tiempo4: W(4, "tiempo", 0.95),
  alternativas: W(5, "alternativas", 0.2), pedirlas: W(5, "pedirlas", 0.4), alquilar: W(5, "alquilar", 0.65), cajas: W(5, "cajas", 0.95),
  trampa: W(6, "trampa", 0.2),
  no: W(7, "No", 0.03), beneficio: W(7, "beneficio", 0.25), gratis: W(7, "gratis", 0.45), caen: W(7, "caen", 0.6), cuesta: W(7, "cuesta", 0.78), resuelve: W(7, "resuelve", 0.95),
  feli: W(8, "Felicidades", 0.05), correctiva: W(8, "correctiva", 0.95),
  termine: W(9, "termine", 0.3), liberan: W(9, "liberan", 0.65), necesite: W(9, "necesite", 0.95),
  sirve: W(10, "sirve", 0.1), donde: W(10, "donde", 0.55), cuando: W(10, "cuando", 0.8),
  ahora: W(11, "Ahora", 0.05), recurso: W(11, "recurso", 0.35), harias: W(11, "harías", 0.95),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, las cajas gratis", b: "No, costo y beneficio", gana: "b", y: 1000, pregunta: "¿Lo más barato es siempre lo mejor?" };
const GOLPES = [{ t: M.cinco1, f: 0.45 }, { t: M.llegaron, f: 0.4 }, { t: M.disponibles, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.caen, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "control", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(8) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

function Mesa({ x, y, p = 1, falta = false, esc = 1, dy = 0, giro = 0 }) {
  if (p <= 0) return null;
  const c = falta ? "transparent" : "#C9A27A";
  const b = falta ? `6px dashed ${ROJO3}` : `7px solid ${TINTA}`;
  return (
    <div style={{ position: "absolute", left: x - 80 * esc, top: y + dy, width: 160 * esc, height: 120 * esc, transform: `scale(${rebote(Math.min(1, p))}) rotate(${giro}deg)`, opacity: Math.min(1, p * 3) }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 34 * esc, background: c, border: b, borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 18 * esc, top: 30 * esc, width: 18 * esc, height: 86 * esc, background: c, border: b }} />
      <div style={{ position: "absolute", right: 18 * esc, top: 30 * esc, width: 18 * esc, height: 86 * esc, background: c, border: b }} />
    </div>
  );
}
const POS = Array.from({ length: 10 }, (_, k) => [180 + (k % 5) * 180, 420 + Math.floor(k / 5) * 220]);

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={200} ic="📅" txt="la feria es mañana" p={rampa(t, M.manana - 0.3, 0.3)} tam={50} fondo="#FFF0C8" giro={-1} />
      {POS.map(([x, y], k) => <Mesa key={k} x={x} y={y} p={rampa(t, 0.1 + k * 0.06, 0.3)} falta={k >= 5 && t > M.cinco1 - 0.3} />)}
      <Cifra x={540} y={960} txt="−5 mesas" p={rampa(t, M.cinco1 - 0.2, 0.3)} tam={110} color={ROJO3} />
      <Chip x={540} y={1150} ic="📋" txt="asignadas… y no llegaron" p={rampa(t, M.asignadas - 0.3, 0.3)} tam={44} fondo="#FFE1D8" giro={1} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={380} semilla={PIA.semilla} cara={t > M.cinco1 ? "triste" : "tranquila"} salto={40 * pulso(t, M.cinco1, 0.4)} />
    </EscenaV3>
  );
}

const ALT = [["🔁", "pedirlas de nuevo", "pedirlas"], ["💰", "alquilar 5", "alquilar"], ["📦", "usar cajas", "cajas"]];
function Control({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(5) - 0.2, b: S(5) + 0.6, s: 1.04, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8);
  const cmp = rampa(t, M.compara3 - 0.3, 0.4) * (1 - rampa(t, M.causa - 0.5, 0.3));
  const cau = rampa(t, M.causa - 0.3, 0.4) * (1 - rampa(t, M.alternativas - 0.5, 0.3));
  const alt = rampa(t, M.alternativas - 0.3, 0.4) * (1 - rampa(t, M.no - 0.3, 0.3));
  const cb = rampa(t, M.beneficio - 0.3, 0.4);
  const cae = rampa(t, M.caen - 0.2, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {cmp > 0 && <div style={{ opacity: Math.min(1, cmp * 3) }}>
        <Chip x={290} y={330} ic="📗" txt="planificado" p={cmp} tam={44} fondo="#DDF5E6" giro={-2} />
        <Chip x={790} y={330} ic="📍" txt="real" p={rampa(t, M.real - 0.3, 0.3)} tam={44} fondo="#FFFDF6" giro={2} />
        <Cifra x={290} y={540} txt="10" p={rampa(t, M.diez - 0.2, 0.3)} tam={170} color={VERDE3} />
        <Cifra x={790} y={540} txt="5" p={rampa(t, M.disponibles - 0.4, 0.3)} tam={170} color={ROJO3} />
        {[0, 1, 2, 3, 4].map((k) => <Mesa key={k} x={790} y={760 + k * 70} esc={0.6} p={rampa(t, M.disponibles - 0.3 + k * 0.05, 0.3)} />)}
        {Array.from({ length: 10 }, (_, k) => <Mesa key={k} x={220 + (k % 2) * 140} y={760 + Math.floor(k / 2) * 70} esc={0.6} p={rampa(t, M.diez - 0.2 + k * 0.04, 0.3)} />)}
      </div>}
      {cau > 0 && <>
        <Chip x={540} y={200} ic="🔍" txt="causa" p={cau} tam={54} fondo="#FFF0C8" giro={-1} />
        {[0, 1, 2, 3, 4].map((k) => <Mesa key={k} x={720 + (k % 2) * 170} y={460 + Math.floor(k / 2) * 160} esc={0.9} p={cau} />)}
        <Actor esp={CARMEN.esp} x={330} y={1000} t={t} alto={300} semilla={CARMEN.semilla} op={cau} cara="tranquila" />
        <Chip x={540} y={1100} ic="⏰" txt="otro grupo no las liberó a tiempo" p={rampa(t, M.liberó - 0.4, 0.3)} op={cau} tam={38} fondo="#FFE1D8" giro={1} />
      </>}
      {ALT.map(([ic, txt, w], k) => <Tablon key={k} x={540} y={220 + k * 220} w={640} h={170} txt={`${ic} ${txt}`} tam={50} p={rampa(t, M[w] - 0.3, 0.4) * alt} alto={500} color={["#DDE3FF", "#FFF0C8", "#FFE1D8"][k]} giro={[-1, 1, -1][k]} />)}
      {cb > 0 && t > RETO.t0 + RETO_S && <>
        <Chip x={540} y={170} ic="⚖️" txt="costo vs. beneficio" p={cb} tam={50} fondo="#FFFDF6" giro={-1} />
        <div style={{ position: "absolute", left: 110, top: 320, width: 400, height: 520, background: "#FFE1D8", border: `8px solid ${TINTA}`, borderRadius: 24, opacity: rampa(t, M.gratis - 0.4, 0.3) }}>
          <div style={{ textAlign: "center", fontSize: 120, marginTop: 10, transform: `rotate(${50 * sale(cae)}deg) translateY(${80 * sale(cae)}px)` }}>📦</div>
          <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA }}>gratis</div>
          <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: ROJO3, opacity: cae }}>💥 se caen</div>
        </div>
        <div style={{ position: "absolute", left: 570, top: 320, width: 400, height: 520, background: "#DDF5E6", border: `8px solid ${TINTA}`, borderRadius: 24, opacity: rampa(t, M.cuesta - 0.4, 0.3),
          boxShadow: rampa(t, M.resuelve - 0.3, 0.3) > 0 ? `0 0 0 10px ${VERDE3}` : "none" }}>
          <div style={{ textAlign: "center", fontSize: 120, marginTop: 10 }}>🪑</div>
          <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA }}>alquilar: $</div>
          <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: VERDE3, opacity: rampa(t, M.resuelve - 0.3, 0.3) }}>✅ resuelve</div>
        </div>
      </>}
      <Actor esp={PIA.esp} x={enReto ? 140 : 300} y={1700} t={t} alto={340} semilla={PIA.semilla} op={enReto ? 0.5 : 1}
        cara={t > M.no && t < E(7) ? "guino" : t > M.disponibles && t < M.alternativas ? "triste" : "feliz"} bi={-90 * pulso(t, M.compara3 - 0.2, 1)} bd={-90 * pulso(t, M.alternativas - 0.2, 1.2)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const lib = sale(rampa(t, M.liberan - 0.4, 1));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="SOLICITUD" nombre="de cambio, con acción correctiva" x={540} y={260} tam={130} ancho={42} />
      <Hoja x={540} y={480} w={560} h={300} titulo="📝 alquilar 5 mesas" t={t} p={rampa(t, M.feli + 0.2, 0.4)} sello={rampa(t, M.correctiva - 0.3, 0.4)} selloTxt="CORRECTIVA" giro={-1} filas={[]} />
      {rampa(t, M.termine - 0.3, 0.3) > 0 && <>
        <Chip x={540} y={880} ic="🏁" txt="al terminar: se liberan" p={rampa(t, M.termine - 0.3, 0.3)} tam={44} fondo="#DDF5E6" giro={1} />
        {[0, 1, 2, 3, 4].map((k) => <Mesa key={k} x={lerp(220 + k * 160, 1300, lib * (0.6 + k * 0.1))} y={1000} esc={0.7} p={1} />)}
      </>}
      <Chispas x={540} y={260} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={340} semilla={PIA.semilla} cara="estrellas"
        salto={110 * pulso(t, M.feli, 0.6)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25)} bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 860 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={300} y={250} ic="📍" txt="donde se necesitan" p={rampa(t, M.donde - 0.4, 0.3)} tam={42} fondo="#DDF5E6" giro={-2} />
      <Chip x={780} y={360} ic="⏰" txt="cuando se necesitan" p={rampa(t, M.cuando - 0.4, 0.3)} tam={42} fondo="#DDF5E6" giro={2} />
      {POS.map(([x, y], k) => <Mesa key={k} x={x} y={y + 160} p={rampa(t, S(10) + k * 0.08, 0.3)} />)}
      <Actor esp={PIA.esp} x={540} y={1680} t={t} alto={400} semilla={PIA.semilla} cara="feliz" salto={40 * pulso(t, M.cuando, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={190} w={820} h={180} txt="🪑 ¿qué podría faltar?" tam={52} p={rampa(t, S(11) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Hoja x={540} y={440} w={680} h={440} titulo="mi recurso físico" t={t} p={rampa(t, M.recurso - 0.4, 0.4)} giro={1} filas={[
        { ic: "📦", txt: "qué falta: ______", t0: M.recurso, tam: 46, y: 140 },
        { ic: "🔧", txt: "qué haría: ______", t0: M.harias - 0.4, tam: 46, y: 240 },
      ]} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={400} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "control") return <Control t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
POS.forEach((_, k) => k % 2 === 0 && fx(0.1 + k * 0.06, "el-madera-cae", 0.12)); fx(M.manana - 0.3, "pop-suave", 0.2); fx(M.cinco1 - 0.2, "el-hueco", 0.28); fx(M.asignadas - 0.3, "el-papel", 0.2);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.diez - 0.2, "pop-suave", 0.22); fx(M.disponibles - 0.4, "golpe", 0.22);
fx(M.causa - 0.3, "el-whoosh", 0.24); fx(M.liberó - 0.4, "el-reloj-alarma", 0.14);
ALT.forEach(([, , w]) => fx(M[w] - 0.3, "el-madera-cae", 0.2));
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.beneficio - 0.3, "pop-suave", 0.2); fx(M.gratis - 0.4, "pop-suave", 0.2); fx(M.caen - 0.2, "el-caja-pesada", 0.26); fx(M.cuesta - 0.4, "monedas", 0.2); fx(M.resuelve - 0.3, "el-correcto", 0.26);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.correctiva - 0.3, "sello", 0.3);
fx(M.termine - 0.3, "pop-suave", 0.2); fx(M.liberan - 0.4, "desliza", 0.22);
fx(S(10) - 0.3, "el-whoosh", 0.3); fx(M.donde - 0.4, "pop-suave", 0.2); fx(M.cuando - 0.4, "el-correcto", 0.22);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.recurso - 0.4, "el-papel", 0.22);

const CLAVE = /^(mañana,?|cinco|llegaron\.?|real:?|diez|disponibles\.?|causa:?|liberó|alternativas:?|No\.?|beneficio:?|caen\.?|resuelve\.?|Felicidades:?|correctiva\.?|liberan|necesitan\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP63F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp63f-recursos.mp3", golpes: GOLPES, reto: RETO });
