/*
 * pc-fr-h03 · COSTO POR DELEGADO (Gen) — R3, multiplicar fracciones algebraicas. Medio.
 *
 * Ingenio: costo por sala × salas por delegado = costo por delegado. Las dos
 * fracciones llegan FACTORIZADAS en fichas (cada ficha es un factor). El
 * analista toca un factor de arriba y el mismo factor de abajo (en cualquiera
 * de las dos fracciones): los dos se tachan en rosa («÷ = 1»). Lo que queda se
 * multiplica y se escribe. Así se ve por qué conviene cancelar ANTES de
 * multiplicar (el error del plan R3: multiplicar primero y quedar con un
 * polinomio enorme). Ejemplo que se retira (M4): c1 Teo cancela por ti; c2 y
 * c3 cancelas tú y escribes; c4 escribes sin fichas y las fichas confirman.
 * Respaldo: ejemplo que se retira (Renkl y Atkinson, 2003); señalización del
 * factor común en rosa (Mayer); pantalla partida con números en la retro (plan §1).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_RA, PreguntaFraccion } from "./comun/racional.jsx";
import { texDe } from "./comun/algebra.js";

/* f: fichas por fracción. a = arriba, b = abajo. k = clave del factor (iguales se cancelan). */
export const ITEMS = [
  { id: "c1", titulo: "La sala grande", modo: "guiado",
    orig: ["\\dfrac{x+2}{x-1}", "\\dfrac{x-1}{x+5}"],
    f: [{ a: ["x+2"], b: ["x-1"] }, { a: ["x-1"], b: ["x+5"] }],
    pedida: { num: "x+2", den: "x+5" }, bien: "(x + 2)/(x + 5): el (x − 1) estaba arriba y abajo.",
    tipicos: [{ num: "x+5", den: "x+2", retro: "Volteaste la fracción: (x + 2) quedó arriba, (x + 5) abajo." }] },
  { id: "c2", titulo: "El salón con proyector", modo: "tocar",
    orig: ["\\dfrac{x^2-4}{3x}", "\\dfrac{6x}{x+2}"],
    f: [{ a: ["x+2", "x-2"], b: ["3", "x"] }, { a: ["2", "3", "x"], b: ["x+2"] }],
    pedida: { num: "2(x-2)", den: "1" }, bien: "2(x − 2): se fueron (x + 2), el 3 y la x.",
    tipicos: [{ num: "2(x+2)", den: "1", retro: "Se canceló (x + 2): queda (x − 2), no (x + 2)." }, { num: "x-2", den: "1", retro: "6 = 2·3: el 3 se cancela, el 2 se queda." }] },
  { id: "c3", titulo: "Las salas de traducción", modo: "tocar",
    orig: ["\\dfrac{x^2+3x}{x-2}", "\\dfrac{x^2-4}{x^2+5x+6}"],
    f: [{ a: ["x", "x+3"], b: ["x-2"] }, { a: ["x+2", "x-2"], b: ["x+2", "x+3"] }],
    pedida: { num: "x", den: "1" }, bien: "x: todo se cancela menos la x de x² + 3x.",
    tipicos: [{ num: "1", den: "1", retro: "Queda la x: x² + 3x = x(x + 3) y solo (x + 3) se va." }] },
  { id: "c4", titulo: "El comedor de la cumbre", modo: "escribir",
    orig: ["\\dfrac{x^2-1}{x^2+2x}", "\\dfrac{x}{x-1}"],
    f: [{ a: ["x+1", "x-1"], b: ["x", "x+2"] }, { a: ["x"], b: ["x-1"] }],
    pedida: { num: "x+1", den: "x+2" }, bien: "(x + 1)/(x + 2): se cancelan x y (x − 1).",
    tipicos: [{ num: "x+1", den: "x", retro: "x² + 2x = x(x + 2): la x se cancela, (x + 2) se queda." }, { num: "1", den: "x+2", retro: "(x + 1) no tiene pareja abajo: se queda arriba." }] },
];

