/*
 * Gestión de Proyectos · GP-21 «Identificar a los interesados», formato «Felicidades» (gp21f).
 * Una idea: se identifica a todo el que puede afectar el proyecto, verse afectado o percibirse afectado, se
 *   ordena (poder e interés) y se documenta en el registro de interesados, que se revisa durante todo el proyecto.
 * Fuente: PMBOK 6.ª ed., Parte 1, 13.1 Identificar a los Interesados (pp. 507-515): definición de interesado
 *   (p. 507); el proceso se repite a lo largo del proyecto (p. 507); matriz de poder e interés como representación
 *   de datos (p. 512); registro de interesados con identificación, evaluación y clasificación, p. ej. interno/externo
 *   (p. 514).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Hoja, Chip, Polvo, Chispas, Logro, Globo, Flecha, Cuadricula, arco, rampa, sale, pulso, lerp, clamp01, rebote, VERDE3, ROJO3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.2, 0.2, 0.25, 0.2, RETO_S + 0.4, 0.25, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  tapa: W(1, "tapa", 0.3), garaje: W(1, "garaje", 0.55), queja: W(1, "queja", 0.8), alcaldia: W(1, "alcaldía.", 0.95),
  nadie: W(2, "Nadie", 0.05), lista: W(2, "lista", 0.55), sorprendan: W(2, "sorprendan.", 0.95),
  afectar: W(3, "afectar", 0.35), verse: W(3, "verse", 0.5), sentirse: W(3, "sentirse", 0.65),
  carmen: W(3, "Carmen,", 0.75), clientes: W(3, "clientes,", 0.83), alcaldia3: W(3, "alcaldía,", 0.9), tito3: W(3, "Tito.", 0.97),
  ejes: W(4, "ejes:", 0.3), poder: W(4, "poder", 0.6), interes: W(4, "interés.", 0.95),
  ubicas: W(5, "ubicas", 0.3), casilla: W(5, "casilla.", 0.9),
  trampa: W(6, "trampa.", 0.2), poco: W(6, "poco", 0.55),
  no: W(7, "No.", 0.05), mucho: W(7, "mucho", 0.25), contar: W(7, "contar", 0.55), alcaldia7: W(7, "alcaldía.", 0.95),
  quien: W(8, "quién", 0.25), rol: W(8, "rol,", 0.4), espera: W(8, "espera,", 0.55), influye: W(8, "influye,", 0.7), interno: W(8, "interno", 0.85),
  hoja: W(9, "hoja,", 0.3), revisa: W(9, "revisa", 0.6),
  feli: W(10, "Felicidades:", 0.05),
  sirve: W(11, "sirve?", 0.1), hablar: W(11, "hablar", 0.4), sorprende: W(11, "sorprende", 0.75),
  ahora: W(12, "Ahora", 0.05), arma: W(12, "arma", 0.4),
};
const RETO = { t0: E(6) + 0.2, a: "Sí: poco poder", b: "No", gana: "b", y: 1090, pregunta: "¿Puedes ignorar a don Tito?" };
const GOLPES = [{ t: 0.15, f: 0.4 }, { t: M.alcaldia, f: 0.6 }, { t: S(3) + 0.1, f: 0.4 }, { t: M.ubicas + 0.6, f: 0.5 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.contar + 0.4, f: 0.5 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "mapa", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "registro", desde: S(8) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];

const TITO = { esp: "panda", semilla: 4 };
const PIA = { esp: "hamster-gorra", semilla: 7 };

/* el carrito de Pía: caja con toldo a rayas y dos ruedas */
function Carrito({ x, y, w = 420, t = 0, giroRueda = 0 }) {
  const h = w * 0.62;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h }}>
      <div style={{ position: "absolute", left: 20, right: 20, top: 0, height: h * 0.26, borderRadius: "18px 18px 6px 6px", border: `7px solid ${TINTA}`, background: "repeating-linear-gradient(90deg,#E5484D 0 44px,#FFF6E8 44px 88px)", transform: `skewX(${2 * Math.sin(t * 2)}deg)` }} />
      <div style={{ position: "absolute", left: 34, width: 12, top: h * 0.24, height: h * 0.3, background: TINTA }} /><div style={{ position: "absolute", right: 34, width: 12, top: h * 0.24, height: h * 0.3, background: TINTA }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: h * 0.5, height: h * 0.36, borderRadius: 14, border: `7px solid ${TINTA}`, background: "#F2C46D", boxShadow: "12px 14px 0 rgba(30,18,10,.22)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: w * 0.09, color: TINTA }}>🥖 PAN DE PÍA</div>
      {[0.22, 0.78].map((u) => <div key={u} style={{ position: "absolute", left: w * u - 34, top: h * 0.8, width: 68, height: 68, borderRadius: "50%", border: `7px solid ${TINTA}`, background: `conic-gradient(#555 0 25%, #888 0 50%, #555 0 75%, #888 0)`, transform: `rotate(${giroRueda}deg)` }} />)}
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.05, x: 520, y: 1000 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 940 }]);
  const llega = sale(rampa(t, 0, 0.9));
  const cx = lerp(1300, 480, llega);
  const queja = rampa(t, M.queja - 0.3, 0.4);
  const pLista = rampa(t, M.lista - 0.3, 0.5);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* el garaje de don Tito en la pared */}
      <div style={{ position: "absolute", left: 230, top: 560, width: 560, height: 640, border: `10px solid ${TINTA}`, borderRadius: "16px 16px 0 0", background: "repeating-linear-gradient(#B9C3CC 0 58px,#97A3AE 58px 64px)", boxShadow: "inset 0 -30px 40px rgba(0,0,0,.12)" }}>
        <div style={{ position: "absolute", left: "50%", top: -66, transform: "translateX(-50%)", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, background: "#FFFDF6", border: `6px solid ${TINTA}`, borderRadius: 12, padding: "0 18px 4px", whiteSpace: "nowrap" }}>GARAJE · no estacionar</div>
      </div>
      <Carrito x={cx} y={1320} t={t} giroRueda={-(1 - llega) * 900} />
      <Polvo x={cx} y={1320} w={420} t={t} t0={0.85} />
      {/* la queja viaja a la alcaldía */}
      {queja > 0 && (() => { const a = arco(rampa(t, M.alcaldia - 0.45, 0.6), 200, 980, 860, 320, 200); return <Chip x={a.x} y={a.y} ic="📝" txt="queja" p={queja} tam={42} fondo="#FFE1D8" giro={a.giro} op={1 - rampa(t, S(2) + 0.2, 0.3)} />; })()}
      <Chip x={860} y={250} ic="🏛️" txt="alcaldía" p={rampa(t, M.alcaldia - 0.6, 0.4) * (1 - rampa(t, S(2) + 0.2, 0.3))} tam={46} fondo="#DDE3FF" giro={2 + 6 * pulso(t, M.alcaldia, 0.4)} />
      <Globo x={330} y={640} w={460} txt="«¡Me tapan el garaje!»" p={rampa(t, M.garaje - 0.2, 0.3) * (1 - rampa(t, M.queja + 0.4, 0.3))} cx={190} tam={40} />
      {/* la lista que Pía no hizo */}
      <Hoja x={760} y={200} w={420} h={420} titulo="¿Quiénes?" t={t} p={pLista} filas={[{ ic: "❓", txt: "…", t0: M.lista, y: 160, tam: 64 }]} giro={3} />
      <Actor esp={TITO.esp} x={180} y={1560} t={t} alto={440} semilla={TITO.semilla} cara={t > M.garaje - 0.3 && t < S(3) ? "triste" : "tranquila"}
        bd={-100 * pulso(t, M.garaje - 0.2, 1.4)} salto={30 * pulso(t, M.queja, 0.35)} aplasta={0.1 * pulso(t, M.queja - 0.15, 0.2)} />
      <Actor esp={PIA.esp} x={lerp(1200, 900, sale(rampa(t, 0.4, 0.8)))} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t > M.nadie - 0.2 ? "triste" : "feliz"}
        bi={-60 * pulso(t, M.lista - 0.2, 1)} />
    </EscenaV3>
  );
}

