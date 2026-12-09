/*
 * Gestión de Proyectos · GP-40 «Identificar los riesgos», formato «Felicidades» (gp40f).
 * Una idea: el equipo junta riesgos (tormenta de ideas, listas de verificación, entrevistas), busca también las
 *   oportunidades, escribe cada uno como causa → riesgo → efecto y los anota en el registro de riesgos.
 * Fuente: PMBOK 6.ª ed., Parte 1, 11.2 Identificar los Riesgos (pp. 409-418): 11.2.2.2 recopilación de datos
 *   (tormenta de ideas, listas de verificación, entrevistas); 11.2.3.1 registro de riesgos: «declaración de riesgo
 *   estructurada» (causa, riesgo, efecto, p. 417); riesgos individuales = amenazas u oportunidades;
 *   11.2.3.1 registro de riesgos; el proceso es iterativo a lo largo del ciclo de vida del proyecto.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, Globo, Flecha, arco, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  feria1: W(1, "feria", 0.15), algo: W(1, "Algo", 0.35), mal: W(1, "mal", 0.6), exactamente: W(1, "exactamente", 0.95),
  miedo: W(2, "miedo", 0.15), nombre2: W(2, "nombre", 0.45), manejar: W(2, "manejar", 0.95),
  tormenta: W(3, "tormenta", 0.3), horno3: W(3, "horno", 0.65), lluvia: W(3, "lluvia", 0.8), permisos: W(3, "permisos", 0.95),
  listas: W(4, "listas", 0.2), entrevista: W(4, "entrevista", 0.65),
  bueno: W(5, "bueno", 0.2), invitar: W(5, "invitar", 0.45), oportunidad5: W(5, "oportunidad", 0.95),
  partes: W(6, "partes", 0.4), causa6: W(6, "causa", 0.6), riesgo6: W(6, "riesgo", 0.8, 1), efecto6: W(6, "efecto", 0.95),
  viejo: W(7, "viejo", 0.25), danarse: W(7, "dañarse", 0.5), retrasarian: W(7, "retrasarían", 0.75),
  trampa: W(8, "trampa", 0.2), malo: W(8, "malo", 0.9),
  no: W(9, "No", 0.05), amenaza: W(9, "amenaza", 0.55), oportunidad9: W(9, "oportunidad", 0.9),
  feli: W(10, "Felicidades", 0.05),
  sirve: W(11, "sirve", 0.1), nombre11: W(11, "nombre", 0.3), planear: W(11, "planear", 0.5), revisa: W(11, "revisa", 0.75),
  ahora: W(12, "Ahora", 0.05), tres: W(12, "tres", 0.35), causa12: W(12, "causa", 0.8),
};
const RETO = { t0: E(8) + 0.2, a: "Sí, siempre", b: "No siempre", gana: "b", y: 1000, pregunta: "¿Un riesgo siempre es malo?" };
const GOLPES = [{ t: M.mal, f: 0.45 }, { t: M.tormenta, f: 0.4 }, { t: M.oportunidad5, f: 0.4 }, { t: M.causa6, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.amenaza, f: 0.45 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "ideas", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "registro", desde: S(6) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

function Postit({ x, y, ic, txt, c = "#FFF3A6", p = 1, giro = 0, op = 1, w = 300, tam = 40, marca }) {
  if (p <= 0 || op <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w * 0.4, width: w, height: w * 0.8, background: c, border: `6px solid ${TINTA}`, borderRadius: 8, opacity: op,
      transform: `rotate(${giro}deg) scale(${rebote(Math.min(1, p))})`, boxShadow: `${marca ? `0 0 0 8px ${marca}, ` : ""}10px 14px 0 rgba(60,35,15,.2)`, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: tam, color: TINTA, lineHeight: 1.1, paddingTop: 22, boxSizing: "border-box" }}>
      <div style={{ fontSize: tam * 1.5 }}>{ic}</div>{txt}
    </div>
  );
}

/* nube gris de miedo sin nombre */
function Nube({ x, y, t, p, nombre = 0 }) {
  if (p <= 0) return null;
  const s = rebote(Math.min(1, p)) * (1 + 0.04 * Math.sin(t * 3));
  return (
    <div style={{ position: "absolute", left: x - 300, top: y - 170, width: 600, height: 340, transform: `scale(${s})` }}>
      {[[60, 120, 200], [200, 40, 240], [360, 90, 210], [140, 160, 240], [300, 160, 240]].map(([l, tp, d], k) =>
        <div key={k} style={{ position: "absolute", left: l, top: tp, width: d, height: d * 0.8, borderRadius: "50%", background: "#8E8A9A", border: `7px solid ${TINTA}` }} />)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 74, color: "#FFFDF6", textShadow: `4px 4px 0 ${TINTA}` }}>{nombre > 0 ? "😨 ???" : "⚠️ ???"}</div>
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 950 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={260} txt="🎪 feria: en 2 semanas" p={rampa(t, M.feria1 - 0.3, 0.35)} tam={54} fondo="#FFF0C8" giro={-2} />
      <Globo x={420} y={470} w={560} txt="«algo puede salir mal»" p={rampa(t, M.algo - 0.3, 0.35)} cx={240} tam={46} />
      <Nube x={600} y={860} t={t} p={rampa(t, M.mal - 0.2, 0.5)} nombre={rampa(t, M.miedo, 0.2)} />
      <Rotulo x={540} y={1130} txt="🤔 ¿qué, exactamente?" p={rampa(t, M.exactamente - 0.5, 0.3) * (1 - rampa(t, M.nombre2 - 0.3, 0.2))} tam={52} fondo="#FFFDF6" giro={2} />
      <Rotulo x={540} y={1130} txt="sin nombre = no se maneja" p={rampa(t, M.nombre2 - 0.2, 0.3)} tam={50} fondo="#FFE1D8" giro={-1} />
      <Actor esp={RAMON.esp} x={200} y={1580} t={t} alto={440} semilla={RAMON.semilla} cara={t > M.mal - 0.2 ? "triste" : "tranquila"} bd={-90 * pulso(t, M.algo - 0.2, 1.2)} ladeo={6 * Math.sin(t * 3) * rampa(t, M.mal, 0.4)} />
      <Actor esp={PIA.esp} x={880} y={1590} t={t} alto={400} semilla={PIA.semilla} cara="tranquila" ladeo={-10 * pulso(t, M.exactamente - 0.6, 1.2)} />
    </EscenaV3>
  );
}

