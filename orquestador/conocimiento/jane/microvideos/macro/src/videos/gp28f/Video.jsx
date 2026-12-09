/*
 * Gestión de Proyectos · GP-28 «Definir las actividades», formato «Felicidades» (gp28f).
 * Una idea: el paquete de trabajo «toldo» (de la EDT del GP-26) se parte en actividades; cada una con código y
 *   descripción (lista de actividades) y sus atributos; aparte, los hitos, que duran cero.
 * Fuente: PMBOK 6.ª ed., Parte 1, 6.2 Definir las Actividades (pp. 183-186): descomposición de paquetes de trabajo en
 *   actividades; 6.2.3.1 lista de actividades (identificador y descripción del alcance del trabajo); 6.2.3.2 atributos;
 *   6.2.3.3 lista de hitos: «Los hitos tienen una duración nula»; se lleva a cabo a lo largo de todo el proyecto.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, Hoja, Flecha, arco, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  estructura: W(1, "estructura", 0.3), solo: W(1, "solo", 0.95),
  nadie: W(2, "nadie", 0.1), empieza: W(2, "empieza", 0.9),
  toma: W(3, "toma", 0.15), parte: W(3, "parte", 0.45), medir: W(3, "medir", 0.6), comprar: W(3, "comprar", 0.72), coser: W(3, "coser", 0.85), instalar: W(3, "instalar", 0.95),
  codigo: W(4, "código", 0.25), descripcion: W(4, "descripción", 0.45), lista: W(4, "lista", 0.85),
  atributos: W(5, "atributos", 0.15), nombre: W(5, "nombre", 0.45), codigo5: W(5, "código", 0.65), paquete5: W(5, "paquete", 0.9),
  hitos: W(6, "hitos", 0.15), clave: W(6, "clave", 0.4), carrito: W(6, "carrito", 0.65),
  trampa: W(7, "trampa", 0.2), dura: W(7, "dura", 0.7),
  cero: W(8, "Cero", 0.05), punto: W(8, "punto", 0.4), trabajo8: W(8, "trabajo", 0.9),
  feli: W(9, "Felicidades", 0.05),
  sigue: W(10, "sigue", 0.2), todo10: W(10, "todo", 0.8),
  sirve: W(11, "sirve", 0.1), ordenarlas: W(11, "ordenarlas", 0.6), estimarlas: W(11, "estimarlas", 0.78), asignarlas: W(11, "asignarlas", 0.95),
  ahora: W(12, "Ahora", 0.05), convierte: W(12, "convierte", 0.3), actividades12: W(12, "actividades", 0.9),
};
const RETO = { t0: E(7) + 0.2, a: "Un día", b: "Cero", gana: "b", y: 1000, pregunta: "¿Cuánto dura un hito?" };
const GOLPES = [{ t: M.solo, f: 0.4 }, { t: M.parte, f: 0.6 }, { t: M.lista, f: 0.45 }, { t: M.hitos, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.cero, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "lista", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "atributos", desde: S(5) - 0.3, entra: "zoom" },
  { tipo: "tiempo", desde: S(6) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const TITO = { esp: "panda", semilla: 4 };

const ACTS = [
  { ic: "📏", txt: "medir", cod: "1.1.2.1", desc: "medir el carrito", c: "#DDF5E6", m: () => M.medir, dias: 1 },
  { ic: "🛒", txt: "comprar tela", cod: "1.1.2.2", desc: "comprar 4 m de lona", c: "#DDE3FF", m: () => M.comprar, dias: 2 },
  { ic: "🧵", txt: "coser", cod: "1.1.2.3", desc: "coser el toldo", c: "#FFF0C8", m: () => M.coser, dias: 3 },
  { ic: "🔧", txt: "instalar", cod: "1.1.2.4", desc: "instalar en el carrito", c: "#FFE1D8", m: () => M.instalar, dias: 1 },
];

/* el carrito de la feria: sin toldo o con toldo (0→1) */
function Carrito({ x, y, toldo = 0, s = 1 }) {
  return (
    <div style={{ position: "absolute", left: x - 260 * s, top: y - 420 * s, width: 520 * s, height: 420 * s }}>
      <div style={{ position: "absolute", left: 40 * s, right: 40 * s, bottom: -24 * s, height: 30 * s, borderRadius: "50%", background: "rgba(40,22,8,.25)" }} />
      <div style={{ position: "absolute", left: 30 * s, right: 30 * s, top: 170 * s, height: 180 * s, background: "#E9A15B", border: `${8 * s}px solid ${TINTA}`, borderRadius: 16 * s }}>
        <div style={{ position: "absolute", left: 20 * s, right: 20 * s, top: 26 * s, height: 50 * s, background: "#FFF6DF", border: `${5 * s}px solid ${TINTA}`, borderRadius: 8 * s }} />
      </div>
      {[90, 430].map((cx) => <div key={cx} style={{ position: "absolute", left: (cx - 36) * s, top: 330 * s, width: 72 * s, height: 72 * s, borderRadius: "50%", background: "#5A4636", border: `${8 * s}px solid ${TINTA}` }} />)}
      {[50, 450].map((px) => <div key={px} style={{ position: "absolute", left: px * s, top: 50 * s, width: 16 * s, height: 130 * s, background: "#8E8A84", border: `${4 * s}px solid ${TINTA}` }} />)}
      {toldo > 0 && <div style={{ position: "absolute", left: 10 * s, right: 10 * s, top: 10 * s, height: 70 * s, transformOrigin: "50% 0", transform: `scaleY(${rebote(toldo)})`,
        background: `repeating-linear-gradient(90deg, ${ROJO3} 0 ${50 * s}px, #FFFDF6 ${50 * s}px ${100 * s}px)`, border: `${7 * s}px solid ${TINTA}`, borderRadius: `${12 * s}px ${12 * s}px ${30 * s}px ${30 * s}px` }} />}
    </div>
  );
}

