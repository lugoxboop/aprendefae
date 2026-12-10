/*
 * Revisores de respuestas abiertas de Cálculo 1 (Noether). Sin dependencias.
 *
 *   leerNumero("2,5")                       → 2.5
 *   leerConjunto("(-∞, 3] ∪ (5, ∞)")        → [{a:-Inf, b:3, ac:false, bc:true}, …]
 *   leerConjunto("x ≥ -2")                  → [{a:-2, b:Inf, ac:true, bc:false}]
 *   mismoConjunto(A, B)                     → true / false
 *   mismaRecta("y-3=2(x-1)", {m:2, b:1})    → true / false
 *
 * Versión mínima del revisor común que pidió el piloto a la Célula A: cuando
 * exista el compartido (intervalos y rectas), este archivo pasa a reexportarlo.
 */

const MENOS = /[−–—]/g;

function limpiar(s) {
  return String(s ?? "")
    .replace(MENOS, "-")
    .replace(/infinito|inf/gi, "∞")
    .replace(/\s+/g, "")
    .replace(/≤|<=|=</g, "≤")
    .replace(/≥|>=|=>/g, "≥");
}

/** Un número: acepta coma o punto decimal, fracción a/b y −∞ / ∞. */
export function leerNumero(s) {
  const t = limpiar(s).replace(/^\+/, "");
  if (t === "∞" || t === "+∞") return Infinity;
  if (t === "-∞") return -Infinity;
  const f = t.match(/^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)$/);
  if (f) return Number(f[1].replace(",", ".")) / Number(f[2].replace(",", "."));
  if (!/^-?\d+(?:[.,]\d+)?$/.test(t)) return NaN;
  return Number(t.replace(",", "."));
}

/* "(a,b]" con coma o punto y coma de separador. Los números van sin decimales con coma. */
const RE_INT = /^([[(])(-?∞|[-\d./]+)[,;](\+?∞|-?[\d./]+)([\])])$/;

function leerIntervalo(t) {
  const m = t.match(RE_INT);
  if (!m) return null;
  const a = leerNumero(m[2]);
  const b = leerNumero(m[3]);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return { a, b, ac: m[1] === "[", bc: m[4] === "]" };
}

/* "x<3", "3>x", "-2≤x<5", "x≠1" no. Una letra cualquiera hace de variable. */
function leerDesigualdad(t) {
  const n = "(-?[\\d./]+)";
  const op = "([<>≤≥])";
  let m = t.match(new RegExp(`^${n}${op}[a-z]${op}${n}$`, "i"));
  if (m) {
    const a = leerNumero(m[1]); const b = leerNumero(m[4]);
    const o1 = m[2]; const o2 = m[3];
    if ((o1 === "<" || o1 === "≤") && (o2 === "<" || o2 === "≤")) return { a, b, ac: o1 === "≤", bc: o2 === "≤" };
    if ((o1 === ">" || o1 === "≥") && (o2 === ">" || o2 === "≥")) return { a: b, b: a, ac: o2 === "≥", bc: o1 === "≥" };
    return null;
  }
  m = t.match(new RegExp(`^[a-z]${op}${n}$`, "i"));
  if (m) {
    const v = leerNumero(m[2]);
    if (m[1] === "<" || m[1] === "≤") return { a: -Infinity, b: v, ac: false, bc: m[1] === "≤" };
    return { a: v, b: Infinity, ac: m[1] === "≥", bc: false };
  }
  m = t.match(new RegExp(`^${n}${op}[a-z]$`, "i"));
  if (m) {
    const v = leerNumero(m[1]);
    if (m[2] === "<" || m[2] === "≤") return { a: v, b: Infinity, ac: m[2] === "≤", bc: false };
    return { a: -Infinity, b: v, ac: false, bc: m[2] === "≥" };
  }
  return null;
}

/**
 * Un conjunto de la recta: unión de intervalos o desigualdades, separados por
 * ∪, U, «o» o «;». Devuelve { partes, aviso } o null si no se puede leer.
 * `aviso` marca lo que se lee pero está mal escrito: un ∞ con corchete.
 */
export function leerConjunto(s) {
  const t = limpiar(String(s ?? "").replace(/\s+o\s+/gi, "|")).replace(/∪|U/g, "|");
  if (!t) return null;
  const trozos = t.split("|").filter(Boolean);
  const partes = [];
  let aviso = null;
  for (const tr of trozos) {
    const p = leerIntervalo(tr) ?? leerDesigualdad(tr);
    if (!p) return null;
    if ((p.a === -Infinity && p.ac) || (p.b === Infinity && p.bc)) { aviso = "infinito-cerrado"; p.ac = p.a === -Infinity ? false : p.ac; p.bc = p.b === Infinity ? false : p.bc; }
    if (p.a > p.b || (p.a === p.b && !(p.ac && p.bc))) return null;
    partes.push(p);
  }
  return { partes: normalizar(partes), aviso };
}