const IDEAS = [
  { ic: "🔥", txt: "el horno", m: () => M.horno3, x: 250, y: 560, g: -5 },
  { ic: "🌧️", txt: "la lluvia", m: () => M.lluvia, x: 540, y: 520, g: 4 },
  { ic: "📄", txt: "los permisos", m: () => M.permisos, x: 830, y: 570, g: -3 },
];
function IdeasPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 880 }, [{ a: S(5) - 0.2, b: S(5) + 0.6, s: 1.05, x: 540, y: 900 }]);
  const op = rampa(t, M.oportunidad5 - 0.3, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={160} w={960} h={1000} txt="" p={rampa(t, S(3) - 0.35, 0.5)} alto={700} color="#F2D9A6" giro={-0.5}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 18, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: TINTA }}>🌩️ tormenta de ideas</div>
      </Tablon>
      {IDEAS.map((d, k) => {
        const e = rampa(t, d.m() - 0.35, 0.45);
        const q = arco(e, 540, 1400, d.x, d.y, 200, 0);
        return e > 0 && <Postit key={k} x={q.x} y={q.y} ic={d.ic} txt={d.txt} p={e} giro={d.g + q.giro * 0.3} w={270} />;
      })}
      <Chip x={300} y={810} ic="📚" txt="listas" p={rampa(t, M.listas - 0.3, 0.35)} tam={44} fondo="#DDE3FF" giro={-2} />
      <Chip x={760} y={810} ic="🎤" txt="entrevistas" p={rampa(t, M.entrevista - 0.3, 0.35)} tam={44} fondo="#DDE3FF" giro={2} />
      <Postit x={540} y={1010} ic="🎉" txt="otra feria nos invita" c="#C9F0D6" p={rampa(t, M.invitar - 0.35, 0.45)} giro={-2} w={360} tam={38} marca={op > 0 ? VERDE3 : null} />
      <Chip x={540} y={1210} ic="✨" txt="oportunidad" p={op} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={370} semilla={RAMON.semilla} cara={t > M.bueno ? "feliz" : "tranquila"} salto={40 * pulso(t, M.invitar, 0.5)} />
      <Actor esp={CARMEN.esp} x={900} y={1600} t={t} alto={380} semilla={CARMEN.semilla} cara="feliz" bd={-90 * pulso(t, M.entrevista - 0.3, 1)} />
    </EscenaV3>
  );
}

