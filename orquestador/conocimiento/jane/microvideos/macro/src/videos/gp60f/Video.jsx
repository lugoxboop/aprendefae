/*
 * Gestión de Proyectos · GP-60 «Controlar el cronograma», formato «Felicidades» (gp60f).
 * Una idea: se compara lo real con lo planificado, se mira si el retraso está en la ruta crítica y, si lo está, se
 *   comprime el cronograma (intensificación o ejecución rápida); fuera de la ruta crítica la holgura absorbe el retraso.
 * Fuente: PMBOK 6.ª ed., Parte 1, 6.6 Controlar el Cronograma (pp. 222-230): un retraso en la ruta crítica puede
 *   requerir acción inmediata y uno fuera de ella puede tener efecto mínimo (p. 224); compresión del cronograma:
 *   intensificación (añadir recursos; solo funciona en la ruta crítica) y ejecución rápida (actividades en paralelo,
 *   con riesgo de retrabajo) (6.5.2.6, p. 215).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Logro, rampa, sale, pulso, lerp, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.25, 0.3, 0.25, 0.25, 0.3, 0.2, RETO_S + 0.4, 0.25, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  diez: W(1, "diez", 0.15), toldos1: W(1, "toldos", 0.5), alcanzamos: W(1, "alcanzamos", 0.95),
  adivina: W(2, "adivina", 0.3), mide: W(2, "mide", 0.9),
  real: W(3, "real", 0.3), planificado: W(3, "planificado", 0.55), tarde3: W(3, "tarde", 0.95),
  ruta: W(4, "ruta", 0.2), ella: W(4, "ella", 0.5), feria4: W(4, "feria", 0.95),
  letrero5: W(5, "letrero", 0.2), holgura: W(5, "holgura", 0.7), esperar: W(5, "esperar", 0.95),
  intensifica: W(6, "intensifica", 0.35), costurera: W(6, "costurera", 0.75),
  rapida: W(7, "rápida", 0.15), paralelo: W(7, "paralelo", 0.35), retrabajo: W(7, "retrabajo", 0.95),
  trampa: W(8, "trampa", 0.2),
  no: W(9, "No", 0.05), critica9: W(9, "crítica", 0.4), gastar: W(9, "gastar", 0.75),
  feli: W(10, "Felicidades", 0.05),
  sirve: W(11, "sirve", 0.1), actuar: W(11, "actuar", 0.4), esperar11: W(11, "esperar", 0.95),
  ahora: W(12, "Ahora", 0.05), critica12: W(12, "crítica", 0.4), pronostica: W(12, "pronostica", 0.75),
};
const RETO = { t0: E(8) + 0.2, a: "Sí", b: "No", gana: "b", y: 1000, pregunta: "¿Horas extra para el letrero?" };
const GOLPES = [{ t: M.toldos1, f: 0.5 }, { t: M.mide, f: 0.4 }, { t: M.tarde3, f: 0.5 }, { t: M.feria4, f: 0.6 }, { t: M.costurera, f: 0.4 }, { t: M.paralelo, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "gantt", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

/* el diagrama de barras: días 0..15; hoy es el día 4 y la feria el 14 (faltan diez días) */
const GX = 250, DIA = 46, FERIA = 14, HOY = 4;
const dx = (d) => GX + d * DIA;
function estado(t) {
  const tarde = sale(rampa(t, M.tarde3 - 0.4, 0.8));            /* los toldos se alargan 3 días */
  const inten = sale(rampa(t, M.costurera - 0.4, 0.8));         /* intensificar: 2 días menos */
  const rapido = sale(rampa(t, M.paralelo - 0.3, 0.8));         /* ejecución rápida: el carrito arranca 1 día antes */
  const toldoFin = 7 + 3 * tarde - 2 * inten;
  const carritoIni = toldoFin - 1 * rapido;
  return { tarde, inten, rapido, toldoFin, carritoIni, carritoFin: carritoIni + 5 };
}
function Barra({ fila, a, b, color, plan = false, critica = false, txt, op = 1 }) {
  return (
    <div style={{ position: "absolute", left: dx(a), top: 150 + fila * 175 + (plan ? 92 : 0), width: Math.max(0, (b - a) * DIA), height: plan ? 26 : 84, opacity: op,
      background: plan ? "rgba(90,70,54,.25)" : color, border: plan ? `4px dashed ${TINTA}` : `6px solid ${critica ? ROJO3 : TINTA}`, borderRadius: 12,
      fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: TINTA, lineHeight: "72px", textAlign: "center", overflow: "hidden", whiteSpace: "nowrap" }}>{txt}</div>
  );
}
function Gantt({ t, p, foco = -1, critica = 0, holgura = 0, apagar = 1 }) {
  const s = estado(t);
  const FILAS = [["🧵", "toldos"], ["🪵", "carrito"], ["🪧", "letrero"]];
  const final = s.carritoFin;
  const malo = final > FERIA + 0.05;
  return (
    <Tablon x={540} y={170} w={1020} h={740} txt="" p={p} alto={700} color="#FFFDF6" giro={-0.6}>
      <div style={{ position: "absolute", left: 24, top: 18, fontFamily: "Sora", fontWeight: 800, fontSize: 50 }}>🗓️ cronograma</div>
      <div style={{ position: "absolute", right: 30, top: 26, display: "flex", gap: 20, alignItems: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 30, opacity: apagar }}>
        <span style={{ display: "inline-block", width: 60, height: 20, border: `4px dashed ${TINTA}`, background: "rgba(90,70,54,.25)", borderRadius: 8 }} />plan
        <span style={{ display: "inline-block", width: 60, height: 34, border: `5px solid ${TINTA}`, background: "#FFD9C2", borderRadius: 8 }} />real
      </div>
      {Array.from({ length: 8 }, (_, k) => k * 2).map((d) => <div key={d} style={{ position: "absolute", left: dx(d) - 30, top: 88, width: 60, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: "#8A7A68" }}>{d}</div>)}
      {FILAS.map(([ic, n], k) => <div key={n} style={{ position: "absolute", left: 18, top: 165 + k * 175, fontFamily: "Inter", fontWeight: 800, fontSize: 38, opacity: foco < 0 || foco === k ? 1 : 0.35 }}>{ic} {n}</div>)}
      {/* plan (línea punteada) y real (barra) */}
      <Barra fila={0} a={0} b={7} plan op={apagar} />
      <Barra fila={0} a={0} b={s.toldoFin} color={s.tarde > 0.5 && s.inten < 0.5 ? "#FFB3A8" : "#FFD9C2"} critica={critica > 0.5} txt={s.inten > 0.5 ? "🧵🧵" : ""} op={foco < 0 || foco === 0 ? 1 : 0.35} />
      <Barra fila={1} a={7} b={12} plan op={apagar} />
      <Barra fila={1} a={s.carritoIni} b={s.carritoFin} color="#D9A86C" critica={critica > 0.5} op={foco < 0 || foco === 1 ? 1 : 0.35} />
      <Barra fila={2} a={2} b={5} plan op={apagar} />
      <Barra fila={2} a={2} b={5 + 2 * s.tarde} color="#C9D7F2" op={foco < 0 || foco === 2 ? 1 : 0.35} />
      {holgura > 0 && <div style={{ position: "absolute", left: dx(7), top: 150 + 2 * 175 + 130, width: (FERIA - 7) * DIA * sale(holgura), height: 18, borderTop: `6px dashed ${VERDE3}` }} />}
      {holgura > 0.6 && <div style={{ position: "absolute", left: dx(9), top: 150 + 2 * 175 + 140, fontFamily: "Sora", fontWeight: 800, fontSize: 34, color: VERDE3 }}>holgura</div>}
      {/* hoy */}
      <div style={{ position: "absolute", left: dx(HOY) - 3, top: 130, width: 6, height: 540, background: AZUL3, opacity: 0.8 }} />
      <div style={{ position: "absolute", left: dx(HOY) - 40, top: 668, width: 80, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: AZUL3 }}>hoy</div>
      {/* la feria */}
      <div style={{ position: "absolute", left: dx(FERIA) - 38, top: 345, width: 76, height: 76, background: malo ? ROJO3 : VERDE3, border: `6px solid ${TINTA}`, transform: `rotate(45deg) scale(${1 + 0.15 * Math.sin(t * 6) * (malo ? 1 : 0)})` }} />
      <div style={{ position: "absolute", left: dx(FERIA) - 60, top: 440, width: 120, textAlign: "center", fontSize: 54 }}>🎪</div>
      {critica > 0 && <svg width="1020" height="740" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${dx(s.toldoFin)} ${192} L ${dx(s.carritoIni)} ${367} L ${dx(s.carritoFin)} ${367} L ${dx(FERIA)} ${383}`} fill="none" stroke={ROJO3} strokeWidth={8} strokeDasharray="1400" strokeDashoffset={1400 * (1 - sale(critica))} strokeLinecap="round" />
      </svg>}
    </Tablon>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={560} h={190} txt="🎪 para la feria" tam={56} p={rampa(t, -0.3, 0.4)} alto={600} color="#FFF0C8" giro={-2} />
      <Cifra x={540} y={500} txt="10 días" p={rampa(t, M.diez - 0.3, 0.4)} tam={120} color={MANGO} />
      <Chip x={540} y={720} ic="📦" txt="toldos: ✖ no llegan" p={rampa(t, M.toldos1 - 0.3, 0.3)} tam={50} fondo="#FFE1D8" giro={2 + 2 * Math.sin(t * 5)} />
      <Rotulo x={540} y={880} txt="🔮 no adivina · 📏 mide" p={rampa(t, M.adivina - 0.2, 0.3)} tam={52} fondo="#DDF5E6" giro={-2} />
      <Actor esp={RAMON.esp} x={190} y={1560} t={t} alto={420} semilla={RAMON.semilla} cara="triste" ladeo={6 * Math.sin(t * 3)} />
      <Actor esp={PIA.esp} x={880} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t < M.adivina ? "triste" : "feliz"} bd={-90 * pulso(t, M.mide - 0.4, 1)} salto={30 * pulso(t, M.mide - 0.2, 0.4)} />
    </EscenaV3>
  );
}

function GanttPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: S(4) - 0.2, b: S(4) + 0.5, s: 1.04, x: 540, y: 860 },
    { a: S(6) - 0.2, b: S(6) + 0.5, s: 1.0, x: 540, y: 900 },
    { a: S(9) - 0.2, b: S(9) + 0.5, s: 1.04, x: 560, y: 880 },
  ]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9) + 0.3;
  const foco = t > S(5) - 0.3 && t < S(6) - 0.3 ? 2 : t > S(8) - 0.3 && t < E(9) + 0.3 ? 2 : -1;
  const critica = rampa(t, M.ruta - 0.2, 0.8);
  const s = estado(t);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Gantt t={t} p={rampa(t, S(3) - 0.35, 0.5)} foco={foco} critica={critica} holgura={rampa(t, M.holgura - 0.3, 0.6)} apagar={t < S(10) ? 1 : 0} />
      <Polvo x={540} y={910} w={1000} t={t} t0={S(3) - 0.05} />
      <Rotulo x={540} y={1010} txt="⏰ toldos: 3 días tarde" p={rampa(t, M.tarde3 - 0.3, 0.3) * (1 - rampa(t, S(4) - 0.3, 0.3))} tam={48} fondo="#FFE1D8" giro={-2} />
      <Rotulo x={540} y={1010} txt="🔴 ruta crítica: se atrasa la feria" p={rampa(t, M.ella - 0.3, 0.3) * (1 - rampa(t, S(5) - 0.3, 0.3))} tam={42} fondo="#FFE1D8" giro={2} />
      <Rotulo x={540} y={1010} txt="🟢 letrero: tiene holgura" p={rampa(t, M.holgura - 0.3, 0.3) * (1 - rampa(t, S(6) - 0.3, 0.3))} tam={46} fondo="#DDF5E6" giro={-2} />
      <Chip x={540} y={1010} ic="➕" txt="intensificar: otra costurera" p={rampa(t, M.intensifica - 0.3, 0.3) * (1 - rampa(t, S(7) - 0.3, 0.3))} tam={44} fondo="#FFF0C8" giro={-2} />
      <Chip x={540} y={1010} ic="⏩" txt="ejecución rápida: en paralelo" p={rampa(t, M.rapida - 0.3, 0.3) * (1 - rampa(t, M.retrabajo - 0.9, 0.2))} tam={42} fondo="#DDE3FF" giro={2} />
      <Chip x={540} y={1010} ic="⚠️" txt="riesgo de retrabajo" p={rampa(t, M.retrabajo - 0.7, 0.3) * (1 - rampa(t, S(8) - 0.3, 0.3))} tam={46} fondo="#FFE1D8" giro={-2} />
      <Rotulo x={540} y={1010} txt="💸 gastar sin ganar tiempo" p={rampa(t, M.gastar - 0.4, 0.3) * (1 - rampa(t, E(9) + 0.4, 0.3))} tam={46} fondo="#FFE1D8" giro={-2} />
      {s.inten > 0 && s.inten < 1 && <div style={{ position: "absolute", left: 820, top: 1100, fontSize: 110, transform: `rotate(${20 * Math.sin(t * 12)}deg)` }}>🪡</div>}
      <Actor esp={RAMON.esp} x={170} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara={t > M.costurera - 0.3 ? "feliz" : "triste"} op={enReto ? 0.6 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 910} y={1600} t={t} alto={400} semilla={PIA.semilla} cara={t > M.tarde3 - 0.3 && t < M.holgura ? "triste" : t > M.no && t < E(9) ? "guino" : "feliz"}
        bi={-80 * pulso(t, M.real - 0.3, 1.2)} bd={-80 * pulso(t, M.intensifica - 0.3, 1) - 80 * pulso(t, M.rapida - 0.3, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Gantt t={t} p={1} critica={1} holgura={1} apagar={0} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="CRONOGRAMA" nombre="controlado" x={540} y={1060} tam={120} />
      <Chip x={540} y={1000} ic="🔴" txt="actuar ya: ruta crítica" p={rampa(t, M.actuar - 0.4, 0.3)} tam={46} fondo="#FFE1D8" giro={-2} />
      <Chip x={540} y={1130} ic="🟢" txt="puede esperar: con holgura" p={rampa(t, M.esperar11 - 0.6, 0.3)} tam={46} fondo="#DDF5E6" giro={2} />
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
      <Tablon x={540} y={240} w={780} h={200} txt="🔴 tu tarea más crítica" tam={54} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#FFE1D8" giro={-1} />
      <Chip x={540} y={620} ic="📌" txt="tarea: ________" p={rampa(t, M.critica12 - 0.3, 0.3)} tam={52} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      <Chip x={540} y={790} ic="🔮" txt="termina el: __ / __" p={rampa(t, M.pronostica - 0.3, 0.3)} tam={52} fondo="#FFFDF6" giro={2 + 2 * Math.sin(t * 4 + 1)} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "gantt") return <GanttPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-tictac", 0.25); fx(M.diez - 0.3, "el-bloque-cae", 0.25); fx(M.toldos1 - 0.3, "el-hueco", 0.3); fx(M.adivina - 0.2, "pop-suave", 0.28);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-bloque-cae", 0.3); fx(M.tarde3 - 0.4, "el-reloj-alarma", 0.22);
fx(M.ruta - 0.2, "el-marcador", 0.28); fx(M.feria4 - 0.2, "el-hueco", 0.28);
fx(M.holgura - 0.3, "el-correcto", 0.25);
fx(M.intensifica - 0.3, "pop-suave", 0.28); fx(M.costurera - 0.4, "el-maquina-coser", 0.25);
fx(M.rapida - 0.3, "pop-suave", 0.28); fx(M.paralelo - 0.3, "el-ruedas", 0.25); fx(M.retrabajo - 0.7, "el-hueco", 0.25);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.gastar - 0.4, "el-monedas", 0.25);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.actuar - 0.4, "pop-suave", 0.28); fx(M.esperar11 - 0.6, "pop-suave", 0.28);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.critica12 - 0.3, "pop-suave", 0.22); fx(M.pronostica - 0.3, "pop-suave", 0.22);

const CLAVE = /^(real|planificado:?|crítica\.?|crítica;|holgura\.?|intensifica:?|Intensificar|rápida:?|paralelo,?|retrabajo\.?|No\.?|cronograma\.?|Felicidades:?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP60F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp60f-controlar-cronograma.mp3", golpes: GOLPES, reto: RETO });
