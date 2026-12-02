/*
 * Logística · LG-01 «El mismo techo» (lg01-mismo-techo).
 * Una idea: la planeación agregada. Render 2014, cap. 13: plan agregado = cantidad y tiempos de
 * producción para el futuro intermedio, de 3 a 18 meses, para familias de productos (pp. 521-522);
 * objetivo: satisfacer la demanda pronosticada al mínimo costo (p. 522); ajusta tasas de producción,
 * mano de obra, inventario, horas extra, subcontratación (p. 522); PVyO: equipos multifuncionales
 * que coordinan pronósticos con las áreas de la empresa; su resultado es el plan agregado (p. 521).
 */
import { CREMA, MANGO, TINTA, Placa } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, PilaTejas, sfxReto, RETO_S, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Barras, Palanca, Plan, DEM, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;

const M = {
  mil: W(1, "1.500", 0.05), mayo: W(1, "mayo.", 0.2), sete: W(1, "700", 0.35), feb: W(1, "febrero.", 0.45), misma: W(1, "misma.", 0.9),
  tomas: W(2, "Tomás", 0.05), techos: W(2, "techos.", 0.45), sube: W(2, "sube", 0.7), baja: W(2, "baja", 0.85),
  producto: W(3, "producto", 0.2), familia: W(3, "familia", 0.65), cifra: W(3, "cifra.", 0.95),
  agregado: W(4, "agregado:", 0.3), total: W(4, "total", 0.7),
  mediano: W(5, "mediano", 0.2), tres: W(5, "3", 0.55), dieciocho: W(5, "18", 0.7),
  meta: W(6, "meta:", 0.05), pronosticada: W(6, "pronosticada", 0.5), costo: W(6, "costo", 0.85),
  palancas: W(7, "palancas:", 0.12), prod: W(7, "producción,", 0.3), pers: W(7, "personal,", 0.45), inv: W(7, "inventario,", 0.6), horas: W(7, "horas", 0.75), sub: W(7, "subcontratación.", 0.9),
  quien: W(8, "¿Quién", 0.1), solo: W(8, "¿Solo", 0.55), empresa: W(8, "empresa?", 0.95),
  toda: W(9, "Toda", 0.05), ventas: W(9, "ventas", 0.2), mesa: W(9, "mesa.", 0.45), pvyo: W(9, "planeación", 0.7),
  sale: W(10, "sale", 0.2), plan: W(10, "plan", 0.8),
  vuelven: W(11, "vuelven", 0.15), mil11: W(11, "1.500", 0.35), palanca11: W(11, "palanca", 0.7),
};
const RETO = { t0: E(8) + 0.2, a: "Solo producción", b: "Toda la empresa", gana: "b", y: 470 };
const GOLPES = [{ t: 0.12, f: 1 }, { t: M.sete - 0.05, f: 0.7 }, { t: M.cifra - 0.2, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.plan, f: 0.7 }, { t: M.mil11 - 0.05, f: 1 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "familia", desde: S(3) - 0.3, entra: "barrido" },
  { tipo: "plazo", desde: S(5) - 0.3, entra: "zoom" },
  { tipo: "palancas", desde: S(6) - 0.3, entra: "barrido-izq" },
  { tipo: "mesa", desde: RETO.t0 + RETO_S + 0.1, entra: "barrido" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "destello" },
];

/* productos de la familia de techos, dibujados */
function Producto({ k, x, y, p, giro = 0 }) {
  if (p <= 0) return null;
  const forma = [
    <PilaTejas x={80} y={110} n={3} w={140} />,
    <g><rect x="10" y="50" width="150" height="70" fill="#9FB4C2" stroke={TINTA} strokeWidth="7" />{[0, 1, 2, 3, 4].map((j) => <line key={j} x1={22 + j * 30} y1={50} x2={22 + j * 30} y2={120} stroke={TINTA} strokeWidth={5} />)}</g>,
    <g><path d="M 10 60 h 150 v 20 q -75 50 -150 0 z" fill="#B7B9BE" stroke={TINTA} strokeWidth="7" /></g>,
    <g><rect x="40" y="20" width="90" height="110" rx="10" fill="#3D3D3D" stroke={TINTA} strokeWidth="7" /><rect x="40" y="20" width="90" height="26" fill="#6A6A6A" stroke={TINTA} strokeWidth="5" /></g>,
  ][k % 4];
  return (
    <svg width="170" height="150" style={{ position: "absolute", left: x - 85, top: y - 75, transform: `scale(${rebote(Math.min(1, p))}) rotate(${giro}deg)`, overflow: "visible" }}>{forma}</svg>
  );
}

