/*
 * Toby en «Cuaderno vivo» (Nino, 3-dic-2026): el perro de planck dibujado a lápiz, por partes.
 *
 * El mismo Toby del elenco (dorado, orejas caídas café, hocico y pecho crema, nariz negra,
 * ojos grandes cafés; ver public/mascotas/origen-gemini/perro-modelo-v2.webp), pasado a trazo
 * de grafito y lápiz de color para que se pueda DIBUJAR en pantalla y moverse por articulaciones.
 *
 * El elenco que pide el encargo «Miku 1.0»:
 *   - cuerpo por partes: cabeza, 2 orejas (giran desde su base), torso, pecho, 2 brazos
 *     (hombro + codo + mano), 2 piernas (cadera + rodilla + pie), cola (gira desde su base).
 *   - 12 poses (POSES), 8 expresiones (CARAS), 6 bocas (BOCAS) + sincronía de labios (bocaDe).
 * Todo es vector: no hace falta Gemini para ninguna parte.
 *
 * Carácter (Mateo, 1-dic: «nada infantil»): pícaro, no tierno. Sin brillos de estrella, sin
 * corazones, sin rubor. La pícara es la cara por defecto.
 *
 * Convención de ángulos de la pose (grados):
 *   brazos bI/bD: 0 = cuelga, 90 = horizontal hacia afuera, 180 = arriba, negativo = cruza el cuerpo.
 *   codos cI/cD: cuánto dobla el antebrazo respecto al brazo (mismo sentido).
 *   piernas pI/pD (0 = recta, + = abierta) y rodillas rI/rD (+ = la rodilla sale hacia afuera).
 *   lean = inclinación del torso, cabeza = inclinación extra de la cabeza, cola = vaivén.
 *   y = altura de la cadera (negativo = sube, positivo = se agacha). sx/sy = squash & stretch.
 */
import { clamp01 } from "./puente-motor.js";
import { FormaViva, TuboViva, Trazo, GRAFITO, hierve } from "./trazo.jsx";

export const PIEL_AMIGO = { dorado: "#9DAACB", cafe: "#55618A", crema: "#EEF1F8", nariz: "#26211F", ojo: "#2A2440", lengua: "#E07A6A", boca: "#4A2B3A" };
export const PIEL = { dorado: "#E8A452", cafe: "#A8662E", crema: "#F7E2BD", nariz: "#26211F", ojo: "#3A2214", lengua: "#E07A6A", boca: "#5B2B26" };

/* ───────────── 12 poses ───────────── */
const BASE = { x: 0, y: 0, lean: 0, cabeza: 0, bI: 18, cI: 8, bD: 18, cD: 8, pI: 6, rI: 0, pD: 6, rD: 0, cola: 0, sx: 1, sy: 1, orejas: 0 };
export const POSES = {
  parado: { ...BASE },
  saluda: { ...BASE, bD: 150, cD: 25, cabeza: 6, lean: -3 },
  senala: { ...BASE, bD: 96, cD: -4, lean: 5, cabeza: 4, bI: 20, cI: 30 },
  piensa: { ...BASE, bD: -22, cD: -128, cabeza: -9, lean: -2, bI: 8, cI: 72 },
  celebra: { ...BASE, bI: 158, cI: 12, bD: 158, cD: 12, y: -14, cabeza: 0, sy: 1.04, sx: 0.97, cola: 18 },
  hombros: { ...BASE, bI: 58, cI: -78, bD: 58, cD: -78, cabeza: 9, y: 4, orejas: -6 },
  cruzado: { ...BASE, bI: -30, cI: -88, bD: -30, cD: -88, lean: -4, cabeza: -6 },
  sorpresa: { ...BASE, bI: 118, cI: 38, bD: 118, cD: 38, y: -10, lean: -6, orejas: 14, sy: 1.05, sx: 0.96 },
  escribe: { ...BASE, bD: 42, cD: -96, lean: 9, cabeza: 12, bI: 18, cI: 22 },
  muestra: { ...BASE, bI: 64, cI: -60, bD: 64, cD: -60, lean: 2, cabeza: 4 },
  agacha: { ...BASE, y: 26, pI: 26, rI: 34, pD: 26, rD: 34, lean: 6, bI: 34, cI: 18, bD: 34, cD: 18, sy: 0.9, sx: 1.08, orejas: -8 },
  salta: { ...BASE, y: -120, pI: 16, rI: 26, pD: 16, rD: 26, bI: 140, cI: 20, bD: 140, cD: 20, sy: 1.08, sx: 0.94, orejas: 22, cola: 25 },
};

