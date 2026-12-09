/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LAS MARIONETAS — las mascotas ilustradas, despiezadas y con ánimo.
 *
 * Cada especie es un kit de piezas sueltas dibujado en Gemini (torso, cabeza,
 * orejas, cola, brazos, piernas, ojos y bocas por ánimo). Aquí se dice DÓNDE va
 * cada pieza; el movimiento lo pone marioneta.css. Como las piezas son sueltas,
 * la mascota parpadea, mueve la cola, salta o baja las orejas sin redibujarse.
 *
 * Coordenadas: px del kit, sobre un escenario de 640 × 770 (x de -20 a 620,
 * y de -65 a 705); al pintar, el recuadro se ajusta a cada mascota.
 * El suelo está en y = 684 y el centro en x = 300. Cada pieza es
 * [nombre, x, y] o [nombre, x, y, { espejo, escala, giro }]. La cabeza tiene su propio
 * marco (traslado y escala) y la cara se ubica sobre la cabeza.
 *
 * El color: las piezas teñibles se guardan dos veces, el pelaje en grises (_p)
 * y lo fijo (_f). El pelaje pasa por un filtro feComponentTransfer que cambia
 * cada gris por su tono en la rampa de la paleta (sombra → pelo → panza). Con
 * «natural» se pinta la pieza original, sin filtro: el arte tal cual.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { PIEZAS } from "./marionetas-piezas.js";
import { FIESTA } from "./fiesta-piezas.js";
import { piezasAccesorios, orejasTapadas } from "./accesorios-marioneta.js";
import { IRIS_BICOLOR_OTRO } from "./mascotas.js";

export const ANIMOS = ["tranquila", "feliz", "celebra", "triste", "racha"];

/*
 * LOS FESTEJOS: cómo celebra la mascota al terminar una actividad. Todos con
 * la cara feliz; cambia el movimiento y lo que flota alrededor (corazones,
 * notas, estrellas, confeti). «celebra» es la voltereta de siempre.
 *   colita    menea la cola y el cuerpo, con corazones
 *   baila     baila de lado a lado, brazo arriba y brazo abajo, con notas
 *   canta     se mece con la cabeza en alto y el brazo abierto, con notas
 *   saltitos  saltitos rápidos de emoción, con estrellas
 *   saluda    saluda con la patita y da un brinco, con corazones
 *   celebra   voltereta en el aire, con confeti y estrellas
 */
export const FESTEJOS = [
  "colita", "baila", "canta", "saltitos", "saluda", "celebra",
  "karaoke", "campeon", "graduado", "fiesta", "globo", "porra",
];

/*
 * Los festejos con OBJETO (20-nov, piezas de fiesta de Gemini, comunes a las
 * seis especies; Mateo: «necesitamos muchas animaciones»):
 *   karaoke   canta con micrófono, boca en «o», notas
 *   campeon   levanta el trofeo con ojos de estrella, estrellas
 *   graduado  lanza el birrete al aire y lo vuelve a atrapar en la cabeza, confeti
 *   fiesta    sopla el cornetín y guiña el ojo, confeti
 *   globo     se mece con un globo, ojos de corazón, corazones
 *   porra     agita maraca y banderita, ojos ><, estrellas
 *
 * Cada objeto va DENTRO del grupo de su brazo, en la patita: gira con él.
 * [festejo, brazo, pieza, ancho en px del kit, agarre [fx, fy] en la pieza, giro, { detras }]
 *   brazo  "i" = el que se ve a la izquierda de la pantalla, "d" = a la derecha
 *   giro   lo que se gira el objeto en la patita: contrarresta el brazo
 *          levantado para que el objeto quede derecho en el festejo
 *   detras el objeto va con el brazo, por debajo de la cabeza (el globo: que no
 *          le tape la cara). Los demás van encima, para que no los esconda.
 */
export const OBJETOS = [
  ["karaoke", "d", "microfono", 136, [0.66, 0.62], 40],
  ["campeon", "i", "trofeo", 136, [0.5, 0.88], -44],
  ["fiesta", "d", "cornetin", 140, [0.14, 0.86], 36],
  ["globo", "i", "globo", 172, [0.56, 0.99], -62, { detras: true }],
  ["porra", "d", "maraca", 104, [0.3, 0.86], 36],
  ["porra", "i", "banderita", 122, [0.08, 0.9], -34],
];

/*
 * Las CARAS nuevas: qué ojos y qué boca pone cada una, sobre la cabeza sin cara.
 *   ojos  "feliz" = los ^^ de la especie; "abierto" = su ojo de siempre;
 *         o un par de piezas de fiesta [izquierda, derecha]
 * Todas con rubor. El hurón trae la cara pintada en una pieza (antifaz): por
 * debajo va su cara feliz y encima los ojos nuevos; su boca no se cambia.
 */
export const CARAS = {
  canta: { ojos: "feliz", boca: "boca_o" },
  estrellas: { ojos: ["estrella_i", "estrella_d"], boca: "boca_risa" },
  corazones: { ojos: ["corazon_i", "corazon_d"], boca: "boca_risa" },
  risa: { ojos: ["guino_i", "guino_d"], boca: "boca_risa" },
  guino: { ojos: ["abierto", "feliz"], boca: "boca_risa" },
};
/* Qué cara pone cada festejo (el resto, la feliz de la especie). */
export const CARA_DE_FESTEJO = {
  canta: "canta", karaoke: "canta", campeon: "estrellas", celebra: "estrellas",
  graduado: "risa", porra: "risa", fiesta: "guino", saluda: "guino",
  globo: "corazones", colita: "corazones",
};

/* Todo lo que se puede pedir como `animo` a <Mascota>. */
export const MOVIMIENTOS = [...ANIMOS, ...FESTEJOS.filter((f) => !ANIMOS.includes(f))];

/*
 * Dónde va cada pieza, por especie.
 *
 * PROPORCIONES (21-nov, Mateo: «todos tienen errores de proporción, ponle
 * lógica»). Reglas comunes, medidas sobre la silueta real de cada pieza y
 * fijadas en marionetas.test.mjs:
 *   · los pies en el suelo (y = 684): el panda se hundía 42 px bajo su sombra;
 *   · la barbilla montada 40–50 px sobre los hombros: el hurón apenas tocaba
 *     (16 px) y se le veía el corte del cuello;
 *   · la cabeza 1,4–1,6 veces el ancho del cuerpo (el perro iba en 1,69 y el
 *     hámster en 1,73: cabezones), centrada sobre el torso;
 *   · el conejo, de cuerpo diminuto (cabeza = 59 % del alto), con el torso
 *     a 1,15 y los brazos a su tamaño;
 *   · las piernas bajo el cuerpo y simétricas: el zorro las abría hacia fuera
 *     y el hurón tenía una de caminar y otra de pie (ahora la misma, en espejo).
 */
