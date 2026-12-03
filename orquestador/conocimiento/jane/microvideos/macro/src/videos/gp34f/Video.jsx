/*
 * Gestión de Proyectos · GP-34 «Determinar el presupuesto», formato «Felicidades» (gp34f).
 * Una idea: se suman costos de abajo hacia arriba con sus reservas para contingencias (línea base de costos);
 *   el presupuesto es esa línea base más la reserva de gestión, que queda fuera de la línea base.
 * Fuente: PMBOK 6.ª ed., Parte 1, 7.3 Determinar el Presupuesto (pp. 248-256): sumar los costos estimados de actividades
 *   o paquetes para establecer una línea base de costos autorizada (p. 248); agregación actividades → paquetes →
 *   cuentas de control, con reservas para contingencias (Gráfico 7-8, p. 255); la línea base es la versión aprobada del
 *   presupuesto distribuida en el tiempo, curva en S (p. 254); reserva de gestión para trabajo no previsto dentro del
 *   alcance, no incluida en la línea base pero sí en el presupuesto (pp. 254-255); requisitos de financiamiento (p. 256).
 */
import { TINTA, CREMA, MANGO } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Tablon, Chip, Chispas, Logro, Globo, arco, rampa, sale, pulso, lerp, clamp01, VERDE3, ROJO3, AZUL3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.15, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.25, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  cuanta: W(1, "«¿Cuánta", 0.1), cuando: W(1, "cuándo?»", 0.5), numero: W(1, "número.", 0.95),
  pequeno: W(2, "pequeño:", 0.3), actividad: W(2, "actividad.", 0.9),
  paquetes: W(3, "paquetes", 0.3), toldo: W(3, "toldo,", 0.7), vitrina: W(3, "vitrina.", 0.95),
  cuentas: W(4, "cuentas", 0.6),
  nivel: W(5, "nivel", 0.15), reserva: W(5, "reserva", 0.35), riesgos: W(5, "riesgos", 0.8),
  aprobado: W(6, "Aprobado", 0.05), linea: W(6, "línea", 0.45), curva: W(6, "curva", 0.85),
  todavia: W(8, "Todavía", 0.05), gestion: W(8, "gestión:", 0.3), nadie: W(8, "nadie", 0.85),
  mas: W(9, "más", 0.5), gestion9: W(9, "gestión.", 0.95),
  feli: W(10, "Felicidades:", 0.05),
  sirve: W(11, "sirve?", 0.1), cuanto11: W(11, "cuánto", 0.45), cuando11: W(11, "cuándo:", 0.6), financiamiento: W(11, "financiamiento.", 0.95),
  ahora: W(12, "Ahora", 0.05),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, ya está", b: "Todavía no", gana: "b", y: 1000, pregunta: "¿Ya es todo el presupuesto?" };
