/*
 * Gestión de Proyectos · GP-62 «Controlar la calidad», formato «Felicidades» (gp62f).
 * Una idea: antes de entregar se mide: muestreo estadístico, hoja de verificación (conteo de defectos) y causa raíz.
 *   Salidas: mediciones de control de calidad y entregables verificados (que van a validar el alcance).
 * Fuente: PMBOK 6.ª ed., Parte 1, 8.3 Controlar la Calidad (8.3.2.1 hojas de verificación, muestreo estadístico;
 *   8.3.2.3 análisis de causa raíz; 8.3.3.1 mediciones de control de calidad; 8.3.3.2 entregables verificados).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Hoja, Chispas, Logro, Globo, Flecha, huecos, rampa, sale, pulso, lerp, rebote, VERDE3, ROJO3, AZUL3, MANGO } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: huecos(12, 7, RETO_S) });
const { S, E, W } = T;
const M = {
  lote: W(1, "lote", 0.3), empacar: W(1, "empacarlos", 0.8),
  detiene: W(2, "detiene", 0.2), quemados2: W(2, "quemados", 0.95),
  muestra: W(3, "muestra", 0.3), veinte: W(3, "veinte", 0.55), azar: W(3, "azar", 0.95),
  hoja: W(4, "hoja", 0.2), anota: W(4, "anota", 0.35), quemado4: W(4, "quemado", 0.7), crudo4: W(4, "crudo", 0.82), chico4: W(4, "chico", 0.95),
  resultado: W(5, "Resultado", 0.1), tres: W(5, "tres", 0.25), uno: W(5, "uno", 0.6), ninguno: W(5, "ninguno", 0.85),
  raiz: W(6, "raíz", 0.4), horno6: W(6, "horno", 0.75), mas: W(6, "más", 0.95),
  trampa: W(7, "trampa", 0.15),
  no: W(8, "No", 0.03), muestreo: W(8, "muestreo", 0.25), parte: W(8, "parte", 0.6), lote8: W(8, "lote", 0.95),
  feli: W(9, "Felicidades", 0.05), verificacion9: W(9, "verificación", 0.95),
  cumple: W(10, "cumple", 0.1), verificado: W(10, "verificado", 0.45), validar: W(10, "validar", 0.8),
  sirve: W(11, "sirve", 0.1), cuentan: W(11, "cuentan", 0.45), corrigen: W(11, "corrigen", 0.65),
  ahora: W(12, "Ahora", 0.05), hoja12: W(12, "hoja", 0.3), tres12: W(12, "tres", 0.65),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, todos, uno por uno", b: "No siempre: una muestra", gana: "b", y: 1000, pregunta: "¿Hay que revisar todos los panes, uno por uno?" };
const GOLPES = [{ t: M.detiene, f: 0.5 }, { t: M.tres, f: 0.4 }, { t: M.mas, f: 0.4 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "medir", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(9) - 0.25, entra: "destello" },
  { tipo: "sirve", desde: S(11) - 0.3, entra: "barrido-izq" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RAMON = { esp: "perro-corbatin", semilla: 9 };
/* 40 panes en 5 filas; 20 elegidos al azar (fijos) */
const ELEGIDOS = new Set([0, 3, 5, 6, 9, 12, 14, 15, 18, 20, 22, 25, 27, 28, 31, 33, 34, 36, 38, 39]);
const QUEMADOS = new Set([5, 18, 33]); const CRUDO = 25;

