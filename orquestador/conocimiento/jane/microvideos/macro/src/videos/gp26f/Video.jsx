/*
 * Gestión de Proyectos · GP-26 «Crear la EDT», rehecho con el formato «Felicidades, has creado X» (gp26f).
 * Una idea: la EDT se construye partiendo el trabajo en piezas hasta el paquete de trabajo; ni falta ni sobra.
 * Fuente: Guía del PMBOK 6.ª ed., Parte 1, 5.4 Crear la EDT/WBS, pp. 156-162:
 *   descomposición (p. 158), paquete de trabajo = nivel más bajo donde se estiman y gestionan costo y duración
 *   (p. 158), códigos de identificación (p. 158), «trabajo» = entregables, no la actividad (p. 157), incluye la
 *   dirección del proyecto y regla del 100 % (p. 161), línea base del alcance = enunciado + EDT + diccionario
 *   aprobados (p. 161), el diccionario de la EDT (p. 162). Las actividades salen después (Definir las Actividades, 6.2).
 * Estándar v3 + formato «Felicidades»: problema → partes → tropiezo (falta / sobra) → «Felicidades» → para qué sirve.
 */
import { AbsoluteFill } from "remotion";
import { TINTA, CREMA, MANGO, Sombra } from "../../comun/base.jsx";
import { crearTiempo, clamp01, lerp, sale, rampa, rebote, pulso } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.15, 0.2, 0.15, 0.15, RETO_S + 0.4, 0.25, 0.15, 0.15, 0.4, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  quiere: W(1, "carrito", 0.2), grande: W(1, "grande", 0.6), agarrar: W(1, "agarrarlo.", 0.9),
  partes: W(2, "partes", 0.2), c1: W(2, "carrito,", 0.6), c2: W(2, "permiso", 0.8), c3: W(2, "menú.", 0.95),
  olvida: W(3, "olvida:", 0.3), dir: W(3, "dirección", 0.5), organizar: W(3, "Organizar", 0.75),
  partir: W(4, "partir.", 0.3), e1: W(4, "estructura,", 0.6), e2: W(4, "toldo", 0.8), e3: W(4, "vitrina.", 0.95),
  cuesta: W(5, "cuesta", 0.3), tarda: W(5, "tarda.", 0.5), paquete: W(5, "paquete", 0.8),
  trampa: W(6, "trampa.", 0.2),
  toldo: W(7, "toldo.", 0.05), entregables: W(7, "entregables;", 0.3), actividad: W(7, "actividad,", 0.55), cronograma: W(7, "cronograma.", 0.95),
  armar: W(8, "armar", 0.6), arriba: W(8, "arriba.", 0.9),
  falta: W(9, "falta", 0.1), hueco: W(9, "hueco.", 0.35), si2: W(9, "Si", 0.45, 1), neon: W(9, "neón", 0.7), sobra: W(9, "sobra.", 0.95),
  ni: W(10, "Ni", 0.05), cien: W(10, "cien", 0.8),
  feli: W(11, "Felicidades:", 0.05), edt: W(11, "EDT.", 0.95),
  sirve: W(12, "sirve?", 0.15), estimar: W(12, "estimar,", 0.55), programar: W(12, "programar", 0.7), controlar: W(12, "controlar", 0.85),
  ahora: W(13, "Ahora", 0.05), tu: W(13, "tu", 0.5), paquetes: W(13, "paquetes", 0.85),
};
const RETO = { t0: E(6) + 0.2, a: "el toldo", b: "coser el toldo", gana: "a", y: 360, pregunta: "¿Qué va en la EDT?" };
const GOLPES = [
  { t: 0.12, f: 0.8 }, { t: M.partes, f: 0.7 }, { t: M.dir + 0.25, f: 0.5 }, { t: M.partir + 0.2, f: 0.5 },
  { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.falta + 0.3, f: 0.6 }, { t: M.cien, f: 0.7 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 1 },
];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "arbol", desde: 0 },
  { tipo: "cien", desde: S(8) - 0.35, entra: "barrido" },
  { tipo: "felicidades", desde: S(11) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(13) - 0.3, entra: "zoom" },
];

