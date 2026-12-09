/*
 * Gestión de Proyectos · GP-23 «Planificar la gestión del alcance», formato «Felicidades» (gp23f).
 * Una idea: antes de decidir QUÉ entra, se acuerda CÓMO se decidirá: cómo se escribe el enunciado, cómo se arma la
 *   EDT, cómo se aprueba y conserva la línea base y cómo se aceptan los entregables. Qué entra lo dice después el
 *   enunciado del alcance (otro proceso). El plan de gestión de los requisitos es otra salida, aparte.
 * Fuente: PMBOK 6.ª ed., Parte 1, 5.1.3.1 Plan de gestión del alcance (sus cuatro procesos) y 5.1.3.2 Plan de gestión
 *   de los requisitos; 5.3 Definir el Alcance produce el enunciado del alcance.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Hoja, Globo, Flecha, arco, rampa, sale, pulso, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  sombrilla: W(1, "sombrilla", 0.25), nevera: W(1, "nevera", 0.5), decide: W(1, "decide", 0.8),
  acordo: W(2, "acordó", 0.2), alcance2: W(2, "alcance", 0.9),
  escribe: W(3, "escribe", 0.2), enunciado: W(3, "enunciado", 0.5), entra3: W(3, "entra", 0.8), no3: W(3, "no", 0.95),
  partira: W(4, "partirá", 0.3), desglose: W(4, "desglose", 0.85),
  aprueba: W(5, "aprueba", 0.15), conserva: W(5, "conserva", 0.3), base: W(5, "base", 0.45), aceptan: W(5, "aceptan", 0.75), terminados: W(5, "terminados", 0.95),
  trampa: W(6, "trampa", 0.2), nevera6: W(6, "nevera", 0.8),
  no: W(7, "No", 0.03), decide7: W(7, "decide", 0.35), enunciado7: W(7, "enunciado", 0.85),
  feli: W(8, "Felicidades", 0.05),
  aparte: W(9, "aparte", 0.1), requisitos: W(9, "requisitos", 0.9),
  sirve: W(10, "sirve", 0.1), cosita: W(10, "cosita", 0.45), sabes: W(10, "sabes", 0.8),
  ahora: W(11, "Ahora", 0.05), aceptaran: W(11, "aceptarán", 0.5), proyecto11: W(11, "proyecto", 0.9),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, ya lo dice", b: "No, solo el cómo", gana: "b", y: 1000, pregunta: "¿El plan ya dice si la nevera entra?" };
const GOLPES = [{ t: M.nevera, f: 0.45 }, { t: M.acordo, f: 0.4 }, { t: M.desglose, f: 0.4 }, { t: M.aceptan, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "plan", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(8) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

/* el carrito de Pía, con lo que le van colgando */
function Carrito({ x, y, t, sombrilla = 0, nevera = 0, esc = 1 }) {
  const { x: sx, y: sy } = arco(sale(sombrilla), 860, 300, x - 60, y - 330, 200, 20);
  const { x: nx, y: ny } = arco(sale(nevera), 160, 320, x + 110, y - 120, 220, -16);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, transform: `scale(${esc})`, transformOrigin: `${x}px ${y}px` }}>
      <div style={{ position: "absolute", left: x - 260, top: y - 40, width: 520, height: 30, borderRadius: "50%", background: "rgba(60,35,15,.22)" }} />
      <div style={{ position: "absolute", left: x - 230, top: y - 260, width: 460, height: 220, background: "#F2D9A6", border: `9px solid ${TINTA}`, borderRadius: 22 }} />
      <div style={{ position: "absolute", left: x - 230, top: y - 290, width: 460, height: 60, background: ROJO3, border: `9px solid ${TINTA}`, borderRadius: 14, backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,.55) 0 40px, transparent 40px 80px)" }} />
      <div style={{ position: "absolute", left: x - 150, top: y - 200, fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: TINTA }}>🍞 Pía</div>
      {[-150, 150].map((d) => <div key={d} style={{ position: "absolute", left: x + d - 50, top: y - 70, width: 100, height: 100, borderRadius: "50%", background: "#5A4636", border: `9px solid ${TINTA}`, transform: `rotate(${t * 40}deg)` }} />)}
      {sombrilla > 0 && <div style={{ position: "absolute", left: sx - 110, top: sy - 110, fontSize: 220 }}>☂️</div>}
      {nevera > 0 && <div style={{ position: "absolute", left: nx - 80, top: ny - 100, fontSize: 170 }}>🧊</div>}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={760} y={240} w={500} txt="«¡ponle una sombrilla!»" p={rampa(t, M.sombrilla - 0.9, 0.3) * (1 - rampa(t, M.alcance2 - 0.8, 0.3))} cx={880} tam={42} />
      <Globo x={300} y={250} w={440} txt="«¡y una nevera!»" p={rampa(t, M.nevera - 0.6, 0.3) * (1 - rampa(t, M.alcance2 - 0.8, 0.3))} cx={190} tam={42} />
      <Carrito x={540} y={1160} t={t} sombrilla={rampa(t, M.sombrilla - 0.3, 0.6)} nevera={rampa(t, M.nevera - 0.2, 0.6)} />
      <Rotulo x={540} y={560} txt="❓ ¿quién decide qué entra?" p={rampa(t, M.decide - 0.4, 0.35)} tam={54} fondo="#FFF0C8" giro={-2} />
      <Chip x={540} y={330} ic="📘" txt="reglas del alcance: ninguna" p={rampa(t, M.alcance2 - 0.5, 0.35)} tam={46} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Actor esp={CARMEN.esp} x={880} y={1640} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" bi={-90 * pulso(t, M.sombrilla - 0.9, 1)} />
      <Actor esp={RAMON.esp} x={190} y={1640} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" bd={-90 * pulso(t, M.nevera - 0.6, 1)} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={300} semilla={PIA.semilla} cara={t > M.decide - 0.4 ? "triste" : "tranquila"} />
    </EscenaV3>
  );
}