/* Ordena y une los intervalos que se tocan, para comparar conjuntos. */
function normalizar(partes) {
  const ps = partes.map((p) => ({ ...p })).sort((x, y) => x.a - y.a || (y.ac ? 1 : 0) - (x.ac ? 1 : 0));
  const out = [];
  for (const p of ps) {
    const u = out[out.length - 1];
    if (u && (p.a < u.b || (p.a === u.b && (u.bc || p.ac)))) {
      if (p.b > u.b || (p.b === u.b && p.bc)) { u.b = p.b; u.bc = p.bc; }
    } else out.push(p);
  }
  return out;
}

const cerca = (x, y) => (x === y) || Math.abs(x - y) < 1e-9;

export function mismoConjunto(A, B) {
  if (!A || !B || A.length !== B.length) return false;
  return A.every((p, i) => cerca(p.a, B[i].a) && cerca(p.b, B[i].b) && p.ac === B[i].ac && p.bc === B[i].bc);
}

/** Texto de un conjunto en notación de intervalo, para mostrarlo con KaTeX. */
export function conjuntoATex(partes) {
  const n = (v) => (v === Infinity ? "\\infty" : v === -Infinity ? "-\\infty" : String(v).replace("-", "-"));
  return partes.map((p) => `${p.ac ? "[" : "("}${n(p.a)},\\ ${n(p.b)}${p.bc ? "]" : ")"}`).join(" \\cup ");
}

/* ── Expresiones en x, y: un evaluador pequeño (sin eval) ─────────── */
function tokens(s) {
  const t = limpiar(s).replace(/·|×/g, "*").replace(/÷/g, "/").toLowerCase();
  const out = [];
  let i = 0;
  while (i < t.length) {
    const c = t[i];
    if (/[\d.,]/.test(c)) { let j = i; while (j < t.length && /[\d.,]/.test(t[j])) j++; out.push({ k: "n", v: Number(t.slice(i, j).replace(",", ".")) }); i = j; continue; }
    if (c === "√") { out.push({ k: "f", v: "sqrt" }); i++; continue; }
    /* funciones con nombre (ln, sen/sin, cos, sqrt, exp) y las constantes e y pi */
    const fn = /^(sqrt|raiz|ln|log|sen|sin|cos|exp)/.exec(t.slice(i));
    if (fn) { out.push({ k: "f", v: fn[1] }); i += fn[1].length; continue; }
    if (t.startsWith("pi", i)) { out.push({ k: "n", v: Math.PI }); i += 2; continue; }
    if (c === "e") { out.push({ k: "n", v: Math.E }); i++; continue; }
    if (/[a-z]/.test(c)) { out.push({ k: "v", v: c }); i++; continue; }
    if ("+-*/^()".includes(c)) { out.push({ k: c }); i++; continue; }
    throw new Error("símbolo");
  }
  /* multiplicación implícita: 2x, 3(…), )(, x( */
  const r = [];
  for (let k = 0; k < out.length; k++) {
    const a = r[r.length - 1]; const b = out[k];
    if (a && (a.k === "n" || a.k === "v" || a.k === ")") && (b.k === "n" || b.k === "v" || b.k === "(" || b.k === "f")) r.push({ k: "*" });
    r.push(b);
  }
  return r;
}

const FUNC = { sqrt: Math.sqrt, raiz: Math.sqrt, ln: Math.log, log: Math.log10, sen: Math.sin, sin: Math.sin, cos: Math.cos, exp: Math.exp };

