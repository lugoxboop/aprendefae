/*
 * Gestión de Proyectos · GP-41 «Realizar el análisis cualitativo de riesgos», formato «Felicidades» (gp41f).
 * Una idea: cada riesgo se evalúa por su probabilidad y su impacto; se cruzan en una matriz de probabilidad e
 *   impacto para priorizarlos; la prioridad va al registro de riesgos y los de baja prioridad a una lista de observación.
 * Fuente: PMBOK 6.ª ed., Parte 1, 11.3 Realizar el Análisis Cualitativo de Riesgos (pp. 419-428): priorizar evaluando
 *   probabilidad de ocurrencia e impacto (p. 419); evaluación de probabilidad e impacto sobre cronograma, costo,
 *   calidad (p. 423); matriz de probabilidad e impacto: la prioridad sale de la combinación de ambas (p. 425);
 *   actualizaciones del registro de riesgos y lista de observación para los de baja prioridad (p. 427).
 */
import { TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Hoja, Chip, Polvo, Chispas, Logro, Cuadricula, arco, caida, rampa, sale, pulso, lerp, clamp01, rebote, VERDE3, ROJO3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.2, 0.2, 0.25, 0.25, 0.2, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  veinte: W(1, "veinte", 0.15), tres: W(1, "tres.", 0.6), cual: W(1, "cuál", 0.85),
  orden: W(2, "orden", 0.25), grave: W(2, "grave", 0.65), ultimo: W(2, "último.", 0.95),
  probable: W(3, "probable", 0.85),
  golpea: W(4, "golpea", 0.25), crono: W(4, "cronograma,", 0.4), costo: W(4, "costo", 0.55), calidad: W(4, "calidad?", 0.7), impacto: W(4, "impacto.", 0.95),
  cuadricula: W(5, "cuadrícula:", 0.3), arriba: W(5, "arriba,", 0.6), derecha: W(5, "derecha.", 0.95),
  horno: W(6, "horno", 0.08), rojo: W(6, "rojo.", 0.5), llovizna: W(6, "llovizna:", 0.62), verde: W(6, "verde.", 0.95),
  trampa: W(7, "trampa.", 0.2),
  no: W(8, "No.", 0.05), combinacion: W(8, "combinación", 0.25), leve: W(8, "leve", 0.6), delante: W(8, "delante", 0.75), grave8: W(8, "grave.", 0.97),
  prioridad: W(9, "prioridad", 0.1), registro: W(9, "registro", 0.3), baja: W(9, "baja", 0.6), observacion: W(9, "observación.", 0.95),
  feli: W(10, "Felicidades:", 0.05),
  sirve: W(11, "sirve?", 0.1), rojos: W(11, "rojos.", 0.95),
  ahora: W(12, "Ahora", 0.05), ubica: W(12, "ubica", 0.35),
};
const RETO = { t0: E(7) + 0.2, a: "Sí, en rojo", b: "No", gana: "b", y: 1120, pregunta: "¿Muy probable y leve va en rojo?" };
const GOLPES = [{ t: 0.3, f: 0.4 }, { t: M.grave, f: 0.5 }, { t: M.cuadricula + 0.3, f: 0.5 }, { t: M.rojo, f: 0.7 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.registro, f: 0.4 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "mide", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "matriz", desde: S(5) - 0.3, entra: "barrido-izq" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const RIESGOS = ["🌧️", "🧾", "🚚", "🐜", "🔌", "🧂", "📣", "🧊", "🪙", "🧯", "🛞", "📦", "🕒", "🥚", "🧹", "🔑", "🪟", "🧤", "🚧", "🔥"];

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 }]);
  const fila = sale(rampa(t, M.orden - 0.4, 1.0));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* veinte riesgos que llueven sobre el banco; luego se ponen en fila por orden de llegada */}
      {RIESGOS.map((ic, k) => {
        const p = rampa(t, 0.05 + k * 0.07, 0.5);
        if (p <= 0) return null;
        const { dy, sq } = caida(p, 900);
        const px = 210 + (k % 5) * 165 + ((k * 37) % 30), py = 380 + Math.floor(k / 5) * 140;
        const fx = 120 + (k % 10) * 94, fy = 640 + Math.floor(k / 10) * 150;
        const x = lerp(px, fx, fila), y = lerp(py, fy, fila) + dy;
        const grave = ic === "🔥";
        return <Chip key={k} x={x} y={y} ic={ic} txt="" p={1} tam={52} fondo={grave && t > M.grave - 0.3 ? "#FFB4A8" : "#FFFDF6"} giro={((k * 53) % 20) - 10 + (grave ? 8 * Math.sin(t * 12) * pulso(t, M.grave, 1) : 0)} marca={grave && t > M.grave - 0.3 ? `rgba(229,72,77,${rampa(t, M.grave - 0.3, 0.3)})` : undefined} op={1 - sq * 0} />;
      })}
      <Rotulo x={540} y={230} txt="20 riesgos" p={rampa(t, M.veinte - 0.2, 0.3) * (1 - rampa(t, M.orden - 0.5, 0.3))} tam={56} fondo="#FFE1D8" giro={-3} />
      <Chip x={540} y={1050} ic="⏳" txt="tiempo para 3" p={rampa(t, M.tres - 0.3, 0.3) * (1 - rampa(t, M.orden - 0.5, 0.3))} tam={48} fondo="#FFF0C8" giro={2} />
      <Rotulo x={170} y={540} txt="1.º en llegar" p={rampa(t, M.orden, 0.3)} tam={34} fondo="#FFFDF6" giro={-4} />
      <Rotulo x={830} y={1000} txt="el más grave: último" p={rampa(t, M.grave + 0.2, 0.3)} tam={36} fondo="#FFE1D8" giro={3} />
      <Actor esp={PIA.esp} x={900} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t > M.veinte ? "triste" : "tranquila"} ladeo={-8 * pulso(t, M.cual, 1.4)} salto={20 * Math.abs(Math.sin(t * 9)) * pulso(t, M.veinte + 0.4, 1.2)} />
    </EscenaV3>
  );
}

