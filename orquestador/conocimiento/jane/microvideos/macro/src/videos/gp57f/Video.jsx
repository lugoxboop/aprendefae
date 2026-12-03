/*
 * Gestión de Proyectos · GP-57 «Realizar el control integrado de cambios», formato «Felicidades» (gp57f).
 * Una idea: todo cambio entra por una solicitud escrita, se analiza su impacto, se decide (aprobar, aplazar o
 *   rechazar), se implementa o se comunica, y queda en el registro de cambios. Así el plan cambia sin desarmarse.
 * Fuente: PMBOK 6.ª ed., Parte 1, 4.6 Realizar el Control Integrado de Cambios (pp. 113-120): revisar todas las
 *   solicitudes de cambio, aprobarlas y gestionarlas (p. 113); las solicitudes verbales se registran por escrito (p. 115);
 *   se evalúa el impacto en tiempo, costo, recursos y riesgos; cuando hace falta las revisa un comité de control de
 *   cambios (CCB), que puede aprobarlas, aplazarlas o rechazarlas (p. 115); los cambios aprobados se implementan y
 *   el registro de cambios documenta las decisiones; las aplazadas o rechazadas se comunican a quien las pidió (p. 120).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Hoja, Tablon, Chip, Polvo, Chispas, Logro, Globo, Flecha, arco, rampa, sale, pulso, lerp, clamp01, VERDE3, ROJO3, AZUL3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.2, 0.2, 0.2, 0.2, 0.2, 0.25, 0.25, 0.3, 0.25, 0.25].map((x, i) => (i === 6 ? RETO_S + 0.4 : x)) });
const { S, E, W } = T;
const M = {
  ramon: W(1, "Ramón", 0.05), horno: W(1, "horno", 0.3), grande: W(1, "grande.", 0.6), hoy: W(1, "Hoy", 0.85),
  cada: W(2, "cada", 0.15), quiere2: W(2, "quiere,", 0.5), plan: W(2, "plan", 0.7), desarma: W(2, "desarma.", 0.9),
  escrito: W(3, "escrito,", 0.35), palabra: W(3, "palabra:", 0.65), solicitud: W(3, "solicitud", 0.85),
  impacto: W(4, "impacto:", 0.25), tiempo: W(4, "tiempo,", 0.45), costo: W(4, "costo,", 0.6), recursos: W(4, "recursos", 0.78), riesgos: W(4, "riesgos.", 0.92),
  comite: W(5, "comité", 0.55),
  trampa: W(6, "trampa.", 0.25), aprobar6: W(6, "aprobar", 0.75), rechazar6: W(6, "rechazar?", 0.92),
  no: W(7, "No.", 0.05), aplazar: W(7, "aplazar.", 0.4), revisa: W(7, "Revisa,", 0.6), evalua: W(7, "evalúa", 0.75), decide: W(7, "decide.", 0.92),
  aprobado8: W(8, "aprobado", 0.1), implementa: W(8, "implementa;", 0.3), aplazado8: W(8, "aplazado", 0.45), comunica: W(8, "comunica", 0.75), pidio: W(8, "pidió.", 0.95),
  decision9: W(9, "decisión", 0.3), registro: W(9, "registro", 0.75),
  feli: W(10, "Felicidades:", 0.05),
  sirve: W(11, "sirve?", 0.1), entrar: W(11, "entrar,", 0.45), ninguno: W(11, "ninguno", 0.55), vea: W(11, "vea.", 0.95),
  ahora: W(12, "Ahora", 0.05), apruebas: W(12, "apruebas,", 0.45), aplazas: W(12, "aplazas", 0.6), rechazas: W(12, "rechazas", 0.75),
};
const RETO = { t0: E(6) + 0.2, a: "Sí, solo eso", b: "No", gana: "b", y: 840, pregunta: "¿Solo aprobar o rechazar?" };
const GOLPES = [{ t: 0.15, f: 0.4 }, { t: M.desarma, f: 0.8 }, { t: S(3) + 0.1, f: 0.5 }, { t: M.comite + 0.2, f: 0.8 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.registro + 0.2, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "solicitud", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "comite", desde: S(5) - 0.3, entra: "barrido-izq" },
  { tipo: "registro", desde: S(9) - 0.3, entra: "fundido" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];

const PLAN_FILAS = [
  { ic: "📦", txt: "alcance", t0: -9, y: 140, tam: 60 },
  { ic: "📅", txt: "cronograma", t0: -9, y: 250, tam: 60 },
  { ic: "💲", txt: "presupuesto", t0: -9, y: 360, tam: 60 },
];
const RAMON = { esp: "perro-corbatin", semilla: 9 };
const PIA = { esp: "hamster-gorra", semilla: 7 };

/* el horno XL que Ramón lleva en alto */
const HornoXL = ({ x, y, giro = 0, esc = 1 }) => (
  <div style={{ position: "absolute", left: x - 110 * esc, top: y - 95 * esc, width: 220 * esc, height: 190 * esc, transform: `rotate(${giro}deg)`, background: "#8E9AA6", border: `${8 * esc}px solid ${TINTA}`, borderRadius: 22 * esc, boxShadow: "12px 16px 0 rgba(30,18,10,.25)" }}>
    <div style={{ position: "absolute", left: 22 * esc, right: 22 * esc, top: 46 * esc, bottom: 22 * esc, background: "#2E2A28", border: `${6 * esc}px solid ${TINTA}`, borderRadius: 12 * esc, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: "15%", right: "15%", bottom: 6 * esc, height: 30 * esc, background: "linear-gradient(#FFB347,#E5484D)", borderRadius: 30, opacity: 0.85 }} />
    </div>
    {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", top: 12 * esc, left: (30 + k * 50) * esc, width: 26 * esc, height: 22 * esc, borderRadius: 30, background: "#F2D16B", border: `${4 * esc}px solid ${TINTA}` }} />)}
    <div style={{ position: "absolute", right: -26 * esc, top: -30 * esc, fontFamily: "Sora", fontWeight: 800, fontSize: 40 * esc, color: "#fff", background: ROJO3, border: `${5 * esc}px solid ${TINTA}`, borderRadius: 14 * esc, padding: `0 ${10 * esc}px ${4 * esc}px` }}>XL</div>
  </div>
);

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 470, y: 1010 }, [
    { a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 960 },
    { a: M.desarma - 0.2, b: M.desarma + 0.3, s: 1.05, x: 540, y: 900 },
  ]);
  const entra = sale(rampa(t, 0, 0.6));
  const rx = lerp(60, 230, entra);
  const caeP = rampa(t, M.desarma - 0.15, 0.9);
  const cae = caeP * caeP;
  const golpes = [
    { ic: "✏️", txt: "cambio", x0: -100, y0: 400, x1: 330, y1: 380, t0: M.cada - 0.1 },
    { ic: "✏️", txt: "cambio", x0: 1180, y0: 300, x1: 760, y1: 300, t0: M.quiere2 - 0.25 },
    { ic: "✏️", txt: "cambio", x0: 540, y0: -150, x1: 560, y1: 620, t0: M.plan - 0.2 },
  ];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* el plan en la pared: se tambalea con cada cambio suelto y se viene abajo */}
      <div style={{ position: "absolute", inset: 0, transformOrigin: "540px 1000px", transform: `translateY(${520 * cae}px) rotate(${(2 * Math.sin(t * 14) * pulso(t, M.cada, 1.8) + 28 * cae)}deg)`, opacity: 1 - clamp01((caeP - 0.75) * 4) }}>
        <Hoja x={540} y={200} w={640} h={560} titulo="Plan del proyecto" t={t} p={1} filas={PLAN_FILAS} giro={-1 + 3 * sale(rampa(t, M.cada, 0.3)) - 6 * sale(rampa(t, M.quiere2, 0.3))} />
      </div>
      {golpes.map((c, k) => {
        const p = rampa(t, c.t0, 0.45);
        if (p <= 0) return null;
        const a = arco(p, c.x0, c.y0, c.x1, c.y1, 120, 30);
        return <Chip key={k} x={a.x} y={a.y + 520 * cae} ic={c.ic} txt={c.txt} p={1} tam={40} fondo="#FFE1D8" giro={a.giro + 20 * cae} op={1 - clamp01((caeP - 0.75) * 4)} />;
      })}
      {/* hojas sueltas que vuelan al desarmarse */}
      {[0, 1, 2, 3].map((k) => {
        const p = rampa(t, M.desarma + k * 0.08, 1.1);
        if (p <= 0 || p >= 1) return null;
        return <div key={k} style={{ position: "absolute", left: lerp(540, [180, 380, 700, 900][k], sale(p)) - 60, top: lerp(500, 1250, p * p) - 75, width: 120, height: 150, background: "#FFFDF6", border: `6px solid ${TINTA}`, borderRadius: 10, transform: `rotate(${(k % 2 ? 1 : -1) * 260 * p}deg)`, opacity: 1 - clamp01((p - 0.8) * 5) }} />;
      })}
      <Polvo x={540} y={1300} w={700} t={t} t0={M.desarma + 0.6} />
      <Globo x={500} y={660} w={600} txt="«¡Un horno más grande! ¡Hoy!»" p={rampa(t, M.horno - 0.2, 0.3) * (1 - rampa(t, S(2) + 0.2, 0.3))} cx={170} tam={42} />
      <Actor esp={RAMON.esp} x={rx} y={1540} t={t} alto={440} semilla={RAMON.semilla} cara={t > M.desarma ? "triste" : "feliz"} salto={16 * Math.abs(Math.sin(t * 9)) * (1 - entra) + 40 * pulso(t, M.hoy, 0.4)} bi={-110} bd={-110} />
      <HornoXL x={rx} y={1030 - 40 * pulso(t, M.hoy, 0.4) - 16 * Math.abs(Math.sin(t * 9)) * (1 - entra)} giro={-6 + 6 * Math.sin(t * 3)} esc={1 + 0.15 * pulso(t, M.grande, 0.4)} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara={t > M.cada ? "triste" : "tranquila"} bi={-60 * pulso(t, M.desarma + 0.2, 1)} aplasta={0.1 * pulso(t, M.desarma, 0.25)} />
    </EscenaV3>
  );
}

