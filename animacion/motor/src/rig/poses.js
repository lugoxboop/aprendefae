/*
 * Las 12 poses del elenco. Cada pose es una FUNCIÓN del tiempo local u (segundos desde
 * que empezó): así las poses cíclicas (caminar, correr, celebrar) se mueven solas y las de
 * una vez (saltar, caer, sorprenderse) tienen su anticipación, acción y asiento adentro.
 *
 * Articulaciones (grados; todo sale de su pivote):
 *   cuerpo  { x, y (− = sube), giro (inclinación desde la cadera), escX, escY }
 *   cabeza  { giro, x, y, vuelta (−1..1: giro de 3/4, la cara se corre hacia un lado) }
 *   brazoI, brazoD   alza: 0 = colgando, 90 = horizontal hacia afuera, 180 = arriba,
 *                    negativo = cruza por delante del cuerpo (hacia la boca o el mentón)
 *   manoI, manoD     giro de la mano
 *   piernaI, piernaD giro de la pierna; pieI, pieD: cuánto se levanta el pie
 *   orejas, cola     ángulo base (el muelle les suma el rebote)
 *   mirada [x, y]    −1..1 hacia dónde miran las pupilas
 *   exp, boca        expresión o boca que la pose pide (la escena puede mandar otra)
 *   objeto           lo que sostiene: libro, galleta
 */
const sen = Math.sin, PI2 = Math.PI * 2;
const ola = (u, periodo, fase = 0) => sen((u / periodo) * PI2 + fase);
const tramo = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const suave = (p) => p * p * (3 - 2 * p);

export const NEUTRA = {
  cuerpo: { x: 0, y: 0, giro: 0, escX: 1, escY: 1 },
  cabeza: { giro: 0, x: 0, y: 0, vuelta: 0 },
  brazoI: 14, brazoD: 14, manoI: 0, manoD: 0,
  piernaI: 0, piernaD: 0, pieI: 0, pieD: 0,
  orejas: 0, cola: 0,
  mirada: [0, 0],
};
const con = (cambios) => ({
  ...NEUTRA, ...cambios,
  cuerpo: { ...NEUTRA.cuerpo, ...(cambios.cuerpo || {}) },
  cabeza: { ...NEUTRA.cabeza, ...(cambios.cabeza || {}) },
});

