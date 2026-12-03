/*
 * Las 7 especies del elenco, dibujadas por partes a partir de las hojas de modelo de
 * Gemini (public/mascotas/origen-gemini/*-modelo.webp): estilo chibi, contorno grueso,
 * colores planos, panza crema y ojos grandes con brillo. Son vectores: se ven nítidos a
 * cualquier tamaño y las DOS pieles (chibi y «Cuaderno vivo») dibujan las mismas formas.
 *
 * Cada especie devuelve piezas con su PIVOTE (articulación) en unidades del personaje
 * (1000 de alto, pies en y=0). Cada pieza gira desde su pivote, nunca desde su centro
 * ni desde el lienzo (regresión R-07: las orejas que se despegaban).
 *
 * Tipos de forma dentro de una pieza:
 *   base   → silueta: se dibuja con contorno por unión (todas las bases de la pieza
 *            se trazan primero y luego se rellenan, así no quedan líneas por dentro)
 *   marca  → manchas interiores (panza, hocico, oreja por dentro), sin contorno grueso
 *   linea  → solo trazo (dedos, pliegues, bigotes)
 */
import { elipse, cerrada, abierta, capsula, sobreElipse, espejo } from "./formas.js";

export const TINTA = "#231A14";

const PALETAS = {
  hamster: { pelo: "#E7B866", sombra: "#C9944A", crema: "#FBEBCB", rosa: "#F4A7A3", nariz: "#F08C92", ojo: "#4A2514" },
  zorro: { pelo: "#EC9249", sombra: "#C96E2C", crema: "#FBE9CF", rosa: "#F2B49B", nariz: "#4A2514", ojo: "#5A2C12", punta: "#7A3B1C" },
  conejo: { pelo: "#F1EFEA", sombra: "#D9D4CB", crema: "#FFFFFF", rosa: "#F4A9AC", nariz: "#F08C92", ojo: "#4A2514" },
  gato: { pelo: "#9DAFC2", sombra: "#7D90A5", crema: "#F6EEDF", rosa: "#F2A2A6", nariz: "#F08C92", ojo: "#4A2514", raya: "#7488A0" },
  huron: { pelo: "#F4E6C6", sombra: "#DCC9A2", crema: "#FFFBF1", rosa: "#F2B0AE", nariz: "#F08C92", ojo: "#3A1D0E", mascara: "#5A4438", oscuro: "#5A4438" },
  panda: { pelo: "#FBF7EE", sombra: "#E3DCCB", crema: "#FFFFFF", rosa: "#F7B5B8", nariz: "#2A2321", ojo: "#4A2514", negro: "#33302E" },
  perro: { pelo: "#E7A955", sombra: "#C2833A", crema: "#FBE6C3", rosa: "#F2A9A0", nariz: "#2A1A12", ojo: "#4A2514", oreja: "#B8702F" },
};

/* Proporciones comunes (chibi): cabeza grande, cuerpo de huevo, patas cortas. */
const P = {
  cuello: [0, -470], // pivote de la cabeza
  cadera: [0, -110], // pivote del cuerpo (inclinación)
  hombroI: [-150, -395], hombroD: [150, -395],
  caderaI: [-88, -120], caderaD: [88, -120],
};

