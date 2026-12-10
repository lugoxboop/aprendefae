import { StrictMode, Suspense, lazy, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./comun/c1.css";

/*
 * Vista previa de Cálculo 1 (solo desarrollo): lista las piezas de cada
 * piezas.json y abre una con #<id>. Simula el contrato de la plataforma:
 * la pieza recibe { pieza, terminar, onFallo }.
 */
const PAQUETES = import.meta.glob("./*/piezas.json", { eager: true, import: "default" });
const CODIGO = import.meta.glob("./*/piezas/*.jsx");

function useHash() {
  const [h, setH] = useState(() => location.hash.slice(1));
  useEffect(() => { const f = () => setH(location.hash.slice(1)); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  return h;
}

const TODAS = Object.entries(PAQUETES).flatMap(([ruta, p]) => p.piezas.map((pz) => ({ ...pz, tema: p.tema, carpeta: ruta.split("/")[1] })));

function Pieza({ pz }) {
  const C = useMemo(() => lazy(CODIGO[`./${pz.carpeta}/${pz.archivo}`]), [pz]);
  const [fin, setFin] = useState(false);
  if (fin) return <div className="c1" style={{ padding: 24 }}><p className="c1-titulo">Terminaste «{pz.nombre}».</p><a className="c1-enlace" href="#">Volver a la lista</a></div>;
  return <Suspense fallback={<p style={{ color: "#fff" }}>Cargando…</p>}><C pieza={pz} terminar={() => setFin(true)} onFallo={() => {}} /></Suspense>;
}

function Vista() {
  const h = useHash();
  const pz = TODAS.find((p) => p.id === h);
  if (pz) return <div style={{ paddingBottom: 110 }}><Pieza key={pz.id} pz={pz} /></div>;
  return (
    <div className="c1"><div className="c1-aprender">
      <span className="c1-rotulo">Cálculo 1 · GRI · sin publicar</span>
      <h1 className="c1-titulo">Aprender de Noether</h1>
      <div style={{ display: "grid", gap: 8 }}>
        {TODAS.filter((p) => p.tipo === "aprender").sort((a, b) => a.carpeta.localeCompare(b.carpeta) || a.orden - b.orden).map((p) => (
          <a key={p.id} href={`#${p.id}`} className="c1-opcion" style={{ textDecoration: "none", display: "grid", gap: 2 }}>
            <span className="c1-rotulo">{p.tema} · {p.concepto}</span>
            <span style={{ fontWeight: 600 }}>{p.nombre}</span>
          </a>
        ))}
      </div>
    </div></div>
  );
}

createRoot(document.getElementById("raiz")).render(<StrictMode><Vista /></StrictMode>);
