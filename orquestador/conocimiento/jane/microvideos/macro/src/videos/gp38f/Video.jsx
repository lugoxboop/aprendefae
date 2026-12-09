/*
 * Gestión de Proyectos · GP-38 «Planificar la gestión de las comunicaciones», formato «Felicidades» (gp38f).
 * Una idea: qué necesita saber cada interesado, con qué método (interactivo, push, pull) y la tabla de qué, a quién,
 *   cada cuánto, quién envía y por qué medio; más cómo escalar. Push asegura la distribución, no la comprensión.
 * Fuente: PMBOK 6.ª ed., Parte 1, 10.1 Planificar la Gestión de las Comunicaciones (pp. 366-378): 10.1.2.2 análisis de
 *   requisitos de comunicación; 10.1.2.5 métodos de comunicación: interactiva, de tipo push («no garantiza que
 *   efectivamente haya llegado ni sea comprendida»), de tipo pull; 10.1.3.1 plan de gestión de las comunicaciones
 *   (información, plazo y frecuencia, persona responsable, métodos, procesos de escalamiento).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, Globo, Flecha, arco, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  horario1: W(1, "horario", 0.2), vecino: W(1, "vecino", 0.6), nunca: W(1, "nunca", 0.95),
  avisa: W(2, "avisa", 0.3), como2: W(2, "cómo", 0.95),
  anota: W(3, "anota", 0.15), tito3: W(3, "Tito", 0.55), carmen3: W(3, "Carmen", 0.85),
  metodo: W(4, "método", 0.25), interactivo: W(4, "Interactivo", 0.45), real: W(4, "real", 0.95),
  push5: W(5, "Push", 0.05), pull5: W(5, "Pull", 0.5), consulta: W(5, "consulta", 0.95),
  tabla: W(6, "tabla", 0.15), quien6: W(6, "quién", 0.4), cuanto: W(6, "cuánto", 0.55), envia: W(6, "envía", 0.75), medio: W(6, "medio", 0.95),
  trampa: W(7, "trampa", 0.15), correo7: W(7, "correo", 0.45), entendio: W(7, "entendió", 0.95),
  no: W(8, "No", 0.03), sale8: W(8, "sale", 0.35), llegue: W(8, "llegue", 0.6), entienda: W(8, "entienda", 0.95),
  feli: W(9, "Felicidades", 0.05),
  escalar: W(10, "escalar", 0.4), traba: W(10, "traba", 0.95),
  sirve: W(11, "sirve", 0.1), suyo: W(11, "suyo", 0.5), tiempo11: W(11, "tiempo", 0.7), medio11: W(11, "medio", 0.95),
  ahora: W(12, "Ahora", 0.05), tabla12: W(12, "tabla", 0.3),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, ya lo envió", b: "No, solo salió", gana: "b", y: 1000, pregunta: "¿Ya sabe que Carmen lo entendió?" };
const GOLPES = [{ t: M.nunca, f: 0.45 }, { t: M.anota, f: 0.4 }, { t: M.interactivo, f: 0.35 }, { t: M.tabla, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "metodos", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "tabla", desde: S(6) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const TITO = { esp: "panda", semilla: 4 };

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 950 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={640} h={220} txt="🕘 nuevo horario" sub="abrimos a las 7 a. m." tam={60} p={rampa(t, M.horario1 - 0.4, 0.4)} alto={700} color="#F2D9A6" giro={-1} />
      <Globo x={330} y={680} w={420} txt="🗣️ «dicen que cambió…»" p={rampa(t, M.vecino - 0.4, 0.35)} cx={230} tam={40} />
      <Rotulo x={760} y={760} txt="❓ nunca se enteró" p={rampa(t, M.nunca - 0.3, 0.3)} tam={40} fondo="#FFE1D8" giro={3} />
      {["¿quién avisa?", "¿a quién?", "¿cómo?"].map((s, k) => <Chip key={k} x={540} y={940 + k * 110} ic="" txt={s} p={rampa(t, M.avisa - 0.3 + k * 0.45, 0.3)} tam={48} fondo="#FFF0C8" giro={[-3, 2, -1][k]} />)}
      <Actor esp={TITO.esp} x={200} y={1590} t={t} alto={420} semilla={TITO.semilla} cara={t > M.vecino ? "triste" : "tranquila"} ladeo={8 * pulso(t, M.vecino - 0.2, 1.2)} />
      <Actor esp={CARMEN.esp} x={880} y={1590} t={t} alto={400} semilla={CARMEN.semilla} cara={t > M.nunca - 0.2 ? "triste" : "tranquila"} ladeo={-10 * pulso(t, M.nunca - 0.3, 1.2)} />
    </EscenaV3>
  );
}

const METODOS = [
  { ic: "📞", tit: "interactivo", sub: "en tiempo real", fl: "⇄", c: "#DDF5E6", b: VERDE3, m: () => M.interactivo },
  { ic: "📧", tit: "push", sub: "se envía", fl: "→", c: "#DDE3FF", b: AZUL3, m: () => M.push5 },
  { ic: "📌", tit: "pull", sub: "cada quien consulta", fl: "←", c: "#FFF0C8", b: MANGO, m: () => M.pull5 },
];
function MetodosPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.03, x: 540, y: 880 }, [{ a: S(4) - 0.2, b: S(4) + 0.6, s: 1.0, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={200} ic="🐼" txt="Don Tito → 🕘 el horario" p={rampa(t, M.tito3 - 0.3, 0.35)} tam={50} fondo="#FFFDF6" giro={-2} />
      <Chip x={540} y={330} ic="🐱" txt="Carmen → 📦 los pedidos" p={rampa(t, M.carmen3 - 0.3, 0.35)} tam={50} fondo="#FFFDF6" giro={2} />
      <Rotulo x={540} y={490} txt="¿por qué método?" p={rampa(t, M.metodo - 0.3, 0.3)} tam={52} fondo="#FFF0C8" giro={-1} />
      {METODOS.map((m, k) => {
        const e = rampa(t, m.m() - 0.3, 0.4);
        const x = 190 + k * 350;
        return e > 0 && <div key={k} style={{ position: "absolute", left: x - 160, top: 600, width: 320, height: 420, background: "#FFFDF6", border: `7px solid ${TINTA}`, borderRadius: 22, boxShadow: `0 0 0 8px ${m.b}, 12px 16px 0 rgba(60,35,15,.2)`,
          transform: `scale(${rebote(e)}) rotate(${[-2, 1, 2][k]}deg)`, textAlign: "center", fontFamily: "Sora", fontWeight: 800, color: TINTA }}>
          <div style={{ height: 80, background: m.c, borderBottom: `5px solid ${TINTA}`, borderRadius: "15px 15px 0 0", fontSize: 46, lineHeight: "74px" }}>{m.tit}</div>
          <div style={{ fontSize: 120, marginTop: 20, transform: `translateX(${k === 1 ? 30 * Math.sin(t * 4) : k === 2 ? -30 * Math.sin(t * 4) : 0}px)` }}>{m.ic}</div>
          <div style={{ fontSize: 70, marginTop: -10 }}>{m.fl}</div>
          <div style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 40, color: "#2B3A8C", lineHeight: 1 }}>{m.sub}</div>
        </div>;
      })}
      <Actor esp={PIA.esp} x={170} y={1600} t={t} alto={400} semilla={PIA.semilla} cara="feliz" bd={-90 * pulso(t, M.anota - 0.2, 1) - 80 * pulso(t, M.metodo - 0.2, 1)} />
      <Actor esp={CARMEN.esp} x={900} y={1610} t={t} alto={370} semilla={CARMEN.semilla} cara="feliz" />
    </EscenaV3>
  );
}

const COLS = ["qué", "a quién", "cada\ncuánto", "quién\nenvía", "medio"];
const FILAS = [["🕘 horario", "Don Tito", "si cambia", "Pía", "📞"], ["📦 pedidos", "Carmen", "cada día", "Ramón", "📌"]];
function Tabla({ t, d, op = 1 }) {
  const cw = [210, 230, 180, 170, 120], x0 = 70, y0 = 200, rh = 120;
  let xs = [x0]; cw.forEach((w) => xs.push(xs[xs.length - 1] + w));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: op }}>
      <div style={{ position: "absolute", left: x0 - 20, top: y0 - 90, width: 950, height: 90 + rh * 3 + 30, background: "#FFFDF6", border: `8px solid ${TINTA}`, borderRadius: 20, boxShadow: "14px 18px 0 rgba(60,35,15,.2)", transform: `scale(${rebote(Math.min(1, d * 2))})` }}>
        <div style={{ textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: TINTA, marginTop: 14 }}>📘 plan de comunicaciones</div>
      </div>
      {COLS.map((c, k) => <div key={c} style={{ position: "absolute", left: xs[k], top: y0, width: cw[k], height: rh, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 30, color: TINTA, lineHeight: 1.05, background: "#F2D9A6", boxSizing: "border-box", padding: "0 6px", whiteSpace: "pre-line", borderRight: `4px solid ${TINTA}`, opacity: rampa(d, 0.3 + k * 0.08, 0.1) }}>{c}</div>)}
      {FILAS.map((f, r) => f.map((v, k) => <div key={r + "-" + k} style={{ position: "absolute", left: xs[k], top: y0 + rh * (r + 1), width: cw[k], height: rh, borderTop: `4px solid ${TINTA}`, borderRight: `4px solid ${TINTA}`, textAlign: "center", fontFamily: "Caveat", fontWeight: 700, fontSize: k === 4 ? 70 : 46, color: "#2B3A8C", lineHeight: `${rh}px`, whiteSpace: "nowrap", opacity: rampa(d, 0.8 + r * 0.6 + k * 0.1, 0.1) }}>{v}</div>))}
    </div>
  );
}
function TablaPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: M.no - 0.2, b: M.no + 0.6, s: 1.04, x: 540, y: 960 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.2;
  const d = (t - (S(6) - 0.3)) / 2.6;
  const vuela = rampa(t, M.correo7 - 0.3, 0.8);
  const c = arco(vuela, 200, 1150, 860, 1150, 220, 20);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tabla t={t} d={d} op={enReto ? 0.4 : 1} />
      {vuela > 0 && <div style={{ position: "absolute", left: c.x - 60, top: c.y - 60, fontSize: 110, transform: `rotate(${c.giro}deg)` }}>✉️</div>}
      {[{ txt: "✅ salió", m: M.sale8 }, { txt: "❓ llegó", m: M.llegue }, { txt: "❓ entendió", m: M.llegue + 0.5 }].map((s, k) =>
        <Chip key={k} x={540} y={830 + k * 110} ic="" txt={s.txt} p={rampa(t, s.m - 0.3, 0.3)} tam={52} fondo={k ? "#FFE1D8" : "#DDF5E6"} marca={k ? ROJO3 : VERDE3} giro={[-2, 2, -1][k]} />)}
      <Actor esp={PIA.esp} x={enReto ? 110 : 160} y={1610} t={t} alto={380} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"} op={enReto ? 0.5 : 1} bd={-90 * pulso(t, M.tabla - 0.2, 1) - 90 * pulso(t, M.correo7 - 0.3, 0.8)} />
      <Actor esp={CARMEN.esp} x={enReto ? 990 : 910} y={1610} t={t} alto={380} semilla={CARMEN.semilla} cara={t > M.llegue ? "tranquila" : "feliz"} ladeo={10 * pulso(t, M.entienda - 0.5, 1.2)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = M.escalar - 0.4;
  const sube = rampa(t, M.escalar - 0.3, 0.8);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tabla t={t} d={9} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="PLAN" nombre="de gestión de las comunicaciones" x={540} y={950} tam={190} ancho={40} />
      <Chispas x={540} y={400} t={t} t0={M.feli} color={MANGO} r={380} />
      {sube > 0 && ["Ramón", "Pía", "patrocinador"].map((s, k) => <Chip key={k} x={540} y={1180 - k * 130} ic={["🐶", "🐹", "👑"][k]} txt={s} p={rampa(sube, k * 0.3, 0.3)} tam={44} fondo="#FFFDF6" giro={[-2, 2, -1][k]} />)}
      <Rotulo x={540} y={720} txt="⬆️ si se traba, se escala" p={rampa(t, M.traba - 0.5, 0.35)} tam={50} fondo="#FFF0C8" giro={1} />
      <Actor esp={CARMEN.esp} x={160} y={1600} t={t} alto={380} semilla={CARMEN.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={300} y={560} w={420} txt="📞 «abrimos a las 7»" p={rampa(t, M.suyo - 0.6, 0.35)} cx={220} tam={40} />
      <Globo x={780} y={760} w={420} txt="📌 pedidos de hoy: 40" p={rampa(t, M.suyo - 0.3, 0.35)} cx={860} tam={40} />
      <Chip x={540} y={320} ic="⏱️" txt="a tiempo · por su medio" p={rampa(t, M.tiempo11 - 0.4, 0.35)} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={-1} />
      <Actor esp={TITO.esp} x={200} y={1590} t={t} alto={420} semilla={TITO.semilla} cara={t > M.suyo - 0.3 ? "feliz" : "tranquila"} salto={50 * pulso(t, M.suyo - 0.2, 0.5)} />
      <Actor esp={CARMEN.esp} x={880} y={1590} t={t} alto={400} semilla={CARMEN.semilla} cara={t > M.suyo ? "estrellas" : "tranquila"} salto={50 * pulso(t, M.suyo + 0.1, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="📘 tu tabla" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {["qué: ____", "a quién: ____", "cuándo: ____", "cómo: ____"].map((s, k) =>
        <Chip key={k} x={540} y={580 + k * 130} ic="" txt={s} p={rampa(t, M.tabla12 - 0.2 + k * 0.18, 0.3)} tam={46} fondo="#FFFDF6" giro={[-2, 2, -1, 1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "metodos") return <MetodosPlano t={t} />;
  if (p.tipo === "tabla") return <TablaPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.horario1 - 0.4, "el-bloque-cae", 0.25); fx(M.vecino - 0.4, "pop-suave", 0.25); fx(M.nunca - 0.3, "el-hueco", 0.28);
[0, 1, 2].forEach((k) => fx(M.avisa - 0.3 + k * 0.45, "pop-suave", 0.22));
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.tito3 - 0.3, "pop-suave", 0.25); fx(M.carmen3 - 0.3, "pop-suave", 0.25); fx(M.metodo - 0.3, "pop-suave", 0.22);
fx(M.interactivo - 0.3, "ding", 0.25); fx(M.push5 - 0.3, "el-whoosh", 0.25); fx(M.pull5 - 0.3, "el-papel", 0.25);
fx(S(6) - 0.3, "el-whoosh", 0.28); [0, 1, 2, 3, 4].forEach((k) => fx(S(6) - 0.3 + (0.8 + k * 0.1) * 2.6, "el-marcador", 0.16));
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.correo7 - 0.3, "el-whoosh", 0.28);
sfxReto(fx, RETO.t0);
fx(M.sale8 - 0.3, "el-correcto", 0.26); fx(M.llegue - 0.3, "el-hueco", 0.24); fx(M.entienda - 0.3, "el-hueco", 0.24);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.escalar - 0.3, "el-sube", 0.28);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.suyo - 0.6, "ding", 0.24); fx(M.suyo - 0.3, "pop-suave", 0.24); fx(M.tiempo11 - 0.4, "el-correcto", 0.26);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2, 3].forEach((k) => fx(M.tabla12 - 0.2 + k * 0.18, "pop-suave", 0.22));

const CLAVE = /^(método\.?|Interactivo:?|Push:?|Pull:?|tabla:?|No\.?|sale,?|llegue|entienda\.?|Felicidades:?|comunicaciones\.?|escalar)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP38F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp38f-comunicaciones.mp3", golpes: GOLPES, reto: RETO });