/* ───────────── 8 expresiones ─────────────
   ojo: tipo (abierto | feliz | grande), parpado (0-1, cuánto tapa), incl (párpado ladeado: + = cae hacia afuera)
   ceja: [y interior, y exterior] (negativo = sube). mirada: [dx, dy] de las pupilas. boca: la de reposo. */
export const CARAS = {
  neutral: { ojoI: { tipo: "abierto", parpado: 0.12 }, ojoD: { tipo: "abierto", parpado: 0.12 }, cejaI: [0, 0], cejaD: [0, 0], mirada: [0, 0], boca: "cerrada", curva: 0.4 },
  picaro: { ojoI: { tipo: "abierto", parpado: 0.5, incl: -0.15 }, ojoD: { tipo: "abierto", parpado: 0.2 }, cejaI: [4, 6], cejaD: [-6, -18], mirada: [7, 0], boca: "ladeada" },
  feliz: { ojoI: { tipo: "feliz" }, ojoD: { tipo: "feliz" }, cejaI: [-8, -6], cejaD: [-8, -6], mirada: [0, 0], boca: "A", curva: 1 },
  sorpresa: { ojoI: { tipo: "grande", parpado: 0 }, ojoD: { tipo: "grande", parpado: 0 }, cejaI: [-20, -16], cejaD: [-20, -16], mirada: [0, -2], boca: "O" },
  preocupado: { ojoI: { tipo: "abierto", parpado: 0.25, incl: 0.35 }, ojoD: { tipo: "abierto", parpado: 0.25, incl: 0.35 }, cejaI: [-14, 4], cejaD: [-14, 4], mirada: [0, 5], boca: "M", curva: -0.3 },
  molesto: { ojoI: { tipo: "abierto", parpado: 0.45, incl: -0.4 }, ojoD: { tipo: "abierto", parpado: 0.45, incl: -0.4 }, cejaI: [12, -4], cejaD: [12, -4], mirada: [0, 2], boca: "cerrada", curva: -0.5 },
  triste: { ojoI: { tipo: "abierto", parpado: 0.35, incl: 0.5 }, ojoD: { tipo: "abierto", parpado: 0.35, incl: 0.5 }, cejaI: [-16, 6], cejaD: [-16, 6], mirada: [0, 8], boca: "cerrada", curva: -1 },
  piensa: { ojoI: { tipo: "abierto", parpado: 0.3 }, ojoD: { tipo: "abierto", parpado: 0.3 }, cejaI: [2, 0], cejaD: [-14, -16], mirada: [-8, -9], boca: "M", curva: 0 },
};
export const NOMBRES_CARAS = Object.keys(CARAS);

/* ───────────── 6 bocas ─────────────  (centradas en (0, 66) de la cabeza) */
export const BOCAS = ["cerrada", "ladeada", "A", "E", "O", "M"];
function boca(nombre, curva = 0.4) {
  switch (nombre) {
    case "ladeada": return { linea: "M-24 62 Q-2 74 22 56 M18 52 Q24 56 23 62" };
    case "A": return { hueco: "M-24 58 Q0 54 24 58 Q20 96 0 98 Q-20 96 -24 58 Z", lengua: "M-14 86 Q0 74 14 86 Q10 97 0 98 Q-10 97 -14 86 Z" };
    case "E": return { hueco: "M-30 60 Q0 54 30 60 Q22 80 0 81 Q-22 80 -30 60 Z", lengua: "M-14 74 Q0 68 14 74 Q8 81 0 81 Q-8 81 -14 74 Z" };
    case "O": return { hueco: "M0 58 Q15 58 15 74 Q15 90 0 90 Q-15 90 -15 74 Q-15 58 0 58 Z" };
    case "M": return { linea: "M-17 66 Q0 62 17 66" };
    default: return { linea: `M-22 62 Q0 ${62 + 14 * curva} 22 62` };
  }
}