const IMPACTOS = [
  { ic: "⏱️", txt: "tiempo", t0: M.tiempo, x: 260, y: 900 },
  { ic: "💲", txt: "costo", t0: M.costo, x: 790, y: 900 },
  { ic: "🧰", txt: "recursos", t0: M.recursos, x: 280, y: 1030 },
  { ic: "⚠️", txt: "riesgos", t0: M.riesgos, x: 790, y: 1030 },
];
const SX = 540, SY = 150, SW = 720, SH = 660;

function SolicitudPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 780 }, [{ a: S(4) - 0.3, b: S(4) + 0.4, s: 1.0, x: 540, y: 900 }]);
  const pVoz = rampa(t, M.palabra - 0.3, 0.6);
  const filas = [
    { ic: "🙋", txt: "Pide: Ramón", t0: M.escrito - 0.3, y: 140, tam: 60 },
    { ic: "🔥", txt: "Cambio: horno XL", t0: M.palabra - 0.1, y: 250, tam: 60 },
    { ic: "📏", txt: "Impacto: …", t0: M.impacto - 0.3, y: 360, tam: 60, color: "#8A2B2B" },
  ];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={SX} y={SY} w={SW} h={SH} titulo="Solicitud de cambio" t={t} p={rampa(t, S(3) - 0.2, 0.5)} filas={filas} sello={rampa(t, M.solicitud, 0.3)} selloTxt="POR ESCRITO" giro={1} />
      <Polvo x={SX} y={SY + SH} w={SW} t={t} t0={S(3) + 0.08} />
      {/* lo dicho de palabra: el globo de Ramón vuela y se vuelve papel */}
      {pVoz < 1 && <Globo x={lerp(360, SX, sale(pVoz))} y={lerp(1000, 420, sale(pVoz)) - 160 * Math.sin(Math.PI * pVoz)} w={lerp(420, 160, sale(pVoz))} txt={pVoz > 0.5 ? "…" : "«¡Horno XL!»"} p={rampa(t, M.escrito, 0.3)} cx={140} tam={40} />}
      <Chispas x={SX} y={SY + 260} t={t} t0={M.palabra + 0.2} />
      {IMPACTOS.map((c, k) => {
        const p = rampa(t, c.t0 - 0.35, 0.5);
        const a = arco(p, SX, SY + 380, c.x, c.y, 200);
        return <Chip key={k} x={a.x} y={a.y} ic={c.ic} txt={c.txt} p={p > 0 ? 1 : 0} giro={a.giro} tam={46} />;
      })}
      {IMPACTOS.map((c, k) => <Chispas key={"c" + k} x={c.x} y={c.y} t={t} t0={c.t0 + 0.15} r={90} />)}
      <Rotulo x={SX} y={965} txt="impacto" p={rampa(t, M.impacto - 0.3, 0.3)} tam={44} fondo="#FFF0C8" giro={-2} />
      <Actor esp={RAMON.esp} x={170} y={1540} t={t} alto={420} semilla={RAMON.semilla} cara="tranquila" bd={-80 * pulso(t, M.escrito - 0.2, 1.2)} />
      <Actor esp={PIA.esp} x={910} y={1540} t={t} alto={440} semilla={PIA.semilla} cara={t > M.solicitud ? "feliz" : "tranquila"}
        bi={-70 * pulso(t, M.solicitud, 1) - 60 * pulso(t, M.impacto, 2.4)} salto={40 * pulso(t, M.solicitud + 0.2, 0.4)} />
    </EscenaV3>
  );
}