/* ── Cajón de madera con peso: cae (p 0→1), aplasta al tocar, rebota; sombra en el piso o en la pared ── */
const caida = (p, alto) => {
  if (p <= 0) return { dy: -alto, sq: 0 };
  if (p < 0.55) { const q = p / 0.55; return { dy: -alto * (1 - q * q), sq: 0 }; }
  const r = (p - 0.55) / 0.45;
  return { dy: -Math.abs(Math.sin(r * Math.PI * 1.5)) * alto * 0.06 * (1 - r), sq: 0.16 * Math.exp(-r * 6) * Math.cos(r * 9) };
};
function Cajon({ x, y, w, h, txt, cod, p = 1, alto = 900, tam = 44, color = "#D9A86C", sello = 0, op = 1, giro = 0, brillo = 0, marca = null, piso = null, etiquetas = null }) {
  if (p <= 0 || op <= 0) return null;
  const { dy, sq } = caida(p, alto);
  const enAire = clamp01(-dy / 400);
  return (
    <>
      {piso !== null && <Sombra x={x} y={piso} w={w * (1.05 - 0.45 * enAire)} op={0.3 * (1 - 0.6 * enAire)} />}
      <div style={{ position: "absolute", left: x - w / 2, top: y + dy, width: w, height: h, opacity: op, transformOrigin: "50% 100%", transform: `rotate(${giro}deg) scale(${1 + sq * 0.6}, ${1 - sq})` }}>
        <div style={{ position: "absolute", inset: 0, background: color, border: `8px solid ${TINTA}`, borderRadius: 14,
          boxShadow: `${marca ? `0 0 0 10px ${marca}, ` : ""}${piso === null ? "18px 26px 0 rgba(60,35,15,.22), " : ""}inset 0 -14px 0 rgba(120,70,30,.25)${brillo ? `, 0 0 ${60 * brillo}px ${20 * brillo}px rgba(255,214,120,${0.75 * brillo})` : ""}` }} />
        {[0.33, 0.66].map((f) => <div key={f} style={{ position: "absolute", left: 8, right: 8, top: h * f, height: 6, background: "rgba(110,65,30,.35)" }} />)}
        <div style={{ position: "absolute", left: 12, top: 12, width: 18, height: 18, borderRadius: 9, background: "#7A5638" }} />
        <div style={{ position: "absolute", right: 12, top: 12, width: 18, height: 18, borderRadius: 9, background: "#7A5638" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 14px",
          fontFamily: "Sora", fontWeight: 800, fontSize: tam, lineHeight: 1.08, color: TINTA }}>{txt}</div>
        {cod && sello > 0 && (
          <div style={{ position: "absolute", left: -16, top: -26, padding: "2px 14px 6px", background: "rgba(255,250,240,.92)", border: `6px solid ${ROJO3}`, borderRadius: 12,
            fontFamily: "Sora", fontWeight: 800, fontSize: Math.max(30, tam * 0.8), color: ROJO3, transform: `rotate(-8deg) scale(${lerp(1.9, 1, sale(sello))})`, opacity: Math.min(1, sello * 3) }}>{cod}</div>
        )}
        {etiquetas}
      </div>
    </>
  );
}

/* polvo que sale por los lados cuando algo pesado toca el piso (acción secundaria) */
function Polvo({ x, y, w, t, t0 }) {
  const p = rampa(t, t0, 0.9);
  if (p <= 0 || p >= 1) return null;
  return (<>{[-1, 1].map((l) => [0, 1, 2].map((k) => (
    <div key={l + "-" + k} style={{ position: "absolute", left: x + l * (w / 2 + sale(p) * (90 + k * 60)) - 40, top: y - 50 - k * 22 - sale(p) * 40 * (k + 1) * 0.5, width: 80 + k * 20, height: 80 + k * 20,
      borderRadius: "50%", background: "rgba(235,215,185,.85)", opacity: (1 - p) * 0.9, transform: `scale(${0.4 + sale(p)})`, filter: "blur(2px)" }} />
  )))}</>);
}