export const MARIONETAS = {
  zorro: {
    cola: ["cola", 360, 392],
    piernas: [["pierna", 192, 521], ["pierna", 300, 521, { espejo: true }]],
    brazos: [["bc_d", 186, 350, { giro: 3 }], ["bc_i", 344, 350, { giro: -3 }]],
    brazosDelante: true,
    torso: ["torso", 166, 300],
    cabeza: {
      en: [109, 52, 1.35],
      orejas: [["oreja_i", 10, -82], ["oreja_d", 140, -82]],
      base: ["cabeza", 0, 0],
      nariz: ["nariz", 120, 144],
      tranquila: { ojos: [["ojo_i", 44, 84], ["ojo_d", 167, 84]], resto: [["boca_sonrisa", 102, 142]] },
      feliz: [["feliz_i", 46, 104], ["feliz_d", 170, 104], ["boca_abierta", 95, 140]],
      triste: [["triste_i", 42, 72], ["triste_d", 166, 71], ["boca_triste", 111, 186]],
      racha: [["racha_i", 50, 86], ["racha_d", 173, 86], ["boca_sonrisa", 102, 142]],
      lagrima: [56, 146],
    },
  },
  gato: {
    cola: ["cola", 350, 420],
    piernas: [["pierna_i", 195, 525], ["pierna_d", 327, 525]],
    brazos: [["bc_d", 186, 392, { giro: 4 }], ["bc_i", 343, 392, { giro: -4 }]],
    brazosDelante: true,
    torso: ["torso", 178, 360],
    cabeza: {
      en: [118, 110, 1.35],
      orejas: [["oreja_i", 20, -75], ["oreja_d", 140, -75]],
      base: ["cabeza", 0, 0],
      nariz: ["nariz", 114, 138],
      tranquila: { ojos: [["ojo_i", 45, 90], ["ojo_d", 150, 90]], resto: [["boca_sonrisa", 100, 134]] },
      feliz: [["feliz_i", 48, 100], ["feliz_d", 155, 100], ["boca_feliz", 100, 138]],
      triste: [["triste_i", 42, 75], ["triste_d", 152, 75], ["boca_triste", 104, 138]],
      racha: [["racha_i", 45, 85], ["racha_d", 152, 85], ["boca_sonrisa", 100, 134]],
      lagrima: [190, 150],
    },
  },
  perro: {
    cola: ["cola", 380, 470],
    brazos: [["bc_d", 180, 446, { giro: 3 }], ["bc_i", 349, 446, { giro: -3 }]],
    brazosDelante: true,
    torso: ["torso_n", 207, 412],
    cabeza: {
      /*
       * 21-nov (Mateo: «el perro es todo torso y no tiene cuello»). La cabeza
       * iba a 1,35 —1,9 veces el ancho del cuerpo; los demás andan en 1,4–1,7—
       * y apenas tocaba el torso (26 px): entre la barbilla y el pecho asomaba
       * el corte plano de arriba del torso, como un tubo. Ahora va a 1,2 y baja
       * hasta montarse 58 px sobre los hombros, como el gato o el zorro: la
       * barbilla tapa el corte y el mechón del pecho se lee como el cuello.
       */
      en: [159.8, 224.2, 1.07],
      orejas: [["oreja_i", -55, 10], ["oreja_d", 195, 10]],
      base: ["cabeza", 0, 0],
      nariz: ["nariz", 94, 136],
      tranquila: { ojos: [["ojo_i", 42, 80], ["ojo_d", 147, 80]], resto: [["boca_sonrisa", 84, 175]] },
      feliz: [["feliz", 45, 95], ["feliz", 150, 95, { espejo: true }], ["boca_abierta", 88, 168]],
      bocaBaja: 0.45,
      triste: [["triste_i", 45, 60], ["triste_d", 148, 60], ["boca_triste", 105, 182]],
      racha: [["racha_i", 48, 78], ["racha_d", 150, 78], ["boca_racha", 84, 175]],
      lagrima: [70, 140],
    },
  },
  hamster: {
    cola: ["cola", 380, 560],
    piernas: [["pierna_i", 195, 520], ["pierna_d", 325, 520]],
    brazos: [["bc_d", 203, 468, { giro: 4 }], ["bc_i", 356, 468, { giro: -4 }]],
    brazosDelante: true,
    torso: ["torso", 186, 440],
    cabeza: {
      en: [121.6, 236.3, 1.24],
      orejas: [["oreja_i", 30, -15], ["oreja_d", 175, -15]],
      base: ["cabeza", 0, 0],
      nariz: ["nariz", 126, 104],
      tranquila: { ojos: [["ojo_i", 62, 68], ["ojo_d", 160, 68]], resto: [["boca_tranquila", 118, 124]] },
      feliz: [["feliz_i", 62, 85], ["feliz_d", 160, 85], ["boca_abierta", 96, 102]],
      triste: [["triste_i", 58, 60], ["triste_d", 157, 60], ["boca_triste", 102, 102]],
      racha: [["racha", 64, 75], ["boca_sonrisa", 96, 102]],
      lagrima: [75, 125],
    },
  },
  conejo: {
    cola: ["cola", 368, 570, { escala: 0.71 }],
    colaDelante: true,
    brazos: [["bc_d", 199, 481, { giro: 4, escala: 1.1 }], ["bc_i", 337, 481, { giro: -4, escala: 1.1 }]],
    brazosDelante: true,
    torso: ["torso_n", 176, 446, { escala: 1.15 }],
    cabeza: {
      en: [152.1, 246, 1.3],
      orejas: [["oreja_i", 40, -150], ["oreja_d", 100, -150]],
      base: ["cabeza", 0, 0],
      nariz: ["nariz", 94, 108],
      tranquila: { ojos: [["ojo_i", 35, 60], ["ojo_d", 125, 60]], resto: [["boca_sonrisa", 64, 104]] },
      feliz: [["feliz_i", 37, 75], ["feliz_d", 122, 75], ["boca_abierta", 62, 102]],
      triste: [["triste_i", 38, 40], ["triste_d", 124, 58], ["boca_triste", 65, 140]],
      racha: [["racha_i", 30, 58], ["racha_d", 118, 58], ["boca_sonrisa", 64, 104]],
      lagrima: [140, 110],
    },
  },
  huron: {
    cola: ["cola", 330, 520, { escala: 0.65 }],
    piernas: [["pierna_d", 207, 548, { espejo: true }], ["pierna_d", 302, 548]],
    brazos: [["bc_d", 214, 440, { giro: 4 }], ["bc_i", 335, 440, { giro: -4 }]],
    brazosDelante: true,
    torso: ["torso", 207, 385],
    cabeza: {
      en: [163, 213.6, 1.35],
      orejas: [["oreja_i", 0, -10], ["oreja_d", 132, -10]],
      base: ["cabeza", 0, 0],
      nariz: ["nariz", 87, 108],
      /* Sus ojos van sobre el antifaz café: el natural, más oscuro. */
      irisNatural: "#3E2616",
      /*
       * 23-nov: el hurón traía la cara ENTERA por ánimo (antifaz, ojos, nariz
       * y boca en una pieza) sobre una cabeza que ya tenía antifaz y nariz: se
       * veían dos narices. Ahora, como las demás, ojos y boca sueltos sobre
       * el antifaz de la cabeza (recortados de esas caras, separar-caras.py).
       */
      tranquila: { ojos: [["ojo_i", 29, 68], ["ojo_d", 123, 68]], resto: [["boca_tranquila", 58, 118]] },
      feliz: [["feliz_i", 28, 80], ["feliz_d", 128, 80], ["boca_abierta", 54, 124]],
      triste: [["triste_i", 19, 56], ["triste_d", 123, 56], ["boca_triste", 77, 136]],
      racha: [["racha_i", 11, 56], ["racha_d", 109, 56], ["boca_tranquila", 58, 118]],
      lagrima: [40, 110],
    },
  },
  /* El panda (21-nov): la cara va sobre las manchas negras de su cabeza. */
  panda: {
    cola: ["cola", 395, 588],
    brazos: [["bc_d", 165, 397, { giro: 3 }], ["bc_i", 355, 397, { giro: -3 }]],
    brazosDelante: true,
    ojosClaros: true,
    torso: ["torso", 173, 370],
    cabeza: {
      en: [115.4, 117.4, 1.04],
      orejas: [["oreja_i", 20, -30], ["oreja_d", 226, -30]],
      base: ["cabeza", 0, 0],
      nariz: ["nariz", 152, 182],
      tranquila: { ojos: [["ojo_i", 58, 126], ["ojo_d", 209, 127]], resto: [["boca_sonrisa", 146, 206]] },
      feliz: [["feliz_i", 67, 143], ["feliz_d", 218, 143], ["boca_abierta", 142, 207]],
      triste: [["triste_i", 58, 126], ["triste_d", 209, 127], ["boca_triste", 151, 212]],
      racha: [["racha_i", 58, 126], ["racha_d", 209, 127], ["boca_sonrisa", 146, 206]],
      lagrima: [90, 190],
    },
  },
};

