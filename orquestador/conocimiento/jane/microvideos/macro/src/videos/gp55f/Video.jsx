/*
 * Gestión de Proyectos · GP-55 «Gestionar el involucramiento de los interesados», formato «Felicidades» (gp55f).
 * Una idea: cuando un interesado se queja, se escucha, se negocia y se aplican las reglas básicas; y no se hace una
 *   sola vez: se sigue hablando con él durante todo el proyecto. Así aumenta el apoyo y baja la resistencia.
 * Fuente: PMBOK 6.ª ed., Parte 1, 13.3 Gestionar el Involucramiento de los Interesados (13.3.2.6 habilidades
 *   interpersonales: escucha activa, negociación; 13.3.2.8 reglas básicas).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Hoja, Chispas, Logro, Globo, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  apoya: W(1, "apoya", 0.2), furioso: W(1, "furioso", 0.55), musica1: W(1, "música", 0.75), alta: W(1, "alta", 0.95),
  ignora: W(2, "ignora", 0.3), aliado: W(2, "aliado", 0.95),
  escucha: W(3, "escucha", 0.3), molesta: W(3, "molesta", 0.65), hora: W(3, "hora", 0.95),
  negocia: W(4, "negocia", 0.2), baja4: W(4, "baja", 0.55), ocho: W(4, "ocho", 0.95),
  reglas: W(5, "reglas", 0.3), tratar: W(5, "traten", 0.8),
  trampa: W(6, "trampa", 0.2),
  no: W(7, "No", 0.03), seguir: W(7, "seguir", 0.2), opinion: W(7, "opinión", 0.6), todo7: W(7, "todo", 0.85),
  feli: W(8, "Felicidades", 0.05), interesados8: W(8, "interesados", 0.95),
  apoyo9: W(9, "apoyo", 0.4), resistencia: W(9, "resistencia", 0.95),
  sirve: W(10, "sirve", 0.1), lado: W(10, "lado", 0.95),
  ahora: W(11, "Ahora", 0.05), queja: W(11, "queja", 0.55), escucharias: W(11, "escucharías", 0.95),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, ya se calmó", b: "No, hay que seguir", gana: "b", y: 1000, pregunta: "¿Basta con calmar a Don Tito esta vez?" };
const GOLPES = [{ t: M.furioso, f: 0.55 }, { t: M.aliado, f: 0.45 }, { t: M.ocho, f: 0.35 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "gestion", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(8) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const TITO = { esp: "panda", semilla: 4 };

/* parlante con barras de volumen (0..1) */
function Parlante({ x, y, t, vol = 1, esc = 1 }) {
  const vib = vol * 5 * Math.sin(t * 38);
  return (
    <div style={{ position: "absolute", left: x - 120 * esc + vib, top: y, width: 240 * esc, height: 340 * esc }}>
      <div style={{ position: "absolute", inset: 0, background: "#3A3550", border: `8px solid ${TINTA}`, borderRadius: 26 }} />
      <div style={{ position: "absolute", left: "22%", top: "12%", width: "56%", height: "34%", borderRadius: "50%", background: "#6B6390", border: `7px solid ${TINTA}`, transform: `scale(${1 + 0.08 * vol * Math.abs(Math.sin(t * 19))})` }} />
      <div style={{ position: "absolute", left: "16%", top: "54%", width: "68%", height: "38%", borderRadius: "50%", background: "#6B6390", border: `7px solid ${TINTA}`, transform: `scale(${1 + 0.1 * vol * Math.abs(Math.sin(t * 23))})` }} />
      <div style={{ position: "absolute", left: 260 * esc, top: 40 * esc, display: "flex", alignItems: "flex-end", gap: 10, height: 260 * esc }}>
        {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ width: 30 * esc, height: `${(18 + k * 16) * esc}%`, borderRadius: 8, border: `5px solid ${TINTA}`, background: k / 6 < vol ? (k > 3 ? ROJO3 : k > 1 ? MANGO : VERDE3) : "#EEE6D6" }} />)}
      </div>
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const enojo = rampa(t, M.furioso - 0.3, 0.3);
  const ign = rampa(t, M.ignora - 0.2, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={180} ic="👍" txt="Don Tito apoya la feria" p={rampa(t, 0.05, 0.3) * (1 - enojo)} tam={46} fondo="#DDF5E6" giro={-1} />
      <Parlante x={330} y={300} t={t} vol={0.6 + 0.4 * rampa(t, M.musica1 - 0.3, 0.3)} />
      {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 120 + k * 70, top: 260 - 40 * ((t * 1.5 + k * 0.33) % 1), fontSize: 70, opacity: 1 - ((t * 1.5 + k * 0.33) % 1) }}>🎵</div>)}
      {enojo > 0 && <div style={{ position: "absolute", left: 840, top: 1130, fontSize: 130 + 30 * Math.sin(t * 9), opacity: enojo }}>💢</div>}
      <Globo x={790} y={420} w={420} txt="«¡muy alta!»" p={rampa(t, M.alta - 0.4, 0.3)} cx={830} tam={52} />
      {ign > 0 && <>
                <Rotulo x={540} y={1060} txt="🙉 si lo ignora, pierde un aliado" p={rampa(t, M.aliado - 0.6, 0.35)} tam={46} fondo="#FFE1D8" giro={-1} />
      </>}
      <Actor esp={TITO.esp} x={lerp(1100, 800, sale(rampa(t, M.furioso - 0.8, 0.6)))} y={1660} t={t} alto={400} semilla={TITO.semilla} cara={t > M.furioso - 0.3 ? "triste" : "feliz"}
        salto={60 * pulso(t, M.furioso, 0.4)} bi={-100 * enojo} />
      <Actor esp={PIA.esp} x={260} y={1700} t={t} alto={320} semilla={PIA.semilla} cara={t > M.ignora ? "triste" : "tranquila"} />
    </EscenaV3>
  );
}

