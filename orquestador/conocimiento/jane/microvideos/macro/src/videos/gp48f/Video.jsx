/*
 * Gestión de Proyectos · GP-48 «Gestionar la calidad», formato «Felicidades» (gp48f).
 * Una idea: además de revisar el producto, se revisa CÓMO se trabaja: una auditoría (estructurada, normalmente externa
 *   al proyecto) busca buenas prácticas y brechas; sus hallazgos van al informe de calidad.
 * Fuente: PMBOK 6.ª ed., Parte 1, 8.2 Gestionar la Calidad: 8.2.2.5 auditorías («proceso estructurado e independiente»,
 *   por lo general a cargo de un equipo externo al proyecto; identifica buenas prácticas, brechas y deficiencias);
 *   8.2.3.1 informes de calidad (incidentes, recomendaciones de mejora y de acciones correctivas).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Hoja, Globo, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  plan: W(1, "plan", 0.1), salir: W(1, "salir", 0.4), siguiendo: W(1, "siguiendo", 0.95),
  pan2: W(2, "pan", 0.2), basta: W(2, "basta", 0.35), trabaja: W(2, "trabaja", 0.95),
  fuera: W(3, "fuera", 0.4), tito3: W(3, "Tito", 0.95),
  proceso: W(4, "proceso", 0.2), pesan: W(4, "pesan", 0.45), anotan: W(4, "Anotan", 0.75),
  buena: W(5, "buena", 0.15), pesa5: W(5, "pesa", 0.4), brecha: W(5, "brecha", 0.7), tiempo5: W(5, "tiempo", 0.95),
  trampa: W(6, "trampa", 0.15), equipo6: W(6, "equipo", 0.95),
  general: W(7, "general", 0.1), externo: W(7, "externo", 0.5), ojos: W(7, "ojos", 0.95),
  feli: W(8, "Felicidades", 0.05),
  hallazgos: W(9, "hallazgos", 0.15), informe: W(9, "informe", 0.45), mejoras: W(9, "mejoras", 0.8),
  sirve: W(10, "sirve", 0.1), malos: W(10, "malos", 0.95),
  ahora: W(11, "Ahora", 0.05), auditar: W(11, "auditar", 0.4), revisaria: W(11, "revisaría", 0.95),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, del equipo", b: "No, suele ser externo", gana: "b", y: 1000, pregunta: "¿La auditoría la hace alguien del equipo?" };
const GOLPES = [{ t: M.siguiendo, f: 0.4 }, { t: M.trabaja, f: 0.4 }, { t: M.tito3, f: 0.45 }, { t: M.brecha, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.externo, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "audita", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(8) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(10) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const TITO = { esp: "panda", semilla: 4 };

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const lupa = rampa(t, M.basta - 0.3, 0.5);
  const giro = lupa > 0 ? 540 + 260 * Math.sin((t - M.basta) * 3) : 540;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={300} y={170} w={440} h={360} titulo="📘 plan" filas={[{ ic: "✅", txt: "100 g", t0: 0.05, y: 130, tam: 46 }, { ic: "✅", txt: "dorado", t0: 0.3, y: 210, tam: 46 }]} t={t} p={rampa(t, 0.05, 0.4)} giro={-3} />
      <Rotulo x={780} y={320} txt="¿lo siguen? 🤔" p={rampa(t, M.siguiendo - 0.5, 0.35)} tam={52} fondo="#FFF0C8" giro={3} />
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 140 + k * 170, top: 760, fontSize: 120, transform: `scale(${rebote(rampa(t, 0.2 + k * 0.12, 0.3))})` }}>🍞</div>)}
      {lupa > 0 && <div style={{ position: "absolute", left: giro - 90, top: 680, fontSize: 180, transform: `scale(${rebote(lupa)})` }}>🔍</div>}
      <Chip x={540} y={1120} ic="⚙️" txt="¿y CÓMO se trabaja?" p={rampa(t, M.trabaja - 0.5, 0.35)} tam={52} fondo="#DDE3FF" marca={AZUL3} giro={-2} />
      <Actor esp={RAMON.esp} x={180} y={1640} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" />
      <Actor esp={PIA.esp} x={890} y={1640} t={t} alto={400} semilla={PIA.semilla} cara={t > M.siguiendo - 0.5 ? "tranquila" : "feliz"} />
    </EscenaV3>
  );
}

function Audita({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(5) - 0.2, b: S(5) + 0.6, s: 1.04, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8);
  const entra = rampa(t, S(3) - 0.2, 0.9);
  const filas = [
    { ic: "⚖️", txt: "¿pesan la masa?", t0: M.pesan - 0.4, y: 140, tam: 50 },
    { ic: "⏱️", txt: "¿anotan el tiempo?", t0: M.anotan - 0.4, y: 225, tam: 50 },
  ];
  const ok1 = rampa(t, M.pesa5 - 0.3, 0.35), mal = rampa(t, M.brecha - 0.2, 0.35);
  const fueraEq = rampa(t, M.externo - 0.4, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={200} txt="🚪 alguien de fuera del equipo" p={rampa(t, M.fuera - 0.4, 0.35) * (1 - rampa(t, M.proceso - 0.4, 0.3))} tam={48} fondo="#FFF0C8" giro={-1} />
      <Hoja x={540} y={120} w={820} h={340} titulo="🔍 auditoría" filas={filas} t={t} p={rampa(t, M.proceso - 0.3, 0.5)} giro={-0.5} />
      <Chip x={540} y={560} ic="👍" txt="buena práctica: Ramón pesa cada pan" p={ok1} tam={42} fondo="#DDF5E6" marca={VERDE3} giro={-1} />
      <Chip x={540} y={680} ic="⚠️" txt="brecha: nadie anota el tiempo" p={mal} tam={42} fondo="#FFE1D8" marca={ROJO3} giro={1} />
      {[{ ic: "⚖️🍞", p: ok1, x: 300 }, { ic: "⏱️❓", p: mal, x: 780 }].map((v, k) => v.p > 0 && <div key={k} style={{ position: "absolute", left: v.x - 160, top: 760, width: 320, textAlign: "center", fontSize: 130, transform: `scale(${rebote(v.p)})`, opacity: 1 - rampa(t, M.trampa - 0.4, 0.3) }}>{v.ic}</div>)}
      {fueraEq > 0 && <div style={{ position: "absolute", left: 140, top: 780, width: 520, height: 300, border: `8px dashed ${TINTA}`, borderRadius: 30, opacity: fueraEq, fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, padding: 14 }}>equipo</div>}
      <Chip x={850} y={900} ic="👀" txt="otros ojos" p={rampa(t, M.ojos - 0.4, 0.35)} tam={44} fondo="#DDE3FF" marca={AZUL3} giro={3} />
      <Actor esp={TITO.esp} x={lerp(1250, 860, sale(entra))} y={1620} t={t} alto={420} semilla={TITO.semilla} cara={t > M.brecha ? "tranquila" : "feliz"} op={enReto ? 0.5 : 1}
        bi={-90 * pulso(t, M.pesan - 0.4, 1) - 80 * pulso(t, M.brecha - 0.2, 1)} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 200} y={1640} t={t} alto={350} semilla={RAMON.semilla} cara={t > M.pesa5 ? "feliz" : "tranquila"} op={enReto ? 0.5 : 1} salto={40 * pulso(t, M.pesa5, 0.5)} />
      <Actor esp={PIA.esp} x={480} y={1680} t={t} alto={300} semilla={PIA.semilla} cara={t > M.brecha ? "triste" : "feliz"} op={enReto ? 0.5 : 1} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 120, top: 170, fontSize: 220, transform: `rotate(${-10 + 8 * Math.sin(t * 2)}deg) scale(${1 + 0.08 * luz})` }}>🔍</div>
      <Hoja x={700} y={170} w={500} h={420} titulo="📊 informe de calidad" filas={[
        { ic: "👍", txt: "pesan cada pan", t0: M.informe - 0.2, y: 140, tam: 40 },
        { ic: "⚠️", txt: "no anotan tiempo", t0: M.informe + 0.2, y: 215, tam: 40 },
        { ic: "💡", txt: "mejora: anotarlo", t0: M.mejoras - 0.3, y: 290, tam: 40 },
      ]} t={t} p={rampa(t, M.hallazgos - 0.3, 0.45)} giro={2} />
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="AUDITORÍA" nombre="de calidad" x={540} y={1000} tam={150} ancho={52} />
      <Chispas x={540} y={400} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={TITO.esp} x={160} y={1600} t={t} alto={400} semilla={TITO.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara="estrellas"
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
      <Chip x={540} y={300} ic="⏱️" txt="ahora anotan el tiempo" p={rampa(t, R0, 0.35)} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 140 + k * 170, top: 600, fontSize: 120, transform: `scale(${rebote(rampa(t, R0 + 0.3 + k * 0.12, 0.3))})` }}>🍞</div>)}
      <Rotulo x={540} y={900} txt="✅ antes de que salgan malos" p={rampa(t, M.malos - 0.6, 0.35)} tam={50} fondo="#FFF0C8" giro={1} />
      <Actor esp={RAMON.esp} x={190} y={1620} t={t} alto={400} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={880} y={1620} t={t} alto={420} semilla={PIA.semilla} cara="feliz" salto={40 * pulso(t, M.malos, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="🔍 tu auditoría" tam={60} p={rampa(t, S(11) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Chip x={540} y={640} ic="🚪" txt="quién audita: ________" p={rampa(t, M.auditar - 0.3, 0.3)} tam={48} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      <Chip x={540} y={800} ic="⚙️" txt="qué revisa: ________" p={rampa(t, M.revisaria - 0.4, 0.3)} tam={48} fondo="#FFFDF6" giro={1 + 2 * Math.sin(t * 4 + 1)} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "audita") return <Audita t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-papel", 0.24); [0, 1, 2, 3, 4].forEach((k) => fx(0.2 + k * 0.12, "pop-suave", 0.14)); fx(M.siguiendo - 0.5, "pop-suave", 0.22);
fx(M.basta - 0.3, "desliza", 0.22); fx(M.trabaja - 0.5, "el-hueco", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.1, "pasos", 0.24); fx(M.fuera - 0.4, "pop-suave", 0.22);
fx(M.proceso - 0.3, "el-papel", 0.26); fx(M.pesan - 0.4, "el-marcador", 0.22); fx(M.anotan - 0.4, "el-marcador", 0.22);
fx(M.pesa5 - 0.3, "el-correcto", 0.24); fx(M.brecha - 0.2, "el-hueco", 0.26);
fx(M.trampa - 0.15, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.externo - 0.4, "desliza", 0.22); fx(M.ojos - 0.4, "pop-suave", 0.22);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.hallazgos - 0.3, "el-papel", 0.24); fx(M.mejoras - 0.3, "el-marcador", 0.22);
fx(S(10) - 0.3, "el-whoosh", 0.3); fx(M.sirve + 0.3, "pop-suave", 0.22); fx(M.malos - 0.6, "el-correcto", 0.26);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(S(11) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.auditar - 0.3, "pop-suave", 0.22); fx(M.revisaria - 0.4, "pop-suave", 0.22);

const CLAVE = /^(siguiendo\?|trabaja\.?|Tito\.?|proceso:?|práctica:?|brecha:?|externo|Felicidades:?|auditoría|calidad\.?|informe)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP48F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp48f-auditoria.mp3", golpes: GOLPES, reto: RETO });
