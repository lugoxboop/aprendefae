/*
 * Álgebra mínima del piloto de Precálculo (Noether).
 *
 * Lee lo que el estudiante escribe («2x(x+3)», «(x−2)(x+2)», «x^2+5x+6»,
 * «x²−9»), decide si es EQUIVALENTE a la respuesta esperada (prueba en varios
 * valores de x) y si está en FORMA FACTORIZADA (y por completo). También
 * reconoce los errores típicos del plan (E-a … E-j) que cada ejercicio declara.
 *
 * Es la versión aislada del piloto. Cuando la Célula A entregue el revisor de
 * equivalencia y el teclado matemático, esto se reemplaza por el común con la
 * misma interfaz: revisar(escrito, ejercicio) → { estado, codigo, mensaje }.
 */

/* ─── Lectura ──────────────────────────────────────────────────────────── */

const SUPER = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };

export function normalizar(texto) {
  let s = String(texto ?? "")
    .replace(/[−–—]/g, "-")
    .replace(/[·×∙*]/g, "*")
    .replace(/÷/g, "/")
    .replace(/\s+/g, "")
    .replace(/X/g, "x");
  s = s.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m) => "^" + [...m].map((c) => SUPER[c]).join(""));
  return s;
}

function tokens(s) {
  const out = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.,]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.,]/.test(s[j])) j++;
      out.push({ t: "num", v: parseFloat(s.slice(i, j).replace(",", ".")) });
      i = j;
    } else if (/[a-z]/.test(c)) {
      out.push({ t: "var", v: c });
      i++;
    } else if ("+-*/^()".includes(c)) {
      out.push({ t: c });
      i++;
    } else {
      throw new Error("símbolo");
    }
  }
  /* Multiplicación implícita: 2x, x(…), )(, )x, 2(…), x x */
  const res = [];
  for (let k = 0; k < out.length; k++) {
    const a = res[res.length - 1];
    const b = out[k];
    if (a && (a.t === "num" || a.t === "var" || a.t === ")") && (b.t === "num" || b.t === "var" || b.t === "(")) {
      if (!(a.t === "num" && b.t === "num")) res.push({ t: "*", implicito: true });
    }
    res.push(b);
  }
  return res;
}

/* Árbol: {op:"+"|"*"|"^"|"neg"|"/", a, b} | {num} | {var} */
export function leer(texto) {
  const tk = tokens(normalizar(texto));
  if (!tk.length) throw new Error("vacío");
  let p = 0;
  const ver = () => tk[p];
  const tomar = (t) => {
    if (!tk[p] || tk[p].t !== t) throw new Error("se esperaba " + t);
    return tk[p++];
  };
  function suma() {
    let n = producto();
    while (ver() && (ver().t === "+" || ver().t === "-")) {
      const op = tk[p++].t;
      const d = producto();
      n = { op: "+", a: n, b: op === "-" ? { op: "neg", a: d } : d };
    }
    return n;
  }
  function producto() {
    let n = unario();
    while (ver() && (ver().t === "*" || ver().t === "/")) {
      const op = tk[p++].t;
      const d = unario();
      n = { op, a: n, b: d };
    }
    return n;
  }
  function unario() {
    if (ver() && ver().t === "-") { p++; return { op: "neg", a: unario() }; }
    if (ver() && ver().t === "+") { p++; return unario(); }
    return potencia();
  }
  function potencia() {
    const base = atomo();
    if (ver() && ver().t === "^") { p++; return { op: "^", a: base, b: unarioExp() }; }
    return base;
  }
  function unarioExp() {
    if (ver() && ver().t === "-") { p++; return { op: "neg", a: atomo() }; }
    return atomo();
  }
  function atomo() {
    const t = ver();
    if (!t) throw new Error("incompleto");
    if (t.t === "num") { p++; return { num: t.v }; }
    if (t.t === "var") { p++; return { var: t.v }; }
    if (t.t === "(") { p++; const n = suma(); tomar(")"); return { op: "()", a: n }; }
    throw new Error("inesperado");
  }
  const arbol = suma();
  if (p !== tk.length) throw new Error("sobra");
  return arbol;
}

export function evaluar(n, x) {
  if ("num" in n) return n.num;
  if ("var" in n) return x;
  switch (n.op) {
    case "+": return evaluar(n.a, x) + evaluar(n.b, x);
    case "*": return evaluar(n.a, x) * evaluar(n.b, x);
    case "/": return evaluar(n.a, x) / evaluar(n.b, x);
    case "^": return Math.pow(evaluar(n.a, x), evaluar(n.b, x));
    case "neg": return -evaluar(n.a, x);
    case "()": return evaluar(n.a, x);
    default: return NaN;
  }
}

/* ─── Equivalencia ─────────────────────────────────────────────────────── */

const PUNTOS = [-2.7, -1.3, -0.4, 0.6, 1.9, 3.1, 4.7];

export function equivalentes(a, b) {
  try {
    const A = typeof a === "string" ? leer(a) : a;
    const B = typeof b === "string" ? leer(b) : b;
    let comparados = 0;
    for (const x of PUNTOS) {
      const va = evaluar(A, x);
      const vb = evaluar(B, x);
      if (!Number.isFinite(va) || !Number.isFinite(vb)) continue;
      comparados++;
      if (Math.abs(va - vb) > 1e-7 * Math.max(1, Math.abs(va), Math.abs(vb))) return false;
    }
    return comparados >= 4;
  } catch {
    return false;
  }
}

/* ─── Forma factorizada ────────────────────────────────────────────────── */