const CSS = `
.h03-mesa { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 12px 6px; border-radius: 14px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35); }
.h03-frac { display: grid; gap: 4px; justify-items: center; }
.h03-fila { display: flex; flex-wrap: wrap; gap: 4px; justify-content: center; min-height: 46px; align-items: center; }
.h03-raya { width: 100%; height: 3px; border-radius: 2px; background: #121418; }
.h03-por { font: 700 22px/1 Geist, sans-serif; color: #565C66; }
.h03-f { position: relative; min-width: 44px; min-height: 44px; padding: 4px 8px; border-radius: 10px; border: 2px solid; background: #fff; color: #121418; cursor: pointer; touch-action: manipulation; font: inherit; font-size: 16px; }
.h03-f[data-lado="a"] { border-color: #0b7d93; } .h03-f[data-lado="b"] { border-color: #9a6b00; }
.h03-f[aria-pressed="true"] { box-shadow: 0 0 0 3px #6F86FF; }
.h03-f[data-tachada="1"] { opacity: .5; cursor: default; }
.h03-f[data-tachada="1"]::after { content: ""; position: absolute; left: 4px; right: 4px; top: 50%; height: 3px; background: #b3277f; transform: rotate(-18deg); border-radius: 2px; }
.h03-f .katex { color: #121418; white-space: nowrap; }
.h03-ley { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 12px; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h03-ley i { font-style: normal; font-weight: 800; }
@media (max-width: 340px) { .h03-f { min-width: 40px; padding: 4px 5px; font-size: 14.5px; } .h03-mesa { gap: 3px; padding: 10px 3px; } }
`;

const clave = (fi, lado, j) => `${fi}${lado}${j}`;