function Tarjeta({ x, y, w = 430, h = 230, a, p = 1, cod = 0, desc = 0, giro = 0, op = 1 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${giro}deg) scale(${rebote(Math.min(1, p))})`, opacity: op,
      background: "#FFFDF6", border: `7px solid ${TINTA}`, borderRadius: 16, boxShadow: "12px 16px 0 rgba(60,35,15,.2)" }}>
      <div style={{ height: 50, background: a.c, borderBottom: `5px solid ${TINTA}`, borderRadius: "9px 9px 0 0", fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: TINTA, paddingLeft: 16, lineHeight: "46px",
        clipPath: `inset(0 ${100 - 100 * Math.min(1, cod)}% 0 0)` }}>{cod > 0 ? `# ${a.cod}` : ""}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 62, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>{a.ic} {a.txt}</div>
      {desc > 0 && <div style={{ position: "absolute", left: 14, right: 14, top: 140, textAlign: "center", fontFamily: "Caveat", fontWeight: 700, fontSize: 46, color: "#2B3A8C", clipPath: `inset(-10px ${100 - 100 * Math.min(1, desc)}% -10px -10px)` }}>{a.desc}</div>}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 900 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const quieto = rampa(t, S(2) - 0.2, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={300} ic="📦" txt="toldo · 1.1.2" p={rampa(t, M.estructura - 0.35, 0.35)} tam={60} fondo="#FFF0C8" giro={-3 + 3 * Math.sin(t * 2)} />
      <Flecha x1={540} y1={360} x2={540} y2={640} p={rampa(t, M.solo - 0.6, 0.5)} curva={-40} />
      <Carrito x={540} y={1100} toldo={0} s={1.15} />
      <Rotulo x={540} y={560} txt="🤷 ¿y quién hace qué?" p={rampa(t, M.nadie - 0.3, 0.3)} tam={56} fondo="#FFE1D8" giro={2} />
      {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 230 + k * 40, top: 1120 - k * 50 - 30 * ((t * 0.8 + k * 0.33) % 1), fontFamily: "Sora", fontWeight: 800, fontSize: 50 + k * 14, color: TINTA, opacity: quieto * (1 - ((t * 0.8 + k * 0.33) % 1)) }}>z</div>)}
      <Actor esp={TITO.esp} x={170} y={1600} t={t} alto={360} semilla={TITO.semilla} cara="tranquila" ladeo={10 * quieto} />
      <Actor esp={CARMEN.esp} x={420} y={1620} t={t} alto={340} semilla={CARMEN.semilla} cara="tranquila" ladeo={-8 * quieto} />
      <Actor esp={PIA.esp} x={880} y={1580} t={t} alto={420} semilla={PIA.semilla} cara={t > M.nadie - 0.2 ? "triste" : "tranquila"}
        bi={-90 * pulso(t, M.empieza - 0.5, 1.2)} bd={-90 * pulso(t, M.empieza - 0.5, 1.2)} />
    </EscenaV3>
  );
}

