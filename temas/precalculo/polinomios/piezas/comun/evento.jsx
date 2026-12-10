/*
 * OPERACIONES CON POLINOMIOS · EL EVENTO DE LA OFICINA — lo común propio del T3 (Gen).
 *
 * Hilo de historia (plan.md §1): la oficina de cooperación organiza un evento.
 * Teo (zorro con gorra) lo organiza; el estudiante es el ANALISTA DE PRESUPUESTOS
 * (el mismo papel del T2) que saca el ingreso, el costo promedio y revisa las
 * cuentas del pasante (conejo). El gato con gafas comprueba poniendo números.
 * Cifras inventadas, y se dice.
 *
 * Aquí viven:
 *   P(...)            polinomio en x como lista de términos [c, e] (coeficiente, exponente).
 *   mul, suma, texP   multiplicar, sumar y escribir en TeX (orden de mayor a menor grado).
 *   <TablaProductos>  la tabla de productos de P3: cada término de un lado por cada
 *                     término del otro. Con todos los términos positivos es ÁREA
 *                     (anchos proporcionales, como el rectángulo partido del piloto);
 *                     con signos es TABLA (sin baldosas), y lo dice (plan §1, fidelidad).
 *   <Semejantes>      los productos de la tabla se mueven a juntarse por grado.
 * Colores (plan §6, los de factorización): grado ≥ 2 violeta, x cian, constante
 * ámbar, lo que reparte rosa. Ningún color va solo: cada casilla lleva su término escrito.
 */
import Formula from "../../../../../src/mate/Formula.jsx";
import { COLOR } from "./oficina.jsx";

export const COL_GRADO = (e) => (e >= 2 ? "#B9A4FF" : e === 1 ? COLOR.pos : COLOR.den);

/* ─── Polinomios en x: [[c, e], …] ─── */
export function normalP(p) {
  const m = new Map();
  for (const [c, e] of p) m.set(e, (m.get(e) ?? 0) + c);
  return [...m.entries()].filter(([, c]) => c !== 0).map(([e, c]) => [c, e]).sort((a, b) => b[1] - a[1]);
}
export const suma = (a, b) => normalP([...a, ...b]);
export const mul = (a, b) => normalP(a.flatMap(([c1, e1]) => b.map(([c2, e2]) => [c1 * c2, e1 + e2])));
export const productos = (a, b) => a.map(([c1, e1]) => b.map(([c2, e2]) => [c1 * c2, e1 + e2]));

/** Un término en TeX. primero: sin «+» delante. */
export function texT([c, e], primero = false, letra = "x") {
  const s = c < 0 ? "-" : primero ? "" : "+";
  const n = Math.abs(c);
  const lit = e === 0 ? "" : e === 1 ? letra : `${letra}^{${e}}`;
  return `${s}${lit && n === 1 ? "" : n}${lit}`;
}
export const texP = (p, letra = "x") => (p.length ? p.map((t, k) => texT(t, k === 0, letra)).join("") : "0");
/** Para el revisor: «3x^2-5x+12». */
export const textoP = (p, letra = "x") => texP(p, letra).replace(/\{|\}/g, "");
/** Valor exacto en x = v. */
export const valorP = (p, v) => p.reduce((s, [c, e]) => s + c * v ** e, 0);

export const CSS_EV = `
.ev-tabla { display: grid; gap: 4px; padding: 10px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; }
.ev-tabla__rej { display: grid; gap: 3px; align-items: stretch; }
.ev-lado { display: grid; place-items: center; min-height: 34px; padding: 2px 4px; border-radius: 8px; font-size: 16px; color: #F4F5F7; background: #262A32; }
.ev-lado[data-reparte="1"] { background: rgba(245,146,207,.18); outline: 1.5px solid #F592CF; }
.ev-celda { position: relative; display: grid; place-items: center; min-height: 52px; padding: 4px 2px; border-radius: 8px; border: 2px solid; font-size: 16px; color: #F4F5F7; overflow: hidden; }
.ev-celda[data-area="1"] { background-image: repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0 1px, transparent 1px 12px), repeating-linear-gradient(90deg, rgba(255,255,255,.06) 0 1px, transparent 1px 12px); }
.ev-celda[data-oculta="1"] { border-style: dashed; border-color: #6F86FF !important; background: rgba(111,134,255,.08) !important; color: #C9D2FF; font: 700 18px/1 "Geist Mono", monospace; cursor: pointer; }
.ev-celda[data-oculta="1"]:focus-visible { outline: 3px solid #F2C14E; outline-offset: 1px; }
.ev-celda .katex { font-size: 1.05em; }
.ev-modo { margin: 0; font: 600 12px/1.35 Geist, Inter, sans-serif; color: #B6BBC5; text-align: center; }
.ev-junta { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; align-items: center; padding: 10px 8px; border-radius: 12px; background: #151a26; border: 1px dashed #3A3F49; min-height: 56px; }
.ev-grupo { display: inline-flex; align-items: center; gap: 3px; padding: 5px 8px; border-radius: 10px; border: 2px solid; font-size: 16px; color: #F4F5F7; animation: ev-junta 560ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes ev-junta { from { transform: translateY(-26px) scale(.85); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes ev-revela { from { transform: rotateY(90deg); } to { transform: none; } }
.ev-revela { animation: ev-revela 380ms cubic-bezier(.3,.9,.4,1) both; }
@media (prefers-reduced-motion: reduce) { .ev-grupo, .ev-revela { animation: none; } }
`;

