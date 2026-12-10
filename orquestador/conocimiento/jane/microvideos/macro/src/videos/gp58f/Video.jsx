/*
 * Gestión de Proyectos · GP-58 «Validar el alcance», formato «Felicidades» (gp58f).
 * Una idea: el cliente inspecciona el entregable contra los criterios de aceptación; lo que cumple se acepta
 *   formalmente y lo que no se documenta con sus razones y puede pedir un cambio para reparar el defecto.
 *   Controlar la calidad (corrección) va antes y es distinto de validar el alcance (aceptación).
 * Fuente: PMBOK 6.ª ed., Parte 1, 5.5 Validar el Alcance (pp. 163-167): «formalizar la aceptación de los entregables
 *   del proyecto que se hayan completado»; entradas: entregables verificados; los criterios de aceptación llegan en la
 *   línea base del alcance y la documentación de requisitos (5.5.1.1, 5.5.1.2);
 *   5.5.2.1 inspección (medir, examinar y validar); 5.5.3.1 entregables aceptados (firmados por el cliente);
 *   5.5.3.3 solicitudes de cambio (reparación de defectos); diferencia con Controlar la Calidad (p. 166).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, Hoja, Globo, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.3, 0.3, 0.3, 0.25, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  pastel1: W(1, "pastel", 0.3), carmen1: W(1, "Carmen", 0.65), listo: W(1, "listo", 0.95),
  falta: W(2, "falta", 0.4), acepte: W(2, "acepte", 0.95),
  criterios3: W(3, "criterios", 0.25), pisos3: W(3, "pisos", 0.55), nueces3: W(3, "nueces", 0.75), blancas3: W(3, "blancas", 0.95),
  inspecciona: W(4, "inspecciona", 0.2), mide: W(4, "mide", 0.4), examina: W(4, "examina", 0.55), compara: W(4, "compara", 0.7),
  si1: W(5, "sí", 0.25), si2: W(5, "sí", 0.55, 1), rosadas: W(5, "rosadas", 0.95),
  trampa: W(6, "trampa", 0.15), calidad6: W(6, "Calidad", 0.35), aceptado6: W(6, "aceptado", 0.95),
  no: W(7, "No", 0.03), controlar: W(7, "Controlar", 0.1), correcto: W(7, "correcto", 0.4), validar: W(7, "Validar", 0.55), cliente: W(7, "cliente", 0.85),
  cumple: W(8, "cumple", 0.15), firma: W(8, "firma", 0.35), aceptados: W(8, "aceptados", 0.95),
  documenta: W(9, "documenta", 0.2), razones: W(9, "razones", 0.4), cambio: W(9, "cambio", 0.65), defecto: W(9, "defecto", 0.95),
  feli: W(10, "Felicidades", 0.05), validado: W(10, "validado", 0.7),
  sirve: W(11, "sirve", 0.1), escrito: W(11, "escrito", 0.5), discute: W(11, "discute", 0.85),
  ahora: W(12, "Ahora", 0.05), tres: W(12, "tres", 0.3),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, ya está", b: "No, falta Carmen", gana: "b", y: 1000, pregunta: "Calidad lo revisó. ¿Ya está aceptado?" };
const GOLPES = [{ t: M.listo, f: 0.4 }, { t: M.criterios3, f: 0.4 }, { t: M.rosadas, f: 0.55 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.firma, f: 0.45 }, { t: M.cambio, f: 0.45 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "criterios", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "dos", desde: S(7) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

const ROSA = "#F49AC1", BLANCO = "#FFFFFF";
/* pastel de tres pisos; flor = 0 rosadas → 1 blancas */
function Pastel({ x, y, s = 1, flor = 0, p = 1, brillo = 0 }) {
  if (p <= 0) return null;
  const pisos = [{ w: 420, h: 150 }, { w: 320, h: 130 }, { w: 220, h: 110 }];
  let base = 0;
  const col = flor >= 1 ? BLANCO : flor <= 0 ? ROSA : `color-mix(in srgb, ${BLANCO} ${Math.round(flor * 100)}%, ${ROSA})`;
  return (
    <div style={{ position: "absolute", left: x - 240 * s, top: y - 460 * s, width: 480 * s, height: 460 * s, transform: `scale(${rebote(Math.min(1, p))})`, transformOrigin: "50% 100%",
      filter: brillo ? `drop-shadow(0 0 ${30 * brillo}px rgba(255,214,120,.9))` : "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: -20 * s, height: 40 * s, borderRadius: "50%", background: "#E6DCC8", border: `${6 * s}px solid ${TINTA}` }} />
      {pisos.map((q, k) => {
        const top = 460 - base - q.h; base += q.h;
        return <div key={k} style={{ position: "absolute", left: (240 - q.w / 2) * s, top: top * s, width: q.w * s, height: q.h * s, background: "#FFF6E6", border: `${7 * s}px solid ${TINTA}`, borderRadius: 18 * s, boxSizing: "border-box" }}>
          {[0.2, 0.5, 0.8].map((f, j) => <div key={j} style={{ position: "absolute", left: q.w * f * s - 20 * s, top: 18 * s, width: 40 * s, height: 40 * s, borderRadius: "50%", background: col, border: `${5 * s}px solid ${TINTA}` }} />)}
        </div>;
      })}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 900 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Pastel x={540} y={1260} s={1.2} p={rampa(t, M.pastel1 - 0.5, 0.5)} />
      <Polvo x={540} y={1260} w={500} t={t} t0={M.pastel1} />
      <Rotulo x={540} y={330} txt="💍 pastel de bodas · para Carmen" p={rampa(t, M.carmen1 - 0.3, 0.35)} tam={48} fondo="#FFF0C8" giro={-2} />
      <Rotulo x={540} y={470} txt="¿ya está listo?" p={rampa(t, M.listo - 0.4, 0.3)} tam={56} fondo="#FFFDF6" giro={2} />
      <Chip x={540} y={590} ic="✍️" txt="falta: que Carmen lo acepte" p={rampa(t, M.falta - 0.3, 0.35)} tam={40} fondo="#FFE1D8" marca={ROJO3} giro={-1} />
      <Actor esp={PIA.esp} x={170} y={1600} t={t} alto={420} semilla={PIA.semilla} cara={t > M.falta - 0.2 ? "tranquila" : "feliz"} bi={-100 * pulso(t, M.pastel1 - 0.2, 1.2)} />
      <Actor esp={CARMEN.esp} x={900} y={1600} t={t} alto={400} semilla={CARMEN.semilla} cara="tranquila" ladeo={8 * pulso(t, M.acepte - 0.5, 1.2)} />
    </EscenaV3>
  );
}

const CRIT = [
  { ic: "🎂", txt: "tres pisos", m: () => M.pisos3, ok: () => M.si1, bien: true },
  { ic: "🚫", txt: "sin nueces", m: () => M.nueces3, ok: () => M.si2, bien: true },
  { ic: "🌸", txt: "flores blancas", m: () => M.blancas3, ok: () => M.rosadas, bien: false },
];
function CriteriosPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: M.rosadas - 0.3, b: M.rosadas + 0.4, s: 1.06, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2;
  const filas = CRIT.map((c, k) => ({ ic: c.ic, txt: c.txt, t0: c.m() - 0.3, y: 160 + k * 110 }));
  const lupa = rampa(t, M.inspecciona - 0.3, 0.5);
  const sello = rampa(t, M.calidad6 - 0.2, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={120} w={820} h={520} titulo="📋 criterios de aceptación" filas={filas} t={t} p={rampa(t, S(3) - 0.35, 0.5)} giro={-1} />
      {CRIT.map((c, k) => {
        const e = rampa(t, c.ok() - 0.2, 0.3);
        return e > 0 && <div key={k} style={{ position: "absolute", left: 790, top: 120 + 160 + k * 110 - 10, fontSize: 80, transform: `scale(${rebote(e)})` }}>{c.bien ? "✅" : "❌"}</div>;
      })}
      {[{ ic: "📏", txt: "mide", m: M.mide }, { ic: "🔍", txt: "examina", m: M.examina }, { ic: "⚖️", txt: "compara", m: M.compara }].map((q, k) =>
        <Chip key={k} x={[230, 540, 850][k]} y={720} ic={q.ic} txt={q.txt} p={rampa(t, q.m - 0.3, 0.3) * (1 - rampa(t, S(5) - 0.3, 0.3))} tam={44} fondo="#DDE3FF" giro={[-3, 2, 3][k]} />)}
      <Pastel x={540} y={1250} s={0.95} flor={0} p={rampa(t, S(3) + 0.2, 0.5)} brillo={0} />
      {lupa > 0 && t < S(6) && <div style={{ position: "absolute", left: 470 + 150 * Math.sin(t * 2.2), top: 860 + 60 * Math.cos(t * 3), fontSize: 150, transform: `scale(${rebote(lupa)}) rotate(-15deg)` }}>🔍</div>}
      {CRIT[2] && rampa(t, M.rosadas - 0.2, 0.3) > 0 && !enReto && <Chip x={540} y={1320} ic="🌸" txt="¡son rosadas!" p={rampa(t, M.rosadas - 0.2, 0.3)} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={2} />}
      {sello > 0 && <div style={{ position: "absolute", left: 400, top: 820, padding: "6px 18px 10px", border: `9px solid ${AZUL3}`, borderRadius: 14, color: AZUL3, background: "rgba(255,255,255,.9)", fontFamily: "Sora", fontWeight: 800, fontSize: 44,
        transform: `rotate(-12deg) scale(${lerp(2.2, 1, sale(sello))})`, opacity: Math.min(1, sello * 3) * (t > S(7) - 0.3 ? 0 : 1) }}>🔍 calidad: bien hecho</div>}
      <Actor esp={PIA.esp} x={enReto ? 110 : 160} y={1610} t={t} alto={380} semilla={PIA.semilla} cara={t > M.rosadas - 0.2 ? "triste" : "feliz"} op={enReto ? 0.5 : 1} bd={-90 * pulso(t, M.criterios3 - 0.2, 1)} />
      <Actor esp={CARMEN.esp} x={enReto ? 990 : 920} y={1600} t={t} alto={400} semilla={CARMEN.semilla} cara={t > M.rosadas - 0.2 ? "triste" : "tranquila"}
        ladeo={10 * Math.sin(t * 2) * rampa(t, M.inspecciona - 0.3, 0.4) * (t < S(5) ? 1 : 0)} />
    </EscenaV3>
  );
}

/* dos columnas: controlar la calidad vs validar el alcance; luego, lo que cumple y lo que no */
function DosPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(8) - 0.2, b: S(8) + 0.6, s: 1.0, x: 540, y: 900 }]);
  const parte2 = rampa(t, S(8) - 0.3, 0.4);
  const col = (k, txt1, txt2, quien, c, b, m1, m2) => {
    const e = rampa(t, m1 - 0.3, 0.4);
    return e > 0 && <div style={{ position: "absolute", left: 40 + k * 510, top: 180, width: 490, height: 520, background: "#FFFDF6", border: `7px solid ${TINTA}`, borderRadius: 20, boxShadow: `0 0 0 8px ${b}, 12px 16px 0 rgba(60,35,15,.2)`,
      transform: `scale(${rebote(e)}) rotate(${k ? 1.5 : -1.5}deg)`, opacity: 1 - 0.65 * parte2 }}>
      <div style={{ height: 150, background: c, borderBottom: `6px solid ${TINTA}`, borderRadius: "13px 13px 0 0", textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: TINTA, paddingTop: 14, lineHeight: 1.1, boxSizing: "border-box", whiteSpace: "pre-line" }}>{txt1}</div>
      <div style={{ textAlign: "center", fontFamily: "Caveat", fontWeight: 700, fontSize: 62, color: "#2B3A8C", marginTop: 40, lineHeight: 1.05, opacity: rampa(t, m2 - 0.3, 0.4) }}>{txt2}</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 26, textAlign: "center", fontSize: 80, opacity: rampa(t, m2 - 0.3, 0.4) }}>{quien}</div>
    </div>;
  };
  const firma = rampa(t, M.firma - 0.3, 0.4), sello = rampa(t, M.aceptados - 0.4, 0.35);
  const doc = rampa(t, M.documenta - 0.3, 0.4), cambio = rampa(t, M.cambio - 0.3, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {col(0, "🔍 controlar\nla calidad", "¿está correcto?", "🧑‍🍳", "#DDE3FF", AZUL3, M.controlar, M.correcto)}
      {col(1, "🤝 validar\nel alcance", "¿el cliente lo acepta?", "🐱✍️", "#DDF5E6", VERDE3, M.validar, M.cliente)}
      {/* lo que cumple: hoja firmada */}
      <Hoja x={300} y={720} w={470} h={400} titulo="✅ si cumple todo" filas={[{ ic: "✍️", txt: "se firma", t0: M.firma - 0.3, y: 150, tam: 50 }, { ic: "📦", txt: "se entrega", t0: M.aceptados - 0.4, y: 240, tam: 50 }]}
        t={t} p={firma} giro={-2} />
      {/* lo que no: razones y solicitud de cambio */}
      <Hoja x={790} y={720} w={470} h={400} titulo="❌ no cumple" filas={[{ ic: "🌸", txt: "flores rosadas", t0: M.documenta - 0.1, y: 140, tam: 46 }, { ic: "📝", txt: "pedía blancas", t0: M.razones - 0.3, y: 220, tam: 46 }]}
        t={t} p={doc} giro={2} />
      <Chip x={790} y={1180} ic="🔁" txt="solicitud de cambio" p={cambio} tam={42} fondo="#FFF0C8" marca={MANGO} giro={-2} />
      <Rotulo x={790} y={1290} txt="🛠️ reparar el defecto" p={rampa(t, M.defecto - 0.4, 0.35)} tam={38} fondo="#FFFDF6" giro={1} />
      <Chip x={300} y={1180} ic="📦" txt="entregables aceptados" p={rampa(t, M.aceptados - 0.2, 0.35)} tam={36} fondo="#DDF5E6" marca={VERDE3} giro={1} />
      <Actor esp={PIA.esp} x={150} y={1620} t={t} alto={360} semilla={PIA.semilla} cara={t > M.cambio ? "feliz" : "tranquila"} bi={-80 * pulso(t, M.correcto - 0.3, 1)} />
      <Actor esp={CARMEN.esp} x={920} y={1610} t={t} alto={380} semilla={CARMEN.semilla} cara={t > M.firma - 0.2 ? "feliz" : "tranquila"} bd={-90 * pulso(t, M.cliente - 0.3, 1) - 90 * pulso(t, M.firma - 0.3, 0.8)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = T.DURACION_S;
  const flor = rampa(t, S(10) - 0.25, 0.8);
  const sello = rampa(t, M.validado - 0.3, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Pastel x={540} y={700} s={1.05} flor={flor} brillo={luz} />
      {sello > 0 && <div style={{ position: "absolute", left: 600, top: 520, padding: "6px 20px 10px", border: `10px solid ${VERDE3}`, borderRadius: 16, color: VERDE3, background: "rgba(255,255,255,.9)", fontFamily: "Sora", fontWeight: 800, fontSize: 54,
        transform: `rotate(-12deg) scale(${lerp(2.4, 1, sale(sello))})`, opacity: Math.min(1, sello * 3) }}>✍️ ACEPTADO</div>}
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="VALIDADO" nombre="el alcance" x={540} y={1000} tam={150} ancho={50} />
      <Chispas x={540} y={500} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={CARMEN.esp} x={160} y={1600} t={t} alto={390} semilla={CARMEN.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara="estrellas"
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={150} w={760} h={640} titulo="📄 acta de aceptación" t={t} p={rampa(t, S(11) - 0.2, 0.5)} giro={-1}
        filas={[{ ic: "🎂", txt: "pastel de bodas", t0: S(11) + 0.2, y: 150 }, { ic: "🌼", txt: "flores: reparadas ✅", t0: S(11) + 0.6, y: 250 }, { ic: "📋", txt: "3 de 3 criterios", t0: M.escrito - 0.6, y: 350 }, { ic: "✍️", txt: "Carmen", t0: M.escrito - 0.2, y: 450, tam: 64, color: TINTA }]}
        sello={rampa(t, M.escrito + 0.1, 0.35)} selloTxt="ACEPTADO" />
      <Chip x={540} y={940} ic="🤝" txt="nadie discute después" p={rampa(t, M.discute - 0.4, 0.35)} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      <Actor esp={CARMEN.esp} x={170} y={1600} t={t} alto={400} semilla={CARMEN.semilla} cara="feliz" bd={-90 * pulso(t, M.escrito - 0.3, 1)} />
      <Actor esp={PIA.esp} x={900} y={1600} t={t} alto={420} semilla={PIA.semilla} cara="feliz" salto={50 * pulso(t, M.discute - 0.2, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="📋 tus criterios" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {[0, 1, 2].map((k) =>
        <Chip key={k} x={540} y={620 + k * 150} ic="☐" txt={`${k + 1}. criterio: ________`} p={rampa(t, M.tres - 0.3 + k * 0.2, 0.3)} tam={46} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "criterios") return <CriteriosPlano t={t} />;
  if (p.tipo === "dos") return <DosPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.pastel1 - 0.5, "el-whoosh", 0.25); fx(M.pastel1, "el-caja-pesada", 0.25); fx(M.carmen1 - 0.3, "pop-suave", 0.25); fx(M.listo - 0.4, "pop-suave", 0.25); fx(M.falta - 0.3, "el-hueco", 0.28);
fx(S(3) - 0.35, "el-whoosh", 0.3); CRIT.forEach((c) => fx(c.m() - 0.3, "el-marcador", 0.24));
[M.mide, M.examina, M.compara].forEach((m) => fx(m - 0.3, "pop-suave", 0.24));
fx(M.si1 - 0.2, "el-correcto", 0.26); fx(M.si2 - 0.2, "el-correcto", 0.26); fx(M.rosadas - 0.2, "el-hueco", 0.32);
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.calidad6 - 0.2, "sello", 0.3);
sfxReto(fx, RETO.t0);
fx(S(7) - 0.3, "el-whoosh", 0.28); fx(M.controlar - 0.3, "pop-suave", 0.26); fx(M.validar - 0.3, "pop-suave", 0.26);
fx(M.firma - 0.3, "firma", 0.3); fx(M.aceptados - 0.4, "sello", 0.32);
fx(M.documenta - 0.3, "el-papel", 0.26); fx(M.cambio - 0.3, "pop-suave", 0.28); fx(M.defecto - 0.4, "el-mazo", 0.22);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.validado - 0.3, "sello", 0.32);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.escrito - 0.2, "firma", 0.28); fx(M.escrito + 0.1, "sello", 0.3); fx(M.discute - 0.4, "pop-suave", 0.26);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.tres - 0.3 + k * 0.2, "pop-suave", 0.22));

const CLAVE = /^(acepte\.?|criterios|aceptación:?|inspecciona:?|rosadas\.?|No\.?|Controlar|correcto\.?|Validar|acepte|firma:?|aceptados\.?|cambio|Felicidades:?|validado|alcance\.?|escrito,?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP58F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp58f-validar.mp3", golpes: GOLPES, reto: RETO });
