/*
 * Gestión de Proyectos · GP-32 «Planificar la gestión de los costos», formato «Felicidades» (gp32f).
 * Una idea: antes de estimar se acuerdan las reglas de los costos: unidades de medida, nivel de precisión (redondeo),
 *   nivel de exactitud (rango aceptable), umbrales de control, reglas de medición del desempeño y formatos de informe.
 *   Precisión ≠ exactitud.
 * Fuente: PMBOK 6.ª ed., Parte 1, 7.1.3.1 Plan de gestión de los costos: unidades de medida; nivel de precisión
 *   («US$ 995.59 a US$ 1,000»); nivel de exactitud («p.ej., ±10%»); enlaces con procedimientos (cuenta de control);
 *   umbrales de control; reglas para la medición del desempeño (EVM); formatos de los informes.
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Chispas, Logro, Hoja, Globo, rampa, sale, pulso, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.3, 0.3, 0.3, 0.3, 0.3, RETO_S + 0.4, 0.25, 0.3, 0.3, 0.25] });
const { S, E, W } = T;
const M = {
  tela1: W(1, "tela", 0.2), ramon1: W(1, "Ramón", 0.02), carmen1: W(1, "Carmen", 0.6), razon: W(1, "razón", 0.95),
  casi: W(2, "casi", 0.15), reglas2: W(2, "reglas", 0.75),
  unidades: W(3, "unidades", 0.3), metros: W(3, "metros", 0.6), horas3: W(3, "horas", 0.95),
  precision: W(4, "precisión", 0.12), decena: W(4, "decena", 0.4), queda: W(4, "queda", 0.85), mil4: W(4, "mil", 0.95),
  exactitud: W(5, "exactitud", 0.2), diez: W(5, "diez", 0.7), menos5: W(5, "menos", 0.95),
  umbral: W(6, "umbral", 0.25), quince: W(6, "quince", 0.65), actua6: W(6, "actúa", 0.95),
  trampa: W(7, "trampa", 0.2), mismo: W(7, "mismo", 0.9),
  no: W(8, "No", 0.03), redondea8: W(8, "redondea", 0.35), alejarse: W(8, "alejarse", 0.8),
  feli: W(9, "Felicidades", 0.05),
  desempeno: W(10, "desempeño", 0.45), formato: W(10, "formato", 0.75),
  sirve: W(11, "sirve", 0.1), mismas: W(11, "mismas", 0.8),
  ahora: W(12, "Ahora", 0.05), unidades12: W(12, "unidades", 0.4), redondeo12: W(12, "redondeo", 0.7),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, son lo mismo", b: "No, son distintas", gana: "b", y: 1000, pregunta: "¿Precisión y exactitud son lo mismo?" };
const GOLPES = [{ t: M.razon, f: 0.4 }, { t: M.reglas2, f: 0.4 }, { t: M.mil4, f: 0.55 }, { t: M.quince, f: 0.45 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.no, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "plan", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "reto", desde: S(8) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.08, x: 540, y: 980 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const triste = t > M.reglas2 - 0.4;
  const rollo = rampa(t, 0.05, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {rollo > 0 && <div style={{ position: "absolute", left: 390, top: 700, width: 300, textAlign: "center", fontSize: 220, transform: `scale(${rebote(rollo)}) rotate(${3 * Math.sin(t * 3)}deg)` }}>🧵</div>}
      <Globo x={260} y={330} w={420} txt="$ 995,59" p={rampa(t, M.ramon1 + 0.3, 0.3)} cx={200} tam={64} />
      <Globo x={820} y={330} w={360} txt="$ 1.000" p={rampa(t, M.carmen1 - 0.2, 0.3)} cx={880} tam={64} />
      <Rotulo x={540} y={600} txt="⚖️ ¿quién tiene razón?" p={rampa(t, M.razon - 0.5, 0.35)} tam={54} fondo="#FFF0C8" giro={-2} />
      <Chip x={540} y={1180} ic="📋" txt="reglas de costos: ninguna" p={rampa(t, M.reglas2 - 0.4, 0.35)} tam={46} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Actor esp={RAMON.esp} x={190} y={1640} t={t} alto={400} semilla={RAMON.semilla} cara={triste ? "triste" : "feliz"} bd={-90 * pulso(t, M.ramon1 + 0.3, 1)} />
      <Actor esp={CARMEN.esp} x={880} y={1640} t={t} alto={400} semilla={CARMEN.semilla} cara={triste ? "triste" : "feliz"} bi={-90 * pulso(t, M.carmen1 - 0.2, 1)} />
      <Actor esp={PIA.esp} x={540} y={1700} t={t} alto={300} semilla={PIA.semilla} cara={t > M.casi - 0.3 ? "tranquila" : "tranquila"} />
    </EscenaV3>
  );
}

/* diana con anillo de ±10 % */
function Diana({ x, y, p, anillo, t }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x - 230, top: y - 230, width: 460, height: 460, transform: `scale(${rebote(p)})` }}>
      {[230, 170, 110, 50].map((r, k) => <div key={k} style={{ position: "absolute", left: 230 - r, top: 230 - r, width: 2 * r, height: 2 * r, borderRadius: "50%", background: k % 2 ? "#FFFDF6" : "#F7B3A6", border: `6px solid ${TINTA}` }} />)}
      <div style={{ position: "absolute", left: 230 - 170, top: 230 - 170, width: 340, height: 340, borderRadius: "50%", border: `16px solid ${VERDE3}`, opacity: anillo, transform: `scale(${0.6 + 0.4 * sale(anillo)})` }} />
      {anillo > 0 && <div style={{ position: "absolute", left: 230 + 70, top: 230 - 90, fontSize: 80, transform: `scale(${rebote(anillo)})` }}>🎯</div>}
    </div>
  );
}

function PlanPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 880 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.04, x: 560, y: 900 }]);
  const enReto = t > RETO.t0 - 0.2;
  const filas = [
    { ic: "📏", txt: "unidades: metros · horas", t0: M.unidades - 0.2, y: 140, tam: 46 },
    { ic: "🔢", txt: "precisión: a la decena", t0: M.decena - 0.4, y: 220, tam: 46 },
    { ic: "🎯", txt: "exactitud: ± 10 %", t0: M.diez - 0.4, y: 300, tam: 46 },
    { ic: "🚦", txt: "umbral: 15 %", t0: M.quince - 0.3, y: 380, tam: 46 },
  ];
  const f3 = rampa(t, M.metros - 0.4, 0.35) * (1 - rampa(t, M.precision - 0.5, 0.3));
  const f4 = rampa(t, M.precision - 0.2, 0.4) * (1 - rampa(t, M.exactitud - 0.5, 0.3));
  const redondeo = rampa(t, M.queda - 0.1, 0.5);
  const f5 = rampa(t, M.exactitud - 0.2, 0.4) * (1 - rampa(t, M.umbral - 0.5, 0.3));
  const f6 = rampa(t, M.umbral - 0.3, 0.4) * (1 - rampa(t, M.trampa - 0.4, 0.3));
  const fr = rampa(t, M.trampa - 0.1, 0.4);
  const barra = sale(rampa(t, M.quince - 0.6, 0.9));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={100} w={920} h={480} titulo="📘 plan de gestión de los costos" filas={filas} t={t} p={rampa(t, S(3) - 0.35, 0.5)} giro={-0.5} />
      <Chip x={320} y={790} ic="🧵" txt="tela: metros" p={f3} tam={54} fondo="#FFF0C8" giro={-3} />
      <Chip x={760} y={790} ic="⏱️" txt="trabajo: horas" p={rampa(t, M.horas3 - 0.4, 0.35) * f3} tam={54} fondo="#DDE3FF" marca={AZUL3} giro={3} />
      {f4 > 0 && <>
        <Cifra x={540} y={760} txt="995,59" p={f4 * (1 - redondeo)} tam={150} color={TINTA} />
        <Cifra x={540} y={760} txt="1.000" p={f4 * redondeo} tam={170} color={VERDE3} />
        <Chip x={540} y={1000} ic="🔢" txt="redondeo a la decena" p={rampa(t, M.decena - 0.3, 0.3) * f4} tam={44} fondo="#FFFDF6" giro={-1} />
      </>}
      <Diana x={540} y={840} p={f5} anillo={rampa(t, M.diez - 0.3, 0.5)} t={t} />
      {f6 > 0 && <div style={{ position: "absolute", left: 140, top: 700, width: 800, height: 300, transform: `scale(${rebote(f6)})` }}>
        <div style={{ position: "absolute", left: 0, top: 60, width: 800, height: 100, border: `9px solid ${TINTA}`, borderRadius: 18, background: "#FFFDF6", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 600 * barra, height: "100%", background: "#BFE8C9" }} />
          <div style={{ position: "absolute", left: 600, top: 0, width: Math.max(0, 800 * barra - 600), height: "100%", background: "#F7B3A6" }} />
        </div>
        <div style={{ position: "absolute", left: 594, top: 30, width: 12, height: 160, background: ROJO3, borderRadius: 6 }} />
        <div style={{ position: "absolute", left: 460, top: 200, width: 280, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: ROJO3 }}>+15 %</div>
        <div style={{ position: "absolute", left: 0, top: 200, fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA }}>💰 gasto</div>
      </div>}
      <Chip x={760} y={640} ic="🚨" txt="se actúa" p={rampa(t, M.actua6 - 0.4, 0.3) * f6} tam={46} fondo="#FFE1D8" marca={ROJO3} giro={2} />
      <Chip x={270} y={820} ic="🔢" txt="precisión" p={fr} tam={50} fondo="#FFF0C8" giro={-4} />
      <Chip x={810} y={820} ic="🎯" txt="exactitud" p={rampa(t, M.trampa + 0.2, 0.4)} tam={50} fondo="#DDF5E6" marca={VERDE3} giro={4} />
      <div style={{ position: "absolute", left: 500, top: 770, width: 80, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 90, color: TINTA, opacity: rampa(t, M.mismo - 0.4, 0.3) }}>=?</div>
      <Actor esp={RAMON.esp} x={enReto ? 110 : 150} y={1620} t={t} alto={350} semilla={RAMON.semilla} cara="feliz" op={enReto ? 0.5 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 990 : 930} y={1620} t={t} alto={380} semilla={PIA.semilla} cara="feliz"
        bd={-90 * pulso(t, M.unidades - 0.2, 1) - 80 * pulso(t, M.umbral - 0.3, 1)} />
    </EscenaV3>
  );
}

