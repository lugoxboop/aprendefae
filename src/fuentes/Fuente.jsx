/*
 * ═══════════════════════════════════════════════════════════════════════════
 * FUENTE · la línea discreta que dice de dónde sale lo que enseña un Aprender
 *
 * Cerrada es UNA línea pequeña y apagada, debajo del video y de su
 * transcripción: «📖 Fuente · Guía del PMBOK® 6.ª ed., págs. 4–5 y 16».
 * Al tocarla se despliega la referencia completa, las secciones y tablas, y
 * una nota honesta: los personajes y las cifras de la historia son ejemplos;
 * las definiciones salen de ahí.
 *
 * Jerarquía: va de último, en 12 px y en el gris secundario de la casa (INK_2,
 * 9:1 contra el fondo), sin borde ni fondo propio. Nunca dentro del video.
 *
 * Técnica (regla 6, Baseline amplio): <details>/<summary> nativo, sin JS, que
 * ya trae teclado y lector de pantalla. Área táctil de 24 px mínimo.
 *
 * Uso: <Fuente cita={{ obra: "pmbok6", paginas: "4–5 y 16", secciones: ["1.2.1"] }} />
 * Sin cita, no pinta nada (una fuente que no se pudo rastrear no se inventa).
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { BookOpen, ChevronDown } from "lucide-react";
import { OBRAS, esPlural, lineaCorta } from "./obras.js";

const INK = "#f4f5f7";
const INK_2 = "#b6bbc5";
const BORDE = "#3a4a63";

const CSS = `
.fte { margin: 8px 0 0; font: 400 12px/16px var(--planck-font-sans, Inter, system-ui, sans-serif); color: ${INK_2}; text-align: left; }
.fte > summary { display: flex; align-items: flex-start; gap: 6px; min-height: 24px; padding: 4px 0; cursor: pointer; list-style: none; -webkit-tap-highlight-color: transparent; }
.fte > summary::-webkit-details-marker { display: none; }
.fte > summary::marker { content: ""; }
.fte > summary:focus-visible { outline: 2px solid ${INK}; outline-offset: 2px; border-radius: 4px; }
.fte-ico { flex: none; margin-top: 1px; opacity: .85; }
.fte-texto { min-width: 0; overflow-wrap: anywhere; }
.fte-rotulo { font-weight: 700; letter-spacing: .02em; }
.fte-flecha { flex: none; margin-top: 1px; transition: transform .15s ease; }
.fte[open] .fte-flecha { transform: rotate(180deg); }
@media (prefers-reduced-motion: reduce) { .fte-flecha { transition: none; } }
.fte-detalle { margin: 2px 0 0 20px; padding: 6px 0 2px 10px; border-left: 1px solid ${BORDE}; display: grid; gap: 6px; }
.fte-detalle p { margin: 0; }
.fte-ref { color: ${INK}; }
.fte-dato b { font-weight: 600; color: ${INK}; }
.fte-nota { font-style: italic; }
`;

function lista(xs) {
  if (!xs?.length) return null;
  return xs.length === 1 ? xs[0] : `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`;
}

export default function Fuente({ cita, nota = "Los personajes y las cifras de la historia son ejemplos; las definiciones salen de aquí." }) {
  const obra = OBRAS[cita?.obra];
  if (!obra) return null;
  const corta = lineaCorta(cita);
  const unidad = obra.unidad[esPlural(cita.paginas) ? 1 : 0];
  return (
    <details className="fte" data-fuente={cita.obra}>
      <style>{CSS}</style>
      <summary aria-label={`Fuente: ${corta}. Ver la referencia completa`}>
        <BookOpen className="fte-ico" size={14} aria-hidden="true" />
        <span className="fte-texto"><span className="fte-rotulo">Fuente</span> · {corta}</span>
        <ChevronDown className="fte-flecha" size={14} aria-hidden="true" />
      </summary>
      <div className="fte-detalle">
        <p className="fte-ref">{obra.completa}</p>
        <p className="fte-dato"><b>{unidad[0].toUpperCase() + unidad.slice(1)}</b> {cita.paginas}</p>
        {cita.secciones?.length > 0 && (
          <p className="fte-dato"><b>{cita.secciones.length === 1 && !cita.secciones[0].includes("–") ? "Sección" : "Secciones"}</b> {lista(cita.secciones)}</p>
        )}
        {cita.tablas?.length > 0 && <p className="fte-dato"><b>Ver</b> {lista(cita.tablas)}</p>}
        {cita.ademas?.map((a) => <p key={a} className="fte-dato"><b>Además</b> {a}</p>)}
        {nota && <p className="fte-nota">{nota}</p>}
      </div>
    </details>
  );
}