/* medidores: probabilidad (vertical) e impacto (horizontal) del horno viejo */
function Medidor({ x, y, w, h, v, color, etiqueta, p, vertical }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `scale(${rebote(Math.min(1, p))})`, opacity: Math.min(1, p * 3) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 20, border: `8px solid ${TINTA}`, background: "#FFFDF6", overflow: "hidden", boxShadow: "12px 16px 0 rgba(60,35,15,.2)" }}>
        <div style={{ position: "absolute", left: 0, bottom: 0, background: color, width: vertical ? "100%" : `${100 * v}%`, height: vertical ? `${100 * v}%` : "100%" }} />
      </div>
      <div style={{ position: "absolute", left: vertical ? "50%" : 0, top: vertical ? -64 : -62, transform: vertical ? "translateX(-50%)" : "none", whiteSpace: "nowrap", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA }}>{etiqueta}</div>
    </div>
  );
}

function Mide({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 860 }, [{ a: S(4) - 0.3, b: S(4) + 0.5, s: 1.0, x: 560, y: 900 }]);
  const vProb = 0.85 * sale(rampa(t, M.probable - 0.2, 0.9));
  const vImp = 0.9 * sale(rampa(t, M.calidad - 0.3, 0.9));
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Chip x={540} y={250} ic="🔥" txt="horno viejo" p={rampa(t, S(3) - 0.1, 0.35)} tam={56} fondo="#FFE1D8" giro={-2 + 2 * Math.sin(t * 3)} />
      <Medidor x={160} y={420} w={150} h={560} v={vProb} color="linear-gradient(0deg,#F5B82E,#E5484D)" etiqueta="¿probable?" p={rampa(t, M.probable - 0.6, 0.35)} vertical />
      <Medidor x={400} y={920} w={560} h={130} v={vImp} color="linear-gradient(90deg,#F5B82E,#E5484D)" etiqueta="¿cuánto golpea?" p={rampa(t, M.golpea - 0.3, 0.35)} />
      {[["📅", "cronograma", M.crono], ["💲", "costo", M.costo], ["⭐", "calidad", M.calidad]].map(([ic, txt, t0], k) => {
        const p = rampa(t, t0 - 0.35, 0.5);
        const a = arco(p, 540, 260, 650, 470 + k * 130, 160);
        return <Chip key={txt} x={a.x} y={a.y} ic={ic} txt={txt} p={p > 0 ? 1 : 0} tam={44} giro={a.giro + [-3, 2, -2][k]} fondo={["#DDE3FF", "#DDF5E6", "#FFF0C8"][k]} />;
      })}
      <Rotulo x={680} y={1150} txt="= impacto" p={rampa(t, M.impacto - 0.3, 0.3)} tam={46} fondo="#FFE1D8" giro={-2} />
      <Actor esp={PIA.esp} x={920} y={1580} t={t} alto={420} semilla={PIA.semilla} cara="tranquila" bi={-70 * pulso(t, M.probable - 0.4, 1.2)} bd={-70 * pulso(t, M.golpea - 0.3, 2)} />
    </EscenaV3>
  );
}

