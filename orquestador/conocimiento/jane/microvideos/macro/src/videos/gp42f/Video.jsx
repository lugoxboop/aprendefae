/*
 * Gestión de Proyectos · GP-42 «Realizar el análisis cuantitativo de riesgos», formato «Felicidades» (gp42f).
 * Una idea: para tener un número (probabilidad de llegar a tiempo) se da un rango a cada duración, se simula el
 *   proyecto miles de veces con valores al azar (Monte Carlo) y se acumulan los resultados en una curva S. El
 *   resultado actualiza el informe de riesgos; el diagrama de tornado muestra qué riesgo pesa más.
 * Fuente: PMBOK 6.ª ed., Parte 1, 11.4 Realizar el Análisis Cuantitativo de los Riesgos: 11.4.2.5 simulaciones
 *   (Monte Carlo, «distribución de probabilidad acumulada (curva S)», Gráfico 11-13); 11.4.2.5 análisis de
 *   sensibilidad (diagrama de tornado, Gráfico 11-14); 11.4.3.1 actualizaciones al informe de riesgos.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Globo, Cuadricula, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  probable: W(1, "probable", 0.2), tiempo1: W(1, "tiempo", 0.4), matriz: W(1, "matriz", 0.6), numero: W(1, "número", 0.95),
  numeros2: W(2, "números", 0.8),
  rango: W(3, "rango", 0.35), toldo: W(3, "toldo", 0.55), cinco3: W(3, "cinco", 0.9),
  azar: W(4, "azar", 0.4), rango4: W(4, "rango", 0.6), fecha4: W(4, "fecha", 0.9),
  repite: W(5, "repite", 0.15), veces: W(5, "veces", 0.35), punto: W(5, "punto", 0.95),
  acumularlos: W(6, "acumularlos", 0.1), curva: W(6, "curva", 0.3), probabilidad6: W(6, "probabilidad", 0.65),
  trampa: W(7, "trampa", 0.12), veinte: W(7, "veinte", 0.4), treinta: W(7, "treinta", 0.75), bien: W(7, "bien", 0.95),
  no: W(8, "No", 0.03), tres8: W(8, "tres", 0.2), tiempo8: W(8, "tiempo", 0.5), reserva: W(8, "reserva", 0.8), cambio: W(8, "cambio", 0.97),
  feli: W(9, "Felicidades", 0.05), corazon: W(9, "corazón", 0.6),
  informe: W(10, "informe", 0.25), tornado: W(10, "tornado", 0.6), mueve: W(10, "mueve", 0.8),
  sirve: W(11, "sirve", 0.1), creo: W(11, "creo", 0.4), treinta11: W(11, "treinta", 0.85),
  ahora: W(12, "Ahora", 0.05), riesgo12: W(12, "riesgo", 0.35), fecha12: W(12, "fecha", 0.75),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, vamos bien", b: "No, es poco", gana: "b", y: 1000, pregunta: "Meta: día 20 → 30 %. ¿Vamos bien?" };
const GOLPES = [{ t: M.numero, f: 0.45 }, { t: M.cinco3, f: 0.35 }, { t: M.veces, f: 0.5 }, { t: M.curva, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.tornado, f: 0.45 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "rangos", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "curva", desde: S(5) - 0.3, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "tornado", desde: S(10) - 0.3, entra: "barrido" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

/* azar fijo (mismo video en cada render) */
const azar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const colPI = (f, c) => { const v = (2 - f) + c; return v >= 3 ? "#F7B3A6" : v >= 2 ? "#FFE08A" : "#BFE8C9"; };
  const pm = rampa(t, M.matriz - 0.4, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={420} y={280} w={560} txt="«¿llegamos a tiempo?»" p={rampa(t, 0.05, 0.3)} cx={260} tam={46} />
      <Cuadricula x={320} y={520} w={440} h={330} filas={3} cols={3} p={pm} t={t} color={colPI} ejeX="impacto" ejeY="probabilidad" />
      <Chip x={540} y={690} ic="❔" txt="¿qué %?" p={rampa(t, M.numero - 0.4, 0.3)} tam={58} fondo="#FFFDF6" giro={-3} />
      <Rotulo x={540} y={1040} txt="🔢 hay que medirlo con números" p={rampa(t, M.numeros2 - 0.6, 0.35)} tam={50} fondo="#FFF0C8" giro={-1} />
      <Actor esp={RAMON.esp} x={220} y={1640} t={t} alto={420} semilla={RAMON.semilla} cara={t > M.numero - 0.4 ? "triste" : "tranquila"} bd={-90 * pulso(t, M.probable - 0.8, 1)} />
      <Actor esp={PIA.esp} x={850} y={1660} t={t} alto={380} semilla={PIA.semilla} cara={t > M.numeros2 - 0.4 ? "feliz" : "tranquila"} />
    </EscenaV3>
  );
}