/* Sincronía de labios: la vocal que suena elige la boca. palabras = [{ w, ini, fin }] en segundos de video. */
export function bocaDe(t, palabras, reposo = "cerrada") {
  const p = palabras.find((x) => t >= x.ini && t < x.fin);
  if (!p) return reposo;
  const letras = p.w.toLowerCase().normalize("NFD").replace(/[^a-zñ]/g, "");
  if (!letras) return reposo;
  const k = Math.min(letras.length - 1, Math.floor(((t - p.ini) / Math.max(0.05, p.fin - p.ini)) * letras.length));
  const c = letras[k];
  if ("a".includes(c)) return "A";
  if ("ei".includes(c)) return "E";
  if ("ou".includes(c)) return "O";
  if ("mbp".includes(c)) return "M";
  return k % 2 ? "E" : "M";
}

/* ───────────── geometría ───────────── */
const rad = (g) => (g * Math.PI) / 180;
const rota = ([x, y], g) => { const c = Math.cos(rad(g)), s = Math.sin(rad(g)); return [x * c - y * s, x * s + y * c]; };
const suma = (a, b) => [a[0] + b[0], a[1] + b[1]];
const f = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
/* dirección de un miembro: 0° = abajo; lado +1 a la derecha de la pantalla, -1 a la izquierda */
const dir = (g, lado) => [Math.sin(rad(g)) * lado, Math.cos(rad(g))];

/* contorno cerrado de un miembro de dos tramos A→B→C (forma de «manguera», puntas redondas) */
function miembro(A, B, C, r1, r2) {
  const u1 = [B[0] - A[0], B[1] - A[1]], u2 = [C[0] - B[0], C[1] - B[1]];
  const nrm = (u) => { const l = Math.hypot(u[0], u[1]) || 1; return [-u[1] / l, u[0] / l]; };
  const n1 = nrm(u1), n2 = nrm(u2), nb = nrm([u1[0] + u2[0], u1[1] + u2[1]]);
  const rm = (r1 + r2) / 2;
  const P = (o, n, r) => [o[0] + n[0] * r, o[1] + n[1] * r];
  return `M${f(P(A, n1, r1))} Q${f(P(B, nb, rm))} ${f(P(C, n2, r2))} A${r2} ${r2} 0 0 1 ${f(P(C, n2, -r2))} Q${f(P(B, nb, -rm))} ${f(P(A, n1, -r1))} A${r1} ${r1} 0 0 1 ${f(P(A, n1, r1))} Z`;
}
const circulo = (c, r) => elipse(c, r, r);
/* elipse con 4 curvas (sin arcos: así `mueve` la puede transformar punto a punto) */
const elipse = ([x, y], rx, ry) => { const k = 0.5523; return `M${x - rx} ${y} C${x - rx} ${y - ry * k} ${x - rx * k} ${y - ry} ${x} ${y - ry} C${x + rx * k} ${y - ry} ${x + rx} ${y - ry * k} ${x + rx} ${y} C${x + rx} ${y + ry * k} ${x + rx * k} ${y + ry} ${x} ${y + ry} C${x - rx * k} ${y + ry} ${x - rx} ${y + ry * k} ${x - rx} ${y} Z`; };
/* transforma una lista de comandos «M x y …» de coordenadas locales a mundo */
const mueve = (d, fn) => d.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, (_, a, b) => f(fn([+a, +b])));