/* ── cabezas ── */
function cabezaDe(esp) {
  switch (esp) {
    case "hamster": // cabeza ancha con mofletes
      return {
        cx: 0, cy: -690, rx: 290, ry: 235,
        base: [cerrada([[-150, -905], [0, -930], [150, -905], [255, -820], [300, -690], [300, -575], [235, -495], [110, -470], [0, -478], [-110, -470], [-235, -495], [-300, -575], [-300, -690], [-255, -820]])],
        marcas: [{ d: cerrada([[-290, -640], [-205, -700], [-95, -690], [0, -660], [95, -690], [205, -700], [290, -640], [285, -560], [225, -497], [110, -474], [0, -482], [-110, -474], [-225, -497], [-285, -560]]), color: "crema" }],
      };
    case "zorro":
      return {
        cx: 0, cy: -700, rx: 270, ry: 220,
        base: [cerrada([[-140, -900], [0, -918], [140, -900], [240, -815], [270, -700], [320, -600], [240, -560], [270, -505], [120, -478], [0, -472], [-120, -478], [-270, -505], [-240, -560], [-320, -600], [-270, -700], [-240, -815]])],
        marcas: [{ d: cerrada([[-300, -605], [-180, -650], [-60, -640], [0, -625], [60, -640], [180, -650], [300, -605], [240, -560], [262, -512], [120, -484], [0, -478], [-120, -484], [-262, -512], [-240, -560]]), color: "crema" }],
      };
    case "gato":
      return {
        cx: 0, cy: -700, rx: 285, ry: 220,
        base: [cerrada([[-150, -895], [0, -915], [150, -895], [255, -815], [290, -700], [300, -600], [245, -520], [120, -480], [0, -474], [-120, -480], [-245, -520], [-300, -600], [-290, -700], [-255, -815]])],
        marcas: [{ d: cerrada([[-250, -560], [-170, -630], [-70, -640], [0, -615], [70, -640], [170, -630], [250, -560], [200, -505], [100, -482], [0, -478], [-100, -482], [-200, -505]]), color: "crema" }],
        lineas: [abierta([[-60, -900], [-50, -860]]), abierta([[0, -910], [0, -868]]), abierta([[60, -900], [50, -860]])].map((d) => ({ d, color: "raya", ancho: 16 })),
      };
    case "conejo":
      return {
        cx: 0, cy: -700, rx: 250, ry: 215,
        base: [cerrada([[-130, -895], [0, -912], [130, -895], [225, -820], [255, -700], [245, -585], [190, -505], [90, -476], [0, -472], [-90, -476], [-190, -505], [-245, -585], [-255, -700], [-225, -820]])],
        marcas: [{ d: elipse(0, -560, 120, 70), color: "crema" }],
      };
    case "huron":
      return {
        cx: 0, cy: -700, rx: 270, ry: 210,
        base: [cerrada([[-140, -885], [0, -905], [140, -885], [245, -810], [275, -700], [265, -590], [200, -510], [95, -478], [0, -474], [-95, -478], [-200, -510], [-265, -590], [-275, -700], [-245, -810]])],
        marcas: [
          { d: cerrada([[-262, -735], [-170, -770], [-60, -720], [0, -690], [60, -720], [170, -770], [262, -735], [268, -640], [200, -610], [90, -640], [0, -640], [-90, -640], [-200, -610], [-268, -640]]), color: "mascara" },
          { d: elipse(0, -585, 105, 75), color: "crema" },
        ],
      };
    case "panda":
      return {
        cx: 0, cy: -695, rx: 290, ry: 235,
        base: [cerrada([[-150, -910], [0, -930], [150, -910], [262, -820], [295, -695], [285, -585], [220, -505], [105, -476], [0, -472], [-105, -476], [-220, -505], [-285, -585], [-295, -695], [-262, -820]])],
        marcas: [
          { d: cerrada([[-205, -745], [-150, -775], [-75, -740], [-55, -665], [-95, -620], [-170, -625], [-215, -680]]), color: "negro" },
          { d: cerrada([[205, -745], [150, -775], [75, -740], [55, -665], [95, -620], [170, -625], [215, -680]]), color: "negro" },
        ],
      };
    case "perro":
      return {
        cx: 0, cy: -700, rx: 270, ry: 225,
        base: [cerrada([[-140, -905], [0, -925], [140, -905], [240, -820], [275, -700], [270, -590], [210, -505], [100, -475], [0, -470], [-100, -475], [-210, -505], [-270, -590], [-275, -700], [-240, -820]])],
        marcas: [{ d: cerrada([[-150, -600], [-80, -650], [0, -660], [80, -650], [150, -600], [130, -520], [60, -488], [0, -484], [-60, -488], [-130, -520]]), color: "crema" }],
      };
    default:
      throw new Error(`Especie desconocida: ${esp}`);
  }
}

