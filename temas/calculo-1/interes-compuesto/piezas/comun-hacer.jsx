/*
 * Común de los Hacer de Cálculo 1 · T6 interés compuesto (Gen).
 *
 * Todo lo de oficina, ronda, pizarra, PreguntaAprox, libreta de renglones y fórmulas viene de
 * T5 (`../../exponenciales-logaritmos/piezas/comun-hacer.jsx`); aquí solo lo nuevo:
 *  - PAPEL del hilo de T6 (deuda pública, plan §1).
 *  - IlustradoM / EscenaM: los ilustrados de dinero del catálogo de Macro (billetes, monedas,
 *    alcancía, edificio de gobierno, ventanilla), ya revisados y publicados.
 *  - monto(): A = P(1 + r/n)^{nt} y A = Pe^{rt} (n = Infinity), sin cuento: lo reutiliza
 *    cualquier materia que necesite interés compuesto (Finanzas, Macro).
 *  - texMonto(): la fórmula con los colores de los Aprender de Noether (A violeta, P ámbar,
 *    r rosa, t cian), para que el Hacer y el Aprender se lean igual.
 *  - FichaPrestamo: la ficha con P, r, n y t, cada dato con su color Y su letra (no solo color).
 */
import { Ilustrado as IlustradoMacro, rutaIlustrado as rutaIlustradoMacro } from "../../../../src/macro2026/comun/ilustrados.jsx";

export * from "../../exponenciales-logaritmos/piezas/comun-hacer.jsx";

export const PAPEL = "analista de la deuda pública del Ministerio de Hacienda";

export const IlustradoM = IlustradoMacro;
export const rutaIlustradoM = rutaIlustradoMacro;
/* Retro de cierre para PreguntaAprox: va AL FINAL de los típicos (atrapa cualquier otro número). */
export const OTRO = (retro) => ({ valor: 0, tol: Infinity, retro });

/* Escena con piso: ilustrado de Macro a la izquierda/derecha y la mascota al centro. */
export function EscenaM({ izq = null, mascota, der = null, alto = 210 }) {
  const img = (o) => <IlustradoMacro id={o.id} alto={o.alto ?? 84} style={{ marginBottom: o.abajo ?? 22, maxWidth: 112, height: "auto" }} />;
  return (
    <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 2, padding: "10px 6px 0", minHeight: alto }}>
      {izq && img(izq)}
      {mascota}
      {der && img(der)}
    </div>
  );
}

/** Monto final. n = Infinity → capitalización continua. */
export function monto(P, r, n, t) {
  if (n === Infinity) return P * Math.exp(r * t);
  return P * (1 + r / n) ** (n * t);
}
/** Tasa efectiva anual (en decimal). */
export const efectiva = (r, n) => (n === Infinity ? Math.exp(r) - 1 : (1 + r / n) ** n - 1);

export const NOMBRE_N = { 1: "anual", 2: "semestral", 4: "trimestral", 12: "mensual", 365: "diaria", 8760: "cada hora", Infinity: "continua" };

/* Colores de los Aprender (Noether): sobre papel crema, en tono oscuro (contraste AA). */
export const CI = { A: "#5b3fc4", P: "#9a6b00", r: "#b0277a", t: "#0b7d93" };
const col = (k, s) => `{\\color{${CI[k]}}{${s}}}`;
export const texNum = (x) => String(x).replace(".", "{,}");
/** La fórmula con letras o con números: vals = { P, r, n, t } (cualquiera puede faltar → letra). */
export function texMonto(vals = {}) {
  const P = col("P", vals.P != null ? texNum(vals.P) : "P");
  const r = col("r", vals.r != null ? texNum(vals.r) : "r");
  const t = col("t", vals.t != null ? texNum(vals.t) : "t");
  const n = vals.n != null ? String(vals.n) : "n";
  if (vals.n === Infinity) return `${col("A", "A")} = ${P}\\,e^{${r}\\cdot ${t}}`;
  const nt = vals.n != null && vals.t != null ? `${n}\\cdot ${t}` : `${n}${t}`;
  return `${col("A", "A")} = ${P}\\left(1 + \\dfrac{${r}}{${n}}\\right)^{${nt}}`;
}

/* La ficha del préstamo: cada dato con su letra, su color y su unidad (2 × 2 fichas). */
export function FichaPrestamo({ P, unidad = "", tasa, n, t, titulo = "Ficha de la deuda", mascota = null }) {
  const filas = [
    ["P", "capital inicial", `${String(P).replace(".", ",")}${unidad ? ` ${unidad}` : ""}`],
    ["r", "tasa anual", `${String(tasa).replace(".", ",")} %`],
    ["n", "capitaliza", NOMBRE_N[n] ?? `${n} veces al año`],
    ["t", "tiempo", `${String(t).replace(".", ",")} años`],
  ];
  return (
    <div className="ic-ficha" role="group" aria-label={titulo}>
      <div className="ic-ficha-cab">{mascota}<p className="ic-ficha-tit">{titulo}</p></div>
      <div className="ic-ficha-rej">
        {filas.map(([k, nom, val]) => (
          <p key={k} className="ic-ficha-fila"><b style={{ color: CI[k] ?? "#1c2a5c" }}>{k}</b><span>{nom}</span><strong>{val}</strong></p>
        ))}
      </div>
    </div>
  );
}

export const CSS_IC = `
.ic-ficha { display: grid; gap: 6px; padding: 8px 10px 10px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c;
  box-shadow: 0 8px 18px rgba(0,0,0,.4); border-top: 6px solid #9a6b00; }
.ic-ficha p { margin: 0; }
.ic-ficha-cab { display: flex; align-items: flex-end; gap: 8px; min-height: 40px; }
.ic-ficha-tit { font: 700 12.5px/1.3 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #565C66; padding-bottom: 6px; }
.ic-ficha-rej { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px; }
.ic-ficha-fila { display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 8px; align-items: center;
  padding: 6px 8px; border-radius: 10px; background: #fffdf7; border: 1.5px solid #e2d8c4; }
.ic-ficha-fila b { grid-row: 1 / 3; font: 800 24px/1 "Geist Mono", monospace; font-style: italic; }
.ic-ficha-fila span { font: 600 11.5px/1.2 Geist, sans-serif; letter-spacing: .04em; text-transform: uppercase; color: #565C66; }
.ic-ficha-fila strong { font: 700 16px/1.25 "Geist Mono", monospace; overflow-wrap: anywhere; }
.ic-duo { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 10px; align-items: end; }
@media (max-width: 340px) { .ic-ficha-fila strong { font-size: 14.5px; } }
`;