const BASE = "/mascotas";
const url = (esp, n, suf = "") => `${BASE}/${esp}/${n}${suf}.webp`;
const urlFiesta = (n) => `${BASE}/fiesta/${n}.webp`;

/* Una pieza de fiesta centrada en (cx, cy) con el ancho pedido. */
function fiesta(n, cx, cy, ancho, extra = "") {
  const d = FIESTA[n];
  if (!d) return "";
  const h = (ancho * d[1]) / d[0];
  return `<image href="${urlFiesta(n)}" x="${+(cx - ancho / 2).toFixed(1)}" y="${+(cy - h / 2).toFixed(1)}" width="${+ancho.toFixed(1)}" height="${+h.toFixed(1)}"${extra}/>`;
}

/*
 * Dónde están los ojos y la boca de cada especie, en px de su cabeza: se
 * miden de sus propias piezas (los ojos de «tranquila», la boca de «feliz»,
 * ya por debajo de la nariz), para que las caras nuevas caigan en su sitio.
 */
function anclasCara(M, P) {
  const C = M.cabeza;
  const centro = ([n, x, y]) => { const d = P.piezas[n] || [0, 0]; return [x + d[0] / 2, y + d[1] / 2, d[0]]; };
  let ojos;
  if (C.ojosEn) {
    const [cw, ch] = P.piezas[C.base[0]];
    const [a, b, k] = C.ojosEn;
    ojos = { i: [a[0] * cw, a[1] * ch], d: [b[0] * cw, b[1] * ch], ancho: k * cw };
  } else {
    const [a, b] = C.tranquila.ojos.map(centro);
    ojos = { i: [a[0], a[1]], d: [b[0], b[1]], ancho: (a[2] + b[2]) / 2 };
  }
  let boca = null;
  if (C.bocaEn) boca = C.bocaEn;
  else if (!C.ojosEn) {
    const b = C.feliz.find(([n]) => n.startsWith("boca"));
    if (b) { const d = P.piezas[b[0]]; boca = [b[1] + d[0] / 2, b[2] + d[1] * (C.bocaBaja ?? 0.62), d[0]]; }
  }
  /* El pie de la nariz (su borde de abajo): de ahí cuelgan las bocas nuevas. */
  const pieNariz = C.nariz ? C.nariz[2] + (P.piezas[C.nariz[0]] || [0, 0])[1] * 0.85 : null;
  return { ojos, boca, pieNariz };
}

/* ── Color ─────────────────────────────────────────────────────────────── */
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const mezcla = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);

/*
 * Las tres tablas (R, G, B) del filtro: para cada gris L de 0 a 1, su color.
 * Los puntos de la rampa salen de la especie (dónde cae su sombra, su pelo y su
 * panza) y los colores, de la paleta.
 */
export function tablasPelaje(especie, tinte) {
  const r = PIEZAS[especie]?.rampa || [0.32, 0.46, 0.58, 0.9];
  const fur = hex(tinte.fur), dark = hex(tinte.furDark), belly = hex(tinte.belly);
  const deep = mezcla(dark, [0.08, 0.05, 0.04], 0.42);
  const paradas = [
    [0, [0.05, 0.03, 0.02]],
    [r[0] * 0.7, mezcla(deep, [0, 0, 0], 0.3)],
    [r[0], deep],
    [r[1], dark],
    [r[2], fur],
    [Math.min(r[3], 0.999), belly],
    [1, mezcla(belly, [1, 1, 1], 0.5)],
  ];
  const N = 48, t = [[], [], []];
  for (let i = 0; i < N; i++) {
    const L = i / (N - 1);
    let k = 0;
    while (k < paradas.length - 2 && L > paradas[k + 1][0]) k++;
    const [l0, c0] = paradas[k], [l1, c1] = paradas[k + 1];
    const c = mezcla(c0, c1, Math.min(1, Math.max(0, (L - l0) / (l1 - l0 || 1))));
    for (let j = 0; j < 3; j++) t[j].push(+c[j].toFixed(3));
  }
  return t.map((x) => x.join(" "));
}

/*
 * Las tablas del filtro de los OJOS: el ojo pasa a gris (su luz) y cada gris
 * toma su tono del iris elegido. El contorno y la pupila (lo más oscuro) se
 * quedan oscuros, y el brillo (lo más claro) se queda blanco: solo cambia el
 * color del iris, con su degradado.
 */
export function tablasIris(iris) {
  const c = hex(iris);
  const paradas = [
    [0, [0.02, 0.02, 0.03]],
    [0.12, mezcla(c, [0, 0, 0], 0.78)],
    [0.24, mezcla(c, [0, 0, 0], 0.32)],
    [0.36, c],
    [0.55, mezcla(c, [1, 1, 1], 0.35)],
    [0.85, mezcla(c, [1, 1, 1], 0.85)],
    [1, [1, 1, 1]],
  ];
  const N = 32, t = [[], [], []];
  for (let i = 0; i < N; i++) {
    const L = i / (N - 1);
    let k = 0;
    while (k < paradas.length - 2 && L > paradas[k + 1][0]) k++;
    const [l0, c0] = paradas[k], [l1, c1] = paradas[k + 1];
    const v = mezcla(c0, c1, Math.min(1, Math.max(0, (L - l0) / (l1 - l0 || 1))));
    for (let j = 0; j < 3; j++) t[j].push(+v[j].toFixed(3));
  }
  return t.map((x) => x.join(" "));
}

