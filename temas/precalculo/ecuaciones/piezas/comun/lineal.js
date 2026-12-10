/*
 * ECUACIONES · el modelo exacto de una ecuación lineal (Gen, T6).
 *
 *   a·x + b = c·x + d     con a, b, c, d fracciones exactas {n, d}.
 *   aplicar(ec, op)       hace la MISMA operación en los dos lados (plan Q1):
 *                         op = { t: "+", k } suma k · { t: "+x", k } suma k·x
 *                              { t: "*", k } multiplica · { t: "/", k } divide (k ≠ 0)
 *   resuelta(ec)          → el valor si quedó «x = número» (o «número = x»), si no null.
 *   texLado(a, b)         → TeX de un lado con colores por papel (x cian, constante ámbar).
 *   texOp(op)             → «−6», «÷ 2», «− 2x»… para la ficha rosa que cae en los platos.
 * Sin coma flotante: todo con numeros.js.
 */
import { fraccion, texNumero } from "./numeros.js";

export const Q = (n, d = 1) => fraccion(n, d);
const suma = (p, q) => fraccion(p.n * q.d + q.n * p.d, p.d * q.d);
const mul = (p, q) => fraccion(p.n * q.n, p.d * q.d);
const cero = (p) => p.n === 0;
const uno = (p) => p.n === 1 && p.d === 1;

export function aplicar(ec, op) {
  const k = typeof op.k === "object" ? op.k : Q(op.k);
  if (op.t === "+") return { ...ec, b: suma(ec.b, k), d: suma(ec.d, k) };
  if (op.t === "+x") return { ...ec, a: suma(ec.a, k), c: suma(ec.c, k) };
  if (op.t === "*") return { a: mul(ec.a, k), b: mul(ec.b, k), c: mul(ec.c, k), d: mul(ec.d, k) };
  if (op.t === "/") { const inv = fraccion(k.d, k.n); return { a: mul(ec.a, inv), b: mul(ec.b, inv), c: mul(ec.c, inv), d: mul(ec.d, inv) }; }
  return ec;
}

export function resuelta(ec) {
  if (uno(ec.a) && cero(ec.b) && cero(ec.c)) return ec.d;
  if (cero(ec.a) && cero(ec.d) && uno(ec.c)) return ec.b;
  return null;
}

const texCoef = (a) => {
  if (a.n === a.d) return "";
  if (a.n === -a.d) return "-";
  return a.d === 1 ? `${a.n}` : `${a.n < 0 ? "-" : ""}\\tfrac{${Math.abs(a.n)}}{${a.d}}`;
};
export const LIN = "#4FC9E0", CTE = "#F2C14E", FAC = "#F592CF";
/* Sobre papel claro (platos, hojas) los mismos papeles en tono oscuro, para el contraste. */
export const LIN_P = "#0b7d93", CTE_P = "#8a5f00";

/** TeX de a·x + b (un lado de la balanza). colores = true pinta por papel (plan §6). */
export function texLado(a, b, colores = true, papel = false) {
  const cx = (t) => (colores ? `\\color{${papel ? LIN_P : LIN}}{${t}}` : t);
  const cc = (t) => (colores ? `\\color{${papel ? CTE_P : CTE}}{${t}}` : t);
  const partes = [];
  if (!cero(a)) partes.push(cx(`${texCoef(a)}x`));
  if (!cero(b)) {
    const neg = b.n < 0, abs = texNumero({ n: Math.abs(b.n), d: b.d });
    partes.push(partes.length ? `${neg ? "-" : "+"}${cc(abs)}` : cc(texNumero(b)));
  }
  return partes.length ? partes.join("") : cc("0");
}
export const texEc = (ec, colores = true) => `${texLado(ec.a, ec.b, colores)}=${texLado(ec.c, ec.d, colores)}`;

export function texOp(op) {
  const k = typeof op.k === "object" ? op.k : Q(op.k);
  const abs = texNumero({ n: Math.abs(k.n), d: k.d });
  if (op.t === "+") return `${k.n < 0 ? "-" : "+"}\\,${abs}`;
  if (op.t === "+x") return `${k.n < 0 ? "-" : "+"}\\,${abs === "1" ? "" : abs}x`;
  if (op.t === "*") return `\\times ${texNumero(k)}`;
  return `\\div ${texNumero(k)}`;
}
/** Texto plano para lectores de pantalla y para el detalle del panel. */
export function textoOp(op) {
  const k = typeof op.k === "object" ? op.k : Q(op.k);
  const abs = `${Math.abs(k.n)}${k.d === 1 ? "" : `/${k.d}`}`;
  if (op.t === "+") return `${k.n < 0 ? "restar" : "sumar"} ${abs}`;
  if (op.t === "+x") return `${k.n < 0 ? "restar" : "sumar"} ${abs === "1" ? "" : abs}x`;
  if (op.t === "*") return `multiplicar por ${abs}`;
  return `dividir entre ${abs}`;
}
