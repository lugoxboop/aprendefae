/*
 * Gestión de Proyectos · GP-53 «Implementar la respuesta a los riesgos», formato «Felicidades» (gp53f).
 * Una idea: una respuesta escrita en el registro no protege si nadie la ejecuta; el dueño del riesgo la lleva a cabo
 *   (el director lo apoya). Salidas: solicitudes de cambio y actualizaciones de documentos.
 * Fuente: PMBOK 6.ª ed., Parte 1, 11.6 Implementar la Respuesta a los Riesgos (11.6.3.1 solicitudes de cambio).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Hoja, Chispas, Logro, Flecha, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  mantenimiento: W(1, "mantenimiento", 0.35), mes1: W(1, "mes", 0.5), pasaron: W(1, "Pasaron", 0.65), nadie: W(1, "nadie", 0.85),
  protege: W(2, "protege", 0.9),
  busca: W(3, "busca", 0.2), dueno: W(3, "dueño", 0.5), ramon3: W(3, "Ramón", 0.95),
  recuerda: W(4, "recuerda", 0.2), revisar: W(4, "revisar", 0.6), mes4: W(4, "mes", 0.95),
  tareas: W(5, "tareas", 0.2), ayuda: W(5, "ayuda", 0.4), viernes5: W(5, "viernes", 0.92),
  viernes6: W(6, "viernes", 0.05), pieza: W(6, "pieza", 0.4), gastada: W(6, "gastada", 0.5), andando: W(6, "andando", 0.95),
  trampa: W(7, "trampa", 0.15),
  no: W(8, "No", 0.03), ejecuta: W(8, "ejecuta", 0.5), tenerla: W(8, "tenerla", 0.95),
  feli: W(9, "Felicidades", 0.05), riesgos9: W(9, "riesgos", 0.95),
  solicitudes: W(10, "solicitudes", 0.35), cronograma: W(10, "cronograma", 0.75), costos: W(10, "costos", 0.95),
  sirve: W(11, "sirve", 0.1), cumplen: W(11, "cumplen", 0.85),
  ahora: W(12, "Ahora", 0.05), riesgo12: W(12, "riesgo", 0.45), dueno12: W(12, "dueño", 0.7), hara: W(12, "hará", 0.95),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, ya está escrita", b: "No, hay que ejecutarla", gana: "b", y: 1000, pregunta: "¿Basta con escribirla en el registro de riesgos?" };
const GOLPES = [{ t: M.nadie, f: 0.4 }, { t: M.protege, f: 0.45 }, { t: M.dueno, f: 0.4 }, { t: M.pieza, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "dueno", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

/* horno viejo: polvo y telarañas cuando nadie lo cuida; fuego y brillo cuando ya funciona */
function HornoViejo({ x, y, t, polvo = 0, bien = 0, temblor = 0, esc = 1 }) {
  const tb = temblor * 6 * Math.sin(t * 40);
  return (
    <div style={{ position: "absolute", left: x - 190 * esc + tb, top: y - 190 * esc, width: 380 * esc, height: 400 * esc }}>
      <div style={{ position: "absolute", inset: 0, background: `rgb(${190 - 40 * polvo},${150 - 30 * polvo},${110 - 20 * polvo})`, border: `9px solid ${TINTA}`, borderRadius: 28,
        boxShadow: bien ? `0 0 ${70 * bien}px ${22 * bien}px rgba(255,190,90,${0.6 * bien})` : "none" }} />
      <div style={{ position: "absolute", left: "14%", top: "16%", width: "72%", height: "52%", background: `rgba(255,${140 + 60 * (1 - bien)},70,${0.25 + 0.6 * bien})`, border: `8px solid ${TINTA}`, borderRadius: 16 }} />
      {bien > 0.3 && <div style={{ position: "absolute", left: "38%", top: "26%", fontSize: 90 * esc, opacity: bien }}>🔥</div>}
      {polvo > 0 && <div style={{ position: "absolute", right: -30, top: -40, fontSize: 110 * esc, opacity: polvo }}>🕸️</div>}
      {polvo > 0 && <div style={{ position: "absolute", left: -20, bottom: 20, fontSize: 70 * esc, opacity: polvo * 0.8 }}>💨</div>}
      <div style={{ position: "absolute", left: 0, right: 0, top: "74%", textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 38 * esc, color: TINTA }}>horno viejo</div>
    </div>
  );
}