/* los interesados: de la lista a su casilla de la matriz */
const GX = 230, GY = 300, GW = 700, GH = 600;
const QUIEN = [
  { ic: "🐱", txt: "Carmen", t0: M.carmen, lx: 300, ly: 1010, mx: GX + 525, my: GY + 120 },
  { ic: "👥", txt: "clientes", t0: M.clientes, lx: 760, ly: 1010, mx: GX + 525, my: GY + 380 },
  { ic: "🏛️", txt: "alcaldía", t0: M.alcaldia3, lx: 300, ly: 1100, mx: GX + 175, my: GY + 150 },
  { ic: "🐼", txt: "don Tito", t0: M.tito3, lx: 760, ly: 1100, mx: GX + 525, my: GY + 500 },
];
const VERBOS = [["afectar", M.afectar], ["verse afectado", M.verse], ["sentirse afectado", M.sentirse]];

function Mapa({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 820 }, [
    { a: S(4) - 0.3, b: S(4) + 0.5, s: 1.0, x: 560, y: 880 },
    { a: S(7) - 0.2, b: S(7) + 0.4, s: 1.06, x: 540, y: 760 },
  ]);
  const pG = rampa(t, M.ejes - 0.4, 0.9);
  const enReto = t > RETO.t0 - 0.2 && t < S(7) + 0.3;
  const voz = rampa(t, M.contar - 0.3, 0.9);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Cuadricula x={GX} y={GY} w={GW} h={GH} filas={2} cols={2} p={pG} t={t} ejeY="poder" ejeX="interés"
        color={(f, c) => (f === 0 && c === 1 ? "#FFE1D8" : f === 1 && c === 1 ? "#FFF0C8" : f === 0 ? "#DDE3FF" : "#EEF3E8")} />
      {VERBOS.map(([v, t0], k) => <Chip key={v} x={540} y={300 + k * 105} ic={["✋", "🎯", "💭"][k]} txt={v} p={rampa(t, t0 - 0.3, 0.3) * (1 - rampa(t, M.ejes - 0.6, 0.3))} tam={42} fondo="#FFF0C8" giro={[-2, 2, -1][k]} />)}
      <Rotulo x={540} y={170} txt="¿A quién afecta?" p={rampa(t, S(3) - 0.1, 0.35) * (1 - rampa(t, M.ejes - 0.6, 0.3))} tam={52} fondo="#FFFDF6" giro={-2} />
      {/* la voz de don Tito llega a la alcaldía */}
      <Flecha x1={QUIEN[3].mx - 90} y1={QUIEN[3].my - 30} x2={QUIEN[2].mx + 20} y2={QUIEN[2].my + 50} p={voz * (1 - rampa(t, E(7) + 0.3, 0.3))} color={ROJO3} curva={60} />
      {voz > 0.9 && t < E(7) + 0.4 && <Chip x={GX + 300} y={GY + 380} ic="📣" txt="" p={1} tam={46} fondo="#FFE1D8" giro={6 * Math.sin(t * 9)} />}
      {QUIEN.map((q, k) => {
        const p = rampa(t, q.t0 - 0.3, 0.35);
        const m = rampa(t, M.ubicas + k * 0.25, 0.6);
        const a = arco(m, q.lx, q.ly, q.mx, q.my, 160);
        const tito = k === 3;
        const marca = tito && t > M.mucho - 0.2 && t < E(7) + 0.4 ? "rgba(245,184,46,.95)" : undefined;
        return <Chip key={q.txt} x={a.x} y={a.y} ic={q.ic} txt={q.txt} p={p} tam={42} giro={a.giro + (tito ? 4 * Math.sin(t * 10) * pulso(t, M.poco, 0.8) : 0)} op={enReto && !tito ? 0.35 : 1} marca={marca} />;
      })}
      {QUIEN.map((q, k) => <Chispas key={k} x={q.mx} y={q.my} t={t} t0={M.ubicas + k * 0.25 + 0.6} r={90} />)}
      <Rotulo x={GX + 525} y={GY + GH + 130} txt="mucho interés" p={rampa(t, M.mucho - 0.3, 0.3) * (1 - rampa(t, E(7) + 0.3, 0.3))} tam={40} fondo="#FFF0C8" giro={-2} />
      <Actor esp={PIA.esp} x={enReto ? 960 : 930} y={1580} t={t} alto={400} semilla={PIA.semilla} cara={t > M.no && t < E(7) ? "estrellas" : "feliz"}
        bi={-70 * pulso(t, M.afectar - 0.3, 1.8)} bd={-70 * pulso(t, M.ejes - 0.3, 1.2) - 70 * pulso(t, M.no, 1)} salto={40 * pulso(t, M.no + 0.1, 0.4)} />
      <Actor esp={TITO.esp} x={enReto ? 110 : 150} y={1580} t={t} alto={380} semilla={TITO.semilla} cara={t > M.no ? "feliz" : "tranquila"} op={enReto ? 0.4 : 1}
        bd={-80 * pulso(t, M.tito3 - 0.1, 0.8)} salto={30 * pulso(t, M.contar, 0.4)} />
    </EscenaV3>
  );
}

