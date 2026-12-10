/*
 * pc-fr-h04 · LA LIBRETA DEL PASANTE (Gen) — R4, dividir fracciones algebraicas. Medio.
 *
 * Ingenio: el conejo pasante dividió las cuentas de la cumbre en su libreta.
 * El analista toca la PRIMERA línea mala (o «No hay error») y escribe el
 * resultado bueno. Luego el gato pone el mismo x en la división original, en
 * lo de la libreta y en lo tuyo: la libreta no coincide, lo tuyo sí. Errores
 * del plan: E-R3 (invertir la primera fracción, e1) y su pariente (invertir
 * las dos, e3); e4 trae un error de cancelación al final (x/x² = x); e2 está
 * bien a propósito (buscar errores donde no hay también se practica).
 * Respaldo: aprender de ejemplos erróneos (Große y Renkl, 2007; Adams et al.,
 * 2014); comprobar con números (refutación, plan R8).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { Conejo, CSS_OF, Gato, Ilustrado, Portada, Progreso, RetroOF, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_RA, PreguntaFraccion, valorR } from "./comun/racional.jsx";
import { verNumero } from "./comun/numeros.js";

export const PAGINAS = [
  { id: "e1", titulo: "Bebidas ÷ mesas", enunciado: "\\dfrac{x+1}{x}\\div\\dfrac{x+1}{x^2}",
    lineas: ["=\\dfrac{x}{x+1}\\cdot\\dfrac{x+1}{x^2}", "=\\dfrac{1}{x}"], mala: 0,
    porLinea: ["Ahí: invirtió la primera. Se invierte solo la que divide.", "Esa sale bien de la anterior: el error venía de antes."],
    orig: { num: "(x+1)x^2", den: "x(x+1)" }, libreta: { num: "1", den: "x" }, pedida: { num: "x", den: "1" }, con: 2,
    bien: "x: (x + 1)/x · x²/(x + 1) = x.",
    tipicos: [{ num: "1", den: "x", retro: "Ese es el de la libreta: invierte solo la segunda." }] },
  { id: "e2", titulo: "Intérpretes ÷ idiomas", enunciado: "\\dfrac{x^2-9}{2x}\\div\\dfrac{x+3}{4x}",
    lineas: ["=\\dfrac{x^2-9}{2x}\\cdot\\dfrac{4x}{x+3}", "=\\dfrac{(x+3)(x-3)\\cdot 4x}{2x\\,(x+3)}", "=2(x-3)"], mala: null,
    porLinea: ["Esa está bien: se invirtió solo la segunda.", "Esa está bien: x² − 9 = (x + 3)(x − 3).", "Esa está bien: 4x ÷ 2x = 2 y (x + 3) se cancela."],
    orig: { num: "(x^2-9)4x", den: "2x(x+3)" }, libreta: { num: "2(x-3)", den: "1" }, con: 5 },
  { id: "e3", titulo: "Presupuesto ÷ grupos", enunciado: "\\dfrac{6}{x-2}\\div\\dfrac{3}{x^2-4}",
    lineas: ["=\\dfrac{x-2}{6}\\cdot\\dfrac{x^2-4}{3}", "=\\dfrac{(x-2)^2(x+2)}{18}"], mala: 0,
    porLinea: ["Ahí: invirtió las dos. Solo se invierte la que divide.", "Esa sale bien de la anterior: el error venía de antes."],
    orig: { num: "6(x^2-4)", den: "3(x-2)" }, libreta: { num: "(x-2)^2(x+2)", den: "18" }, pedida: { num: "2(x+2)", den: "1" }, con: 3,
    bien: "2(x + 2): 6/(x − 2) · (x − 2)(x + 2)/3.",
    tipicos: [{ num: "(x-2)^2(x+2)", den: "18", retro: "Ese es el de la libreta: la primera no se invierte." }, { num: "x+2", den: "2", retro: "Al revés: 6 ÷ 3 = 2 va arriba, multiplicando." }] },
  { id: "e4", titulo: "Comida ÷ turnos", enunciado: "\\dfrac{x}{x+4}\\div\\dfrac{x^2}{x+4}",
    lineas: ["=\\dfrac{x}{x+4}\\cdot\\dfrac{x+4}{x^2}", "=\\dfrac{x\\,(x+4)}{(x+4)\\,x^2}", "=x"], mala: 2,
    porLinea: ["Esa está bien: se invirtió solo la segunda.", "Esa está bien: se multiplicó arriba y abajo.", "Ahí: x/x² no es x. Queda una x abajo."],
    orig: { num: "x(x+4)", den: "(x+4)x^2" }, libreta: { num: "x", den: "1" }, pedida: { num: "1", den: "x" }, con: 2,
    bien: "1/x: la x de arriba se cancela con una de las dos de abajo.",
    tipicos: [{ num: "x", den: "1", retro: "Ese es el de la libreta: x/x² = 1/x." }] },
];
const NO_ERROR = "no-error";

const CSS = `
.h04-libreta { position: relative; padding: 12px 12px 12px 34px; border-radius: 12px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35);
  background-image: linear-gradient(90deg, transparent 24px, #e7a6a6 24px 26px, transparent 26px), repeating-linear-gradient(#F6F1E7 0 39px, #dfe6f2 39px 40px); }
.h04-libreta .katex { color: #121418; }
.h04-enun { font-size: 19px; padding: 2px 0 8px; overflow-x: auto; }
.h04-linea { display: block; width: 100%; min-height: 52px; margin: 4px 0; padding: 6px 8px; border-radius: 10px; border: 2px solid transparent; background: rgba(255,255,255,.55); text-align: left; cursor: pointer; touch-action: manipulation; font-size: 18px; overflow-x: auto; }
.h04-linea:focus-visible { outline: 3px solid #6F86FF; }
.h04-linea[data-marca="mala"] { border-color: #F28B6A; background: rgba(242,139,106,.14); }
.h04-linea[data-marca="mala"]::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.h04-linea[data-marca="bien"] { border-color: #4FC2B2; }
.h04-linea:disabled { cursor: default; }
.h04-gato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h04-gato table { width: 100%; border-collapse: collapse; font: 600 14.5px/1.3 "Geist Mono", monospace; }
.h04-gato td { padding: 3px 4px; border-bottom: 1px dashed #3A3F49; } .h04-gato td:last-child { text-align: right; }
@media (max-width: 340px) { .h04-libreta { padding-left: 30px; } .h04-linea { font-size: 16.5px; } .h04-enun { font-size: 17px; } }
`;

export default function H04LibretaDivision({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [PAGINAS[0], ...barajar(PAGINAS.slice(1, 3)), PAGINAS[3]]);
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-fr-h04-libreta-division";
  const [hallada, setHallada] = useState(false);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [escrito, setEscrito] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_RA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="libreta-anillada" alto={84} style={{ flex: "none", marginBottom: 22 }} />
            <Conejo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="escritorio-madera" alto={92} style={{ flex: "none", marginBottom: 20 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="El pasante dividió las cuentas de la cumbre en su libreta. Para dividir se multiplica por la recíproca de la que divide. Antes de enviarlas, revisas cada página."
        reto="Toca la primera línea con error y corrígela." />
    );
  }

  const pg = orden[ronda.paso];
  const listaParaEscribir = hallada && pg.mala !== null && !ronda.resuelto;

  function tocar(k) {
    if (hallada || ronda.resuelto) return;
    const esMala = k === pg.mala;
    if (esMala) { setMarcas({ [k]: "mala" }); setHallada(true); setRetro({ estado: "bien", texto: pg.porLinea[k] }); return; }
    if (k === NO_ERROR) {
      if (pg.mala === null) { setMarcas({ 0: "bien", 1: "bien", 2: "bien" }); setHallada(true); setRetro({ estado: "bien", texto: "Correcto: esta página no tiene error." }); ronda.anotar(pg.id, fallos === 0, "no hay error"); return; }
      setFallos((f) => f + 1); onFallo?.({ item: pg.id }); setRetro({ estado: "mal", texto: "Sí hay un error. Revisa qué fracción se invirtió." }); return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: pg.id });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: pg.porLinea[k] });
  }
  function seguir() { setHallada(false); setMarcas({}); setFallos(0); setRetro(null); setEscrito(null); ronda.seguir(); }

  const fila = (rot, f) => { const v = valorR(f.num, f.den, pg.con); return <tr key={rot}><td>{rot}</td><td>{v ? verNumero(v) : "—"}</td></tr>; };
  const vOrig = valorR(pg.orig.num, pg.orig.den, pg.con), vLib = valorR(pg.libreta.num, pg.libreta.den, pg.con);
  const igualLib = vOrig && vLib && vOrig.n === vLib.n && vOrig.d === vLib.d;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_RA}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Conejo tamano={96} animo={hallada && pg.mala !== null ? "triste" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">Página {ronda.paso + 1} · {pg.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>La libreta del pasante.</p>
        </div>
      </div>
      <div className="h04-libreta of-cae" key={pg.id} data-escena>
        <div className="h04-enun" aria-label="Lo que había que dividir"><Formula tex={pg.enunciado} /></div>
        {pg.lineas.map((l, k) => (
          <button key={k} type="button" className="h04-linea" data-linea={k} data-marca={marcas[k]} disabled={hallada || ronda.resuelto} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}`}>
            <Formula tex={l} />
          </button>
        ))}
      </div>
      {!hallada && <h2 className="of-consigna">Toca la primera línea con error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {listaParaEscribir && (
        <>
          <h2 className="of-consigna">Escribe el resultado bueno.</h2>
          <PreguntaFraccion key={"q" + pg.id} pedida={pg.pedida} tipicos={pg.tipicos} retroBien={pg.bien} etiqueta="El resultado bueno"
            nota="Si abajo no queda nada, deja el denominador vacío."
            onIntento={(t) => setEscrito(t)} onResuelta={({ ok, respuesta, vio }) => { if (vio) setEscrito(null); ronda.anotar(pg.id, ok && fallos === 0, respuesta); }} onFallo={() => onFallo?.({ item: pg.id })} />
        </>
      )}
      {ronda.resuelto && (
        <div className="h04-gato of-cae" data-comprueba>
          <Gato tamano={72} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato prueba con x = {pg.con}</p>
            <table><tbody>
              {fila("La división", pg.orig)}
              {fila("La libreta", pg.libreta)}
              {pg.pedida && fila(escrito ? "Lo tuyo" : "Lo bueno", escrito ?? pg.pedida)}
            </tbody></table>
            <p className="of-texto" style={{ fontSize: 14, marginTop: 4 }}>{igualLib ? "La libreta coincide: estaba bien." : "La libreta no coincide; lo bueno sí."}</p>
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