const TAREAS = [
  { ic: "⛺", txt: "toldo", a: 2, b: 5 },
  { ic: "🍞", txt: "hornear", a: 1, b: 3 },
  { ic: "🪧", txt: "letrero", a: 1, b: 2 },
];
const X0 = 330, PX = 100; /* día 0 en x = X0, 100 px por día */
function Rangos({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(4), b: E(4), s: 1.05, x: 560, y: 880 }]);
  const tirada = t > M.azar - 0.3 ? Math.floor((t - M.azar + 0.3) * 6) : -1;
  const dado = rampa(t, M.azar - 0.4, 0.35);
  let suma = 0;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={200} txt="📏 cada tarea, un rango" p={rampa(t, M.rango - 0.4, 0.35)} tam={52} fondo="#FFF0C8" giro={-1} />
      {TAREAS.map((ta, k) => {
        const p = rampa(t, (k === 0 ? M.toldo : M.cinco3 + 0.1 * k) - 0.4, 0.4);
        if (p <= 0) return null;
        const y = 420 + k * 230;
        const v = tirada >= 0 ? ta.a + (ta.b - ta.a) * azar(tirada * 3 + k) : null;
        if (v) suma += v;
        return (
          <div key={k} style={{ position: "absolute", left: 0, top: y, width: 1080, height: 200, transform: `scale(${rebote(p)})`, transformOrigin: "540px 100px" }}>
            <div style={{ position: "absolute", left: 60, top: 40, fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: TINTA }}>{ta.ic} {ta.txt}</div>
            <div style={{ position: "absolute", left: X0, top: 50, width: 6 * PX, height: 60, border: `6px solid ${TINTA}`, borderRadius: 30, background: "#FFFDF6" }} />
            <div style={{ position: "absolute", left: X0 + ta.a * PX, top: 50, width: (ta.b - ta.a) * PX, height: 60, background: "#BFE8C9", border: `6px solid ${VERDE3}`, borderRadius: 30 }} />
            <div style={{ position: "absolute", left: X0 + ta.a * PX - 60, top: 120, width: (ta.b - ta.a) * PX + 120, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: VERDE3 }}>{ta.a} a {ta.b} días</div>
            {v && <div style={{ position: "absolute", left: X0 + v * PX - 30, top: 30, width: 60, height: 100, borderRadius: 30, background: MANGO, border: `7px solid ${TINTA}` }} />}
          </div>
        );
      })}
      {dado > 0 && <div style={{ position: "absolute", left: 120, top: 1080, fontSize: 150, transform: `scale(${rebote(dado)}) rotate(${(tirada * 67) % 360}deg)` }}>🎲</div>}
      <Chip x={640} y={1150} ic="🏁" txt={`fecha final: día ${Math.round(12 + suma * 1.4)}`} p={rampa(t, M.fecha4 - 0.4, 0.35)} tam={50} fondo="#DDE3FF" marca={AZUL3} giro={-1} />
      <Actor esp={PIA.esp} x={940} y={1700} t={t} alto={320} semilla={PIA.semilla} cara="feliz" bd={-90 * pulso(t, M.rango - 0.4, 1) - 80 * pulso(t, M.azar - 0.4, 1)} />
    </EscenaV3>
  );
}

