/*
 * CÁLCULO 1 · RAZONES DE CAMBIO Y MARGINALIDAD · lo común de los Hacer de Gen (T10).
 *
 * Hilo (plan §1 y los Aprender Z1–Z5 de Noether): EL COSTO DE UNA POLÍTICA PÚBLICA. El
 * estudiante es ANALISTA DE PRESUPUESTO de un subsidio de transporte estudiantil. Teo (zorro)
 * trae los encargos del tablero del programa; el conejo es el pasante que redacta el informe y
 * se equivoca; el gato comprueba con la regla (tangente) y con la calculadora.
 * Cifras de ejemplo, y se dice: el costo del subsidio es K(q) = 72 + 6q + 0,5q² (millones de
 * pesos, q en miles de beneficiarios). Es OTRO costo que el de los Aprender
 * (C(q) = 100 + 12q + 0,5q², talleres), para que los Hacer sean recuperación y no copia; se
 * llama K para no chocar con el de Noether ni con «C» del plan. K′(q) = 6 + q; el costo exacto del
 * mil siguiente es K(q+1) − K(q) = 6,5 + q (difieren en 0,5, como en Z2); el costo promedio
 * k(q) = K(q)/q tiene su mínimo en q = 12, donde k = K′ = 18.
 *
 * Lo común NO se copia: personajes, escena, ronda, pizarra, PreguntaTasa, PreguntaAprox,
 * Renglones, Elige y el Velocímetro vienen de T8 (`../../derivada/piezas/comun-hacer.jsx`, que
 * reexporta T5, T3 y Precálculo). Aquí solo vive lo NUEVO:
 *   K, dK, kProm             el costo del subsidio, su marginal y su promedio.
 *   <FraseTasa>              la frase de la derivada en cinco casillas que se llenan tocando
 *                            fichas (dónde, qué cambia, sentido, qué tan rápido, unidades).
 *                            Sin cuento dentro: las casillas y fichas entran por props; la usa
 *                            cualquier materia que interprete una derivada.
 */
import { useState } from "react";
import { RetroOF } from "../../derivada/piezas/comun-hacer.jsx";

export * from "../../derivada/piezas/comun-hacer.jsx";

export const PAPEL_T10 = "analista de presupuesto del subsidio de transporte";

export const K = (q) => 72 + 6 * q + 0.5 * q * q;
export const dK = (q) => 6 + q;
export const kProm = (q) => K(q) / q;

/* Las cinco casillas de la frase, con su pregunta (como en Z5). */
export const CASILLAS = [
  { id: "donde", pide: "¿dónde?", color: "#4FC9E0" },
  { id: "que", pide: "¿qué cambia?", color: "#B9A4FF" },
  { id: "sentido", pide: "¿sube o baja?", color: "#4FC2B2" },
  { id: "cuanto", pide: "¿qué tan rápido?", color: "#F592CF" },
  { id: "unidad", pide: "¿en qué unidades?", color: "#F2C14E" },
];

/*
 * <FraseTasa fichas={{ donde: [{ id, texto, bien?, retro }], … }} onResuelta onFallo />
 * Se llena en orden, una casilla a la vez: la activa muestra sus fichas (barajadas fuera).
 * Una ficha mala marca la casilla en coral con su retro y deja probar otra.
 * onResuelta({ ok }) al llenar la última (ok = sin fallos).
 */