/* cuerda entre dos puntos (del fondo del padre a la tapa del hijo) */
function Cuerda({ x1, y1, x2, y2, p = 1, color = "#7A5638" }) {
  if (p <= 0) return null;
  const xm = lerp(x1, x2, p), ym = lerp(y1, y2, p);
  return (
    <svg width="1080" height="1935" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M ${x1} ${y1} C ${x1} ${(y1 + ym) / 2 + 20}, ${xm} ${(y1 + ym) / 2 - 10}, ${xm} ${ym}`} stroke={TINTA} strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d={`M ${x1} ${y1} C ${x1} ${(y1 + ym) / 2 + 20}, ${xm} ${(y1 + ym) / 2 - 10}, ${xm} ${ym}`} stroke={color} strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="14 8" />
    </svg>
  );
}

/* etiqueta colgante de costo y duración (lo que define al paquete de trabajo) */
const Colgante = ({ ic, p, lado }) => p <= 0 ? null : (
  <div style={{ position: "absolute", [lado]: 8, bottom: -58, width: 74, height: 74, borderRadius: 18, background: CREMA, border: `6px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 40, transformOrigin: "50% -30px", transform: `rotate(${(lado === "left" ? -1 : 1) * 14 * Math.exp(-3 * p) * Math.cos(p * 14)}deg) scale(${rebote(Math.min(1, p * 1.5))})`, boxShadow: "0 6px 0 rgba(30,18,10,.25)" }}>{ic}</div>
);

/* ── El árbol (EDT) ── */
const RAIZ = { x: 540, y: 230, w: 470, h: 160 };
const N1 = [
  { k: "carrito", txt: "Carrito", x: 150, cod: "1.1" },
  { k: "permiso", txt: "Permiso", x: 390, cod: "1.2" },
  { k: "menu", txt: "Menú", x: 630, cod: "1.3" },
  { k: "dir", txt: "Dirección del proyecto", x: 875, cod: "1.4", tam: 30 },
];
const Y1 = 560, W1 = 220, H1 = 150;
const N2 = [
  { txt: "Estructura", x: 115, cod: "1.1.1", tam: 30 },
  { txt: "Toldo", x: 325, cod: "1.1.2" },
  { txt: "Vitrina", x: 535, cod: "1.1.3" },
];
const Y2 = 880, W2 = 196, H2 = 132;