function Gestion({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(7) - 0.2, b: S(7) + 0.6, s: 1.04, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8);
  const f3 = rampa(t, M.escucha - 0.3, 0.4) * (1 - rampa(t, M.negocia - 0.4, 0.3));
  const f4 = rampa(t, M.negocia - 0.3, 0.4) * (1 - rampa(t, M.reglas - 0.4, 0.3));
  const f5 = rampa(t, M.reglas - 0.3, 0.4) * (1 - rampa(t, M.trampa - 0.4, 0.3));
  const f7 = rampa(t, M.seguir - 0.3, 0.4);
  const calma = rampa(t, M.ocho - 0.3, 0.6);
  const vol = 1 - 0.6 * sale(rampa(t, M.baja4 - 0.2, 0.8));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Parlante x={200} y={200} t={t} vol={vol} esc={0.75} />
      {f3 > 0 && <>
        <div style={{ position: "absolute", left: 600, top: 180, fontSize: 170, opacity: f3, transform: `scale(${1 + 0.06 * Math.sin(t * 4)})` }}>👂</div>
        <Chip x={720} y={480} ic="❓" txt="¿qué le molesta?" p={rampa(t, M.molesta - 0.3, 0.3)} op={f3} tam={42} fondo="#FFFDF6" giro={-2} />
        <Chip x={720} y={600} ic="🕗" txt="¿a qué hora?" p={rampa(t, M.hora - 0.3, 0.3)} op={f3} tam={42} fondo="#FFFDF6" giro={2} />
      </>}
      {f4 > 0 && <>
        <Tablon x={720} y={200} w={500} h={160} txt="🤝 negociar" tam={54} p={f4} alto={500} color="#FFF0C8" giro={1} />
        <Chip x={720} y={480} ic="🔉" txt="más baja" p={rampa(t, M.baja4 - 0.3, 0.3)} op={f4} tam={46} fondo="#DDF5E6" giro={-2} />
        <Chip x={720} y={600} ic="🕗" txt="después de las 8" p={rampa(t, M.ocho - 0.3, 0.3)} op={f4} tam={46} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      </>}
      {f5 > 0 && <Hoja x={720} y={180} w={540} h={560} titulo="📋 reglas básicas" t={t} p={f5} giro={1} filas={[
        { ic: "🙂", txt: "saludar y escuchar", t0: M.reglas, tam: 40, y: 130 },
        { ic: "⏱️", txt: "responder el mismo día", t0: M.reglas + 0.4, tam: 40, y: 220 },
        { ic: "🤐", txt: "no discutir en público", t0: M.reglas + 0.8, tam: 40, y: 310 },
      ]} />}
      {f7 > 0 && <>
        <div style={{ position: "absolute", left: 80, top: 760, width: 920, height: 12, background: TINTA, borderRadius: 6, opacity: 0.5 }} />
        {["inicio", "feria", "cierre"].map((x, k) => <Chip key={k} x={200 + k * 340} y={766} ic="💬" txt={x} p={rampa(t, M.seguir + k * 0.35, 0.3)} tam={40} fondo="#FFFDF6" giro={[-2, 1, 2][k]} />)}
        <Rotulo x={540} y={920} txt="🔁 durante todo el proyecto" p={rampa(t, M.todo7 - 0.4, 0.35)} tam={46} fondo="#DDF5E6" giro={-1} />
      </>}
      <Actor esp={PIA.esp} x={enReto ? 150 : 300} y={1700} t={t} alto={320} semilla={PIA.semilla} op={enReto ? 0.5 : 1} cara={t > M.no && t < E(7) ? "guino" : "feliz"} bd={-80 * pulso(t, M.escucha - 0.2, 1)} />
      <Actor esp={TITO.esp} x={enReto ? 940 : 780} y={1660} t={t} alto={400} semilla={TITO.semilla} op={enReto ? 0.5 : 1}
        cara={calma > 0.5 ? (t > M.seguir ? "estrellas" : "feliz") : t > M.molesta ? "tranquila" : "triste"} salto={40 * pulso(t, M.ocho, 0.5)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const ap = sale(rampa(t, M.apoyo9 - 0.3, 0.8));
  const rs = sale(rampa(t, M.resistencia - 0.5, 0.8));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="INVOLUCRAMIENTO" nombre="de los interesados, gestionado" x={540} y={300} tam={74} ancho={42} />
      {[["👍 apoyo", 260, VERDE3, 0.4 + 0.5 * ap, M.apoyo9], ["✋ resistencia", 800, ROJO3, 0.8 - 0.6 * rs, M.resistencia]].map(([txt, x, c, h, w], k) => {
        const p = rampa(t, w - 0.6, 0.3);
        return p > 0 && <div key={k} style={{ position: "absolute", left: x - 110, top: 560, width: 220, height: 560, opacity: Math.min(1, p * 3) }}>
          <div style={{ position: "absolute", left: 40, right: 40, bottom: 80, height: `${h * 80}%`, background: c, border: `7px solid ${TINTA}`, borderRadius: 14 }} />
          <div style={{ position: "absolute", left: -40, right: -40, bottom: 0, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA }}>{txt}</div>
          <div style={{ position: "absolute", left: 70, top: -10, fontSize: 70 }}>{k ? "⬇️" : "⬆️"}</div>
        </div>;
      })}
      <Chispas x={540} y={300} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={PIA.esp} x={300} y={1700} t={t} alto={320} semilla={PIA.semilla} cara="estrellas"
        salto={110 * pulso(t, M.feli, 0.6)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25)} bi={-90 * luz} bd={-90 * luz} />
      <Actor esp={TITO.esp} x={790} y={1660} t={t} alto={400} semilla={TITO.semilla} cara="feliz" salto={50 * pulso(t, M.feli + 0.3, 0.5)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(10), b: E(10), s: 1.04, x: 540, y: 860 }]);
  const junta = rampa(t, M.sirve + 0.2, 0.8);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={300} txt="🤝 siguen de tu lado" p={rampa(t, M.lado - 0.6, 0.35)} tam={58} fondo="#DDF5E6" giro={-1} />
      {junta > 0.6 && <div style={{ position: "absolute", left: 470, top: 1040, fontSize: 130, transform: `scale(${rebote(rampa(t, M.sirve + 0.7, 0.3))})` }}>💚</div>}
      <Actor esp={PIA.esp} x={lerp(200, 390, sale(junta))} y={1680} t={t} alto={380} semilla={PIA.semilla} cara="feliz" />
      <Actor esp={TITO.esp} x={lerp(880, 690, sale(junta))} y={1640} t={t} alto={420} semilla={TITO.semilla} cara="feliz" />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={190} w={820} h={180} txt="💢 un interesado se queja" tam={50} p={rampa(t, S(11) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Hoja x={540} y={440} w={680} h={500} titulo="👂 lo escucharía así" t={t} p={rampa(t, M.queja - 0.3, 0.4)} giro={1} filas={[
        { ic: "🙋", txt: "quién: ______", t0: M.queja, tam: 46, y: 140 },
        { ic: "❓", txt: "qué le molesta: ____", t0: M.queja + 0.3, tam: 46, y: 240 },
        { ic: "🤝", txt: "qué le propongo: ____", t0: M.escucharias - 0.3, tam: 46, y: 340 },
      ]} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={400} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "gestion") return <Gestion t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.22); fx(M.furioso - 0.8, "pasos", 0.24); fx(M.furioso, "golpe", 0.26); fx(M.alta - 0.4, "bocina", 0.14);