/* zona de abajo: cambia con cada línea */
function Zona({ t }) {
  const f3 = rampa(t, M.entra3 - 0.4, 0.35) * (1 - rampa(t, M.partira - 0.5, 0.3));
  const f4 = rampa(t, M.partira - 0.2, 0.4) * (1 - rampa(t, M.aprueba - 0.5, 0.3));
  const f5 = rampa(t, M.base - 0.4, 0.35) * (1 - rampa(t, M.trampa - 0.4, 0.3));
  const hijos = [{ x: 260, txt: "🧺 masa" }, { x: 540, txt: "🔥 horno" }, { x: 820, txt: "🛒 venta" }];
  return (
    <>
      <Chip x={330} y={760} ic="✅" txt="entra" p={f3} tam={58} fondo="#DDF5E6" marca={VERDE3} giro={-3} />
      <Chip x={750} y={760} ic="❌" txt="no entra" p={rampa(t, M.no3 - 0.3, 0.35) * f3} tam={58} fondo="#FFE1D8" marca={ROJO3} giro={3} />
      {f4 > 0 && <>
        <Chip x={540} y={700} ic="🛒" txt="feria" p={f4} tam={50} fondo="#FFF0C8" />
        {hijos.map((h, k) => <Flecha key={k} x1={540} y1={740} x2={h.x} y2={860} p={rampa(t, M.partira + 0.2 + k * 0.15, 0.4) * f4} curva={0} grosor={8} />)}
        {hijos.map((h, k) => <Chip key={"c" + k} x={h.x} y={920} txt={h.txt} p={rampa(t, M.desglose - 0.4 + k * 0.15, 0.3) * f4} tam={42} fondo="#FFFDF6" giro={[-2, 1, 2][k]} />)}
      </>}
      <Chip x={540} y={760} ic="🔒" txt="línea base" p={f5} tam={52} fondo="#DDE3FF" marca={AZUL3} giro={-2} />
      <Chip x={540} y={900} ic="✍️" txt="entregable aceptado" p={rampa(t, M.terminados - 0.5, 0.35) * f5} tam={46} fondo="#DDF5E6" marca={VERDE3} giro={2} />
    </>
  );
}

function PlanPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(5) - 0.2, b: S(5) + 0.6, s: 1.04, x: 560, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8);
  const filas = [
    { ic: "✍️", txt: "cómo se escribe el enunciado", t0: M.escribe - 0.2, y: 140, tam: 46 },
    { ic: "🧩", txt: "cómo se parte el trabajo (EDT)", t0: M.partira - 0.3, y: 220, tam: 46 },
    { ic: "🔒", txt: "cómo se aprueba la línea base", t0: M.aprueba - 0.3, y: 300, tam: 46 },
    { ic: "✅", txt: "cómo se aceptan los entregables", t0: M.aceptan - 0.3, y: 380, tam: 46 },
  ];
  const nev = rampa(t, M.nevera6 - 0.5, 0.4) * (1 - rampa(t, S(8) - 0.6, 0.3));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={100} w={920} h={480} titulo="📘 plan de gestión del alcance" filas={filas} t={t} p={rampa(t, S(3) - 0.35, 0.5)} giro={-0.5} />
      <Zona t={t} />
      {nev > 0 && <div style={{ position: "absolute", left: 420, top: 640, width: 240, textAlign: "center", fontSize: 190, transform: `scale(${rebote(nev)}) rotate(${4 * Math.sin(t * 5)}deg)` }}>🧊</div>}
      <Chip x={540} y={940} ic="❔" txt="¿entra o no?" p={nev * (1 - rampa(t, M.no - 0.1, 0.2))} tam={46} fondo="#FFFDF6" giro={-2} />
      <Chip x={540} y={920} ic="📘" txt="plan = CÓMO se decide" p={rampa(t, M.decide7 - 0.4, 0.35) * (1 - rampa(t, S(8) - 0.6, 0.3))} tam={46} fondo="#DDE3FF" marca={AZUL3} giro={-1} />
      <Chip x={540} y={1050} ic="📄" txt="enunciado = QUÉ entra" p={rampa(t, M.enunciado7 - 0.4, 0.35) * (1 - rampa(t, S(8) - 0.6, 0.3))} tam={46} fondo="#DDF5E6" marca={VERDE3} giro={1} />
      <Actor esp={CARMEN.esp} x={enReto ? 110 : 150} y={1620} t={t} alto={350} semilla={CARMEN.semilla} cara="feliz" op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 930} y={1620} t={t} alto={380} semilla={PIA.semilla} cara={t > M.no && t < E(7) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.escribe - 0.2, 1) - 80 * pulso(t, M.aceptan - 0.3, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const req = rampa(t, M.aparte - 0.3, 0.5);
  const filas = [
    { ic: "✍️", txt: "enunciado", t0: 0, y: 130, tam: 44 }, { ic: "🧩", txt: "EDT", t0: 0, y: 200, tam: 44 },
    { ic: "🔒", txt: "línea base", t0: 0, y: 270, tam: 44 }, { ic: "✅", txt: "aceptación", t0: 0, y: 340, tam: 44 },
  ];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={req > 0 ? 540 - 230 * sale(req) : 540} y={180} w={440} h={440} titulo="📘 alcance" filas={filas} t={t} p={1} brillo={luz} giro={-2} />
      <Hoja x={770} y={180} w={440} h={440} titulo="📗 requisitos" filas={[{ ic: "📥", txt: "cómo se recogen", t0: M.aparte, y: 130, tam: 40 }, { ic: "🔢", txt: "cómo se priorizan", t0: M.aparte + 0.3, y: 210, tam: 40 }, { ic: "🔗", txt: "cómo se rastrean", t0: M.aparte + 0.6, y: 290, tam: 40 }]} t={t} p={req} giro={2} />
      <Chip x={770} y={660} ic="➕" txt="aparte" p={rampa(t, M.aparte + 0.2, 0.3)} tam={44} fondo="#DDF5E6" marca={VERDE3} giro={3} />
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="PLAN" nombre="de gestión del alcance" x={540} y={1010} tam={190} ancho={44} />
      <Chispas x={540} y={400} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={CARMEN.esp} x={160} y={1600} t={t} alto={380} semilla={CARMEN.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara="estrellas"
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 860 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={330} y={300} w={520} txt="«¡una cosita más!»" p={rampa(t, M.cosita - 0.5, 0.3)} cx={200} tam={46} />
      <Hoja x={720} y={560} w={520} h={420} titulo="📘 así se decide" filas={[{ ic: "1️⃣", txt: "¿está en el enunciado?", t0: M.cosita + 0.2, y: 140, tam: 40 }, { ic: "2️⃣", txt: "si no: se pide y se aprueba", t0: M.cosita + 0.6, y: 230, tam: 40 }]} t={t} p={rampa(t, M.cosita, 0.5)} giro={2} />
      <Chip x={540} y={1130} ic="😌" txt="sin discusiones" p={rampa(t, M.sabes - 0.3, 0.35)} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      <Actor esp={CARMEN.esp} x={190} y={1600} t={t} alto={400} semilla={CARMEN.semilla} cara={t > M.sabes ? "feliz" : "tranquila"} bd={-90 * pulso(t, M.cosita - 0.5, 1)} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={420} semilla={PIA.semilla} cara="guino" salto={40 * pulso(t, M.sabes, 0.5)} bi={-80 * pulso(t, M.cosita, 1.2)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="✅ tu aceptación" tam={60} p={rampa(t, S(11) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Chip x={540} y={620} ic="📦" txt="entregable: ________" p={rampa(t, M.aceptaran - 0.3, 0.3)} tam={46} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      <Chip x={540} y={760} ic="👀" txt="quién lo revisa: ____" p={rampa(t, M.aceptaran, 0.3)} tam={46} fondo="#FFFDF6" giro={1 + 2 * Math.sin(t * 4 + 1)} />
      <Chip x={540} y={900} ic="✍️" txt="se acepta cuando: ____" p={rampa(t, M.proyecto11 - 0.3, 0.3)} tam={46} fondo="#FFFDF6" giro={-1 + 2 * Math.sin(t * 4 + 2)} />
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
fx(M.sombrilla - 0.9, "pop-suave", 0.24); fx(M.sombrilla - 0.3, "el-whoosh", 0.24); fx(M.sombrilla + 0.3, "toc", 0.26);
fx(M.nevera - 0.6, "pop-suave", 0.24); fx(M.nevera - 0.2, "el-whoosh", 0.24); fx(M.nevera + 0.4, "el-caja-pesada", 0.26);
fx(M.decide - 0.4, "el-hueco", 0.28); fx(M.alcance2 - 0.5, "pop-suave", 0.22);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-papel", 0.28);
[M.escribe - 0.2, M.partira - 0.3, M.aprueba - 0.3, M.aceptan - 0.3].forEach((m) => fx(m, "el-marcador", 0.24));
fx(M.entra3 - 0.4, "pop-suave", 0.22); fx(M.no3 - 0.3, "pop-suave", 0.22);
[0, 1, 2].forEach((k) => fx(M.desglose - 0.4 + k * 0.15, "pop-suave", 0.2));
fx(M.base - 0.4, "candado", 0.26); fx(M.terminados - 0.5, "sello", 0.3);
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.nevera6 - 0.5, "el-caja-pesada", 0.24);
sfxReto(fx, RETO.t0);
fx(M.decide7 - 0.4, "pop-suave", 0.26); fx(M.enunciado7 - 0.4, "pop-suave", 0.26);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.aparte - 0.3, "el-papel", 0.26); fx(M.aparte + 0.2, "pop-suave", 0.22);
fx(S(10) - 0.3, "el-whoosh", 0.3); fx(M.cosita - 0.5, "pop-suave", 0.24); fx(M.cosita, "el-papel", 0.24); fx(M.sabes - 0.3, "el-correcto", 0.26);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.3 + 0.28, "el-bloque-cae", 0.3); [M.aceptaran - 0.3, M.aceptaran, M.proyecto11 - 0.3].forEach((m) => fx(m, "pop-suave", 0.22));

const CLAVE = /^(enunciado|alcance\.?|desglose\.?|línea|base\.?|entregables|No\.?|decide\.?|Felicidades:?|requisitos\.?|cosita)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP23F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp23f-alcance.mp3", golpes: GOLPES, reto: RETO });
