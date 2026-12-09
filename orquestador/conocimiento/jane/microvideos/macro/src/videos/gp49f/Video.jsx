/*
 * Gestión de Proyectos · GP-49 «Adquirir recursos», formato «Felicidades» (gp49f).
 * Una idea: se elige con criterios ponderados (análisis de decisiones con múltiples criterios), no a ojo ni solo por
 *   precio. El resultado son las asignaciones del equipo (rol y responsabilidades); aparte, los calendarios de recursos.
 * Cuentas: disponibilidad ×2, costo ×1, experiencia ×1, notas de 1 a 5. Ramón 5·2+3+4 = 17; Carmen 2·2+5+3 = 12;
 *   Don Tito 3·2+2+5 = 13.
 * Fuente: PMBOK 6.ª ed., Parte 1, 9.3 Adquirir Recursos: 9.3.2.1 análisis de decisiones con múltiples criterios
 *   (disponibilidad, costo, capacidad, experiencia…, ponderados); 9.3.3.2 asignaciones del equipo del proyecto;
 *   9.3.3.3 calendarios de recursos.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Hoja, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  crece: W(1, "crece", 0.15), ayudante: W(1, "ayudante", 0.45), tres: W(1, "tres", 0.8),
  elige2: W(2, "elige", 0.2), ojo: W(2, "ojo", 0.6), caro: W(2, "caro", 0.95),
  criterios: W(3, "criterios", 0.2), disponibilidad: W(3, "disponibilidad", 0.45), costo: W(3, "costo", 0.7), experiencia: W(3, "experiencia", 0.95),
  peso: W(4, "peso", 0.25), doble: W(4, "doble", 0.95),
  califica: W(5, "califica", 0.15), cinco: W(5, "cinco", 0.4), diecisiete: W(5, "diecisiete", 0.65), doce: W(5, "doce", 0.95),
  trampa: W(6, "trampa", 0.15), menos: W(6, "menos", 0.6), gana6: W(6, "Gana", 0.9),
  no: W(7, "No", 0.03), pesos: W(7, "pesos", 0.75), ramon7: W(7, "Ramón", 0.95),
  feli: W(8, "Felicidades", 0.05),
  rol: W(9, "rol", 0.45), responsabilidades: W(9, "responsabilidades", 0.9),
  aparte: W(10, "aparte", 0.1), calendario: W(10, "calendario", 0.25), jueves: W(10, "jueves", 0.5), horno: W(10, "horno", 0.8), viernes: W(10, "viernes", 0.97),
  sirve: W(11, "sirve", 0.1), correcta: W(11, "correcta", 0.6),
  ahora: W(12, "Ahora", 0.05), criterios12: W(12, "criterios", 0.4), equipo12: W(12, "equipo", 0.95),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, la más barata", b: "No, la que más suma", gana: "b", y: 1000, pregunta: "Carmen cobra menos. ¿Gana ella?" };
const GOLPES = [{ t: M.tres, f: 0.4 }, { t: M.caro, f: 0.4 }, { t: M.doble, f: 0.45 }, { t: M.diecisiete, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.ramon7, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "tabla", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(8) - 0.25, entra: "destello" },
  { tipo: "calendario", desde: S(10) - 0.3, entra: "barrido" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const TITO = { esp: "panda", semilla: 4 };
const CAND = [RAMON, CARMEN, TITO];

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const ojo = rampa(t, M.ojo - 0.4, 0.4);
  const apunta = ojo > 0 ? [180, 540, 900][Math.floor((t * 3) % 3)] : 540;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={230} txt="🧑‍🍳 se busca ayudante" p={rampa(t, 0.05, 0.35)} tam={56} fondo="#FFF0C8" giro={-2} />
      <Chip x={540} y={420} ic="📈" txt="la feria crece" p={rampa(t, M.crece - 0.4, 0.3) * (1 - ojo)} tam={48} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      {ojo > 0 && <div style={{ position: "absolute", left: apunta - 70, top: 1000, fontSize: 130, transform: `scale(${rebote(ojo)})` }}>👇</div>}
      <Chip x={540} y={420} ic="🎲" txt="¿a ojo? puede salir caro" p={rampa(t, M.ojo - 0.3, 0.35)} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={-1} />
      {CAND.map((c, k) => <Actor key={k} esp={c.esp} x={[180, 540, 900][k]} y={1640} t={t} alto={380} semilla={c.semilla} cara="feliz" op={rampa(t, M.tres - 0.5 + k * 0.15, 0.3)} salto={40 * pulso(t, M.tres - 0.4 + k * 0.15, 0.5)} />)}
    </EscenaV3>
  );
}

const CRIT = [{ ic: "📅", txt: "disponible", m: () => M.disponibilidad, peso: 2, n: [5, 2, 3] }, { ic: "💰", txt: "costo", m: () => M.costo, peso: 1, n: [3, 5, 2] }, { ic: "⭐", txt: "experiencia", m: () => M.experiencia, peso: 1, n: [4, 3, 5] }];
const NOM = ["🐶 Ramón", "🐱 Carmen", "🐼 Tito"];
const TOT = [17, 12, 13];
function Tabla({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(5) - 0.2, b: S(5) + 0.6, s: 1.04, x: 540, y: 860 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8);
  const X = [60, 380, 530, 720, 890], Y0 = 160, RH = 130;
  const celda = (x, y, w, txt, p, fondo = "#FFFDF6", tam = 44, color = TINTA) => p > 0 && <div style={{ position: "absolute", left: x, top: y, width: w, height: RH - 16, background: fondo, border: `6px solid ${TINTA}`, borderRadius: 14, fontFamily: "Sora", fontWeight: 800, fontSize: tam, color, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${rebote(p)})`, whiteSpace: "nowrap" }}>{txt}</div>;
  const cal = (k, j) => rampa(t, M.califica - 0.2 + (k * 3 + j) * 0.12, 0.3);
  const gana = rampa(t, M.ramon7 - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {[0, 1, 2].map((j) => celda(X[2] + j * 175 + 10, Y0, 160, NOM[j].split(" ")[0], rampa(t, M.criterios - 0.6, 0.3), "#FFF0C8", 70))}
      {CRIT.map((c, k) => (
        <div key={k}>
          {celda(X[0], Y0 + (k + 1) * RH, 310, `${c.ic} ${c.txt}`, rampa(t, c.m() - 0.3, 0.3), "#FFFDF6", 38)}
          {celda(X[1] - 20, Y0 + (k + 1) * RH, 140, `×${c.peso}`, rampa(t, (k === 0 ? M.doble : M.peso) - 0.4, 0.3), c.peso > 1 ? "#FFE08A" : "#FFFDF6", 46)}
          {[0, 1, 2].map((j) => celda(X[2] + j * 175 + 10, Y0 + (k + 1) * RH, 160, String(c.n[j]), cal(k, j), k === 1 && j === 1 ? "#DDF5E6" : "#FFFDF6", 54))}
        </div>
      ))}
      {celda(X[0], Y0 + 4 * RH + 20, 460, "Σ total", rampa(t, M.diecisiete - 0.6, 0.3), "#FFE08A", 46)}
      {[0, 1, 2].map((j) => celda(X[2] + j * 175 + 10, Y0 + 4 * RH + 20, 160, String(TOT[j]), rampa(t, (j === 0 ? M.diecisiete : j === 1 ? M.doce : M.doce + 0.3) - 0.4, 0.3), j === 0 ? (gana > 0 ? "#BFE8C9" : "#FFE08A") : "#FFFDF6", 60, j === 0 ? VERDE3 : TINTA))}
      {gana > 0 && <div style={{ position: "absolute", left: X[2] + 5, top: Y0 - 10, width: 172, height: 5 * RH + 30, border: `10px solid ${VERDE3}`, borderRadius: 20, transform: `scale(${rebote(gana)})`, boxShadow: `0 0 ${40 * gana}px rgba(60,170,100,.6)` }} />}
      <Chip x={540} y={890} ic="💰" txt="la más barata ≠ la mejor" p={rampa(t, M.menos - 0.4, 0.35) * (1 - rampa(t, S(8) - 0.6, 0.3))} tam={42} fondo="#FFE1D8" marca={ROJO3} giro={-1} />
      {CAND.map((c, k) => <Actor key={k} esp={c.esp} x={[180, 540, 900][k]} y={1690} t={t} alto={300} semilla={c.semilla} cara={gana > 0 ? (k === 0 ? "estrellas" : "tranquila") : "feliz"} op={enReto ? 0.5 : 1} salto={k === 0 ? 60 * pulso(t, M.ramon7, 0.5) : 0} />)}
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const filas = [
    { ic: "🐶", txt: "Ramón · hornero", t0: M.rol - 0.3, y: 130, tam: 44 },
    { ic: "🐱", txt: "Carmen · caja", t0: M.rol, y: 205, tam: 44 },
    { ic: "🐹", txt: "Pía · dirige", t0: M.responsabilidades - 0.3, y: 280, tam: 44 },
  ];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={170} w={620} h={400} titulo="👥 rol de cada uno" filas={filas} t={t} p={rampa(t, M.feli + 0.3, 0.5)} brillo={luz} giro={-1} />
      <Logro t={t} t0={M.feli + 0.1} hasta={S(10) + 0.2} termino="ASIGNACIONES" nombre="del equipo del proyecto" x={540} y={1000} tam={110} ancho={48} />
      <Chispas x={540} y={400} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara="estrellas"
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

const DIAS = ["L", "M", "X", "J", "V", "S", "D"];
function Calendario({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(10), b: E(10), s: 1.05, x: 540, y: 860 }]);
  const X0 = 300, CW = 100;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={220} txt="📅 calendario de recursos" p={rampa(t, M.calendario - 0.4, 0.35)} tam={52} fondo="#FFF0C8" giro={-1} />
      {DIAS.map((d, k) => <div key={k} style={{ position: "absolute", left: X0 + k * CW, top: 400, width: CW - 10, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: TINTA, opacity: rampa(t, M.calendario - 0.2 + k * 0.05, 0.3) }}>{d}</div>)}
      {[{ ic: "🐶", m: M.jueves, de: 3, a: 7, c: "#BFE8C9" }, { ic: "🔥", m: M.horno, de: 4, a: 7, c: "#FFE08A" }].map((r, k) => {
        const p = sale(rampa(t, r.m - 0.3, 0.6));
        return (
          <div key={k}>
            <div style={{ position: "absolute", left: 120, top: 510 + k * 170, fontSize: 100, opacity: rampa(t, r.m - 0.4, 0.3) }}>{r.ic}</div>
            <div style={{ position: "absolute", left: X0, top: 520 + k * 170, width: 7 * CW - 10, height: 110, border: `6px solid ${TINTA}`, borderRadius: 20, background: "#FFFDF6", opacity: rampa(t, r.m - 0.4, 0.3) }} />
            <div style={{ position: "absolute", left: X0 + r.de * CW, top: 520 + k * 170, width: (r.a - r.de) * CW * p - 10, height: 110, background: r.c, border: `6px solid ${TINTA}`, borderRadius: 20 }} />
          </div>
        );
      })}
      <Chip x={540} y={950} ic="➕" txt="salida aparte" p={rampa(t, M.aparte, 0.35)} tam={44} fondo="#DDE3FF" marca={AZUL3} giro={2} />
      <Actor esp={RAMON.esp} x={200} y={1640} t={t} alto={400} semilla={RAMON.semilla} cara="feliz" bd={-90 * pulso(t, M.jueves - 0.3, 1)} />
      <Actor esp={PIA.esp} x={880} y={1640} t={t} alto={400} semilla={PIA.semilla} cara="feliz" bi={-90 * pulso(t, M.horno - 0.3, 1)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const R0 = M.sirve + 0.3;
  const P = [{ ic: "🔥", txt: "horno → Ramón" }, { ic: "🧾", txt: "caja → Carmen" }, { ic: "🧭", txt: "dirigir → Pía" }];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {P.map((p, k) => <Chip key={k} x={540} y={350 + k * 150} ic={p.ic} txt={p.txt} p={rampa(t, R0 + k * 0.3, 0.3)} tam={54} fondo="#FFFDF6" giro={[-2, 1, -1][k]} />)}
      <Rotulo x={540} y={900} txt="✅ la persona correcta, a tiempo" p={rampa(t, M.correcta - 0.4, 0.35)} tam={48} fondo="#DDF5E6" giro={1} />
      <Actor esp={RAMON.esp} x={180} y={1620} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, R0, 0.5)} />
      <Actor esp={CARMEN.esp} x={540} y={1660} t={t} alto={340} semilla={CARMEN.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.3, 0.5)} />
      <Actor esp={PIA.esp} x={900} y={1620} t={t} alto={380} semilla={PIA.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.6, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="⚖️ tus criterios" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {[0, 1, 2].map((k) => <Chip key={k} x={540} y={620 + k * 150} ic={["1️⃣", "2️⃣", "3️⃣"][k]} txt="criterio: ______ × __" p={rampa(t, M.criterios12 - 0.3 + k * 0.25, 0.3)} tam={46} fondo="#FFFDF6" giro={[2, -1, 1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "tabla") return <Tabla t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "calendario") return <Calendario t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-madera-cae", 0.22); fx(M.crece - 0.4, "sube", 0.2); [0, 1, 2].forEach((k) => fx(M.tres - 0.5 + k * 0.15, "pop-suave", 0.2));
fx(M.ojo - 0.4, "redoble", 0.18); fx(M.caro - 0.3, "el-hueco", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); CRIT.forEach((c) => fx(c.m() - 0.3, "el-bloque-cae", 0.2)); fx(M.doble - 0.4, "ding", 0.24);
for (let k = 0; k < 9; k++) fx(M.califica - 0.2 + k * 0.12, "toc", 0.14);
fx(M.diecisiete - 0.4, "el-caja-registradora", 0.24); fx(M.doce - 0.4, "pop-suave", 0.2);
fx(M.trampa - 0.15, "el-hueco", 0.3); fx(M.menos - 0.4, "monedas", 0.2);
sfxReto(fx, RETO.t0);
fx(M.ramon7 - 0.3, "el-correcto", 0.28);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); [M.rol - 0.3, M.rol, M.responsabilidades - 0.3].forEach((m) => fx(m, "el-marcador", 0.2));
fx(S(10) - 0.3, "el-whoosh", 0.3); fx(M.jueves - 0.3, "sube", 0.2); fx(M.horno - 0.3, "sube", 0.2); fx(M.aparte, "pop-suave", 0.2);
fx(S(11) - 0.3, "el-whoosh", 0.3); [0, 1, 2].forEach((k) => fx(M.sirve + 0.3 + k * 0.3, "pop-suave", 0.22)); fx(M.correcta - 0.4, "el-correcto", 0.26);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.criterios12 - 0.3 + k * 0.25, "pop-suave", 0.22));

const CLAVE = /^(criterios:?|peso:?|doble\.?|diecisiete|doce\.?|No\.?|pesos:?|Ramón\.?|Felicidades:?|asignaciones|calendario|correcta,?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP49F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp49f-asignaciones.mp3", golpes: GOLPES, reto: RETO });