function Mes({ x, y, txt, p, mal }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 110, top: y, width: 220, height: 200, transform: `scale(${rebote(Math.min(1, p))}) rotate(${mal ? -3 : 2}deg)`, background: "#FFFDF6", border: `7px solid ${TINTA}`, borderRadius: 18, boxShadow: "10px 14px 0 rgba(60,35,15,.2)" }}>
      <div style={{ height: 52, background: ROJO3, borderBottom: `6px solid ${TINTA}`, borderRadius: "10px 10px 0 0" }} />
      <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, marginTop: 8 }}>{txt}</div>
      {mal && <div style={{ position: "absolute", left: 50, top: 60, fontSize: 100, opacity: Math.min(1, p * 2) }}>❌</div>}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const polvo = rampa(t, M.pasaron, 1.2);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={140} w={640} h={300} titulo="⚠️ registro de riesgos" t={t} p={rampa(t, 0.05, 0.4)} giro={-1}
        filas={[{ ic: "🔧", txt: "mantenimiento cada mes", t0: M.mantenimiento - 0.2, tam: 46, y: 140 }]} />
      <Mes x={260} y={500} txt="mes 1" p={rampa(t, M.pasaron - 0.2, 0.3)} mal />
      <Mes x={820} y={500} txt="mes 2" p={rampa(t, M.pasaron + 0.25, 0.3)} mal />
      <HornoViejo x={540} y={760} t={t} polvo={polvo} temblor={pulso(t, M.nadie, 0.5)} esc={0.9} />
      <Rotulo x={540} y={1150} txt="📄 plan sin hacer = no protege" p={rampa(t, M.protege - 0.6, 0.35)} tam={50} fondo="#FFE1D8" giro={-1} />
      <Actor esp={PIA.esp} x={270} y={1700} t={t} alto={320} semilla={PIA.semilla} cara={t > M.nadie ? "triste" : "tranquila"} bd={-90 * pulso(t, 0.1, 1.2)} />
      <Actor esp={RAMON.esp} x={880} y={1660} t={t} alto={380} semilla={RAMON.semilla} cara="tranquila" />
    </EscenaV3>
  );
}

