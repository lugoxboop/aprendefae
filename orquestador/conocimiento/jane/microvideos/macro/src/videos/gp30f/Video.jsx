/*
 * Gestión de Proyectos · GP-30 «Estimar la duración de las actividades», formato «Felicidades» (gp30f).
 * Una idea: una duración se estima con un método que se puede explicar (análoga, paramétrica, tres valores) y se
 *   anota con su base: cómo se calculó, supuestos y rango.
 * Fuente: PMBOK 6.ª ed., Parte 1, 6.4 Estimar la Duración de las Actividades: estimación análoga (6.4.2.2),
 *   paramétrica (6.4.2.3), basada en tres valores con la distribución triangular tE = (tO + tM + tP) / 3 (6.4.2.4,
 *   p. 201); salidas: estimaciones de la duración, que pueden incluir un rango (p. ej. ±), y base de las
 *   estimaciones (6.4.3.1-6.4.3.2, pp. 203-204).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Hoja, Chip, Tablon, Polvo, Chispas, Logro, Globo, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.25, 0.25, 0.25, 0.25, 0.3, RETO_S + 0.4, 0.25, 0.25, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  toldo1: W(1, "toldo", 0.3), rato: W(1, "rato", 0.55), planear: W(1, "planear", 0.95),
  numero: W(2, "número", 0.6),
  parecido: W(3, "parecido", 0.3), tres3: W(3, "tres", 0.6), analoga: W(3, "análoga", 0.95),
  formula: W(4, "fórmula", 0.15), dos4: W(4, "dos", 0.25), ocho: W(4, "ocho", 0.45), cuatro4: W(4, "cuatro", 0.6), parametrica: W(4, "paramétrica", 0.95),
  valores: W(5, "valores", 0.3), optimista: W(5, "optimista", 0.45), probable: W(5, "probable", 0.7), pesimista: W(5, "pesimista", 0.85), siete: W(5, "siete", 0.95),
  suma: W(6, "suma", 0.1), doce: W(6, "doce", 0.55), cuatro6: W(6, "cuatro", 0.9),
  trampa: W(7, "trampa", 0.2),
  cuatro8: W(8, "Cuatro", 0.05), mira: W(8, "mira", 0.25), promedio: W(8, "promedio", 0.55), mal: W(8, "mal", 0.95),
  base: W(9, "base", 0.15), calculo: W(9, "calculó", 0.35), supuestos: W(9, "supuestos", 0.5), rango: W(9, "rango", 0.65), uno: W(9, "uno", 0.95),
  feli: W(10, "Felicidades", 0.05),
  sirve: W(11, "sirve", 0.1), cronograma: W(11, "cronograma", 0.4), explicar: W(11, "explicar", 0.9),
  ahora: W(12, "Ahora", 0.05), estima: W(12, "estima", 0.25), valores12: W(12, "valores", 0.9),
};
const RETO = { t0: E(7) + 0.2, a: "3 días", b: "4 días", gana: "b", y: 1150, pregunta: "¿Cuántos días promete Pía?" };
const GOLPES = [{ t: M.planear, f: 0.5 }, { t: M.analoga, f: 0.4 }, { t: M.cuatro4, f: 0.5 }, { t: M.siete, f: 0.4 }, { t: M.cuatro6, f: 0.7 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.mal, f: 0.45 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "metodos", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "tres", desde: S(5) - 0.3, entra: "barrido-izq" },
  { tipo: "base", desde: S(9) - 0.3, entra: "barrido" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

/* regla de días 0..8 en la pared; x(d) da la posición de un día */
const RX = 110, RW = 860, RMAX = 8;
const xd = (d) => RX + (RW * d) / RMAX;
function Regla({ y, p, t }) {
  if (p <= 0) return null;
  const e = sale(p);
  return (
    <div style={{ position: "absolute", left: RX - 30, top: y, width: (RW + 60) * e, height: 120, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: RW + 60, height: 90, background: "#F2D16B", border: `7px solid ${TINTA}`, borderRadius: 14, boxShadow: "12px 16px 0 rgba(60,35,15,.2)" }} />
      {Array.from({ length: RMAX + 1 }, (_, d) => (
        <div key={d} style={{ position: "absolute", left: 30 + (RW * d) / RMAX - 30, top: 6, width: 60, textAlign: "center" }}>
          <div style={{ margin: "0 auto", width: 6, height: 26, background: TINTA }} />
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: TINTA }}>{d}</div>
        </div>
      ))}
    </div>
  );
}
/* marcador sobre la regla: una gota con la letra y el número */
function Marca({ d, y, txt, color, p, sub, alto = 0 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: xd(d) - 90, top: y - 170 - alto, width: 180, textAlign: "center", transform: `scale(${rebote(Math.min(1, p))})`, transformOrigin: "50% 100%" }}>
      <div style={{ display: "inline-block", background: color, color: "#fff", border: `6px solid ${TINTA}`, borderRadius: 20, padding: "6px 16px 10px", fontFamily: "Sora", fontWeight: 800, fontSize: 40, lineHeight: 1.05, boxShadow: "0 8px 0 rgba(30,18,10,.25)" }}>
        {txt}{sub && <div style={{ fontFamily: "Inter", fontSize: 24, fontWeight: 700 }}>{sub}</div>}
      </div>
      <div style={{ margin: "0 auto", width: 0, height: 0, borderLeft: "16px solid transparent", borderRight: "16px solid transparent", borderTop: `${26 + alto}px solid ${TINTA}` }} />
    </div>
  );
}

