/*
 * Gestión de Proyectos · GP-50 «Desarrollar el equipo», formato «Felicidades» (gp50f).
 * Una idea: la escalera de Tuckman: formación, turbulencia, normalización, desempeño y disolución. Es común ir en
 *   orden, pero un equipo puede estancarse o volver a una etapa anterior.
 * Fuente: PMBOK 6.ª ed., Parte 1, 9.4 Desarrollar el Equipo (escalera de Tuckman, cinco etapas; estancarse o regresar
 *   a una etapa anterior).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Globo, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  nuevo: W(1, "nuevo", 0.2), lado: W(1, "lado", 0.6), hablan: W(1, "hablan", 0.95),
  verdad: W(2, "verdad", 0.9),
  conocen: W(3, "conocen", 0.3), formacion: W(3, "formación", 0.9),
  chocan: W(4, "chocan", 0.1), temprano: W(4, "temprano", 0.35), tarde: W(4, "tarde", 0.55), turbulencia: W(4, "turbulencia", 0.95),
  reglas: W(5, "reglas", 0.25), confiar: W(5, "confiar", 0.55), normalizacion: W(5, "normalización", 0.95),
  unidad: W(6, "unidad", 0.3), desempeno: W(6, "desempeño", 0.45), disolucion: W(6, "disolución", 0.7), despiden: W(6, "despiden", 0.97),
  trampa: W(7, "trampa", 0.2), baja: W(7, "baja", 0.95),
  no: W(8, "No", 0.03), estancarse: W(8, "estancarse", 0.3), anterior: W(8, "anterior", 0.95),
  feli: W(9, "Felicidades", 0.05),
  sirve: W(10, "sirve", 0.1), etapa10: W(10, "etapa", 0.45), avanzar: W(10, "avanzar", 0.95),
  ahora: W(11, "Ahora", 0.05), tuckman11: W(11, "Tuckman", 0.6),
};
const RETO = { t0: E(7) + 0.2, a: "Siempre sube", b: "Puede bajar", gana: "b", y: 1000, pregunta: "¿Un equipo siempre sube?" };
const GOLPES = [{ t: M.hablan, f: 0.35 }, { t: M.formacion, f: 0.4 }, { t: M.turbulencia, f: 0.55 }, { t: M.normalizacion, f: 0.4 }, { t: M.desempeno, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "escalera", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const sep = rampa(t, M.lado - 0.4, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={230} txt="🆕 equipo nuevo" p={rampa(t, 0.05, 0.35)} tam={56} fondo="#FFF0C8" giro={-2} />
      {[0, 1].map((k) => <div key={k} style={{ position: "absolute", left: [355, 715][k], top: 900, width: 14, height: 700, background: TINTA, opacity: 0.5 * sep, borderRadius: 7 }} />)}
      <Chip x={540} y={480} ic="🤐" txt="casi no hablan" p={rampa(t, M.hablan - 0.4, 0.35)} tam={50} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Chip x={540} y={640} ic="🤝" txt="¿cómo se vuelven equipo?" p={rampa(t, M.verdad - 0.6, 0.35)} tam={46} fondo="#FFFDF6" giro={-1} />
      <Actor esp={RAMON.esp} x={lerp(380, 180, sale(sep))} y={1640} t={t} alto={380} semilla={RAMON.semilla} cara="tranquila" />
      <Actor esp={PIA.esp} x={540} y={1660} t={t} alto={360} semilla={PIA.semilla} cara={t > M.hablan - 0.4 ? "triste" : "tranquila"} />
      <Actor esp={CARMEN.esp} x={lerp(700, 900, sale(sep))} y={1640} t={t} alto={380} semilla={CARMEN.semilla} cara="tranquila" />
    </EscenaV3>
  );
}

const ESC = [
  { txt: "formación", ic: "👋", m: () => M.formacion },
  { txt: "turbulencia", ic: "⚡", m: () => M.turbulencia },
  { txt: "normalización", ic: "🤝", m: () => M.normalizacion },
  { txt: "desempeño", ic: "🚀", m: () => M.desempeno },
  { txt: "disolución", ic: "👋", m: () => M.disolucion },
];
const SX = 60, SW = 192, SB = 1500, SH = 150;
const HITOS = () => [M.conocen - 0.2, M.chocan - 0.2, M.reglas - 0.2, M.unidad - 0.3, M.disolucion - 0.2];
function Escalera({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(6) - 0.2, b: E(6), s: 1.03, x: 560, y: 860 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  /* escalón actual del grupo */
  const hitos = HITOS();
  let paso = -1; hitos.forEach((h, k) => { if (t > h) paso = k; });
  const baja = rampa(t, M.estancarse - 0.2, 0.6) * (1 - rampa(t, S(9) - 0.5, 0.3));
  let nivel = paso;
  const sube = paso >= 0 ? rampa(t, hitos[paso], 0.5) : 0;
  let pos = paso < 0 ? 0 : paso - 1 + sale(sube);
  if (paso === 0) pos = 0;
  if (t > M.trampa - 0.4) pos = 3; /* en la trampa vuelven al desempeño */
  if (baja > 0) pos = lerp(3, 1, sale(baja));
  const gx = SX + (pos + 0.5) * SW, gy = SB - (pos + 1) * SH;
  const pelea = pulso(t, M.temprano, 1.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={180} txt="🪜 la escalera del equipo" p={rampa(t, S(3) - 0.3, 0.35)} tam={50} fondo="#FFF0C8" giro={-1} />
      {ESC.map((e, k) => {
        const p = rampa(t, HITOS()[k] - 0.4, 0.4);
        return p > 0 && (
          <div key={k}>
            <div style={{ position: "absolute", left: SX + k * SW, top: SB - (k + 1) * SH, width: SW - 6, height: (k + 1) * SH + 60, background: k === 3 ? "#BFE8C9" : k === 1 ? "#FFD3C8" : "#F2D9A6", border: `8px solid ${TINTA}`, borderRadius: 16, transform: `scaleY(${sale(p)})`, transformOrigin: "50% 100%" }} />
            <div style={{ position: "absolute", left: SX + k * SW - 20, top: SB - (k + 1) * SH + 18, width: SW + 34, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: TINTA, opacity: p }}>{e.ic}<br />{e.txt}</div>
          </div>
        );
      })}
      {nivel >= 0 && rampa(t, HITOS()[0] - 0.1, 0.3) > 0 && <>
        <Actor esp={RAMON.esp} x={gx - 75 - 40 * pelea} y={gy + 20} t={t} alto={230} semilla={RAMON.semilla} cara={pelea > 0.3 ? "triste" : "feliz"} op={enReto ? 0.5 : 1} bd={-90 * pelea} />
        <Actor esp={CARMEN.esp} x={gx + 75 + 40 * pelea} y={gy + 20} t={t} alto={230} semilla={CARMEN.semilla} cara={pelea > 0.3 ? "triste" : "feliz"} op={enReto ? 0.5 : 1} bi={-90 * pelea} />
        <Actor esp={PIA.esp} x={gx} y={gy + 30} t={t} alto={210} semilla={PIA.semilla} cara={baja > 0.5 ? "triste" : "feliz"} op={enReto ? 0.5 : 1} />
      </>}
      <Globo x={260} y={330} w={380} txt="«¡temprano!»" p={pulso(t, M.temprano - 0.2, 1.4)} cx={200} tam={44} />
      <Globo x={800} y={330} w={340} txt="«¡tarde!»" p={pulso(t, M.tarde - 0.2, 1.4)} cx={860} tam={44} />
      <Chip x={540} y={340} ic="⬇️" txt="pueden volver atrás" p={rampa(t, M.anterior - 0.6, 0.35)} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={-1} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 190 + k * 140, top: 640 - k * 90, width: 134, height: 110 + k * 90, background: k === 3 ? "#BFE8C9" : "#F2D9A6", border: `7px solid ${TINTA}`, borderRadius: 12, boxShadow: `0 0 ${50 * luz}px rgba(255,214,120,${0.7 * luz})` }} />)}
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="TUCKMAN" nombre="la escalera de" x={540} y={1000} tam={160} ancho={50} />
      <Chispas x={540} y={500} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={360} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={CARMEN.esp} x={540} y={1660} t={t} alto={320} semilla={CARMEN.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.4, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={410} semilla={PIA.semilla} cara="estrellas"
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 860 }]);
  const R0 = M.sirve + 0.3;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={250} txt="📍 ¿dónde está mi equipo?" p={rampa(t, R0, 0.35)} tam={52} fondo="#FFF0C8" giro={-1} />
      <Chip x={540} y={500} ic="⚡" txt="turbulencia → escuchar a los dos" p={rampa(t, M.etapa10, 0.35)} tam={42} fondo="#FFFDF6" giro={2} />
      <Chip x={540} y={650} ic="🏆" txt="reconocer lo bueno, siempre" p={rampa(t, M.etapa10 + 0.5, 0.35)} tam={42} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      <Actor esp={RAMON.esp} x={180} y={1620} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, M.avanzar - 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={540} y={1660} t={t} alto={360} semilla={PIA.semilla} cara="guino" bd={-90 * pulso(t, R0, 1)} />
      <Actor esp={CARMEN.esp} x={900} y={1620} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" salto={40 * pulso(t, M.avanzar, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="🪜 ¿en qué escalón está tu equipo?" tam={44} p={rampa(t, S(11) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {ESC.map((e, k) => <Chip key={k} x={540} y={560 + k * 120} ic="⬜" txt={`${e.ic} ${e.txt}`} p={rampa(t, M.tuckman11 - 0.5 + k * 0.15, 0.3)} tam={42} fondo="#FFFDF6" giro={[2, -1, 1, -2, 1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1560} t={t} alto={420} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "escalera") return <Escalera t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.22); fx(M.lado - 0.4, "desliza", 0.22); fx(M.hablan - 0.4, "el-hueco", 0.26); fx(M.verdad - 0.6, "pop-suave", 0.2);