function Arbol({ t, fijo = false, brillo = 0, resaltaToldo = 0, iconos = 0 }) {
  const ver = (t0) => (fijo ? 1 : rampa(t, t0, 0.6));
  const c1 = [M.c1, M.c2, M.c3, M.dir];
  const c2 = [M.e1, M.e2, M.e3];
  const pSello = () => 0;
  const pPaq = fijo ? 1 : rampa(t, M.paquete - 0.25, 0.35);
  return (
    <>
      {N1.map((n, i) => <Cuerda key={"r" + i} x1={RAIZ.x + (n.x - RAIZ.x) * 0.25} y1={RAIZ.y + RAIZ.h} x2={n.x} y2={Y1} p={ver(c1[i] - 0.45)} />)}
      {N2.map((n, i) => <Cuerda key={"s" + i} x1={N1[0].x + (n.x - N1[0].x) * 0.2} y1={Y1 + H1} x2={n.x} y2={Y2} p={ver(c2[i] - 0.45)} />)}
      {N2.map((n, i) => (
        <Cajon key={n.txt} x={n.x} y={Y2} w={W2} h={H2} txt={n.txt} cod={n.cod} tam={n.tam || 36} p={fijo ? 1 : rampa(t, c2[i] - 0.3, 0.55)} alto={Y2 - Y1} color="#CF9A5C"
          sello={pSello(5 + i)} brillo={brillo} marca={pPaq > 0 ? `rgba(245,184,46,${pPaq})` : i === 1 && resaltaToldo > 0 ? `rgba(47,163,107,${resaltaToldo})` : null}
          etiquetas={<><Colgante ic="💲" lado="left" p={fijo ? (iconos ? 1 : 0) : rampa(t, M.cuesta - 0.1 + i * 0.08, 0.6)} /><Colgante ic="⏱️" lado="right" p={fijo ? (iconos ? 1 : 0) : rampa(t, M.tarda - 0.1 + i * 0.08, 0.6)} /></>} />
      ))}
      {N1.map((n, i) => (
        <Cajon key={n.k} x={n.x} y={Y1} w={W1} h={H1} txt={n.txt} cod={n.cod} tam={n.tam || 40} p={fijo ? 1 : rampa(t, c1[i] - 0.3, 0.55)} alto={Y1 - RAIZ.y}
          color={i === 3 ? "#E8C07F" : "#D9A86C"} sello={pSello(1 + i)} brillo={brillo} marca={i > 0 && pPaq > 0 ? `rgba(245,184,46,${pPaq})` : null}
          etiquetas={i > 0 ? <><Colgante ic="💲" lado="left" p={fijo ? (iconos ? 1 : 0) : rampa(t, M.cuesta + 0.25 + i * 0.08, 0.6)} /><Colgante ic="⏱️" lado="right" p={fijo ? (iconos ? 1 : 0) : rampa(t, M.tarda + 0.25 + i * 0.08, 0.6)} /></> : null} />
      ))}
      <Cajon {...RAIZ} txt="Carrito de comidas" cod="1" tam={50} p={1} sello={pSello(0)} brillo={brillo} />
    </>
  );
}

/* serrucho que corta (icono grande que va y viene) */
function Serrucho({ x, y, t, t0, d = 0.9 }) {
  const p = rampa(t, t0 - 0.2, d + 0.3);
  if (p <= 0 || p >= 1) return null;
  const ir = Math.sin((t - t0) * 26) * 40;
  return <div style={{ position: "absolute", left: x + ir, top: y, fontSize: 150, transform: `rotate(-30deg) scale(${rebote(Math.min(1, p * 4))})`, opacity: Math.min(1, (1 - p) * 6), filter: "drop-shadow(10px 14px 0 rgba(30,18,10,.3))" }}>🪚</div>;
}