/* declaración: causa → riesgo → efecto */
const CAJAS = [
  { tit: "causa", ic: "🔧", txt: "horno viejo", c: "#DDE3FF", m: () => M.causa6, v: () => M.viejo },
  { tit: "riesgo", ic: "⚠️", txt: "puede dañarse", c: "#FFE1D8", m: () => M.riesgo6, v: () => M.danarse },
  { tit: "efecto", ic: "⏳", txt: "pedidos tarde", c: "#FFF0C8", m: () => M.efecto6, v: () => M.retrasarian },
];
function RegistroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 860 }, [{ a: S(7) - 0.2, b: S(7) + 0.6, s: 1.03, x: 540, y: 820 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9) + 0.2;
  const amen = rampa(t, M.amenaza - 0.3, 0.35), opo = rampa(t, M.oportunidad9 - 0.3, 0.35);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {CAJAS.map((c, k) => {
        const e = rampa(t, c.m() - 0.3, 0.4);
        if (e <= 0) return null;
        const x = 200 + k * 340;
        return <span key={k}>
          <div style={{ position: "absolute", left: x - 150, top: 330, width: 300, height: 330, background: "#FFFDF6", border: `7px solid ${TINTA}`, borderRadius: 18, transform: `scale(${rebote(e)})`, opacity: enReto ? 0.4 : 1, boxShadow: "12px 16px 0 rgba(60,35,15,.2)" }}>
            <div style={{ height: 70, background: c.c, borderBottom: `5px solid ${TINTA}`, borderRadius: "11px 11px 0 0", textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, lineHeight: "64px", color: TINTA }}>{c.tit}</div>
            <div style={{ textAlign: "center", fontSize: 80, marginTop: 14, opacity: rampa(t, c.v() - 0.3, 0.3) }}>{c.ic}</div>
            <div style={{ position: "absolute", left: 10, right: 10, top: 200, textAlign: "center", fontFamily: "Caveat", fontWeight: 700, fontSize: 52, color: "#2B3A8C", lineHeight: 1, clipPath: `inset(-10px ${100 - 100 * rampa(t, c.v() - 0.3, 0.6)}% -10px -10px)` }}>{c.txt}</div>
          </div>
          {k < 2 && <div style={{ position: "absolute", left: x + 148, top: 470, fontFamily: "Sora", fontWeight: 800, fontSize: 60, color: TINTA, opacity: rampa(t, CAJAS[k + 1].m() - 0.3, 0.3) * (enReto ? 0.4 : 1) }}>→</div>}
        </span>;
      })}
      <Rotulo x={540} y={230} txt="✍️ cada riesgo, en 3 partes" p={rampa(t, M.partes - 0.4, 0.35)} tam={50} fondo="#FFF0C8" giro={-1} />
      <Postit x={300} y={1060} ic="🔥" txt="horno" p={amen} giro={-3} w={260} tam={38} marca={ROJO3} />
      <Chip x={300} y={1240} ic="🔻" txt="amenaza" p={amen} tam={46} fondo="#FFE1D8" marca={ROJO3} giro={-2} />
      <Postit x={780} y={1060} ic="🎉" txt="otra feria" c="#C9F0D6" p={opo} giro={3} w={260} tam={38} marca={VERDE3} />
      <Chip x={780} y={1240} ic="🔺" txt="oportunidad" p={opo} tam={46} fondo="#DDF5E6" marca={VERDE3} giro={2} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 150} y={1640} t={t} alto={330} semilla={RAMON.semilla} cara="feliz" op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 940} y={1640} t={t} alto={350} semilla={PIA.semilla} cara={t > M.no && t < E(9) ? "guino" : "feliz"} bd={-80 * pulso(t, M.causa6 - 0.2, 1)} />
    </EscenaV3>
  );
}

