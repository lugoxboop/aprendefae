/*
 * REVISOR DE NÚMEROS (Gen, T1 Números reales) — hasta el revisor común de Célula A (#849).
 *
 * Lee lo que escribe el estudiante y lo vuelve una fracción exacta {n, d} (d > 0).
 * Acepta: enteros con signo («−3», «-3», «+3»), decimales con coma o punto («0,75»),
 * fracciones («5/6», «−2/3», «2/−3»), y espacios sueltos. Nada de calculadora:
 * solo lectura y comparación exacta (sin redondeos de coma flotante).
 *
 *   leerNumero("−6/8")            → { n: -3, d: 4, simplificada: false, forma: "fraccion" }
 *   igual(a, b)                   → mismo número
 *   revisarNumero(texto, { pedida, simplificada, tipicos }) → { ok, motivo, retro }
 *     pedida: número o "a/b"; simplificada: exige fracción irreducible;
 *     tipicos: [{ resp: "2/5", retro: "…" }] errores típicos con su retro propia.
 */
export const mcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
export const mcm = (a, b) => Math.abs(a * b) / mcd(a, b);

export function fraccion(n, d = 1) {
  if (d === 0) return null;
  if (d < 0) { n = -n; d = -d; }
  const g = mcd(n, d);
  return { n: n / g, d: d / g };
}

export function leerNumero(texto) {
  const s = String(texto ?? "").replace(/[−–—]/g, "-").replace(/\s+/g, "").replace(/÷/g, "/");
  if (!s) return null;
  let m = s.match(/^([+-]?)(\d+)\/([+-]?)(\d+)$/);
  if (m) {
    const n = Number(m[2]) * (m[1] === "-" ? -1 : 1);
    const d = Number(m[4]) * (m[3] === "-" ? -1 : 1);
    const f = fraccion(n, d);
    if (!f) return { error: "cero" };
    return { ...f, simplificada: mcd(n, d) === 1, forma: "fraccion" };
  }
  m = s.match(/^([+-]?)(\d*)[.,](\d+)$/);
  if (m) {
    const ent = m[2] || "0", dec = m[3];
    const d = 10 ** dec.length;
    const n = (Number(ent) * d + Number(dec)) * (m[1] === "-" ? -1 : 1);
    return { ...fraccion(n, d), simplificada: true, forma: "decimal" };
  }
  m = s.match(/^([+-]?)(\d+)$/);
  if (m) return { n: Number(m[2]) * (m[1] === "-" ? -1 : 1), d: 1, simplificada: true, forma: "entero" };
  return null;
}

export function aFraccion(v) {
  if (v && typeof v === "object") return fraccion(v.n, v.d);
  if (typeof v === "number") {
    if (Number.isInteger(v)) return { n: v, d: 1 };
    const t = leerNumero(String(v)); return t && { n: t.n, d: t.d };
  }
  const t = leerNumero(v); return t && { n: t.n, d: t.d };
}

export const igual = (a, b) => { const x = aFraccion(a), y = aFraccion(b); return !!x && !!y && x.n === y.n && x.d === y.d; };

/** Texto bonito para mostrar: «−3», «5/6». */
export const verNumero = (v) => { const f = aFraccion(v); if (!f) return String(v); return `${f.n < 0 ? "−" : ""}${Math.abs(f.n)}${f.d === 1 ? "" : `/${f.d}`}`; };
/** TeX: −\tfrac{5}{6}. */
export const texNumero = (v) => { const f = aFraccion(v); if (!f) return String(v); const s = f.n < 0 ? "-" : ""; return f.d === 1 ? `${s}${Math.abs(f.n)}` : `${s}\\tfrac{${Math.abs(f.n)}}{${f.d}}`; };

export function revisarNumero(texto, { pedida, simplificada = false, tipicos = [] } = {}) {
  if (!String(texto ?? "").trim()) return { ok: false, motivo: "vacio" };
  const t = leerNumero(texto);
  if (t?.error === "cero") return { ok: false, motivo: "cero" };
  if (!t) return { ok: false, motivo: "ilegible" };
  for (const tip of tipicos) {
    const v = leerNumero(tip.resp);
    if (v && v.n === t.n && v.d === t.d) return { ok: false, motivo: "tipico", retro: tip.retro };
  }
  if (!igual(t, pedida)) return { ok: false, motivo: "distinto" };
  if (simplificada && t.forma === "fraccion" && !t.simplificada) return { ok: false, motivo: "sin-simplificar" };
  return { ok: true };
}

/** Divisores positivos de n (para primos y M. C. D.). */
export const divisores = (n) => { const r = []; for (let i = 1; i <= n; i++) if (n % i === 0) r.push(i); return r; };
export const esPrimo = (n) => n > 1 && divisores(n).length === 2;