/*
 * EL OJO EN VECTOR (3-dic). En px de la cabeza: centro (cx, cy) y el ancho y
 * alto de la pieza del arte a la que reemplaza. `forma`:
 *   abierto  el ojo de siempre;
 *   triste   párpado caído hacia fuera (el lado de dentro sube);
 *   racha    párpado bajo y recto hacia dentro: decidido.
 * `lado` es "i" (el de la izquierda de la pantalla) o "d": dice dónde queda
 * el lado de dentro (hacia la nariz).
 */
export const TRAZO_OJO = "#2A1D15";
export const IRIS_NATURAL = "#5E3A1E";
const hexDe = (c) => "#" + c.map((x) => Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, "0")).join("");
const n1 = (v) => +v.toFixed(2);
export function ojoVector(id, cx, cy, w, h, iris, forma = "abierto", lado = "i", pestanas = false) {
  const rx = w * 0.42, ry = Math.max(h * 0.45, rx * 1.04);
  const t = w * 0.06;
  /*
   * 3-dic, 2.º ajuste (Mateo: «se ven demasiado intensos… falta como
   * párpados, más suaves, con pestañas, pero no de bichota»): el color va un
   * poco apagado (menos saturado), el brillo más chico y TODOS los ojos llevan
   * párpado de arriba que tapa la parte alta, con una pestañita en la punta
   * de fuera. Quieta = párpado relajado; triste y racha = el suyo.
   */
  const c0 = hex(iris);
  const gris = (c0[0] * 0.3 + c0[1] * 0.59 + c0[2] * 0.11);
  const c = mezcla(mezcla(c0, [gris, gris, gris], 0.2), [0, 0, 0], 0.06);
  const base = hexDe(c);
  const hondo = hexDe(mezcla(c, [0.05, 0.03, 0.02], 0.5));
  const luz = hexDe(mezcla(c, [1, 1, 1], 0.22));
  /* El párpado: curva de fuera (F) a dentro (D) con su control arriba (yC). */
  const dentro = lado === "i" ? 1 : -1;
  const [yF, yD, yC] =
    forma === "triste" ? [cy - ry * 0.02, cy - ry * 0.58, cy - ry * 0.42]
    : forma === "racha" ? [cy - ry * 0.64, cy - ry * 0.22, cy - ry * 0.56]
    : [cy - ry * 0.62, cy - ry * 0.56, cy - ry * 1.2];
  /* Por el lado de la nariz el párpado termina DENTRO del contorno (sin cola
     que baje: se leía como ceño, verificador 3-dic). */
  const xF = cx - dentro * rx * 0.99, xD = cx + dentro * rx * (forma === "abierto" ? 0.8 : 0.92);
  const lejos = rx * 1.2, abajo = cy + ry + t * 2;
  const curva = `M${n1(xF)} ${n1(yF)} Q${n1(cx)} ${n1(yC)} ${n1(xD)} ${n1(yD)}`;
  const clip = `<clipPath id="${id}"><path d="M${n1(xF - dentro * lejos)} ${n1(yF)} L${n1(xF)} ${n1(yF)} Q${n1(cx)} ${n1(yC)} ${n1(xD)} ${n1(yD)} L${n1(xD + dentro * lejos)} ${n1(yD)} L${n1(xD + dentro * lejos)} ${n1(abajo)} L${n1(xF - dentro * lejos)} ${n1(abajo)}Z"/></clipPath>`;
  /* La línea del párpado, un poco más gruesa que el contorno, y la pestañita. */
  const fuera = -dentro;
  /* Dos pestañitas cortas en la punta de fuera, abiertas en abanico. */
  const pestana = [[0.36, -0.2, 1], [0.2, -0.36, 0.8]].map(([dx, dy, g]) =>
    `<path d="M${n1(xF + dentro * rx * 0.04)} ${n1(yF)} Q${n1(xF + fuera * rx * dx * 0.5)} ${n1(yF + ry * dy * 0.2)} ${n1(xF + fuera * rx * dx)} ${n1(yF + ry * dy)}" fill="none" stroke="${TRAZO_OJO}" stroke-width="${n1(t * g)}" stroke-linecap="round"/>`).join("");
  /* Las pestañas, solo si la mascota es hembra (0180, Mateo 3-dic). */
  const parpado = `<path d="${curva}" fill="none" stroke="${TRAZO_OJO}" stroke-width="${n1(t * 1.2)}" stroke-linecap="round"/>` + (pestanas ? pestana : "");
  const cuerpo =
    `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${hondo}"/>` +
    `<ellipse cx="${n1(cx)}" cy="${n1(cy + ry * 0.06)}" rx="${n1(rx * 0.86)}" ry="${n1(ry * 0.84)}" fill="${base}"/>` +
    /* La sombra que deja el párpado sobre el iris. */
    `<path d="M${n1(cx - rx)} ${n1(cy - ry)} L${n1(cx + rx)} ${n1(cy - ry)} L${n1(cx + rx)} ${n1(cy + ry * 0.05)} Q${n1(cx)} ${n1(cy - ry * 0.3)} ${n1(cx - rx)} ${n1(cy + ry * 0.05)}Z" fill="${hondo}" opacity=".5"/>` +
    `<path d="M${n1(cx - rx * 0.6)} ${n1(cy + ry * 0.36)} Q${n1(cx)} ${n1(cy + ry * 0.96)} ${n1(cx + rx * 0.6)} ${n1(cy + ry * 0.36)} Q${n1(cx)} ${n1(cy + ry * 0.64)} ${n1(cx - rx * 0.6)} ${n1(cy + ry * 0.36)}Z" fill="${luz}" opacity=".85"/>` +
    `<ellipse cx="${n1(cx)}" cy="${n1(cy + ry * 0.06)}" rx="${n1(rx * 0.52)}" ry="${n1(ry * 0.58)}" fill="#120B07"/>` +
        /* Tierno (3-dic): pupila grande y dos brillos redondos, uno grande arriba y uno chico abajo. */
    `<ellipse cx="${n1(cx - rx * 0.26)}" cy="${n1(cy - ry * 0.08)}" rx="${n1(rx * 0.22)}" ry="${n1(ry * 0.21)}" fill="#fff"/>` +
    `<circle cx="${n1(cx + rx * 0.26)}" cy="${n1(cy + ry * 0.34)}" r="${n1(rx * 0.1)}" fill="#fff" opacity=".9"/>` +
    `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="none" stroke="${TRAZO_OJO}" stroke-width="${n1(t)}"/>`;
  return `<g data-ojo="${forma}">${clip}<g clip-path="url(#${id})">${cuerpo}</g>${parpado}</g>`;
}
/* El ojo feliz: un arquito ^ con el trazo de la mascota. */
export function arcoVector(cx, cy, w, h, color = TRAZO_OJO) {
  const rx = w * 0.42, y = cy + h * 0.12;
  return `<path data-ojo="feliz" d="M${n1(cx - rx)} ${n1(y + h * 0.1)} Q${n1(cx)} ${n1(y - h * 0.62)} ${n1(cx + rx)} ${n1(y + h * 0.1)}" fill="none" stroke="${color}" stroke-width="${n1(w * 0.14)}" stroke-linecap="round"/>`;
}