/* la respuesta: dos tarjetas lado a lado */
function RetoPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 900 }, [{ a: S(8), b: E(8), s: 1.0, x: 540, y: 880 }]);
  const a = rampa(t, M.redondea8 - 0.5, 0.45);
  const b = rampa(t, M.alejarse - 0.6, 0.45);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={220} txt="❌ no son lo mismo" p={rampa(t, M.no - 0.1, 0.3)} tam={58} fondo="#FFE1D8" giro={-2} />
      <Tablon x={290} y={420} w={480} h={180} txt="🔢 precisión" tam={58} p={a} alto={520} color="#FFF0C8" giro={-1} sub="cuánto se redondea" />
      <Cifra x={290} y={780} txt="995,59" p={a} tam={70} color={MANGO} />
      <Cifra x={290} y={900} txt="↓ 1.000" p={rampa(t, M.redondea8, 0.4)} tam={80} color={VERDE3} />
      <Tablon x={790} y={420} w={480} h={180} txt="🎯 exactitud" tam={58} p={b} alto={520} color="#DDF5E6" giro={1} sub="qué tan lejos del real" />
      <Cifra x={790} y={820} txt="± 10 %" p={b} tam={100} color={VERDE3} />
      <Actor esp={PIA.esp} x={540} y={1640} t={t} alto={420} semilla={PIA.semilla} cara="guino" bi={-90 * pulso(t, M.redondea8 - 0.5, 1)} bd={-90 * pulso(t, M.alejarse - 0.6, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const filas = [
    { ic: "📏", txt: "metros · horas", t0: 0, y: 130, tam: 44 }, { ic: "🔢", txt: "a la decena", t0: 0, y: 200, tam: 44 },
    { ic: "🎯", txt: "± 10 %", t0: 0, y: 270, tam: 44 }, { ic: "🚦", txt: "umbral 15 %", t0: 0, y: 340, tam: 44 },
  ];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={150} w={560} h={440} titulo="📘 costos" filas={filas} t={t} p={1} brillo={luz} giro={-1} />
      <Chip x={540} y={650} ic="📊" txt="cómo se mide el desempeño" p={rampa(t, M.desempeno - 0.3, 0.35)} tam={38} fondo="#DDE3FF" marca={AZUL3} giro={-3} />
      <Chip x={540} y={760} ic="📰" txt="formato del informe" p={rampa(t, M.formato - 0.3, 0.35)} tam={38} fondo="#FFF0C8" giro={3} />
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="PLAN" nombre="de gestión de los costos" x={540} y={1010} tam={190} ancho={44} />
      <Chispas x={540} y={370} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={RAMON.esp} x={160} y={1600} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.2, 0.5)} />
      <Actor esp={PIA.esp} x={910} y={1580} t={t} alto={430} semilla={PIA.semilla} cara="estrellas"
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz} bd={-90 * luz} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const R0 = M.sirve + 0.3;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Globo x={280} y={380} w={360} txt="$ 1.000" p={rampa(t, R0, 0.3)} cx={200} tam={64} />
      <Globo x={800} y={380} w={360} txt="$ 1.000" p={rampa(t, R0 + 0.25, 0.3)} cx={880} tam={64} />
      <Chip x={540} y={780} ic="🤝" txt="las mismas reglas" p={rampa(t, M.mismas - 0.4, 0.35)} tam={56} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
      <Actor esp={RAMON.esp} x={190} y={1620} t={t} alto={420} semilla={RAMON.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.1, 0.5)} />
      <Actor esp={CARMEN.esp} x={880} y={1620} t={t} alto={420} semilla={CARMEN.semilla} cara="feliz" salto={40 * pulso(t, R0 + 0.35, 0.5)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={200} w={820} h={200} txt="💰 tus reglas de costos" tam={56} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Chip x={540} y={640} ic="📏" txt="unidades: ________" p={rampa(t, M.unidades12 - 0.3, 0.3)} tam={52} fondo="#FFFDF6" giro={-2 + 2 * Math.sin(t * 4)} />
      <Chip x={540} y={800} ic="🔢" txt="redondeo: ________" p={rampa(t, M.redondeo12 - 0.3, 0.3)} tam={52} fondo="#FFFDF6" giro={1 + 2 * Math.sin(t * 4 + 1)} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "plan") return <PlanPlano t={t} />;
  if (p.tipo === "reto") return <RetoPlano t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-tela", 0.24); fx(M.ramon1 + 0.3, "pop-suave", 0.24); fx(M.carmen1 - 0.2, "pop-suave", 0.24);
