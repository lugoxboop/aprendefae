/*
 * pc-ea-h05 · LA RESTA DEL PASANTE (Gen) — A5, encuentra el error (M2). Medio.
 *
 * Ingenio: el pasante restó cotizaciones en columnas y entregó su hoja. El
 * analista toca las CASILLAS del resultado que están mal (puede ser más de
 * una) o «No hay error», y la hoja se corrige sola: la fila de abajo voltea
 * sus signos y aparece el resultado bueno al lado del suyo. El error central
 * es E-A5: el menos solo le llegó al primer término.
 * Respaldo: ejemplos con errores + autoexplicación (Große y Renkl, 2007).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { COLOR, CSS_OF, Conejo, Gato, Ilustrado, Portada, Progreso, RetroOF } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";

export const HOJAS = [
  { id: "t1", cols: ["x^2", "x", ""], a: [5, 3, -2], b: [2, -4, 1], pasante: [3, -1, -1],
    bien: "x y la constante: −(−4x) = +4x y −(+1) = −1. Quedan 7x y −3.",
    mal: "Revisa columna por columna con el signo volteado: −(−4x) es +4x." },
  { id: "t2", cols: ["d", "p", ""], a: [6, 8, 40], b: [2, 3, 15], pasante: [4, 11, 55],
    bien: "Solo restó 2d; a 3p y a 15 los sumó. Eran 5p y 25.",
    mal: "El menos va a los tres términos de B: 8p − 3p y 40 − 15." },
  { id: "t3", cols: ["x^2", "x", ""], a: [1, 5, 4], b: [1, -2, 4], pasante: [0, 7, 0],
    bien: "Sin error: x² − x² = 0, 5x + 2x = 7x y 4 − 4 = 0.",
    mal: "Esta vez está bien: las columnas vacías valen 0." },
  { id: "t4", cols: ["x^2", "x", ""], a: [3, -2, 6], b: [1, -2, -3], pasante: [2, 0, 3],
    bien: "Solo la constante: 6 − (−3) = 9, no 3.",
    mal: "Mira la constante: restar −3 es sumar 3." },
];

const tt = (c, lit, primero) => {
  if (c === 0) return primero ? "0" : "";
  const s = c < 0 ? "-" : primero ? "" : "+";
  const n = Math.abs(c);
  return `${s}${lit && n === 1 ? "" : n}${lit}`;
};
const CSS = `
.h05-hoja { display: grid; grid-template-columns: 44px repeat(3, minmax(0,1fr)); padding: 8px; border-radius: 6px 6px 12px 12px; background: #fffbe9; color: #121418; font-size: 19px; box-shadow: 0 10px 24px rgba(0,0,0,.35);
  background-image: linear-gradient(90deg, transparent 40px, rgba(242,139,106,.35) 40px 42px, transparent 42px), repeating-linear-gradient(#fffbe9 0 41px, #dfe6f2 41px 42px); border-top: 10px solid #6F86FF; }
.h05-hoja .katex { color: #121418; }
.h05-hoja > span { display: flex; align-items: center; justify-content: center; min-height: 42px; }
.h05-sig { font: 800 20px/1 Geist, Inter, sans-serif; }
.h05-raya { grid-column: 1 / -1; border-top: 2.5px solid #121418; min-height: 0 !important; }
.h05-celda { width: 100%; min-height: 48px; border-radius: 10px; border: 2px dashed #9aa3b5; background: rgba(111,134,255,.06); font-size: 20px; cursor: pointer; touch-action: manipulation; color: #121418; position: relative; }
.h05-celda[aria-pressed="true"] { border: 2.5px solid #c2410c; background: rgba(242,139,106,.16); }
.h05-celda[aria-pressed="true"]::after { content: "✗ mal"; position: absolute; right: 3px; top: 2px; font: 800 10px/1 "Geist Mono", monospace; color: #c2410c; }
.h05-celda[data-real="mal"] { border-style: solid; border-color: #c2410c; }
.h05-celda[data-real="bien"] { border-style: solid; border-color: #0f766e; }
.h05-celda[data-real="mal"]::after { content: "✗ mal"; position: absolute; right: 3px; top: 2px; font: 800 10px/1 "Geist Mono", monospace; color: #c2410c; }
.h05-celda[data-real="bien"]::after { content: "✓ bien"; position: absolute; right: 3px; top: 2px; font: 800 10px/1 "Geist Mono", monospace; color: #0f766e; }
.h05-buena { font: 700 15px/1.1 "Geist Mono", monospace; color: #0f766e; }
`;

export default function H05RestaPasante({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(HOJAS.length, terminar);
  const id = pieza?.id ?? "pc-ea-h05-resta-pasante";
  const [marcadas, setMarcadas] = useState([]);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Conejo tamano={160} style={{ flex: "none" }} />
            <Ilustrado id="libreta-anillada" alto={92} style={{ flex: "none", marginBottom: 22, transform: "rotate(6deg)" }} />
            <Gato tamano={120} style={{ flex: "none", marginLeft: -8 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="El pasante restó cuatro pares de cotizaciones en columnas. Antes de mandarlas a Teo, tú revisas su hoja."
        reto="Toca las casillas del resultado que están mal." />
    );
  }

  const h = HOJAS[ronda.paso];
  const correcta = h.a.map((c, k) => c - h.b[k]);
  const malas = correcta.map((c, k) => (c !== h.pasante[k] ? k : null)).filter((k) => k !== null);
  const toggle = (k) => !ronda.resuelto && setMarcadas((m) => (m.includes(k) ? m.filter((x) => x !== k) : [...m, k]));
  function revisar(ninguna) {
    const elegidas = ninguna ? [] : marcadas;
    const ok = elegidas.length === malas.length && elegidas.every((k) => malas.includes(k));
    if (!ok) onFallo?.({ item: h.id });
    setRetro({ estado: ok ? "bien" : "mal", texto: ok ? h.bien : h.mal });
    ronda.anotar(h.id, ok, ninguna ? "no hay error" : elegidas.sort().join(","));
  }
  function seguir() { setMarcadas([]); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={HOJAS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Conejo tamano={104} animo={ronda.resuelto ? (malas.length ? "triste" : "feliz") : "tranquila"} style={{ flex: "none" }} />
        <p className="of-texto" style={{ paddingBottom: 14, fontSize: 15 }}>Hoja {ronda.paso + 1} del pasante: <b>A − B</b>, en columnas.</p>
      </div>
      <div className="h05-hoja" key={h.id} role="group" aria-label="Hoja del pasante">
        <span />
        {h.cols.map((l) => <span key={l || "1"} style={{ font: "700 12px Geist Mono, monospace", color: "#565C66" }}>{l ? <Formula tex={l} /> : "FIJO"}</span>)}
        <span className="h05-sig">A</span>
        {h.a.map((c, k) => <span key={k}><Formula tex={tt(c, h.cols[k], k === 0) || "0"} /></span>)}
        <span className="h05-sig">−B</span>
        {h.b.map((c, k) => <span key={k}><Formula tex={`(${tt(c, h.cols[k], true)})`} /></span>)}
        <span className="h05-raya" />
        <span className="h05-sig" style={{ fontSize: 13 }}>Él</span>
        {h.pasante.map((c, k) => (
          <span key={k}>
            <button type="button" className="h05-celda" data-celda={k} aria-pressed={marcadas.includes(k)} disabled={ronda.resuelto}
              data-real={ronda.resuelto ? (malas.includes(k) ? "mal" : "bien") : undefined} onClick={() => toggle(k)} aria-label={`Casilla ${k + 1} del resultado`}>
              <Formula tex={c === 0 ? "0" : tt(c, h.cols[k], k === 0 || h.pasante.slice(0, k).every((v) => v === 0))} />
            </button>
          </span>
        ))}
        {ronda.resuelto && (
          <>
            <span className="h05-sig" style={{ fontSize: 13, color: "#0f766e" }}>Bien</span>
            {correcta.map((c, k) => <span key={k} className="h05-buena of-cae" style={{ animationDelay: `${k * 150}ms` }}><Formula tex={c === 0 ? "0" : tt(c, h.cols[k], true)} /></span>)}
          </>
        )}
      </div>
      {!ronda.resuelto && (
        <>
          <h2 className="of-consigna">Toca las casillas que están mal.</h2>
          <div className="of-dos">
            <button type="button" className="of-boton" data-ninguna onClick={() => revisar(true)}>No hay error</button>
            <button type="button" className="of-boton of-boton--primario" data-revisar disabled={!marcadas.length} onClick={() => revisar(false)}>Revisar ({marcadas.length})</button>
          </div>
        </>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {ronda.resuelto && <p className="of-texto of-texto--2" style={{ fontSize: 13, color: COLOR.bien }}>✓ bien · ✗ mal. Abajo, en verde, el resultado correcto.</p>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