function Panes({ t, p, x0 = 110, y0 = 380, paso = 100, elige = 0, marca = 0 }) {
  if (p <= 0) return null;
  return Array.from({ length: 40 }, (_, k) => {
    const f = Math.floor(k / 8), c = k % 8;
    const el = ELEGIDOS.has(k);
    const sel = el ? rampa(elige, k / 60, 0.3) : 0;
    const mal = marca > 0 && (QUEMADOS.has(k) || k === CRUDO);
    return <div key={k} style={{ position: "absolute", left: x0 + c * paso + (f % 2) * 20, top: y0 + f * paso - 20 * sel, fontSize: 76, opacity: Math.min(1, p * 3) * (elige > 0 && !el ? 0.35 : 1),
      transform: `scale(${rebote(rampa(p, k / 80, 0.3))})`, filter: QUEMADOS.has(k) && marca > 0 ? "brightness(0.45)" : "none" }}>
      🍞{sel > 0.5 && <div style={{ position: "absolute", left: -8, top: -8, width: 92, height: 92, borderRadius: "50%", border: `6px solid ${mal ? ROJO3 : VERDE3}` }} />}
    </div>;
  });
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.1, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.6, s: 1.0, x: 540, y: 920 }]);
  const alto = rampa(t, M.detiene - 0.3, 0.3);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Panes t={t} p={rampa(t, 0.05, 0.8)} y0={300} />
      <Chip x={540} y={170} ic="🔥" txt="primer lote" p={rampa(t, M.lote - 0.3, 0.3)} tam={46} fondo="#FFF0C8" giro={-1} />
      <div style={{ position: "absolute", left: lerp(760, 640, sale(rampa(t, M.empacar - 0.5, 0.5))) * (1 - 0.06 * alto), top: 900, fontSize: 150, opacity: rampa(t, M.empacar - 0.5, 0.3) }}>📦</div>
      {alto > 0 && <div style={{ position: "absolute", left: 160, top: 880, fontSize: 170, transform: `scale(${rebote(Math.min(1, alto))})` }}>✋</div>}
      <Globo x={540} y={1060} w={620} txt="«¿y si vienen quemados?»" p={rampa(t, M.quemados2 - 0.7, 0.3)} cx={300} tam={46} />
      <Actor esp={PIA.esp} x={240} y={1700} t={t} alto={340} semilla={PIA.semilla} cara="tranquila" bd={-110 * alto} />
      <Actor esp={RAMON.esp} x={lerp(860, 820, alto)} y={1660} t={t} alto={400} semilla={RAMON.semilla} cara={alto > 0.5 ? "triste" : "feliz"} bi={-80 * pulso(t, M.empacar - 0.4, 1)} />
    </EscenaV3>
  );
}