/* ═════ 1–8 · El taller: el problema, partir, partir otra vez, paquetes, códigos, la trampa ═════ */
function Taller({ t }) {
  const g = im(t);
  /* el cajón gigante del inicio que se encoge hasta volverse la raíz del árbol */
  const pR = sale(rampa(t, M.partes - 0.05, 0.7));
  const gig = { x: 420, y: 660, w: 600, h: 840 };
  const R = { x: lerp(gig.x, RAIZ.x, pR), y: lerp(gig.y, RAIZ.y, pR), w: lerp(gig.w, RAIZ.w, pR), h: lerp(gig.h, RAIZ.h, pR) };
  const enGancho = pR < 1;
  const cam = mover(t, { s: 1.15, x: 600, y: 1090 }, [
    { a: 0.5, b: 1.6, s: 1.08, x: 600, y: 1050 },
    { a: M.grande - 0.3, b: M.grande + 0.3, s: 1.3, x: 820, y: 1180 },
    { a: M.agarrar - 0.1, b: M.agarrar + 0.5, s: 1.1, x: 600, y: 1050 },
    { a: M.partes - 0.1, b: M.partes + 0.7, s: 1.0, x: 540, y: 968 },
    { a: M.dir - 0.3, b: M.dir + 0.3, s: 1.04, x: 560, y: 900 },
    { a: M.organizar + 0.3, b: S(4), s: 1.0, x: 540, y: 968 },
    { a: M.partir - 0.3, b: M.partir + 0.3, s: 1.04, x: 520, y: 960 },
    { a: M.e3 + 0.2, b: S(5), s: 1.03, x: 530, y: 990 },
    { a: S(6) - 0.2, b: S(6) + 0.5, s: 1.0, x: 540, y: 968 },
  ]);
  const tReto = t > RETO.t0 - 1 && t < M.toldo + 0.3;
  const cara = t < M.partes ? "triste" : t > M.olvida - 0.2 && t < M.dir ? "triste" : t > M.paquete - 0.2 && t < E(5) ? "estrellas" : t > M.toldo ? "guino" : "feliz";
  /* la tarjeta «coser el toldo» se va al cronograma */
  const pAct = rampa(t, M.actividad - 0.1, 0.7);
  const pCron = rampa(t, M.cronograma - 0.5, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {enGancho ? (
        <Cajon {...R} txt={<span>CARRITO<br />DE COMIDAS</span>} tam={lerp(86, 50, pR)} p={0.45 + 0.55 * rampa(t, 0, 0.16)} alto={1400} piso={pR > 0 ? null : 1500} color="#D9A86C"
          giro={pR > 0 ? 0 : -1.2 * pulso(t, M.grande - 0.2, 1.4) * Math.sin(t * 20)} />
      ) : (
        <Arbol t={t} resaltaToldo={rampa(t, M.toldo - 0.1, 0.3) * (1 - rampa(t, E(7), 0.4))} />
      )}
      <Polvo x={420} y={1500} w={600} t={t} t0={0.07} />
      {/* el corte: una grieta de luz cuando lo partes */}
      {pulso(t, M.partes - 0.1, 0.5) > 0 && <div style={{ position: "absolute", left: 455, top: 600, width: 30, height: 900, background: `rgba(255,240,200,${pulso(t, M.partes - 0.1, 0.5)})`, boxShadow: "0 0 60px 30px rgba(255,220,150,.7)", transform: "skewX(-6deg)" }} />}
      <Serrucho x={60} y={540} t={t} t0={M.partir - 0.15} />
      <Rotulo x={330} y={1110} txt="paquetes de trabajo" p={rampa(t, M.paquete - 0.2, 0.35) * (1 - rampa(t, S(6) - 0.2, 0.3))} tam={46} fondo="#FFF0C8" giro={-2} />
      {/* la actividad se va al cronograma, más adelante */}
      {pAct > 0 && pAct < 1 && <div style={{ position: "absolute", left: lerp(540, 900, sale(pAct)) - 160, top: lerp(1050, 420, sale(pAct)) - 260 * Math.sin(Math.PI * pAct), width: 320, transform: `rotate(${8 * pAct}deg) scale(${1 - 0.5 * pAct})`, opacity: 1 - pAct * 0.8,
        background: "#DDE3FF", border: `7px solid ${TINTA}`, borderRadius: 22, padding: "10px 12px 14px", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, textAlign: "center" }}>coser el toldo</div>}
      {pCron > 0 && t < E(7) + 0.6 && (
        <div style={{ position: "absolute", left: 790, top: 330, width: 230, transform: `scale(${rebote(Math.min(1, pCron))})`, opacity: 1 - rampa(t, E(7) + 0.2, 0.4),
          background: CREMA, border: `7px solid ${TINTA}`, borderRadius: 22, padding: "8px 8px 12px", textAlign: "center", boxShadow: "0 10px 0 rgba(30,18,10,.25)" }}>
          <div style={{ fontSize: 70, lineHeight: 1.1 }}>📅</div>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: TINTA }}>cronograma</div>
          <div style={{ fontFamily: "Inter", fontWeight: 700, fontSize: 24, color: "#5A4A3E" }}>(después)</div>
        </div>
      )}
      <Rotulo x={335} y={Y2 - 70} txt="entregable ✓" p={rampa(t, M.entregables - 0.2, 0.3) * (1 - rampa(t, E(7), 0.3))} tam={36} fondo="#DDF5E6" giro={-3} />
      <Actor esp="hamster-gorra" x={enGancho ? 905 : tReto ? 940 : 875} y={1540} t={t} alto={enGancho ? 520 : 470} cara={cara} semilla={7}
        ladeo={enGancho ? -10 - 4 * Math.sin(t * 9) * pulso(t, M.grande - 0.3, 1.6) : 0} aplasta={enGancho ? 0.05 * Math.max(0, Math.sin(t * 9)) * pulso(t, M.grande - 0.3, 1.6) : 0}
        bi={enGancho ? -70 : -60 * pulso(t, M.partes - 0.2, 0.8) - 60 * pulso(t, M.partir - 0.2, 0.9) + [M.c1, M.c2, M.c3, M.e1, M.e2, M.e3].reduce((a, x) => a + 25 * pulso(t, x - 0.5, 0.2) - 55 * pulso(t, x - 0.3, 0.5), 0)}
        bd={enGancho ? -70 : -40 * pulso(t, M.dir, 1)}
        salto={30 * pulso(t, M.paquete, 0.5) + 20 * pulso(t, M.toldo, 0.4)} />
    </EscenaV3>
  );
}