export default function H03CostoDelegado({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-fr-h03-costo-delegado";
  const [tachadas, setTachadas] = useState([]);
  const [sel, setSel] = useState(null);
  const [retro, setRetro] = useState(null);
  const [fallosT, setFallosT] = useState(0);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_RA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="calculadora" alto={74} style={{ flex: "none", marginBottom: 24 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="carpeta-documento" alto={86} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Teo calcula el costo de cada delegado: costo por sala × salas por delegado. Las dos son fracciones en x (cifras inventadas) y llegan factorizadas."
        reto="Cancela lo que se repite y multiplica lo que queda." />
    );
  }

  const it = ITEMS[ronda.paso];
  const todas = [];
  it.f.forEach((fr, fi) => ["a", "b"].forEach((lado) => fr[lado].forEach((t, j) => todas.push({ c: clave(fi, lado, j), t, lado }))));
  const pendientes = (() => {
    const libresA = todas.filter((x) => x.lado === "a" && !tachadas.includes(x.c)).map((x) => x.t);
    return todas.filter((x) => x.lado === "b" && !tachadas.includes(x.c) && libresA.includes(x.t)).length;
  })();
  const fichasListas = it.modo === "escribir" ? ronda.resuelto : pendientes === 0;
  const modoTocar = it.modo === "tocar" && !fichasListas;

  function tocar(f) {
    if (it.modo !== "tocar" || tachadas.includes(f.c) || ronda.resuelto) return;
    if (!sel) { setSel(f); setRetro(null); return; }
    if (sel.c === f.c) { setSel(null); return; }
    if (sel.lado === f.lado) { setSel(f); return; }
    if (sel.t === f.t) {
      setTachadas((t) => [...t, sel.c, f.c]); setSel(null);
      setRetro({ estado: "bien", texto: `${par(f.t)} ÷ ${par(f.t)} = 1: se cancela.` });
    } else {
      setSel(null); setFallosT((n) => n + 1); onFallo?.({ item: it.id, paso: "cancelar" });
      setRetro({ estado: "mal", texto: `${texPlano(sel.t)} y ${texPlano(f.t)} no son el mismo factor.` });
    }
  }
  function cancelarGuiado() {
    const libresA = todas.filter((x) => x.lado === "a" && !tachadas.includes(x.c));
    for (const a of libresA) { const b = todas.find((x) => x.lado === "b" && !tachadas.includes(x.c) && x.t === a.t); if (b) { setTachadas((t) => [...t, a.c, b.c]); setRetro({ estado: "bien", texto: `Teo cancela ${par(a.t)}: arriba y abajo da 1.` }); return; } }
  }
  function seguir() { setTachadas([]); setSel(null); setRetro(null); setFallosT(0); ronda.seguir(); }
  function alResolver({ ok, respuesta }) {
    if (it.modo === "escribir") {
      const marca = []; const usadas = new Set();
      for (const a of todas.filter((x) => x.lado === "a")) { const b = todas.find((x) => x.lado === "b" && !usadas.has(x.c) && x.t === a.t); if (b) { usadas.add(b.c); marca.push(a.c, b.c); } }
      setTachadas(marca);
    }
    ronda.anotar(it.id, ok && fallosT === 0, respuesta);
  }

  const fichas = it.modo !== "escribir" || ronda.resuelto;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_RA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>Costo por sala × salas por delegado.</p>
        </div>
      </div>
      <div className="ra-hoja" style={{ fontSize: 19 }} aria-label="Las dos fracciones originales">
        <Formula tex={`${it.orig[0]}\\cdot${it.orig[1]}`} />
      </div>
      {fichas ? (
        <>
          <p className="h03-ley"><span><i style={{ color: "#4FC9E0" }}>▭</i> factor de arriba</span><span><i style={{ color: "#F2C14E" }}>▭</i> factor de abajo</span><span><i style={{ color: "#F592CF" }}>／</i> cancelado</span></p>
          <div className="h03-mesa of-cae" key={"m" + it.id} data-escena role="group" aria-label="Factores de las dos fracciones">
            {it.f.map((fr, fi) => (
              <div key={fi} style={{ display: "contents" }}>
                {fi > 0 && <span className="h03-por" aria-hidden="true">·</span>}
                <div className="h03-frac">
                  {["a", "b"].map((lado) => (
                    <div key={lado} style={{ display: "contents" }}>
                      {lado === "b" && <div className="h03-raya" aria-hidden="true" />}
                      <div className="h03-fila">
                        {fr[lado].map((t, j) => { const c = clave(fi, lado, j); const tach = tachadas.includes(c); return (
                          <button key={c} type="button" className="h03-f" data-lado={lado} data-ficha={c} data-tachada={tach ? "1" : undefined} aria-pressed={sel?.c === c}
                            aria-label={`${lado === "a" ? "Arriba" : "Abajo"}: ${texPlano(t)}${tach ? ", cancelado" : ""}`} onClick={() => tocar({ c, t, lado })}>
                            <Formula tex={fr[lado].length > 1 && /[+-]/.test(t) ? `(${texDe(t)})` : texDe(t)} />
                          </button>
                        ); })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : <p className="of-caso">Sin fichas esta vez: factoriza en tu cabeza, cancela y escribe.</p>}
      <RetroOF estado={retro?.estado}>{!ronda.resuelto && retro?.texto}</RetroOF>
      {it.modo === "guiado" && !fichasListas ? (
        <>
          <h2 className="of-consigna">Mira a Teo cancelar el factor repetido.</h2>
          <button type="button" className="of-boton of-boton--primario" onClick={cancelarGuiado} data-guiado>Cancelar el factor repetido</button>
        </>
      ) : modoTocar ? (
        <h2 className="of-consigna">Toca un factor arriba y su igual abajo.</h2>
      ) : (
        <>
          <h2 className="of-consigna">¿Cuál es el costo por delegado?</h2>
          <PreguntaFraccion key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta="Costo por delegado"
            nota="Si abajo no queda nada, deja el denominador vacío."
            onResuelta={alResolver} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

function texPlano(t) { return String(t).replace(/-/g, " − ").replace(/\+/g, " + ").replace(/\^2/g, "²").replace(/\s+/g, " ").trim(); }
function par(t) { return /[+-]/.test(t) ? `(${texPlano(t)})` : texPlano(t); }
