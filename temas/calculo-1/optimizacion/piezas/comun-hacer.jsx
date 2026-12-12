/*
 * CÁLCULO 1 · MÁXIMOS, MÍNIMOS, GRÁFICAS Y OPTIMIZACIÓN · lo común de los Hacer de Gen (T11).
 *
 * Hilo (plan §1 y los Aprender O1–O9 de Noether): EL RECAUDO. El estudiante es ANALISTA DE LA
 * SECRETARÍA DE HACIENDA de una ciudad. Teo (zorro) trae los encargos del despacho; el conejo
 * es el pasante que hace las cuentas y se equivoca; el gato comprueba en la pizarra.
 * Todas las fórmulas son MODELOS de ejemplo, y se dice en cada portada (plan §1: «dicho como
 * modelo, no como dato del mundo»). Son OTRAS que las de los Aprender (R(t) = 100t(1 − t),
 * g + 400/g, x³ − 3x), para que los Hacer sean recuperación y no copia:
 *   peaje        I(p) = 12p − p²            (millones por día, p tarifa en miles de pesos)
 *   impuesto     R(t) = (t/100)(800 − 20t) = 8t − 0,2t²   (miles de millones, t tasa en %)
 *   fiscalizar   C(f) = 2f + 200/f          (costo por cada mil millones recaudados)
 *
 * Lo común NO se copia: personajes, escena, ronda, pizarra, Elige, Renglones, Cajones,
 * PreguntaNumero, PreguntaAprox y tangenteSeg vienen de T8 (`../../derivada/piezas/comun-hacer.jsx`,
 * que reexporta T5, T3 y Precálculo). Aquí solo vive lo NUEVO, sin cuento dentro:
 *   candidatos(f, a, b, criticos)   la tabla del método del intervalo cerrado (O2).
 *   <Candidatos>                     esa tabla como columnas de altura f(c): la más alta / baja
 *                                    se marca con forma (▲ / ▼) y texto, no solo con color.
 *   <MiniGrafica>                    una gráfica chica para tocar y emparejar (sirve a cualquier
 *                                    tema que pida «¿cuál es su derivada?»).
 *   <Deslizador>                     un control de rango grande para celular (≥ 44 px).
 */
import { useId } from "react";
import { Plano } from "../../comun/graficos.jsx";

export * from "../../derivada/piezas/comun-hacer.jsx";

export const PAPEL_T11 = "analista de la Secretaría de Hacienda";

export const I = (p) => 12 * p - p * p;
export const R = (t) => 8 * t - 0.2 * t * t;
export const dR = (t) => 8 - 0.4 * t;
export const B = (t) => 800 - 20 * t;
export const Cf = (f) => 2 * f + 200 / f;

/* Número con coma decimal y signo menos tipográfico. */
export const nn = (v, k = 2) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 10 ** k) / 10 ** k).replace(".", ",")).replace("-", "−");

/* Método del intervalo cerrado: los candidatos son los críticos DENTRO de [a, b] y los dos bordes. */
export function candidatos(f, a, b, criticos = []) {
  const xs = [a, ...criticos.filter((c) => c > a && c < b), b].sort((p, q) => p - q);
  const filas = xs.map((x) => ({ x, y: f(x), borde: x === a || x === b }));
  const max = Math.max(...filas.map((r) => r.y)); const min = Math.min(...filas.map((r) => r.y));
  return filas.map((r) => ({ ...r, max: r.y === max, min: r.y === min }));
}

/*
 * <Candidatos filas={candidatos(…)} nombre="I" variable="p" fuera={[6]} />
 * Cada candidato es una columna con su altura f(c). Arriba: el valor; abajo: x y si es borde
 * o crítico. El máximo lleva ▲ y «máximo»; el mínimo ▼ y «mínimo» (nunca solo el color).
 * fuera: críticos que caen fuera del intervalo; se muestran tachados, sin columna.
 */
export function Candidatos({ filas, nombre = "f", variable = "x", fuera = [], unidad = "", mostrarMin = false }) {
  const top = Math.max(...filas.map((r) => Math.abs(r.y)), 1);
  return (
    <div className="ot-cand of-cae" data-candidatos role="table" aria-label={`Candidatos: ${filas.map((r) => `${nombre}(${nn(r.x)}) = ${nn(r.y)}`).join(", ")}`}>
      <div className="ot-cand-cols" role="row">
        {filas.map((r) => (
          <div key={r.x} className="ot-col" role="cell" data-max={r.max ? "1" : undefined} data-min={mostrarMin && r.min ? "1" : undefined}>
            <b className="ot-val">{r.max ? "▲ " : mostrarMin && r.min ? "▼ " : ""}{nn(r.y)}{unidad}</b>
            <span className="ot-barra" style={{ "--h": `${Math.max(6, (Math.abs(r.y) / top) * 100)}%` }} aria-hidden="true" />
            <span className="ot-x">{variable} = {nn(r.x)}</span>
            <small>{r.borde ? "borde" : "crítico"}{r.max ? " · máximo" : mostrarMin && r.min ? " · mínimo" : ""}</small>
          </div>
        ))}
      </div>
      {fuera.length > 0 && <p className="ot-fuera">Crítico fuera del intervalo: {fuera.map((c) => <s key={c}>{variable} = {nn(c)}</s>)} (no cuenta)</p>}
    </div>
  );
}