/* ── orejas: cada una con su pivote en la BASE, donde se une a la cabeza ── */
function orejasDe(esp) {
  const par = (pivI, baseI, dentroI, extra = {}) => ({
    I: { pivote: pivI, base: [baseI], marcas: dentroI ? [{ d: dentroI, color: extra.dentro || "rosa" }] : [], ...extra },
    // la derecha es la misma pieza dibujada en espejo (scale(-1,1)): nunca se recalcula a mano
    D: { pivote: pivI, base: [baseI], marcas: dentroI ? [{ d: dentroI, color: extra.dentro || "rosa" }] : [], ...extra, espejo: true },
  });
  switch (esp) {
    case "hamster":
      return par([-190, -860], elipse(-205, -900, 72, 66), elipse(-205, -900, 42, 38), { tope: 9 });
    case "zorro":
      return par([-175, -840], cerrada([[-255, -800], [-245, -930], [-215, -1045], [-150, -970], [-95, -870]]), cerrada([[-222, -840], [-215, -945], [-198, -1000], [-160, -950], [-130, -880]]), { dentro: "crema", punta: true, tope: 10 });
    case "gato":
      return par([-175, -840], cerrada([[-265, -790], [-255, -925], [-225, -1030], [-150, -960], [-95, -870]]), cerrada([[-235, -830], [-228, -935], [-212, -985], [-165, -945], [-130, -880]]), { tope: 10 });
    case "conejo":
      return par([-80, -880], cerrada([[-150, -870], [-165, -1050], [-140, -1220], [-95, -1250], [-55, -1210], [-45, -1050], [-35, -880]]), cerrada([[-125, -900], [-135, -1050], [-115, -1185], [-95, -1205], [-75, -1180], [-68, -1050], [-62, -900]]), { tope: 7, largo: true });
    case "huron":
      return par([-200, -830], elipse(-215, -860, 62, 58), elipse(-215, -860, 34, 30), { tope: 8 });
    case "panda":
      return par([-205, -860], elipse(-225, -895, 80, 74), null, { tope: 8, colorBase: "negro" });
    case "perro": // orejas caídas: el pivote está ARRIBA, donde cuelgan de la cabeza
      return par([-205, -860], cerrada([[-215, -880], [-300, -840], [-335, -720], [-320, -590], [-265, -560], [-230, -640], [-205, -760]]), null, { tope: 8, cuelga: true, colorBase: "oreja" });
    default: return null;
  }
}

/* ── colas: pivote en la base, detrás del cuerpo ── */
function colaDe(esp) {
  switch (esp) {
    case "hamster": return { pivote: [140, -150], base: [elipse(175, -150, 48, 36)], marcas: [] };
    case "conejo": return { pivote: [150, -170], base: [cerrada(sobreElipse(190, -175, 70, 64, [0, 40, 80, 130, 180, 220, 260, 310]))], marcas: [] };
    case "zorro": return {
      pivote: [150, -160],
      base: [cerrada([[150, -130], [280, -120], [390, -200], [420, -330], [380, -440], [320, -470], [330, -360], [280, -260], [190, -220]])],
      marcas: [{ d: cerrada([[395, -390], [380, -440], [320, -470], [330, -400], [355, -360]]), color: "crema" }],
    };
    case "gato": return { pivote: [140, -150], base: [abierta([[140, -150], [260, -140], [330, -230], [330, -360], [370, -420]])], gruesa: 64, marcas: [] };
    case "huron": return { pivote: [140, -150], base: [cerrada([[140, -120], [280, -110], [380, -180], [410, -300], [360, -330], [330, -230], [260, -190], [150, -190]])], colorBase: "oscuro", marcas: [] };
    case "panda": return { pivote: [140, -160], base: [elipse(165, -165, 40, 34)], colorBase: "negro", marcas: [] };
    case "perro": return { pivote: [140, -160], base: [abierta([[140, -160], [250, -170], [300, -270], [270, -370]])], gruesa: 60, marcas: [] };
    default: return null;
  }
}

/* ── cara: dónde van ojos, nariz, boca y mejillas ── */
const CARAS = {
  hamster: { ojos: [-112, -705], rOjo: 50, nariz: [0, -630], boca: [0, -604], dientes: true, mejillas: [[-200, -610], [200, -610]] },
  zorro: { ojos: [-108, -712], rOjo: 48, nariz: [0, -628], boca: [0, -596], cejasFijas: true },
  gato: { ojos: [-110, -705], rOjo: 50, nariz: [0, -628], boca: [0, -600], bigotes: true },
  conejo: { ojos: [-100, -700], rOjo: 46, nariz: [0, -610], boca: [0, -585], dientes: true },
  huron: { ojos: [-105, -690], rOjo: 46, nariz: [0, -612], boca: [0, -585] },
  panda: { ojos: [-120, -690], rOjo: 44, nariz: [0, -615], boca: [0, -585], mejillas: [[-195, -600], [195, -600]] },
  perro: { ojos: [-105, -705], rOjo: 48, nariz: [0, -618], boca: [0, -578], narizGrande: true },
};