fx(M.razon - 0.5, "el-hueco", 0.28); fx(M.reglas2 - 0.4, "pop-suave", 0.22);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.05, "el-papel", 0.28);
[M.unidades - 0.2, M.decena - 0.4, M.diez - 0.4, M.quince - 0.3].forEach((m) => fx(m, "el-marcador", 0.24));
fx(M.metros - 0.4, "pop-suave", 0.22); fx(M.horas3 - 0.4, "pop-suave", 0.22);
fx(M.precision - 0.2, "pop-suave", 0.22); fx(M.queda - 0.1, "el-caja-registradora", 0.26);
fx(M.exactitud - 0.2, "pop-suave", 0.22); fx(M.diez - 0.3, "ding", 0.24);
fx(M.quince - 0.6, "sube", 0.22); fx(M.actua6 - 0.4, "el-reloj-alarma", 0.18);
fx(M.trampa - 0.2, "el-hueco", 0.3); fx(M.trampa - 0.1, "pop-suave", 0.22); fx(M.trampa + 0.2, "pop-suave", 0.22);
sfxReto(fx, RETO.t0);
fx(S(8) - 0.3, "el-whoosh", 0.28); fx(M.redondea8 - 0.5, "el-madera-cae", 0.26); fx(M.alejarse - 0.6, "el-madera-cae", 0.26);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.desempeno - 0.3, "pop-suave", 0.22); fx(M.formato - 0.3, "pop-suave", 0.22);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.sirve + 0.3, "pop-suave", 0.22); fx(M.sirve + 0.55, "pop-suave", 0.22); fx(M.mismas - 0.4, "el-correcto", 0.26);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.unidades12 - 0.3, "pop-suave", 0.22); fx(M.redondeo12 - 0.3, "pop-suave", 0.22);

const CLAVE = /^(unidades:?|precisión:?|Precisión|decena\.?|exactitud:?|Exactitud,?|umbral:?|No\.?|redondea\.?|Felicidades:?|costos\.?|reglas\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP32F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp32f-costos.mp3", golpes: GOLPES, reto: RETO });
