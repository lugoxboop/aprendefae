/*
 * Gestión de Proyectos · GP-36 «Planificar la gestión de los recursos: la matriz RACI», formato «Felicidades» (gp36f).
 * Una idea: tareas en filas, personas en columnas y en cada cruce una letra (R, A, C, I); una sola A por tarea.
 * Fuente: PMBOK 6.ª ed., Parte 1, 9.1.2.2 Representación de datos, Gráficos jerárquicos y matriz de asignación de
 *   responsabilidades (pp. 316-318), Gráfico 9-4 «Ejemplo de diagrama RACI»: R ejecuta, A responsabilidad última,
 *   C consultar, I informar; «una única persona responsable de cada tarea concreta».
 *   9.1.3.1 Plan de gestión de los recursos y 9.1.3.2 Acta de constitución del equipo (pp. 318-320).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, Globo, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  cree1: W(1, "cree", 0.1), cree2: W(1, "cree", 0.4, 1), lunes: W(1, "lunes", 0.75), harina1: W(1, "harina", 0.95, 1),
  nadie: W(2, "Nadie", 0.1), que2: W(2, "qué", 0.9),
  tareas: W(3, "tareas", 0.35), filas: W(3, "filas", 0.55), personas: W(3, "personas", 0.75), columnas: W(3, "columnas", 0.95),
  cruce: W(4, "cruce", 0.15), letra: W(4, "letra", 0.3), R: W(4, "R", 0.45), A: W(4, "A", 0.7),
  C: W(5, "C", 0.05), I: W(5, "I", 0.55),
  harina6: W(6, "Harina", 0.05), ramon6: W(6, "Ramón", 0.15), pia6: W(6, "Pía", 0.4), carmen6: W(6, "Carmen", 0.6), equipo6: W(6, "equipo", 0.85),
  trampa: W(7, "trampa", 0.2), dos: W(7, "dos", 0.45),
  no: W(8, "No", 0.05), sola: W(8, "sola", 0.25), dudas: W(8, "dudas", 0.95),
  feli: W(9, "Felicidades", 0.05),
  plan10: W(10, "plan", 0.2), recursos: W(10, "recursos", 0.45), acta: W(10, "acta", 0.75),
  sirve: W(11, "sirve", 0.1), dueno: W(11, "dueño", 0.45), esperando: W(11, "esperando", 0.85),
  ahora: W(12, "Ahora", 0.05), arma: W(12, "arma", 0.35), tres: W(12, "tres", 0.7),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, las dos", b: "No, solo una", gana: "b", y: 1000, pregunta: "¿Dos A en la misma tarea?" };
const GOLPES = [{ t: M.harina1, f: 0.5 }, { t: M.tareas, f: 0.4 }, { t: M.R, f: 0.35 }, { t: M.harina6, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "matriz", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

const LETRA = { R: { c: "#DDF5E6", b: VERDE3, txt: "lo hace" }, A: { c: "#FFE1D8", b: ROJO3, txt: "responde" }, C: { c: "#DDE3FF", b: AZUL3, txt: "se consulta" }, I: { c: "#FFF0C8", b: MANGO, txt: "se informa" } };

/* el costal de harina: lleno (1) o vacío (0) */
function Costal({ x, y, lleno = 0, s = 1 }) {
  const h = lerp(120, 230, lleno) * s;
  return (
    <div style={{ position: "absolute", left: x - 110 * s, top: y - h, width: 220 * s, height: h }}>
      <div style={{ position: "absolute", left: 20 * s, right: 20 * s, bottom: -18 * s, height: 26 * s, borderRadius: "50%", background: "rgba(40,22,8,.25)" }} />
      <div style={{ position: "absolute", inset: 0, background: "#F3E6C8", border: `${8 * s}px solid ${TINTA}`, borderRadius: `${40 * s}px ${40 * s}px ${30 * s}px ${30 * s}px` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.32, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40 * s, color: TINTA }}>🌾 harina</div>
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 950 }, [{ a: M.lunes - 0.3, b: M.lunes + 0.6, s: 1.1, x: 540, y: 1000 }, { a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 }]);
  const vacio = rampa(t, M.lunes - 0.2, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={330} y={560} w={420} txt="👉 la compra Carmen" p={rampa(t, M.cree1 - 0.3, 0.35)} cx={240} tam={42} />
      <Globo x={750} y={760} w={420} txt="👉 la compra Ramón" p={rampa(t, M.cree2 - 0.3, 0.35)} cx={820} tam={42} />
      <Rotulo x={540} y={440} txt="📅 lunes" p={vacio} tam={60} fondo="#FFFDF6" giro={-2} />
      <Costal x={540} y={1330} lleno={1 - vacio} />
      <Rotulo x={540} y={1050} txt="❌ sin harina" p={rampa(t, M.harina1 - 0.3, 0.3)} tam={56} fondo="#FFE1D8" giro={3} />
      <Rotulo x={540} y={320} txt="🤷 ¿quién hacía qué?" p={rampa(t, M.nadie - 0.3, 0.3)} tam={58} fondo="#FFF0C8" giro={1} />
      <Actor esp={RAMON.esp} x={200} y={1580} t={t} alto={430} semilla={RAMON.semilla} cara={t > M.lunes ? "triste" : "tranquila"} bd={-90 * pulso(t, M.cree1 - 0.2, 1.2)} />
      <Actor esp={CARMEN.esp} x={880} y={1580} t={t} alto={410} semilla={CARMEN.semilla} cara={t > M.lunes ? "triste" : "tranquila"} bi={-90 * pulso(t, M.cree2 - 0.2, 1.2)} />
    </EscenaV3>
  );
}