const CABEZA = "M0 -118 C86 -120 142 -72 142 0 C142 70 82 112 0 112 C-82 112 -142 70 -142 0 C-142 -72 -86 -120 0 -118 Z";
const OREJA = "M-16 -12 C34 -32 76 18 64 112 C56 168 2 178 -14 132 C-30 92 -40 30 -16 -12 Z";
const TORSO = "M-64 -8 C-80 -72 -64 -142 0 -152 C64 -142 80 -72 64 -8 C52 18 -52 18 -64 -8 Z";
const PECHO = "M-32 -112 C-12 -128 12 -128 32 -112 C42 -62 30 -16 0 -10 C-30 -16 -42 -62 -32 -112 Z";
const COLA = "M0 -16 C52 -22 84 -62 74 -124 Q68 -138 58 -122 C56 -74 40 -34 0 12 Z";
const HOCICO = elipse([0, 50], 64, 44);
const NARIZ = "M-19 20 Q0 13 19 20 Q17 40 0 44 Q-17 40 -19 20 Z";

/*
 * <Toby> dentro de un <svg>. (x, y) = punto entre los pies, en el piso.
 * pose = objeto de POSES (o mezcla del motor). cara = nombre de CARAS.
 * boca = forzar una boca (si no, la de reposo de la cara). parpadea = cierra los ojos.
 * dibuja (0-1) = entrada dibujándose por partes. respira = escala del motor (vida()).
 */
