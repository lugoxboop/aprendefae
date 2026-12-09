/*
 * Gestión de Proyectos · GP-27 «Planificar la gestión del cronograma», formato «Felicidades» (gp27f).
 * Una idea: antes de armar el cronograma se acuerdan sus reglas: unidad de medida, nivel de exactitud, metodología y
 *   herramienta (y cómo se mantiene el modelo), umbrales de control, reglas de medición del desempeño y formatos.
 *   Una variación dentro del umbral se vigila; pasado el umbral, se actúa.
 * Fuente: PMBOK 6.ª ed., Parte 1, 6.1.3.1 Plan de gestión del cronograma: desarrollo del modelo de programación,
 *   nivel de exactitud, unidades de medida, enlaces con procedimientos, mantenimiento del modelo, umbrales de
 *   control («variación permitida antes de que sea necesario tomar medidas»), reglas de medición, formatos de informes.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Hoja, Globo, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  horas: W(1, "horas", 0.2), dias1: W(1, "días", 0.35), semanas: W(1, "semanas", 0.55), entiende: W(1, "entiende", 0.9),
  cronograma2: W(2, "cronograma", 0.5), reglas: W(2, "reglas", 0.9),
  unidad: W(3, "unidad", 0.5), dias3: W(3, "días", 0.95),
  exactitud: W(4, "exactitud", 0.2), variar: W(4, "variar", 0.55), menos4: W(4, "menos", 0.95),
  herramienta: W(5, "herramienta", 0.15), programa: W(5, "programa", 0.35), viernes: W(5, "viernes", 0.9),
  umbral: W(6, "umbral", 0.25), diez: W(6, "diez", 0.6), actua6: W(6, "actúa", 0.95),
  trampa: W(7, "trampa", 0.15), cinco7: W(7, "cinco", 0.4), alarma: W(7, "alarma", 0.9),
  no: W(8, "No", 0.03), dentro: W(8, "dentro", 0.3), vigila: W(8, "vigila", 0.65),
  feli: W(9, "Felicidades", 0.05),
  avance: W(10, "avance", 0.45), formato: W(10, "formato", 0.75),
  sirve: W(11, "sirve", 0.1), idioma: W(11, "idioma", 0.75),
  ahora: W(12, "Ahora", 0.05), unidad12: W(12, "unidad", 0.35), umbral12: W(12, "umbral", 0.75),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, ¡alarma!", b: "No, se vigila", gana: "b", y: 1000, pregunta: "Va 5 % atrasada. ¿Pía da la alarma?" };
const GOLPES = [{ t: M.entiende, f: 0.45 }, { t: M.dias3, f: 0.45 }, { t: M.viernes, f: 0.35 }, { t: M.diez, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "plan", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

/* medidor del atraso: 0 a 20 %, verde hasta el umbral (10 %) */
function Medidor({ x, y, w, p, t, aguja = 0, umbral = 10, brilloRojo = 0 }) {
  if (p <= 0) return null;
  const u = (umbral / 20) * w;
  const ax = (aguja / 20) * w;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: 260, transform: `scale(${rebote(p)})`, transformOrigin: "50% 50%" }}>
      <div style={{ position: "absolute", left: 0, top: 80, width: w, height: 90, border: `9px solid ${TINTA}`, borderRadius: 20, overflow: "hidden", background: "#FFFDF6", boxShadow: "14px 18px 0 rgba(60,35,15,.2)" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: u, height: "100%", background: "#BFE8C9" }} />
        <div style={{ position: "absolute", left: u, top: 0, right: 0, height: "100%", background: `rgba(247,179,166,${0.7 + 0.3 * brilloRojo})` }} />
      </div>
      <div style={{ position: "absolute", left: u - 6, top: 60, width: 12, height: 130, background: ROJO3, borderRadius: 6 }} />
      <div style={{ position: "absolute", left: u - 120, top: 190, width: 240, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: ROJO3 }}>10 %</div>
      <div style={{ position: "absolute", left: -20, top: 190, fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA }}>0 %</div>
      {aguja > 0 && <div style={{ position: "absolute", left: ax - 40, top: 0, width: 80, textAlign: "center", fontSize: 70, transform: `rotate(${4 * Math.sin(t * 8)}deg)` }}>🔻</div>}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const triste = t > M.entiende - 0.4;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={220} y={620} w={360} txt="⏱️ 40 horas" p={rampa(t, M.horas - 0.4, 0.3)} cx={190} tam={52} />
      <Globo x={540} y={420} w={340} txt="📅 5 días" p={rampa(t, M.dias1 - 0.4, 0.3)} cx={540} tam={52} />
      <Globo x={860} y={620} w={360} txt="🗓️ 1 semana" p={rampa(t, M.semanas - 0.4, 0.3)} cx={880} tam={52} />
      <Rotulo x={540} y={230} txt="🤯 nadie se entiende" p={rampa(t, M.entiende - 0.4, 0.35)} tam={56} fondo="#FFE1D8" giro={-2} />
      <Tablon x={540} y={960} w={720} h={170} txt="🗓️ cronograma" tam={56} p={rampa(t, M.cronograma2 - 0.4, 0.4)} alto={360} color="#F2D9A6" />
      <Chip x={540} y={1230} ic="📋" txt="reglas: ninguna" p={rampa(t, M.reglas - 0.4, 0.35)} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Actor esp={RAMON.esp} x={190} y={1640} t={t} alto={380} semilla={RAMON.semilla} cara={triste ? "triste" : "tranquila"} bd={-90 * pulso(t, M.horas - 0.4, 1)} />
      <Actor esp={PIA.esp} x={540} y={1690} t={t} alto={330} semilla={PIA.semilla} cara={triste ? "triste" : "tranquila"} bi={-90 * pulso(t, M.dias1 - 0.4, 1)} />
      <Actor esp={CARMEN.esp} x={880} y={1640} t={t} alto={380} semilla={CARMEN.semilla} cara={triste ? "triste" : "tranquila"} bi={-90 * pulso(t, M.semanas - 0.4, 1)} />
    </EscenaV3>
  );
}

function PlanPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.04, x: 560, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  const filas = [
    { ic: "📏", txt: "unidad: días", t0: M.dias3 - 0.3, y: 140, tam: 48 },
    { ic: "🎯", txt: "exactitud: ± 2 días", t0: M.menos4 - 0.5, y: 220, tam: 48 },
    { ic: "💻", txt: "herramienta · cada viernes", t0: M.viernes - 0.6, y: 300, tam: 48 },
    { ic: "🚦", txt: "umbral: 10 %", t0: M.diez - 0.3, y: 380, tam: 48 },
  ];
  const f3 = rampa(t, M.unidad - 0.3, 0.4) * (1 - rampa(t, M.exactitud - 0.5, 0.3));
  const junta = rampa(t, M.dias3 - 0.6, 0.6);
  const f4 = rampa(t, M.exactitud - 0.2, 0.4) * (1 - rampa(t, M.herramienta - 0.5, 0.3));
  const rango = rampa(t, M.variar - 0.2, 0.6);
  const f5 = rampa(t, M.herramienta - 0.2, 0.4) * (1 - rampa(t, M.umbral - 0.5, 0.3));
  const f6 = rampa(t, M.umbral - 0.3, 0.4) * (1 - rampa(t, S(9) - 0.6, 0.3));
  const aguja = t < M.cinco7 - 0.3 ? 0 : 5 * sale(rampa(t, M.cinco7 - 0.3, 0.6));
  const okZona = rampa(t, M.dentro - 0.3, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={100} w={920} h={480} titulo="📘 plan del cronograma" filas={filas} t={t} p={rampa(t, S(3) - 0.35, 0.5)} giro={-0.5} />
      {f3 > 0 && ["⏱️ horas", "📅 días", "🗓️ semanas"].map((s, k) => (
        <Chip key={k} x={lerp([240, 540, 840][k], 540, sale(junta))} y={lerp(820, 820, 0)} txt={k === 1 ? s : s} p={f3 * (k === 1 ? 1 : 1 - junta)} tam={k === 1 ? lerp(48, 80, sale(junta)) : 48} fondo={k === 1 ? "#DDF5E6" : "#FFFDF6"} marca={k === 1 ? VERDE3 : undefined} giro={[-3, 0, 3][k]} />
      ))}
      {f4 > 0 && <div style={{ position: "absolute", left: 140, top: 720, width: 800, height: 260, transform: `scale(${rebote(f4)})` }}>
        <div style={{ position: "absolute", left: 400 - 300 * sale(rango), top: 40, width: 600 * sale(rango), height: 150, background: "rgba(191,232,201,.85)", border: `6px dashed ${VERDE3}`, borderRadius: 18 }} />
        <div style={{ position: "absolute", left: 250, top: 55, width: 300, height: 110, background: MANGO, border: `8px solid ${TINTA}`, borderRadius: 14, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 56, lineHeight: "94px", color: TINTA }}>⛺ 4 días</div>
        <div style={{ position: "absolute", left: 0, top: 190, width: 800, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: VERDE3, opacity: rango }}>de 2 a 6 días: aceptable</div>
      </div>}
      <Chip x={330} y={790} ic="💻" txt="programa" p={f5} tam={56} fondo="#DDE3FF" marca={AZUL3} giro={-3} />
      <Chip x={760} y={790} ic="🔄" txt="cada viernes" p={rampa(t, M.viernes - 0.5, 0.35) * f5} tam={52} fondo="#FFF0C8" giro={3} />
      <Medidor x={540} y={700} w={820} p={f6} t={t} aguja={aguja} brilloRojo={pulso(t, M.actua6 - 0.3, 0.8)} />
      <Chip x={760} y={640} ic="🚨" txt="> 10 %: se actúa" p={rampa(t, M.actua6 - 0.4, 0.3) * (1 - rampa(t, M.trampa - 0.4, 0.3))} tam={44} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Chip x={540} y={1050} ic="👀" txt="5 %: se vigila" p={okZona * f6} tam={54} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 150} y={1620} t={t} alto={350} semilla={RAMON.semilla} cara="feliz" op={enReto ? 0.5 : 1} bd={-80 * pulso(t, M.viernes - 0.5, 1)} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 930} y={1620} t={t} alto={380} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.unidad - 0.3, 1) - 80 * pulso(t, M.umbral - 0.3, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const filas = [
    { ic: "📏", txt: "días", t0: 0, y: 130, tam: 44 }, { ic: "🎯", txt: "± 2 días", t0: 0, y: 200, tam: 44 },
    { ic: "💻", txt: "cada viernes", t0: 0, y: 270, tam: 44 }, { ic: "🚦", txt: "umbral 10 %", t0: 0, y: 340, tam: 44 },
  ];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={150} w={560} h={440} titulo="📘 cronograma" filas={filas} t={t} p={1} brillo={luz} giro={-1} />
      <Chip x={540} y={650} ic="📈" txt="cómo se mide el avance" p={rampa(t, M.avance - 0.3, 0.35)} tam={40} fondo="#DDE3FF" marca={AZUL3} giro={-3} />
      <Chip x={540} y={760} ic="📰" txt="formato del informe" p={rampa(t, M.formato - 0.3, 0.35)} tam={40} fondo="#FFF0C8" giro={3} />
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="PLAN" nombre="de gestión del cronograma" x={540} y={1010} tam={190} ancho={42} />
      <Chispas x={540} y={370} t={t} t0={M.feli} color={MANGO} r={380} />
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
  const R0 = M.sirve + 0.3;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {[0, 1, 2].map((k) => <Globo key={k} x={[220, 540, 860][k]} y={[620, 420, 620][k]} w={300} txt="📅 días" p={rampa(t, R0 + k * 0.2, 0.3)} cx={[190, 540, 880][k]} tam={52} />)}
      <Rotulo x={540} y={230} txt="🗣️ el mismo idioma del tiempo" p={rampa(t, M.idioma - 0.4, 0.35)} tam={50} fondo="#DDF5E6" giro={-1} />
      <Actor esp={RAMON.esp} x={190} y={1640} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.1, 0.5)} />
      <Actor esp={PIA.esp} x={540} y={1690} t={t} alto={330} semilla={PIA.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.3, 0.5)} />
      <Actor esp={CARMEN.esp} x={880} y={1640} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.5, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="🗓️ tus reglas del tiempo" tam={56} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Chip x={540} y={640} ic="📏" txt="unidad: ________" p={rampa(t, M.unidad12 - 0.3, 0.3)} tam={52} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      <Chip x={540} y={800} ic="🚦" txt="umbral: ____ %" p={rampa(t, M.umbral12 - 0.3, 0.3)} tam={52} fondo="#FFFDF6" giro={1 + 2 * Math.sin(t * 4 + 1)} />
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
[M.horas, M.dias1, M.semanas].forEach((m) => fx(m - 0.4, "pop-suave", 0.24));
fx(M.entiende - 0.4, "el-hueco", 0.28); fx(M.cronograma2 - 0.4, "el-madera-cae", 0.26); fx(M.reglas - 0.4, "pop-suave", 0.22);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-papel", 0.28);
[M.dias3 - 0.3, M.menos4 - 0.5, M.viernes - 0.6, M.diez - 0.3].forEach((m) => fx(m, "el-marcador", 0.24));
fx(M.dias3 - 0.6, "desliza", 0.26); fx(M.dias3, "ding", 0.24);
fx(M.variar - 0.2, "sube", 0.22);
fx(M.herramienta - 0.2, "pop-suave", 0.22); fx(M.viernes - 0.5, "el-tictac", 0.22);
fx(M.umbral - 0.3, "el-bloque-cae", 0.26); fx(M.actua6 - 0.4, "el-reloj-alarma", 0.18);
fx(M.trampa - 0.15, "el-hueco", 0.3); fx(M.cinco7 - 0.3, "desliza", 0.24);
sfxReto(fx, RETO.t0);
fx(M.dentro - 0.3, "el-correcto", 0.26);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.avance - 0.3, "pop-suave", 0.22); fx(M.formato - 0.3, "pop-suave", 0.22);
fx(S(11) - 0.3, "el-whoosh", 0.3); [0, 1, 2].forEach((k) => fx(M.sirve + 0.3 + k * 0.2, "pop-suave", 0.22)); fx(M.idioma - 0.4, "el-correcto", 0.26);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.unidad12 - 0.3, "pop-suave", 0.22); fx(M.umbral12 - 0.3, "pop-suave", 0.22);

const CLAVE = /^(días\.?|unidad|exactitud:?|herramienta:?|umbral:?|umbral|diez|No\.?|vigila,?|Felicidades:?|cronograma\.?|idioma)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP27F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp27f-cronograma.mp3", golpes: GOLPES, reto: RETO });
