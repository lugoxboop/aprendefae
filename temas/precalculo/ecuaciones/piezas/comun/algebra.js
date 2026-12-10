/*
 * REVISOR DE EXPRESIONES (Gen, copia del T5 para el T6 Ecuaciones) — hasta el común de Célula A (#849).
 * Cambios del T6: distingue mayúsculas (I = P·r·t: «P» no es «p») y evalúa con x fraccionario.
 *
 * Lee lo que escribe el estudiante y lo vuelve una SUMA DE MONOMIOS exacta:
 * coeficientes racionales {n, d} y exponentes enteros (también negativos), en
 * varias letras (x, y, d, p, a, b…). Así compara por equivalencia («misma
 * expresión para todo valor») sin evaluar con coma flotante.
 *
 *   leerExpresion("x^7y^2/(x^3y^5)") → { mapa: { "x4·y-3": {n:1,d:1} }, ... } o null
 *   equivalentes(a, b)               → mismo polinomio (o misma expresión de leyes)
 *   revisarExpresion(texto, { pedida, sinParentesis, reducida, exponentesPositivos, tipicos })
 *     → { ok, motivo, retro }
 * Acepta: espacios, * · ×, − o -, ², ³, ⁻, ^n, ^(-n), ^-n, multiplicación
 * implícita («3x», «2(x+1)», «x²y»), y división / entre MONOMIOS (no entre sumas).
 */
import { fraccion } from "./numeros.js";

const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };

function normal(texto) {
  let s = String(texto ?? "").replace(/[−–—]/g, "-").replace(/[·×*]/g, "*").replace(/÷/g, "/").replace(/\s+/g, "");
  // superíndices: x⁻³ → x^-3 ; x²³ → x^23
  s = s.replace(/(⁻)?([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, m, d) => `^${m ? "-" : ""}${[...d].map((c) => SUP[c]).join("")}`);
  return s;
}

function fichas(texto) {
  const s = normal(texto);
  const out = [];
  for (let i = 0; i < s.length; ) {
    const c = s[i];
    if (/[0-9]/.test(c)) {
      let j = i; while (j < s.length && /[0-9]/.test(s[j])) j++;
      if (s[j] === "," || s[j] === ".") { let k = j + 1; while (k < s.length && /[0-9]/.test(s[k])) k++; if (k > j + 1) { const dec = s.slice(j + 1, k); out.push({ t: "n", v: fraccion(Number(s.slice(i, j) + dec), 10 ** dec.length) }); i = k; continue; } }
      out.push({ t: "n", v: { n: Number(s.slice(i, j)), d: 1 } }); i = j; continue;
    }
    if (/[a-zA-Z]/.test(c)) { out.push({ t: "l", v: c }); i++; continue; }
    if ("+-*/^()".includes(c)) { out.push({ t: c }); i++; continue; }
    return null;
  }
  return out;
}

/* ─── Álgebra de sumas de monomios ─── */
const clave = (m) => Object.keys(m).filter((l) => m[l] !== 0).sort().map((l) => `${l}${m[l]}`).join("·");
const deClave = (k) => { const m = {}; if (!k) return m; for (const p of k.split("·")) m[p[0]] = Number(p.slice(1)); return m; };
const qSuma = (a, b) => fraccion(a.n * b.d + b.n * a.d, a.d * b.d);
const qMul = (a, b) => fraccion(a.n * b.n, a.d * b.d);
function limpiar(P) { const r = {}; for (const [k, c] of Object.entries(P)) if (c.n !== 0) r[k] = c; return r; }
const cte = (q) => limpiar({ "": q });
const letra = (l) => ({ [`${l}1`]: { n: 1, d: 1 } });
function sumar(A, B) { const r = { ...A }; for (const [k, c] of Object.entries(B)) r[k] = r[k] ? qSuma(r[k], c) : c; return limpiar(r); }
function multiplicar(A, B) {
  let r = {};
  for (const [ka, ca] of Object.entries(A)) for (const [kb, cb] of Object.entries(B)) {
    const m = deClave(ka); for (const [l, e] of Object.entries(deClave(kb))) m[l] = (m[l] ?? 0) + e;
    r = sumar(r, { [clave(m)]: qMul(ca, cb) });
  }
  return r;
}
const negar = (A) => multiplicar(A, cte({ n: -1, d: 1 }));
function inverso(A) {
  const ks = Object.keys(A); if (ks.length !== 1) return null; // solo se divide entre un monomio
  const m = deClave(ks[0]); for (const l of Object.keys(m)) m[l] = -m[l];
  const c = A[ks[0]]; if (c.n === 0) return null;
  return { [clave(m)]: fraccion(c.d, c.n) };
}
function potencia(A, e) {
  if (e === 0) return Object.keys(A).length ? cte({ n: 1, d: 1 }) : null;
  if (e < 0) { const inv = inverso(A); return inv ? potencia(inv, -e) : null; }
  let r = cte({ n: 1, d: 1 }); for (let i = 0; i < e; i++) r = multiplicar(r, A); return r;
}

/**
 * Árbol → mapa. También anota la forma: si hay paréntesis, exponentes
 * negativos o cero escritos, y cuántas veces aparece cada letra por término.
 */
export function leerExpresion(texto) {
  const f = fichas(texto);
  if (!f || !f.length) return null;
  let i = 0; const ver = () => f[i]?.t;
  const forma = { parentesis: false, expNegativo: false, expCero: false, terminos: 0, letraRepetida: false };
  function suma(tope) {
    let r = {}; let signo = 1; let n = 0;
    if (ver() === "+" || ver() === "-") { signo = ver() === "-" ? -1 : 1; i++; }
    let t = termino(); if (!t) return null; r = sumar(r, signo < 0 ? negar(t) : t); n++;
    while (ver() === "+" || ver() === "-") { const s = ver(); i++; t = termino(); if (!t) return null; r = sumar(r, s === "-" ? negar(t) : t); n++; }
    if (tope) forma.terminos = n;
    return r;
  }
  function termino() {
    const vistas = {};
    let r = factor(vistas); if (!r) return null;
    for (;;) {
      if (ver() === "*") { i++; const p = factor(vistas); if (!p) return null; r = multiplicar(r, p); continue; }
      if (ver() === "/") { i++; const p = factor(vistas); if (!p) return null; const inv = inverso(p); if (!inv) return null; r = multiplicar(r, inv); continue; }
      if (ver() === "(" || ver() === "l" || ver() === "n") { const p = factor(vistas); if (!p) return null; r = multiplicar(r, p); continue; }
      break;
    }
    return r;
  }
  function factor(vistas) {
    const c = f[i]; if (!c) return null;
    let b;
    if (c.t === "n") { i++; b = cte(c.v); }
    else if (c.t === "l") { i++; b = letra(c.v); if (vistas[c.v]) forma.letraRepetida = true; vistas[c.v] = true; }
    else if (c.t === "(") { i++; forma.parentesis = true; b = suma(false); if (!b || ver() !== ")") return null; i++; }
    else if (c.t === "-") { i++; const p = factor(vistas); return p ? negar(p) : null; }
    else return null;
    if (ver() === "^") {
      i++;
      let neg = false, par = false;
      if (ver() === "(") { par = true; i++; }
      if (ver() === "-") { neg = true; i++; }
      if (ver() !== "n" || f[i].v.d !== 1) return null;
      const e = f[i++].v.n * (neg ? -1 : 1);
      if (par) { if (ver() !== ")") return null; i++; }
      if (Math.abs(e) > 24) return null;
      if (e < 0) forma.expNegativo = true;
      if (e === 0) forma.expCero = true;
      b = potencia(b, e); if (!b) return null;
    }
    return b;
  }
  const mapa = suma(true);
  if (!mapa || i !== f.length) return null;
  return { mapa, forma };
}

const igualMapa = (A, B) => {
  const ka = Object.keys(A), kb = Object.keys(B);
  return ka.length === kb.length && ka.every((k) => B[k] && B[k].n === A[k].n && B[k].d === A[k].d);
};
export function equivalentes(a, b) {
  const x = typeof a === "string" ? leerExpresion(a) : a, y = typeof b === "string" ? leerExpresion(b) : b;
  return !!x && !!y && igualMapa(x.mapa, y.mapa);
}

/** Valor numérico exacto (para que el gato «compruebe con números»). */
export function evaluar(texto, valores) {
  const r = leerExpresion(texto); if (!r) return null;
  let tot = { n: 0, d: 1 };
  for (const [k, c] of Object.entries(r.mapa)) {
    let v = c;
    for (const [l, e] of Object.entries(deClave(k))) { const x0 = valores[l]; if (x0 === undefined) return null; const x = typeof x0 === "object" ? x0 : { n: x0, d: 1 };
      const p = e >= 0 ? fraccion(x.n ** e, x.d ** e) : fraccion(x.d ** -e, x.n ** -e); if (!p) return null; v = qMul(v, p); }
    tot = qSuma(tot, v);
  }
  return tot;
}

export const MOTIVO_EXP = {
  vacio: "Escribe tu respuesta en el campo.",
  ilegible: "No logro leerla. Usa letras, números, +, −, ^ y paréntesis.",
  exponente: "Para un exponente usa ^ o la tecla ²: x^4, no x4.",
  distinto: "No da lo mismo que la original. Revisa signo por signo.",
  parentesis: "Da lo mismo, pero quita los paréntesis: escribe el resultado ya reducido.",
  reducida: "Da lo mismo, pero aún hay términos semejantes por juntar.",
  positivos: "Da lo mismo, pero deja todos los exponentes positivos (sin ⁻ ni ⁰).",
};

export function revisarExpresion(texto, { pedida, sinParentesis = true, reducida = true, exponentesPositivos = false, tipicos = [] } = {}) {
  if (!String(texto ?? "").trim()) return { ok: false, motivo: "vacio" };
  const r = leerExpresion(texto);
  if (!r) return { ok: false, motivo: "ilegible" };
  // Los típicos son errores de VALOR: solo se miran si no es equivalente (los de forma van por motivo).
  if (!equivalentes(r, leerExpresion(pedida))) {
    for (const t of tipicos) if (equivalentes(r, leerExpresion(t.resp))) return { ok: false, motivo: "tipico", retro: t.retro };
    return { ok: false, motivo: /[a-zA-Z]\d/.test(normal(texto)) ? "exponente" : "distinto" };
  }
  if (sinParentesis && r.forma.parentesis) return { ok: false, motivo: "parentesis" };
  if (reducida && (r.forma.terminos > Object.keys(r.mapa).length || r.forma.letraRepetida)) return { ok: false, motivo: "reducida" };
  if (exponentesPositivos && (r.forma.expNegativo || r.forma.expCero)) return { ok: false, motivo: "positivos" };
  return { ok: true };
}

/** «x^-2» → TeX bonito para mostrar lo que escribió el estudiante. */
export function texDe(texto) {
  return normal(texto).replace(/\*/g, "\\cdot ").replace(/\^\(?(-?\d+)\)?/g, "^{$1}").replace(/-/g, "-");
}