/* ═════ 9–11 · Ni falta ni sobra: las piezas arman justo la caja de arriba ═════ */
const CX = 540, CY = 260, CL = 620; /* el molde de la caja de arriba (cuadrado) */
const CUAD = [
  { txt: "Carrito", dx: 0, dy: 0 }, { txt: "Permiso", dx: 1, dy: 0 },
  { txt: "Menú", dx: 0, dy: 1 }, { txt: "Dirección del proyecto", dx: 1, dy: 1, tam: 38 },
];
function Cien({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 960 }, [
    { a: M.falta - 0.2, b: M.falta + 0.4, s: 1.05, x: 590, y: 880 },
    { a: M.si2 - 0.2, b: M.si2 + 0.4, s: 1.05, x: 620, y: 860 },
    { a: S(10) - 0.2, b: S(10) + 0.6, s: 1.0, x: 540, y: 900 },
  ]);
  const verde = rampa(t, M.ni - 0.1, 0.4);
  const falta = rampa(t, M.falta - 0.1, 0.35) * (1 - rampa(t, M.si2 - 0.35, 0.35));
  const pNeon = rampa(t, M.neon - 0.35, 0.3);
  const fuera = rampa(t, M.sobra + 0.05, 0.6);
  const parpadeo = t > M.neon - 0.35 && t < M.neon + 0.4 ? (Math.sin(t * 60) > 0 ? 1 : 0.35) : 1;
  const half = CL / 2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* el molde: el contorno de «Carrito de comidas» */}
      <div style={{ position: "absolute", left: CX - half - 14, top: CY - 14, width: CL + 28, height: CL + 28, borderRadius: 26,
        border: `12px dashed ${verde > 0 ? `rgba(47,163,107,${0.5 + 0.5 * verde})` : falta > 0 ? `rgba(229,72,77,${0.6 + 0.4 * Math.abs(Math.sin(t * 8))})` : "rgba(42,30,23,.55)"}`,
        background: "rgba(42,30,23,.10)", boxShadow: verde > 0 ? `0 0 ${70 * verde}px ${20 * verde}px rgba(47,163,107,.45)` : "none" }} />
      <Rotulo x={CX} y={CY - 70} txt="1 · Carrito de comidas" p={1} tam={44} />
      {CUAD.map((c, i) => {
        const llega = sale(rampa(t, M.armar - 0.45 + i * 0.18, 0.5));
        const sx = [140, 330, 520, 700][i], sy = 1200 + (i % 2) * 30;
        let x = lerp(sx, CX - half / 2 + c.dx * half, llega), y = lerp(sy, CY + c.dy * half, llega) - 220 * Math.sin(Math.PI * llega);
        let giro = (1 - llega) * (i % 2 ? 14 : -12);
        if (i === 1 && falta > 0) { y += falta * 1050; giro += falta * 18; }
        return <Cajon key={i} x={x} y={y + 6} w={half - 12} h={half - 12} txt={c.txt} tam={c.tam || 46} p={1} alto={0} color={i === 3 ? "#E8C07F" : "#D9A86C"}
          marca={verde > 0 ? `rgba(47,163,107,${verde})` : null} />;
      })}
      {falta > 0.3 && <Cifra x={CX + half / 2} y={CY + half / 2} txt="?" p={falta} tam={190} color={ROJO3} />}
      {/* el letrero de neón que nadie pidió: no cabe en el molde */}
      {pNeon > 0 && fuera < 1 && (
        <div style={{ position: "absolute", left: lerp(CX + half - 60, 1300, sale(fuera)), top: CY + 230 - 300 * fuera, transform: `rotate(${12 + 40 * fuera}deg) scale(${rebote(Math.min(1, pNeon))})`,
          padding: "16px 26px", borderRadius: 18, background: "#2B1F3A", border: `8px solid ${TINTA}`, boxShadow: "0 0 0 6px #FF4FD8, 0 0 50px 14px rgba(255,79,216,.6)" }}>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 58, color: "#FFC4F2", textShadow: "0 0 18px #FF4FD8, 0 0 36px #FF4FD8", opacity: parpadeo, whiteSpace: "nowrap" }}>NEÓN ★</div>
          {t > M.sobra - 0.3 && <div style={{ position: "absolute", left: -20, top: -50, fontSize: 120, transform: `scale(${rebote(rampa(t, M.sobra - 0.3, 0.3))})` }}>❌</div>}
        </div>
      )}
      <Rotulo x={CX + half / 2} y={CY + half / 2 + 110} txt="falta" p={rampa(t, M.hueco - 0.3, 0.3) * (1 - rampa(t, M.si2 - 0.35, 0.3))} tam={50} fondo="#FFE1D8" giro={3} />
      <Rotulo x={880} y={CY - 10} txt="sobra" p={rampa(t, M.sobra - 0.3, 0.3) * (1 - rampa(t, M.sobra + 0.5, 0.3))} tam={50} fondo="#FFE1D8" giro={-3} />
      <Cifra x={CX} y={CY + CL + 140} txt="100 %" p={rampa(t, M.cien - 0.25, 0.35)} tam={150} color={VERDE3} />
      <Actor esp="hamster-gorra" x={880} y={1540} t={t} alto={420} semilla={7}
        cara={falta > 0.2 || (t > M.neon && t < M.sobra) ? "triste" : verde > 0 ? "feliz" : "tranquila"} bi={-60 * pulso(t, M.armar - 0.5, 1.2)} salto={36 * pulso(t, M.cien, 0.5)} />
    </EscenaV3>
  );
}