fx(M.ignora - 0.2, "desliza", 0.2); fx(M.aliado - 0.6, "el-hueco", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.molesta - 0.3, "pop-suave", 0.2); fx(M.hora - 0.3, "pop-suave", 0.2);
fx(M.negocia - 0.3, "el-madera-cae", 0.24); fx(M.baja4 - 0.2, "desliza", 0.2); fx(M.ocho - 0.3, "el-correcto", 0.26);
fx(M.reglas - 0.3, "el-papel", 0.24); [0, 0.4, 0.8].forEach((d) => fx(M.reglas + d, "el-marcador", 0.16));
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
[0, 0.35, 0.7].forEach((d) => fx(M.seguir + d, "pop-suave", 0.18)); fx(M.todo7 - 0.4, "ding", 0.18);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.apoyo9 - 0.6, "sube", 0.2); fx(M.resistencia - 0.6, "desliza", 0.2);
fx(S(10) - 0.3, "el-whoosh", 0.3); fx(M.sirve + 0.7, "ding", 0.22); fx(M.lado - 0.6, "el-correcto", 0.24);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.queja - 0.3, "el-papel", 0.22);

const CLAVE = /^(furioso:?|alta\.?|aliado\.?|escucha:?|negocia|ocho\.?|reglas|No\.?|seguir|Felicidades:?|involucramiento|apoyo|resistencia\.?|lado\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP55F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp55f-involucrar.mp3", golpes: GOLPES, reto: RETO });