/**
 * Tabla de productos. filas y cols: polinomios [[c,e]]. visibles: Set de "i-j".
 * Si todos los términos son positivos se dibuja como área (anchos ∝ tamaño, con x ≈ 3 solo para el dibujo).
 * reparte: true si la fila es un monomio que reparte (rosa, P2).
 */
export function TablaProductos({ filas, cols, visibles, onTocar, reparte = false, etiqueta, letra = "x" }) {
  const area = [...filas, ...cols].every(([c]) => c > 0);
  const peso = ([c, e]) => (area ? Math.max(1, Math.min(6, Math.abs(c) * 3 ** e)) : 1); // x ≈ 3 solo para el dibujo
  const plantillaC = `minmax(44px, .7fr) ${cols.map((t) => `minmax(0, ${peso(t)}fr)`).join(" ")}`;
  const altos = filas.map((t) => (area ? Math.round(40 + 7 * peso(t)) : 52));
  const prod = productos(filas, cols);
  return (
    <div className="ev-tabla" role="table" aria-label={etiqueta ?? `Tabla de productos: (${textoP(filas, letra)}) por (${textoP(cols, letra)})`} data-tabla>
      <div className="ev-tabla__rej" style={{ gridTemplateColumns: plantillaC }}>
        <span className="ev-lado" style={{ background: "transparent", fontSize: 18, color: "#B6BBC5" }}>×</span>
        {cols.map((t, j) => <span key={j} className="ev-lado"><Formula tex={texT(t, true, letra)} /></span>)}
        {filas.map((tf, i) => (
          <div key={i} style={{ display: "contents" }}>
            <span className="ev-lado" data-reparte={reparte ? "1" : "0"} style={{ minHeight: altos[i] }}><Formula tex={texT(tf, true, letra)} /></span>
            {cols.map((_, j) => {
              const t = prod[i][j];
              const ver = !visibles || visibles.has(`${i}-${j}`);
              const col = COL_GRADO(t[1]);
              if (!ver) {
                return (
                  <button key={j} type="button" className="ev-celda" data-oculta="1" data-celda={`${i}-${j}`} style={{ minHeight: altos[i] }}
                    disabled={!onTocar} onClick={() => onTocar?.(i, j)} aria-label={`Casilla: ${textoP([tf], letra)} por ${textoP([cols[j]], letra)}`}>?</button>
                );
              }
              return (
                <span key={j} className="ev-celda ev-revela" data-area={area ? "1" : "0"} data-celda={`${i}-${j}`}
                  style={{ minHeight: altos[i], borderColor: col, background: `${col}22` }}>
                  <Formula tex={texT(t, true, letra)} />
                </span>
              );
            })}
          </div>
        ))}
      </div>
      <p className="ev-modo">{area ? "Todos los términos son positivos: cada casilla es un pedazo del área." : "Hay signos: es tabla de productos, sin áreas. El signo va con su término."}</p>
    </div>
  );
}

/** Los productos se juntan por grado (términos semejantes) y muestran su suma. */
export function Semejantes({ terminos, letra = "x" }) {
  const grados = [...new Set(terminos.map(([, e]) => e))].sort((a, b) => b - a);
  return (
    <div className="ev-junta" data-semejantes aria-label="Términos semejantes juntos">
      {grados.map((g, k) => {
        const grupo = terminos.filter(([, e]) => e === g);
        const tot = grupo.reduce((s, [c]) => s + c, 0);
        const col = COL_GRADO(g);
        return (
          <span key={g} className="ev-grupo" style={{ borderColor: col, animationDelay: `${k * 160}ms` }}>
            {grupo.length > 1 ? <Formula tex={`(${grupo.map((t, i) => texT(t, i === 0, letra)).join("")})=${tot === 0 ? "0" : texT([tot, g], true, letra)}`} /> : <Formula tex={texT(grupo[0], true, letra)} />}
          </span>
        );
      })}
    </div>
  );
}
