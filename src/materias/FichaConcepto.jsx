/*
 * APRENDER «FICHA» — el repaso corto de un concepto, armado solo desde el
 * mapa de bases (src/bases/mapa.js): idea, ejemplos con fórmulas y sus bases.
 * Es lo mismo que muestra el panel «¿Te perdiste?», ahora como pieza de la
 * materia. Al terminar queda repasada (el panel y el diagnóstico lo saben).
 */
import Formula from "../mate/Formula.jsx";
import { Boton } from "../macro2026/comun/ui.jsx";
import BarraAccion from "./BarraAccion.jsx";
import { concepto as buscar } from "../bases/grafo.js";
import { MATERIAS_BASE } from "../bases/mapa.js";
import { marcarRepasada } from "../bases/registro.js";

const CSS = `
.mp-ficha { display: grid; gap: 14px; }
.mp-ficha-chip { justify-self: start; padding: 4px 10px; border-radius: 999px; font: 700 12px/1.4 Inter, sans-serif; background: rgba(233,196,106,.14); color: #E9C46A; }
.mp-ficha-idea { margin: 0; font-size: 17px; line-height: 1.6; color: #f4f5f7; }
.mp-ficha-ej { padding: 14px 10px; border-radius: 14px; background: #F8F9FA; color: #1D3557; font-size: 19px; }
.mp-ficha-bases { margin: 0; font-size: 14px; line-height: 1.5; color: #b6bbc5; }
`;

export default function FichaConcepto({ pieza, terminar }) {
  const c = buscar(pieza.concepto);
  if (!c) return <p style={{ color: "#b6bbc5" }}>Este concepto aún no está en el mapa de bases.</p>;
  const bases = c.bases.map((b) => buscar(b)?.nombre).filter(Boolean);
  return (
    <div className="mp-ficha" data-ficha={c.id}>
      <style>{CSS}</style>
      <span className="mp-ficha-chip">{MATERIAS_BASE[c.materia]?.nombre ?? ""} · {c.ficha?.minutos ?? 2} min</span>
      <p className="mp-ficha-idea">{c.ficha?.idea}</p>
      {(c.ficha?.ejemplos ?? []).map((tex) => <div key={tex} className="mp-ficha-ej"><Formula tex={tex} bloque /></div>)}
      {bases.length > 0 && <p className="mp-ficha-bases">Se apoya en: {bases.join(" · ")}.</p>}
      <BarraAccion>
        <Boton primario onClick={() => { marcarRepasada(c.id); terminar?.(); }}>Listo, ya lo entendí</Boton>
      </BarraAccion>
    </div>
  );
}