const SALIDAS = [
  { ic: "✅", txt: "aprobar", x: 220, color: "#DDF5E6", t0: M.aprobar6 },
  { ic: "⏸️", txt: "aplazar", x: 540, color: "#FFF0C8", t0: M.aplazar },
  { ic: "❌", txt: "rechazar", x: 860, color: "#FFE1D8", t0: M.rechazar6 },
];
const YC = 360, YS = 640, YD = 960;

function ComitePlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 860 }, [
    { a: S(6) - 0.3, b: S(6) + 0.4, s: 1.0, x: 540, y: 900 },
    { a: S(8) - 0.3, b: S(8) + 0.4, s: 1.0, x: 540, y: 880 },
  ]);
  const enReto = t > RETO.t0 - 0.2 && t < S(7) + 0.4;
  const rotM = 10 + 35 * sale(rampa(t, M.comite - 0.55, 0.4)) - 95 * rampa(t, M.comite, 0.1) + 15 * pulso(t, M.comite + 0.2, 0.3);
  const dP = (k) => k === 0 ? rampa(t, M.implementa - 0.4, 0.5) : rampa(t, M.comunica - 0.4, 0.5);
  const fP = (k) => k === 0 ? rampa(t, M.aprobado8 - 0.2, 0.5) : rampa(t, M.aplazado8 - 0.1 + (k - 1) * 0.25, 0.5);
  const atenua = enReto ? 0.25 : 1;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={YC} w={820} h={180} txt="⚖️ Comité de control de cambios" sub="si hace falta" tam={46} p={rampa(t, S(5) - 0.1, 0.5)} alto={700} color="#C98F55" op={atenua} />
      {/* el mazo: se levanta (anticipación) y golpea */}
      {t > S(5) + 0.2 && t < E(5) + 0.8 && (
        <div style={{ position: "absolute", left: 660, top: YC - 290, fontSize: 200, opacity: rampa(t, S(5) + 0.2, 0.2) * (1 - rampa(t, E(5) + 0.5, 0.3)), transformOrigin: "80% 90%", transform: `rotate(${rotM}deg)`, filter: "drop-shadow(8px 12px 0 rgba(30,18,10,.25))" }}>🔨</div>
      )}
      <Chispas x={700} y={YC - 60} t={t} t0={M.comite + 0.1} r={150} />
      {/* la solicitud de Ramón cae sobre la mesa del comité */}
      <Tablon x={420} y={YC - 150} w={300} h={100} txt="📄 horno XL" tam={34} p={rampa(t, S(5) + 0.4, 0.5)} alto={500} color="#FFFDF6" giro={-4} op={enReto ? 0.3 : 1} />
      <Rotulo x={830} y={190} txt="⚠️ ¡trampa!" p={rampa(t, M.trampa - 0.35, 0.3) * (1 - rampa(t, RETO.t0 - 0.3, 0.2))} tam={48} fondo="#FFE1D8" giro={-4 + 4 * Math.sin(t * 18) * pulso(t, M.trampa, 0.8)} />
      {SALIDAS.map((s, k) => {
        const p = rampa(t, s.t0 - 0.3, 0.4);
        const neon = k === 1 ? rampa(t, M.aplazar - 0.2, 0.3) : 0;
        return <Chip key={k} x={s.x} y={YS} ic={s.ic} txt={s.txt} p={p} tam={46} fondo={s.color} giro={[-3, 0, 3][k]} op={k === 1 ? 1 : (enReto ? 0.35 : 1)} marca={neon > 0 && t < E(7) + 0.4 ? `rgba(245,184,46,${neon})` : undefined} />;
      })}
      <Rotulo x={540} y={YS + 120} txt="revisa · evalúa · decide" p={rampa(t, M.revisa - 0.3, 0.3) * (1 - rampa(t, S(8) - 0.2, 0.3))} tam={40} fondo="#EEE6FF" giro={-2} />
      {/* lo aprobado se implementa; lo aplazado o rechazado se comunica */}
      <Flecha x1={220} y1={YS + 60} x2={250} y2={YD - 70} p={dP(0) > 0 ? fP(0) : 0} color={VERDE3} curva={-40} />
      <Flecha x1={540} y1={YS + 60} x2={720} y2={YD - 70} p={fP(1)} color={AZUL3} curva={40} />
      <Flecha x1={860} y1={YS + 60} x2={780} y2={YD - 70} p={fP(2)} color={ROJO3} curva={-40} />
      <Tablon x={260} y={YD} w={380} h={130} txt="🔧 se implementa" tam={40} p={dP(0)} alto={500} color="#CDE8C9" />
      <Tablon x={760} y={YD} w={420} h={130} txt="📣 se comunica" sub="a Ramón" tam={40} p={dP(1)} alto={500} color="#DDE3FF" />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 150} y={1560} t={t} alto={380} semilla={RAMON.semilla} cara={t > M.comunica ? "feliz" : "tranquila"} bd={-70 * pulso(t, M.pidio - 0.3, 1)} op={atenua} />
      <Actor esp={PIA.esp} x={enReto ? 960 : 920} y={1560} t={t} alto={400} semilla={PIA.semilla} cara={t > M.no && t < E(7) ? "estrellas" : "feliz"}
        bi={-70 * pulso(t, M.comite - 0.3, 1)} bd={-80 * pulso(t, M.aplazar - 0.3, 1.1)} salto={50 * pulso(t, M.aplazar, 0.45)} aplasta={0.1 * pulso(t, M.aplazar - 0.2, 0.2)} />
    </EscenaV3>
  );
}