export function Toby({ t, id = "toby", x, y, esc = 1, piel = PIEL, pose = POSES.parado, cara = "picaro", boca: bocaForzada, parpadea = false, dibuja = 1, respira = 1, mirada, espejo = false }) {
  const P = pose, C = CARAS[cara] || CARAS.neutral;
  const PIEL = piel; // otro personaje con el mismo cuerpo (p. ej. el amigo) solo cambia la paleta
  const lw = 7 / esc; // la línea mide lo mismo a cualquier escala
  /* orden de dibujo: cada parte entra en su tramo de `dibuja` */
  const parte = (k) => clamp01((dibuja - k * 0.075) / 0.4);
  const hip = [P.x, -130 + P.y];
  const T = (p) => suma(hip, rota(p, P.lean));
  const cuello = T([0, -150]);
  const giroCab = P.lean + P.cabeza;
  const H = (p) => suma(cuello, rota([p[0], p[1] - 100], giroCab));
  /* brazos */
  const brazo = (lado, b, c) => {
    const A = T([60 * lado, -108]);
    const B = suma(A, rota([dir(b, lado)[0] * 62, dir(b, lado)[1] * 62], P.lean));
    const Cc = suma(B, rota([dir(b + c, lado)[0] * 58, dir(b + c, lado)[1] * 58], P.lean));
    return { d: `M${f(A)} Q${f(B)} ${f(Cc)}`, mano: circulo(Cc, 21), A, B, C: Cc };
  };
  const pierna = (lado, p, r) => {
    const A = suma(hip, [30 * lado, -6]);
    const B = suma(A, [dir(p + r, lado)[0] * 66, dir(p + r, lado)[1] * 66]);
    const Cc = suma(B, [dir(p - r * 1.3, lado)[0] * 60, dir(p - r * 1.3, lado)[1] * 60]);
    return { d: `M${f(A)} Q${f(B)} ${f(Cc)}`, pie: elipse(suma(Cc, [10 * lado, 4]), 32, 18), A, B, C: Cc };
  };
  const bI = brazo(-1, P.bI, P.cI), bD = brazo(1, P.bD, P.cD);
  const pI = pierna(-1, P.pI, P.rI), pD = pierna(1, P.pD, P.rD);
  const torso = mueve(TORSO, T), pecho = mueve(PECHO, T);
  const cola = mueve(COLA, (p) => T(suma([56, -34], rota(p, P.cola))));
  const cabeza = mueve(CABEZA, H);
  const orejaI = mueve(OREJA, (p) => H(suma([-112, -64], rota([-p[0], p[1]], 22 - P.orejas))));
  const orejaD = mueve(OREJA, (p) => H(suma([112, -64], rota(p, -22 + P.orejas))));
  const hocico = mueve(HOCICO, H), nariz = mueve(NARIZ, H);
  const caja = (pts) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return [Math.min(...xs) - 30, Math.min(...ys) - 30, Math.max(...xs) - Math.min(...xs) + 60, Math.max(...ys) - Math.min(...ys) + 60]; };
  const cajaCab = caja([H([-150, -125]), H([150, -125]), H([-150, 115]), H([150, 115])]);
  const cajaCuerpo = caja([T([-80, -155]), T([80, -155]), T([-80, 20]), T([80, 20])]);
  const tv = (k, nombre, m, r, color) => <TuboViva key={nombre} t={t} id={`${id}-${nombre}`} d={m.d} caja={caja([m.A, m.B, m.C])} color={color} r={r} dibuja={parte(k)} ancho={lw} />;
  const fv = (k, nombre, d, cj, color, extra = {}) => <FormaViva key={nombre} t={t} id={`${id}-${nombre}`} d={d} caja={cj} color={color} dibuja={parte(k)} ancho={lw} {...extra} />;

  /* ── cara ── */
  const mir = mirada || C.mirada;
  const ojo = (lado, o) => {
    const c = H([55 * lado, -4]);
    const giro = giroCab;
    const tipo = parpadea ? "cerrado" : o.tipo;
    if (tipo === "feliz" || tipo === "cerrado") {
      const d = tipo === "feliz" ? "M-22 8 Q0 -20 22 8" : "M-22 2 Q0 12 22 2";
      return <Trazo key={"o" + lado} t={t} d={mueve(d, (p) => suma(c, rota(p, giro)))} ancho={lw * 1.25} />;
    }
    const g = tipo === "grande" ? 1.15 : 1;
    const rx = 22 * g, ry = 27 * g;
    const pc = suma(c, rota([mir[0] * 0.6, mir[1] * 0.6], giro));
    const lid = o.parpado ?? 0;
    const incl = (o.incl ?? 0) * lado;
    /* párpado: tapa desde arriba hasta `lid` de la altura, ladeado con `incl` */
    const yL = -ry + 2 * ry * lid;
    const parp = `M${-rx - 6} ${-ry - 10} L${rx + 6} ${-ry - 10} L${rx + 6} ${yL + incl * 14} Q0 ${yL + 3} ${-rx - 6} ${yL - incl * 14} Z`;
    const borde = `M${-rx - 4} ${yL - incl * 14 + 1} Q0 ${yL + 4} ${rx + 4} ${yL + incl * 14 + 1}`;
    const cid = `${id}-ojo${lado}`;
    return (
      <g key={"o" + lado} filter={hierve(t)}>
        <defs><clipPath id={cid}><path d={mueve(elipse([0, 0], rx + 1, ry + 1), (p) => suma(pc, rota(p, giro)))} /></clipPath></defs>
        <path d={mueve(elipse([0, 0], rx, ry), (p) => suma(pc, rota(p, giro)))} fill={PIEL.ojo} />
        <path d={mueve(elipse([-6 * g, -10 * g], 7.5 * g, 8.5 * g), (p) => suma(pc, rota(p, giro)))} fill="#fff" />
        <path d={mueve(elipse([7 * g, 9 * g], 3.2 * g, 3.2 * g), (p) => suma(pc, rota(p, giro)))} fill="#fff" opacity=".85" />
        {lid > 0.02 && (
          <g clipPath={`url(#${cid})`}>
            <path d={mueve(parp, (p) => suma(pc, rota(p, giro)))} fill={PIEL.dorado} />
          </g>
        )}
        <path d={mueve(elipse([0, 0], rx, ry), (p) => suma(pc, rota(p, giro)))} fill="none" stroke={GRAFITO} strokeWidth={lw * 0.65} />
        {lid > 0.02 && <path d={mueve(borde, (p) => suma(pc, rota(p, giro)))} fill="none" stroke={GRAFITO} strokeWidth={lw * 1.1} strokeLinecap="round" />}
      </g>
    );
  };
  const ceja = (lado, [yi, ye]) => {
    const a = H([22 * lado, -50 + yi]), b = H([80 * lado, -48 + ye]), m = H([51 * lado, -58 + (yi + ye) / 2]);
    return <Trazo key={"c" + lado} t={t} d={`M${f(a)} Q${f(m)} ${f(b)}`} ancho={lw * 1.3} />;
  };
  const bocaNombre = bocaForzada || C.boca;
  const B = boca(bocaNombre, C.curva ?? 0.4);
  const enCab = (d) => mueve(d, H);
  const filtro = mueve("M0 44 L0 54", H);
  const pCara = parte(8);

  return (
    <g transform={`translate(${x} ${y}) scale(${(espejo ? -1 : 1) * esc * P.sx * respira} ${esc * P.sy * (2 - respira)})`}>
      {/* sombra en el piso, rayada a lápiz (más chica cuando salta) */}
      <g opacity={clamp01(dibuja * 3) * (0.55 - Math.min(0.3, -P.y / 400))}>
        <path d={elipse([0, 4], 150 * (1 + Math.min(0, P.y) / 400), 22)} fill="url(#cv-rayado-fino)" />
        <path d={elipse([0, 4], 118 * (1 + Math.min(0, P.y) / 400), 15)} fill="rgba(40,30,20,.45)" filter="url(#cv-lapiz)" />
        <path d={elipse([0, 2], 70 * (1 + Math.min(0, P.y) / 300), 9)} fill="rgba(30,20,12,.5)" />
      </g>
      {fv(0, "cola", cola, caja([T([40, -180]), T([150, 20])]), PIEL.dorado)}
      {tv(1, "piernaI", pI, 22, PIEL.dorado)}
      {tv(1, "piernaD", pD, 22, PIEL.dorado)}
      {fv(1.5, "pieI", pI.pie, caja([suma(hip, [-140, 100]), suma(hip, [0, 160])]), PIEL.crema, { rayado: false })}
      {fv(1.5, "pieD", pD.pie, caja([suma(hip, [140, 100]), suma(hip, [0, 160])]), PIEL.crema, { rayado: false })}
      {fv(2, "torso", torso, cajaCuerpo, PIEL.dorado)}
      {fv(2.5, "pecho", pecho, cajaCuerpo, PIEL.crema, { rayado: false })}
      {fv(4, "cabeza", cabeza, cajaCab, PIEL.dorado)}
      {fv(5, "hocico", hocico, cajaCab, PIEL.crema, { rayado: false })}
      {fv(5.5, "orejaI", orejaI, caja([H([-190, -90]), H([-60, 120])]), PIEL.cafe)}
      {fv(5.5, "orejaD", orejaD, caja([H([190, -90]), H([60, 120])]), PIEL.cafe)}
      {tv(3, "brazoI", bI, 17, PIEL.dorado)}
      {tv(3, "brazoD", bD, 17, PIEL.dorado)}
      {fv(3.5, "manoI", bI.mano, caja([bI.C]), PIEL.crema, { rayado: false })}
      {fv(3.5, "manoD", bD.mano, caja([bD.C]), PIEL.crema, { rayado: false })}
      {pCara > 0 && (
        <g opacity={clamp01(pCara * 2)}>
          <path d={nariz} fill={PIEL.nariz} filter={hierve(t)} />
          <path d={enCab(elipse([-6, 24], 6, 3.5))} fill="#fff" opacity=".7" />
          <Trazo t={t} d={filtro} ancho={lw} />
          {B.hueco && <path d={enCab(B.hueco)} fill={PIEL.boca} stroke={GRAFITO} strokeWidth={lw} strokeLinejoin="round" filter={hierve(t)} />}
          {B.lengua && <path d={enCab(B.lengua)} fill={PIEL.lengua} filter={hierve(t)} />}
          {B.linea && <Trazo t={t} d={enCab(B.linea)} ancho={lw * 1.15} />}
          {ojo(-1, C.ojoI)}
          {ojo(1, C.ojoD)}
          {ceja(-1, C.cejaI)}
          {ceja(1, C.cejaD)}
        </g>
      )}
    </g>
  );
}