function Toldo({ x, y, w, p = 1, cosido = 1, t }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: w * 0.35, transform: `scale(${rebote(Math.min(1, p))})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(255,253,246,.7)", border: `7px dashed ${TINTA}`, borderRadius: "24px 24px 8px 8px" }} />
      <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${100 - 100 * cosido}% 0 0)`, background: `repeating-linear-gradient(90deg, ${ROJO3} 0 ${w / 10}px, #fff ${w / 10}px ${w / 5}px)`, border: `7px solid ${TINTA}`, borderRadius: "24px 24px 8px 8px", boxShadow: "12px 16px 0 rgba(60,35,15,.2)" }} />
      {cosido < 1 && <div style={{ position: "absolute", left: `${100 * cosido}%`, top: "30%", fontSize: w * 0.18, transform: `translateX(-50%) rotate(${20 * Math.sin(t * 14)}deg)` }}>🪡</div>}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 1000 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Toldo x={540} y={560} w={820} p={1} cosido={0.35 + 0.08 * Math.sin(t * 2)} t={t} />
      <Globo x={720} y={300} w={460} txt="«⏱️ ¿Cuánto tarda?»" p={rampa(t, -0.3, 0.3) * (1 - rampa(t, M.rato - 0.4, 0.3))} cx={860} tam={48} />
      <Globo x={330} y={300} w={420} txt="«Un rato 🤷»" p={rampa(t, M.rato - 0.3, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} cx={220} tam={58} />
      <Rotulo x={540} y={1000} txt="❌ con eso no se planea" p={rampa(t, M.planear - 0.4, 0.3) * (1 - rampa(t, S(2) - 0.3, 0.3))} tam={50} fondo="#FFE1D8" giro={-2} />
      <Cifra x={540} y={360} txt="¿? días" p={rampa(t, M.numero - 0.4, 0.4)} tam={170} color={MANGO} />
      <Actor esp={RAMON.esp} x={200} y={1560} t={t} alto={430} semilla={RAMON.semilla} cara={t < M.planear ? "tranquila" : "triste"} ladeo={10 * pulso(t, M.rato - 0.2, 0.9)} bi={-60 * pulso(t, M.rato - 0.2, 0.9)} />
      <Actor esp={PIA.esp} x={880} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t > M.planear - 0.2 && t < S(2) ? "triste" : "tranquila"} salto={30 * pulso(t, M.numero - 0.2, 0.4)} />
    </EscenaV3>
  );
}