const DEF = [["🔥", "quemado", 3, "quemado4", "tres"], ["🥟", "crudo", 1, "crudo4", "uno"], ["🤏", "chico", 0, "chico4", "ninguno"]];
function Medir({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 900 }, [{ a: S(6) - 0.2, b: S(6) + 0.6, s: 1.04, x: 540, y: 880 }]);
  const enReto = t > RETO.t0 - 0.2 && t < S(9);
  const panes = rampa(t, S(3) - 0.3, 0.4) * (1 - rampa(t, M.hoja - 0.5, 0.3));
  const hoja = rampa(t, M.hoja - 0.3, 0.4) * (1 - rampa(t, M.raiz - 0.6, 0.3));
  const raiz = rampa(t, M.raiz - 0.4, 0.4) * (1 - rampa(t, M.no - 0.3, 0.3));
  const mues = rampa(t, M.muestreo - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Panes t={t} p={panes} y0={380} elige={rampa(t, M.veinte - 0.3, 1.2)} />
      <Cifra x={540} y={260} txt="20 al azar" p={rampa(t, M.veinte - 0.2, 0.3) * panes} tam={90} color={VERDE3} />
      {hoja > 0 && <div style={{ position: "absolute", left: 130, top: 300, width: 820, opacity: Math.min(1, hoja * 3), background: "#FFFDF6", border: `9px solid ${TINTA}`, borderRadius: 18, padding: "20px 30px", boxShadow: "18px 24px 0 rgba(60,35,15,.22)" }}>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: TINTA, textAlign: "center", marginBottom: 10 }}>📋 hoja de verificación</div>
        {DEF.map(([ic, txt, n, w, wr], k) => {
          const pf = rampa(t, M[w] - 0.3, 0.3);
          return pf > 0 && <div key={k} style={{ display: "flex", alignItems: "center", height: 120, borderTop: "4px solid #E6DCC8" }}>
            <div style={{ width: 330, fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: TINTA }}>{ic} {txt}</div>
            <div style={{ flex: 1, fontFamily: "Caveat", fontWeight: 700, fontSize: 90, color: "#2B3A8C", letterSpacing: 6 }}>{"|".repeat(Math.round(n * rampa(t, M[wr] - 0.4, 0.6)))}</div>
            <div style={{ width: 90, fontFamily: "Sora", fontWeight: 800, fontSize: 60, color: n ? ROJO3 : VERDE3, opacity: rampa(t, M[wr] - 0.1, 0.3) }}>{n}</div>
          </div>;
        })}
      </div>}
      {raiz > 0 && <>
        <Chip x={540} y={200} ic="🌱" txt="causa raíz de los quemados" p={raiz} tam={46} fondo="#FFF0C8" giro={-1} />
        <div style={{ position: "absolute", left: 340, top: 320, width: 400, height: 420, background: "#C9A27A", border: `9px solid ${TINTA}`, borderRadius: 28, opacity: raiz }}>
          <div style={{ position: "absolute", left: "14%", top: "16%", width: "72%", height: "50%", background: "rgba(255,90,40,.9)", border: `8px solid ${TINTA}`, borderRadius: 16, boxShadow: `0 0 ${40 + 20 * Math.sin(t * 8)}px 16px rgba(255,90,40,.6)` }} />
          <div style={{ position: "absolute", left: 0, right: 0, top: "74%", textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>🌡️ {Math.round(lerp(200, 260, sale(rampa(t, M.horno6 - 0.3, 0.6))))}°</div>
        </div>
        <Chip x={540} y={830} ic="🔥" txt="calienta de más" p={rampa(t, M.mas - 0.4, 0.3)} op={raiz} tam={48} fondo="#FFE1D8" marca={ROJO3} giro={1} />
      </>}
      {mues > 0 && t > RETO.t0 + RETO_S && <>
        <Panes t={t} p={mues} y0={340} paso={95} x0={150} elige={1} />
        <Rotulo x={540} y={900} txt="🔍 revisas una parte → sabes cómo va el lote" p={rampa(t, M.parte - 0.3, 0.35)} tam={36} fondo="#DDF5E6" giro={-1} />
      </>}
      <Actor esp={PIA.esp} x={enReto ? 150 : 260} y={1700} t={t} alto={340} semilla={PIA.semilla} op={enReto ? 0.5 : 1}
        cara={t > M.no && t < E(8) ? "guino" : t > M.tres && t < M.raiz ? "triste" : "feliz"} bd={-90 * pulso(t, M.anota - 0.2, 1.2)} />
      <Actor esp={RAMON.esp} x={enReto ? 950 : 830} y={1660} t={t} alto={380} semilla={RAMON.semilla} op={enReto ? 0.5 : 1} cara={t > M.mas ? "tranquila" : "feliz"} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 820 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const ver = rampa(t, M.verificado - 0.4, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Logro t={t} t0={M.feli + 0.1} hasta={T.DURACION_S} termino="MEDICIONES" nombre="de control de calidad" x={540} y={260} tam={120} ancho={46} />
      <Chip x={540} y={480} ic="📋" txt="con una hoja de verificación" p={rampa(t, M.verificacion9 - 0.6, 0.3)} tam={42} fondo="#FFFDF6" giro={-1} />
      {ver > 0 && <>
        <div style={{ position: "absolute", left: 200, top: 620, fontSize: 140, transform: `scale(${rebote(Math.min(1, ver))})` }}>📦</div>
        <div style={{ position: "absolute", left: 300, top: 600, fontSize: 80, opacity: ver }}>✅</div>
        <Chip x={300} y={860} ic="" txt="entregable verificado" p={ver} tam={36} fondo="#DDF5E6" marca={VERDE3} giro={-2} />
        <Flecha x1={440} y1={720} x2={700} y2={720} p={rampa(t, M.validar - 0.4, 0.3)} curva={-40} grosor={12} />
        <Chip x={810} y={720} ic="🤝" txt="validar el alcance" p={rampa(t, M.validar - 0.2, 0.3)} tam={36} fondo="#DDE3FF" giro={2} />
      </>}
      <Chispas x={540} y={260} t={t} t0={M.feli} color={MANGO} r={380} />
      <Actor esp={PIA.esp} x={300} y={1700} t={t} alto={340} semilla={PIA.semilla} cara="estrellas"
        salto={110 * pulso(t, M.feli, 0.6)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25)} bi={-90 * luz} bd={-90 * luz} />
      <Actor esp={RAMON.esp} x={800} y={1660} t={t} alto={380} semilla={RAMON.semilla} cara="estrellas" salto={60 * pulso(t, M.feli + 0.3, 0.5)} />
    </EscenaV3>
  );
}