/* 2 × 2 tarjetas debajo del paquete */
const POS = [{ x: 290, y: 700 }, { x: 790, y: 700 }, { x: 290, y: 960 }, { x: 790, y: 960 }];
function ListaPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 880 }, [{ a: S(4) - 0.2, b: S(4) + 0.6, s: 1.0, x: 540, y: 900 }]);
  const tiembla = pulso(t, M.parte - 0.3, 0.6);
  const cod = (k) => rampa(t, M.codigo - 0.3 + k * 0.15, 0.4);
  const desc = (k) => rampa(t, M.descripcion - 0.3 + k * 0.2, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={150} w={620} h={260} txt="📦 toldo" sub="paquete de trabajo · 1.1.2" tam={70} p={rampa(t, S(3) - 0.35, 0.5)} alto={700} color="#F2D9A6" giro={-1 + 4 * Math.sin(t * 40) * tiembla} />
      <Polvo x={540} y={410} w={620} t={t} t0={S(3) - 0.05} />
      {ACTS.map((a, k) => {
        const e = rampa(t, a.m() - 0.4, 0.55);
        const q = arco(e, 540, 300, POS[k].x, POS[k].y, 200, 0);
        return e > 0 && <Tarjeta key={k} x={q.x} y={q.y} a={a} p={e} cod={cod(k)} desc={desc(k)} giro={q.giro * 0.4 + [-2, 2, 1, -1][k]} />;
      })}
      <Rotulo x={540} y={1190} txt="📋 lista de actividades" p={rampa(t, M.lista - 0.35, 0.35)} tam={60} fondo="#DDF5E6" giro={-1} />
      <Actor esp={PIA.esp} x={900} y={1590} t={t} alto={420} semilla={PIA.semilla} cara="feliz"
        bd={-100 * pulso(t, M.toma - 0.2, 0.8) - 70 * pulso(t, M.codigo - 0.3, 0.9)} salto={40 * pulso(t, M.parte - 0.1, 0.4)} />
      <Actor esp={CARMEN.esp} x={170} y={1610} t={t} alto={360} semilla={CARMEN.semilla} cara={t > M.lista - 0.3 ? "estrellas" : "feliz"} />
    </EscenaV3>
  );
}

function AtributosPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(5), b: E(5), s: 1.05, x: 540, y: 820 }]);
  const filas = [
    { ic: "🏷️", txt: "nombre: medir", t0: M.nombre - 0.3, y: 200 },
    { ic: "#", txt: "código: 1.1.2.1", t0: M.codigo5 - 0.3, y: 320 },
    { ic: "📦", txt: "sale de: toldo (1.1.2)", t0: M.paquete5 - 0.3, y: 440 },
  ];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {ACTS.slice(1).map((a, k) => <Tarjeta key={k} x={[790, 290, 790][k]} y={[200, 1180, 1180][k]} a={a} p={1} cod={1} desc={1} op={0.35} w={380} h={210} giro={[3, -2, 2][k]} />)}
      <Hoja x={540} y={420} w={820} h={620} titulo="📏 atributos de «medir»" filas={filas} t={t} p={rampa(t, S(5) - 0.3, 0.5)} piso={null} giro={-1} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-90 * pulso(t, M.atributos - 0.2, 1)} />
    </EscenaV3>
  );
}

