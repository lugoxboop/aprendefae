/*
 * Gestión de Proyectos · GP-47 «Gestionar el conocimiento del proyecto», formato «Felicidades» (gp47f).
 * Una idea: el conocimiento explícito se escribe; el tácito se comparte conversando y trabajando juntos. Lo aprendido
 *   va al registro de lecciones aprendidas, que se crea temprano y se actualiza todo el proyecto; al cierre pasa al
 *   repositorio de lecciones aprendidas de la organización.
 * Fuente: PMBOK 6.ª ed., Parte 1, 4.4 Gestionar el Conocimiento del Proyecto (explícito y tácito); 4.4.3.1 registro de
 *   lecciones aprendidas (situación, impacto, recomendaciones, acciones; se crea temprano, se actualiza y al final se
 *   transfiere al repositorio de lecciones aprendidas).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Hoja, Globo, Flecha, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  sabe: W(1, "sabe", 0.15), mirarlo: W(1, "mirarlo", 0.45), escrito: W(1, "escrito", 0.75),
  falta: W(2, "falta", 0.3), nadie: W(2, "nadie", 0.6),
  receta: W(3, "receta", 0.6), explicito: W(3, "explícito", 0.95),
  tacito: W(4, "tácito", 0.15), palabras: W(4, "palabras", 0.4), mirando: W(4, "mirando", 0.7), juntos: W(4, "juntos", 0.95),
  paso: W(5, "pasó", 0.25), crudo: W(5, "crudo", 0.55), veinte: W(5, "veinte", 0.85),
  recomiendan: W(6, "recomiendan", 0.15), tiempo6: W(6, "tiempo", 0.5), color: W(6, "color", 0.95),
  trampa: W(7, "trampa", 0.2), final7: W(7, "final", 0.8),
  no: W(8, "No", 0.03), temprano: W(8, "temprano", 0.35), durante: W(8, "durante", 0.7),
  feli: W(9, "Felicidades", 0.05),
  cierre: W(10, "cierre", 0.15), repositorio: W(10, "repositorio", 0.45), organizacion: W(10, "organización", 0.95),
  sirve: W(11, "sirve", 0.1), uno: W(11, "uno", 0.4), equipo11: W(11, "equipo", 0.95),
  ahora: W(12, "Ahora", 0.05), leccion: W(12, "lección", 0.4), hecho: W(12, "hecho", 0.95),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, al final", b: "No, durante todo", gana: "b", y: 1000, pregunta: "¿Se escribe solo al final?" };
const GOLPES = [{ t: M.escrito, f: 0.4 }, { t: M.nadie, f: 0.4 }, { t: M.explicito, f: 0.4 }, { t: M.veinte, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.repositorio, f: 0.45 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "saber", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "registro", desde: S(5) - 0.3, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

function Horno({ x, y, t, brillo = 0 }) {
  return (
    <div style={{ position: "absolute", left: x - 220, top: y - 220, width: 440, height: 460 }}>
      <div style={{ position: "absolute", left: 20, top: 420, width: 400, height: 34, borderRadius: "50%", background: "rgba(60,35,15,.22)" }} />
      <div style={{ position: "absolute", left: 20, top: 40, width: 400, height: 380, background: "#C9A27A", border: `9px solid ${TINTA}`, borderRadius: 30 }} />
      <div style={{ position: "absolute", left: 70, top: 110, width: 300, height: 230, background: `rgba(255,${150 + 60 * brillo},60,${0.55 + 0.3 * Math.sin(t * 6) * 0.2})`, border: `8px solid ${TINTA}`, borderRadius: 18 }} />
      <div style={{ position: "absolute", left: 140, top: 160, fontSize: 130, transform: `rotate(${3 * Math.sin(t * 3)}deg)` }}>🍞</div>
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const sinCarmen = rampa(t, M.falta - 0.3, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Horno x={540} y={720} t={t} brillo={pulso(t, M.mirarlo, 1)} />
      <Globo x={300} y={300} w={420} txt="👀 «¡ya está!»" p={rampa(t, 0.05, 0.3) * (1 - sinCarmen)} cx={200} tam={48} />
      {rampa(t, M.escrito - 0.4, 0.35) > 0 && <div style={{ position: "absolute", left: 660, top: 220, width: 280, height: 300, background: "#FFFDF6", border: `8px solid ${TINTA}`, borderRadius: 12, transform: `rotate(6deg) scale(${rebote(rampa(t, M.escrito - 0.4, 0.35))})`, fontFamily: "Sora", fontWeight: 800, fontSize: 120, textAlign: "center", lineHeight: "300px", color: "#C9BBA5" }}>¿?</div>}
      <Chip x={540} y={1200} ic="😰" txt="nadie sabe hacerlo" p={rampa(t, M.nadie - 0.3, 0.35)} tam={50} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Actor esp={CARMEN.esp} x={180} y={1640} t={t} alto={400} semilla={CARMEN.semilla} cara="feliz" op={1 - 0.85 * sinCarmen} bd={-90 * pulso(t, 0.2, 1)} />
      <Actor esp={PIA.esp} x={890} y={1640} t={t} alto={400} semilla={PIA.semilla} cara={t > M.nadie - 0.3 ? "triste" : "tranquila"} />
    </EscenaV3>
  );
}

function Saber({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(4) - 0.2, b: S(4) + 0.6, s: 1.03, x: 560, y: 900 }]);
  const exp = rampa(t, S(3) - 0.3, 0.5);
  const tac = rampa(t, M.tacito - 0.3, 0.5);
  const juntos = rampa(t, M.mirando - 0.3, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={290} y={160} w={480} h={470} titulo="📜 receta" filas={[
        { ic: "🌾", txt: "500 g harina", t0: M.receta - 0.4, y: 130, tam: 46 },
        { ic: "🔥", txt: "horno 180°", t0: M.receta - 0.1, y: 210, tam: 46 },
        { ic: "⏱️", txt: "25 minutos", t0: M.receta + 0.2, y: 290, tam: 46 },
      ]} t={t} p={exp} giro={-2} />
      <Chip x={290} y={720} ic="✍️" txt="explícito" p={rampa(t, M.explicito - 0.4, 0.35)} tam={54} fondo="#DDE3FF" marca={AZUL3} giro={-3} />
      {tac > 0 && <div style={{ position: "absolute", left: 560, top: 180, width: 460, height: 440, background: "#FFF0C8", border: `9px dashed ${TINTA}`, borderRadius: 30, transform: `rotate(2deg) scale(${rebote(tac)})`, textAlign: "center" }}>
        <div style={{ fontSize: 170, marginTop: 40 }}>👀🍞</div>
        <div style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 60, color: TINTA }}>«se nota en el color…»</div>
      </div>}
      <Chip x={790} y={720} ic="🧠" txt="tácito" p={rampa(t, M.tacito, 0.35)} tam={54} fondo="#FFE08A" giro={3} />
      <Chip x={540} y={900} ic="🤝" txt="se aprende mirando y haciendo" p={rampa(t, M.juntos - 0.5, 0.35)} tam={46} fondo="#DDF5E6" marca={VERDE3} giro={-1} />
      <Actor esp={CARMEN.esp} x={lerp(860, 640, sale(juntos))} y={1630} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" bi={-90 * pulso(t, M.tacito, 1.2)} />
      <Actor esp={PIA.esp} x={lerp(200, 420, sale(juntos))} y={1650} t={t} alto={360} semilla={PIA.semilla} cara={juntos > 0.5 ? "estrellas" : "feliz"} bd={-90 * pulso(t, M.receta - 0.4, 1)} />
    </EscenaV3>
  );
}

function Registro({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.04, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  const filas = [
    { ic: "😬", txt: "qué pasó: pan crudo", t0: M.paso - 0.3, y: 150, tam: 50 },
    { ic: "💸", txt: "impacto: −20 panes", t0: M.veinte - 0.4, y: 235, tam: 50 },
    { ic: "💡", txt: "medir tiempo + color", t0: M.tiempo6 - 0.4, y: 320, tam: 50 },
  ];
  const linea = rampa(t, M.trampa - 0.2, 0.5);
  const marcas = [0.1, 0.35, 0.6, 0.85];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={100} w={920} h={440} titulo="📗 lecciones aprendidas" filas={filas} t={t} p={rampa(t, S(5) - 0.3, 0.5)} giro={-0.5} />
      {rampa(t, M.crudo - 0.4, 0.35) > 0 && <div style={{ position: "absolute", left: 420, top: 620, fontSize: 150, transform: `scale(${rebote(rampa(t, M.crudo - 0.4, 0.35))})`, filter: "saturate(.4) brightness(1.3)", opacity: 1 - linea }}>🍞</div>}
      {linea > 0 && <>
        <div style={{ position: "absolute", left: 140, top: 640, width: 800 * sale(linea), height: 16, background: TINTA, borderRadius: 8 }} />
        <div style={{ position: "absolute", left: 100, top: 680, fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, opacity: linea }}>🚩 inicio</div>
        <div style={{ position: "absolute", left: 830, top: 680, fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, opacity: linea }}>🏁 fin</div>
        {marcas.map((m, k) => { const p = rampa(t, M.temprano - 0.3 + k * 0.25, 0.3); return p > 0 && <div key={k} style={{ position: "absolute", left: 140 + 800 * m - 45, top: 548, fontSize: 80, transform: `scale(${rebote(p)})` }}>📝</div>; })}
      </>}
      <Chip x={540} y={800} ic="🔄" txt="se actualiza todo el proyecto" p={rampa(t, M.durante - 0.3, 0.35)} tam={46} fondo="#DDF5E6" marca={VERDE3} giro={-1} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 160} y={1620} t={t} alto={350} semilla={RAMON.semilla} cara={t < M.recomiendan ? "triste" : "feliz"} op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 930} y={1620} t={t} alto={380} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.paso - 0.3, 1) - 80 * pulso(t, M.recomiendan, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const va = rampa(t, M.repositorio - 0.5, 0.7);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={lerp(540, 300, sale(va))} y={160} w={420} h={380} titulo="📗 lecciones" filas={[{ ic: "😬", txt: "pan crudo", t0: 0, y: 130, tam: 42 }, { ic: "💡", txt: "tiempo + color", t0: 0, y: 210, tam: 42 }]} t={t} p={1} brillo={luz} giro={-2} />
      <Flecha x1={520} y1={330} x2={640} y2={330} p={rampa(t, M.repositorio - 0.3, 0.4)} curva={-40} />
      <Tablon x={800} y={240} w={360} h={180} txt="🏛️ repositorio" tam={44} p={rampa(t, M.repositorio - 0.2, 0.4)} alto={520} color="#DDE3FF" giro={2} sub="de la organización" />
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="REGISTRO" nombre="de lecciones aprendidas" x={540} y={1000} tam={150} ancho={46} />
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
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const R0 = M.uno - 0.2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={230} txt="💡 lo que aprende uno, lo sabe el equipo" p={rampa(t, M.equipo11 - 0.6, 0.35)} tam={44} fondo="#DDF5E6" giro={-1} />
      {[180, 540, 900].map((x, k) => <div key={k} style={{ position: "absolute", left: x - 70, top: 900 - 40 * pulso(t, R0 + k * 0.3, 0.6), fontSize: 140, opacity: rampa(t, R0 + k * 0.3, 0.3) }}>💡</div>)}
      <Actor esp={CARMEN.esp} x={180} y={1620} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" salto={40 * pulso(t, R0, 0.5)} />
      <Actor esp={PIA.esp} x={540} y={1660} t={t} alto={340} semilla={PIA.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.3, 0.5)} />
      <Actor esp={RAMON.esp} x={900} y={1620} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.6, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="📗 tu lección" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Chip x={540} y={620} ic="😬" txt="qué pasó: ________" p={rampa(t, M.leccion - 0.3, 0.3)} tam={48} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      <Chip x={540} y={770} ic="💸" txt="impacto: ________" p={rampa(t, M.leccion, 0.3)} tam={48} fondo="#FFFDF6" giro={1 + 2 * Math.sin(t * 4 + 1)} />
      <Chip x={540} y={920} ic="💡" txt="la próxima vez: ____" p={rampa(t, M.hecho - 0.3, 0.3)} tam={48} fondo="#FFFDF6" giro={-1 + 2 * Math.sin(t * 4 + 2)} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "saber") return <Saber t={t} />;
  if (p.tipo === "registro") return <Registro t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.22); fx(M.mirarlo - 0.2, "el-horno", 0.2); fx(M.escrito - 0.4, "el-papel", 0.24);
fx(M.falta - 0.3, "desliza", 0.22); fx(M.nadie - 0.3, "el-hueco", 0.28);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-papel", 0.26);
[M.receta - 0.4, M.receta - 0.1, M.receta + 0.2].forEach((m) => fx(m, "el-marcador", 0.2)); fx(M.explicito - 0.4, "pop-suave", 0.22);
fx(M.tacito - 0.3, "el-madera-cae", 0.22); fx(M.tacito, "pop-suave", 0.22); fx(M.mirando - 0.3, "pasos", 0.2); fx(M.juntos - 0.5, "el-correcto", 0.24);
fx(S(5) - 0.3, "el-whoosh", 0.28); [M.paso - 0.3, M.veinte - 0.4, M.tiempo6 - 0.4].forEach((m) => fx(m, "el-marcador", 0.24)); fx(M.crudo - 0.4, "pop-suave", 0.22);
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.trampa - 0.1, "desliza", 0.2);
sfxReto(fx, RETO.t0);
[0, 1, 2, 3].forEach((k) => fx(M.temprano - 0.3 + k * 0.25, "pop-suave", 0.2)); fx(M.durante - 0.3, "el-correcto", 0.22);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.repositorio - 0.5, "desliza", 0.22); fx(M.repositorio - 0.2, "el-madera-cae", 0.24);
fx(S(11) - 0.3, "el-whoosh", 0.3); [0, 1, 2].forEach((k) => fx(M.uno - 0.2 + k * 0.3, "ding", 0.18)); fx(M.equipo11 - 0.6, "el-correcto", 0.24);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [M.leccion - 0.3, M.leccion, M.hecho - 0.3].forEach((m) => fx(m, "pop-suave", 0.22));

const CLAVE = /^(escrito|receta\.?|explícito\.?|tácito:?|juntos\.?|crudo,?|No\.?|temprano|Felicidades:?|aprendidas\.?|repositorio|equipo\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP47F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp47f-lecciones.mp3", golpes: GOLPES, reto: RETO });