function Sirve({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 860 }]);
  const cor = rampa(t, M.corrigen - 0.3, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={300} y={300} ic="🔢" txt="se cuentan" p={rampa(t, M.cuentan - 0.4, 0.3)} tam={48} fondo="#FFFDF6" giro={-2} />
      <Chip x={780} y={300} ic="🔧" txt="se corrigen" p={rampa(t, M.corrigen - 0.4, 0.3)} tam={48} fondo="#DDF5E6" giro={2} />
      {[0, 1, 2, 3, 4].map((k) => <div key={k} style={{ position: "absolute", left: 140 + k * 170, top: 560, fontSize: 110, filter: k === 2 ? `brightness(${lerp(0.45, 1, sale(cor))})` : "none" }}>🍞</div>)}
      <Rotulo x={540} y={850} txt="✅ antes de entregar" p={rampa(t, M.corrigen, 0.35)} tam={54} fondo="#DDF5E6" giro={-1} />
      <Actor esp={PIA.esp} x={540} y={1680} t={t} alto={400} semilla={PIA.semilla} cara={cor > 0.5 ? "feliz" : "tranquila"} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Tablon x={540} y={190} w={820} h={180} txt="📋 tu hoja de verificación" tam={48} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#F2D9A6" giro={-1} />
      <Hoja x={540} y={440} w={680} h={460} titulo="defecto · conteo" t={t} p={rampa(t, M.hoja12 - 0.3, 0.4)} giro={1}
        filas={[0, 1, 2].map((k) => ({ ic: "⚠️", txt: "______  |  ___", t0: M.tres12 + k * 0.2, tam: 48, y: 140 + k * 95 }))} />
      <Actor esp={PIA.esp} x={880} y={1600} t={t} alto={400} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "medir") return <Medir t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  if (p.tipo === "sirve") return <Sirve t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "el-horno", 0.22); fx(M.lote - 0.3, "pop-suave", 0.2); fx(M.empacar - 0.5, "el-caja-pesada", 0.2); fx(M.detiene - 0.3, "golpe", 0.26);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.veinte - 0.3, "gotas", 0.2); fx(M.veinte - 0.2, "pop-suave", 0.2);
fx(M.hoja - 0.3, "el-papel", 0.24); DEF.forEach(([, , , w]) => fx(M[w] - 0.3, "el-marcador", 0.18));
fx(M.tres - 0.3, "tiza", 0.2); fx(M.uno - 0.3, "tiza", 0.18); fx(M.ninguno - 0.1, "el-correcto", 0.2);
fx(M.raiz - 0.4, "el-whoosh", 0.24); fx(M.horno6 - 0.3, "el-horno", 0.24); fx(M.mas - 0.4, "el-hueco", 0.24);
fx(M.trampa - 0.15, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.muestreo - 0.3, "pop-suave", 0.2); fx(M.parte - 0.3, "el-correcto", 0.24);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.verificacion9 - 0.6, "el-papel", 0.2);
fx(M.verificado - 0.4, "el-caja-pesada", 0.2); fx(M.validar - 0.2, "pop-suave", 0.2);
fx(S(11) - 0.3, "el-whoosh", 0.3); fx(M.cuentan - 0.4, "pop-suave", 0.2); fx(M.corrigen - 0.4, "el-correcto", 0.24);
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); fx(M.hoja12 - 0.3, "el-papel", 0.22);

const CLAVE = /^(lote|detiene:?|quemados\?|muestra:?|veinte|defecto|tres|raíz|más\.?|No|muestreo|lote\.?|Felicidades:?|mediciones|verificado,?|corrigen)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP62F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp62f-mediciones.mp3", golpes: GOLPES, reto: RETO });