const TAREAS = [["🧹", "barrer", 180, 520], ["🛒", "comprar", 860, 500], ["🧾", "cuentas", 200, 660], ["📦", "pedidos", 870, 650]];
function Dueno({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.06, x: 540, y: 860 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  const f5 = rampa(t, M.tareas - 0.3, 0.4) * (1 - rampa(t, M.viernes6 - 0.6, 0.3));
  const arregla = rampa(t, M.pieza - 0.2, 0.6);
  const f6 = rampa(t, M.viernes6 - 0.4, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={200} ic="👑" txt="dueño del riesgo: Ramón" p={rampa(t, M.dueno - 0.3, 0.3)} tam={48} fondo="#FFF0C8" marca={MANGO} giro={-1} />
      <Chip x={540} y={330} ic="🔧" txt="revisar el horno cada mes" p={rampa(t, M.revisar - 0.3, 0.3) * (1 - rampa(t, M.no - 0.2, 0.3))} tam={44} fondo="#FFFDF6" giro={1} />
      {TAREAS.map(([ic, txt, x, y], k) => <Chip key={k} x={x} y={y} ic={ic} txt={txt} p={rampa(t, M.tareas - 0.3 + k * 0.12, 0.3)} op={f5} tam={40} fondo="#FFE1D8" giro={[-4, 3, 2, -3][k]} />)}
      <Tablon x={540} y={440} w={420} h={170} txt="📅 viernes: 🔧" tam={56} p={rampa(t, M.viernes5 - 0.3, 0.4)} alto={500} color="#DDF5E6" marca={VERDE3} giro={-1} />
      {f6 > 0 && <>
        <HornoViejo x={540} y={860} t={t} polvo={1 - sale(arregla)} bien={sale(rampa(t, M.andando - 0.6, 0.6))} esc={0.8} />
        <div style={{ position: "absolute", left: lerp(820, 600, sale(arregla)), top: lerp(700, 860, sale(arregla)), fontSize: 90, transform: `rotate(${360 * sale(arregla)}deg)`, opacity: f6 }}>🔩</div>
        <Chip x={540} y={1130} ic="✅" txt="el horno sigue andando" p={rampa(t, M.andando - 0.4, 0.3) * (enReto ? 0 : 1)} tam={44} fondo="#DDF5E6" marca={VERDE3} giro={1} />
      </>}
      <Rotulo x={540} y={340} txt="✍️ sin hacer = como no tenerla" p={rampa(t, M.ejecuta - 0.5, 0.35)} tam={46} fondo="#FFE1D8" giro={-1} />
      <Actor esp={PIA.esp} x={enReto ? 150 : 250} y={1700} t={t} alto={300} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"} op={enReto ? 0.5 : 1} bd={-90 * pulso(t, M.busca - 0.2, 1.2)} />
      <Actor esp={RAMON.esp} x={enReto ? 930 : 790} y={1660} t={t} alto={380} semilla={RAMON.semilla} op={enReto ? 0.5 : 1}
        cara={t > M.andando ? "estrellas" : t > M.tareas && t < M.ayuda ? "triste" : "tranquila"} bi={-90 * pulso(t, M.pieza - 0.3, 0.8)} salto={50 * pulso(t, M.andando, 0.5)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <HornoViejo x={540} y={380} t={t} bien={1} esc={0.75} />
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="IMPLEMENTAR" nombre="la respuesta a los riesgos" x={540} y={720} tam={130} ancho={44} />
      <Chip x={540} y={980} ic="📝" txt="solicitudes de cambio" p={rampa(t, M.solicitudes - 0.3, 0.3)} tam={44} fondo="#DDE3FF" marca={AZUL3} giro={-1} />
      <Chip x={300} y={1120} ic="📅" txt="cronograma" p={rampa(t, M.cronograma - 0.3, 0.3)} tam={40} fondo="#FFFDF6" giro={-3} />
      <Chip x={780} y={1120} ic="💰" txt="costos" p={rampa(t, M.costos - 0.3, 0.3)} tam={40} fondo="#FFFDF6" giro={3} />
      <Chispas x={540} y={400} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={PIA.esp} x={300} y={1700} t={t} alto={320} semilla={PIA.semilla} cara="estrellas"
        salto={110 * pulso(t, M.feli, 0.6)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25)} bi={-90 * luz} bd={-90 * luz} />
      <Actor esp={RAMON.esp} x={790} y={1660} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.3, 0.5)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const pl = rampa(t, M.sirve + 0.2, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={240} w={620} h={420} titulo="⚠️ respuestas" t={t} p={pl} giro={-1} filas={[
        { ic: "✅", txt: "horno: revisado", t0: M.sirve + 0.5, tam: 46, y: 140 },
        { ic: "✅", txt: "lluvia: toldo", t0: M.sirve + 0.9, tam: 46, y: 230 },
        { ic: "✅", txt: "caja: respaldo", t0: M.sirve + 1.3, tam: 46, y: 320 },
      ]} />
      <Rotulo x={540} y={820} txt="🛡️ se cumplen de verdad" p={rampa(t, M.cumplen - 0.6, 0.35)} tam={56} fondo="#DDF5E6" giro={-1} />
      <Actor esp={PIA.esp} x={300} y={1680} t={t} alto={360} semilla={PIA.semilla} cara="feliz" />
      <Actor esp={RAMON.esp} x={780} y={1640} t={t} alto={420} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, M.cumplen - 0.3, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={180} txt="⚡ tu riesgo, en acción" tam={52} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Hoja x={540} y={460} w={700} h={520} titulo="📝 mi respuesta" t={t} p={rampa(t, M.riesgo12 - 0.5, 0.4)} giro={1} filas={[
        { ic: "⚠️", txt: "riesgo: ______", t0: M.riesgo12, tam: 48, y: 140 },
        { ic: "👑", txt: "dueño: ______", t0: M.dueno12, tam: 48, y: 240 },
        { ic: "🔧", txt: "qué hará: ______", t0: M.hara - 0.2, tam: 48, y: 340 },
      ]} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={400} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "dueno") return <Dueno t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-papel", 0.26); fx(M.mantenimiento - 0.2, "el-marcador", 0.2); fx(M.pasaron - 0.2, "el-hueco", 0.22); fx(M.pasaron + 0.25, "el-hueco", 0.22);
fx(M.nadie, "viento", 0.16); fx(M.protege - 0.6, "golpe", 0.24);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.dueno - 0.3, "pop-suave", 0.22); fx(M.revisar - 0.3, "pop-suave", 0.2);
TAREAS.forEach((_, k) => fx(M.tareas - 0.3 + k * 0.12, "pop-suave", 0.16)); fx(M.viernes5 - 0.3, "el-madera-cae", 0.24);
fx(M.pieza - 0.2, "el-esfuerzo-crujido", 0.24); fx(M.pieza + 0.3, "toc", 0.22); fx(M.andando - 0.6, "el-horno", 0.24); fx(M.andando - 0.4, "el-correcto", 0.26);
fx(M.trampa - 0.15, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.ejecuta - 0.5, "golpe", 0.2);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.solicitudes - 0.3, "el-papel", 0.22); fx(M.cronograma - 0.3, "pop-suave", 0.2); fx(M.costos - 0.3, "monedas", 0.18);
fx(S(11) - 0.3, "el-whoosh", 0.3); [0.5, 0.9, 1.3].forEach((d) => fx(M.sirve + d, "el-marcador", 0.18)); fx(M.cumplen - 0.6, "el-correcto", 0.24);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.riesgo12 - 0.5, "el-papel", 0.22);

const CLAVE = /^(mantenimiento|nadie|protege|dueño|Ramón\.?|viernes\.?|pieza|andando\.?|No\.?|ejecuta,?|Felicidades:?|implementado|cambio,?|cumplen)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP53F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp53f-implementar.mp3", golpes: GOLPES, reto: RETO });