/* ═════ 1–2 · Mil quinientos en mayo ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const base = cierre ? S(11) - 0.3 : 0;
  const cam = cierre
    ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: base, b: T.DURACION_S, s: 1.06, x: 540, y: 950 }])
    : mover(t, { s: 1.06, x: 540, y: 950 }, [{ a: 0.3, b: E(1), s: 1.0, x: 540, y: 968 }, { a: S(2), b: E(2) + 0.3, s: 1.04, x: 560, y: 940 }]);
  const pMil = cierre ? rampa(t, M.mil11 - 0.1, 0.3) : rampa(t, -0.1, 0.25);
  const p700 = cierre ? 0 : rampa(t, M.sete - 0.1, 0.3);
  const pPiz = cierre ? 0 : rampa(t, M.tomas - 0.2, 0.4);
  const ondea = (k) => 0.75 + 0.25 * Math.sin(t * 3 + k);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Cifra x={cierre ? 540 : 330} y={330} txt="1.500" p={pMil} tam={cierre ? 230 : 190} color={ROJO3} giro={-4} />
      <Rotulo x={cierre ? 540 : 330} y={cierre ? 470 : 450} txt="pedidos en mayo" p={pMil} tam={40} giro={-2} />
      {!cierre && <Cifra x={810} y={560} txt="700" p={p700} tam={150} color={AZUL3} giro={5} />}
      {!cierre && <Rotulo x={810} y={660} txt="en febrero" p={p700} tam={36} giro={3} />}
      {!cierre && <Rotulo x={540} y={820} txt="la misma fábrica 🏭" p={rampa(t, M.misma - 0.5, 0.3) * (1 - rampa(t, M.tomas - 0.3, 0.3))} tam={50} fondo={MANGO} />}
      {pPiz > 0 && (
        <Pizarron x={540} y={700} w={760} h={470} p={pPiz} titulo="pedidos por mes">
          <Barras w={760} h={470} vals={DEM} max={1600} pB={(k) => rampa(t, M.techos - 0.3 + k * 0.12, 0.4) * (t > M.sube ? ondea(k) * 0 + 1 : 1)} txt={(v) => v} color={(k) => (DEM[k] >= 1200 ? ROJO3 : TEJA)} top={110} />
        </Pizarron>
      )}
      {cierre && [["🏭", 170, 640], ["👥", 330, 760], ["📦", 540, 800], ["⏰", 750, 760], ["🚚", 910, 640]].map(([ic, x, y], k) => (
        <div key={k} style={{ position: "absolute", left: x - 50, top: y - 50, fontSize: 90, transform: `scale(${rebote(rampa(t, M.palanca11 - 0.3 + k * 0.08, 0.3))}) translateY(${8 * Math.sin(t * 3 + k)}px)` }}>{ic}</div>
      ))}
      <Actor esp="zorro-corbata" x={cierre ? 540 : lerp(540, 920, sale(pPiz))} t={t} alto={cierre ? 430 : lerp(430, 300, sale(pPiz))} cara={cierre ? (t > M.palanca11 ? "feliz" : "triste") : t < M.tomas ? "triste" : "tranquila"} salto={cierre ? 30 * pulso(t, M.mil11, 0.5) : 40 * pulso(t, 0.1, 0.5)} cab={6 * Math.sin(t * 2)} semilla={2} />
      {!cierre && <Placa x={300} y={1080} nombre="Tomás" rol="jefe de planta" p={rampa(t, M.tomas - 0.2, 0.35) * (1 - rampa(t, M.techos + 0.6, 0.3))} />}
    </EscenaV3>
  );
}

/* ═════ 3–4 · Una familia, una cifra ═════ */
function Familia({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(4), s: 1.05, x: 540, y: 930 }]);
  const junta = sale(rampa(t, M.familia - 0.2, 0.8));
  const pos = [[180, 360], [420, 300], [660, 330], [900, 380], [260, 560], [800, 560]];
  const caja = rampa(t, M.familia - 0.5, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      {pos.map(([x, y], k) => (
        <Producto key={k} k={k} x={lerp(x, 540, junta)} y={lerp(y, 820, junta)} p={rampa(t, S(3) - 0.1 + k * 0.12, 0.3) * (1 - rampa(t, M.familia + 0.6, 0.2))} giro={(1 - junta) * 8 * Math.sin(t * 2 + k)} />
      ))}
      {!(t > M.producto - 0.2 && t < M.familia) ? null : <Rotulo x={540} y={200} txt="❌ producto por producto" p={rampa(t, M.producto - 0.2, 0.3)} tam={44} fondo="#FFE1D8" />}
      {caja > 0 && (
        <div style={{ position: "absolute", left: 300, top: 700, width: 480, height: 330, transform: `scale(${rebote(caja)})`, transformOrigin: "50% 100%" }}>
          <div style={{ position: "absolute", inset: 0, background: "#D9A86C", border: `9px solid ${TINTA}`, borderRadius: 18, boxShadow: "inset 0 -26px 0 rgba(0,0,0,.12)" }} />
          <div style={{ position: "absolute", left: -24, right: -24, top: -30, height: 60, background: "#C8935A", border: `9px solid ${TINTA}`, borderRadius: 12 }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 80, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: TINTA }}>familia «techos»</div>
        </div>
      )}
      <Cifra x={540} y={600} txt="una sola cifra" p={rampa(t, M.cifra - 0.3, 0.3) * (1 - rampa(t, M.agregado - 0.3, 0.25))} tam={80} color={CREMA} />
      <Cifra x={540} y={590} txt="AGREGADO" p={rampa(t, M.agregado - 0.3, 0.3)} tam={120} color={MANGO} giro={-3} />
      <Rotulo x={540} y={1120} txt="= demanda total de la familia" p={rampa(t, M.total - 0.4, 0.3)} tam={42} fondo="#E3F6EC" />
      <Actor esp="zorro-corbata" x={160} t={t} alto={330} cara={t > M.agregado ? "feliz" : "tranquila"} bd={-50 * pulso(t, M.familia - 0.3, 1.2)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 5 · De 3 a 18 meses ═════ */
function Plazo({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.03, x: 540, y: 968 }, [{ a: S(5), b: E(5) + 0.3, s: 1.0, x: 520, y: 968 }]);
  const X = (m) => 90 + (m / 24) * 900;
  const pR = rampa(t, S(5) - 0.2, 0.5);
  const banda = sale(rampa(t, M.tres - 0.2, (M.dieciocho - M.tres) + 0.3));
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={420} w={1000} h={430} p={pR} titulo="meses hacia adelante">
        <div style={{ position: "absolute", left: 40, top: 270, width: 900 * sale(pR), height: 10, background: TINTA, borderRadius: 5 }} />
        {Array.from({ length: 25 }, (_, m) => m % 3 === 0 && (
          <div key={m} style={{ position: "absolute", left: X(m) - 50, top: 290, width: 60, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 30, color: m === 3 || m === 18 ? AZUL3 : "#7A6B5E", opacity: rampa(t, S(5) + m * 0.02, 0.2) }}>{m}</div>
        ))}
        <div style={{ position: "absolute", left: X(3) - 50, top: 200, width: (X(18) - X(3)) * banda, height: 70, background: "rgba(59,111,224,.25)", border: `6px solid ${AZUL3}`, borderRadius: 14 }} />
        <div style={{ position: "absolute", left: X(3) - 50, top: 120, width: X(18) - X(3), textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: AZUL3, opacity: rampa(t, M.mediano - 0.2, 0.3) }}>mediano plazo</div>
      </Pizarron>
      <Cifra x={540} y={1060} txt="3 a 18 meses" p={rampa(t, M.dieciocho - 0.2, 0.3)} tam={110} color={MANGO} giro={-2} />
      <Actor esp="zorro-corbata" x={lerp(200, 860, sale(rampa(t, S(5), D5())))} t={t} alto={330} cara="feliz" ladeo={4 * Math.sin(t * 8)} semilla={2} espejo={false} />
    </EscenaV3>
  );
}
function D5() { return Math.max(0.5, E(5) - S(5)); }