/* línea de tiempo: barras de actividades y un hito (rombo) al final */
const X0 = 400, PX = 75, Y0 = 330;
function TiempoPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.cero - 0.2, b: M.cero + 0.6, s: 1.05, x: 600, y: 820 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.2;
  let ini = 0;
  const barras = ACTS.map((a) => { const b = { ...a, ini }; ini += a.dias; return b; });
  const hx = X0 + ini * PX;
  const hito = rampa(t, M.carrito - 0.4, 0.5);
  const cero = rampa(t, M.cero - 0.2, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={150} w={960} h={760} txt="" p={rampa(t, S(6) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-0.5}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 18, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: TINTA }}>📅 adelanto del cronograma</div>
      </Tablon>
      {Array.from({ length: 9 }, (_, d) => <div key={d} style={{ position: "absolute", left: X0 + d * PX, top: Y0 - 40, width: 3, height: 560, background: "rgba(60,35,15,.18)" }} />)}
      {Array.from({ length: 9 }, (_, d) => <div key={"n" + d} style={{ position: "absolute", left: X0 + d * PX - 20, top: Y0 + 530, width: 40, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 30, color: TINTA, opacity: 0.6 }}>{d}</div>)}
      {barras.map((b, k) => {
        const e = rampa(t, S(6) - 0.1 + k * 0.15, 0.5);
        return e > 0 && <span key={k}>
          <div style={{ position: "absolute", left: 90, top: Y0 + k * 100 + 8, width: 300, fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA, whiteSpace: "nowrap", opacity: (enReto ? 0.4 : 1) * Math.min(1, e * 2) }}>{b.ic} {b.txt}</div>
          <div style={{ position: "absolute", left: X0 + b.ini * PX, top: Y0 + k * 100, width: b.dias * PX * sale(e), height: 70, background: b.c, border: `6px solid ${TINTA}`, borderRadius: 12, opacity: enReto ? 0.4 : 1, boxSizing: "border-box" }} />
        </span>;
      })}
      <div style={{ position: "absolute", left: 90, top: Y0 + 412, fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA, opacity: Math.min(1, hito * 2) * (enReto ? 0.4 : 1) }}>🏁 hito</div>
      {hito > 0 && <div style={{ position: "absolute", left: hx - 50, top: Y0 + 395, width: 80, height: 80, transform: `rotate(45deg) scale(${rebote(hito) * (1 + 0.25 * pulso(t, M.cero - 0.1, 0.6))})`, background: MANGO, border: `8px solid ${TINTA}`, borderRadius: 10,
        boxShadow: cero > 0 ? `0 0 ${50 * cero}px ${14 * cero}px rgba(255,214,120,.8)` : "none" }} />}
      <Chip x={540} y={Y0 + 660} ic="🏁" txt="hito: carrito aprobado por el parque" p={hito * (enReto || t > S(8) - 0.2 ? 0 : 1)} tam={38} fondo="#FFF0C8" giro={-2} />
      <Chip x={hx - 250} y={Y0 + 435} ic="⏱️" txt="0 días" p={cero} tam={50} fondo="#DDF5E6" giro={3} marca={VERDE3} />
      <Rotulo x={540} y={Y0 + 700} txt="📏 actividad = trabajo · ◆ hito = un punto" p={rampa(t, M.punto - 0.3, 0.35)} tam={40} fondo="#FFFDF6" giro={-1} />
      <Actor esp={CARMEN.esp} x={150} y={1610} t={t} alto={360} semilla={CARMEN.semilla} cara="feliz" op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 910} y={1600} t={t} alto={400} semilla={PIA.semilla} cara={t > M.cero && t < E(8) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.hitos - 0.2, 1)} salto={50 * pulso(t, M.cero, 0.5)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = M.sigue - 0.35;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {ACTS.map((a, k) => <Tarjeta key={k} x={POS[k].x} y={POS[k].y - 380} a={a} p={1} cod={1} desc={1} w={420} h={220} giro={[-2, 2, 1, -1][k]} />)}
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="ACTIVIDADES" nombre="definidas: lista, atributos e hitos" x={540} y={980} tam={120} ancho={40} />
      <Carrito x={540} y={1470} toldo={rampa(t, fin - 0.1, 0.5)} s={0.8} />
      <Chip x={540} y={900} ic="🔁" txt="durante todo el proyecto" p={rampa(t, M.sigue - 0.3, 0.35)} tam={52} fondo="#DDF5E6" giro={-2} />
      <Chispas x={540} y={900} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={CARMEN.esp} x={150} y={1600} t={t} alto={360} semilla={CARMEN.semilla} cara="estrellas" />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const pasos = [
    { ic: "🔀", txt: "ordenarlas", m: M.ordenarlas, c: "#DDE3FF" },
    { ic: "⏱️", txt: "estimarlas", m: M.estimarlas, c: "#FFF0C8" },
    { ic: "🙋", txt: "asignarlas", m: M.asignarlas, c: "#DDF5E6" },
  ];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={160} w={760} h={240} txt="📋 actividades claras" tam={58} p={rampa(t, S(11) - 0.2, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {pasos.map((s, k) => {
        const p = rampa(t, s.m - 0.4, 0.35);
        return <span key={k}>
          <Flecha x1={540} y1={420} x2={[250, 540, 830][k]} y2={k === 1 ? 690 : 600} p={p} curva={[-40, 0, 40][k]} />
          <Chip x={[260, 540, 830][k]} y={680 + (k === 1 ? 90 : 0)} ic={s.ic} txt={s.txt} p={p} tam={46} fondo={s.c} giro={[-3, 2, 3][k]} />
        </span>;
      })}
      <Actor esp={TITO.esp} x={170} y={1600} t={t} alto={360} semilla={TITO.semilla} cara="feliz" salto={40 * pulso(t, M.asignarlas - 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={900} y={1600} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-80 * pulso(t, M.sirve - 0.2, 1)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={780} h={220} txt="📦 tu paquete: ____" tam={56} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {["1. actividad: ____", "2. actividad: ____", "3. actividad: ____"].map((s, k) =>
        <Chip key={k} x={540} y={620 + k * 150} ic="" txt={s} p={rampa(t, M.convierte - 0.2 + k * 0.2, 0.3)} tam={46} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "lista") return <ListaPlano t={t} />;
  if (p.tipo === "atributos") return <AtributosPlano t={t} />;
  if (p.tipo === "tiempo") return <TiempoPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.estructura - 0.35, "pop-suave", 0.25); fx(M.solo - 0.6, "el-marcador", 0.22); fx(M.nadie - 0.3, "el-hueco", 0.3);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-caja-pesada", 0.3); fx(M.parte - 0.3, "el-esfuerzo-crujido", 0.25);
ACTS.forEach((a) => fx(a.m() - 0.4, "el-papel", 0.26));
[0, 1, 2, 3].forEach((k) => fx(M.codigo - 0.3 + k * 0.15, "el-marcador", 0.2));
fx(M.lista - 0.35, "pop-suave", 0.3);
fx(S(5) - 0.3, "el-whoosh", 0.28); [M.nombre, M.codigo5, M.paquete5].forEach((m) => fx(m - 0.3, "el-marcador", 0.24));
fx(S(6) - 0.3, "el-whoosh", 0.28); [0, 1, 2, 3].forEach((k) => fx(S(6) - 0.1 + k * 0.15, "pop-suave", 0.18)); fx(M.carrito - 0.4, "el-campana-mesa", 0.28);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.cero - 0.2, "pop-suave", 0.3); fx(M.punto - 0.3, "el-marcador", 0.22);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.sigue - 0.3, "pop-suave", 0.28); fx(S(10) + 0.1, "el-tela", 0.3);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.2 + 0.3, "el-bloque-cae", 0.28); [M.ordenarlas, M.estimarlas, M.asignarlas].forEach((m) => fx(m - 0.4, "pop-suave", 0.24));
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.convierte - 0.2 + k * 0.2, "pop-suave", 0.22));

const CLAVE = /^(código|descripción|lista|actividades\.?|atributos:?|hitos:?|Cero\.?|punto|Felicidades:?|ordenarlas,?|estimarlas|asignarlas\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP28F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp28f-actividades.mp3", golpes: GOLPES, reto: RETO });