/* la matriz: 3 tareas × 4 personas */
const GX = 70, GY = 250, C0 = 300, CW = 160, RH = 130;
const COLS = [{ ic: "🐶", txt: "Ramón" }, { ic: "🐱", txt: "Carmen" }, { ic: "🐹", txt: "Pía" }, { ic: "👥", txt: "equipo" }];
const FILAS = [{ ic: "🌾", txt: "harina" }, { ic: "🔥", txt: "hornear" }, { ic: "🧾", txt: "cobrar" }];
const HARINA = [{ l: "R", m: () => M.ramon6 }, { l: "C", m: () => M.carmen6 }, { l: "A", m: () => M.pia6 }, { l: "I", m: () => M.equipo6 }];
const RESTO = [["I", "R", "A", "I"], ["A", "R", "C", "I"]];
function Celda({ f, c, l, p, op = 1, tacha = 0 }) {
  if (p <= 0) return null;
  const k = LETRA[l];
  const x = GX + C0 + c * CW + CW / 2, y = GY + RH + f * RH + RH / 2;
  return (
    <div style={{ position: "absolute", left: x - 50, top: y - 50, width: 100, height: 100, borderRadius: "50%", background: k.c, border: `7px solid ${k.b}`, opacity: op,
      transform: `scale(${rebote(Math.min(1, p))})`, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 64, lineHeight: "84px", color: TINTA }}>
      {l}
      {tacha > 0 && <div style={{ position: "absolute", left: -14, top: 38, width: 128 * sale(tacha), height: 14, background: ROJO3, borderRadius: 7, transform: "rotate(-35deg)", transformOrigin: "0 50%" }} />}
    </div>
  );
}
function Matriz({ t, p = 1, filas = 0, cols = 0, brillo = 0 }) {
  if (p <= 0) return null;
  const W_ = C0 + COLS.length * CW, H_ = RH + FILAS.length * RH;
  return (
    <Tablon x={GX + W_ / 2} y={GY - 30} w={W_ + 40} h={H_ + 60} txt="" p={p} alto={700} color="#FFFDF6" giro={0} brillo={brillo}>
      {FILAS.map((r, k) => {
        const e = rampa(filas, k * 0.25, 0.4);
        return e > 0 && <div key={k} style={{ position: "absolute", left: 20, top: 30 + RH + k * RH, width: C0, height: RH, borderTop: `5px solid ${TINTA}`, fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: TINTA, lineHeight: `${RH}px`, paddingLeft: 10, opacity: Math.min(1, e * 2), whiteSpace: "nowrap" }}>{r.ic} {r.txt}</div>;
      })}
      {COLS.map((c, k) => {
        const e = rampa(cols, k * 0.2, 0.4);
        return e > 0 && <div key={k} style={{ position: "absolute", left: 20 + C0 + k * CW, top: 30, width: CW, height: H_, borderLeft: `5px solid ${TINTA}`, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: TINTA, opacity: Math.min(1, e * 2) }}>
          <div style={{ fontSize: 62, marginTop: 6 }}>{c.ic}</div>{c.txt}
        </div>;
      })}
    </Tablon>
  );
}
const LEYENDA = [{ l: "R", m: () => M.R }, { l: "A", m: () => M.A }, { l: "C", m: () => M.C }, { l: "I", m: () => M.I }];

function MatrizPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 860 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.06, x: 540, y: 780 }, { a: M.no - 0.2, b: M.no + 0.5, s: 1.04, x: 540, y: 820 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.2;
  const filas = (t - (M.filas - 0.4)) / 0.8, cols = (t - (M.columnas - 0.6)) / 0.8;
  const otraA = rampa(t, M.dos - 0.3, 0.35);
  const tacha = rampa(t, M.no + 0.1, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Matriz t={t} p={rampa(t, S(3) - 0.35, 0.5)} filas={filas} cols={cols} />
      <Polvo x={540} y={GY + 4 * RH + 30} w={900} t={t} t0={S(3) - 0.05} />
      {LEYENDA.map((L, k) => {
        const p = rampa(t, L.m() - 0.3, 0.35) * (t > RETO.t0 - 0.2 ? 0 : 1);
        return <Chip key={k} x={[290, 790, 290, 790][k]} y={[880, 880, 990, 990][k]} ic="" txt={`${L.l}: ${LETRA[L.l].txt}`} p={p} tam={46} fondo={LETRA[L.l].c} marca={LETRA[L.l].b} giro={[-2, 2, 1, -1][k]} />;
      })}
      {HARINA.map((h, c) => <Celda key={c} f={0} c={c} l={h.l} p={rampa(t, h.m() - 0.25, 0.35)} />)}
      <Celda f={0} c={1} l="A" p={otraA} tacha={tacha} op={1 - rampa(t, M.dudas - 0.3, 0.4)} />
      <Chip x={540} y={GY + 4 * RH + 130} ic="☝️" txt="una sola A por tarea" p={rampa(t, M.sola - 0.3, 0.35)} tam={52} fondo="#FFE1D8" marca={ROJO3} giro={-2} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 160} y={1610} t={t} alto={360} semilla={RAMON.semilla} cara="feliz" op={enReto ? 0.5 : 1} salto={40 * pulso(t, M.ramon6 - 0.1, 0.5)} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 920} y={1600} t={t} alto={400} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.tareas - 0.2, 1) - 80 * pulso(t, M.cruce - 0.2, 1)} salto={40 * pulso(t, M.pia6 - 0.1, 0.5)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(10) + 0.1;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Matriz t={t} p={1} filas={9} cols={9} brillo={luz} />
      {HARINA.map((h, c) => <Celda key={c} f={0} c={c} l={h.l} p={1} />)}
      {RESTO.map((r, f) => r.map((l, c) => <Celda key={f + "-" + c} f={f + 1} c={c} l={l} p={rampa(t, M.feli - 0.4 + (f * 4 + c) * 0.08, 0.3)} />))}
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="RACI" nombre="matriz de asignación de responsabilidades" x={540} y={1000} tam={190} ancho={36} />
      <Chip x={540} y={900} ic="📘" txt="plan de gestión de los recursos" p={rampa(t, M.plan10 - 0.3, 0.35)} tam={46} fondo="#DDE3FF" giro={-2} />
      <Chip x={540} y={1030} ic="🤝" txt="y aparte: acta de constitución del equipo" p={rampa(t, M.acta - 0.3, 0.35)} tam={42} fondo="#FFF0C8" giro={2} />
      <Chispas x={540} y={600} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={370} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.05, x: 540, y: 860 }]);
  const llega = rampa(t, M.dueno - 0.5, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={300} txt="📅 lunes" p={rampa(t, S(11) - 0.2, 0.4)} tam={60} fondo="#FFFDF6" giro={-2} />
      <Chip x={540} y={470} ic="🌾" txt="harina → R: Ramón ✅" p={rampa(t, M.dueno - 0.3, 0.35)} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={1} />
      <Costal x={lerp(-200, 540, sale(llega))} y={1330 - 120 * pulso(t, M.dueno - 0.5 + 0.6, 0.35)} lleno={1} />
      <Actor esp={RAMON.esp} x={200} y={1580} t={t} alto={430} semilla={RAMON.semilla} cara="feliz" bd={-90 * pulso(t, M.dueno - 0.3, 1)} salto={50 * pulso(t, M.esperando - 0.2, 0.5)} />
      <Actor esp={CARMEN.esp} x={880} y={1580} t={t} alto={410} semilla={CARMEN.semilla} cara={t > M.dueno ? "estrellas" : "tranquila"} salto={50 * pulso(t, M.esperando, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={780} h={200} txt="🧩 tu matriz RACI" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {["1. tarea: ___  R · A · C · I", "2. tarea: ___  R · A · C · I", "3. tarea: ___  R · A · C · I"].map((s, k) =>
        <Chip key={k} x={540} y={620 + k * 150} ic="" txt={s} p={rampa(t, M.tres - 0.3 + k * 0.2, 0.3)} tam={44} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "matriz") return <MatrizPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.cree1 - 0.3, "pop-suave", 0.25); fx(M.cree2 - 0.3, "pop-suave", 0.25); fx(M.lunes - 0.2, "el-hueco", 0.3); fx(M.harina1 - 0.3, "el-bloque-cae", 0.25);
fx(M.nadie - 0.3, "pop-suave", 0.25);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-caja-pesada", 0.3);
[0, 1, 2].forEach((k) => fx(M.filas - 0.4 + k * 0.2, "el-marcador", 0.2)); [0, 1, 2, 3].forEach((k) => fx(M.columnas - 0.6 + k * 0.16, "el-marcador", 0.2));
LEYENDA.forEach((L) => fx(L.m() - 0.3, "pop-suave", 0.26));
HARINA.forEach((h) => fx(h.m() - 0.25, "sello", 0.3));
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.dos - 0.3, "sello", 0.28);
sfxReto(fx, RETO.t0);
fx(M.no + 0.1, "el-marcador", 0.3); fx(M.sola - 0.3, "pop-suave", 0.28);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.plan10 - 0.3, "pop-suave", 0.26); fx(M.acta - 0.3, "pop-suave", 0.26);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.dueno - 0.5, "el-whoosh", 0.25); fx(M.dueno + 0.1, "el-bloque-cae", 0.3); fx(M.dueno - 0.3, "el-correcto", 0.28);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.tres - 0.3 + k * 0.2, "pop-suave", 0.22));

const CLAVE = /^(filas|columnas\.?|letra\.?|R:?|A:?|C:?|I:?|responde,?|No\.?|sola|Felicidades:?|RACI\.?|recursos,?|dueño,?)[.,:;?…!¡»]*$/;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP36F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp36f-raci.mp3", golpes: GOLPES, reto: RETO });