/*
 * EL CUERPO A MEDIDA (0174). Devuelve una copia de la marioneta con la cabeza
 * del tamaño pedido —crece o encoge sobre su barbilla, sin despegarse de los
 * hombros— y los brazos, piernas y cola corridos al ancho del torso. El torso
 * no se toca aquí: se ensancha al pintarlo (escala en x sobre su centro).
 *   complexion  -2 (flaquito) … 2 (gordito)
 *   cabeza      -2 (pequeña) … 2 (cabezón)
 */
/*
 * EL ORIGEN DE LOS GRUPOS (25-nov, falla grave: «cada parte vuela para su
 * lado»). Todo lo de `.mta` lleva `transform-box: fill-box`, y con eso el
 * navegador escala y gira los <g transform="…"> desde la ESQUINA DE LO QUE
 * DIBUJAN, no desde (0, 0). Dos efectos:
 *   · El torso ensanchado con scale(…) sobre un grupo crecía desde x ≈ 207 +
 *     su centro: el gordito se iba 45 px a la izquierda y la cola y el brazo
 *     derecho quedaban volando. Ya no hay grupo: la pieza se estira sola
 *     (`estira`) y lo del pecho se ensancha en accesorios-marioneta.js.
 *   · La cabeza (translate + scale) quedaba corrida (1 − escala) × la esquina
 *     de lo que lleva dentro: unas orejas altas o un sombrero la movían, y al
 *     cambiar su tamaño la barbilla se despegaba del cuello. Ahora el grupo
 *     lleva su origen fijo en (0, 0) y el corrimiento de siempre se suma a
 *     mano (`desfase`, medido sin accesorios): de fábrica se ve igual que
 *     antes, pero ya no cambia con un sombrero ni con el tamaño.
 */
export const ORIGEN_FIJO = 'style="transform-box:view-box;transform-origin:0 0"';
export function desfaseCabeza(C) {
  const piezas = [C.base, ...(C.orejas || []), ...(C.tranquila?.ojos || []), ...(C.tranquila?.resto || []), C.nariz].filter(Boolean);
  const ox = Math.min(0, ...piezas.map((p) => p[1]));
  const oy = Math.min(0, ...piezas.map((p) => p[2]));
  const k = 1 - C.en[2];
  return [ox * k, oy * k];
}

export const ANCHO_POR_PASO = 0.11;
export const CABEZA_POR_PASO = 0.075;
export function marionetaAjustada(M, P, { complexion = 0, cabeza = 0 } = {}) {
  /* El desfase se mide con la cabeza de fábrica: no cambia con el tamaño. */
  const desfase = desfaseCabeza(M.cabeza);
  if (!complexion && !cabeza) return { M: { ...M, cabeza: { ...M.cabeza, desfase } }, ancho: 1, cx: 0 };
  const [tn, tx, ty] = M.torso;
  const tw = (P.piezas[tn]?.[0] || 200) * (M.torso[3]?.escala || 1);
  const cx = tx + tw / 2;
  const ancho = 1 + complexion * ANCHO_POR_PASO;
  const extra = ((ancho - 1) * tw) / 2;
  const lado = (p, k) => {
    if (!p) return p;
    const w = (P.piezas[p[0]]?.[0] || 0) * (p[3]?.escala || 1);
    const s = p[1] + w / 2 < cx ? -1 : 1;
    return [p[0], p[1] + s * extra * k, p[2], p[3]].filter((x) => x !== undefined);
  };
  const C = M.cabeza;
  const [hx, hy, hs] = C.en;
  const [cw, ch] = P.piezas[C.base[0]] || [220, 220];
  const k = 1 + cabeza * CABEZA_POR_PASO;
  const hs2 = hs * k;
  const en = [hx + (cw * hs) / 2 - (cw * hs2) / 2, hy + ch * hs - ch * hs2, hs2];
  /* El torso se estira a lo ancho desde su centro (opción `estira` de la pieza). */
  const torso = ancho === 1 ? M.torso : [tn, tx, ty, { ...(M.torso[3] || {}), estira: ancho }];
  return {
    M: {
      ...M,
      torso,
      anchoCuerpo: ancho,
      cola: lado(M.cola, 1),
      piernas: (M.piernas || []).map((p) => lado(p, 0.7)),
      brazos: (M.brazos || []).map((p) => lado(p, 0.95)),
      cabeza: { ...C, en, desfase },
    },
    ancho,
    cx,
  };
}

/* ── Dibujo ────────────────────────────────────────────────────────────── */
export const tieneMarioneta = (especie) => Boolean(MARIONETAS[especie] && PIEZAS[especie]);

/**
 * El SVG interior de una marioneta.
 *   especie  — id de ESPECIES
 *   tinte    — {fur, furDark, belly} o null para «natural» (el arte original)
 *   uid      — sufijo único del filtro (varias mascotas en una pantalla)
 *   busto    — true encuadra cabeza y hombros: para tamaños chicos (filas del
 *              ranking, amigos), donde el cuerpo entero deja la cara diminuta.
 *   puestos  — ids de accesorios (accesorios-marioneta.js) que lleva encima.
 * Devuelve { viewBox, inner }. El ánimo NO va aquí: es una clase en el <svg>
 * (mta-<animo>), así cambiar de ánimo no vuelve a pintar nada.
 */