const CAMPOS = [["🙋", "quién", M.quien], ["🎭", "rol", M.rol], ["🙏", "qué espera", M.espera], ["💪", "cuánto influye", M.influye], ["🏠", "interno / externo", M.interno]];
const FILAS_REG = (t0, d = 0.6) => [
  { ic: "🐱", txt: "Carmen · patrocinadora · ganancia · alta · interna", t0: t0, y: 150, tam: 47, d: 0.6 },
  { ic: "👥", txt: "Clientes · compran · pan caliente · media · externos", t0: t0 + d, y: 250, tam: 47, d: 0.6 },
  { ic: "🏛️", txt: "Alcaldía · da permisos · orden · alta · externa", t0: t0 + 2 * d, y: 350, tam: 47, d: 0.6 },
  { ic: "🐼", txt: "Don Tito · vecino · garaje libre · baja · externo", t0: t0 + 3 * d, y: 450, tam: 47, d: 0.6, color: "#8A2B2B" },
];

function Registro({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(9) - 0.2, b: S(9) + 0.5, s: 1.05, x: 540, y: 780 }]);
  const giraP = rampa(t, M.revisa - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={200} w={940} h={580} titulo="Registro de interesados" t={t} p={rampa(t, S(8) - 0.2, 0.5)} filas={FILAS_REG(M.quien - 0.2, 1.3)} giro={-1} />
      <Polvo x={540} y={780} w={940} t={t} t0={S(8) + 0.08} />
      {CAMPOS.map(([ic, txt, t0], k) => <Chip key={txt} x={[230, 540, 850, 330, 760][k]} y={k < 3 ? 880 : 985} ic={ic} txt={txt} p={rampa(t, t0 - 0.3, 0.3)} tam={40} fondo={["#FFF0C8", "#DDE3FF", "#DDF5E6", "#FFE1D8", "#EEE6FF"][k]} giro={[-3, 2, -2, 3, -1][k]} />)}
      {giraP > 0 && <div style={{ position: "absolute", left: 50, top: 1030, fontSize: 110, transform: `rotate(${t * 140}deg) scale(${rebote(giraP)})`, filter: "drop-shadow(6px 10px 0 rgba(30,18,10,.25))" }}>🔄</div>}
      <Rotulo x={560} y={1115} txt="se revisa todo el proyecto" p={giraP * (1 - rampa(t, S(10) - 0.6, 0.3))} tam={36} fondo="#DDF5E6" giro={3} />
      <Actor esp={PIA.esp} x={920} y={1560} t={t} alto={420} semilla={PIA.semilla} cara="feliz" bi={-80 * pulso(t, M.quien - 0.3, 2.4)} bd={-70 * pulso(t, M.hoja, 1)} />
      <Actor esp={TITO.esp} x={160} y={1560} t={t} alto={400} semilla={TITO.semilla} cara="tranquila" bd={-60 * pulso(t, M.hoja + 1.6, 0.8)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  const saludo = rampa(t, M.hablar - 0.4, 0.8);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={200} w={940} h={580} titulo="Registro de interesados" t={t} p={1} filas={FILAS_REG(-9)} brillo={luz * (0.6 + 0.4 * Math.sin(t * 3) ** 2)} giro={-1} />
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="REGISTRO" nombre="de interesados" x={540} y={990} tam={150} />
      <Globo x={420} y={890} w={420} txt="«¡Buenos días, don Tito!»" p={saludo * (1 - rampa(t, S(12) - 0.6, 0.3))} cx={560} tam={36} />
      <Actor esp={TITO.esp} x={lerp(160, 260, sale(saludo))} y={1560} t={t} alto={400} semilla={TITO.semilla} cara={t > M.hablar ? "feliz" : "tranquila"} bd={-90 * pulso(t, M.sorprende - 0.2, 1)} />
      <Actor esp={PIA.esp} x={lerp(930, 760, sale(saludo))} y={1560} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)}
        bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0) - 80 * pulso(t, M.hablar, 1)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Hoja x={540} y={200} w={860} h={560} titulo="Registro de TU proyecto" t={t} p={rampa(t, S(12) - 0.3, 0.5)} filas={[0, 1, 2].map((k) => ({ ic: "🙋", txt: "¿quién? · ¿rol? · ¿qué espera?", t0: M.arma + k * 0.4, y: 150 + k * 110, tam: 46 }))} giro={1} />
      <Polvo x={540} y={760} w={860} t={t} t0={S(12) - 0.02} />
      <Actor esp={PIA.esp} x={900} y={1540} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "mapa") return <Mapa t={t} />;
  if (p.tipo === "registro") return <Registro t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.02, "el-ruedas", 0.4); fx(0.8, "el-bloque-cae", 0.3); fx(M.garaje - 0.2, "pop-suave", 0.3);
