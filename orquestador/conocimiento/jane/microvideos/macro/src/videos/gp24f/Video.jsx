/*
 * Gestión de Proyectos · GP-24 «Recopilar requisitos», formato «Felicidades» (gp24f).
 * Una idea: un requisito se recopila con técnicas (entrevistas, encuestas, grupos focales), se vuelve medible y
 *   se traza en una matriz de trazabilidad que lo une a su origen y al entregable que lo satisface.
 * Fuente: PMBOK 6.ª ed., Parte 1, 5.2 Recopilar los Requisitos (pp. 138-149): entrevistas, cuestionarios y
 *   encuestas, grupos focales (pp. 142-144); los requisitos deben ser medibles y comprobables, trazables, completos,
 *   coherentes y aceptables (p. 147); matriz de trazabilidad: cuadrícula que vincula los requisitos desde su origen
 *   hasta los entregables que los satisfacen, y asegura que se entreguen al final del proyecto (p. 148).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Tablon, Chip, Polvo, Chispas, Logro, Globo, Flecha, Cuadricula, arco, rampa, sale, pulso, lerp, clamp01, rebote, VERDE3, ROJO3, AZUL3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.2, 0.2, 0.25, RETO_S + 0.4, 0.25, 0.25, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  rico: W(1, "rico.»", 0.2), suena: W(1, "Suena", 0.4), compruebas: W(1, "compruebas", 0.75),
  nadie: W(2, "nadie", 0.3), terminaste: W(2, "terminaste.", 0.9),
  entrevistas: W(3, "entrevistas", 0.3), encuesta: W(3, "encuesta", 0.65), focal: W(3, "focal.", 0.95),
  medible: W(4, "medible:", 0.25), no4: W(4, "no", 0.35), caliente: W(4, "caliente", 0.65), siete: W(4, "siete».", 0.95),
  trampa: W(5, "trampa.", 0.2), lista: W(5, "lista?", 0.95),
  no: W(6, "No.", 0.05), seguirse: W(6, "seguirse:", 0.4), salio: W(6, "salió", 0.65), cumple: W(6, "cumple.", 0.95),
  cuadricula: W(7, "cuadrícula:", 0.2), filas: W(7, "filas,", 0.35), origen: W(7, "origen", 0.75), entregable: W(7, "entregable.", 0.95),
  pidieron: W(8, "pidieron", 0.45), encuesta8: W(8, "encuesta,", 0.6), turno: W(8, "turno", 0.8), cinco: W(8, "cinco.", 0.97),
  sigues: W(9, "sigues", 0.2), final: W(9, "final,", 0.4), aprobado: W(9, "aprobado.", 0.95),
  feli: W(10, "Felicidades:", 0.05),
  sirve: W(11, "sirve?", 0.1), pierde: W(11, "pierde", 0.4), existe: W(11, "existe.", 0.95),
  ahora: W(12, "Ahora", 0.05), medible12: W(12, "medible,", 0.7), trazalo: W(12, "trázalo.", 0.95),
};
const RETO = { t0: E(5) + 0.2, a: "Sí, ya está", b: "No", gana: "b", y: 1000, pregunta: "¿Basta con escribirlo?" };
const GOLPES = [{ t: 0.15, f: 0.4 }, { t: M.terminaste, f: 0.5 }, { t: M.caliente, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.cuadricula + 0.3, f: 0.5 }, { t: M.final, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "pregunta", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "matriz", desde: S(6) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];

const CLI = { esp: "conejo", semilla: 3 };
const PIA = { esp: "hamster-gorra", semilla: 7 };

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 480, y: 1000 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 920 }]);
  const pRico = rampa(t, 0.05, 0.45);
  const meta = rampa(t, M.nadie - 0.3, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={330} w={560} h={200} txt="🥖 «pan rico»" tam={64} p={pRico} alto={800} color="#FFFDF6" giro={-2 + 3 * Math.sin(t * 2)} />
      {/* ¿cumplido? una casilla que no se puede marcar */}
      <Chip x={540} y={640} ic="☐" txt="¿cumplido?" p={rampa(t, M.compruebas - 0.3, 0.3)} tam={52} fondo="#FFE1D8" giro={6 * Math.sin(t * 7) * pulso(t, M.compruebas + 0.2, 1.2)} />
      {/* la meta que nadie sabe dónde está: se corre */}
      {meta > 0 && <div style={{ position: "absolute", left: lerp(540, 820, (Math.sin(t * 3) + 1) / 2) - 60, top: 790, fontSize: 130, transform: `scale(${rebote(meta)}) rotate(${8 * Math.sin(t * 5)}deg)`, filter: "drop-shadow(8px 12px 0 rgba(30,18,10,.25))" }}>🏁</div>}
      <Chip x={lerp(540, 820, (Math.sin(t * 3) + 1) / 2)} y={1010} ic="❓" txt="¿fin?" p={meta} tam={40} fondo="#FFFDF6" />
      <Globo x={340} y={760} w={440} txt="«¡Queremos pan rico!»" p={rampa(t, 0, 0.3) * (1 - rampa(t, M.suena + 0.6, 0.3))} cx={180} tam={40} />
      <Actor esp={CLI.esp} x={180} y={1560} t={t} alto={430} semilla={CLI.semilla} cara="feliz" bd={-90 * pulso(t, 0.1, 1.4)} salto={30 * pulso(t, 0.3, 0.4)} />
      <Actor esp={PIA.esp} x={900} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t > M.compruebas ? "triste" : "feliz"} bi={-60 * pulso(t, M.compruebas, 1.2)} ladeo={-8 * pulso(t, M.nadie, 1.5)} />
    </EscenaV3>
  );
}

