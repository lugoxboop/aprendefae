/*
 * Logística · LG-18 «Cuatro tipos de inventario» (lg18-tipos-inventario).
 * Una idea: materia prima, trabajo en proceso, MRO y producto terminado; todos cuestan.
 * Render 2014, cap. 12, «Tipos de inventario»: materias primas, trabajo en proceso, suministros de
 * mantenimiento, reparación y operación (MRO) y productos terminados. Mismos casos que la actividad de Gen
 * log26-inv-h01-tipos (la fábrica de cafeteras). Rita (hámster) es la jefa de inventarios en todo el tema 3.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Tarjeta, rampa, pulso, sale, lerp } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  laminas: W(1, "Láminas", 0.02), medio: W(1, "medio", 0.2), aceite: W(1, "aceite", 0.4), cajas: W(1, "cajas", 0.6), todo: W(1, "Todo", 0.8), igual: W(1, "igual?", 0.98),
  rita: W(2, "Rita", 0.05), recorre: W(2, "recorre", 0.6),
  entrar: W(3, "entrar:", 0.1), mp: W(3, "Materia", 0.8),
  linea: W(4, "línea:", 0.1), wip: W(4, "Trabajo", 0.8),
  junto: W(5, "Junto", 0.05), mro: W(5, "MRO?", 0.95),
  mro2: W(6, "MRO:", 0.05), dentro: W(6, "dentro", 0.5), detiene: W(6, "detiene.", 0.95),
  final: W(7, "final:", 0.1), pt: W(7, "Producto", 0.8),
  cuatro: W(8, "Cuatro", 0.05), dinero: W(8, "dinero,", 0.6), espacio: W(8, "espacio", 0.75), cuidado: W(8, "cuidado.", 0.95),
  igual2: W(9, "igual.", 0.9),
  ahora: W(10, "Ahora", 0.05), clasifica: W(10, "clasifica", 0.7),
};
const RETO = { t0: E(5) + 0.2, a: "Materia prima", b: "MRO", gana: "b", y: 440, pregunta: "Repuestos, guantes y aceite…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.igual, f: 0.5 }, { t: M.mp, f: 0.5 }, { t: M.wip, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.pt, f: 0.5 }];
const im = golpe(GOLPES);

const TIPOS = [
  { ic: "🔩", cosa: "láminas y tornillos", nom: "Materia prima", sub: "aún no se transforma", col: "#DDE3FF" },
  { ic: "⚙️☕", cosa: "carcasas sin motor", nom: "Trabajo en proceso", sub: "ya empezó a transformarse", col: "#FFF1C4" },
  { ic: "🛢️🧤", cosa: "repuestos, guantes, aceite", nom: "MRO", sub: "mantenimiento, reparación y operación", col: "#FFE1D8" },
  { ic: "📦", cosa: "cafeteras empacadas", nom: "Producto terminado", sub: "listo para enviar", col: "#DDF3E6" },
];
const NOMBRE = () => [M.mp, M.wip, M.mro2, M.pt];
const LLEGA = () => [M.entrar, M.linea, M.junto, M.final];

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "recorrido", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "cuesta", desde: S(8) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: E(10) - 0.9, entra: "fundido" },
];

/* ═════ 1–2 · Todo es inventario ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(10) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.08, x: 540, y: 820 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2), s: 1.03, x: 540, y: 1000 }]);
  const ts = [M.laminas, M.medio, M.aceite, M.cajas];
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      {TIPOS.map((c, k) => (
        <Tarjeta key={k} x={k % 2 ? 790 : 290} y={180 + Math.floor(k / 2) * 330} w={420} ic={c.ic} titulo={c.cosa} p={cierre ? 1 : rampa(t, ts[k] - 0.25, 0.3)} giro={k % 2 ? 3 : -3} tam={36} />
      ))}
      <Rotulo x={540} y={890} txt="todo es inventario" p={cierre ? 1 : rampa(t, M.todo - 0.3, 0.3)} tam={48} fondo={MANGO} />
      <Rotulo x={540} y={990} txt="¿todo es igual?" p={cierre ? 0 : rampa(t, M.igual - 0.4, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} tam={46} fondo={ROJO3} color="#fff" giro={-3} />
      <Actor esp="hamster-gorra" x={cierre ? 540 : lerp(1250, 540, sale(rampa(t, M.rita - 0.6, 0.9)))} t={t} alto={300} cara={cierre ? "guino" : "feliz"} cab={10 * pulso(t, M.recorre - 0.2, 1.2)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 3–7 · El recorrido por la fábrica ═════ */