/* la matriz 3×3: f = 0 arriba (probable), c = 2 a la derecha (grave); el color sale de la combinación */
const GX = 230, GY = 230, GW = 720, GH = 660, CW = GW / 3, RH = GH / 3;
const tono = (f, c) => { const s = (2 - f) + c; return s >= 3 ? "#F7A99C" : s === 2 ? "#FBE19A" : "#C9EBC8"; };
const celda = (f, c) => [GX + CW * c + CW / 2, GY + RH * f + RH / 2];
const PUESTOS = [
  { ic: "🔥", txt: "horno", t0: M.horno, f: 0, c: 2 },
  { ic: "🌦️", txt: "llovizna", t0: M.llovizna, f: 1, c: 0 },
  { ic: "🐜", txt: "hormigas", t0: M.leve - 0.6, f: 0, c: 0 },
];

function Matriz({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 880 }, [
    { a: S(6) - 0.2, b: S(6) + 0.4, s: 1.05, x: 560, y: 760 },
    { a: S(8) - 0.2, b: S(8) + 0.4, s: 1.03, x: 540, y: 800 },
    { a: S(9) - 0.2, b: S(9) + 0.4, s: 1.0, x: 540, y: 900 },
  ]);
  const pG = rampa(t, S(5) - 0.15, 1.0);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.3;
  const sale9 = rampa(t, M.registro - 0.4, 0.6);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Cuadricula x={GX} y={GY} w={GW} h={GH} filas={3} cols={3} p={pG} t={t} color={tono} ejeY="probabilidad" ejeX="impacto" />
      <Chispas x={GX + GW - CW / 2} y={GY + RH / 2} t={t} t0={M.rojo} color={ROJO3} r={150} />
      {PUESTOS.map((q, k) => {
        const p = rampa(t, q.t0 - 0.4, 0.7);
        if (p <= 0) return null;
        const [x1, y1] = celda(q.f, q.c);
        const a = arco(p, k === 1 ? 120 : 960, 1250, x1, y1, 260);
        /* en la escena 9 el horno viaja al registro y la llovizna a la lista de observación */
        const vx = k === 0 ? lerp(a.x, 300, sale(sale9)) : k === 1 ? lerp(a.x, 780, sale(sale9)) : a.x;
        const vy = k === 0 ? lerp(a.y, 1220, sale(sale9)) : k === 1 ? lerp(a.y, 1220, sale(sale9)) : a.y;
        const mostrar = k === 2 ? 1 - rampa(t, S(9) - 0.2, 0.3) : 1;
        return <Chip key={q.txt} x={vx} y={vy} ic={q.ic} txt={q.txt} p={1} tam={34} giro={a.giro} op={mostrar * (enReto && k !== 2 ? 0.35 : 1)} fondo={k === 0 ? "#FFE1D8" : "#FFFDF6"} marca={k === 0 && t > M.rojo - 0.2 && t < S(9) ? `rgba(229,72,77,${rampa(t, M.rojo - 0.2, 0.3)})` : undefined} />;
      })}
      {/* ranking: la combinación decide */}
      {[["1", "🔥 horno", M.delante - 0.2], ["2", "🐜 hormigas", M.leve], ["3", "🌦️ llovizna", M.grave8]].map(([n, txt, t0], k) => (
        <Chip key={n} x={[250, 540, 830][k]} y={GY + GH + 140} ic={n} txt={txt} p={rampa(t, t0 - 0.2, 0.3) * (1 - rampa(t, S(9) - 0.3, 0.3))} tam={34} fondo={["#FFE1D8", "#FFF0C8", "#DDF5E6"][k]} giro={[-3, 1, 3][k]} />
      ))}
      <Hoja x={300} y={1000} w={460} h={280} titulo="📕 Registro" t={t} p={sale9} filas={[{ ic: "1", txt: "horno · alta", t0: M.prioridad + 0.4, y: 120, tam: 50, color: "#8A2B2B" }, { ic: "2", txt: "hormigas · media", t0: M.prioridad + 0.9, y: 195, tam: 50 }]} giro={-2} />
      <Hoja x={780} y={1000} w={460} h={280} titulo="👀 Observación" t={t} p={rampa(t, M.baja - 0.4, 0.6)} filas={[{ ic: "·", txt: "llovizna · baja", t0: M.observacion - 0.3, y: 140, tam: 56 }]} giro={2} />
      <Actor esp={PIA.esp} x={enReto ? 970 : 940} y={1580} t={t} alto={380} semilla={PIA.semilla} cara={t > M.no && t < E(8) ? "estrellas" : "feliz"} op={sale9 > 0.5 ? 0 : 1}
        bi={-70 * pulso(t, M.arriba - 0.3, 1)} bd={-70 * pulso(t, M.derecha - 0.3, 1) - 80 * pulso(t, M.rojo - 0.2, 0.9)} salto={40 * pulso(t, M.rojo, 0.4)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.06, x: 540, y: 800 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 880 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  const rojoP = pulso(t, M.rojos - 0.4, 1.2);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Cuadricula x={GX} y={GY} w={GW} h={GH} filas={3} cols={3} p={1} t={t} color={(f, c) => (rojoP > 0 && tono(f, c) === "#F7A99C" ? `rgba(229,72,77,${0.45 + 0.4 * rojoP})` : tono(f, c))} ejeY="probabilidad" ejeX="impacto" brillo={luz * (0.6 + 0.4 * Math.sin(t * 3) ** 2)} />
      {PUESTOS.map((q, k) => { const [x, y] = celda(q.f, q.c); return <Chip key={k} x={x} y={y} ic={q.ic} txt="" p={1} tam={50} />; })}
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="MATRIZ" nombre="de probabilidad e impacto" x={540} y={1110} tam={150} />
      <Rotulo x={540} y={1190} txt="⏱️ primero, los rojos" p={rampa(t, M.rojos - 0.6, 0.3)} tam={44} fondo="#FFE1D8" giro={-2} />
      <Actor esp={PIA.esp} x={930} y={1560} t={t} alto={430} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)} bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 880 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.06, x: 540, y: 820 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Cuadricula x={GX} y={GY} w={GW} h={GH} filas={3} cols={3} p={rampa(t, S(12) - 0.3, 0.9)} t={t} color={tono} ejeY="probabilidad" ejeX="impacto" />
      {[0, 1, 2].map((k) => {
        const p = rampa(t, M.ubica + k * 0.3, 0.5);
        if (p <= 0) return null;
        const { dy } = caida(p, 500);
        return <Chip key={k} x={[330, 540, 750][k]} y={1080 + dy} ic="⚠️" txt="¿?" p={1} tam={44} giro={[-4, 2, 5][k] + 3 * Math.sin(t * 4 + k)} />;
      })}
      <Actor esp={PIA.esp} x={920} y={1560} t={t} alto={440} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "mide") return <Mide t={t} />;
  if (p.tipo === "matriz") return <Matriz t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