/* ── cuerpo, brazos y piernas ── */
function cuerpoDe(esp) {
  const ancho = { hamster: 205, zorro: 175, gato: 175, conejo: 165, huron: 160, panda: 205, perro: 185 }[esp];
  const base = cerrada([[-ancho * 0.72, -470], [0, -492], [ancho * 0.72, -470], [ancho * 0.98, -330], [ancho, -190], [ancho * 0.85, -80], [0, -48], [-ancho * 0.85, -80], [-ancho, -190], [-ancho * 0.98, -330]]);
  const panza = cerrada([[-ancho * 0.55, -400], [0, -430], [ancho * 0.55, -400], [ancho * 0.66, -240], [ancho * 0.5, -100], [0, -72], [-ancho * 0.5, -100], [-ancho * 0.66, -240]]);
  const marcas = [{ d: panza, color: "crema" }];
  if (esp === "panda") marcas.unshift({ d: cerrada([[-ancho * 0.95, -470], [0, -440], [ancho * 0.95, -470], [ancho, -380], [0, -385], [-ancho, -380]]), color: "negro" });
  return { pivote: P.cadera, base: [base], marcas, ancho };
}

function brazoDe(esp, lado) {
  const s = lado === "I" ? -1 : 1;
  const [hx, hy] = lado === "I" ? P.hombroI : P.hombroD;
  const pal = PALETAS[esp];
  const colorMano = esp === "zorro" ? "punta" : esp === "huron" ? "oscuro" : esp === "panda" ? "negro" : esp === "hamster" ? "rosa" : "pelo";
  const colorBrazo = esp === "panda" ? "negro" : esp === "huron" ? "oscuro" : "pelo";
  return {
    pivote: [hx, hy],
    base: [capsula(hx, hy, 105, 74)],
    colorBase: colorBrazo,
    mano: { pivote: [hx, hy + 105], base: [elipse(hx, hy + 128, 40, 36)], colorBase: colorMano },
    s, pal,
  };
}

function piernaDe(esp, lado) {
  const [px, py] = lado === "I" ? P.caderaI : P.caderaD;
  const colorPierna = esp === "panda" ? "negro" : esp === "huron" ? "oscuro" : "pelo";
  const colorPie = esp === "hamster" || esp === "conejo" ? "rosa" : esp === "zorro" ? "punta" : colorPierna;
  return {
    pivote: [px, py],
    base: [capsula(px, py, 85, 86)],
    colorBase: colorPierna,
    pie: { pivote: [px, py + 92], base: [elipse(px + (lado === "I" ? -8 : 8), -22, 62, 30)], colorBase: colorPie },
  };
}

export const ESPECIES = Object.keys(PALETAS);

const CACHE = {};
export function especie(esp) {
  if (CACHE[esp]) return CACHE[esp];
  if (!PALETAS[esp]) throw new Error(`Especie desconocida: «${esp}». Hay: ${ESPECIES.join(", ")}.`);
  const def = {
    esp,
    paleta: PALETAS[esp],
    P,
    cabeza: { pivote: P.cuello, ...cabezaDe(esp) },
    orejas: orejasDe(esp),
    cola: colaDe(esp),
    cara: CARAS[esp],
    cuerpo: cuerpoDe(esp),
    brazoI: brazoDe(esp, "I"), brazoD: brazoDe(esp, "D"),
    piernaI: piernaDe(esp, "I"), piernaD: piernaDe(esp, "D"),
  };
  CACHE[esp] = def;
  return def;
}

/* Variantes con nombre (las del elenco de los videos): especie + accesorio. */
export const VARIANTES = {
  "hamster-gorra": { esp: "hamster", accesorio: "gorra" },
  "zorro-corbata": { esp: "zorro", accesorio: "corbata" },
  "zorro-corbatin": { esp: "zorro", accesorio: "corbatin" },
  "panda-traje": { esp: "panda", accesorio: "corbata" },
  "gato-gafas": { esp: "gato", accesorio: "gafas" },
  "huron-corbata": { esp: "huron", accesorio: "corbata" },
  "perro-corbatin": { esp: "perro", accesorio: "corbatin" },
  "perro-mochila": { esp: "perro", accesorio: "mochila" },
  "conejo-casco": { esp: "conejo", accesorio: "casco" },
};
export const resuelveVariante = (nombre) => VARIANTES[nombre] || { esp: nombre, accesorio: null };
export { PALETAS, espejo };