export function svgMarioneta(especie, { tinte = null, uid = "m", busto = false, puestos = [], iris = null, bicolor = false, pestanas = false, complexion = 0, cabeza: tamCabeza = 0 } = {}) {
  const M0 = MARIONETAS[especie];
  const P = PIEZAS[especie];
  if (!M0 || !P) return null;
  const { M, ancho, cx: torsoCx } = marionetaAjustada(M0, P, { complexion, cabeza: tamCabeza });
  const fid = `mta-pel-${uid}`;

  const img = (n, x, y, o = {}) => {
    const d = P.piezas[n];
    if (!d) return "";
    const s = o.escala || 1;
    /* `estira`: más ancha (o angosta) desde su centro, sin cambiar el alto. */
    const k = o.estira || 1;
    const w = d[0] * s * k, h = d[1] * s;
    if (k !== 1) x -= (d[0] * s * (k - 1)) / 2;
    const par = k !== 1 ? ' preserveAspectRatio="none"' : "";
    const capas = tinte && d[2]
      ? `<image href="${url(especie, n, "_p")}" width="${w}" height="${h}"${par} filter="url(#${fid})"/><image href="${url(especie, n, "_f")}" width="${w}" height="${h}"${par}/>`
      : `<image href="${url(especie, n)}" width="${w}" height="${h}"${par}${o.filtro ? ` filter="url(#${o.filtro})"` : ""}/>`;
    /* `giro`: la pieza girada en su sitio, sobre su borde de arriba (el hombro). */
    const giro = o.giro ? ` rotate(${o.giro} ${w / 2} ${h * 0.08})` : "";
    const tr = (o.espejo ? `translate(${x + w} ${y}) scale(-1 1)` : `translate(${x} ${y})`) + giro;
    return `<g transform="${tr}">${capas}</g>`;
  };
  const pieza = (p) => (p ? img(p[0], p[1], p[2], p[3]) : "");
  const grupo = (cls, contenido) => `<g class="${cls}">${contenido}</g>`;

  const C = M.cabeza;
  const [hx, hy, hs] = C.en;
  const [dhx, dhy] = C.desfase || [0, 0];
  const caraDe = (lista) => lista.map(pieza).join("");

  let defs = "";
  if (tinte) {
    const [tr, tg, tb] = tablasPelaje(especie, tinte);
    defs += `<filter id="${fid}" color-interpolation-filters="sRGB" x="0" y="0" width="100%" height="100%"><feComponentTransfer><feFuncR type="table" tableValues="${tr}"/><feFuncG type="table" tableValues="${tg}"/><feFuncB type="table" tableValues="${tb}"/></feComponentTransfer></filter>`;
  }
  if (M.ojosClaros) defs += `<filter id="mta-claro-${uid}" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .98 0 0 0 0 .95 0 0 0 0 .88 0 0 0 1 0"/></filter>`;
  defs += `<radialGradient id="mta-aura-${uid}" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="#ffb347" stop-opacity=".85"/><stop offset=".55" stop-color="#ff7a1a" stop-opacity=".35"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient>`;

  const [bi, bd] = M.brazos || [];
  /* Con un sombrero que las tapa, las orejas quedan dentro: no se pintan. */
  const [oi, od] = orejasTapadas(especie, puestos) ? [] : C.orejas || [];
  const acc = piezasAccesorios(especie, M, P, puestos, uid);
  /* Las cajas de los accesorios, en px del escenario: el encuadre las cuenta
     para que un sombrero alto o unas alas no se salgan del recuadro. */
  const extra = acc.cajas.map(([x0, y0, x1, y1, enCabeza]) =>
    enCabeza ? [hx + x0 * hs, hy + y0 * hs, hx + x1 * hs, hy + y1 * hs, true] : [x0, y0, x1, y1, false]);
  /* El torso ensanchado también cuenta en el encuadre. */
  if (ancho !== 1) {
    const [tn, tx, ty] = M.torso;
    const e = M.torso[3]?.escala || 1;
    const [tw, th] = (P.piezas[tn] || [0, 0]).map((v) => v * e);
    extra.push([torsoCx - (tw * ancho) / 2, ty, torsoCx + (tw * ancho) / 2, ty + th, false]);
  }
  const viewBox = busto ? encuadreBusto(M, P, extra) : encuadreCuerpo(M, P, extra);
  /* La bisagra en view-box se mide desde la esquina del viewBox, no desde (0, 0). */
  const [vbx, vby] = viewBox.split(" ").map(Number);
  /*
   * Los brazos van detrás del torso, salvo en las especies con
   * `brazosDelante`: ahí el hombro asoma por fuera del cuerpo si va detrás
   * (Mateo, 19-nov: «los hombros están como salidos»), así que se pintan
   * encima, con el hombro dentro de la silueta.
   */
  /*
   * La bisagra del brazo va en px (view-box) y no en % de su caja: dentro del
   * grupo del brazo va también el objeto del festejo, y con % la bisagra se
   * correría a donde quedara el objeto.
   */
  const brazo = (lado, p) => {
    if (!p) return ["", ""];
    const d = P.piezas[p[0]] || [0, 0];
    const e = p[3]?.escala || 1;
    const w = d[0] * e, h = d[1] * e;
    const bx = lado === "i" ? p[1] + w * 0.9 : p[1] + w * 0.1, by = p[2] + h * 0.08;
    const pata = [p[1] + w / 2, p[2] + h * 0.88];
    const objeto = ([f, , n, ancho, [gx, gy], giro]) => {
      const fd = FIESTA[n];
      if (!fd) return "";
      const alto = (ancho * fd[1]) / fd[0];
      return `<g class="mta-obj mta-obj-${f}" style="transform-box:view-box;transform-origin:0 0" transform="translate(${+pata[0].toFixed(1)} ${+pata[1].toFixed(1)}) rotate(${giro})"><g class="mta-pz-${n}"><image href="${urlFiesta(n)}" x="${+(-gx * ancho).toFixed(1)}" y="${+(-gy * alto).toFixed(1)}" width="${ancho}" height="${+alto.toFixed(1)}"/></g></g>`;
    };
    const mios = OBJETOS.filter((o) => o[1] === lado);
    const detras = mios.filter((o) => o[6]?.detras).map(objeto).join("");
    const objs = mios.filter((o) => !o[6]?.detras).map(objeto).join("");
    const g = (dentro) => `<g class="mta-brazo-${lado}" style="transform-box:view-box;transform-origin:${+bx.toFixed(1)}px ${+by.toFixed(1)}px">${dentro}</g>`;
    return [g(detras + pieza(p)), objs ? g(objs) : ""];
  };
  /*
   * Los objetos van en una COPIA del grupo del brazo (misma clase, misma
   * bisagra: se mueve igual) pintada sobre la cabeza: un globo o un trofeo
   * levantado no se esconde detrás de la cara.
   */
  const [brazoI, objetosI] = brazo("i", bi);
  const [brazoD, objetosD] = brazo("d", bd);
  const brazos = brazoI + brazoD;
  const objetos = objetosI + objetosD;
  /* Las caras nuevas de los festejos (CARAS), con rubor. */
  const A = anclasCara(M, P);
  /*
   * LOS OJOS, DIBUJADOS (3-dic, Mateo: «se ven horribles y artificiales»).
   * Antes eran los ojitos del arte (≈35 px, estirados al doble) pasados por un
   * filtro que volvía gris el ojo y le ponía el color encima: el contorno se
   * teñía, salía un halo claro alrededor y quedaba una canica brillante y
   * borrosa. Ahora cada ojo se dibuja en vector, con el trazo de la mascota:
   * contorno oscuro grueso, iris plano del color elegido, pupila grande y dos
   * brillos. Nítido a cualquier tamaño y del mismo color en todas las caras
   * (quieta, triste, racha); los de felicidad son el arquito ^ del mismo trazo.
   */
  const colorOjo = (i) => (bicolor && i === 1 ? IRIS_BICOLOR_OTRO : iris || C.irisNatural || IRIS_NATURAL);
  let nOjo = 0;
  const ojoAbierto = (p, i, forma = "abierto") => {
    if (!p) return "";
    const d = P.piezas[p[0]] || [30, 30];
    return ojoVector(`mta-oj-${uid}-${nOjo++}`, p[1] + d[0] / 2, p[2] + d[1] / 2, d[0], d[1], colorOjo(i), forma, i === 0 ? "i" : "d", pestanas);
  };
  /* Los ojos de un ánimo (triste, racha) en el mismo sitio que los abiertos, con su párpado. */
  const ojosCon = (forma) => C.tranquila.ojos.map((p, i) => ojoAbierto(p, i, forma)).join("");
  const sinOjos = (lista) => lista.filter(([n]) => n.startsWith("boca") || n === "lagrima");
  const ow = A.ojos.ancho;
  /* El ojo feliz: el arquito ^ con el trazo de la mascota (crema sobre la mancha del panda). */
  const arcoFeliz = (p) => {
    const d = P.piezas[p[0]] || [30, 30];
    return arcoVector(p[1] + d[0] / 2, p[2] + d[1] / 2, d[0], d[1], M.ojosClaros ? "#F6EEDC" : TRAZO_OJO);
  };
  const ojosFelices = () => C.tranquila.ojos.map(arcoFeliz).join("");
  const ojoDe = (lado, que) => {
    const [x, y] = A.ojos[lado];
    if (que === "feliz") {
      if (C.ojosEn) return "";
      const p = C.tranquila.ojos[lado === "i" ? 0 : 1];
      return p ? arcoFeliz(p) : "";
    }
    if (que === "abierto") return C.ojosEn ? "" : ojoAbierto(C.tranquila.ojos[lado === "i" ? 0 : 1], lado === "i" ? 0 : 1);
    const k = que.startsWith("guino") ? 0.82 : que.startsWith("corazon") ? 1.12 : 1.18;
    /* Sobre la mancha negra del panda, la rayita café del guiño no se ve: va crema. */
    const claro = M.ojosClaros && que.startsWith("guino") ? ` filter="url(#mta-claro-${uid})"` : "";
    return fiesta(que, x, y, ow * k, claro);
  };
  const rubor = ["i", "d"].map((l) => fiesta(`rubor_${l}`, A.ojos[l][0] + (l === "i" ? -1 : 1) * ow * 0.3, A.ojos[l][1] + ow * 0.66, ow * 0.82, ' opacity=".85"')).join("");
  const carasNuevas = Object.entries(CARAS).map(([nombre, c]) => {
    const [oi, od] = Array.isArray(c.ojos) ? c.ojos : [c.ojos, c.ojos];
    const base = C.ojosEn ? caraDe(C.feliz) : "";
    /* La boca cuelga bajo la nariz (capa aparte): nunca se monta sobre ella. */
    let boca = "";
    if (A.boca && c.boca && FIESTA[c.boca]) {
      const w = A.boca[2] * (c.boca === "boca_o" ? 0.3 : 0.6);
      const h = (w * FIESTA[c.boca][1]) / FIESTA[c.boca][0];
      const cy = A.pieNariz == null ? A.boca[1] : Math.max(A.boca[1], A.pieNariz + h / 2 + 2);
      boca = fiesta(c.boca, A.boca[0], cy, w);
    }
    return grupo(`mta-cara mta-c-${nombre}`, base + rubor + ojoDe("i", oi) + ojoDe("d", od) + boca);
  }).join("");
  const lag = C.lagrima ? `<g class="mta-lagrima">${img("lagrima", C.lagrima[0], C.lagrima[1])}</g>` : "";

  const cabeza =
    `<g class="mta-cabeza"><g transform="translate(${+(hx + dhx).toFixed(2)} ${+(hy + dhy).toFixed(2)}) scale(${hs})" ${ORIGEN_FIJO}>` +
    (oi ? grupo("mta-oreja-i", pieza(oi)) : "") +
    (od ? grupo("mta-oreja-d", pieza(od)) : "") +
    pieza(C.base) +
    grupo("mta-cara mta-c-tranquila", grupo("mta-ojos", C.tranquila.ojos.map((p, i) => ojoAbierto(p, i)).join("")) + caraDe(C.tranquila.resto || [])) +
    grupo("mta-cara mta-c-feliz", ojosFelices() + caraDe(sinOjos(C.feliz))) +
    grupo("mta-cara mta-c-triste", ojosCon("triste") + caraDe(sinOjos(C.triste)) + lag) +
    grupo("mta-cara mta-c-racha", ojosCon("racha") + caraDe(sinOjos(C.racha))) +
    carasNuevas +
    /* La nariz, una sola y siempre la misma: va encima de cualquier boca. */
    (C.nariz ? grupo("mta-nariz", pieza(C.nariz)) : "") +
    acc.cabeza +
    `</g></g>`;

  /* El birrete del «graduado»: sobre la coronilla, sale volando y vuelve. */
  const [cbw] = P.piezas[C.base[0]] || [220, 220];
  const birrete = `<g class="mta-birrete"><g class="mta-birrete-vuela">${fiesta("birrete", hx + (cbw * hs) / 2, hy + 8, cbw * hs * 0.62)}</g></g>`;

  /* La llama, centrada sobre la cabeza. */
  const ll = P.piezas.llama || [73, 89];
  const fx = 300;
  const chica = 73 / ll[0], grande = 110 / ll[0];
  const fuego =
    `<g class="mta-fuego">` +
    `<g class="mta-llama-2">${img("llama", fx - 104, hy + 17 - ll[1] * chica, { escala: chica })}</g>` +
    `<g class="mta-llama-3">${img("llama", fx + 31, hy + 17 - ll[1] * chica, { escala: chica })}</g>` +
    `<g class="mta-llama-1">${img("llama", fx - 55, hy + 24 - ll[1] * grande, { escala: grande })}</g>` +
    `<g class="mta-chispas" fill="#ffb02e"><circle cx="210" cy="60" r="5"/><circle cx="390" cy="80" r="4"/><circle cx="300" cy="20" r="4"/><circle cx="150" cy="200" r="3"/><circle cx="450" cy="230" r="4"/></g>` +
    `</g>`;

  const confeti =
    `<g class="mta-confeti">` +
    [
      ["r", 80, 0, "#14b8a6"], ["r", 170, -20, "#f59e0b"], ["c", 250, 0, "#ef4444"], ["r", 330, -10, "#6366f1"],
      ["c", 420, 0, "#22c55e"], ["r", 500, -30, "#ec4899"], ["r", 40, -40, "#f59e0b"], ["c", 540, -10, "#14b8a6"],
      ["r", 290, -50, "#22c55e"], ["r", 130, -30, "#ef4444"],
    ].map(([t, x, y, c]) => (t === "r" ? `<rect x="${x}" y="${y}" width="13" height="8" fill="${c}"/>` : `<circle cx="${x}" cy="${y}" r="6" fill="${c}"/>`)).join("") +
    `</g>`;

  /*
   * Lo que flota en los festejos. Cada adorno va en dos <g>: el de fuera lo
   * UBICA (atributo transform) y el de dentro lo MUEVE (CSS). Si fueran el
   * mismo, la animación pisaría la ubicación y todos saldrían del origen.
   */
  const adorno = (x, y, cls, dibujo) => `<g transform="translate(${x} ${y})"><g class="${cls}">${dibujo}</g></g>`;
  const NOTA = (c, k = 2) => `<g transform="scale(${k})" fill="${c}" stroke="#0E1B2E" stroke-width="3" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="15" ry="11" transform="rotate(-22)"/><path d="M11 -4 L11 -62 Q34 -50 30 -26 Q24 -42 15 -44 L15 -4 Z"/></g>`;
  const CORAZON = (c, s = 1) => `<path transform="scale(${s})" d="M0 14 C-26 -4 -20 -30 0 -16 C20 -30 26 -4 0 14 Z" fill="${c}" stroke="#0E1B2E" stroke-width="3" stroke-linejoin="round"/>`;
  const ESTRELLA = (c, s = 1) => `<path transform="scale(${s})" d="M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 9 L-14 19 L-9 3 L-22 -7 L-6 -7 Z" fill="${c}" stroke="#0E1B2E" stroke-width="2.5" stroke-linejoin="round"/>`;
  /* Las notas salen del lado derecho de la cabeza; los corazones, por encima. */
  const [cw0, ch0] = P.piezas[C.base[0]] || [220, 220];
  const bordes = (C.orejas || []).map(([n, x]) => [x, x + (P.piezas[n]?.[0] || 0)]);
  const derCabeza = hx + Math.max(cw0, ...bordes.map((b) => b[1])) * hs;
  const izqCabeza = hx + Math.min(0, ...bordes.map((b) => b[0])) * hs;
  const medioCabeza = hy + ch0 * hs * 0.45;
  const notas =
    `<g class="mta-notas">` +
    [[10, 0, "#FFD166", 2.2], [70, 40, "#8FE3D6", 1.8], [30, 70, "#FFB3D1", 2]]
      .map(([dx, dy, c, k]) => adorno(Math.round(derCabeza + dx), Math.round(medioCabeza + dy), "mta-nota", NOTA(c, k))).join("") +
    `</g>`;
  const corazones =
    `<g class="mta-corazones">` +
    [[izqCabeza - 30, medioCabeza - 20, "#FF8FB8", 2.1], [300, hy - 30, "#FF6FA0", 2.6], [derCabeza + 30, medioCabeza - 10, "#FFB3D1", 1.9]]
      .map(([x, y, c, s]) => adorno(Math.round(x), Math.round(y), "mta-corazon", CORAZON(c, s))).join("") +
    `</g>`;
  const estrellas =
    `<g class="mta-estrellas">` +
    [[70, 140, 1.3], [540, 120, 1.1], [40, 430, 0.9], [565, 400, 1.3], [150, -10, 1], [460, -30, 1.4]]
      .map(([x, y, s], i) => adorno(x, y, "mta-estrella", ESTRELLA(i % 2 ? "#FFD166" : "#FFF3B0", s))).join("") +
    `</g>`;

  const inner =
    `<defs>${defs}${acc.defs || ""}</defs>` +
    (acc.aura || "") +
    `<ellipse class="mta-aura" cx="300" cy="380" rx="300" ry="360" fill="url(#mta-aura-${uid})"/>` +
    `<ellipse class="mta-sombra" cx="300" cy="684" rx="150" ry="18" fill="#000" opacity=".22"/>` +
    `<g class="mta-todo">` +
    acc.espalda +
    (M.cola && !M.colaDelante ? grupo("mta-cola", pieza(M.cola)) : "") +
    (M.piernas || []).map(pieza).join("") +
    (M.brazosDelante ? "" : brazos) +
    grupo("mta-cuerpo", pieza(M.torso) + acc.pecho) +
    /* El conejo trae la colita dibujada en el cuerpo nuevo: la que se menea va encima, tapándola. */
    (M.cola && M.colaDelante ? grupo("mta-cola", pieza(M.cola)) : "") +
    (M.brazosDelante ? brazos : "") +
    cabeza +
    objetos +
    birrete +
    fuego +
    `</g>` +
    (acc.auraFrente || "") +
    confeti + estrellas + corazones + notas;

  return { viewBox, inner };
}

