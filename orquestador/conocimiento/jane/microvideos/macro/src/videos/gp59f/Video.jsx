/*
 * Gestión de Proyectos · GP-59 «Controlar el alcance», formato «Felicidades» (gp59f).
 * Una idea: comparar lo pedido con la línea base del alcance, medir la desviación y buscar la causa; los cambios no se
 *   rechazan todos: se registran como solicitudes de cambio y se deciden en el control integrado de cambios. Así se
 *   evita la corrupción del alcance (crecer sin ajustar tiempo, costo ni recursos).
 * Fuente: PMBOK 6.ª ed., Parte 1, 5.6 Controlar el Alcance (5.6.2.1 análisis de variación y de tendencias;
 *   5.6.3.2 solicitudes de cambio; definición de corrupción del alcance en la introducción del cap. 5).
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
  puesto: W(1, "puesto", 0.25), otro: W(1, "otro", 0.5), musica: W(1, "música", 0.85),
  tiempo2: W(2, "tiempo", 0.4), presupuesto: W(2, "presupuesto", 0.9),
  compara: W(3, "compara", 0.15), base: W(3, "base", 0.55), estaba: W(3, "estaba", 0.95),
  mide: W(4, "mide", 0.12), tres: W(4, "tres", 0.4), dinero: W(4, "dinero", 0.95),
  causa: W(5, "causa", 0.2), directamente: W(5, "directamente", 0.75), equipo5: W(5, "equipo", 0.95),
  trampa: W(6, "trampa", 0.2),
  no: W(7, "No", 0.03), pasan: W(7, "pasan", 0.2), solicitud: W(7, "solicitud", 0.5), integrado: W(7, "integrado", 0.85),
  feli: W(8, "Felicidades", 0.1), alcance8: W(8, "alcance", 0.95),
  corrupcion: W(9, "corrupción", 0.25), crezca: W(9, "crezca", 0.5), recursos9: W(9, "recursos", 0.95),
  sirve: W(10, "sirve", 0.1), decide: W(10, "decide", 0.9),
  ahora: W(11, "Ahora", 0.05), crecio: W(11, "creció", 0.4), frenado: W(11, "frenado", 0.95),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, no a todo", b: "No, se decide cada cambio", gana: "b", y: 1000, pregunta: "¿Pía debe decir que no a todo?" };
const GOLPES = [{ t: M.musica, f: 0.45 }, { t: M.presupuesto, f: 0.4 }, { t: M.estaba, f: 0.4 }, { t: M.tres, f: 0.35 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "control", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(8) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const TITO = { esp: "panda", semilla: 4 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const NUEVOS = [["⛺", "+1 puesto", "puesto"], ["⛺", "+1 puesto", "otro"], ["🎸", "música en vivo", "musica"]];

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const peso = NUEVOS.reduce((a, [, , w]) => a + rampa(t, M[w] - 0.3, 0.4), 0);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {NUEVOS.map(([ic, txt, w], k) => <Chip key={k} x={540 + [-150, 150, 0][k]} y={820 - k * 110} ic={ic} txt={txt} p={rampa(t, M[w] - 0.3, 0.35)} tam={50} fondo="#FFFDF6" giro={[-6, 5, -3][k] + 3 * Math.sin(t * 3 + k)} />)}
      <div style={{ position: "absolute", left: 240, top: 900 + 12 * peso, width: 600, height: 50, background: "#C9A27A", border: `8px solid ${TINTA}`, borderRadius: 14, transform: `rotate(${3 * Math.sin(t * 6) * peso / 3}deg)` }} />
      <div style={{ position: "absolute", left: 300, top: 960, fontSize: 90 }}>🛞</div>
      <div style={{ position: "absolute", left: 660, top: 960, fontSize: 90 }}>🛞</div>
      <Chip x={300} y={1180} ic="⏱️" txt="mismo tiempo" p={rampa(t, M.tiempo2 - 0.3, 0.3)} tam={44} fondo="#FFE1D8" giro={-2} />
      <Chip x={780} y={1180} ic="💰" txt="mismo dinero" p={rampa(t, M.presupuesto - 0.3, 0.3)} tam={44} fondo="#FFE1D8" giro={2} />
      <Actor esp={TITO.esp} x={170} y={1660} t={t} alto={380} semilla={TITO.semilla} cara="feliz" bd={-90 * pulso(t, M.puesto - 0.3, 1)} />
      <Actor esp={PIA.esp} x={880} y={1700} t={t} alto={340} semilla={PIA.semilla} cara={peso > 2 ? "triste" : "tranquila"} salto={30 * pulso(t, M.musica, 0.4)} />
    </EscenaV3>
  );
}

function Control({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(5) - 0.2, b: S(5) + 0.6, s: 1.04, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8);
  const linea = rampa(t, M.compara - 0.3, 0.4) * (1 - rampa(t, M.causa - 0.5, 0.3));
  const causa = rampa(t, M.causa - 0.3, 0.4) * (1 - rampa(t, M.no - 0.3, 0.3));
  const sol = rampa(t, M.pasan - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={140} w={700} h={470} titulo="📏 línea base del alcance" t={t} p={linea} giro={-1} filas={[
        { ic: "✅", txt: "1 puesto de pan", t0: M.base - 0.3, tam: 46, y: 140 },
        { ic: "✅", txt: "carrito y toldo", t0: M.base - 0.1, tam: 46, y: 225 },
        { ic: "✅", txt: "caja y empaques", t0: M.base + 0.1, tam: 46, y: 310 },
      ]} />
      {linea > 0 && NUEVOS.map(([ic, txt], k) => <Chip key={k} x={[230, 540, 850][k]} y={720} ic="❌" txt={txt} p={rampa(t, M.estaba - 0.5 + k * 0.15, 0.3)} op={linea} tam={36} fondo="#FFE1D8" marca={ROJO3} giro={[-3, 2, -2][k]} />)}
      {linea > 0 && <>
        <Cifra x={540} y={930} txt="+3 cosas" p={rampa(t, M.tres - 0.3, 0.3) * linea} tam={110} color={ROJO3} />
        <Chip x={540} y={1100} ic="⚖️" txt="+0 tiempo · +0 dinero" p={rampa(t, M.dinero - 0.5, 0.3) * linea} tam={44} fondo="#FFFDF6" giro={1} />
      </>}
      {causa > 0 && <>
        <Chip x={540} y={200} ic="🔍" txt="causa" p={causa} tam={54} fondo="#FFF0C8" giro={-1} />
        {[[180, 460], [540, 400], [900, 460]].map(([x, y], k) => <div key={k} style={{ position: "absolute", left: x - 50, top: y, fontSize: 100, opacity: causa }}>{["🙋", "🙋‍♀️", "🙋‍♂️"][k]}</div>)}
        {[[180, 580], [540, 520], [900, 580]].map(([x, y], k) => <Flecha key={k} x1={x} y1={y} x2={540 + (k - 1) * 60} y2={880} p={rampa(t, M.directamente - 0.4 + k * 0.12, 0.3)} color={ROJO3} curva={-20} grosor={10} />)}
        <Chip x={540} y={940} ic="👥" txt="directo al equipo" p={rampa(t, M.equipo5 - 0.3, 0.3)} op={causa} tam={46} fondo="#FFE1D8" giro={1} />
      </>}
      {sol > 0 && <>
        <Tablon x={540} y={200} w={720} h={170} txt="📝 solicitud de cambio" tam={52} p={rampa(t, M.solicitud - 0.3, 0.4)} alto={500} color="#DDE3FF" giro={-1} />
        <Flecha x1={540} y1={390} x2={540} y2={520} p={rampa(t, M.integrado - 0.5, 0.3)} curva={0} grosor={12} />
        <Tablon x={540} y={540} w={760} h={190} txt="⚖️ control integrado de cambios" tam={44} p={rampa(t, M.integrado - 0.3, 0.4)} alto={500} color="#DDF5E6" marca={VERDE3} giro={1} />
        <Chip x={540} y={130} ic="🔄" txt="los cambios pasan" p={rampa(t, M.pasan - 0.3, 0.3)} tam={40} fondo="#FFFDF6" giro={2} />
      </>}
      <Actor esp={RAMON.esp} x={enReto ? 950 : 860} y={1660} t={t} alto={360} semilla={RAMON.semilla} op={(enReto ? 0.5 : 1) * causa} cara="triste" />
      <Actor esp={PIA.esp} x={enReto ? 130 : 250} y={1700} t={t} alto={340} semilla={PIA.semilla} op={enReto ? 0.5 : 1}
        cara={t > M.no && t < E(7) ? "guino" : t > M.tres && t < M.causa ? "triste" : "feliz"} bi={-90 * pulso(t, M.compara - 0.2, 1)} bd={-90 * pulso(t, M.mide - 0.2, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const crece = sale(rampa(t, M.crezca - 0.3, 1.2));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="CONTROLAR" nombre="el alcance" x={540} y={260} tam={140} ancho={50} />
      {rampa(t, M.corrupcion - 0.3, 0.3) > 0 && <>
        <div style={{ position: "absolute", left: 540 - 120 - 160 * crece, top: 520 - 120 * crece, width: 240 + 320 * crece, height: 240 + 240 * crece, borderRadius: "48% 52% 46% 54%", background: "rgba(229,72,77,.25)", border: `8px dashed ${ROJO3}` }} />
        <div style={{ position: "absolute", left: 470, top: 570, fontSize: 130 + 60 * crece }}>🦠</div>
        <Chip x={540} y={1040} ic="🚫" txt="corrupción del alcance" p={rampa(t, M.corrupcion - 0.3, 0.3)} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={-1} />
        <Chip x={540} y={1170} ic="⏱️" txt="crece sin ajustar tiempo, costo ni recursos" p={rampa(t, M.crezca - 0.2, 0.3)} tam={32} fondo="#FFFDF6" giro={1} />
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
  const ok = rampa(t, M.decide - 0.5, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={200} w={620} h={420} titulo="📝 +1 puesto" t={t} p={rampa(t, S(10) - 0.2, 0.4)} sello={ok} selloTxt="APROBADO" giro={-1}
        filas={[{ ic: "⏱️", txt: "+2 días", t0: M.sirve + 0.3, tam: 46, y: 140 }, { ic: "💰", txt: "+$80 mil", t0: M.sirve + 0.7, tam: 46, y: 225 }]} />
      <Rotulo x={540} y={760} txt="📈 crece solo cuando se decide" p={rampa(t, M.decide - 0.3, 0.35)} tam={50} fondo="#DDF5E6" giro={-1} />
      <div style={{ position: "absolute", left: 440, top: 880, fontSize: 80 + 70 * sale(ok), opacity: ok }}>⛺</div>
      <Actor esp={PIA.esp} x={540} y={1680} t={t} alto={400} semilla={PIA.semilla} cara={ok > 0.5 ? "feliz" : "tranquila"} salto={40 * pulso(t, M.decide, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={190} w={820} h={180} txt="🦠 algo que creció sin control" tam={46} p={rampa(t, S(11) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Hoja x={540} y={440} w={680} h={440} titulo="📏 mi caso" t={t} p={rampa(t, M.crecio - 0.4, 0.4)} giro={1} filas={[
        { ic: "📈", txt: "qué creció: ______", t0: M.crecio, tam: 46, y: 140 },
        { ic: "🛑", txt: "cómo frenarlo: ____", t0: M.frenado - 0.4, tam: 46, y: 240 },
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
NUEVOS.forEach(([, , w]) => fx(M[w] - 0.3, "el-caja-pesada", 0.2)); fx(M.musica, "el-esfuerzo-crujido", 0.22);
fx(M.tiempo2 - 0.3, "el-tictac", 0.2); fx(M.presupuesto - 0.3, "monedas", 0.18);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.compara - 0.3, "el-papel", 0.24); [0, 0.15, 0.3].forEach((d) => fx(M.estaba - 0.5 + d, "el-hueco", 0.16));
fx(M.tres - 0.3, "golpe", 0.22); fx(M.dinero - 0.5, "pop-suave", 0.2);
fx(M.causa - 0.3, "el-whoosh", 0.24); [0, 0.12, 0.24].forEach((d) => fx(M.directamente - 0.4 + d, "desliza", 0.14)); fx(M.equipo5 - 0.3, "el-hueco", 0.22);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.pasan - 0.3, "pop-suave", 0.2); fx(M.solicitud - 0.3, "el-papel", 0.24); fx(M.integrado - 0.3, "el-madera-cae", 0.26);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.corrupcion - 0.3, "el-hueco", 0.24); fx(M.crezca - 0.2, "sube", 0.18);
fx(S(10) - 0.3, "el-whoosh", 0.3); fx(M.decide - 0.5, "sello", 0.3); fx(M.decide - 0.3, "el-correcto", 0.22);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.crecio - 0.4, "el-papel", 0.22);

const CLAVE = /^(otro\.?|música|presupuesto\.?|base|estaba\.?|tres|causa:?|directamente|No\.?|pasan\.?|solicitud|integrado|Felicidades:?|controlado|corrupción|decide\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP59F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp59f-alcance.mp3", golpes: GOLPES, reto: RETO });
