/*
 * FRACCIONES ALGEBRAICAS · el revisor (Gen, T5). Ver racional.jsx.
 * Equivalencia exacta por producto cruzado con el revisor de polinomios.
 */
import { equivalentes, evaluar, leerExpresion, texDe } from "./algebra.js";
import { fraccion } from "./numeros.js";

export const LEE = (t) => (String(t ?? "").trim() ? t : "1");
export const grado = (t) => {
  const r = leerExpresion(LEE(t)); if (!r) return null;
  let g = 0; for (const k of Object.keys(r.mapa)) { const m = /x(-?\d+)/.exec(k); if (m) g = Math.max(g, +m[1]); }
  return g;
};
const ceroPoli = (t) => { const r = leerExpresion(LEE(t)); return !!r && Object.keys(r.mapa).length === 0; };

/** ¿N/D es la misma fracción que Ne/De? (producto cruzado, exacto). */
export function mismaFraccion(a, b) {
  return equivalentes(`(${LEE(a.num)})*(${LEE(b.den)})`, `(${LEE(b.num)})*(${LEE(a.den)})`);
}

export const MOTIVO_RA = {
  vacio: "Escribe al menos el numerador.",
  ilegible: "No logro leerla. Usa x, números, +, −, ^ y paréntesis.",
  cero: "El denominador no puede ser 0.",
  distinto: "No da lo mismo. El gato puede probar con un número: revisa signo por signo.",
  simplificar: "Da lo mismo, pero aún hay un factor que se cancela arriba y abajo.",
};

export function revisarRacional(resp, { pedida, tipicos = [], simplificada = true } = {}) {
  if (!String(resp.num ?? "").trim()) return { ok: false, motivo: "vacio" };
  if (!leerExpresion(LEE(resp.num)) || !leerExpresion(LEE(resp.den))) return { ok: false, motivo: "ilegible" };
  if (ceroPoli(resp.den)) return { ok: false, motivo: "cero" };
  if (!mismaFraccion(resp, pedida)) {
    for (const t of tipicos) if (mismaFraccion(resp, t)) return { ok: false, motivo: "tipico", retro: t.retro };
    return { ok: false, motivo: "distinto" };
  }
  if (simplificada && grado(resp.den) > grado(pedida.den)) return { ok: false, motivo: "simplificar" };
  return { ok: true };
}

/** Valor de N/D en x (fracción exacta {n, d}) o null si el denominador da 0. */
export function valorR(num, den, x) {
  const a = evaluar(LEE(num), { x }), b = evaluar(LEE(den), { x });
  if (!a || !b || b.n === 0) return null;
  return fraccion(a.n * b.d, a.d * b.n);
}

export function texR(num, den) {
  const d = String(den ?? "").trim();
  return !d || d === "1" ? texDe(num) : `\\dfrac{${texDe(num)}}{${texDe(d)}}`;
}