[0, 4, 8, 12, 16].forEach((k) => fx(0.05 + k * 0.07 + 0.25, "el-papeles-caen", 0.22));
fx(M.veinte - 0.2, "pop-suave", 0.3); fx(M.tres - 0.3, "el-tictac", 0.25);
fx(M.orden - 0.4, "el-whoosh", 0.25); fx(M.grave - 0.3, "el-reloj-alarma", 0.25);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.probable - 0.2, "el-sube", 0.3);
[M.crono, M.costo, M.calidad].forEach((x) => { fx(x - 0.35, "el-whoosh", 0.2); fx(x + 0.15, "el-encaje", 0.28); });
fx(M.calidad - 0.3, "el-sube", 0.28);
fx(S(5) - 0.3, "el-whoosh", 0.3); fx(M.cuadricula - 0.4 + 0.3, "el-bloque-cae", 0.35); fx(M.arriba - 0.2, "el-marcador", 0.28); fx(M.derecha - 0.3, "el-marcador", 0.28);
fx(M.horno - 0.4, "el-whoosh", 0.25); fx(M.rojo - 0.1, "el-reloj-alarma", 0.3); fx(M.llovizna - 0.4, "el-whoosh", 0.22); fx(M.verde - 0.2, "el-correcto", 0.28);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.leve - 0.6, "el-whoosh", 0.22); [M.delante - 0.2, M.leve, M.grave8].forEach((x) => fx(x - 0.2, "pop-suave", 0.26));
fx(M.registro - 0.4, "el-whoosh", 0.25); fx(M.prioridad + 0.4, "el-marcador", 0.28); fx(M.baja - 0.4 + 0.3, "el-papel", 0.3); fx(M.observacion - 0.3, "el-marcador", 0.28);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45); fx(M.rojos - 0.5, "el-reloj-alarma", 0.2);
fx(S(12) - 0.3, "el-whoosh", 0.3); [0, 1, 2].forEach((k) => fx(M.ubica + k * 0.3 + 0.28, "el-bloque-cae", 0.25));

const CLAVE = /^(probable|probabilidad|impacto\.?|matriz|combinación|rojo\.?|Felicidades:?|prioridad)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP41F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp41f-probabilidad-impacto.mp3", golpes: GOLPES, reto: RETO });