fx(M.queja - 0.3, "el-papel", 0.3); fx(M.alcaldia - 0.45, "el-whoosh", 0.25); fx(M.alcaldia, "el-sello", 0.4);
fx(M.lista - 0.3 + 0.28, "el-papel", 0.35);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(S(3) - 0.1, "pop-suave", 0.28);
VERBOS.forEach(([, t0]) => fx(t0 - 0.3, "pop-suave", 0.26));
QUIEN.forEach((q) => fx(q.t0 - 0.3, "pop-suave", 0.28));
fx(M.ejes - 0.4, "el-marcador", 0.35);
QUIEN.forEach((q, k) => { fx(M.ubicas + k * 0.25, "el-whoosh", 0.2); fx(M.ubicas + k * 0.25 + 0.55, "el-encaje", 0.3); });
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.contar - 0.3, "el-whoosh", 0.25); fx(M.contar + 0.5, "el-campana-mesa", 0.3);
fx(S(8) - 0.3, "el-whoosh", 0.3); fx(S(8) + 0.1, "el-papel", 0.4);
CAMPOS.forEach(([, , t0]) => fx(t0 - 0.3, "pop-suave", 0.26));
[0, 1, 2, 3].forEach((k) => fx(M.quien - 0.2 + k * 1.3, "el-marcador", 0.28));
fx(M.revisa - 0.3, "el-sube", 0.25);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.hablar - 0.2, "el-campana-mesa", 0.25);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.02, "el-papel", 0.4);
[0, 1, 2].forEach((k) => fx(M.arma + k * 0.4, "el-marcador", 0.25));

const CLAVE = /^(interesados?\.?|poder|interés\.?|registro|Felicidades:?|afectado:?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP21F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp21f-interesados.mp3", golpes: GOLPES, reto: RETO });
