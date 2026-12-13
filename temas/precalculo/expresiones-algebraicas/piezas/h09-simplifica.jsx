/*
 * pc-ea-h09 · SIMPLIFICA EL INFORME (Gen) — A10, varias leyes y exponentes positivos. Difícil.
 *
 * Ingenio: ejemplos que se retiran (M4). s1: el informe trae un ejemplo
 * resuelto; el analista toca, en cada paso, QUÉ LEY se usó (autoexplicación).
 * s2: el ejemplo viene a medias y él escribe el último paso. s3–s5: solo. Al
 * acertar, el gato pone números (x = 2, y = 3) en la original y en la del
 * analista y salen iguales: la prueba de equivalencia del tema (plan §1).
 * Revisor por equivalencia + forma: exponentes positivos y sin letras repetidas.
 * Respaldo: efecto del ejemplo resuelto con retirada (Renkl y Atkinson, 2003)
 * y autoexplicación (Chi et al., 1994).
 */
import { useMemo, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, Comprueba, Hoja, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";
import { evaluar, texDe } from "./comun/algebra.js";

const LEYES = {
  pot: "Potencia de una potencia (y de un producto)",
  prod: "Producto de igual base: se suman",
  neg: "Exponente negativo: pasa abajo",
  coc: "Cociente de igual base: se restan",
};
export const ITEMS = [
  { id: "s1", tipo: "ejemplo", original: "(x^3y^{-2})^2\\cdot x^{-1}", pasos: [
      { tex: "=x^{6}y^{-4}\\cdot x^{-1}", ley: "pot" }, { tex: "=x^{5}y^{-4}", ley: "prod" }, { tex: "=\\dfrac{x^{5}}{y^{4}}", ley: "neg" } ],
    retro: "Así se lee un ejemplo: cada paso usa una sola ley." },
  { id: "s2", tipo: "medias", original: "x^3\\cdot x^{-5}", pasos: [{ tex: "=x^{-2}", ley: "prod" }], orig: "x^3*x^-5", pedida: "1/x^2",
    retro: "x⁻² = 1/x²: el exponente negativo pasa abajo, positivo.",
    tipicos: [{ resp: "-x^2", retro: "El exponente negativo no hace negativo el resultado: pasa abajo." }, { resp: "x^8", retro: "3 + (−5) = −2: los signos cuentan." }] },
  { id: "s3", tipo: "solo", original: "(2x^2)^3", orig: "(2x^2)^3", pedida: "8x^6",
    retro: "8x⁶: el 2 y el x² van al cubo.", tipicos: [{ resp: "2x^6", retro: "El 2 está dentro del paréntesis: 2³ = 8." }, { resp: "8x^5", retro: "Potencia de una potencia: 2·3 = 6, no 2 + 3." }, { resp: "6x^6", retro: "2³ es 2·2·2 = 8." }] },
  { id: "s4", tipo: "solo", original: "\\dfrac{x^7y^2}{x^3y^5}", orig: "x^7y^2/(x^3y^5)", pedida: "x^4/y^3", teclasY: true,
    retro: "x⁴/y³: x: 7 − 3; y: 2 − 5 = −3, que pasa abajo.", tipicos: [{ resp: "x^4y^3", retro: "y: 2 − 5 = −3: esa y queda abajo." }, { resp: "x^10y^7", retro: "Al dividir se restan los exponentes, no se suman." }] },
  { id: "s5", tipo: "solo", original: "(x^{-2}y)^3\\cdot x^8", orig: "(x^-2y)^3*x^8", pedida: "x^2y^3", teclasY: true,
    retro: "x²y³: (x⁻²)³ = x⁻⁶ y x⁻⁶·x⁸ = x².", tipicos: [{ resp: "x^3y^3", retro: "(x⁻²)³ es x⁻⁶, no x⁻⁵: se multiplican." }, { resp: "x^14y^3", retro: "−6 + 8 = 2: el signo del −6 cuenta." }, { resp: "x^2y", retro: "La y también está al cubo." }] },
];

const CSS = `
.h09-pasos { display: grid; gap: 6px; font-size: 21px; }
.h09-paso { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 8px; min-height: 44px; }
.h09-paso small { font: 600 12px/1.25 Geist, Inter, sans-serif; color: #0f766e; max-width: 112px; text-align: right; }
.h09-paso .katex-html { white-space: nowrap; }
@media (max-width: 359px) { .h09-paso { grid-template-columns: 1fr; gap: 2px; } .h09-paso small { max-width: none; text-align: left; } }
.h09-leyes { display: grid; gap: 6px; }
.h09-ley { min-height: 46px; text-align: left; font-size: 15px; }
.h09-pide { color: #6F86FF; font: 700 14px/1 "Geist Mono", monospace; }
`;
const VAL = { x: 2, y: 3 };

export default function H09Simplifica({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-ea-h09-simplifica";
  const [paso, setPaso] = useState(0); // en s1: paso cuya ley se pregunta
  const [fallosLey, setFallosLey] = useState(0);
  const [retro, setRetro] = useState(null);
  const [resp, setResp] = useState(null);
  const it = ITEMS[ronda.paso];
  const leyes = useMemo(() => barajar(Object.keys(LEYES)), [paso, it.id]);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="maquina-escribir" alto={80} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="monton-hojas" alto={78} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="El informe técnico del fondo trae fórmulas largas. Teo las quiere cortas y sin exponentes negativos antes de enviarlo."
        reto="Simplifica y deja todos los exponentes positivos." />
    );
  }

  function ley(k) {
    if (ronda.resuelto) return;
    const p = it.pasos[paso];
    if (k !== p.ley) { setFallosLey((f) => f + 1); onFallo?.({ item: it.id }); setRetro({ estado: "mal", texto: `No: mira qué cambió del renglón anterior a este.` }); return; }
    setRetro({ estado: "bien", texto: LEYES[k] + "." });
    if (paso + 1 < it.pasos.length) setPaso(paso + 1);
    else { setRetro({ estado: "bien", texto: it.retro }); ronda.anotar(it.id, fallosLey === 0, `${fallosLey} fallos de ley`); }
  }
  function seguir() { setPaso(0); setFallosLey(0); setRetro(null); setResp(null); ronda.seguir(); }
  const visibles = it.tipo === "ejemplo" ? it.pasos.slice(0, paso + 1) : it.pasos ?? [];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }} data-escena>
        <Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <p className="of-texto" style={{ paddingBottom: 12, fontSize: 15 }}>
          {it.tipo === "ejemplo" ? "Un ejemplo resuelto del informe. Lee cada paso." : it.tipo === "medias" ? "Este viene a medias: termínalo tú." : "Esta va sola. Paso a paso, en tu cabeza o en papel."}
        </p>
      </div>
      <Hoja rotulo={`Fórmula ${ronda.paso + 1} del informe`} key={it.id}>
        <div className="h09-pasos">
          <div className="h09-paso"><Formula tex={it.original} /></div>
          {visibles.map((p, k) => (
            <div className="h09-paso of-cae" key={k}>
              <Formula tex={p.tex} />
              {it.tipo === "ejemplo" ? (k < paso || ronda.resuelto ? <small>{LEYES[p.ley]}</small> : <span className="h09-pide">¿ley?</span>) : <small>{LEYES[p.ley]}</small>}
            </div>
          ))}
          {it.tipo !== "ejemplo" && <div className="h09-paso"><span className="h09-pide">= {ronda.resuelto && resp ? <Formula tex={texDe(resp)} /> : "?"}</span></div>}
        </div>
      </Hoja>
      {it.tipo === "ejemplo" ? (
        <>
          {!ronda.resuelto && <h2 className="of-consigna">¿Qué ley se usó en este paso?</h2>}
          {!ronda.resuelto && (
            <div className="h09-leyes">{leyes.map((k) => <button key={k} type="button" className="of-boton h09-ley" data-ley={k} onClick={() => ley(k)}>{LEYES[k]}</button>)}</div>
          )}
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
        </>
      ) : (
        <>
          <h2 className="of-consigna">{it.tipo === "medias" ? "Escribe el último paso, con exponente positivo." : "Simplifica con exponentes positivos."}</h2>
          <PreguntaExpresion key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.retro}
            opciones={{ exponentesPositivos: true }} teclas={it.teclasY ? ["x", "y", "^", "/", "−", "(", ")", "⌫"] : ["x", "^", "²", "/", "−", "⌫"]} etiqueta="Fórmula simplificada"
            onResuelta={({ ok, respuesta, vio }) => { setResp(vio ? it.pedida : respuesta); ronda.anotar(it.id, ok, respuesta); }} onFallo={() => onFallo?.({ item: it.id })} />
          {ronda.resuelto && (
            <Comprueba con={it.teclasY ? "x = 2, y = 3" : "x = 2"} coinciden
              filas={[{ tex: it.original, valor: evaluar(it.orig, VAL) }, { tex: texDe(resp ?? it.pedida), valor: evaluar(resp ?? it.pedida, VAL) }]} />
          )}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
