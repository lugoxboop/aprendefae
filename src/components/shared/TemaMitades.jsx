/*
 * ═══════════════════════════════════════════════════════════════════════════
 * EL TEMA CON SUS DOS MITADES, COMPARTIDO (Erwin, 10-dic-2026)
 *
 * La cabeza del tema (ceja, título, resumen) y el selector Aprender | Hacer
 * que estrenó Logística. Se sacó de logistica/Tema.jsx tal cual, con las
 * mismas clases, para que la plantilla de materias (VistaMateria: Precálculo,
 * Cálculo 1… de Gobierno) use EXACTAMENTE la misma pieza y no una copia
 * (Mateo: «GRI tiene que ser una copia literal de la FAE»).
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { BORDE, INK, INK_2, SUPERFICIE, TINTA_SOBRE_COLOR } from "../../macro2026/comun/colores-da.js";

export const CSS_TEMA_MITADES = `
.lgt { --lgt-acento: #F8C595; display: grid; gap: 14px; }
.lgt-cabeza { display: grid; gap: 6px; padding: 2px 2px 0; }
.lgt-ceja { margin: 0; font: 600 12px/16px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .1em; color: var(--lgt-acento); }
.lgt-titulo { margin: 0; font: 800 28px/32px var(--planck-font-sans, system-ui, sans-serif); letter-spacing: -.02em; color: ${INK}; overflow-wrap: anywhere; }
.lgt-resumen { margin: 0; font-size: 14px; line-height: 20px; color: ${INK_2}; }
.lgt-mitades { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; border-radius: 999px; background: ${SUPERFICIE}; border: 1px solid ${BORDE}; }
.lgt .lgt-mitad { display: flex; align-items: center; justify-content: center; min-height: 44px; border-radius: 999px; border: 0; background: transparent; color: ${INK_2}; font: 700 14px/18px var(--planck-font-sans, system-ui, sans-serif); cursor: pointer; touch-action: manipulation; }
.lgt .lgt-mitad[aria-pressed="true"] { background: ${INK}; color: ${TINTA_SOBRE_COLOR}; }
.lgt-mitad span { font: 600 12px/16px var(--planck-font-mono, ui-monospace, monospace); opacity: .75; margin-left: 4px; }
.lgt .lgt-mitad:focus-visible { outline: 2px solid ${INK}; outline-offset: 3px; }
`;

/* El selector Aprender | Hacer con la cuenta de cada mitad. */
export function MitadesTema({ mitad, aprender, hacer, onAprender, onHacer }) {
  return (
    <div className="lgt-mitades" role="group" aria-label="Mitad del tema">
      <button type="button" className="lgt-mitad" aria-pressed={mitad === "aprender" ? "true" : "false"} onClick={onAprender} data-mitad-btn="aprender">
        Aprender<span>{aprender}</span>
      </button>
      <button type="button" className="lgt-mitad" aria-pressed={mitad === "hacer" ? "true" : "false"} onClick={onHacer} data-mitad-btn="hacer">
        Hacer<span>{hacer}</span>
      </button>
    </div>
  );
}