/* resultados simulados: días 14 a 28, forma de campana corrida a la derecha */
const N = 120;
const RESF = Array.from({ length: N }, (_, i) => 14.2 + 14 * (azar(i + 9) + azar(i + 99) + azar(i + 199)) / 3);
const RES = RESF.map((r) => Math.round(r));
const GX = 140, GW = 800, GY = 380, GH = 560; /* marco del gráfico */
const dx = (d) => GX + ((d - 14) / 14) * GW;
const acum = (d) => RESF.filter((r) => r <= d).length / N;
function Curva({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(7), b: E(7), s: 1.05, x: 500, y: 860 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  const cuenta = Math.floor(N * rampa(t, M.repite - 0.2, 2.2));
  const curva = rampa(t, M.acumularlos - 0.1, 1.2);
  const fuera = 1 - curva * 0.85;
  const meta = rampa(t, M.veinte - 0.3, 0.4);
  const pct = acum(20);
  const ruta = Array.from({ length: 57 }, (_, k) => { const d = 14 + k * 0.25; return `${k ? "L" : "M"}${dx(d).toFixed(1)},${(GY + GH - acum(d) * GH).toFixed(1)}`; }).join(" ");
  const pilas = {};
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Cifra x={540} y={230} txt={`× ${Math.round(1000 * cuenta / N)}`} p={rampa(t, M.repite - 0.3, 0.3) * (1 - rampa(t, M.trampa - 0.4, 0.3))} tam={110} color={MANGO} />
      <div style={{ position: "absolute", left: GX - 20, top: GY - 20, width: GW + 40, height: GH + 40, background: "#FFFDF6", border: `9px solid ${TINTA}`, borderRadius: 18, boxShadow: "14px 18px 0 rgba(60,35,15,.2)", opacity: rampa(t, S(5) - 0.3, 0.4) }} />
      {RES.slice(0, cuenta).map((r, i) => {
        const h = (pilas[r] = (pilas[r] || 0) + 1);
        const caer = rampa(t, M.repite - 0.2 + (i / N) * 2.2, 0.25);
        return <div key={i} style={{ position: "absolute", left: dx(r) - 10, top: GY + GH - 21 * h - 4 - (1 - caer) * 300, width: 20, height: 20, borderRadius: 10, background: AZUL3, opacity: fuera * caer }} />;
      })}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={ruta} fill="none" stroke={ROJO3} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - sale(curva)} />
        {meta > 0 && <>
          <line x1={dx(20)} y1={GY} x2={dx(20)} y2={GY + GH} stroke={TINTA} strokeWidth={8} strokeDasharray="20 14" opacity={meta} />
          <line x1={GX} y1={GY + GH - pct * GH} x2={dx(20)} y2={GY + GH - pct * GH} stroke={TINTA} strokeWidth={8} strokeDasharray="20 14" opacity={rampa(t, M.treinta - 0.3, 0.4)} />
        </>}
      </svg>
      <div style={{ position: "absolute", left: GX, top: GY + GH + 30, width: GW, display: "flex", justifyContent: "space-between", fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: TINTA, opacity: rampa(t, S(5), 0.4) }}><span>día 14</span><span>📅 fecha</span><span>día 28</span></div>
      <Chip x={dx(20)} y={GY - 70} ic="🏁" txt="meta: día 20" p={meta} tam={40} fondo="#FFF0C8" giro={-2} />
      <Chip x={GX + 130} y={GY + GH - pct * GH - 60} ic="" txt="30 %" p={rampa(t, M.treinta - 0.3, 0.35)} tam={52} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Chip x={700} y={GY + 120} ic="📈" txt="curva S" p={rampa(t, M.curva - 0.2, 0.35) * (1 - meta)} tam={52} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Chip x={540} y={1180} ic="🎲" txt="3 de cada 10 llegan" p={rampa(t, M.tres8 - 0.3, 0.35)} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={-1} />
      <Chip x={540} y={1300} ic="🛟" txt="reserva o cambio" p={rampa(t, M.reserva - 0.3, 0.35)} tam={48} fondo="#DDF5E6" marca={VERDE3} giro={1} />
      <Actor esp={RAMON.esp} x={enReto ? 110 : 150} y={1700} t={t} alto={300} semilla={RAMON.semilla} cara={t > M.tres8 ? "triste" : "tranquila"} op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 940} y={1700} t={t} alto={320} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "guino" : "feliz"} bd={-90 * pulso(t, M.curva - 0.2, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 340, top: 200, fontSize: 300, transform: `rotate(${Math.sin(t * 2) * 8}deg) scale(${1 + 0.06 * luz})` }}>🎲</div>
      <Logro t={t} t0={M.feli + 0.1} hasta={S(10)} termino="SIMULACIÓN" nombre="de Monte Carlo" x={540} y={900} tam={120} ancho={56} />
      <Chip x={540} y={1120} ic="❤️" txt="análisis cuantitativo de riesgos" p={rampa(t, M.corazon - 0.3, 0.35)} tam={38} fondo="#FFFDF6" giro={-1} />
      <Chispas x={540} y={360} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={RAMON.esp} x={160} y={1620} t={t} alto={360} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1600} t={t} alto={400} semilla={PIA.semilla} cara="estrellas"
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