function sinParentesis(n) {
  while (n && n.op === "()") n = n.a;
  return n;
}

/* Los factores de un producto en la raíz (quitando signos y paréntesis). */
export function factores(n) {
  n = sinParentesis(n);
  if (n.op === "neg") return factores(n.a);
  if (n.op === "*") return [...factores(n.a), ...factores(n.b)];
  if (n.op === "^" && "num" in sinParentesis(n.b)) {
    const k = sinParentesis(n.b).num;
    if (Number.isInteger(k) && k > 1 && k < 6) return Array(k).fill(sinParentesis(n.a));
  }
  return [n];
}

const esConstante = (n) => {
  const v1 = evaluar(n, 1.37), v2 = evaluar(n, -2.11);
  return Math.abs(v1 - v2) < 1e-9;
};

/* Coeficientes enteros de un polinomio en x de grado ≤ 4 (o null). */
export function coeficientes(n) {
  const xs = [0, 1, -1, 2, -2];
  const ys = xs.map((x) => evaluar(n, x));
  if (ys.some((y) => !Number.isFinite(y))) return null;
  /* Interpolación de Lagrange → coeficientes (sistema 5×5 de Vandermonde). */
  const M = xs.map((x, i) => [...[0, 1, 2, 3, 4].map((k) => Math.pow(x, k)), ys[i]]);
  for (let c = 0; c < 5; c++) {
    let piv = c;
    for (let r = c + 1; r < 5; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    [M[c], M[piv]] = [M[piv], M[c]];
    for (let r = 0; r < 5; r++) {
      if (r === c) continue;
      const f = M[r][c] / M[c][c];
      for (let k = c; k < 6; k++) M[r][k] -= f * M[c][k];
    }
  }
  const co = M.map((fila, i) => fila[5] / fila[i]);
  /* Comprueba en un punto que no usó (si no es polinomio de grado ≤ 4, falla). */
  const prueba = co.reduce((s, c, k) => s + c * Math.pow(3, k), 0);
  if (Math.abs(prueba - evaluar(n, 3)) > 1e-6 * Math.max(1, Math.abs(prueba))) return null;
  const redondos = co.map((c) => Math.round(c));
  if (redondos.some((r, i) => Math.abs(r - co[i]) > 1e-7)) return null;
  return redondos;
}

const mcd = (a, b) => (b === 0 ? Math.abs(a) : mcd(b, a % b));

/* ¿Este factor (no constante) se puede seguir factorizando con enteros? */
export function seSigueFactorizando(n) {
  const co = coeficientes(n);
  if (!co) return false;
  let grado = 4;
  while (grado > 0 && co[grado] === 0) grado--;
  if (grado === 0) return false;
  const usados = co.slice(0, grado + 1);
  const contenido = usados.reduce((g, c) => mcd(g, c), 0);
  if (contenido > 1) return true;
  /* Raíz racional p/q con p | c0 y q | c_n → hay factor lineal. */
  if (grado >= 2) {
    if (co[0] === 0) return true; /* x es factor */
    const divs = (k) => { const r = []; for (let d = 1; d <= Math.abs(k); d++) if (k % d === 0) r.push(d); return r; };
    for (const p of divs(co[0])) for (const q of divs(co[grado])) for (const s of [1, -1]) {
      const x = (s * p) / q;
      const v = usados.reduce((acc, c, k) => acc + c * Math.pow(x, k), 0);
      if (Math.abs(v) < 1e-9) return true;
    }
    if (grado === 4) {
      /* Producto de dos cuadráticos (x⁴−5x²+4 ya lo atrapa la raíz; x⁴+4 no se pide). */
      return false;
    }
  }
  return false;
}

/*
 * estado:
 *   "bien"        equivalente y factorizada por completo
 *   "a-medias"    equivalente y factorizada, pero un factor se puede seguir
 *   "desarrollada" equivalente pero no es producto
 *   "error"       no equivalente (con codigo si coincide con un error típico)
 *   "ilegible"    no se pudo leer
 */
export function revisar(escrito, ejercicio) {
  const { errores = [], pideFactorizada = true } = ejercicio;
  const respuestas = ejercicio.respuestas || [ejercicio.respuesta];
  let arbol;
  try {
    arbol = leer(escrito);
  } catch {
    return { estado: "ilegible" };
  }
  const respuesta = respuestas.find((r) => equivalentes(arbol, r));
  if (respuesta) {
    /* Aritmética (T1, jerarquía): equivalente no basta si aún quedan operaciones de ese
       escalón. `sinOperar` es una expresión regular sobre lo escrito ya normalizado. */
    if (ejercicio.sinOperar && new RegExp(ejercicio.sinOperar).test(normalizar(escrito)))
      return { estado: "desarrollada", mensaje: ejercicio.mensajeSinOperar || "Es equivalente, pero todavía quedan operaciones por hacer." };
    if (!pideFactorizada) return { estado: "bien" };
    const fs = factores(arbol).filter((f) => !esConstante(f));
    const total = factores(arbol);
    if (total.length < 2 || fs.length === 0) return { estado: "desarrollada" };
    if (fs.length === 1 && total.length === 1) return { estado: "desarrollada" };
    if (fs.some((f) => seSigueFactorizando(f))) return { estado: "a-medias" };
    return { estado: "bien" };
  }
  for (const e of errores) {
    if (equivalentes(arbol, e.expresion)) return { estado: "error", codigo: e.codigo, mensaje: e.mensaje };
  }
  return { estado: "error" };
}