const REG = [
  { ic: "#1", txt: "Horno XL · ⏸️ aplazado", t0: -9, y: 150, tam: 56 },
  { ic: "#2", txt: "Toldo verde · ✅ aprobado", t0: -9, y: 260, tam: 56 },
  { ic: "#3", txt: "Abrir domingos · ❌ rechazado", t0: -9, y: 370, tam: 56 },
];

function RegistroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.registro - 0.3, b: M.registro + 0.5, s: 1.08, x: 540, y: 760 }]);
  const filas = REG.map((f, k) => ({ ...f, t0: M.decision9 - 0.5 + k * 0.55, d: 0.5 }));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={190} w={860} h={560} titulo="📒 Registro de cambios" t={t} p={rampa(t, S(9) - 0.2, 0.5)} filas={filas} giro={-1} />
      <Polvo x={540} y={750} w={860} t={t} t0={S(9) + 0.08} />
      <Chispas x={540} y={210} t={t} t0={M.registro} />
      <Actor esp={RAMON.esp} x={170} y={1540} t={t} alto={420} semilla={RAMON.semilla} cara="feliz" bd={-60 * pulso(t, M.registro, 1)} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="feliz" bi={-80 * pulso(t, M.decision9 - 0.3, 1.6)} salto={30 * pulso(t, M.registro + 0.1, 0.4)} />
    </EscenaV3>
  );
}

