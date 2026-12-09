/*
 * Gestión de Proyectos · GP-37 «Estimar los recursos de las actividades», formato «Felicidades» (gp37f).
 * Una idea: para cada actividad se anotan el tipo y la cantidad de recursos (requisitos de recursos), se suman de
 *   abajo hacia arriba (estimación ascendente) y una relación entre datos da el número (paramétrica). Aparte salen la
 *   base de las estimaciones y la estructura de desglose de recursos (por categoría y tipo).
 * Fuente: PMBOK 6.ª ed., Parte 1, 9.2 Estimar los Recursos de las Actividades: 9.2.2.2 estimación ascendente y
 *   paramétrica; 9.2.3.1 requisitos de recursos («tipos y cantidades de recursos necesarios para cada paquete de
 *   trabajo o actividad»); 9.2.3.2 base de las estimaciones; 9.2.3.3 estructura de desglose de recursos.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Globo, Flecha, rampa, sale, pulso, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  pedido: W(1, "pedido", 0.25), mil1: W(1, "mil", 0.35), manos: W(1, "manos", 0.55), harina1: W(1, "harina", 0.75), hornos1: W(1, "hornos", 0.95),
  corta: W(2, "corta", 0.25), desperdicia: W(2, "desperdicia", 0.9),
  actividad: W(3, "actividad", 0.3), amasar: W(3, "amasar", 0.55), hornear: W(3, "hornear", 0.75), empacar: W(3, "empacar", 0.95),
  tipo: W(4, "tipo", 0.3), personas: W(4, "personas", 0.55), harina4: W(4, "harina", 0.8), horno4: W(4, "horno", 0.97),
  suma: W(5, "suma", 0.1), arriba: W(5, "arriba", 0.4), ascendente: W(5, "ascendente", 0.9),
  trampa: W(6, "trampa", 0.15), cien: W(6, "cien", 0.4), cinco6: W(6, "cinco", 0.7), basta: W(6, "Basta", 0.9),
  no: W(7, "No", 0.03), doscientos: W(7, "doscientos", 0.5), dos7: W(7, "dos", 0.9, 0),
  feli: W(8, "Felicidades", 0.05),
  aparte: W(9, "aparte", 0.1), base: W(9, "base", 0.3), supuso: W(9, "supuso", 0.95),
  categoria: W(10, "categoría", 0.2), obra: W(10, "obra", 0.35), materiales: W(10, "materiales", 0.45), equipos: W(10, "equipos", 0.55), estructura: W(10, "estructura", 0.75),
  sirve: W(11, "sirve", 0.1), justo: W(11, "justo", 0.4), sobra: W(11, "sobra", 0.95),
  ahora: W(12, "Ahora", 0.05), estructura12: W(12, "estructura", 0.4), proyecto12: W(12, "proyecto", 0.9),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, basta uno", b: "No, hacen falta dos", gana: "b", y: 1000, pregunta: "100 panes/h × 5 h. ¿Basta un horno?" };
const GOLPES = [{ t: M.mil1, f: 0.45 }, { t: M.desperdicia, f: 0.4 }, { t: M.empacar, f: 0.4 }, { t: M.ascendente, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.estructura, f: 0.5 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "plan", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(8) - 0.25, entra: "destello" },
  { tipo: "edr", desde: S(10) - 0.3, entra: "barrido" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const caja = rampa(t, M.pedido - 0.4, 0.45);
  const f1 = 1 - rampa(t, S(2) - 0.3, 0.3);
  const preg = [{ ic: "🙌", m: M.manos }, { ic: "🌾", m: M.harina1 }, { ic: "🔥", m: M.hornos1 }];
  const bal = rampa(t, S(2) - 0.2, 0.4);
  const giro = 10 * Math.sin(t * 3) * bal;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {caja > 0 && <div style={{ position: "absolute", left: 340, top: 260, width: 400, textAlign: "center", transform: `scale(${rebote(caja)})` }}>
        <div style={{ fontSize: 170 }}>📦</div>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: TINTA }}>× 1.000 panes</div>
      </div>}
      {preg.map((q, k) => <Chip key={k} x={[220, 540, 860][k]} y={760} ic={q.ic} txt="¿?" p={rampa(t, q.m - 0.35, 0.3) * f1} tam={64} fondo="#FFFDF6" giro={[-4, 2, 4][k]} />)}
      {bal > 0 && <div style={{ position: "absolute", left: 140, top: 700, width: 800, height: 360, transform: `scale(${rebote(bal)})` }}>
        <div style={{ position: "absolute", left: 390, top: 60, width: 20, height: 260, background: TINTA, borderRadius: 10 }} />
        <div style={{ position: "absolute", left: 40, top: 40, width: 720, height: 18, background: TINTA, borderRadius: 9, transform: `rotate(${giro}deg)` }} />
        <div style={{ position: "absolute", left: 0, top: 100 - giro * 4, width: 300, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: ROJO3, opacity: rampa(t, M.corta - 0.3, 0.3) }}>😰 corta</div>
        <div style={{ position: "absolute", left: 500, top: 100 + giro * 4, width: 300, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: ROJO3, opacity: rampa(t, M.desperdicia - 0.5, 0.3) }}>🗑️ de más</div>
      </div>}
      <Actor esp={PIA.esp} x={540} y={1640} t={t} alto={420} semilla={PIA.semilla} cara={t > M.corta - 0.3 ? "triste" : "feliz"} bd={-90 * pulso(t, M.pedido - 0.4, 1)} salto={50 * pulso(t, M.mil1, 0.5)} />
    </EscenaV3>
  );
}

const ACT = [
  { ic: "🥣", txt: "amasar", m: () => M.amasar, req: "🌾 60 kg harina", mr: () => M.harina4 },
  { ic: "🔥", txt: "hornear", m: () => M.hornear, req: "⏱️ horas de horno", mr: () => M.horno4 },
  { ic: "📦", txt: "empacar", m: () => M.empacar, req: "👥 2 personas", mr: () => M.personas },
];
function PlanPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(5) - 0.2, b: S(5) + 0.6, s: 1.03, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8);
  const fuera = 1 - rampa(t, M.trampa - 0.5, 0.3);
  const sum = rampa(t, M.arriba - 0.4, 0.5) * fuera;
  const horno = rampa(t, M.cien - 0.4, 0.4) * (1 - rampa(t, S(8) - 0.6, 0.3));
  const dos = rampa(t, M.dos7 - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={200} txt="📋 cada actividad, sus recursos" p={rampa(t, S(3) - 0.3, 0.35) * fuera} tam={48} fondo="#FFF0C8" giro={-1} />
      {ACT.map((a, k) => <Tablon key={k} x={[200, 540, 880][k]} y={960} w={300} h={150} txt={`${a.ic} ${a.txt}`} tam={44} p={rampa(t, a.m() - 0.35, 0.4) * fuera} alto={520} color="#F2D9A6" giro={[-1, 0.5, 1][k]} />)}
      {ACT.map((a, k) => <Chip key={"r" + k} x={[200, 540, 880][k]} y={[1220, 1330, 1220][k]} txt={a.req} p={rampa(t, a.mr() - 0.4, 0.3) * fuera} tam={36} fondo="#FFFDF6" giro={[-2, 1, 2][k]} />)}
      {[200, 540, 880].map((x, k) => <Flecha key={"f" + k} x1={x} y1={940} x2={540} y2={560} p={rampa(t, M.suma - 0.2 + k * 0.15, 0.5) * fuera} curva={k === 1 ? 0 : (k ? 40 : -40)} grosor={10} />)}
      <Tablon x={540} y={380} w={520} h={160} txt="Σ total del pedido" tam={50} p={sum} alto={520} color="#FFE08A" giro={-1} />
      <Chip x={540} y={640} ic="⬆️" txt="estimación ascendente" p={rampa(t, M.ascendente - 0.4, 0.35) * fuera} tam={44} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      {horno > 0 && <>
        <div style={{ position: "absolute", left: dos > 0 ? 260 : 400, top: 280, width: 280, textAlign: "center", fontSize: 220, transform: `scale(${rebote(horno)})` }}>🔥</div>
        {dos > 0 && <div style={{ position: "absolute", left: 560, top: 280, width: 280, textAlign: "center", fontSize: 220, transform: `scale(${rebote(dos)})` }}>🔥</div>}
        <Chip x={540} y={800} ic="⏱️" txt="100 panes/h × 5 h = 500" p={rampa(t, M.cinco6 - 0.3, 0.35) * (1 - rampa(t, M.no, 0.3))} tam={46} fondo="#FFE1D8" marca={ROJO3} giro={-2} />
        <Chip x={540} y={800} ic="➗" txt="1.000 ÷ 5 h = 200 por hora" p={rampa(t, M.doscientos - 0.4, 0.35)} tam={46} fondo="#DDE3FF" marca={AZUL3} giro={-1} />
        <Cifra x={540} y={620} txt="2 hornos" p={dos} tam={110} color={VERDE3} />
      </>}
      <Actor esp={RAMON.esp} x={enReto ? 110 : 150} y={1690} t={t} alto={300} semilla={RAMON.semilla} cara="feliz" op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 940} y={1690} t={t} alto={320} semilla={PIA.semilla} cara={t > M.no && t < E(7) ? "guino" : "feliz"}
        bd={-90 * pulso(t, M.actividad - 0.3, 1) - 80 * pulso(t, M.suma - 0.2, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {ACT.map((a, k) => <Chip key={k} x={540} y={230 + k * 120} ic={a.ic} txt={`${a.txt}: ${a.req}`} p={1} tam={42} fondo="#FFFDF6" giro={[-1, 1, -1][k]} />)}
      <Chip x={540} y={660} ic="📝" txt="aparte: base de las estimaciones" p={rampa(t, M.base - 0.3, 0.35)} tam={40} fondo="#DDE3FF" marca={AZUL3} giro={2} />
      <Logro t={t} t0={M.feli + 0.1} hasta={S(10) + 0.2} termino="REQUISITOS" nombre="de recursos" x={540} y={1010} tam={130} ancho={52} />
      <Chispas x={540} y={350} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara="estrellas"
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

const CAT = [{ ic: "👥", txt: "mano de obra", hijo: "2 personas", m: () => M.obra }, { ic: "🧱", txt: "materiales", hijo: "60 kg harina", m: () => M.materiales }, { ic: "🛠️", txt: "equipos", hijo: "2 hornos", m: () => M.equipos }];
function Edr({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 880 }, [{ a: M.estructura - 0.2, b: M.estructura + 0.8, s: 1.0, x: 540, y: 900 }]);
  const luz = rampa(t, M.estructura - 0.2, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={260} w={480} h={150} txt="🍞 pedido de 1.000" tam={48} p={rampa(t, S(10) - 0.3, 0.4)} alto={520} color="#FFE08A" brillo={luz} />
      {CAT.map((c, k) => <Flecha key={"f" + k} x1={540} y1={420} x2={[200, 540, 880][k]} y2={600} p={rampa(t, c.m() - 0.5, 0.4)} curva={0} grosor={10} />)}
      {CAT.map((c, k) => <Tablon key={k} x={[200, 540, 880][k]} y={620} w={310} h={140} txt={`${c.ic} ${c.txt}`} tam={40} p={rampa(t, c.m() - 0.3, 0.4)} alto={520} color="#F2D9A6" giro={[-1, 0, 1][k]} />)}
      {CAT.map((c, k) => <Chip key={"h" + k} x={[200, 540, 880][k]} y={880} txt={c.hijo} p={rampa(t, c.m() + 0.2, 0.3)} tam={38} fondo="#FFFDF6" giro={[2, -1, -2][k]} />)}
      <Rotulo x={540} y={1100} txt="🌳 estructura de desglose de recursos" p={rampa(t, M.estructura - 0.3, 0.4)} tam={46} fondo="#DDF5E6" giro={-1} />
      <Actor esp={PIA.esp} x={540} y={1640} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-90 * pulso(t, M.categoria - 0.3, 1)} salto={60 * pulso(t, M.estructura, 0.5)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const bal = rampa(t, M.sirve, 0.5);
  const giro = 12 * Math.cos(t * 6) * (1 - rampa(t, M.justo - 0.2, 0.6));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {bal > 0 && <div style={{ position: "absolute", left: 140, top: 440, width: 800, height: 420, transform: `scale(${rebote(bal)})` }}>
        <div style={{ position: "absolute", left: 390, top: 80, width: 20, height: 300, background: TINTA, borderRadius: 10 }} />
        <div style={{ position: "absolute", left: 40, top: 60, width: 720, height: 18, background: TINTA, borderRadius: 9, transform: `rotate(${giro}deg)` }} />
        <div style={{ position: "absolute", left: 20, top: 100 - giro * 4, width: 260, textAlign: "center", fontSize: 110 }}>🍞</div>
        <div style={{ position: "absolute", left: 520, top: 100 + giro * 4, width: 260, textAlign: "center", fontSize: 110 }}>🌾</div>
      </div>}
      <Rotulo x={540} y={300} txt="⚖️ lo justo" p={rampa(t, M.justo - 0.4, 0.35)} tam={64} fondo="#DDF5E6" giro={-2} />
      <Chip x={300} y={1000} ic="🚫" txt="ni falta" p={rampa(t, M.sobra - 0.9, 0.3)} tam={48} fondo="#FFFDF6" giro={-3} />
      <Chip x={780} y={1000} ic="🚫" txt="ni sobra" p={rampa(t, M.sobra - 0.3, 0.3)} tam={48} fondo="#FFFDF6" giro={3} />
      <Actor esp={PIA.esp} x={540} y={1640} t={t} alto={420} semilla={PIA.semilla} cara="feliz" salto={50 * pulso(t, M.justo, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="🌳 tus recursos" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {CAT.map((c, k) => <Chip key={k} x={540} y={620 + k * 150} ic={c.ic} txt={`${c.txt}: ______`} p={rampa(t, M.estructura12 - 0.3 + k * 0.2, 0.3)} tam={48} fondo="#FFFDF6" giro={[2, -1, 1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "plan") return <PlanPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "edr") return <Edr t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.pedido - 0.4, "el-caja-pesada", 0.26); fx(M.mil1, "ding", 0.22);
[M.manos, M.harina1, M.hornos1].forEach((m) => fx(m - 0.35, "pop-suave", 0.22));
fx(S(2) - 0.2, "el-madera-cae", 0.24); fx(M.desperdicia - 0.5, "el-hueco", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3);
ACT.forEach((a) => fx(a.m() - 0.35, "el-bloque-cae", 0.22)); ACT.forEach((a) => fx(a.mr() - 0.4, "el-marcador", 0.22));
[0, 1, 2].forEach((k) => fx(M.suma - 0.2 + k * 0.15, "sube", 0.18)); fx(M.arriba - 0.4, "el-caja-registradora", 0.26); fx(M.ascendente - 0.4, "pop-suave", 0.22);
fx(M.trampa - 0.15, "el-hueco", 0.3); fx(M.cien - 0.4, "el-horno", 0.24); fx(M.cinco6 - 0.3, "pop-suave", 0.22);
sfxReto(fx, RETO.t0);
fx(M.doscientos - 0.4, "pop-suave", 0.24); fx(M.dos7 - 0.3, "el-horno", 0.26); fx(M.dos7, "el-correcto", 0.24);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.base - 0.3, "el-papel", 0.24);
fx(S(10) - 0.3, "el-whoosh", 0.3); CAT.forEach((c) => fx(c.m() - 0.3, "el-bloque-cae", 0.22)); fx(M.estructura - 0.3, "ding", 0.24);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.justo - 0.4, "el-correcto", 0.26); fx(M.sobra - 0.9, "pop-suave", 0.22); fx(M.sobra - 0.3, "pop-suave", 0.22);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.estructura12 - 0.3 + k * 0.2, "pop-suave", 0.22));

const CLAVE = /^(actividad:?|tipo|cantidad:?|ascendente\.?|No\.?|doscientos|hornos\.?|Felicidades:?|recursos\.?|base|categoría,?|estructura|justo:?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP37F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp37f-recursos.mp3", golpes: GOLPES, reto: RETO });
