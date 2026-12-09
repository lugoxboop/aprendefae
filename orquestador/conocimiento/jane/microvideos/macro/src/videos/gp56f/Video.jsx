/*
 * Gestión de Proyectos · GP-56 «Monitorear y controlar el trabajo del proyecto», formato «Felicidades» (gp56f).
 * Una idea: un dato suelto no dice nada; comparado con el plan (variación) y mirando la tendencia se vuelve
 *   información, y puesto en un documento es el informe de desempeño del trabajo (p. ej. un semáforo).
 * Fuente: PMBOK 6.ª ed., Parte 1, 4.5 Monitorear y Controlar el Trabajo del Proyecto (4.5.2.2 análisis de variación y
 *   de tendencias; 4.5.3.1 informes de desempeño del trabajo; 4.5.3.2 solicitudes de cambio); 1.2.4.7 datos de desempeño.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Hoja, Chispas, Logro, Globo, Flecha, Semaforo, huecos, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: huecos(12, 7, RETO_S) });
const { S, E, W } = T;
const M = {
  bien1: W(1, "bien", 0.75), mal1: W(1, "mal", 0.95),
  montón: W(2, "montón", 0.2), nada: W(2, "nada", 0.95),
  junta: W(3, "junta", 0.12), gastado: W(3, "gastado", 0.3), vendido: W(3, "vendido", 0.75),
  compara: W(4, "compara", 0.1), debian: W(4, "gastar", 0.3), vender4: W(4, "vender", 0.55), variacion: W(4, "variación", 0.95),
  tendencia: W(5, "tendencia", 0.2), meta: W(5, "meta", 0.95),
  semaforo: W(6, "semáforo", 0.3), rojo: W(6, "rojo", 0.65), amarillo: W(6, "amarillo", 0.95),
  trampa: W(7, "trampa", 0.15),
  no: W(8, "No", 0.03), suelto: W(8, "suelto", 0.2), informacion: W(8, "información", 0.55), informe8: W(8, "informe", 0.95),
  feli: W(9, "Felicidades", 0.05),
  desviaciones: W(10, "desviaciones", 0.3), solicitudes: W(10, "solicitudes", 0.8),
  sirve: W(11, "sirve", 0.1), vistazo: W(11, "vistazo", 0.6),
  ahora: W(12, "Ahora", 0.05), semaforo12: W(12, "semáforo", 0.45), tres: W(12, "tres", 0.65),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, ya es un informe", b: "No, es un dato suelto", gana: "b", y: 1000, pregunta: "«Gastamos 600 mil.» ¿Eso ya es un informe?" };
const GOLPES = [{ t: M.nada, f: 0.4 }, { t: M.gastado + 0.3, f: 0.35 }, { t: M.variacion, f: 0.45 }, { t: M.rojo, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "analisis", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const SUELTOS = ["600.000", "400", "12", "3,5", "87", "45 %", "9", "1.200"];

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const lio = rampa(t, M.montón - 0.4, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={540} y={180} w={720} txt="¿vamos bien o vamos mal?" p={rampa(t, 0.1, 0.35)} cx={560} tam={54} />
      {lio > 0 && SUELTOS.map((n, k) => {
        const a = t * (0.6 + 0.1 * k) + k * 0.8;
        return <div key={k} style={{ position: "absolute", left: 540 + 330 * Math.cos(a) - 90, top: 820 + 300 * Math.sin(a * 1.3) - 40, fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: TINTA, opacity: lio,
          background: "#FFFDF6", border: `5px solid ${TINTA}`, borderRadius: 14, padding: "2px 14px", transform: `rotate(${12 * Math.sin(a * 2)}deg) scale(${rebote(rampa(t, M.montón - 0.4 + k * 0.08, 0.3))})` }}>{n}</div>;
      })}
      <Rotulo x={540} y={1250} txt="🤷 números sueltos: no dicen nada" p={rampa(t, M.nada - 0.6, 0.35)} tam={46} fondo="#FFE1D8" giro={-1} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={380} semilla={PIA.semilla} cara={t > M.nada - 0.4 ? "triste" : "tranquila"} cab={8 * Math.sin(t * 3) * lio} />
    </EscenaV3>
  );
}

function Analisis({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.04, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  const tabla = rampa(t, S(3) - 0.2, 0.4) * (1 - rampa(t, M.tendencia - 0.5, 0.3));
  const plan = rampa(t, M.compara - 0.2, 0.4);
  const ten = rampa(t, M.tendencia - 0.3, 0.4) * (1 - rampa(t, M.semaforo - 0.5, 0.3));
  const sem = rampa(t, M.semaforo - 0.3, 0.4) * (1 - rampa(t, M.no - 0.3, 0.3));
  const cad = rampa(t, M.suelto - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {tabla > 0 && <div style={{ opacity: Math.min(1, tabla * 3) }}>
        <Chip x={300} y={400} ic="📍" txt="real" p={rampa(t, M.junta - 0.2, 0.3)} tam={46} fondo="#FFFDF6" giro={-2} />
        <Chip x={780} y={400} ic="📗" txt="plan" p={plan} tam={46} fondo="#DDF5E6" giro={2} />
        <Cifra x={300} y={600} txt="$600 mil" p={rampa(t, M.gastado - 0.2, 0.3)} tam={84} color={ROJO3} />
        <Cifra x={300} y={820} txt="🍞 400" p={rampa(t, M.vendido - 0.2, 0.3)} tam={84} color={MANGO} />
        <Cifra x={780} y={600} txt="$500 mil" p={rampa(t, M.debian - 0.2, 0.3)} tam={84} color={VERDE3} />
        <Cifra x={780} y={820} txt="🍞 500" p={rampa(t, M.vender4 - 0.2, 0.3)} tam={84} color={VERDE3} />
        <Rotulo x={540} y={1060} txt="Δ variación: +100 mil · −100 panes" p={rampa(t, M.variacion - 0.6, 0.35)} tam={44} fondo="#FFF0C8" giro={-1} />
      </div>}
      {ten > 0 && <svg width="1080" height="1000" style={{ position: "absolute", left: 0, top: 220, opacity: Math.min(1, ten * 3) }}>
        <line x1="140" y1="760" x2="960" y2="760" stroke={TINTA} strokeWidth="8" />
        <line x1="140" y1="760" x2="140" y2="200" stroke={TINTA} strokeWidth="8" />
        <line x1="140" y1="760" x2="900" y2="260" stroke={VERDE3} strokeWidth="10" strokeDasharray="22 16" />
        <polyline points={`140,760 300,690 460,630`} fill="none" stroke={ROJO3} strokeWidth="14" strokeLinecap="round" />
        <line x1="460" y1="630" x2={lerp(460, 900, sale(rampa(t, M.tendencia, 1.2)))} y2={lerp(630, 470, sale(rampa(t, M.tendencia, 1.2)))} stroke={ROJO3} strokeWidth="10" strokeDasharray="10 14" />
      </svg>}
      {ten > 0 && <>
        <div style={{ position: "absolute", left: 860, top: 380, fontSize: 110, opacity: ten }}>🏁</div>
        <Chip x={540} y={1100} ic="📈" txt="si sigue así… no llega" p={rampa(t, M.meta - 0.4, 0.3)} op={ten} tam={44} fondo="#FFE1D8" giro={-1} />
      </>}
      <Semaforo x={540} y={380} t={t} p={sem} filas={[{ txt: "💰 costo", color: "#E5484D", t0: M.rojo - 0.2 }, { txt: "🍞 ventas", color: "#F5B83D", t0: M.amarillo - 0.2 }, { txt: "📅 tiempo", color: "#3CB371", t0: M.amarillo + 0.3 }]} />
      {cad > 0 && <>
        <Chip x={540} y={440} ic="🔢" txt="dato suelto" p={cad} tam={48} fondo="#FFFDF6" giro={-1} />
        <Chip x={540} y={620} ic="⚖️" txt="+ plan = información" p={rampa(t, M.informacion - 0.3, 0.3)} tam={48} fondo="#DDE3FF" giro={1} />
        <Chip x={540} y={800} ic="📄" txt="+ documento = informe" p={rampa(t, M.informe8 - 0.3, 0.3)} tam={48} fondo="#DDF5E6" marca={VERDE3} giro={-1} />
        <Flecha x1={540} y1={490} x2={540} y2={570} p={rampa(t, M.informacion - 0.4, 0.3)} curva={0} grosor={10} />
        <Flecha x1={540} y1={670} x2={540} y2={750} p={rampa(t, M.informe8 - 0.4, 0.3)} curva={0} grosor={10} />
      </>}
      <Actor esp={PIA.esp} x={enReto ? 150 : 820} y={1700} t={t} alto={340} semilla={PIA.semilla} op={enReto ? 0.5 : 1}
        cara={t > M.no && t < E(8) ? "guino" : t > M.rojo && t < M.trampa ? "triste" : "feliz"} bi={-90 * pulso(t, M.compara - 0.2, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={150} w={520} h={420} titulo="📄 informe" t={t} p={rampa(t, M.feli - 0.3, 0.4)} brillo={0.5 * luz} giro={-2}
        filas={[{ ic: "🔴", txt: "costo", t0: M.feli, tam: 46, y: 130 }, { ic: "🟡", txt: "ventas", t0: M.feli + 0.3, tam: 46, y: 210 }, { ic: "🟢", txt: "tiempo", t0: M.feli + 0.6, tam: 46, y: 290 }]} />
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="INFORME" nombre="de desempeño del trabajo" x={540} y={760} tam={150} ancho={46} />
      <Chip x={540} y={1080} ic="📝" txt="si hay desviaciones: solicitud de cambio" p={rampa(t, M.solicitudes - 0.4, 0.3)} tam={36} fondo="#DDE3FF" marca={AZUL3} giro={-1} />
      <Chispas x={540} y={400} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={340} semilla={PIA.semilla} cara="estrellas"
        salto={110 * pulso(t, M.feli, 0.6)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25)} bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const mira = rampa(t, M.vistazo - 0.4, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Semaforo x={540} y={320} t={t} p={rampa(t, S(11) - 0.2, 0.4)} esc={1.1} filas={[{ txt: "💰 costo", color: "#E5484D", t0: M.sirve }, { txt: "🍞 ventas", color: "#F5B83D", t0: M.sirve + 0.3 }, { txt: "📅 tiempo", color: "#3CB371", t0: M.sirve + 0.6 }]} />
      {mira > 0 && <div style={{ position: "absolute", left: 60, top: 200, fontSize: 130, transform: `scale(${rebote(Math.min(1, mira))})` }}>👀</div>}
      <Rotulo x={540} y={900} txt="👀 de un vistazo: ¿bien o mal?" p={rampa(t, M.vistazo - 0.3, 0.35)} tam={50} fondo="#DDF5E6" giro={-1} />
      <Actor esp={PIA.esp} x={540} y={1680} t={t} alto={400} semilla={PIA.semilla} cara={mira > 0.5 ? "feliz" : "tranquila"} salto={40 * pulso(t, M.vistazo, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={190} w={820} h={180} txt="🚦 tu semáforo" tam={56} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Hoja x={540} y={440} w={660} h={480} titulo="3 indicadores" t={t} p={rampa(t, M.semaforo12 - 0.4, 0.4)} giro={1}
        filas={[0, 1, 2].map((k) => ({ ic: "⚪", txt: "________", t0: M.tres + k * 0.2, tam: 50, y: 140 + k * 95 }))} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={400} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "analisis") return <Analisis t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.1, "pop-suave", 0.22); SUELTOS.forEach((_, k) => fx(M.montón - 0.4 + k * 0.08, "pop-suave", 0.1)); fx(M.nada - 0.6, "el-hueco", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.gastado - 0.2, "el-caja-registradora", 0.22); fx(M.vendido - 0.2, "pop-suave", 0.22);
fx(M.debian - 0.2, "el-papel", 0.22); fx(M.vender4 - 0.2, "pop-suave", 0.2); fx(M.variacion - 0.6, "el-madera-cae", 0.24);
fx(M.tendencia - 0.3, "desliza", 0.22); fx(M.meta - 0.4, "el-hueco", 0.24);
fx(M.semaforo - 0.3, "el-bloque-cae", 0.24); fx(M.rojo - 0.2, "bocina", 0.12); fx(M.amarillo - 0.2, "ding", 0.18); fx(M.amarillo + 0.3, "ding", 0.14);
fx(M.trampa - 0.15, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.suelto - 0.3, "pop-suave", 0.2); fx(M.informacion - 0.3, "pop-suave", 0.2); fx(M.informe8 - 0.3, "el-correcto", 0.26);
fx(M.feli - 0.3, "el-papel", 0.22); fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.solicitudes - 0.4, "el-papel", 0.22);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.vistazo - 0.4, "el-correcto", 0.24);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.semaforo12 - 0.4, "el-papel", 0.22);

const CLAVE = /^(mal\?|nada\.?|gastado|vendido|plan:?|variación\.?|tendencia:?|semáforo:?|rojo,?|amarillo\.?|No\.?|suelto\.?|información;?|informe\.?|Felicidades:?|desempeño|vistazo)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP56F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp56f-informe.mp3", golpes: GOLPES, reto: RETO });