const GOLPES = [{ t: M.paquetes + 0.3, f: 0.5 }, { t: M.cuentas + 0.3, f: 0.6 }, { t: M.linea, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.gestion + 0.2, f: 0.7 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "suma", desde: 0 },
  { tipo: "linea", desde: S(6) - 0.3, entra: "barrido" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];

const ACT = [{ txt: "cortar lona", x: 190 }, { txt: "coser", x: 430 }, { txt: "vidrio", x: 660 }, { txt: "marco", x: 890 }];
const PAQ = [{ txt: "Toldo", x: 310 }, { txt: "Vitrina", x: 775 }];
const YA = 980, YP = 700, YC = 430;
const MADERA = "#D9A86C", RESERVA = "#F2A65A", GESTION = "#B9A6E8";

/* ladrillo naranja de reserva para contingencias que se pega a un nivel */
const Reserva = ({ x, y, p }) => <Chip x={x} y={y} ic="🛟" txt="+ reserva" p={p} tam={36} fondo={RESERVA} giro={-4} />;

function Suma({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.12, x: 380, y: 1080 }, [
    { a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 960 },
    { a: S(4) - 0.2, b: S(4) + 0.4, s: 1.04, x: 540, y: 860 },
    { a: S(5) - 0.2, b: S(5) + 0.4, s: 1.0, x: 540, y: 900 },
  ]);
  const sube1 = (k) => rampa(t, (k > 1 ? M.vitrina - 0.15 : M.toldo - 0.3) + (k % 2) * 0.12, 0.6);
  const sube2 = (k) => rampa(t, M.cuentas - 0.4 + k * 0.15, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* actividades: lo más pequeño; suben y se funden en su paquete */}
      {ACT.map((a, k) => {
        const p = sube1(k);
        const dest = PAQ[k < 2 ? 0 : 1];
        const b = arco(p, a.x, YA, dest.x, YP + 20, 160, 0);
        return <Tablon key={k} x={b.x} y={b.y + 10 * Math.sin(t * 2.6 + k * 1.4) * (1 - p)} giro={3 * Math.sin(t * 1.9 + k) * (1 - p)} w={210 - 60 * sale(p)} h={120 - 30 * sale(p)} txt={<span>💲 {a.txt}</span>} tam={32} p={rampa(t, M.pequeno + k * 0.2, 0.5)} alto={500} op={1 - clamp01((p - 0.8) * 5)} color="#EFD9A8" />;
      })}
      {PAQ.map((q, k) => {
        const p = sube2(k);
        const b = arco(p, q.x, YP, 540, YC + 20, 140, 0);
        return <Tablon key={q.txt} x={b.x} y={b.y} w={380 - 120 * sale(p)} h={140} txt={<span>📦 {q.txt}</span>} sub="paquete" tam={40} p={rampa(t, M.paquetes - 0.45 + k * 0.2, 0.5)} alto={500} op={1 - clamp01((p - 0.8) * 5)} />;
      })}
      <Tablon x={540} y={YC} w={600} h={150} txt="🗂️ Cuenta de control" sub="carrito" tam={44} p={rampa(t, M.cuentas - 0.3, 0.5)} alto={500} color="#C98F55" />
      <Chispas x={540} y={YC + 75} t={t} t0={M.cuentas + 0.3} r={160} />
      {/* reservas en cada nivel */}
      <Reserva x={ACT[3].x} y={YA - 30} p={rampa(t, M.nivel - 0.2, 0.3) * (1 - sube1(3))} />
      <Reserva x={PAQ[1].x + 170} y={YP + 150} p={rampa(t, M.nivel, 0.3) * (1 - sube2(1)) * (t > M.vitrina ? 1 : 0)} />
      <Reserva x={540 + 250} y={YC + 180} p={rampa(t, M.reserva - 0.1, 0.3)} />
      <Rotulo x={540} y={YC + 290} txt="para riesgos ya identificados" p={rampa(t, M.riesgos - 0.4, 0.3)} tam={38} fondo="#FFE9D0" giro={-2} />
      <Actor esp="gato-gafas" x={150} y={1540} t={t} alto={420} semilla={6} cara="tranquila" bd={-80 * pulso(t, M.cuanta - 0.2, 1.5)} op={1 - rampa(t, S(2) + 0.5, 0.4)} />
      <Globo x={390} y={560} w={560} txt="«¿Cuánta plata necesito, y cuándo?»" p={rampa(t, M.cuanta - 0.25, 0.3) * (1 - rampa(t, S(2) + 0.4, 0.3))} cx={210} tam={42} />
      <Actor esp="hamster-gorra" x={920} y={1540} t={t} alto={440} semilla={7} cara={t < S(2) ? "triste" : "feliz"}
        bi={-70 * pulso(t, M.pequeno - 0.2, 1.2)} bd={-70 * pulso(t, M.paquetes - 0.2, 1) - 70 * pulso(t, M.cuentas - 0.3, 1)} salto={30 * pulso(t, M.cuentas + 0.3, 0.45)} aplasta={0.08 * pulso(t, M.cuentas, 0.25)} />
    </EscenaV3>
  );
}