/* ═════ 6–8 · Meta y palancas ═════ */
function Palancas({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(7), b: E(7), s: 1.04, x: 540, y: 1000 }]);
  const L = [["🏭", "producción", M.prod], ["👥", "personal", M.pers], ["📦", "inventario", M.inv], ["⏰", "horas extra", M.horas], ["🚚", "subcontratar", M.sub]];
  const fueraMeta = rampa(t, M.palancas - 0.4, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={300} txt="🎯 meta" p={rampa(t, M.meta - 0.3, 0.3) * (1 - fueraMeta)} tam={60} fondo={MANGO} />
      <Rotulo x={540} y={440} txt="cubrir la demanda pronosticada" p={rampa(t, M.pronosticada - 0.5, 0.3) * (1 - fueraMeta)} tam={46} />
      <Rotulo x={540} y={570} txt="al menor costo 💲" p={rampa(t, M.costo - 0.4, 0.3) * (1 - fueraMeta)} tam={52} fondo="#E3F6EC" giro={-2} />
      {L.map(([ic, txt, tw], k) => (
        <Palanca key={k} x={150 + k * 195} y={k % 2 ? 560 : 430} ic={ic} txt={txt} p={rampa(t, M.palancas - 0.2 + k * 0.1, 0.35)} activa={rampa(t, tw - 0.3, 0.35)} tam={0.95} />
      ))}
      <Actor esp="zorro-corbata" x={540} t={t} alto={400} cara={t > M.quien ? "tranquila" : "feliz"} bi={-60 * pulso(t, M.palancas - 0.2, 1.5)} bd={-50 * pulso(t, M.inv - 0.3, 1.2)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 9–10 · La mesa de ventas y operaciones ═════ */
function Mesa({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 990 }, [{ a: S(10) - 0.2, b: E(10) + 0.4, s: 1.0, x: 540, y: 968 }]);
  const pM = rampa(t, M.toda - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={260} txt="Planeación de Ventas y Operaciones" p={rampa(t, M.pvyo - 0.4, 0.3)} tam={44} fondo={MANGO} />
      <Cifra x={540} y={400} txt="PVyO" p={rampa(t, M.pvyo - 0.2, 0.3)} tam={150} color={CREMA} />
      <Actor esp="perro-corbatin" x={220} y={1340} t={t} alto={330} cara="feliz" bd={-40 * pulso(t, M.ventas - 0.2, 1)} semilla={5} />
      <Rotulo x={220} y={940} txt="ventas" p={rampa(t, M.ventas - 0.3, 0.3)} tam={38} fondo="#DDE3FF" />
      <Actor esp="zorro-corbata" x={540} y={1300} t={t} alto={340} cara="feliz" semilla={2} />
      <Rotulo x={540} y={900} txt="operaciones" p={rampa(t, M.ventas + 0.3, 0.3)} tam={38} fondo="#FFE9C7" />
      <Actor esp="panda-traje" x={860} y={1340} t={t} alto={330} cara="tranquila" semilla={8} espejo />
      <Rotulo x={860} y={940} txt="finanzas" p={rampa(t, M.mesa - 0.1, 0.3)} tam={38} fondo="#E3F6EC" />
      {/* la mesa, en primer plano */}
      <div style={{ position: "absolute", left: 60, top: 1300, width: 960, height: 70, background: "#8A5A35", border: `9px solid ${TINTA}`, borderRadius: 18, opacity: pM, boxShadow: "0 22px 0 rgba(30,18,10,.25)" }} />
      <div style={{ position: "absolute", left: 120, top: 1370, width: 30, height: 140, background: "#6E4527", border: `7px solid ${TINTA}`, opacity: pM }} />
      <div style={{ position: "absolute", left: 930, top: 1370, width: 30, height: 140, background: "#6E4527", border: `7px solid ${TINTA}`, opacity: pM }} />
      <Plan x={540} y={720} w={360} p={rampa(t, M.sale - 0.3, 0.35)} sello={rampa(t, M.plan - 0.05, 0.3)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "familia") return <Familia t={t} />;
  if (p.tipo === "plazo") return <Plazo t={t} />;
  if (p.tipo === "palancas") return <Palancas t={t} />;
  if (p.tipo === "mesa") return <Mesa t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.08, "golpe", 0.5); fx(M.sete - 0.08, "golpe", 0.35); fx(M.misma - 0.5, "toc-grave", 0.3);
fx(M.tomas - 0.2, "pop", 0.3); [0, 1, 2, 3, 4, 5].forEach((k) => fx(M.techos - 0.3 + k * 0.12, "pop-suave", 0.18));
fx(S(3) - 0.3, "whoosh", 0.35); fx(M.familia - 0.2, "desliza", 0.3); fx(M.cifra - 0.25, "caja", 0.35); fx(M.agregado - 0.3, "sello", 0.35);
fx(S(5) - 0.3, "whoosh", 0.35); fx(M.tres - 0.2, "tiza-larga", 0.3); fx(M.dieciocho - 0.2, "pop", 0.3);
fx(S(6) - 0.3, "barrido", 0.3); fx(M.meta - 0.3, "ding", 0.3); fx(M.costo - 0.4, "monedas", 0.3);
[M.prod, M.pers, M.inv, M.horas, M.sub].forEach((w) => fx(w - 0.3, "candado", 0.25));
sfxReto(fx, E(8) + 0.2);
fx(M.ventas - 0.3, "pop-suave", 0.25); fx(M.mesa - 0.1, "pop-suave", 0.25); fx(M.pvyo - 0.2, "campana", 0.3); fx(M.sale - 0.3, "papel", 0.3); fx(M.plan - 0.05, "sello", 0.4);
fx(S(11) - 0.3, "whoosh", 0.4); fx(M.mil11 - 0.1, "golpe", 0.45); fx(M.palanca11 - 0.3, "pop", 0.3);

const CLAVE = /^(agregado|agregado:|familia|mediano|plazo|meta:|palancas:|PVyO\.?|plan)[.,:;?…!¡»]*$/i;

export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG01 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg01-mismo-techo.mp3", golpes: GOLPES, reto: RETO });