const TORN = [{ ic: "⛺", txt: "toldo", d: 4 }, { ic: "🌧️", txt: "lluvia", d: 2.6 }, { ic: "🍞", txt: "horno", d: 1.4 }];
function Tornado({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: M.tornado, b: E(10), s: 1.05, x: 540, y: 860 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={620} h={150} txt="📄 informe de riesgos" tam={50} p={rampa(t, S(10) - 0.3, 0.4)} alto={520} color="#DDE3FF" giro={-1} sub="+ % de llegar a tiempo" />
      <div style={{ position: "absolute", left: 536, top: 560, width: 8, height: 520, background: TINTA, opacity: rampa(t, M.tornado - 0.4, 0.3) }} />
      {TORN.map((r, k) => {
        const p = sale(rampa(t, M.tornado - 0.3 + k * 0.2, 0.5));
        const w = r.d * 100 * p;
        return (
          <div key={k} style={{ position: "absolute", left: 0, top: 600 + k * 160, width: 1080, height: 140, opacity: p > 0 ? 1 : 0 }}>
            <div style={{ position: "absolute", left: 540 - w, top: 20, width: 2 * w, height: 100, background: k === 0 ? "#F7B3A6" : "#FFE08A", border: `7px solid ${TINTA}`, borderRadius: 14, boxShadow: k === 0 ? `0 0 ${40 * pulso(t, M.mueve, 0.8)}px rgba(232,93,74,.8)` : "none" }} />
            <div style={{ position: "absolute", left: 0, top: 36, width: 1080, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>{r.ic} {r.txt}</div>
          </div>
        );
      })}
      <Chip x={540} y={1160} ic="🌪️" txt="el toldo mueve más la fecha" p={rampa(t, M.mueve - 0.2, 0.35)} tam={44} fondo="#FFE1D8" marca={ROJO3} giro={-1} />
      <Actor esp={PIA.esp} x={540} y={1680} t={t} alto={360} semilla={PIA.semilla} cara="feliz" bd={-90 * pulso(t, M.tornado - 0.3, 1)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const tacha = rampa(t, M.creo + 0.5, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={380} y={300} w={560} txt="«creo que llegamos»" p={rampa(t, M.creo - 0.4, 0.3)} cx={220} tam={46} />
      {tacha > 0 && <div style={{ position: "absolute", left: 120, top: 340, width: 520 * sale(tacha), height: 14, background: ROJO3, borderRadius: 7, transform: "rotate(-6deg)" }} />}
      <Globo x={680} y={640} w={560} txt="«hay un 30 %»" p={rampa(t, M.treinta11 - 0.4, 0.3)} cx={860} tam={52} />
      <Actor esp={RAMON.esp} x={200} y={1620} t={t} alto={420} semilla={RAMON.semilla} cara={t > M.treinta11 ? "feliz" : "tranquila"} bd={-90 * pulso(t, M.creo - 0.4, 1)} />
      <Actor esp={PIA.esp} x={870} y={1620} t={t} alto={420} semilla={PIA.semilla} cara="guino" bi={-90 * pulso(t, M.treinta11 - 0.4, 1)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="🌪️ tu riesgo más grande" tam={56} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Chip x={540} y={640} ic="⚠️" txt="riesgo: ________" p={rampa(t, M.riesgo12 - 0.3, 0.3)} tam={52} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      <Chip x={540} y={800} ic="📅" txt="mueve la fecha: ± __ días" p={rampa(t, M.fecha12 - 0.3, 0.3)} tam={46} fondo="#FFFDF6" giro={1 + 2 * Math.sin(t * 4 + 1)} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "rangos") return <Rangos t={t} />;
  if (p.tipo === "curva") return <Curva t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "tornado") return <Tornado t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(M.probable - 0.8, "pop-suave", 0.24); fx(M.matriz - 0.4, "el-bloque-cae", 0.24); fx(M.numero - 0.4, "el-hueco", 0.28); fx(M.numeros2 - 0.6, "pop-suave", 0.22);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.toldo - 0.4, "pop-suave", 0.22); fx(M.cinco3 - 0.3, "pop-suave", 0.2); fx(M.cinco3 - 0.2, "pop-suave", 0.2);
fx(M.azar - 0.4, "redoble", 0.2); fx(M.fecha4 - 0.4, "ding", 0.24);
fx(S(5) - 0.3, "el-whoosh", 0.28); [0, 0.4, 0.8, 1.2, 1.6, 2.0].forEach((d) => fx(M.repite - 0.1 + d, "gotas", 0.16));
fx(M.acumularlos - 0.1, "sube", 0.24); fx(M.curva - 0.2, "pop-suave", 0.22);
fx(M.trampa - 0.12, "el-hueco", 0.3); fx(M.veinte - 0.3, "el-marcador", 0.24); fx(M.treinta - 0.3, "pop-suave", 0.24);
sfxReto(fx, RETO.t0);
fx(M.tres8 - 0.3, "el-hueco", 0.24); fx(M.reserva - 0.3, "el-correcto", 0.24);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.corazon - 0.3, "pop-suave", 0.22);
fx(S(10) - 0.3, "el-whoosh", 0.3); [0, 1, 2].forEach((k) => fx(M.tornado - 0.3 + k * 0.2, "viento", 0.16)); fx(M.mueve - 0.2, "pop-suave", 0.24);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.creo - 0.4, "pop-suave", 0.22); fx(M.creo + 0.5, "tiza", 0.24); fx(M.treinta11 - 0.4, "el-correcto", 0.26);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.riesgo12 - 0.3, "pop-suave", 0.22); fx(M.fecha12 - 0.3, "pop-suave", 0.22);

const CLAVE = /^(números\.?|rango:?|azar|mil|curva|S:?|No\.?|treinta|Felicidades:?|Monte|Carlo,?|informe|tornado)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP42F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp42f-cuantitativo.mp3", golpes: GOLPES, reto: RETO });