/* análoga y paramétrica: dos tablones que se llenan */
function Metodos({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(4) - 0.2, b: S(4) + 0.5, s: 1.03, x: 540, y: 880 }]);
  const metros = sale(rampa(t, M.ocho - 0.3, 1.2));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={230} w={900} h={370} txt="" p={rampa(t, S(3) - 0.35, 0.5)} alto={700} color="#FFFDF6" giro={-1} marca={t < S(4) - 0.3 ? "rgba(245,184,46,.9)" : null}>
        <div style={{ position: "absolute", left: 30, top: 24, fontFamily: "Sora", fontWeight: 800, fontSize: 46 }}>🔁 estimación análoga</div>
        <div style={{ position: "absolute", left: 30, top: 110, fontFamily: "Inter", fontWeight: 700, fontSize: 38, color: "#5A4636" }}>un proyecto parecido</div>
        <div style={{ position: "absolute", left: 700, top: 40, fontSize: 130, opacity: rampa(t, M.parecido - 0.3, 0.3) }}>🏪</div>
        <div style={{ position: "absolute", left: 30, top: 200, fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: AZUL3, opacity: rampa(t, M.tres3 - 0.3, 0.3) }}>otra sede: 3 días</div>
      </Tablon>
      <Tablon x={540} y={660} w={900} h={430} txt="" p={rampa(t, S(4) - 0.35, 0.5)} alto={700} color="#FFFDF6" giro={1} marca={t > S(4) - 0.3 ? "rgba(245,184,46,.9)" : null}>
        <div style={{ position: "absolute", left: 30, top: 24, fontFamily: "Sora", fontWeight: 800, fontSize: 46 }}>🧮 estimación paramétrica</div>
        <div style={{ position: "absolute", left: 30, top: 110, fontFamily: "Inter", fontWeight: 700, fontSize: 38, color: "#5A4636", opacity: rampa(t, M.dos4 - 0.3, 0.3) }}>📏 2 metros por día</div>
        {Array.from({ length: 8 }, (_, k) => <div key={k} style={{ position: "absolute", left: 30 + k * 104, top: 180, width: 94, height: 70, borderRadius: 10, border: `5px solid ${TINTA}`,
          background: metros * 8 > k ? (Math.floor(k / 2) % 2 ? "#FFF0C8" : "#FFD9C2") : "#F4EEE2", transform: `scale(${metros * 8 > k ? rebote(Math.min(1, metros * 8 - k)) : 1})`, fontFamily: "Sora", fontWeight: 800, fontSize: 30, textAlign: "center", lineHeight: "60px" }}>{k + 1} m</div>)}
        <div style={{ position: "absolute", left: 30, top: 280, fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: VERDE3, opacity: rampa(t, M.cuatro4 - 0.3, 0.3) }}>8 ÷ 2 = 4 días</div>
      </Tablon>
      <Polvo x={540} y={1090} w={900} t={t} t0={S(4) - 0.05} />
      <Actor esp={RAMON.esp} x={180} y={1580} t={t} alto={400} semilla={RAMON.semilla} cara="feliz" />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-80 * pulso(t, M.parecido - 0.3, 1) - 80 * pulso(t, M.formula - 0.3, 1)} />
    </EscenaV3>
  );
}