function compilar(s) {
  const ts = tokens(s);
  let i = 0;
  const ver = () => ts[i];
  const tomar = (k) => { if (ts[i]?.k !== k) throw new Error("se esperaba " + k); i++; };
  function primario() {
    const t = ver();
    if (!t) throw new Error("fin");
    if (t.k === "n") { i++; return () => t.v; }
    if (t.k === "v") { i++; return (env) => { if (!(t.v in env)) throw new Error("variable"); return env[t.v]; }; }
    if (t.k === "(") { i++; const e = suma(); tomar(")"); return e; }
    if (t.k === "f") { i++; const arg = primario(); const g = FUNC[t.v]; return (env) => g(arg(env)); }
    if (t.k === "-") { i++; const e = potencia(); return (env) => -e(env); }
    if (t.k === "+") { i++; return potencia(); }
    throw new Error("token");
  }
  function potencia() {
    const b = primario();
    if (ver()?.k === "^") { i++; const e = potencia(); return (env) => b(env) ** e(env); }
    return b;
  }
  function producto() {
    let e = potencia();
    while (ver() && (ver().k === "*" || ver().k === "/")) {
      const op = ver().k; i++; const d = potencia(); const iz = e;
      e = op === "*" ? (env) => iz(env) * d(env) : (env) => iz(env) / d(env);
    }
    return e;
  }
  function suma() {
    let e = producto();
    while (ver() && (ver().k === "+" || ver().k === "-")) {
      const op = ver().k; i++; const d = producto(); const iz = e;
      e = op === "+" ? (env) => iz(env) + d(env) : (env) => iz(env) - d(env);
    }
    return e;
  }
  const e = suma();
  if (i !== ts.length) throw new Error("sobra");
  return e;
}

/** Evalúa una expresión con variables: evaluar("2(x-1)+3", {x: 4}) → 9. NaN si no se puede leer. */
export function evaluar(s, env) {
  try { return compilar(s)(env); } catch { return NaN; }
}

/**
 * ¿La ecuación escrita es la recta y = m x + b? Acepta cualquier forma
 * equivalente con un solo «=» (punto-pendiente, pendiente-intersección,
 * general) y la recta vertical x = c con { vertical: c }.
 * Devuelve { ok, pendiente } (pendiente: la que tiene lo escrito, si es recta).
 */
export function mismaRecta(texto, { m, b, vertical = null }) {
  const lados = limpiar(texto).split("=");
  if (lados.length !== 2 || !lados[0] || !lados[1]) return { ok: false, leida: false };
  let F;
  try {
    const iz = compilar(lados[0]); const de = compilar(lados[1]);
    F = (x, y) => iz({ x, y }) - de({ x, y });
  } catch { return { ok: false, leida: false }; }
  const pts = [[0, 0], [1, 0], [0, 1], [2, 3], [-1, 4], [3, -2]];
  const vals = pts.map(([x, y]) => F(x, y));
  if (vals.some((v) => !Number.isFinite(v))) return { ok: false, leida: false };
  /* Lineal: F(x,y) = A x + B y + C, comprobado en los seis puntos. */
  const C = vals[0]; const A = vals[1] - C; const B = vals[2] - C;
  const lineal = pts.every(([x, y], k) => cerca(vals[k], A * x + B * y + C) || Math.abs(vals[k] - (A * x + B * y + C)) < 1e-7);
  if (!lineal || (A === 0 && B === 0)) return { ok: false, leida: true, lineal: false };
  if (vertical != null) return { ok: cerca(B, 0) && cerca(-C / A, vertical), leida: true, lineal: true, pendiente: cerca(B, 0) ? null : -A / B };
  if (cerca(B, 0)) return { ok: false, leida: true, lineal: true, pendiente: null };
  const mm = -A / B; const bb = -C / B;
  return { ok: Math.abs(mm - m) < 1e-7 && Math.abs(bb - b) < 1e-7, leida: true, lineal: true, pendiente: mm, corte: bb };
}

/**
 * ¿Dos expresiones son equivalentes? Se comparan en varios valores de sus
 * variables (una letra cada una). mismaExpresion("(a+h)^2", "a^2+2ah+h^2") → true.
 */
export function mismaExpresion(a, b) {
  let fa; let fb;
  try { fa = compilar(a); fb = compilar(b); } catch { return false; }
  const muestras = [[0.7, 1.3, -0.4], [2.1, -0.6, 1.9], [-1.7, 0.45, 3.2], [3.3, 2.2, -2.5], [0.15, -1.1, 0.8]];
  /* Donde las dos no existen (p. ej. ln o √ de un negativo) la muestra no cuenta; donde solo una existe, no son iguales. */
  let validas = 0;
  for (const [u, v, w] of muestras) {
    const env = { x: u, a: v, h: w, t: u + w, q: v - u, y: w - v, b: u * 0.5 + 1, m: v + 2, k: w - 1 };
    let ya; let yb;
    try { ya = fa(env); yb = fb(env); } catch { return false; }
    if (!Number.isFinite(ya) && !Number.isFinite(yb)) continue;
    if (!Number.isFinite(ya) || !Number.isFinite(yb) || Math.abs(ya - yb) > 1e-7 * (1 + Math.abs(ya))) return false;
    validas++;
  }
  return validas >= 2;
}
