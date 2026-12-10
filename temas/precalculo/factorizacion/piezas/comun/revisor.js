/*
 * REVISOR MÍNIMO de respuestas abiertas (Gen, piloto factorización).
 *
 * Versión aislada hasta que Célula A entregue el común (issue #849), con la
 * misma idea que se pidió allí: (1) equivalencia —expandir y comparar— y
 * (2) forma —que sea un producto—. Polinomios en x con coeficientes enteros.
 *
 *   leer("3x(2x+3)")          → árbol, o null si no se entiende
 *   poli(arbol)               → { grado: coef } expandido
 *   iguales(a, b)             → misma expresión para todo x
 *   esProducto(arbol)         → lo último que se hace es multiplicar (o potencia)
 *   revisar(texto, { pedida, forma }) → { ok, motivo }
 * Acepta: espacios, * o ·, − o -, ², ³, ^n, multiplicación implícita
 * («3x», «2(x+1)», «(x+1)(x+2)», «x(x+1)»).
 */

/* ─── Lectura ─── */
function fichas(texto) {
  const s = String(texto ?? "")
    .replace(/[−–—]/g, "-").replace(/[·×*]/g, "*").replace(/²/g, "^2").replace(/³/g, "^3").replace(/⁴/g, "^4")
    .replace(/X/g, "x").replace(/\s+/g, "");
  const out = [];
  for (let i = 0; i < s.length; ) {
    const c = s[i];
    if (/[0-9]/.test(c)) { let j = i; while (j < s.length && /[0-9]/.test(s[j])) j++; out.push({ t: "n", v: Number(s.slice(i, j)) }); i = j; continue; }
    if (c === "x" || "+-*^()".includes(c)) { out.push({ t: c }); i++; continue; }
    return null;
  }
  return out;
}

export function leer(texto) {
  const f = fichas(texto);
  if (!f || f.length === 0) return null;
  let i = 0;
  const ver = () => f[i]?.t;
  function suma() {
    const terms = [];
    let signo = 1;
    if (ver() === "+" || ver() === "-") { signo = ver() === "-" ? -1 : 1; i++; }
    let t = producto(); if (!t) return null;
    terms.push(signo < 0 ? { op: "neg", a: t } : t);
    while (ver() === "+" || ver() === "-") {
      const s = ver(); i++;
      t = producto(); if (!t) return null;
      terms.push(s === "-" ? { op: "neg", a: t } : t);
    }
    return terms.length === 1 ? terms[0] : { op: "+", hijos: terms };
  }
  function producto() {
    const fs = [];
    let p = potencia(); if (!p) return null; fs.push(p);
    for (;;) {
      if (ver() === "*") { i++; p = potencia(); if (!p) return null; fs.push(p); continue; }
      if (ver() === "(" || ver() === "x" || ver() === "n") { p = potencia(); if (!p) return null; fs.push(p); continue; }
      break;
    }
    return fs.length === 1 ? fs[0] : { op: "*", hijos: fs };
  }
  function potencia() {
    const b = base(); if (!b) return null;
    if (ver() === "^") { i++; if (ver() !== "n") return null; const e = f[i++].v; if (e > 12) return null; return { op: "^", a: b, e }; }
    return b;
  }
  function base() {
    const c = f[i];
    if (!c) return null;
    if (c.t === "n") { i++; return { op: "n", v: c.v }; }
    if (c.t === "x") { i++; return { op: "x" }; }
    if (c.t === "(") { i++; const d = suma(); if (!d || ver() !== ")") return null; i++; return { op: "()", a: d }; }
    if (c.t === "-") { i++; const b = potencia(); return b ? { op: "neg", a: b } : null; }
    return null;
  }
  const r = suma();
  return r && i === f.length ? r : null;
}

/* ─── Álgebra ─── */
const mult = (a, b) => { const r = {}; for (const [ga, ca] of Object.entries(a)) for (const [gb, cb] of Object.entries(b)) { const g = Number(ga) + Number(gb); r[g] = (r[g] ?? 0) + ca * cb; } return limpiar(r); };
const sumar = (a, b) => { const r = { ...a }; for (const [g, c] of Object.entries(b)) r[g] = (r[g] ?? 0) + c; return limpiar(r); };
const limpiar = (p) => { const r = {}; for (const [g, c] of Object.entries(p)) if (c !== 0) r[g] = c; return r; };

export function poli(n) {
  switch (n.op) {
    case "n": return limpiar({ 0: n.v });
    case "x": return { 1: 1 };
    case "()": return poli(n.a);
    case "neg": return mult({ 0: -1 }, poli(n.a));
    case "+": return n.hijos.reduce((acc, h) => sumar(acc, poli(h)), {});
    case "*": return n.hijos.reduce((acc, h) => mult(acc, poli(h)), { 0: 1 });
    case "^": { let r = { 0: 1 }; const b = poli(n.a); for (let k = 0; k < n.e; k++) r = mult(r, b); return r; }
    default: return {};
  }
}