/* tres valores sobre la regla, el promedio y la trampa */
function Tres({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(6) - 0.2, b: S(6) + 0.5, s: 1.04, x: 540, y: 860 }, { a: S(8) - 0.2, b: S(8) + 0.5, s: 1.05, x: 600, y: 880 }]);
  const RY = 640;
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.3;
  const media = rampa(t, M.cuatro6 - 0.4, 0.5);
  const malo = pulso(t, M.mal - 0.6, 1.4);
  const ocho = t > M.promedio - 0.4 && t < E(8) + 0.4 ? 0 : 1;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={230} txt="🎯 tres valores" p={rampa(t, M.valores - 0.3, 0.3)} tam={60} fondo="#FFF0C8" giro={-2} />
      <Regla y={RY} p={rampa(t, S(5) - 0.2, 0.6)} t={t} />
      <Marca d={2} y={RY} txt="O · 2" sub="optimista" color={VERDE3} p={rampa(t, M.optimista - 0.3, 0.35)} />
      <Marca d={3} y={RY} txt="M · 3" sub="más probable" color={AZUL3} p={rampa(t, M.probable - 0.3, 0.35)} alto={120} />
      <Marca d={7} y={RY} txt="P · 7" sub="pesimista" color={ROJO3} p={rampa(t, M.pesimista - 0.3, 0.35)} />
      {malo > 0 && <div style={{ position: "absolute", left: xd(7) - 110, top: RY - 220, width: 220, height: 220, borderRadius: "50%", border: `10px solid ${ROJO3}`, opacity: malo, transform: `scale(${1 + 0.1 * malo})` }} />}
      <Cifra x={540} y={940} txt="(2 + 3 + 7) ÷ 3" p={rampa(t, M.suma - 0.3, 0.4) * (enReto ? 0.3 : ocho)} tam={86} color="#FFFDF6" />
      <Cifra x={540} y={1080} txt="= 4 días" p={media * (enReto ? 0.3 : ocho)} tam={130} color={MANGO} />
      {media > 0 && <div style={{ position: "absolute", left: xd(4) - 8, top: RY + 90, width: 16, height: 120 * sale(media), background: MANGO, border: `4px solid ${TINTA}`, borderRadius: 8 }} />}
      <Rotulo x={540} y={1000} txt="⛈️ cuenta lo que puede salir mal" p={rampa(t, M.promedio - 0.3, 0.3) * (1 - rampa(t, E(8) + 0.4, 0.3))} tam={50} fondo="#FFE1D8" giro={-1} />
      <Actor esp={RAMON.esp} x={170} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="tranquila" op={enReto ? 0.6 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 910} y={1600} t={t} alto={400} semilla={PIA.semilla} cara={t > M.cuatro8 && t < E(8) ? "guino" : "feliz"}
        bi={-80 * pulso(t, M.suma - 0.2, 1)} bd={-90 * pulso(t, M.cuatro6 - 0.3, 0.9)} salto={40 * pulso(t, M.cuatro6, 0.4)} />
    </EscenaV3>
  );
}

function BasePlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.rango - 0.4, b: M.rango + 0.4, s: 1.04, x: 540, y: 860 }]);
  const RY = 1060;
  const banda = rampa(t, M.uno - 0.6, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={120} w={900} h={520} titulo="📒 Base de la estimación" t={t} p={rampa(t, M.base - 0.5, 0.5)}
        filas={[{ ic: "🧮", txt: "cómo: tres valores", t0: M.calculo - 0.2, y: 150, tam: 56 }, { ic: "📌", txt: "supuesto: una costurera", t0: M.supuestos - 0.2, y: 260, tam: 56 }, { ic: "↔️", txt: "rango: 4 días ± 1", t0: M.rango - 0.1, y: 370, tam: 56, color: "#8A2B2B" }]} giro={-1} />
      <Polvo x={540} y={640} w={900} t={t} t0={M.base - 0.2} />
      <Regla y={RY} p={rampa(t, M.rango - 0.5, 0.5)} t={t} />
      {banda > 0 && <div style={{ position: "absolute", left: xd(3), top: RY - 30, width: (xd(5) - xd(3)) * sale(banda), height: 150, background: "rgba(245,184,46,.35)", border: `6px dashed ${TINTA}`, borderRadius: 18 }} />}
      <Marca d={4} y={RY} txt="4 ± 1" color={MANGO} p={rampa(t, M.uno - 0.3, 0.35)} />
      <Actor esp={PIA.esp} x={900} y={1600} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bd={-80 * pulso(t, M.base - 0.2, 1.2)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  const crono = rampa(t, M.cronograma - 0.4, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Toldo x={540} y={260} w={560} p={1 - crono} cosido={1} t={t} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="4 DÍAS ± 1" nombre="la duración de la actividad, estimada" x={540} y={820} tam={150} ancho={38} />
      {/* el cronograma recibe la barra */}
      <Tablon x={540} y={220} w={940} h={520} txt="" p={crono} alto={700} color="#FFFDF6" giro={-1}>
        <div style={{ position: "absolute", left: 30, top: 22, fontFamily: "Sora", fontWeight: 800, fontSize: 46 }}>🗓️ cronograma</div>
        {["🪵 carrito", "🧵 toldo", "🎨 pintura"].map((n, k) => {
          const w = [3, 4, 2][k], x0 = [0, 3, 7][k];
          const e = k === 1 ? sale(rampa(t, M.cronograma, 0.6)) : 1;
          return <div key={n}>
            <div style={{ position: "absolute", left: 30, top: 120 + k * 120, fontFamily: "Inter", fontWeight: 700, fontSize: 36 }}>{n}</div>
            <div style={{ position: "absolute", left: 250 + x0 * 62, top: 112 + k * 120, width: w * 62 * e, height: 70, background: k === 1 ? MANGO : "#C9D7F2", border: `5px solid ${TINTA}`, borderRadius: 12, fontFamily: "Sora", fontWeight: 800, fontSize: 30, lineHeight: "60px", textAlign: "center", overflow: "hidden" }}>{k === 1 ? "4 d" : ""}</div>
          </div>;
        })}
      </Tablon>
      <Chip x={540} y={830} ic="💬" txt="números que puedes explicar" p={rampa(t, M.explicar - 0.4, 0.3)} tam={44} fondo="#DDF5E6" giro={-2} />
      <Actor esp={RAMON.esp} x={170} y={1580} t={t} alto={380} semilla={RAMON.semilla} cara="feliz" op={rampa(t, fin, 0.4)} />
      <Actor esp={PIA.esp} x={910} y={1560} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={240} w={760} h={200} txt="⏱️ tu actividad" tam={58} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#FFF0C8" giro={-1} />
      {[["O", "optimista", VERDE3], ["M", "más probable", AZUL3], ["P", "pesimista", ROJO3]].map(([l, n, c], k) =>
        <Chip key={l} x={540} y={600 + k * 150} ic={l} txt={`${n}: ___`} p={rampa(t, M.estima - 0.2 + k * 0.2, 0.3)} tam={48} fondo="#FFFDF6" giro={[-2, 2, -1][k] + 2 * Math.sin(t * 4 + k)} marca={c} />)}
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "metodos") return <Metodos t={t} />;
  if (p.tipo === "tres") return <Tres t={t} />;
  if (p.tipo === "base") return <BasePlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-maquina-coser", 0.22); fx(M.rato - 0.3, "pop-suave", 0.3); fx(M.planear - 0.4, "el-hueco", 0.3); fx(M.numero - 0.4, "el-tictac", 0.25);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-bloque-cae", 0.28); fx(M.tres3 - 0.3, "el-marcador", 0.28);
fx(S(4) - 0.05, "el-bloque-cae", 0.28); fx(M.ocho - 0.3, "el-tela", 0.25); fx(M.cuatro4 - 0.3, "el-correcto", 0.28);
fx(S(5) - 0.3, "el-whoosh", 0.3); fx(S(5) - 0.2, "el-madera-cae", 0.25);
[M.optimista, M.probable, M.pesimista].forEach((m) => fx(m - 0.3, "pop-suave", 0.3));
fx(M.suma - 0.3, "el-marcador", 0.28); fx(M.cuatro6 - 0.4, "el-logro", 0.3);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.mal - 0.6, "el-reloj-alarma", 0.2);
fx(S(9) - 0.3, "el-whoosh", 0.3); fx(M.base - 0.2, "el-papel", 0.35); [M.calculo, M.supuestos, M.rango].forEach((m) => fx(m - 0.15, "el-marcador", 0.26)); fx(M.uno - 0.3, "pop-suave", 0.3);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.cronograma - 0.4, "el-bloque-cae", 0.3); fx(M.cronograma, "el-encaje", 0.28); fx(M.explicar - 0.4, "pop-suave", 0.28);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.estima - 0.2 + k * 0.2, "pop-suave", 0.22));

const CLAVE = /^(análoga\.?|paramétrica\.?|optimista,?|probable,?|pesimista,?|valores:?|Cuatro\.?|promedio|base:?|rango,?|duración|Felicidades:?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP30F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp30f-duracion.mp3", golpes: GOLPES, reto: RETO });