/*
 * El recuadro de cuerpo entero, AJUSTADO a la mascota: la caja que encierra
 * todas sus piezas (y la sombra), con poco margen y en la proporción del <svg>.
 * Así la mascota llena su recuadro en vez de flotar en un escenario con aire.
 */
function encuadreCuerpo(M, P, extra = []) {
  const cajas = [];
  const caja = (p, tx = 0, ty = 0, s = 1) => {
    if (!p) return;
    const d = P.piezas[p[0]];
    if (!d) return;
    const e = p[3]?.escala || 1;
    cajas.push([tx + p[1] * s, ty + p[2] * s, tx + (p[1] + d[0] * e) * s, ty + (p[2] + d[1] * e) * s]);
  };
  [M.cola, M.torso, ...(M.piernas || []), ...(M.brazos || [])].forEach((p) => caja(p));
  const [hx, hy, hs] = M.cabeza.en;
  [...(M.cabeza.orejas || []), M.cabeza.base].forEach((p) => caja(p, hx, hy, hs));
  cajas.push([150, 666, 450, 702]); // la sombra
  extra.forEach((c) => cajas.push(c));
  const izq = Math.min(...cajas.map((c) => c[0])) - 10;
  const arr = Math.min(...cajas.map((c) => c[1])) - 10;
  const der = Math.max(...cajas.map((c) => c[2])) + 10;
  const aba = Math.max(...cajas.map((c) => c[3])) + 6;
  let w = der - izq, h = aba - arr;
  if (w / h > 140 / 150) h = w * (150 / 140); else w = h * (140 / 150);
  const cx = (izq + der) / 2;
  return `${Math.round(cx - w / 2)} ${Math.round(aba - h)} ${Math.round(w)} ${Math.round(h)}`;
}