export const POSES = {
  parado: () => con({}),

  caminar: (u) => {
    const s = ola(u, 0.56);
    return con({
      cuerpo: { y: -Math.abs(ola(u, 1.12)) * 22, giro: 4 + 2 * s, x: 0 },
      cabeza: { giro: -2 * s, vuelta: 0.45, y: Math.abs(s) * 6 },
      brazoI: 18 + 26 * s, brazoD: 18 - 26 * s,
      pieI: Math.max(0, s) * 48, pieD: Math.max(0, -s) * 48,
      piernaI: 10 * s, piernaD: -10 * s,
      cola: 10 * s, mirada: [0.35, 0],
    });
  },

  correr: (u) => {
    const s = ola(u, 0.34);
    return con({
      cuerpo: { y: -Math.abs(ola(u, 0.68)) * 46 - 10, giro: 13, escY: 1 + 0.04 * Math.abs(s), escX: 1 - 0.03 * Math.abs(s) },
      cabeza: { giro: -6, vuelta: 0.6 },
      brazoI: 40 + 55 * s, brazoD: 40 - 55 * s,
      pieI: Math.max(0, s) * 90, pieD: Math.max(0, -s) * 90,
      piernaI: 24 * s, piernaD: -24 * s,
      orejas: -12, cola: 22, mirada: [0.5, 0], exp: "feliz",
    });
  },

  saltar: (u) => {
    // anticipa (se agacha) → despega estirado → arriba → cae → aterriza aplastado
    const agacha = suave(tramo(u, 0, 0.16)) * (1 - tramo(u, 0.16, 0.24));
    const vuelo = tramo(u, 0.2, 0.78);
    const alto = 4 * vuelo * (1 - vuelo) * 300;
    const aterriza = u > 0.78 ? Math.exp(-(u - 0.78) * 9) * Math.cos((u - 0.78) * 24) : 0;
    const estira = vuelo > 0 && vuelo < 1 ? 0.1 * (1 - Math.abs(2 * vuelo - 1)) : 0;
    return con({
      cuerpo: { y: -alto + agacha * 40 + Math.max(0, aterriza) * 30, escY: 1 - 0.16 * agacha + estira - 0.18 * Math.max(0, aterriza), escX: 1 + 0.12 * agacha - estira * 0.8 + 0.14 * Math.max(0, aterriza) },
      cabeza: { giro: -6 * vuelo * (1 - vuelo) * 4 },
      brazoI: 14 + 150 * suave(tramo(u, 0.16, 0.36)) * (1 - tramo(u, 0.6, 0.9)) - 10 * agacha,
      brazoD: 14 + 150 * suave(tramo(u, 0.16, 0.36)) * (1 - tramo(u, 0.6, 0.9)) - 10 * agacha,
      pieI: vuelo > 0 && vuelo < 1 ? 30 : 0, pieD: vuelo > 0 && vuelo < 1 ? 30 : 0,
      orejas: -20 * agacha + 18 * (vuelo > 0.5 && vuelo < 1 ? 1 : 0), cola: 15,
      mirada: [0, -0.4 * (vuelo > 0 && vuelo < 0.6 ? 1 : 0)], exp: "feliz",
    });
  },

  pensar: (u) => con({
    cuerpo: { giro: -3 },
    cabeza: { giro: 9 + 2 * ola(u, 3.1), vuelta: -0.25 },
    brazoD: -118 + 5 * ola(u, 1.3), manoD: -30, brazoI: 22,
    mirada: [-0.55, -0.7], exp: "pensativa", cola: 6 * ola(u, 2.2),
  }),

  celebrar: (u) => {
    const s = ola(u, 0.42);
    return con({
      cuerpo: { y: -Math.abs(ola(u, 0.84)) * 70, giro: 5 * s, escY: 1 + 0.05 * Math.abs(s) },
      cabeza: { giro: -8 * s, vuelta: 0.1 * s },
      brazoI: 150 + 22 * s, brazoD: 150 - 22 * s, manoI: 20 * s, manoD: -20 * s,
      pieI: Math.max(0, s) * 26, pieD: Math.max(0, -s) * 26,
      orejas: 12 * s, cola: 30 * s, mirada: [0, -0.3], exp: "risa",
    });
  },

  frustrarse: (u) => {
    const pisa = Math.max(0, ola(u, 0.46));
    return con({
      cuerpo: { escY: 0.95, escX: 1.04, giro: 2 * ola(u, 0.23), y: pisa * 8 },
      cabeza: { giro: 6 * ola(u, 0.9), y: 14 },
      brazoI: 6 + 10 * pisa, brazoD: 6 + 10 * pisa, manoI: -20, manoD: 20,
      pieD: pisa * 40, orejas: -14, cola: -10, mirada: [0, 0.35], exp: "enojo",
    });
  },

  senalar: (u) => con({
    cuerpo: { giro: 6 + 2.5 * ola(u, 1.4), y: -6 * Math.max(0, ola(u, 0.7)) },
    cabeza: { giro: -4 + 4 * ola(u, 1.1), vuelta: 0.55 },
    brazoD: 96 + 7 * ola(u, 0.7), manoD: -8 + 10 * ola(u, 0.35), brazoI: 18 + 6 * ola(u, 1.4),
    mirada: [0.75, -0.1], exp: "feliz", cola: 8,
  }),

  caer: (u) => {
    // resbala: se va hacia atrás, los brazos aletean y queda sentado con un rebote
    const cae = suave(tramo(u, 0, 0.3));
    const golpe = u > 0.3 ? Math.exp(-(u - 0.3) * 8) * Math.cos((u - 0.3) * 26) : 0;
    return con({
      cuerpo: { y: 120 * cae - 18 * golpe, giro: -18 * cae + 6 * golpe, escY: 1 - 0.14 * Math.max(0, golpe), escX: 1 + 0.12 * Math.max(0, golpe) },
      cabeza: { giro: -10 * cae + 8 * golpe, y: 6 * golpe },
      brazoI: 30 + 120 * cae * (1 - 0.6 * tramo(u, 0.4, 0.8)) + 25 * ola(u, 0.18) * (1 - tramo(u, 0.3, 0.6)),
      brazoD: 30 + 120 * cae * (1 - 0.6 * tramo(u, 0.4, 0.8)) - 25 * ola(u, 0.18) * (1 - tramo(u, 0.3, 0.6)),
      pieI: 70 * cae, pieD: 80 * cae, piernaI: -30 * cae, piernaD: 30 * cae,
      orejas: 20 * golpe, cola: -20 * cae, mirada: [0, -0.5], exp: "susto",
    });
  },

  dormir: (u) => {
    const r = ola(u, 3.2);
    return con({
      cuerpo: { y: 40, escY: 0.94 + 0.03 * r, escX: 1.04 - 0.02 * r, giro: -4 },
      cabeza: { giro: 16 + 3 * r, y: 18 },
      brazoI: 8, brazoD: -24, manoD: -10, pieI: 0, pieD: 0, piernaI: -16, piernaD: 16,
      orejas: 10, cola: 4 * r, mirada: [0, 0], exp: "dormida",
    });
  },

  comer: (u) => {
    const mastica = Math.max(0, ola(u, 0.36));
    return con({
      cuerpo: { escY: 1 + 0.015 * mastica },
      cabeza: { giro: 4 + 3 * mastica, y: 4 * mastica, vuelta: 0.15 },
      brazoD: -132 + 8 * mastica, manoD: -40, brazoI: -60, manoI: 20,
      mirada: [-0.2, 0.5], exp: "feliz", boca: mastica > 0.5 ? "o" : "sonrisa", objeto: "galleta", cola: 10 * ola(u, 0.7),
    });
  },

  sorprenderse: (u) => {
    const sube = suave(tramo(u, 0, 0.1)) * (1 - 0.6 * suave(tramo(u, 0.25, 0.6)));
    const tiembla = u < 0.5 ? 5 * Math.exp(-u * 4) * ola(u, 0.06) : 0;
    return con({
      cuerpo: { y: -70 * sube, giro: -8 * sube + tiembla, escY: 1 + 0.1 * sube, escX: 1 - 0.07 * sube },
      cabeza: { giro: -8 * sube, y: -10 * sube },
      brazoI: 14 + 80 * sube, brazoD: 14 + 80 * sube, manoI: 30, manoD: -30,
      pieI: 20 * sube, pieD: 20 * sube, orejas: 26 * sube, cola: 30 * sube,
      mirada: [0, -0.1], exp: "sorpresa",
    });
  },

  estudiar: (u) => {
    const asiente = ola(u, 2.4);
    return con({
      cuerpo: { giro: 2 },
      cabeza: { giro: 10 + 3 * asiente, y: 8 },
      brazoI: -42 + 3 * asiente, brazoD: -42 - 3 * asiente, manoI: 10, manoD: -10,
      mirada: [0.1 * ola(u, 1.6), 0.65], exp: "tranquila", objeto: "libro", cola: 5 * asiente,
    });
  },
};
export const NOMBRES_POSES = ["caminar", "correr", "saltar", "pensar", "celebrar", "frustrarse", "senalar", "caer", "dormir", "comer", "sorprenderse", "estudiar"];
export const ETIQUETA_POSE = { senalar: "señalar" };

export function pose(nombre, u) {
  const f = POSES[nombre];
  if (!f) throw new Error(`Pose desconocida: «${nombre}». Hay: ${Object.keys(POSES).join(", ")}.`);
  return f(Math.max(0, u));
}

/* Retrasos por articulación al cambiar de pose (superposición, principio 5): el cuerpo
   llega primero, la cabeza después, los brazos más tarde. Las orejas y la cola van con
   muelle, así que su retraso sale solo. */
export const RETRASO = { cuerpo: 0, cabeza: 0.05, brazos: 0.09, piernas: 0.02 };
export const GRUPO = { cuerpo: "cuerpo", cabeza: "cabeza", mirada: "cabeza", brazoI: "brazos", brazoD: "brazos", manoI: "brazos", manoD: "brazos", piernaI: "piernas", piernaD: "piernas", pieI: "piernas", pieD: "piernas", orejas: "cabeza", cola: "cuerpo" };