/* ═════ 12–13 · Felicidades: has creado la EDT. ¿Para qué te sirve? ═════ */
function Felicidades({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.12, x: 540, y: 900 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.96, x: 540, y: 960 }, { a: S(12) - 0.2, b: S(12) + 0.6, s: 1.0, x: 540, y: 960 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const pE = rampa(t, M.feli + 0.15, 0.4) * (1 - rampa(t, S(12) - 0.3, 0.4));
  const usos = [["💲", "estimar", M.estimar], ["📅", "programar", M.programar], ["✔️", "controlar", M.controlar]];
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: -200, top: -100, width: 1480, height: 1400, background: `radial-gradient(ellipse 50% 45% at 50% 40%, rgba(255,214,120,${0.55 * luz}) 0%, rgba(255,214,120,0) 70%)` }} />
      <Arbol t={t} fijo brillo={luz * (0.6 + 0.4 * Math.sin(t * 3) ** 2)} iconos={1} />
      <Cifra x={400} y={1160} txt="EDT" p={pE} tam={230} color={MANGO} />
      <Rotulo x={420} y={1330} txt="estructura de desglose del trabajo" p={pE} tam={38} fondo="#FFF0C8" />
      {usos.map(([ic, txt, t0], k) => (
        <Rotulo key={txt} x={300} y={1110 + k * 100} txt={`${ic} ${txt}`} p={rampa(t, t0 - 0.25, 0.3)} tam={40} fondo={["#FFF0C8", "#DDE3FF", "#DDF5E6"][k]} giro={[-3, 2, -2][k]} />
      ))}
      <Actor esp="hamster-gorra" x={880} y={1540} t={t} alto={480} semilla={7} cara={t < S(12) ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)} bi={-90 * luz * (t < S(12) ? 1 : 0)} bd={-90 * luz * (t < S(12) ? 1 : 0) - 50 * pulso(t, M.sirve, 1)} />
    </EscenaV3>
  );
}

