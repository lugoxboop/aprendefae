/*
 * pc-ea-h02 · LA RECETA DEL PRESUPUESTO (Gen) — A1 y A3. Fácil.
 *
 * Ingenio: la receta de costos se desarma en piezas. El analista toca una
 * pieza y luego su bandeja (coeficiente, variable, constante); la pieza vuela
 * a la bandeja. Ronda 2: 4x² − x + 7, donde −x esconde el coeficiente −1.
 * Parte 2: Teo archiva fórmulas en la carpeta «Polinomios»; el analista sella
 * cada tarjeta (polinomio o no) y, si lo es, marca su grado (E: grado = número
 * de términos; x⁻¹ + 2 y √x + 1 no son polinomios).
 * Respaldo: clasificación con contraejemplos (aprendizaje de conceptos por
 * ejemplos y no-ejemplos) y retro inmediata por toque.
 */
import { useMemo, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { COLOR, CSS_OF, Ilustrado, Portada, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, Hoja, useRonda } from "./comun/presupuesto.jsx";

const BANDEJAS = [
  { id: "coef", nombre: "Coeficiente", pista: "número que multiplica" },
  { id: "var", nombre: "Variable", pista: "letra (con su exponente)" },
  { id: "cte", nombre: "Constante", pista: "número solo" },
];
export const RECETAS = [
  { id: "k1", tex: "850d+1\\,200p+3\\,000", piezas: [
    { id: "a", tex: "850", es: "coef", mal: { var: "850 es un número, no una letra.", cte: "850 multiplica a d: es coeficiente." } },
    { id: "b", tex: "d", es: "var", mal: { coef: "d es la letra de los días: variable.", cte: "d cambia con cada misión: es variable." } },
    { id: "c", tex: "1\\,200", es: "coef", mal: { var: "1 200 es un número, no una letra.", cte: "1 200 multiplica a p: es coeficiente." } },
    { id: "d", tex: "p", es: "var", mal: { coef: "p es la letra de las personas: variable.", cte: "p cambia con cada misión: es variable." } },
    { id: "e", tex: "3\\,000", es: "cte", mal: { coef: "3 000 no multiplica a ninguna letra: es constante.", var: "3 000 es un número fijo, no una letra." } },
  ] },
  { id: "k2", tex: "4x^2-x+7", piezas: [
    { id: "a", tex: "4", es: "coef", mal: { var: "4 es un número que multiplica a x².", cte: "4 multiplica a x²: es coeficiente." } },
    { id: "b", tex: "x^2", es: "var", mal: { coef: "x² es la letra con su exponente: variable.", cte: "x² cambia con x: es variable." } },
    { id: "c", tex: "-1", es: "coef", mal: { var: "−x es −1·x: el −1 es el coeficiente.", cte: "−1 multiplica a x (−x = −1·x): coeficiente." } },
    { id: "d", tex: "x", es: "var", mal: { coef: "x es la letra: variable.", cte: "x cambia: es variable." } },
    { id: "e", tex: "7", es: "cte", mal: { coef: "7 no multiplica a ninguna letra: constante.", var: "7 es un número fijo." } },
  ] },
];
/* Tarjetas para la carpeta «Polinomios». grado null = no es polinomio. */
export const TARJETAS = [
  { id: "p1", tex: "5x^2", grado: 2, opciones: [2, 5, 1, 0], retroSi: "Monomio: un término. Grado 2, el mayor exponente.",
    retroGrado: { 5: "5 es el coeficiente; el grado es el exponente de x.", 1: "Uno es el número de términos; el grado es el mayor exponente.", 0: "El grado no es 0: mira el exponente de x." } },
  { id: "p2", tex: "x^{-1}+2", grado: null, retroNo: "Exponente −1: x está dividiendo. No es polinomio.", retroMalSi: "x⁻¹ es 1/x: un polinomio solo lleva exponentes 0, 1, 2…" },
  { id: "p3", tex: "x^5+2x", grado: 5, opciones: [5, 2, 6, 1], retroSi: "Binomio de grado 5: el mayor exponente.",
    retroGrado: { 2: "Tiene 2 términos, pero el grado es el mayor exponente.", 6: "No se suman los exponentes: se toma el mayor.", 1: "1 es el exponente de 2x; busca el mayor." } },
  { id: "p4", tex: "\\sqrt{x}+1", grado: null, retroNo: "√x es x elevado a ½. No es polinomio.", retroMalSi: "√x es x^(1/2): el exponente no es entero." },
  { id: "p5", tex: "2x^4-x+9", grado: 4, opciones: [4, 3, 2, 9], retroSi: "Trinomio de grado 4.",
    retroGrado: { 3: "Tiene 3 términos, pero el grado es el mayor exponente.", 2: "2 es un coeficiente; el grado es un exponente.", 9: "9 es la constante; el grado es un exponente." } },
  { id: "p6", tex: "\\dfrac{3}{x}", grado: null, retroNo: "x en el denominador: 3x⁻¹. No es polinomio.", retroMalSi: "3/x es 3x⁻¹: exponente negativo." },
];

const CSS = `
.h02-piezas { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; min-height: 54px; }
.h02-pieza { min-width: 56px; min-height: 48px; padding: 6px 10px; border-radius: 10px; border: 2px solid #3A3F49; background: #262A32; color: #F4F5F7; font-size: 19px; cursor: pointer; touch-action: manipulation; }
.h02-pieza[aria-pressed="true"] { border-color: #6F86FF; background: rgba(111,134,255,.2); transform: translateY(-3px); }
.h02-bandejas { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 5px; }
.h02-bandeja { display: grid; align-content: start; justify-items: center; gap: 4px; min-height: 116px; padding: 8px 4px; border-radius: 12px; border: 2px dashed #3A3F49; background: #1B1E24; color: #F4F5F7; cursor: pointer; touch-action: manipulation; font: inherit; }
.h02-bandeja b { font: 700 13px/1.2 Geist, Inter, sans-serif; overflow-wrap: anywhere; } .h02-bandeja small { font-size: 11.5px; color: #B6BBC5; line-height: 1.25; text-align: center; }
.h02-bandeja[data-activa="1"] { border-color: #6F86FF; }
.h02-dentro { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; }
.h02-dentro > span { padding: 2px 6px; border-radius: 6px; background: #F6F1E7; color: #121418; font-size: 15px; }
.h02-tarjeta { display: grid; place-items: center; min-height: 120px; padding: 12px; border-radius: 12px; background: #F6F1E7; color: #121418; font-size: 30px; box-shadow: 0 8px 20px rgba(0,0,0,.35); position: relative; }
.h02-tarjeta .katex { color: #121418; }
.h02-sello { position: absolute; right: 10px; top: 8px; padding: 3px 8px; border: 2.5px solid; border-radius: 6px; font: 800 13px/1.2 "Geist Mono", monospace; transform: rotate(-8deg); }
.h02-grados { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 6px; }
`;

export default function H02Receta({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const total = RECETAS.length + TARJETAS.length;
  const ronda = useRonda(total, terminar);
  const id = pieza?.id ?? "pc-ea-h02-receta";
  // ronda de piezas
  const [sel, setSel] = useState(null);
  const [puestas, setPuestas] = useState({});
  const [errores, setErrores] = useState(0);
  const [retro, setRetro] = useState(null);
  // tarjetas
  const [sello, setSello] = useState(null); // "si" | "no"
  const [fallosT, setFallosT] = useState(0);
  const enReceta = ronda.paso < RECETAS.length;
  const r = enReceta ? RECETAS[ronda.paso] : null;
  const t = enReceta ? null : TARJETAS[ronda.paso - RECETAS.length];
  const orden = useMemo(() => (r ? barajar(r.piezas) : []), [r]);
  const grados = useMemo(() => (t?.opciones ? barajar(t.opciones) : []), [t]);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="carpeta-documento" alto={96} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="sello-goma" alto={80} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="Teo archiva las fórmulas de costos. Antes, hay que saber de qué piezas está hecha cada una."
        reto="Lleva cada pieza de la fórmula a su bandeja." />
    );
  }

  function tocarBandeja(b) {
    if (!sel || ronda.resuelto) return;
    const p = r.piezas.find((x) => x.id === sel);
    if (p.es === b) {
      const nuevas = { ...puestas, [p.id]: b };
      setPuestas(nuevas); setSel(null); setRetro(null);
      if (Object.keys(nuevas).length === r.piezas.length) { setRetro({ estado: "bien", texto: "Receta desarmada: cada pieza en su bandeja." }); ronda.anotar(r.id, errores === 0, `${errores} errores`); }
    } else { setErrores((e) => e + 1); setRetro({ estado: "mal", texto: p.mal[b] }); onFallo?.({ item: r.id }); }
  }
  function sellar(v) {
    if (sello) return;
    if ((v === "si") === (t.grado !== null)) {
      setSello(v); setRetro(t.grado === null ? { estado: "bien", texto: t.retroNo } : null);
      if (t.grado === null) ronda.anotar(t.id, fallosT === 0, "no es polinomio");
    } else { setFallosT((f) => f + 1); onFallo?.({ item: t.id }); setRetro({ estado: "mal", texto: t.grado === null ? t.retroMalSi : "Solo lleva exponentes enteros desde 0: sí es polinomio." }); }
  }
  function grado(g) {
    if (ronda.resuelto) return;
    if (g === t.grado) { setRetro({ estado: "bien", texto: t.retroSi }); ronda.anotar(t.id, fallosT === 0, `grado ${g}`); }
    else { setFallosT((f) => f + 1); onFallo?.({ item: t.id }); setRetro({ estado: "mal", texto: t.retroGrado[g] }); }
  }
  function seguir() { setSel(null); setPuestas({}); setErrores(0); setRetro(null); setSello(null); setFallosT(0); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={total} resultados={ronda.resultados} />
      {enReceta ? (
        <>
          <Hoja rotulo={r.id === "k1" ? "Receta del costo de una misión" : "Otra fórmula de la carpeta"}>
            <div style={{ textAlign: "center", fontSize: 24 }}><Formula tex={r.tex} /></div>
            {r.id === "k2" && <p className="of-texto" style={{ color: "#565C66", fontSize: 13, textAlign: "center", marginTop: 4 }}>Ojo: −x es −1·x.</p>}
          </Hoja>
          <h2 className="of-consigna">Toca una pieza y luego su bandeja.</h2>
          <div className="h02-piezas" role="group" aria-label="Piezas sin clasificar">
            {orden.filter((p) => !puestas[p.id]).map((p) => (
              <button key={p.id} type="button" className="h02-pieza of-cae" aria-pressed={sel === p.id} data-pieza-id={p.id} onClick={() => setSel(p.id)}><Formula tex={p.tex} /></button>
            ))}
          </div>
          <div className="h02-bandejas">
            {BANDEJAS.map((b) => (
              <button key={b.id} type="button" className="h02-bandeja" data-bandeja={b.id} data-activa={sel ? "1" : "0"} onClick={() => tocarBandeja(b.id)}>
                <b>{b.nombre}</b><small>{b.pista}</small>
                <span className="h02-dentro">{r.piezas.filter((p) => puestas[p.id] === b.id).map((p) => <span key={p.id} className="of-cae"><Formula tex={p.tex} /></span>)}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="of-escena" data-escena style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px" }}>
            <Ilustrado id="carpeta-documento" alto={70} style={{ flex: "none" }} /><Teo tamano={118} animo={ronda.resuelto ? "feliz" : "tranquila"} />
            <p className="of-texto" style={{ fontSize: 15 }}>Carpeta «Polinomios»: solo exponentes enteros desde 0, sin x dividiendo ni en raíces.</p>
          </div>
          <div className="h02-tarjeta of-cae" key={t.id} aria-label="Tarjeta con la fórmula">
            <Formula tex={t.tex} />
            {sello && <span className="h02-sello of-cae" style={{ color: sello === "si" ? COLOR.bien : "#9a6b00", borderColor: "currentColor" }}>{sello === "si" ? "POLINOMIO" : "NO ES POLINOMIO"}</span>}
          </div>
          {!sello ? (
            <>
              <h2 className="of-consigna">¿Va a la carpeta «Polinomios»?</h2>
              <div className="of-dos">
                <button type="button" className="of-boton" data-sello="si" onClick={() => sellar("si")}>Sí, es polinomio</button>
                <button type="button" className="of-boton" data-sello="no" onClick={() => sellar("no")}>No es polinomio</button>
              </div>
            </>
          ) : t.grado !== null && (
            <>
              <h2 className="of-consigna">¿De qué grado es?</h2>
              <div className="h02-grados">{grados.map((g) => <button key={g} type="button" className="of-boton" data-grado={g} disabled={ronda.resuelto} onClick={() => grado(g)}>{g}</button>)}</div>
            </>
          )}
        </>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
