/*
 * Gestión de Proyectos · GP-35 «Planificar la gestión de la calidad», formato «Felicidades» (gp35f).
 * Una idea: definir el estándar, volverlo métrica (qué se mide, cómo, con qué meta), quién responde y qué se hace si falla;
 *   eso es el plan de gestión de la calidad, con sus métricas, que luego usa Controlar la Calidad.
 * Fuente: PMBOK 6.ª ed., Parte 1, 8.1 Planificar la Gestión de la Calidad (pp. 277-287): identificar requisitos y/o
 *   estándares de calidad y documentar cómo se demostrará el cumplimiento; 8.1.3.1 plan de gestión de la calidad
 *   (estándares, objetivos, roles y responsabilidades, procedimientos para no conformidades); 8.1.3.2 métricas de
 *   calidad: describen un atributo y cómo lo verificará Controlar la Calidad (ej.: defectos, tolerancia).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, Hoja, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  perfecto: W(1, "perfecto", 0.25), quemado: W(1, "quemado", 0.5), buen: W(1, "buen", 0.85),
  define: W(2, "define", 0.35), comprobar: W(2, "comprobar", 0.9),
  estandar: W(3, "estándar", 0.35), dorado: W(3, "dorado", 0.55), esponjoso: W(3, "esponjoso", 0.7), gramos: W(3, "gramos", 0.95),
  metrica4: W(4, "métrica", 0.2), quemados4: W(4, "quemados", 0.45), meta: W(4, "meta", 0.8), dos: W(4, "dos", 0.95),
  medira: W(5, "medirá", 0.2), pesa: W(5, "pesa", 0.5), anota: W(5, "anota", 0.95),
  responde: W(6, "responde", 0.35), falla: W(6, "falla", 0.95),
  trampa: W(7, "trampa", 0.2), rico7: W(7, "rico", 0.6),
  no: W(8, "No", 0.03), mide8: W(8, "mide", 0.35), rico8: W(8, "Rico", 0.7),
  feli: W(9, "Felicidades", 0.05),
  metricas10: W(10, "métricas", 0.2), controlar: W(10, "Controlar", 0.75),
  sirve: W(11, "sirve", 0.1), hecho: W(11, "hecho", 0.6), empezar: W(11, "empezar", 0.95),
  ahora: W(12, "Ahora", 0.05), define12: W(12, "define", 0.3),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, es métrica", b: "No, no se mide", gana: "b", y: 1000, pregunta: "¿«Que quede rico» es una métrica?" };
const GOLPES = [{ t: M.quemado, f: 0.5 }, { t: M.estandar, f: 0.4 }, { t: M.metrica4, f: 0.45 }, { t: M.pesa, f: 0.35 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "plan", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

/* un pan: q = 0 dorado → 1 quemado */
function Pan({ x, y, s = 1, q = 0, p = 1, giro = 0 }) {
  if (p <= 0) return null;
  const c = q > 0.5 ? "#4A3326" : "#E2A35A", c2 = q > 0.5 ? "#2C1E16" : "#F3C47E";
  return (
    <div style={{ position: "absolute", left: x - 150 * s, top: y - 90 * s, width: 300 * s, height: 180 * s, transform: `rotate(${giro}deg) scale(${rebote(Math.min(1, p))})` }}>
      <div style={{ position: "absolute", left: 20 * s, right: 20 * s, bottom: -14 * s, height: 26 * s, borderRadius: "50%", background: "rgba(40,22,8,.25)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: `${150 * s}px ${150 * s}px ${50 * s}px ${50 * s}px`, background: `radial-gradient(ellipse at 50% 30%, ${c2}, ${c})`, border: `${8 * s}px solid ${TINTA}` }} />
      {[0.3, 0.5, 0.7].map((f) => <div key={f} style={{ position: "absolute", left: 300 * f * s - 8 * s, top: 30 * s, width: 16 * s, height: 70 * s, borderRadius: 8 * s, background: "rgba(255,255,255,.35)", transform: "rotate(20deg)" }} />)}
      {q > 0.5 && <div style={{ position: "absolute", left: 120 * s, top: -60 * s, fontSize: 60 * s, opacity: 0.7 }}>💨</div>}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 900 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={290} y={500} txt="lunes" p={rampa(t, M.perfecto - 0.5, 0.3)} tam={48} fondo="#FFFDF6" giro={-2} />
      <Pan x={290} y={720} q={0} p={rampa(t, M.perfecto - 0.4, 0.4)} />
      <Rotulo x={790} y={500} txt="martes" p={rampa(t, M.quemado - 0.5, 0.3)} tam={48} fondo="#FFFDF6" giro={2} />
      <Pan x={790} y={720} q={1} p={rampa(t, M.quemado - 0.3, 0.4)} giro={4} />
      <Rotulo x={540} y={300} txt="🤔 ¿qué es «buen pan»?" p={rampa(t, M.buen - 0.4, 0.3)} tam={58} fondo="#FFF0C8" giro={-1} />
      <Rotulo x={540} y={1000} txt="sin definir = sin comprobar" p={rampa(t, M.define - 0.3, 0.3)} tam={50} fondo="#FFE1D8" giro={1} />
      <Actor esp={RAMON.esp} x={190} y={1580} t={t} alto={420} semilla={RAMON.semilla} cara={t > M.quemado ? "triste" : "feliz"} ladeo={8 * pulso(t, M.buen - 0.3, 1.2)} />
      <Actor esp={PIA.esp} x={880} y={1580} t={t} alto={430} semilla={PIA.semilla} cara={t > M.quemado ? "triste" : "feliz"}
        bi={-90 * pulso(t, M.comprobar - 0.6, 1.2)} bd={-90 * pulso(t, M.comprobar - 0.6, 1.2)} />
    </EscenaV3>
  );
}

/* 10 × 10 panes: 2 quemados */
function Cien({ x, y, t, t0, p = 1 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 220, top: y, width: 440, height: 440 }}>
      {Array.from({ length: 100 }, (_, k) => {
        const e = rampa(t, t0 + k * 0.008, 0.2);
        const malo = k === 37 || k === 82;
        return e > 0 && <div key={k} style={{ position: "absolute", left: (k % 10) * 44 + 4, top: Math.floor(k / 10) * 44 + 4, width: 36, height: 30, borderRadius: "18px 18px 8px 8px", background: malo ? "#3A2A20" : "#E2A35A",
          border: `3px solid ${TINTA}`, transform: `scale(${rebote(e)})`, boxShadow: malo ? `0 0 0 5px ${ROJO3}` : "none" }} />;
      })}
    </div>
  );
}

function PlanPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(4) - 0.2, b: S(4) + 0.6, s: 1.04, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.2;
  const filas = [
    { ic: "🎯", txt: "estándar: dorado, esponjoso, 100 g", t0: M.estandar - 0.3, y: 140, tam: 50 },
    { ic: "📏", txt: "métrica: quemados de cada 100 < 2", t0: M.metrica4 - 0.2, y: 225, tam: 50 },
    { ic: "⚖️", txt: "cómo: Ramón revisa 10 panes al día", t0: M.medira - 0.2, y: 310, tam: 50 },
    { ic: "🙋", txt: "quién responde y qué hacer si falla", t0: M.responde - 0.4, y: 395, tam: 50 },
  ];
  const cien = rampa(t, M.quemados4 - 0.4, 0.3) * (1 - rampa(t, S(5) - 0.3, 0.3));
  const pesa = rampa(t, M.pesa - 0.4, 0.4) * (1 - rampa(t, S(6) - 0.3, 0.3));
  const rico = rampa(t, M.rico7 - 0.3, 0.35), tacha = rampa(t, M.rico8 - 0.2, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={110} w={920} h={480} titulo="📘 plan de calidad + 📏 métricas" filas={filas} t={t} p={rampa(t, S(3) - 0.35, 0.5)} giro={-0.5} />
      <Pan x={540} y={780} s={1.1} q={0} p={rampa(t, M.dorado - 0.4, 0.4) * (1 - rampa(t, S(4) - 0.4, 0.3))} />
      {["dorado", "esponjoso", "100 g"].map((s, k) => <Chip key={k} x={[230, 540, 850][k]} y={980} ic="" txt={s} p={rampa(t, [M.dorado, M.esponjoso, M.gramos][k] - 0.3, 0.3) * (1 - rampa(t, S(4) - 0.4, 0.3))} tam={44} fondo="#FFF0C8" giro={[-3, 2, 3][k]} />)}
      <Cien x={540} y={620} t={t} t0={M.quemados4 - 0.4} p={cien} />
      <Chip x={540} y={1110} ic="🎯" txt="meta: menos de 2" p={rampa(t, M.meta - 0.3, 0.3) * (1 - rampa(t, S(5) - 0.3, 0.3))} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      {pesa > 0 && <div style={{ position: "absolute", left: 380, top: 660, width: 320, textAlign: "center", fontSize: 220, transform: `scale(${rebote(pesa)}) rotate(${6 * Math.sin(t * 5)}deg)` }}>⚖️</div>}
      <Chip x={540} y={1010} ic="📒" txt="10 panes · cada mañana" p={pesa} tam={46} fondo="#DDE3FF" giro={2} />
      <Chip x={540} y={800} ic="🛠️" txt="si falla: corregir y anotar" p={rampa(t, M.falla - 0.5, 0.35) * (1 - rampa(t, S(7) - 0.2, 0.3))} tam={46} fondo="#FFE1D8" giro={-2} />
      {/* reto: «rico» no se mide */}
      {rico > 0 && <div style={{ position: "absolute", left: 340, top: 640, width: 400, padding: "14px 0", textAlign: "center", background: "#FFFDF6", border: `7px solid ${TINTA}`, borderRadius: 24, fontFamily: "Sora", fontWeight: 800, fontSize: 60, color: TINTA, transform: `scale(${rebote(rico)}) rotate(-3deg)` }}>
        😋 «rico»
        {tacha > 0 && <div style={{ position: "absolute", left: -10, top: 54, width: 420 * sale(tacha), height: 14, background: ROJO3, borderRadius: 7, transform: "rotate(-12deg)", transformOrigin: "0 50%" }} />}
      </div>}
      <Chip x={540} y={1210} ic="📏" txt="qué se mide + cómo" p={rampa(t, M.mide8 - 0.3, 0.35)} tam={48} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 160} y={1610} t={t} alto={370} semilla={RAMON.semilla} cara="feliz" op={enReto ? 0.5 : 1} bd={-90 * pulso(t, M.pesa - 0.3, 1)} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 920} y={1600} t={t} alto={400} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.estandar - 0.2, 1) - 80 * pulso(t, M.metrica4 - 0.2, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = M.metricas10 - 0.35;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Pan x={540} y={560} s={1.4} q={0} />
      <Chispas x={540} y={560} t={t} t0={M.feli} color={MANGO} r={360} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="PLAN" nombre="de gestión de la calidad" x={540} y={1000} tam={190} ancho={44} />
      <Chip x={540} y={900} ic="📏" txt="métricas de calidad (aparte)" p={rampa(t, M.metricas10 - 0.3, 0.35)} tam={48} fondo="#DDF5E6" giro={-2} />
      <Chip x={540} y={1040} ic="🔍" txt="→ las usa Controlar la Calidad" p={rampa(t, M.controlar - 0.3, 0.35)} tam={44} fondo="#DDE3FF" giro={2} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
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
      {[0, 1, 2].map((k) => <Pan key={k} x={[240, 540, 840][k]} y={620} s={0.8} q={0} p={rampa(t, S(11) - 0.1 + k * 0.2, 0.4)} giro={[-4, 2, 5][k]} />)}
      {[0, 1, 2].map((k) => <div key={"v" + k} style={{ position: "absolute", left: [240, 540, 840][k] - 40, top: 420, fontSize: 80, transform: `scale(${rebote(rampa(t, M.hecho - 0.4 + k * 0.15, 0.3))})` }}>✅</div>)}
      <Rotulo x={540} y={300} txt="«bien hecho» = definido" p={rampa(t, M.hecho - 0.5, 0.35)} tam={56} fondo="#DDF5E6" giro={-1} />
      <Chip x={540} y={880} ic="⏱️" txt="antes de empezar" p={rampa(t, M.empezar - 0.4, 0.35)} tam={52} fondo="#FFF0C8" giro={2} />
      <Actor esp={RAMON.esp} x={170} y={1600} t={t} alto={400} semilla={RAMON.semilla} cara="feliz" salto={50 * pulso(t, M.hecho, 0.5)} />
      <Actor esp={PIA.esp} x={900} y={1600} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-80 * pulso(t, M.sirve - 0.2, 1)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="📏 tu métrica" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {["qué se mide: ______", "cómo se mide: ______", "meta: ______"].map((s, k) =>
        <Chip key={k} x={540} y={620 + k * 150} ic="" txt={s} p={rampa(t, M.define12 - 0.2 + k * 0.2, 0.3)} tam={46} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} />)}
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
fx(M.perfecto - 0.4, "pop-suave", 0.25); fx(M.quemado - 0.3, "el-hueco", 0.28); fx(M.buen - 0.4, "pop-suave", 0.25); fx(M.define - 0.3, "pop-suave", 0.24);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-papel", 0.28);
[M.estandar, M.metrica4, M.medira, M.responde].forEach((m, k) => fx(m - [0.3, 0.2, 0.2, 0.4][k], "el-marcador", 0.24));
[M.dorado, M.esponjoso, M.gramos].forEach((m) => fx(m - 0.3, "pop-suave", 0.22));
fx(M.quemados4 - 0.4, "el-sube", 0.22); fx(M.meta - 0.3, "el-correcto", 0.26);
fx(M.pesa - 0.4, "el-bloque-cae", 0.25); fx(M.falla - 0.5, "pop-suave", 0.24);
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.rico7 - 0.3, "pop-suave", 0.26);
sfxReto(fx, RETO.t0);
fx(M.rico8 - 0.2, "el-marcador", 0.3); fx(M.mide8 - 0.3, "el-correcto", 0.26);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.metricas10 - 0.3, "pop-suave", 0.26); fx(M.controlar - 0.3, "pop-suave", 0.26);
fx(S(11) - 0.3, "el-whoosh", 0.3); [0, 1, 2].forEach((k) => fx(M.hecho - 0.4 + k * 0.15, "el-correcto", 0.2));
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.define12 - 0.2 + k * 0.2, "pop-suave", 0.22));

const CLAVE = /^(estándar:?|métrica:?|meta:?|medirá:?|No\.?|mide|Felicidades:?|calidad\.?|métricas|Calidad\.?|hecho»?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP35F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp35f-calidad.mp3", golpes: GOLPES, reto: RETO });