/* El recuadro de cabeza y hombros, en la proporción del <svg> (140 × 150). */
function encuadreBusto(M, P, extra = []) {
  const C = M.cabeza;
  const [hx, hy, hs] = C.en;
  const [cw, ch] = P.piezas[C.base[0]];
  const orejas = (C.orejas || []).map(([n, x, y]) => [x, y, x + (P.piezas[n]?.[0] || 0)]);
  /* Solo lo de la cabeza cuenta en el busto: unas alas no lo ensanchan. */
  const sobre = extra.filter((c) => c[4]);
  const arriba = Math.min(hy + Math.min(0, ...orejas.map((o) => o[1])) * hs, ...sobre.map((c) => c[1]));
  const izq = Math.min(hx + Math.min(0, ...orejas.map((o) => o[0])) * hs, ...sobre.map((c) => c[0]));
  const der = Math.max(hx + Math.max(cw, ...orejas.map((o) => o[2])) * hs, ...sobre.map((c) => c[2]));
  const abajo = hy + ch * hs;
  const alto = Math.max(abajo - arriba + 110, (der - izq + 24) * (150 / 140));
  const ancho = alto * (140 / 150);
  const cx = (izq + der) / 2;
  return `${Math.round(cx - ancho / 2)} ${Math.round(arriba - 12)} ${Math.round(ancho)} ${Math.round(alto)}`;
}
