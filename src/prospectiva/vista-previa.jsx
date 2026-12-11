import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../precalculo/comun/precalculo.css";
import { PIEZAS } from "./catalogo.js";

/* Vista previa de Prospectiva (solo desarrollo). #<id> abre una pieza; ?claro=1 tema claro. */
function useHash() {
  const [h, setH] = useState(() => location.hash.slice(1));
  useEffect(() => { const f = () => setH(location.hash.slice(1)); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  return h;
}

function Vista() {
  const h = useHash();
  const claro = new URLSearchParams(location.search).has("claro");
  const pieza = PIEZAS.find((p) => p.def.id === h);
  if (pieza) { const C = pieza.C; return <C claro={claro} onFin={() => { location.hash = ""; }} />; }
  return (
    <div className={`pc${claro ? " pc-claro" : ""}`}>
      <main className="pc-aprender">
        <span className="pc-rotulo">Prospectiva · sin publicar</span>
        <h1 className="pc-titulo">Aprender de Noether</h1>
        <div style={{ display: "grid", gap: 8 }}>
          {PIEZAS.map((p) => (
            <a key={p.def.id} href={`#${p.def.id}`} className="pc-opcion" style={{ textDecoration: "none", display: "grid", gap: 2 }}>
              <span className="pc-rotulo">{p.grupo} · {p.def.etiqueta}</span>
              <span style={{ fontWeight: 600 }}>{p.def.titulo}</span>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}

createRoot(document.getElementById("raiz")).render(<StrictMode><Vista /></StrictMode>);