/* ═════ 13 · Ahora tú (y el bucle: vuelve el cajón gigante) ═════ */
function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 600, y: 1050 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.15, x: 600, y: 1090 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <Cajon x={420} y={660} w={600} h={840} txt={<span>TU<br />PROYECTO</span>} tam={96} p={rampa(t, M.ahora + 0.1, 0.3)} alto={1400} piso={1500} />
      <Polvo x={420} y={1500} w={600} t={t} t0={M.ahora + 0.1 + 0.3 * 0.55} />
      <Actor esp="hamster-gorra" x={905} y={1540} t={t} alto={520} semilla={7} cara="guino" bd={-80 * pulso(t, M.tu - 0.3, 1.2)} bi={-60} salto={24 * pulso(t, M.paquetes, 0.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "arbol") return <Taller t={t} />;
  if (p.tipo === "cien") return <Cien t={t} />;
  if (p.tipo === "felicidades") return <Felicidades t={t} />;
  return <Cierre t={t} />;
};

/* efectos reales (ElevenLabs Sound Effects → public/sfx/el-*.wav); los de antes, solo para el reto */
const [SFX, fx] = hazSfx();
fx(0.02, "el-caja-pesada", 0.6); fx(M.grande - 0.3, "el-esfuerzo-crujido", 0.4);
fx(M.partes - 0.25, "el-serrucho", 0.4); fx(M.partes + 0.2, "el-whoosh", 0.3);
[M.c1, M.c2, M.c3].forEach((x) => fx(x - 0.3 + 0.32, "el-bloque-cae", 0.42)); fx(M.dir - 0.3 + 0.32, "el-bloque-cae", 0.5);
fx(M.partir - 0.3, "el-serrucho", 0.4); [M.e1, M.e2, M.e3].forEach((x) => fx(x - 0.3 + 0.3, "el-bloque-cae", 0.38));
fx(M.cuesta - 0.1, "pop-suave", 0.35); fx(M.tarda - 0.1, "pop-suave", 0.35); fx(M.paquete - 0.25, "el-correcto", 0.3);
sfxReto(fx, RETO.t0);
fx(M.actividad - 0.1, "el-whoosh", 0.3); fx(M.cronograma - 0.5, "el-papel", 0.3);
fx(S(8) - 0.35, "el-whoosh", 0.3); [0, 1, 2, 3].forEach((i) => fx(M.armar - 0.45 + i * 0.18 + 0.45, "el-encaje", 0.35));
fx(M.falta - 0.1, "el-hueco", 0.45); fx(M.si2 - 0.35, "el-encaje", 0.35); fx(M.neon - 0.35, "el-neon", 0.4); fx(M.sobra + 0.05, "el-whoosh", 0.3);
fx(M.cien - 0.25, "el-correcto", 0.35);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
fx(M.estimar - 0.25, "pop-suave", 0.3); fx(M.programar - 0.25, "pop-suave", 0.3); fx(M.controlar - 0.25, "pop-suave", 0.3);
fx(S(13) - 0.3, "el-whoosh", 0.3); fx(M.ahora + 0.25, "el-caja-pesada", 0.55);

const CLAVE = /^(EDT\.?|paquete|trabajo\.?|cien|Felicidades:?|entregables;?|actividad,?|alcance\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP26F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp26f-edt.mp3", golpes: GOLPES, reto: RETO });