/* curva en S del gasto acumulado, dibujada en la pared */
function CurvaS({ x, y, w, h, p, color = AZUL3 }) {
  if (p <= 0) return null;
  const pts = Array.from({ length: 41 }, (_, i) => { const u = i / 40; const v = 1 / (1 + Math.exp(-10 * (u - 0.5))); return [x + u * w, y + h - v * h]; });
  const n = Math.max(2, Math.round(41 * sale(p)));
  return (
    <svg width="1080" height="1935" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={x - 30} y={y - 40} width={w + 60} height={h + 80} rx={18} fill="#FBFBF7" stroke="#5A6670" strokeWidth={10} />
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={TINTA} strokeWidth={5} /><line x1={x} y1={y} x2={x} y2={y + h} stroke={TINTA} strokeWidth={5} />
      <text x={x + w} y={y + h + 34} textAnchor="end" fontFamily="Sora" fontWeight={800} fontSize={26} fill={TINTA}>tiempo →</text>
      <text x={x + 10} y={y - 8} fontFamily="Sora" fontWeight={800} fontSize={26} fill={TINTA}>$ acumulado</text>
      <polyline points={pts.slice(0, n).map((q) => q.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Linea({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: M.gestion - 0.3, b: M.gestion + 0.4, s: 1.04, x: 570, y: 860 },
    { a: S(9) - 0.2, b: S(9) + 0.4, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 1 && t < S(8) + 0.3;
  const pG = rampa(t, M.gestion - 0.2, 0.55);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <CurvaS x={160} y={170} w={760} h={330} p={rampa(t, M.curva - 0.5, 1.2)} />
      <Tablon x={300} y={720} w={420} h={190} txt="📈 Línea base de costos" tam={40} p={rampa(t, S(6) - 0.2, 0.5)} alto={600} color={MADERA} marca={t > M.aprobado && t < M.linea + 1 ? `rgba(47,163,107,${rampa(t, M.aprobado, 0.3)})` : null}>
        <div style={{ position: "absolute", right: -18, top: -24, padding: "2px 12px 6px", border: `6px solid ${VERDE3}`, borderRadius: 10, background: "#fff", color: VERDE3, fontFamily: "Sora", fontWeight: 800, fontSize: 28, transform: `rotate(10deg) scale(${lerp(2, 1, sale(rampa(t, M.aprobado, 0.3)))})`, opacity: rampa(t, M.aprobado, 0.2) }}>APROBADA</div>
      </Tablon>
      {/* la reserva de gestión: fuera de la línea base, al lado */}
      <div style={{ position: "absolute", left: 535, top: 700, width: 8, height: 240, background: `repeating-linear-gradient(${TINTA} 0 18px, transparent 18px 32px)`, opacity: pG }} />
      <Tablon x={790} y={720} w={380} h={190} txt="👻 Reserva de gestión" sub="lo que nadie vio venir" tam={38} p={pG} alto={900} color={GESTION} />
      <Cifra x={540} y={815} txt="+" p={rampa(t, M.mas - 0.3, 0.3)} tam={120} color={MANGO} />
            <Rotulo x={790} y={990} txt="fuera de la línea base" p={rampa(t, M.nadie - 0.2, 0.3) * (1 - rampa(t, S(9), 0.3))} tam={36} fondo="#EEE6FF" giro={2} />
      <Actor esp="hamster-gorra" x={enReto ? 950 : 920} y={1540} t={t} alto={430} semilla={7} cara={t > M.todavia && t < M.gestion ? "triste" : "feliz"}
        bi={-70 * pulso(t, M.curva - 0.3, 1.4)} bd={-70 * pulso(t, M.gestion - 0.3, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  const tramos = [M.cuanto11, M.cuando11, M.financiamiento - 0.4];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 70, top: 560, width: 940, height: 330, border: `10px solid rgba(245,184,46,${0.5 + 0.5 * luz})`, borderRadius: 30, boxShadow: `0 0 ${70 * luz}px ${20 * luz}px rgba(255,214,120,.6)` }} />
      <Tablon x={300} y={620} w={420} h={190} txt="📈 Línea base de costos" tam={40} p={1} color={MADERA} brillo={luz} />
      <Cifra x={540} y={715} txt="+" p={1} tam={120} color={MANGO} />
      <Tablon x={790} y={620} w={380} h={190} txt="👻 Reserva de gestión" tam={38} p={1} color={GESTION} brillo={luz} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="PRESUPUESTO" nombre="del proyecto" x={540} y={1020} tam={118} />
      {/* requisitos de financiamiento: la plata llega por tramos */}
      {tramos.map((t0, k) => (
        <Tablon key={k} x={320 + k * 195} y={1170 - k * 80} w={200} h={130 + k * 80} txt={"💰".repeat(k + 1)} sub={`tramo ${k + 1}`} tam={40} p={rampa(t, t0 - 0.3, 0.5)} alto={500} color="#CDE8C9" piso={1300} />
      ))}
      <Actor esp="gato-gafas" x={110} y={1560} t={t} alto={340} semilla={6} cara="feliz" op={rampa(t, fin, 0.4)} />
      <Actor esp="hamster-gorra" x={940} y={1540} t={t} alto={410} semilla={7} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)} bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {ACT.map((a, k) => <Tablon key={k} x={a.x} y={YA} w={200} h={120} txt="💲 ?" tam={40} p={rampa(t, S(12) - 0.3 + k * 0.12, 0.5)} alto={600} color="#EDE3D2" />)}
      <Tablon x={540} y={YC + 120} w={600} h={160} txt="tu línea base de costos" tam={40} p={rampa(t, S(12) + 0.2, 0.5)} alto={600} color="#EDE3D2" />
      <Actor esp="hamster-gorra" x={920} y={1540} t={t} alto={440} semilla={7} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "suma") return <Suma t={t} />;
  if (p.tipo === "linea") return <Linea t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.cuanta - 0.25, "pop-suave", 0.3); fx(M.cuando - 0.2, "el-monedas", 0.3);
ACT.forEach((a, k) => fx(M.pequeno + k * 0.2 + 0.28, "el-bloque-cae", 0.3));
fx(M.paquetes - 0.45 + 0.28, "el-bloque-cae", 0.3); fx(M.toldo - 0.3, "el-sube", 0.28); fx(M.toldo + 0.3, "el-encaje", 0.32); fx(M.vitrina - 0.15, "el-sube", 0.28); fx(M.vitrina + 0.45, "el-encaje", 0.32);
fx(M.cuentas - 0.4, "el-sube", 0.28); fx(M.cuentas + 0.25, "el-caja-pesada", 0.4);
fx(M.nivel - 0.2, "pop-suave", 0.28); fx(M.nivel, "pop-suave", 0.28); fx(M.reserva - 0.1, "pop-suave", 0.3);
fx(S(6) - 0.3, "el-whoosh", 0.3); fx(M.aprobado, "el-sello", 0.45); fx(M.curva - 0.5, "el-marcador", 0.35);
sfxReto(fx, RETO.t0);
fx(M.gestion - 0.2, "el-caja-pesada", 0.4); fx(M.mas - 0.3, "el-correcto", 0.3);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
[M.cuanto11, M.cuando11, M.financiamiento - 0.4].forEach((x) => fx(x - 0.3 + 0.28, "el-monedas", 0.3));
fx(S(12) - 0.3, "el-whoosh", 0.3); [0, 1, 2, 3].forEach((k) => fx(S(12) - 0.3 + k * 0.12 + 0.28, "el-bloque-cae", 0.25));

const CLAVE = /^(presupuesto\.?|línea|reserva|contingencias:?|gestión[.:]?|Felicidades:?|financiamiento\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP34F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp34f-presupuesto.mp3", golpes: GOLPES, reto: RETO });