const TECNICAS = [["🎤", "entrevistas", M.entrevistas, 290, 640], ["📋", "encuesta", M.encuesta, 790, 640], ["👥", "grupo focal", M.focal, 540, 770]];

function Pregunta({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 880 }, [{ a: S(4) - 0.3, b: S(4) + 0.5, s: 1.08, x: 540, y: 760 }, { a: S(5) - 0.2, b: S(5) + 0.4, s: 1.0, x: 540, y: 900 }]);
  const tacha = rampa(t, M.no4 - 0.1, 0.35);
  const enReto = t > RETO.t0 - 0.2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {TECNICAS.map(([ic, txt, t0, x, y], k) => {
        const p = rampa(t, t0 - 0.35, 0.55);
        const a = arco(p, 180, 1250, x, y, 260);
        return <Chip key={txt} x={a.x} y={a.y} ic={ic} txt={txt} p={p > 0 ? 1 : 0} giro={a.giro + [-3, 2, -2][k]} tam={44} fondo={["#FFF0C8", "#DDE3FF", "#DDF5E6"][k]} op={enReto ? 0.3 : 1} />;
      })}
      {TECNICAS.map(([, , t0, x, y], k) => <Chispas key={k} x={x} y={y} t={t} t0={t0 + 0.2} r={90} />)}
      {/* «pan rico» se tacha y cae; llega el requisito medible */}
      <Tablon x={540} y={300} w={520} h={170} txt="🥖 «pan rico»" tam={56} p={1} color="#FFFDF6" giro={-2 + 30 * sale(rampa(t, M.caliente - 0.5, 0.5))} op={1 - rampa(t, M.caliente - 0.2, 0.3)}>
        <div style={{ position: "absolute", left: 30, top: "50%", height: 14, width: `${(100 - 12) * tacha}%`, background: ROJO3, borderRadius: 8, transform: "rotate(-4deg)" }} />
      </Tablon>
      <Tablon x={540} y={260} w={860} h={220} txt="⏰ pan caliente antes de las 7" sub="medible y comprobable" tam={54} p={rampa(t, M.caliente - 0.2, 0.5)} alto={700} color="#DDF5E6" op={enReto ? 0.5 : 1} />
      <Polvo x={540} y={480} w={860} t={t} t0={M.caliente + 0.08} />
      <Chispas x={540} y={370} t={t} t0={M.siete} color={VERDE3} r={200} />
      <Actor esp={CLI.esp} x={180} y={1560} t={t} alto={410} semilla={CLI.semilla} cara="feliz" bd={-80 * pulso(t, M.entrevistas - 0.3, 3)} op={enReto ? 0.4 : 1} />
      <Actor esp={PIA.esp} x={enReto ? 950 : 910} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t > M.caliente ? "feliz" : "tranquila"}
        bi={-70 * pulso(t, S(3), 1.2)} bd={-80 * pulso(t, M.medible - 0.3, 1.2)} salto={50 * pulso(t, M.siete, 0.45)} aplasta={0.1 * pulso(t, M.siete - 0.2, 0.2)} />
    </EscenaV3>
  );
}