fx(S(3) - 0.35, "el-whoosh", 0.3);
[M.conocen, M.chocan, M.reglas, M.unidad, M.disolucion].forEach((m, k) => fx(m - (k === 3 ? 0.7 : 0.6), "el-bloque-cae", 0.22));
[M.conocen - 0.2, M.chocan - 0.2, M.reglas - 0.2, M.unidad - 0.3, M.disolucion - 0.2].forEach((m) => fx(m, "pasos", 0.2));
fx(M.temprano - 0.2, "pop-suave", 0.22); fx(M.tarde - 0.2, "pop-suave", 0.22); fx(M.turbulencia - 0.3, "trueno", 0.14);
fx(M.confiar - 0.2, "el-correcto", 0.22); fx(M.desempeno - 0.2, "ding", 0.24); fx(M.despiden - 0.4, "campana", 0.18);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.estancarse - 0.2, "desliza", 0.26); fx(M.anterior - 0.6, "pop-suave", 0.22);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(S(10) - 0.3, "el-whoosh", 0.3); fx(M.sirve + 0.3, "pop-suave", 0.22); fx(M.etapa10, "pop-suave", 0.2); fx(M.etapa10 + 0.5, "el-correcto", 0.22);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2, 3, 4].forEach((k) => fx(M.tuckman11 - 0.5 + k * 0.15, "pop-suave", 0.16));

const CLAVE = /^(formación\.?|turbulencia\.?|normalización\.?|desempeño\.?|disolución:?|No\.?|estancarse|Felicidades:?|Tuckman\.?|Tuckman)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP50F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp50f-tuckman.mp3", golpes: GOLPES, reto: RETO });
