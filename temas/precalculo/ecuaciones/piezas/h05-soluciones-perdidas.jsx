/*
 * pc-ec-h05 · LAS SOLUCIONES PERDIDAS (Gen) — Q6 producto cero y Q7 dividir entre x pierde soluciones. Medio.
 *
 * Ingenio: el pasante resolvió cuadráticas de la cumbre y en tres páginas
 * PERDIÓ o INVENTÓ soluciones. El analista toca la primera línea mala y
 * escribe TODAS las soluciones (fichas «x = …», o «No tiene solución»). Al
 * final, el panda pone cada valor (los de la libreta y los tuyos) en la
 * balanza de la ecuación ORIGINAL: ✓ nivelada / ✗ inclinada, con los dos
 * lados en números; y en la línea mala queda la etiqueta de lo que se perdió.
 * Errores del plan: E-Q4 (usar el producto cero con 6, p1), E-Q5 (dividir
 * entre x, p2 y p5), E-Q6 (olvidar el ± de la raíz, p3); p4 está bien.
 * p1 primero, p2–p4 al azar, p5 al final.
 * Respaldo: ejemplos erróneos (Große y Renkl, 2007); predecir cuántas
 * soluciones y comprobar (plan Q7).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { Conejo, CSS_OF, Ilustrado, Portada, Progreso, RetroOF, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_SO, PreguntaSoluciones } from "./comun/soluciones.jsx";
import { Panda } from "./comun/balanza.jsx";
import { evaluar } from "./comun/algebra.js";
import { aFraccion, igual, verNumero } from "./comun/numeros.js";

const O = "\\ \\text{o}\\ ";
export const PAGINAS = [
  { id: "p1", titulo: "La mesa de seis", tex: "(x-2)(x-3)=6", izq: "(x-2)(x-3)", der: "6",
    lineas: [`x-2=6${O}x-3=6`, `x=8${O}x=9`], mala: 0, libreta: [8, 9], pedida: [0, 5], perdida: "inventó 8 y 9",
    porLinea: ["Ahí: el producto cero solo vale si el otro lado es 0.", "Esa sale bien de la anterior: el error venía de antes."],
    bien: "0 y 5: x² − 5x + 6 = 6, así que x(x − 5) = 0.",
    tipicos: [{ resp: [8, 9], retro: "Esas son las de la libreta: con x = 8, 6 · 5 = 30." }],
    falta: { 0: "Falta x = 0: x² − 5x = x(x − 5).", 5: "Falta x = 5: x(x − 5) = 0." }, sobra: { 2: "Con x = 2 queda 0 · (−1) = 0, no 6.", 3: "Con x = 3 queda 1 · 0 = 0, no 6." } },
  { id: "p2", titulo: "El doble del área", tex: "x^2=3x", izq: "x^2", der: "3x",
    lineas: ["\\dfrac{x^2}{x}=\\dfrac{3x}{x}", "x=3"], mala: 0, libreta: [3], pedida: [0, 3], perdida: "aquí se perdió x = 0",
    porLinea: ["Ahí: dividir entre x pierde x = 0 (no se divide entre 0).", "Esa sale bien de la anterior: el error venía de antes."],
    bien: "0 y 3: x² − 3x = 0 → x(x − 3) = 0.",
    tipicos: [{ resp: [3], retro: "Esa es la de la libreta. Prueba x = 0: 0 = 0." }],
    falta: { 0: "Falta x = 0: resta 3x a los dos lados y factoriza." } },
  { id: "p3", titulo: "El tapete cuadrado", tex: "x^2=16", izq: "x^2", der: "16",
    lineas: ["x=\\sqrt{16}", "x=4"], mala: 0, libreta: [4], pedida: [4, -4], perdida: "aquí se perdió x = −4",
    porLinea: ["Ahí: x² = 16 tiene dos raíces: x = ±√16.", "Esa sale bien de la anterior: el error venía de antes."],
    bien: "4 y −4: (−4)² = 16 también.",
    tipicos: [{ resp: [4], retro: "Esa es la de la libreta. ¿Y (−4)²?" }],
    falta: { "-4": "Falta −4: (−4)² = 16 también.", 4: "Falta 4: 4² = 16." }, sobra: { 8: "8² = 64, no 16. La raíz no es la mitad." } },
  { id: "p4", titulo: "Ocho sillas de sobra", tex: "x^2+2x=8", izq: "x^2+2x", der: "8",
    lineas: ["x^2+2x-8=0", "(x+4)(x-2)=0", `x=-4${O}x=2`], mala: null, libreta: [-4, 2],
    porLinea: ["Esa está bien: restó 8 a los dos lados.", "Esa está bien: (x + 4)(x − 2) = x² + 2x − 8.", "Esa está bien: cada factor igual a 0."] },
  { id: "p5", titulo: "Cinco por x", tex: "2x^2=10x", izq: "2x^2", der: "10x",
    lineas: ["x^2=5x", "x=5"], mala: 1, libreta: [5], pedida: [0, 5], perdida: "aquí se perdió x = 0",
    porLinea: ["Esa está bien: dividió entre 2, que no es 0.", "Ahí: dividió entre x y perdió x = 0."],
    bien: "0 y 5: x² − 5x = x(x − 5) = 0.",
    tipicos: [{ resp: [5], retro: "Esa es la de la libreta. Prueba x = 0: 0 = 0." }],
    falta: { 0: "Falta x = 0: no dividas entre x; factoriza." } },
];
const NO_ERROR = "no-error";

const CSS = `
.h05-libreta { position: relative; padding: 12px 12px 12px 34px; border-radius: 12px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35);
  background-image: linear-gradient(90deg, transparent 24px, #e7a6a6 24px 26px, transparent 26px), repeating-linear-gradient(#F6F1E7 0 43px, #dfe6f2 43px 44px); }
.h05-libreta .katex { color: #121418; }
.h05-enun { font-size: 21px; padding: 2px 0 8px; }
.h05-linea { position: relative; display: block; width: 100%; min-height: 54px; margin: 4px 0; padding: 6px 10px; border-radius: 10px; border: 2px solid transparent; background: rgba(255,255,255,.55); text-align: left; cursor: pointer; touch-action: manipulation; font-size: 18px; }
.h05-linea:focus-visible { outline: 3px solid #6F86FF; }
.h05-linea[data-marca="mala"] { border-color: #F28B6A; background: rgba(242,139,106,.14); }
.h05-linea[data-marca="mala"]::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.h05-linea[data-marca="bien"] { border-color: #4FC2B2; }
.h05-linea[data-marca="bien"]::before { content: "✓ "; color: #1f7f72; font-weight: 800; }
.h05-linea:disabled { cursor: default; }
.h05-perdida { display: inline-block; margin-top: 4px; padding: 2px 8px; border-radius: 8px; border: 2px dashed #b3277f; background: #FDE3F3; color: #7d1356; font: 700 13px/1.3 Geist, sans-serif; }
.h05-tabla { width: 100%; border-collapse: collapse; font: 600 15px/1.3 "Geist Mono", monospace; }
.h05-tabla th { font: 600 12px/1.2 Geist, sans-serif; text-transform: uppercase; letter-spacing: .05em; color: #B6BBC5; text-align: left; padding: 4px; }
.h05-tabla td { padding: 5px 4px; border-top: 1px dashed #3A3F49; }
.h05-tabla td:last-child { text-align: right; font-family: Geist, sans-serif; }
.h05-tabla small { font: 600 12px Geist, sans-serif; color: #B6BBC5; }
`;

export default function H05SolucionesPerdidas({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [PAGINAS[0], ...barajar(PAGINAS.slice(1, 4)), PAGINAS[4]]);
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-ec-h05-soluciones-perdidas";
  const [hallada, setHallada] = useState(false);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [tuyas, setTuyas] = useState([]);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_SO + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="monton-hojas" alto={74} style={{ flex: "none", marginBottom: 22 }} />
            <Conejo tamano={160} animo="triste" style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="libreta-anillada" alto={84} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="El pasante resolvió ecuaciones con x² para la cumbre. En algunas páginas perdió soluciones; en otras, inventó soluciones que no sirven."
        reto="Toca la línea mala y escribe todas las soluciones." />
    );
  }

  const pg = orden[ronda.paso];
  const escribir = hallada && pg.mala !== null && !ronda.resuelto;

  function tocar(k) {
    if (hallada || ronda.resuelto) return;
    if (k === pg.mala) { setMarcas({ [k]: "mala" }); setHallada(true); setRetro({ estado: "bien", texto: pg.porLinea[k] }); return; }
    if (k === NO_ERROR) {
      if (pg.mala === null) { setMarcas(Object.fromEntries(pg.lineas.map((_, i) => [i, "bien"]))); setHallada(true); setRetro({ estado: "bien", texto: "Correcto: esta página no tiene error." }); ronda.anotar(pg.id, fallos === 0, "no hay error"); return; }
      setFallos((f) => f + 1); onFallo?.({ item: pg.id }); setRetro({ estado: "mal", texto: "Sí hay un error. ¿Se perdió o se inventó una solución?" }); return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: pg.id });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: pg.porLinea[k] });
  }
  function seguir() { setHallada(false); setMarcas({}); setFallos(0); setRetro(null); setTuyas([]); ronda.seguir(); }

  const valores = [];
  for (const v of [...pg.libreta, ...(pg.pedida ?? []), ...tuyas]) if (!valores.some((w) => igual(w, v))) valores.push(v);
  const fila = (v) => {
    const a = evaluar(pg.izq, { x: aFraccion(v) }), b = evaluar(pg.der, { x: aFraccion(v) });
    const ok = a.n * b.d === b.n * a.d;
    const de = [pg.libreta.some((w) => igual(w, v)) && "libreta", tuyas.some((w) => igual(w, v)) && "tuya"].filter(Boolean).join(" · ");
    return <tr key={verNumero(v)}><td>{verNumero(v)} {de && <small>({de})</small>}</td><td>{verNumero(a)}</td><td>{verNumero(b)}</td><td style={{ color: ok ? "#4FC2B2" : "#F28B6A" }}>{ok ? "✓ sí" : "✗ no"}</td></tr>;
  };

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_SO}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Conejo tamano={96} animo={hallada && pg.mala !== null ? "triste" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">Página {ronda.paso + 1} · {pg.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>La libreta del pasante (cifras inventadas).</p>
        </div>
      </div>
      <div className="h05-libreta of-cae" key={pg.id} data-escena>
        <div className="h05-enun" aria-label="La ecuación"><Formula tex={pg.tex} /></div>
        {pg.lineas.map((l, k) => (
          <div key={k}>
            <button type="button" className="h05-linea" data-linea={k} data-marca={marcas[k]} disabled={hallada || ronda.resuelto} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}`}>
              <Formula tex={l} />
            </button>
            {ronda.resuelto && k === pg.mala && <span className="h05-perdida of-cae">↑ {pg.perdida}</span>}
          </div>
        ))}
      </div>
      {!hallada && <h2 className="of-consigna">Toca la primera línea con error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {escribir && (
        <>
          <h2 className="of-consigna">Escribe todas las soluciones.</h2>
          <PreguntaSoluciones key={"q" + pg.id} pedida={pg.pedida} tipicos={pg.tipicos} falta={pg.falta} sobra={pg.sobra} retroBien={pg.bien}
            onIntento={(l) => setTuyas(l)} onResuelta={({ ok, respuesta, vio }) => { if (vio) setTuyas([]); ronda.anotar(pg.id, ok && fallos === 0, respuesta); }}
            onFallo={() => onFallo?.({ item: pg.id })} />
        </>
      )}
      {ronda.resuelto && (
        <div className="of-escena of-cae" style={{ padding: 12, display: "grid", gridTemplateColumns: "auto 1fr", gap: 8, alignItems: "center" }} data-comprueba>
          <Panda tamano={70} animo="feliz" />
          <div style={{ minWidth: 0 }}>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>La balanza prueba cada valor</p>
            <table className="h05-tabla"><thead><tr><th>x</th><th>izq.</th><th>der.</th><th>¿Nivela?</th></tr></thead>
              <tbody>{valores.map(fila)}</tbody></table>
          </div>
        </div>
      )}
      {!hallada && !ronda.resuelto && (
        <BarraAccion><button type="button" className="of-boton" onClick={() => tocar(NO_ERROR)} data-no-error>No hay error en esta página</button></BarraAccion>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