/* la matriz: 3 columnas (requisito, origen, entregable) y una fila de encabezado */
const MX = 60, MY = 190, MW = 960, MH = 780;
const CW = MW / 3, RH = MH / 3;
const Celda = ({ c, f, txt, p, tam = 34, color = TINTA, bold = 800 }) => p <= 0 ? null : (
  <div style={{ position: "absolute", left: c * CW + 14, top: f * RH + 10, width: CW - 28, height: RH - 20, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center",
    fontFamily: f === 0 ? "Sora" : "Caveat", fontWeight: f === 0 ? 800 : 700, fontSize: f === 0 ? 42 : tam + 14, lineHeight: 1.08, color, opacity: Math.min(1, p * 3), transform: `scale(${rebote(Math.min(1, p))})` }}>{txt}</div>
);

function Matriz({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: S(7) - 0.2, b: S(7) + 0.4, s: 1.04, x: 540, y: 820 },
    { a: S(9) - 0.2, b: S(9) + 0.4, s: 1.06, x: 540, y: 780 },
  ]);
  const pM = rampa(t, M.cuadricula - 0.4, 0.9);
  const hilo = rampa(t, M.sigues - 0.2, 1.4);
  const ok = rampa(t, M.aprobado - 0.3, 0.3);
  const arribaY = MY + RH + RH / 2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* escena 6: el requisito con dos flechas, hacia su origen y hacia su entregable */}
      {t < M.cuadricula + 0.2 && <>
        <Tablon x={540} y={420} w={620} h={160} txt="⏰ pan caliente antes de las 7" tam={40} p={rampa(t, S(6) - 0.1, 0.4)} alto={600} color="#DDF5E6" op={1 - rampa(t, M.cuadricula - 0.2, 0.3)} />
        <Flecha x1={300} y1={600} x2={170} y2={800} p={rampa(t, M.salio - 0.3, 0.4) * (1 - rampa(t, M.cuadricula - 0.2, 0.3))} color={AZUL3} curva={-30} />
        <Flecha x1={780} y1={600} x2={910} y2={800} p={rampa(t, M.cumple - 0.4, 0.4) * (1 - rampa(t, M.cuadricula - 0.2, 0.3))} color={VERDE3} curva={-30} />
        <Chip x={190} y={880} ic="❓" txt="¿de dónde?" p={rampa(t, M.salio - 0.1, 0.3) * (1 - rampa(t, M.cuadricula - 0.2, 0.3))} tam={40} fondo="#DDE3FF" />
        <Chip x={890} y={880} ic="❓" txt="¿qué lo cumple?" p={rampa(t, M.cumple - 0.2, 0.3) * (1 - rampa(t, M.cuadricula - 0.2, 0.3))} tam={40} fondo="#DDF5E6" />
      </>}
      <Cuadricula x={MX} y={MY} w={MW} h={MH} filas={3} cols={3} p={pM} t={t} brillo={ok * 0.6}
        color={(f, c) => (f === 0 ? ["#FFF0C8", "#DDE3FF", "#DDF5E6"][c] : "#FFFDF6")}>
        <Celda c={0} f={0} txt="requisito" p={rampa(t, M.filas - 0.3, 0.3)} />
        <Celda c={1} f={0} txt="origen" p={rampa(t, M.origen - 0.3, 0.3)} />
        <Celda c={2} f={0} txt="entregable" p={rampa(t, M.entregable - 0.4, 0.3)} />
        <Celda c={0} f={1} txt="⏰ pan caliente antes de las 7" p={rampa(t, S(8) - 0.1, 0.3)} />
        <Celda c={1} f={1} txt="👥 clientes, en la encuesta" p={rampa(t, M.pidieron - 0.3, 0.3)} color="#2B3A8C" />
        <Celda c={2} f={1} txt="🔥 turno de horneado de las 5" p={rampa(t, M.turno - 0.3, 0.3)} color="#1F6B45" />
        <Celda c={0} f={2} txt="💲 precio fijo de 2.000" p={rampa(t, M.cinco + 0.3, 0.3)} color="rgba(42,30,23,.55)" />
        <Celda c={1} f={2} txt="🐱 Carmen, entrevista" p={rampa(t, M.cinco + 0.55, 0.3)} color="rgba(43,58,140,.55)" />
        <Celda c={2} f={2} txt="📋 tablero de precios" p={rampa(t, M.cinco + 0.8, 0.3)} color="rgba(31,107,69,.55)" />
      </Cuadricula>
      {/* el hilo que sigue al requisito hasta el final */}
      {hilo > 0 && <svg width="1080" height="1935" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${MX + 40} ${arribaY + 70} L ${MX + MW - 40} ${arribaY + 70}`} stroke={ROJO3} strokeWidth={10} strokeDasharray="20 14" strokeDashoffset={-t * 60} fill="none" opacity={0.9} style={{ clipPath: `inset(0 ${100 - 100 * sale(hilo)}% 0 0)` }} />
        <circle cx={lerp(MX + 40, MX + MW - 40, sale(hilo))} cy={arribaY + 70} r={18} fill={ROJO3} stroke={TINTA} strokeWidth={5} />
      </svg>}
      <Chip x={760} y={MY + MH + 90} ic="✅" txt="entregado" p={ok} tam={46} fondo="#DDF5E6" giro={-5} />
      <Chispas x={760} y={MY + MH + 90} t={t} t0={M.aprobado - 0.1} color={VERDE3} />
      <Actor esp={CLI.esp} x={170} y={1560} t={t} alto={400} semilla={CLI.semilla} cara={t > M.aprobado ? "estrellas" : "feliz"} bd={-70 * pulso(t, M.pidieron - 0.2, 1)} salto={40 * pulso(t, M.aprobado, 0.45)} />
      <Actor esp={PIA.esp} x={910} y={1560} t={t} alto={440} semilla={PIA.semilla} cara="feliz"
        bi={-70 * pulso(t, M.seguirse - 0.3, 1.6)} bd={-70 * pulso(t, M.cuadricula - 0.3, 1) - 70 * pulso(t, M.turno - 0.2, 1)} />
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
      <Cuadricula x={MX} y={MY} w={MW} h={MH} filas={3} cols={3} p={1} t={t} brillo={luz * (0.6 + 0.4 * Math.sin(t * 3) ** 2)}
        color={(f, c) => (f === 0 ? ["#FFF0C8", "#DDE3FF", "#DDF5E6"][c] : "#FFFDF6")}>
        {["requisito", "origen", "entregable"].map((x, c) => <Celda key={x} c={c} f={0} txt={x} p={1} />)}
        <Celda c={0} f={1} txt="⏰ pan caliente antes de las 7" p={1} />
        <Celda c={1} f={1} txt="👥 clientes, en la encuesta" p={1} color="#2B3A8C" />
        <Celda c={2} f={1} txt="🔥 turno de horneado de las 5" p={1} color="#1F6B45" />
        <Celda c={0} f={2} txt="💲 precio fijo de 2.000" p={1} color="rgba(42,30,23,.55)" />
        <Celda c={1} f={2} txt="🐱 Carmen, entrevista" p={1} color="rgba(43,58,140,.55)" />
        <Celda c={2} f={2} txt="📋 tablero de precios" p={1} color="rgba(31,107,69,.55)" />
      </Cuadricula>
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="TRAZABILIDAD" nombre="matriz de trazabilidad de requisitos" x={540} y={1000} tam={104} ancho={34} />
      <Chip x={300} y={1000} ic="🧵" txt="nada se pierde" p={rampa(t, M.pierde - 0.3, 0.3)} tam={42} fondo="#FFE1D8" giro={-3} />
      <Chip x={720} y={1090} ic="🎯" txt="todo tiene un porqué" p={rampa(t, M.existe - 0.5, 0.3)} tam={42} fondo="#DDF5E6" giro={3} />
      <Actor esp={CLI.esp} x={160} y={1580} t={t} alto={370} semilla={CLI.semilla} cara="feliz" op={rampa(t, fin, 0.4)} />
      <Actor esp={PIA.esp} x={930} y={1560} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)} bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={260} w={560} h={190} txt="🥖 «pan rico»" tam={60} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#FFFDF6" giro={-2} />
      <Flecha x1={540} y1={480} x2={540} y2={640} p={rampa(t, M.medible12 - 0.5, 0.4)} color={VERDE3} curva={0} />
      <Tablon x={540} y={680} w={760} h={180} txt="⏰ ¿…?" sub="medible y trazable" tam={60} p={rampa(t, M.medible12 - 0.1, 0.5)} alto={600} color="#DDF5E6" giro={1} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "pregunta") return <Pregunta t={t} />;
  if (p.tipo === "matriz") return <Matriz t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "pop-suave", 0.3); fx(0.05 + 0.28, "el-bloque-cae", 0.3); fx(M.compruebas - 0.3, "el-hueco", 0.3); fx(M.nadie - 0.3, "el-whoosh", 0.25);
fx(S(3) - 0.35, "el-whoosh", 0.3);
TECNICAS.forEach(([, , t0]) => { fx(t0 - 0.35, "el-whoosh", 0.2); fx(t0 + 0.2, "el-encaje", 0.3); });
fx(M.no4 - 0.1, "el-marcador", 0.35); fx(M.caliente - 0.5, "el-papel", 0.3); fx(M.caliente - 0.2 + 0.28, "el-bloque-cae", 0.35); fx(M.siete, "el-correcto", 0.3);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(S(6) - 0.3, "el-whoosh", 0.3); fx(M.salio - 0.3, "el-marcador", 0.28); fx(M.cumple - 0.4, "el-marcador", 0.28);
fx(M.cuadricula - 0.4 + 0.28, "el-bloque-cae", 0.35);
[M.filas, M.origen, M.entregable - 0.1].forEach((x) => fx(x - 0.3, "pop-suave", 0.26));
[S(8) - 0.1, M.pidieron - 0.3, M.turno - 0.3].forEach((x) => fx(x, "el-marcador", 0.3));
fx(M.sigues - 0.2, "el-tela", 0.3); fx(M.aprobado - 0.3, "el-sello", 0.4);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.pierde - 0.3, "pop-suave", 0.28); fx(M.existe - 0.5, "pop-suave", 0.28);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.medible12 - 0.1 + 0.28, "el-bloque-cae", 0.3);

const CLAVE = /^(requisitos?|medible:?|trazabilidad|origen|entregable\.?|Felicidades:?|cuadrícula:?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP24F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp24f-trazabilidad.mp3", golpes: GOLPES, reto: RETO });