const FILAS = [
  { ic: "🔥", txt: "horno viejo → falla → pedidos tarde", tipo: "🔻" },
  { ic: "🌧️", txt: "lluvia → stand mojado → menos ventas", tipo: "🔻" },
  { ic: "🎉", txt: "nos ven → invitación → más ventas", tipo: "🔺" },
];
function Registro({ t, p = 1, brillo = 0, d = 0 }) {
  if (p <= 0) return null;
  return (
    <Tablon x={540} y={200} w={960} h={600} txt="" p={p} alto={700} color="#FFFDF6" giro={-0.5} brillo={brillo}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 16, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: TINTA }}>📒 registro de riesgos</div>
      {FILAS.map((f, k) => {
        const e = rampa(d, k * 0.3, 0.4);
        return e > 0 && <div key={k} style={{ position: "absolute", left: 24, right: 24, top: 110 + k * 150, height: 130, borderTop: `5px solid ${TINTA}`, display: "flex", alignItems: "center", gap: 14, fontFamily: "Caveat", fontWeight: 700, fontSize: 52, color: "#2B3A8C", opacity: Math.min(1, e * 2), whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 52 }}>{f.tipo}</span><span style={{ fontSize: 50 }}>{f.ic}</span>{f.txt}
        </div>;
      })}
    </Tablon>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = E(10) + 0.4;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Registro t={t} p={rampa(t, S(10) - 0.25, 0.4)} brillo={luz} d={(t - (S(10) - 0.1)) / 0.9} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="REGISTRO" nombre="de riesgos" x={540} y={1010} tam={150} ancho={50} />
      <Chispas x={540} y={600} t={t} t0={M.feli} color={MANGO} r={380} />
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
  const gira = rampa(t, M.revisa - 0.3, 1.2);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Registro t={t} p={1} d={9} />
      <Chip x={540} y={920} ic="🗓️" txt="con nombre → se planea" p={rampa(t, M.planear - 0.4, 0.35)} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      {gira > 0 && <div style={{ position: "absolute", left: 440, top: 1010, width: 200, height: 200, fontSize: 160, textAlign: "center", lineHeight: "200px", transform: `rotate(${360 * sale(gira)}deg) scale(${rebote(Math.min(1, gira * 2))})` }}>🔁</div>}
      <Rotulo x={520} y={1250} txt="se revisa todo el proyecto" p={rampa(t, M.revisa - 0.1, 0.35)} tam={42} fondo="#FFF0C8" giro={1} />
      <Actor esp={RAMON.esp} x={150} y={1610} t={t} alto={360} semilla={RAMON.semilla} cara="feliz" bd={-80 * pulso(t, M.nombre11 - 0.2, 1)} />
      <Actor esp={PIA.esp} x={960} y={1620} t={t} alto={360} semilla={PIA.semilla} cara="feliz" salto={40 * pulso(t, M.planear - 0.1, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="📒 tus 3 riesgos" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      {[0, 1, 2].map((k) =>
        <Chip key={k} x={540} y={620 + k * 150} ic="" txt={`${k + 1}. causa ___ → riesgo ___ → efecto ___`} p={rampa(t, M.tres - 0.3 + k * 0.2, 0.3)} tam={36} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "ideas") return <IdeasPlano t={t} />;
  if (p.tipo === "registro") return <RegistroPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.feria1 - 0.3, "pop-suave", 0.25); fx(M.algo - 0.3, "pop-suave", 0.25); fx(M.mal - 0.2, "trueno", 0.22); fx(M.exactamente - 0.5, "el-hueco", 0.25);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-caja-pesada", 0.3);
IDEAS.forEach((d) => fx(d.m() - 0.35, "el-papel", 0.28));
fx(M.listas - 0.3, "pop-suave", 0.25); fx(M.entrevista - 0.3, "pop-suave", 0.25);
fx(M.invitar - 0.35, "el-papel", 0.28); fx(M.oportunidad5 - 0.3, "el-correcto", 0.28);
fx(S(6) - 0.3, "el-whoosh", 0.28); CAJAS.forEach((c) => { fx(c.m() - 0.3, "el-bloque-cae", 0.22); fx(c.v() - 0.3, "el-marcador", 0.24); });
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.amenaza - 0.3, "sello", 0.28); fx(M.oportunidad9 - 0.3, "el-correcto", 0.28);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); [0, 1, 2].forEach((k) => fx(S(10) - 0.1 + k * 0.27, "el-marcador", 0.2));
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.planear - 0.4, "pop-suave", 0.28); fx(M.revisa - 0.3, "el-whoosh", 0.22);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.tres - 0.3 + k * 0.2, "pop-suave", 0.22));

const CLAVE = /^(nombre|tormenta|oportunidad\.?|causa,?|riesgo|efecto\.?|amenaza|No\.?|Felicidades:?|registro|riesgos\.?|planear\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP40F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp40f-riesgos.mp3", golpes: GOLPES, reto: RETO });