export function FraseTasa({ fichas, onResuelta, onFallo, final = "." }) {
  const [llenas, setLlenas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [malas, setMalas] = useState({});
  const activa = CASILLAS.find((c) => !llenas[c.id]);
  function tocar(f) {
    if (!activa) return;
    if (f.bien) {
      const n = { ...llenas, [activa.id]: f.texto }; setLlenas(n); setRetro(f.retro ? { estado: "bien", texto: f.retro } : null); setMalas({});
      if (CASILLAS.every((c) => n[c.id])) onResuelta?.({ ok: fallos === 0 });
      return;
    }
    setFallos((k) => k + 1); onFallo?.(activa.id);
    setMalas((m) => ({ ...m, [f.id]: true })); setRetro({ estado: "mal", texto: f.retro });
  }
  return (
    <div className="rz-frase-caja">
      <p className="rz-frase" aria-live="polite" data-frase>
        {CASILLAS.map((c, k) => (
          <span key={c.id} className="rz-hueco" data-llena={llenas[c.id] ? "1" : undefined} data-activa={activa?.id === c.id ? "1" : undefined} style={{ "--c": c.color }}>
            <b>{llenas[c.id] ?? "____"}</b>
            <small>{k + 1}. {c.pide}</small>
          </span>
        ))}
        {!activa && <span className="rz-punto">{final}</span>}
      </p>
      {activa && (
        <div className="rz-fichas" role="group" aria-label={`Fichas para ${activa.pide}`}>
          <p className="of-rotulo" style={{ width: "100%", margin: 0 }}>Casilla {CASILLAS.indexOf(activa) + 1}: {activa.pide}</p>
          {fichas[activa.id].map((f) => (
            <button key={f.id} type="button" className="rz-ficha" data-ficha={f.id} data-mala={malas[f.id] ? "1" : undefined} disabled={!!malas[f.id]}
              style={{ "--c": activa.color }} onClick={() => tocar(f)}>{f.texto}</button>
          ))}
        </div>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
    </div>
  );
}

export const CSS_RZ = `
.rz-tablero { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #1b2431, #141a24); border: 1.5px solid #2f5d6b; }
.rz-tablero p { margin: 0; }
.rz-dato { margin-top: 6px; display: inline-block; padding: 4px 12px; border-radius: 10px; background: #F6F1E7; color: #1c2a5c; font-size: 20px; box-shadow: 0 6px 14px rgba(0,0,0,.35); max-width: 100%; overflow-x: auto; }
.rz-frase-caja { display: grid; gap: 10px; }
.rz-frase { margin: 0; display: flex; flex-wrap: wrap; gap: 6px; align-items: flex-start; padding: 12px; border-radius: 14px; background: #F6F1E7; color: #1c2a5c;
  box-shadow: 0 8px 18px rgba(0,0,0,.35); }
.rz-hueco { display: inline-grid; gap: 2px; min-width: 70px; padding: 4px 8px 3px; border-radius: 9px; border: 2px dashed #8b8f9c; background: #fffdf7; }
.rz-hueco b { font: 800 16px/1.25 Geist, sans-serif; color: #1c2a5c; }
.rz-hueco small { font: 600 11px/1.2 Geist, sans-serif; color: #555c6b; }
.rz-hueco[data-activa="1"] { border-color: #1c2a5c; border-style: solid; box-shadow: 0 0 0 3px #6F86FF66; }
.rz-hueco[data-llena="1"] { border-style: solid; border-color: var(--c); background: color-mix(in srgb, var(--c) 22%, #fffdf7); }
.rz-punto { font: 800 20px/1 Geist, sans-serif; align-self: center; }
.rz-fichas { display: flex; flex-wrap: wrap; gap: 8px; }
.rz-ficha { min-height: 44px; padding: 8px 14px; border-radius: 12px; border: 2px solid var(--c); background: #1d2129; color: #F4F5F7;
  font: 700 15px/1.25 Geist, sans-serif; cursor: pointer; touch-action: manipulation; text-align: left; }
.rz-ficha[data-mala="1"] { border-color: #F28B6A; color: #F28B6A; text-decoration: line-through; opacity: .8; }
.rz-ficha:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.rz-barras { display: grid; gap: 8px; padding: 10px 12px; border-radius: 14px; background: #141925; border: 1.5px solid #3a4560; }
.rz-barra { display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; align-items: center; }
.rz-barra span { font: 600 13px/1.25 Geist, sans-serif; color: #C9CDD4; }
.rz-barra b { font: 800 16px/1 "Geist Mono", monospace; color: #F4F5F7; }
.rz-barra i { grid-column: 1 / -1; display: block; height: 14px; border-radius: 7px; background: var(--c); width: var(--w); transition: width 700ms ease; }
.rz-barra i[data-guion="1"] { background: repeating-linear-gradient(90deg, var(--c) 0 10px, transparent 10px 14px); border: 2px solid var(--c); height: 10px; }
@media (prefers-reduced-motion: reduce) { .rz-barra i { transition: none; } }
`;
