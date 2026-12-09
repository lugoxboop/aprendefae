/*
 * Gestión de Proyectos · GP-45 «Planificar el involucramiento de los interesados», formato «Felicidades» (gp45f).
 * Una idea: matriz de evaluación del involucramiento: cinco niveles; C = nivel actual, D = nivel deseado; la distancia
 *   entre C y D dice dónde poner el esfuerzo y alimenta el plan de involucramiento de los interesados.
 * Fuente: PMBOK 6.ª ed., Parte 1, 13.2 Planificar el Involucramiento de los Interesados (pp. 516-522): 13.2.2.5
 *   representación de datos, matriz de evaluación del involucramiento: desconocedor, reticente, neutral, de apoyo,
 *   líder; Gráfico 13-6 con C (actual) y D (deseado); 13.2.3.1 plan de involucramiento de los interesados
 *   (estrategias y acciones; puede ser formal o informal).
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
  tito1: W(1, "Tito", 0.1), nada: W(1, "nada", 0.45), permiso: W(1, "permiso", 0.85),
  suma: W(2, "suma", 0.4),
  tabla: W(3, "tabla", 0.15), desconocedor: W(3, "desconocedor", 0.5), reticente: W(3, "reticente", 0.62), neutral: W(3, "neutral", 0.74), apoyo3: W(3, "apoyo", 0.86), lider3: W(3, "líder", 0.97),
  C4: W(4, "C", 0.25), hoy: W(4, "hoy", 0.45), desconocedor4: W(4, "desconocedor", 0.95),
  D5: W(5, "D", 0.2), apoyo5: W(5, "apoyo", 0.95),
  ramon: W(6, "Ramón", 0.05), lider6: W(6, "líder", 0.25), misma: W(6, "misma", 0.8),
  trampa: W(7, "trampa", 0.2), lider7: W(7, "líder", 0.9),
  no: W(8, "No", 0.05), necesita: W(8, "necesita", 0.9),
  feli: W(9, "Felicidades", 0.05),
  distancia: W(10, "distancia", 0.1), esfuerzo: W(10, "esfuerzo", 0.5), plan10: W(10, "plan", 0.8),
  sirve: W(11, "sirve", 0.1), primero: W(11, "primero", 0.5), llevarlo: W(11, "llevarlo", 0.95),
  ahora: W(12, "Ahora", 0.05), tres: W(12, "tres", 0.3),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, a todos", b: "No, lo necesario", gana: "b", y: 1000, pregunta: "¿Todos deben llegar a «líder»?" };
const GOLPES = [{ t: M.permiso, f: 0.45 }, { t: M.tabla, f: 0.4 }, { t: M.C4, f: 0.45 }, { t: M.D5, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "matriz", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const TITO = { esp: "panda", semilla: 4 };

const NIV = ["desco-\nnocedor", "reti-\ncente", "neutral", "de\napoyo", "líder"];
const FIL = [{ ic: "🐼", txt: "Don Tito" }, { ic: "🐶", txt: "Ramón" }, { ic: "🐱", txt: "Carmen" }];
const GX = 60, GY = 230, C0 = 220, CW = 152, HH = 130, RH = 140;
const cx = (c) => GX + C0 + c * CW + CW / 2, cy = (f) => GY + HH + f * RH + RH / 2;
function Matriz({ t, d, brillo = 0, op = 1 }) {
  const w = C0 + 5 * CW, h = HH + 3 * RH;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, opacity: op }}>
      <div style={{ position: "absolute", left: GX - 16, top: GY - 16, width: w + 32, height: h + 32, background: "#FFFDF6", border: `8px solid ${TINTA}`, borderRadius: 20,
        boxShadow: `14px 18px 0 rgba(60,35,15,.2)${brillo ? `, 0 0 ${70 * brillo}px ${22 * brillo}px rgba(255,214,120,.8)` : ""}`, transform: `scale(${rebote(Math.min(1, d * 3))})` }} />
      {NIV.map((n, k) => <div key={k} style={{ position: "absolute", left: GX + C0 + k * CW, top: GY, width: CW, height: HH, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", whiteSpace: "pre-line",
        fontFamily: "Sora", fontWeight: 800, fontSize: 34, lineHeight: 1.05, color: TINTA, background: ["#E6E1EE", "#FFE1D8", "#F2EDE3", "#DDF5E6", "#FFF0C8"][k], borderLeft: `4px solid ${TINTA}`, opacity: rampa(d, 0.25 + k * 0.12, 0.1), boxSizing: "border-box" }}>{n}</div>)}
      {FIL.map((f, k) => <div key={k} style={{ position: "absolute", left: GX, top: GY + HH + k * RH, width: w, height: RH, borderTop: `4px solid ${TINTA}`, fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, lineHeight: `${RH}px`, paddingLeft: 10, opacity: rampa(d, 0.1 + k * 0.08, 0.1), whiteSpace: "nowrap", boxSizing: "border-box" }}>{f.ic} {f.txt}</div>)}
      {[1, 2, 3, 4].map((k) => <div key={"l" + k} style={{ position: "absolute", left: GX + C0 + k * CW, top: GY + HH, width: 4, height: 3 * RH, background: "rgba(42,30,23,.35)", opacity: rampa(d, 0.7, 0.1) }} />)}
    </div>
  );
}
function Marca({ f, c, l, p, dx = 0, tacha = 0, op = 1 }) {
  if (p <= 0) return null;
  const col = l === "C" ? AZUL3 : VERDE3;
  return (
    <div style={{ position: "absolute", left: cx(c) - 40 + dx, top: cy(f) - 40, width: 80, height: 80, borderRadius: 16, background: "#FFFDF6", border: `7px solid ${col}`, opacity: op,
      transform: `scale(${rebote(Math.min(1, p))})`, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 54, lineHeight: "68px", color: col }}>
      {l}
      {tacha > 0 && <div style={{ position: "absolute", left: -12, top: 32, width: 104 * sale(tacha), height: 12, background: ROJO3, borderRadius: 6, transform: "rotate(-35deg)", transformOrigin: "0 50%" }} />}
    </div>
  );
}
function Brecha({ f, c0, c1, p, color = MANGO }) {
  if (p <= 0) return null;
  const x0 = cx(c0) + 44, x1 = cx(c1) - 44;
  return (
    <div style={{ position: "absolute", left: x0, top: cy(f) - 8, width: (x1 - x0) * sale(p), height: 16, background: color, borderRadius: 8, boxShadow: `0 0 0 4px ${TINTA}` }}>
      <div style={{ position: "absolute", right: -26, top: -16, width: 0, height: 0, borderTop: "24px solid transparent", borderBottom: "24px solid transparent", borderLeft: `30px solid ${TINTA}`, opacity: p > 0.9 ? 1 : 0 }} />
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 950 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={300} txt="🏠 el local de Don Tito" p={rampa(t, M.tito1 - 0.4, 0.35)} tam={54} fondo="#FFF0C8" giro={-2} />
      <Globo x={330} y={620} w={360} txt="🎪 ¿feria? ¿cuál?" p={rampa(t, M.nada - 0.4, 0.35)} cx={230} tam={44} />
      {rampa(t, M.permiso - 0.4, 0.4) > 0 && <div style={{ position: "absolute", left: 640, top: 560, fontSize: 200, transform: `scale(${rebote(rampa(t, M.permiso - 0.4, 0.4))}) rotate(${10 * Math.sin(t * 3)}deg)` }}>🔑</div>}
      <Chip x={760} y={880} ic="" txt="permiso: clave" p={rampa(t, M.permiso - 0.2, 0.3)} tam={46} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Rotulo x={540} y={1080} txt="🤔 ¿cómo lo sumo?" p={rampa(t, M.suma - 0.4, 0.3)} tam={56} fondo="#FFFDF6" giro={-1} />
      <Actor esp={TITO.esp} x={200} y={1590} t={t} alto={430} semilla={TITO.semilla} cara="tranquila" ladeo={8 * Math.sin(t * 1.5)} />
      <Actor esp={PIA.esp} x={880} y={1590} t={t} alto={430} semilla={PIA.semilla} cara={t > M.suma - 0.4 ? "tranquila" : "feliz"} bi={-90 * pulso(t, M.permiso - 0.3, 1.2)} />
    </EscenaV3>
  );
}

function MatrizPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 860 }, [{ a: S(4) - 0.2, b: S(4) + 0.6, s: 1.05, x: 520, y: 800 }, { a: S(6) - 0.2, b: S(6) + 0.6, s: 1.02, x: 540, y: 860 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.2;
  const d = (t - (S(3) - 0.35)) / ((M.lider3 + 0.3) - (S(3) - 0.35));
  const fantasma = rampa(t, M.lider7 - 0.3, 0.35), tacha = rampa(t, M.no + 0.1, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Matriz t={t} d={d} op={enReto ? 0.5 : 1} />
      <Marca f={0} c={0} l="C" p={rampa(t, M.C4 - 0.2, 0.35)} />
      <Marca f={0} c={3} l="D" p={rampa(t, M.D5 - 0.2, 0.35)} />
      <Brecha f={0} c0={0} c1={3} p={rampa(t, M.apoyo5 - 0.2, 0.6)} />
      <Marca f={1} c={4} l="C" p={rampa(t, M.lider6 - 0.3, 0.35)} dx={-30} />
      <Marca f={1} c={4} l="D" p={rampa(t, M.lider6, 0.35)} dx={30} />
      <Chip x={540} y={950} ic="✅" txt="Ramón: sin distancia" p={rampa(t, M.misma - 0.4, 0.35) * (1 - rampa(t, M.trampa - 0.3, 0.3))} tam={48} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      <Marca f={0} c={4} l="D" p={fantasma} tacha={tacha} op={1 - rampa(t, E(8), 0.4)} />
      <Chip x={540} y={1200} ic="🎯" txt="solo lo que el proyecto necesita" p={rampa(t, M.necesita - 0.6, 0.35)} tam={42} fondo="#FFF0C8" giro={1} />
      
      <Chip x={300} y={860} ic="" txt="C = hoy" p={rampa(t, M.hoy - 0.3, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={44} fondo="#DDE3FF" giro={-3} />
      <Chip x={760} y={860} ic="" txt="D = deseado" p={rampa(t, M.D5, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={44} fondo="#DDF5E6" giro={3} />
      <Actor esp={TITO.esp} x={enReto ? 110 : 150} y={1620} t={t} alto={370} semilla={TITO.semilla} cara={t > M.D5 ? "feliz" : "tranquila"} op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 930} y={1610} t={t} alto={390} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.tabla - 0.2, 1) - 80 * pulso(t, M.C4 - 0.3, 1) - 80 * pulso(t, M.D5 - 0.3, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = M.distancia - 0.35;
  const br = pulso(t, M.esfuerzo - 0.4, 1.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Matriz t={t} d={9} brillo={luz} />
      <Marca f={0} c={0} l="C" p={1} /><Marca f={0} c={3} l="D" p={1} /><Brecha f={0} c0={0} c1={3} p={1} color={br > 0 ? ROJO3 : MANGO} />
      <Marca f={1} c={4} l="C" p={1} dx={-30} /><Marca f={1} c={4} l="D" p={1} dx={30} />
      <Marca f={2} c={2} l="C" p={rampa(t, M.feli - 0.3, 0.3)} /><Marca f={2} c={3} l="D" p={rampa(t, M.feli - 0.1, 0.3)} /><Brecha f={2} c0={2} c1={3} p={rampa(t, M.feli, 0.4)} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="MATRIZ" nombre="de evaluación del involucramiento" x={540} y={1000} tam={170} ancho={38} />
      <Chip x={540} y={900} ic="📏" txt="la distancia C → D = el esfuerzo" p={rampa(t, M.distancia - 0.3, 0.35)} tam={44} fondo="#FFF0C8" giro={-2} />
      <Chip x={540} y={1040} ic="📘" txt="→ plan de involucramiento" p={rampa(t, M.plan10 - 0.3, 0.35)} tam={46} fondo="#DDE3FF" giro={2} />
      <Chispas x={540} y={460} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={TITO.esp} x={160} y={1600} t={t} alto={380} semilla={TITO.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const camina = rampa(t, S(11) + 0.2, 1.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={360} ic="1️⃣" txt="primero: Don Tito" p={rampa(t, M.primero - 0.4, 0.35)} tam={54} fondo="#FFF0C8" giro={-2} />
      <Chip x={540} y={520} ic="🎯" txt="hasta «de apoyo»" p={rampa(t, M.llevarlo - 0.5, 0.35)} tam={54} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      <div style={{ position: "absolute", left: 470, top: 860, fontSize: 140, transform: `scale(${rebote(rampa(t, M.llevarlo - 0.2, 0.4))})` }}>🤝</div>
      <Actor esp={TITO.esp} x={220} y={1590} t={t} alto={430} semilla={TITO.semilla} cara={t > M.llevarlo - 0.3 ? "feliz" : "tranquila"} />
      <Actor esp={PIA.esp} x={lerp(900, 640, sale(camina))} y={1590} t={t} alto={430} semilla={PIA.semilla} cara="feliz" bi={-80 * pulso(t, M.llevarlo - 0.3, 1)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="🧭 tu matriz" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {[0, 1, 2].map((k) => <Chip key={k} x={540} y={620 + k * 150} ic="" txt={`${k + 1}. ______   C: ____   D: ____`} p={rampa(t, M.tres - 0.3 + k * 0.2, 0.3)} tam={40} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} />)}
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
fx(M.tito1 - 0.4, "pop-suave", 0.25); fx(M.nada - 0.4, "pop-suave", 0.24); fx(M.permiso - 0.4, "el-campana-mesa", 0.25); fx(M.suma - 0.4, "el-hueco", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-caja-pesada", 0.28);
[M.desconocedor, M.reticente, M.neutral, M.apoyo3, M.lider3].forEach((m) => fx(m - 0.2, "el-marcador", 0.16));
fx(M.C4 - 0.2, "sello", 0.3); fx(M.D5 - 0.2, "sello", 0.3); fx(M.apoyo5 - 0.2, "el-sube", 0.24);
fx(M.lider6 - 0.3, "sello", 0.26); fx(M.misma - 0.4, "el-correcto", 0.26);
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.lider7 - 0.3, "pop-suave", 0.26);
sfxReto(fx, RETO.t0);
fx(M.no + 0.1, "el-marcador", 0.3); fx(M.necesita - 0.6, "pop-suave", 0.26);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.distancia - 0.3, "pop-suave", 0.26); fx(M.plan10 - 0.3, "pop-suave", 0.26);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) + 0.2, "pasos", 0.24); fx(M.primero - 0.4, "pop-suave", 0.24); fx(M.llevarlo - 0.2, "el-correcto", 0.26);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.tres - 0.3 + k * 0.2, "pop-suave", 0.22));

const CLAVE = /^(niveles:?|C|D|hoy|deseado|líder:?|«líder»\?|No\.?|necesita\.?|Felicidades:?|involucramiento\.?|distancia|esfuerzo,?)[.,:;?…!¡»]*$/;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP45F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp45f-involucramiento.mp3", golpes: GOLPES, reto: RETO });