const clave = (p) => JSON.stringify(Object.entries(limpiar(p)).sort((a, b) => a[0] - b[0]));
export const iguales = (a, b) => clave(a) === clave(b);
export const poliDe = (texto) => { const a = leer(texto); return a ? poli(a) : null; };

/* Lo último que se hace es multiplicar: producto, potencia, o −(producto). */
export function esProducto(n) {
  if (!n) return false;
  if (n.op === "neg") return esProducto(n.a) || n.a.op === "()";
  if (n.op === "()") return esProducto(n.a);
  return n.op === "*" || n.op === "^";
}

/* Los factores de un producto (aplanados), sin paréntesis exteriores. */
export function factores(n) {
  if (!n) return [];
  if (n.op === "()") return factores(n.a);
  if (n.op === "neg") return [{ op: "n", v: -1 }, ...factores(n.a)];
  if (n.op === "*") return n.hijos.flatMap(factores);
  if (n.op === "^") return Array(n.e).fill(0).flatMap(() => factores(n.a));
  return [n];
}

const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
/* ¿A este factor (una suma) todavía se le puede sacar algo común? (número > 1 o x) */
export function quedaComun(p) {
  const ent = Object.entries(p);
  if (ent.length < 2) return false;
  const g = ent.reduce((acc, [, c]) => mcd(acc, c), 0);
  const minGrado = Math.min(...ent.map(([gr]) => Number(gr)));
  return g > 1 || minGrado > 0;
}

/*
 * revisar(texto, { pedida, forma, tipicos })
 *   pedida: texto de la expresión correcta (o de la original): se compara por equivalencia.
 *   forma:  "libre" (solo equivalencia) | "producto" | "factor-comun" (producto y sin común adentro).
 *   tipicos: [{ resp, retro }] errores conocidos: si la respuesta es equivalente a `resp`, devuelve su retro.
 * → { ok, motivo, retro? }  motivo: vacio | ilegible | tipico | distinta | suma | incompleto | ok
 */
export function revisar(texto, { pedida, forma = "libre", tipicos = [] } = {}) {
  if (!String(texto ?? "").trim()) return { ok: false, motivo: "vacio" };
  const arbol = leer(texto);
  if (!arbol) return { ok: false, motivo: "ilegible" };
  const p = poli(arbol);
  const objetivo = poliDe(pedida);
  if (!iguales(p, objetivo)) {
    /* Un error típico se reconoce por su forma escrita, no solo por su valor. */
    for (const t of tipicos) {
      const pt = poliDe(t.resp);
      if (pt && iguales(p, pt) && !iguales(pt, objetivo)) return { ok: false, motivo: "tipico", retro: t.retro };
    }
    return { ok: false, motivo: "distinta" };
  }
  if (forma === "libre") return { ok: true, motivo: "ok" };
  if (!esProducto(arbol)) return { ok: false, motivo: "suma" };
  if (forma === "factor-comun") {
    const sumas = factores(arbol).filter((f) => f.op === "+" || (f.op === "()" && f.a.op === "+"));
    if (sumas.some((f) => quedaComun(poli(f)))) return { ok: false, motivo: "incompleto" };
  }
  return { ok: true, motivo: "ok" };
}

/* Valor de una expresión escrita para un x dado (la comprobación del gato: «probemos x = 2»). */
export function valorEn(texto, x) {
  const p = poliDe(texto);
  if (!p) return null;
  return Object.entries(p).reduce((acc, [g, c]) => acc + c * x ** Number(g), 0);
}

/* ¿Este factor (polinomio con coeficientes enteros) ya no se parte en los reales con enteros?
   Sin factor común (número > 1 o x), y si es de grado 2, sin raíces racionales; grado ≥ 3,
   sin raíz entera pequeña. Suficiente para el repaso del tema. */
export function primo(p) {
  const ent = Object.entries(p).map(([g, c]) => [Number(g), c]);
  const grado = Math.max(...ent.map(([g]) => g));
  if (grado <= 1) return !quedaComun(p) || ent.length === 1;
  if (quedaComun(p)) return false;
  if (grado === 2) {
    const a = p[2] ?? 0, b = p[1] ?? 0, c = p[0] ?? 0;
    const d = b * b - 4 * a * c;
    if (d < 0) return true;
    const r = Math.round(Math.sqrt(d));
    return r * r !== d;
  }
  for (let x = -12; x <= 12; x++) if (ent.reduce((s, [g, c]) => s + c * x ** g, 0) === 0) return false;
  return true;
}

/* Factorizada por completo: equivalente, producto (o ya primo) y cada factor con suma, primo. */
export function revisarCompleta(texto, pedida) {
  const r = revisar(texto, { pedida, forma: "libre" });
  if (!r.ok) return r;
  const arbol = leer(texto);
  if (!esProducto(arbol)) return primo(poli(arbol)) ? { ok: true, motivo: "ok" } : { ok: false, motivo: "suma" };
  const sumas = factores(arbol).filter((f) => f.op === "+");
  return sumas.every((f) => primo(poli(f))) ? { ok: true, motivo: "ok" } : { ok: false, motivo: "incompleto" };
}