const PASOS = [["📄", "solicitud"], ["📏", "impacto"], ["⚖️", "decisión"], ["📒", "registro"]];

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  const entra = (k) => rampa(t, M.entrar - 0.6 + k * 0.3, 0.7);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={200} w={560} h={470} titulo="Plan del proyecto" t={t} p={1} filas={PLAN_FILAS} brillo={luz * (0.6 + 0.4 * Math.sin(t * 3) ** 2)} sello={rampa(t, M.vea - 0.3, 0.3)} selloTxt="EN PIE" giro={-1} />
      {/* el circuito: los cuatro pasos alrededor de la puerta del plan */}
      {PASOS.map(([ic, txt], k) => <Chip key={txt} x={[290, 790, 290, 790][k]} y={[760, 760, 870, 870][k]} ic={ic} txt={`${k + 1} · ${txt}`} p={rampa(t, M.feli + 0.3 + k * 0.15, 0.3)} tam={40} giro={[-3, 2, -2, 3][k]} />)}
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="CONTROL DE CAMBIOS" x={540} y={1000} tam={60} />
      <Rotulo x={540} y={1110} txt="integrado" p={rampa(t, M.feli + 0.35, 0.3) * (1 - rampa(t, fin - 0.3, 0.3))} tam={40} fondo="#FFF0C8" />
      {/* cualquier cambio puede entrar: pasa por el control y el plan sigue en pie */}
      {[0, 1, 2].map((k) => {
        const p = entra(k);
        if (p <= 0 || p >= 1) return null;
        const a = arco(p, [-80, 1160, -80][k], [1000, 1080, 1180][k], 540, 640, 260, 20);
        return <Chip key={k} x={a.x} y={a.y} ic="✏️" txt="cambio" p={1} tam={36} fondo="#FFE1D8" giro={a.giro} op={1 - clamp01((p - 0.8) * 5)} />;
      })}
      {[0, 1, 2].map((k) => <Chispas key={"e" + k} x={540} y={660} t={t} t0={M.entrar - 0.6 + k * 0.3 + 0.6} r={90} color={VERDE3} />)}
      <Actor esp={RAMON.esp} x={140} y={1560} t={t} alto={360} semilla={RAMON.semilla} cara="feliz" op={rampa(t, fin, 0.4)} />
      <Actor esp={PIA.esp} x={930} y={1540} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)} bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  const elige = [M.apruebas, M.aplazas, M.rechazas];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={200} w={720} h={480} titulo="Solicitud de cambio" t={t} p={rampa(t, S(12) - 0.3, 0.5)} filas={[{ ic: "🙋", txt: "Pide: …", t0: M.ahora + 0.4, y: 150, tam: 60 }, { ic: "✏️", txt: "Cambio: …", t0: M.ahora + 0.8, y: 260, tam: 60 }]} giro={1} />
      <Polvo x={540} y={680} w={720} t={t} t0={S(12) - 0.02} />
      {SALIDAS.map((s, k) => <Chip key={k} x={s.x} y={860} ic={s.ic} txt={s.txt + "?"} p={rampa(t, elige[k] - 0.3, 0.35)} tam={44} fondo={s.color} giro={[-3, 0, 3][k] + 3 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "solicitud") return <SolicitudPlano t={t} />;
  if (p.tipo === "comite") return <ComitePlano t={t} />;
  if (p.tipo === "registro") return <RegistroPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.02, "el-ruedas", 0.35); fx(M.horno - 0.2, "pop-suave", 0.3); fx(M.hoy, "el-horno", 0.3);
fx(M.cada - 0.1, "el-whoosh", 0.22); fx(M.cada + 0.35, "el-encaje", 0.3);
fx(M.quiere2 - 0.25, "el-whoosh", 0.22); fx(M.quiere2 + 0.2, "el-encaje", 0.3);
fx(M.plan - 0.2, "el-whoosh", 0.22); fx(M.plan + 0.25, "el-encaje", 0.3);
fx(M.desarma - 0.15, "el-papeles-caen", 0.5); fx(M.desarma + 0.6, "el-madera-cae", 0.35);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) + 0.1, "el-papel", 0.45);
fx(M.escrito - 0.3, "el-marcador", 0.35); fx(M.palabra - 0.1, "el-marcador", 0.35); fx(M.solicitud, "el-sello", 0.45);
fx(M.impacto - 0.3, "el-marcador", 0.3);
IMPACTOS.forEach((c) => { fx(c.t0 - 0.35, "el-whoosh", 0.2); fx(c.t0 + 0.15, "el-encaje", 0.28); });
fx(S(5) - 0.3, "el-whoosh", 0.3); fx(S(5) - 0.1 + 0.28, "el-bloque-cae", 0.35); fx(M.comite + 0.1, "el-mazo", 0.5);
fx(M.trampa - 0.35, "el-hueco", 0.3); fx(S(5) + 0.4 + 0.28, "el-papel", 0.3);
sfxReto(fx, RETO.t0);
fx(M.aplazar - 0.2, "el-neon", 0.35); fx(M.revisa - 0.3, "pop-suave", 0.28);
fx(M.aprobado8 - 0.2, "el-correcto", 0.3); fx(M.implementa - 0.4 + 0.28, "el-bloque-cae", 0.3);
fx(M.comunica - 0.4, "el-campana-mesa", 0.35);
fx(S(9) - 0.3, "el-whoosh", 0.25); fx(S(9) + 0.1, "el-papel", 0.4);
REG.forEach((_, k) => fx(M.decision9 - 0.5 + k * 0.55, "el-firma", 0.3));
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
[0, 1, 2].forEach((k) => { fx(M.entrar - 0.6 + k * 0.3, "el-whoosh", 0.2); fx(M.entrar + k * 0.3, "el-correcto", 0.22); });
fx(M.vea - 0.3, "el-sello", 0.4);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.02, "el-papel", 0.4);
[M.apruebas, M.aplazas, M.rechazas].forEach((x) => fx(x - 0.3, "pop-suave", 0.28));

const CLAVE = /^(solicitud|impacto:?|comité|aplazar\.?|registro|Felicidades:?|control|integrado)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP57F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp57f-control-cambios.mp3", golpes: GOLPES, reto: RETO });