function Recorrido({ t }) {
  const g = im(t);
  const ll = LLEGA(), nm = NOMBRE();
  /* estación actual: la cámara del recorrido se desliza a la derecha */
  let pos = 0;
  for (let k = 1; k < 4; k++) pos += sale(rampa(t, ll[k] - 0.5, 0.8));
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(6), b: E(6), s: 1.04, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  const paso = Math.abs(Math.sin(t * 9)) * (pos % 1 > 0.02 && pos % 1 < 0.98 ? 1 : 0);
  return (
    <EscenaV3 cam={{ ...cam, x: cam.x + 30 * Math.sin(pos * Math.PI) }} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: -pos * 1080, top: 0, width: 4 * 1080, height: 1920 }}>
        {TIPOS.map((c, k) => {
          const q = rampa(t, nm[k] - 0.4, 0.3);
          return (
            <div key={k} style={{ position: "absolute", left: k * 1080, top: 0, width: 1080, height: 1920, opacity: enReto && k === 2 ? 0 : 1 }}>
              <Cifra x={540} y={360} txt={c.ic} p={1} tam={220} color={TINTA} />
              <Rotulo x={540} y={560} txt={c.cosa} p={1} tam={44} />
              <Tarjeta x={540} y={700} w={760} titulo={c.nom} sub={c.sub} p={q} fondo={c.col} marca={q > 0 ? MANGO : null} tam={56} />
              <Rotulo x={540} y={150} txt={`${k + 1} de 4`} p={1} tam={34} fondo={TINTA} color="#fff" />
            </div>
          );
        })}
      </div>
      <Rotulo x={540} y={1060} txt="no va dentro de la cafetera" p={rampa(t, M.dentro - 0.3, 0.3) * (1 - rampa(t, S(7) - 0.4, 0.3))} tam={40} fondo="#FFE1D8" giro={-2} />
      <Actor esp="hamster-gorra" x={300} t={t} alto={300} salto={18 * paso} cara={t > M.detiene - 0.5 && t < S(7) ? "triste" : "feliz"} bd={-40 * pulso(t, M.pt - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 8–10 · Todos cuestan ═════ */
function Cuesta({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(9), b: E(9), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      {TIPOS.map((c, k) => <Tarjeta key={k} x={k % 2 ? 790 : 290} y={160 + Math.floor(k / 2) * 280} w={420} ic={c.ic} titulo={c.nom} p={rampa(t, S(8) - 0.2 + k * 0.12, 0.3)} fondo={c.col} tam={34} />)}
      <Rotulo x={230} y={780} txt="💵 dinero" p={rampa(t, M.dinero - 0.3, 0.3)} tam={44} fondo="#FFF1C4" giro={-3} />
      <Rotulo x={540} y={780} txt="📐 espacio" p={rampa(t, M.espacio - 0.3, 0.3)} tam={44} fondo="#DDE3FF" />
      <Rotulo x={850} y={780} txt="🧹 cuidado" p={rampa(t, M.cuidado - 0.3, 0.3)} tam={44} fondo="#DDF3E6" giro={3} />
      <Rotulo x={540} y={930} txt="no todo se controla igual" p={rampa(t, M.igual2 - 0.6, 0.3)} tam={46} fondo={ROJO3} color="#fff" giro={-2} />
      <Rotulo x={540} y={1050} txt="clasifica cada cosa" p={rampa(t, M.clasifica - 0.3, 0.3)} tam={44} fondo={MANGO} giro={2} />
      <Actor esp="hamster-gorra" x={540} y={1560} t={t} alto={280} cara="feliz" bi={-40 * pulso(t, M.cuidado, 1)} bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "recorrido") return <Recorrido t={t} />;
  if (p.tipo === "cuesta") return <Cuesta t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); [M.laminas, M.medio, M.aceite, M.cajas].forEach((tt) => fx(tt - 0.25, "pop", 0.28)); fx(M.todo - 0.3, "ding", 0.28); fx(M.igual - 0.4, "toc-grave", 0.3);
fx(M.rita - 0.6, "pasos", 0.35);
fx(S(3) - 0.3, "whoosh", 0.35);
LLEGA().slice(1).forEach((tt) => fx(tt - 0.5, "pasos", 0.3));
[M.mp, M.wip, M.pt].forEach((tt) => fx(tt - 0.4, "sello", 0.32));
sfxReto(fx, RETO.t0);
fx(M.mro2 - 0.4, "sello", 0.32); fx(M.detiene - 0.4, "bocina-grave", 0.2);
fx(S(8) - 0.3, "whoosh", 0.35); fx(M.dinero - 0.3, "monedas", 0.28); fx(M.espacio - 0.3, "caja", 0.28); fx(M.cuidado - 0.3, "pop", 0.25);
fx(M.igual2 - 0.6, "golpe", 0.3); fx(M.clasifica - 0.3, "pop", 0.28); fx(E(10) - 0.9, "whoosh", 0.3);

const CLAVE = /^(Materia|prima\.?|Trabajo|proceso\.?|MRO:?|Producto|terminado\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG18 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg18-tipos-inventario.mp3", golpes: GOLPES, reto: RETO });
