/*
 * Las 8 expresiones del elenco y las 6 bocas. Son DATOS (números), no dibujos: cada piel
 * (chibi o «Cuaderno vivo») las dibuja a su manera, con el mismo movimiento.
 *
 * Ojo:  forma   normal | feliz (^^) | cerrado (dormido) | grande (pupila chica)
 *       parpado 0..1 cuánto tapa el párpado de arriba (el parpadeo lo sube a 1)
 *       inclina grados del párpado: + = triste (cae hacia afuera), − = enojo (cae hacia adentro)
 *       escala  tamaño del ojo
 * Cejas: alto (+ = sube), inclina (+ = preocupada, adentro arriba; − = enojada)
 * Extras: lagrima, gota (sudor), vena (enojo), brillos (alegría), temblor (susto)
 *
 * Entre una expresión y otra el motor mezcla los números (nunca salta de golpe) y
 * pone un parpadeo justo en el cambio, como hace un animador (actuación, principio 12).
 */
export const EXPRESIONES = {
  tranquila: { ojo: { forma: "normal", parpado: 0.05, inclina: 0, escala: 1 }, cejas: { alto: 0, inclina: 0 }, boca: "sonrisa", rubor: 0.35, extras: [] },
  feliz: { ojo: { forma: "feliz", parpado: 0, inclina: 0, escala: 1 }, cejas: { alto: 14, inclina: 0 }, boca: "abierta", rubor: 0.8, extras: [] },
  risa: { ojo: { forma: "feliz", parpado: 0, inclina: 0, escala: 1.05 }, cejas: { alto: 22, inclina: 4 }, boca: "grande", rubor: 1, extras: ["brillos"] },
  triste: { ojo: { forma: "normal", parpado: 0.32, inclina: 22, escala: 1 }, cejas: { alto: 6, inclina: 24 }, boca: "triste", rubor: 0.15, extras: ["lagrima"] },
  sorpresa: { ojo: { forma: "grande", parpado: 0, inclina: 0, escala: 1.22 }, cejas: { alto: 34, inclina: 6 }, boca: "o", rubor: 0.2, extras: [] },
  enojo: { ojo: { forma: "normal", parpado: 0.4, inclina: -26, escala: 0.95 }, cejas: { alto: -14, inclina: -30 }, boca: "apretada", rubor: 0.6, extras: ["vena"] },
  susto: { ojo: { forma: "grande", parpado: 0, inclina: 8, escala: 1.15 }, cejas: { alto: 26, inclina: 26 }, boca: "apretada", rubor: 0, extras: ["gota", "temblor"] },
  pensativa: { ojo: { forma: "normal", parpado: 0.28, inclina: -6, escala: 0.95 }, cejas: { alto: 10, inclina: -12, asimetria: 16 }, boca: "chueca", rubor: 0.2, extras: [] },
  dormida: { ojo: { forma: "cerrado", parpado: 1, inclina: 0, escala: 1 }, cejas: { alto: -4, inclina: 6 }, boca: "o", rubor: 0.5, extras: [] },
};
export const NOMBRES_EXPRESIONES = ["tranquila", "feliz", "risa", "triste", "sorpresa", "enojo", "susto", "pensativa"];

/*
 * Bocas (6 + una chueca para pensar). abre 0..1 para hablar: el motor la mueve con las
 * palabras de la voz cuando el personaje habla.
 */
export const BOCAS = {
  sonrisa: { ancho: 1, abre: 0, curva: 1 },
  abierta: { ancho: 1, abre: 0.55, curva: 1 },
  grande: { ancho: 1.3, abre: 1, curva: 1 },
  triste: { ancho: 0.85, abre: 0.1, curva: -1 },
  o: { ancho: 0.55, abre: 0.6, curva: 0, redonda: true },
  apretada: { ancho: 1.05, abre: 0.18, curva: 0, dientes: true },
  chueca: { ancho: 0.7, abre: 0, curva: 0.3, chueca: 1 },
};
export const NOMBRES_BOCAS = ["sonrisa", "abierta", "grande", "triste", "o", "apretada"];

const mezclaNum = (a, b, k) => (typeof a === "number" && typeof b === "number" ? a + (b - a) * k : k < 0.5 ? a : b);
export function mezclaObj(a, b, k) {
  if (!a) return b;
  if (!b) return a;
  const out = {};
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const va = a[key], vb = b[key];
    if (va && typeof va === "object" && !Array.isArray(va)) out[key] = mezclaObj(va, vb || va, k);
    else if (Array.isArray(va) && Array.isArray(vb) && typeof va[0] === "number") out[key] = va.map((x, i) => mezclaNum(x, vb[i] ?? x, k));
    else out[key] = mezclaNum(va ?? vb, vb ?? va, k);
  }
  return out;
}

export function expresion(nombre) {
  const e = EXPRESIONES[nombre];
  if (!e) throw new Error(`Expresión desconocida: «${nombre}». Hay: ${Object.keys(EXPRESIONES).join(", ")}.`);
  return e;
}
export function boca(nombre) {
  const b = BOCAS[nombre];
  if (!b) throw new Error(`Boca desconocida: «${nombre}». Hay: ${Object.keys(BOCAS).join(", ")}.`);
  return b;
}