/* Una gráfica chica que es un botón. marca: "bien" | "mal" | undefined. */
export function MiniGrafica({ id, f, x, y, rotulo, marca, onTocar, deshabilitado = false, alto = 120, titulo }) {
  return (
    <button type="button" className="ot-mini" data-opcion={id} data-marca={marca} disabled={deshabilitado} onClick={onTocar} aria-label={titulo ?? `Gráfica ${rotulo}`}>
      <span className="c1 dg-lienzo"><Plano x={x} y={y} marcas={Math.max(1, Math.round((x[1] - x[0]) / 8))} marcasY={Math.max(1, Math.round((y[1] - y[0]) / 4))} alto={alto} rotuloX="" rotuloY="" titulo={titulo ?? rotulo}
        curvas={[{ f, color: marca === "mal" ? "#F28B6A" : "p", ancho: 3.5 }]} /></span>
      <span className="ot-mini-rot">{rotulo}{marca === "bien" ? " ✓" : marca === "mal" ? " ✗" : ""}</span>
    </button>
  );
}

/* Deslizador grande: etiqueta, valor con formato y pista de 44 px. */
export function Deslizador({ etiqueta, valor, min, max, paso = 1, onCambio, formato = (v) => v }) {
  const idc = useId();
  return (
    <div className="ot-desliza">
      <label htmlFor={idc}>{etiqueta}: <b>{formato(valor)}</b></label>
      <input id={idc} type="range" min={min} max={max} step={paso} value={valor} onChange={(e) => onCambio(Number(e.target.value))} data-deslizador />
    </div>
  );
}

export const CSS_OT = `
.ot-cand { display: grid; gap: 6px; padding: 10px 12px; border-radius: 14px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 18px rgba(0,0,0,.35); }
.ot-cand-cols { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 8px; align-items: end; min-height: 150px; }
.ot-col { display: grid; grid-template-rows: auto 90px auto auto; justify-items: center; gap: 3px; text-align: center; }
.ot-val { font: 800 16px/1.1 "Geist Mono", monospace; color: #1c2a5c; }
.ot-barra { align-self: end; width: 70%; max-width: 46px; height: var(--h); border-radius: 8px 8px 3px 3px; background: #8b8f9c;
  background-image: repeating-linear-gradient(0deg, rgba(255,255,255,.22) 0 3px, transparent 3px 12px); transition: height 600ms ease; }
.ot-col[data-max="1"] .ot-barra { background-color: #b07d00; }
.ot-col[data-max="1"] .ot-val { color: #8a5a00; }
.ot-col[data-min="1"] .ot-barra { background-color: #0b7d93; }
.ot-x { font: 700 13px/1.2 "Geist Mono", monospace; color: #1c2a5c; }
.ot-col small { font: 600 11px/1.2 Geist, sans-serif; color: #555c6b; }
.ot-fuera { margin: 0; font: 600 13px/1.3 Geist, sans-serif; color: #555c6b; }
.ot-fuera s { margin: 0 4px; color: #b23a1e; }
.ot-minis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.ot-mini { display: grid; gap: 2px; padding: 3px; border-radius: 12px; border: 2px solid #3a4560; background: #141925; color: #F4F5F7; cursor: pointer; touch-action: manipulation; min-width: 0; }
.ot-mini .c1-svg { width: 100%; height: auto; display: block; }
.ot-mini-rot { font: 700 13px/1.2 "Geist Mono", monospace; text-align: center; padding: 2px 0; }
.ot-mini[data-marca="bien"] { border-color: #4FC2B2; box-shadow: 0 0 0 3px #4FC2B244; }
.ot-mini[data-marca="mal"] { border-color: #F28B6A; border-style: dashed; opacity: .75; }
.ot-mini:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.ot-desliza { display: grid; gap: 4px; padding: 8px 12px; border-radius: 12px; background: #1b2431; border: 1.5px solid #2f5d6b; }
.ot-desliza label { font: 600 15px/1.3 Geist, sans-serif; color: #C9CDD4; }
.ot-desliza label b { color: #F4F5F7; font-family: "Geist Mono", monospace; }
.ot-desliza input { width: 100%; min-height: 44px; accent-color: #4FC9E0; }
.ot-escena { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #1b2431, #141a24); border: 1.5px solid #2f5d6b; }
.ot-escena p { margin: 0; }
.ot-dato { margin-top: 6px; display: inline-block; padding: 4px 12px; border-radius: 10px; background: #F6F1E7; color: #1c2a5c; font-size: 19px; box-shadow: 0 6px 14px rgba(0,0,0,.35); max-width: 100%; overflow-x: auto; }
.ot-nota { margin: 4px 0 0 !important; font: 600 13px/1.3 Geist, sans-serif; color: #C9CDD4; }
@media (max-width: 360px) { .ot-minis { gap: 4px; } .ot-mini-rot { font-size: 12px; } }
@media (prefers-reduced-motion: reduce) { .ot-barra { transition: none; } }
`;
