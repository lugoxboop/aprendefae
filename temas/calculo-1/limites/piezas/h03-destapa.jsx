/*
 * c1-lim-h03 · DESTAPA EL 0/0 (Gen) — M5 factorizar y M6 racionalizar. Medio, 25 FP.
 *
 * Ingenio: cada fórmula llega con una TAPA. El analista primero sustituye (botón): la tapa se
 * estampa con «0/0», que no es un resultado sino la señal de que falta simplificar. En la
 * pizarra se ve por qué: la gráfica es una curva normal con UN hueco justo en x = a; el 0/0 vive
 * en ese hueco. El analista simplifica (factorizar o multiplicar por el conjugado) y escribe el
 * límite; al acertar, los dos puntos se acercan al hueco y el nivel queda marcado.
 * Ejemplo que se retira (M4): d1 trae los pasos escritos, d2 solo sus nombres, d3–d5 nada.
 * Errores: E-M2 0/0 = 0 y «0/0 = no existe» (típicos en todos); el signo al sustituir −2 (d3);
 * el conjugado que queda abajo (d4: 6 en vez de 1/6); olvidar el + 4 de √x + 4 (d5).
 * Progresión: diferencia de cuadrados → trinomio → factor común + diferencia de cuadrados con a
 * negativo → conjugado arriba → conjugado abajo.
 * Respaldo: desvanecimiento de ejemplos resueltos (Renkl y Atkinson, 2003); dos representaciones
 * del mismo hecho, la algebraica y la gráfica (Ainsworth, 2006).
 * Cifras distintas de las de M5 ((x² − 9)/(x − 3)), M6 ((√x − 2)/(x − 4)) y M9.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_LIM, CSS_OF, CSS_PR, Escena, Gato, Ilustrado, MAS, MENOS, NO, PAPEL, Pizarra, Portada, PreguntaLimite, Progreso, Teo, acercamiento, hueco, useAcerca, useRonda, vL } from "./comun-hacer.jsx";

const T00 = [{ valor: 0, retro: "0/0 no es 0: es la señal de que falta simplificar." }, { valor: NO, retro: "0/0 no dice que no exista. Simplifica y vuelve a sustituir." }];

export const CASOS = [
  { id: "d1", ilustrado: "sumadora", tex: "\\lim_{x\\to 5}\\dfrac{x^{2}-25}{x-5}", a: 5, sust: "\\dfrac{25-25}{5-5}", g: (x) => x + 5, pedida: 10, ejes: { x: [0, 8], y: [0, 16], my: 4 },
    guia: ["\\dfrac{(x-5)(x+5)}{x-5}", "= x+5", "\\to 5+5"], tipo: "factorizar",
    tipicos: [...T00, { valor: 5, retro: "5 es hacia donde va x. Sustituye en x + 5." }], bien: "x² − 25 = (x − 5)(x + 5); se cancela y queda x + 5 → 10." },
  { id: "d2", ilustrado: "factura", tex: "\\lim_{x\\to 3}\\dfrac{x^{2}-x-6}{x-3}", a: 3, sust: "\\dfrac{9-3-6}{3-3}", g: (x) => x + 2, pedida: 5, ejes: { x: [0, 6], y: [0, 9], my: 3 },
    guia: ["\\text{1. factoriza arriba}", "\\text{2. cancela}", "\\text{3. sustituye}"], tipo: "factorizar",
    tipicos: [...T00, { valor: 1, retro: "Revisa la factorización: (x − 3)(x + 2) da x² − x − 6." }], bien: "(x − 3)(x + 2) / (x − 3) = x + 2 → 5." },
  { id: "d3", ilustrado: "calculadora", tex: "\\lim_{x\\to -2}\\dfrac{2x^{2}-8}{x+2}", a: -2, sust: "\\dfrac{8-8}{-2+2}", g: (x) => 2 * (x - 2), pedida: -8, ejes: { x: [-5, 2], y: [-14, 2], my: 4 },
    guia: null, tipo: "factorizar",
    tipicos: [...T00, { valor: 8, retro: "Ojo al signo: 2(−2 − 2) = 2 · (−4) = −8." }, { valor: -4, retro: "Falta el 2 del factor común: 2(x − 2) → 2 · (−4)." }], bien: "2(x² − 4) = 2(x − 2)(x + 2); queda 2(x − 2) → −8." },
  { id: "d4", ilustrado: "urna-vidrio", tex: "\\lim_{x\\to 8}\\dfrac{\\sqrt{x+1}-3}{x-8}", a: 8, sust: "\\dfrac{\\sqrt{9}-3}{8-8}", g: (x) => 1 / (Math.sqrt(x + 1) + 3), pedida: 1 / 6, ejes: { x: [4, 12], y: [0, 0.3], my: 0.1 },
    guia: null, tipo: "conjugado",
    tipicos: [...T00, { valor: 6, retro: "El conjugado queda abajo: 1/(√9 + 3) = 1/6, no 6." }, { valor: 1 / 3, retro: "Abajo queda √9 + 3 = 6, no solo 3." }], bien: "Por el conjugado √(x + 1) + 3: queda 1/(√(x + 1) + 3) → 1/6." },
  { id: "d5", ilustrado: "bolsa-dinero", tex: "\\lim_{x\\to 16}\\dfrac{x-16}{\\sqrt{x}-4}", a: 16, sust: "\\dfrac{16-16}{\\sqrt{16}-4}", g: (x) => Math.sqrt(x) + 4, pedida: 8, ejes: { x: [8, 24], y: [0, 10], my: 2 },
    guia: null, tipo: "conjugado",
    tipicos: [...T00, { valor: 4, retro: "√16 = 4, pero queda √x + 4: 4 + 4 = 8." }, { valor: 1 / 8, retro: "Aquí el conjugado se cancela abajo: queda √x + 4, arriba." }], bien: "Por el conjugado √x + 4: (x − 16)/(√x − 4) = √x + 4 → 8." },
];

export default function H03Destapa({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-lim-h03-destapa";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const c = CASOS[ronda.paso];
  const [sustituido, setSustituido] = useState(false);
  const listo = ronda.resuelto;
  const p = useAcerca(listo);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_LIM + CSS_H03;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "sumadora", alto: 86 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "factura", alto: 90 }} alto={214} />}
        papel={PAPEL}
        contexto="Teo trae cinco fórmulas de costo que, al sustituir, dan 0/0. Eso no es un resultado: falta simplificar. Cifras de ejemplo."
        reto="Destapa cada 0/0 y escribe el límite." />
    );
  }

  function seguir() { setSustituido(false); ronda.seguir(); }
  const [x0, x1] = c.ejes.x;
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <div className="lm-tablero of-cae" key={c.id}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Ilustrado id={c.ilustrado} alto={46} style={{ flex: "none" }} />
          <p className="of-rotulo" style={{ margin: 0 }}>Fórmula {ronda.paso + 1} de {CASOS.length} · {c.tipo === "factorizar" ? "con polinomios" : "con una raíz (racionalizar)"}</p>
        </div>
        <div className="h03-tapa" data-abierta={sustituido ? "1" : undefined}>
          <Formula tex={c.tex} />
          {sustituido && <div className="h03-sello of-cae" aria-live="polite"><Formula tex={`${c.sust} = \\dfrac{0}{0}`} /><small>Forma indeterminada: hay que simplificar.</small></div>}
        </div>
      </div>
      {!sustituido ? (
        <>
          <h2 className="of-consigna">Primero, sustituye x = {vL(c.a)}.</h2>
          <button type="button" className="of-boton of-boton--primario" style={{ width: "100%" }} onClick={() => setSustituido(true)} data-sustituir>Sustituir x = {vL(c.a)}</button>
        </>
      ) : (
        <>
          <Pizarra x={c.ejes.x} y={c.ejes.y} marcas={c.ejes.x[1] - c.ejes.x[0] > 10 ? 2 : 1} marcasY={c.ejes.my} alto={200} margenIzq={32} rotuloX="x" rotuloY=""
            titulo={`La gráfica es una curva con un hueco en x = ${vL(c.a)}`}
            curvas={[{ f: c.g, color: "s", ancho: 3.5, desde: x0, hasta: x1 }]}
            rectas={listo ? [{ m: 0, b: c.pedida, color: "k", guion: true, ancho: 2 }] : []}
            hijos={(ej) => (
              <>
                {hueco(ej, c.a, c.g(c.a))}
                {listo && acercamiento(ej, { a: c.a, fi: c.g, p, desde: (x1 - x0) / 5, x0 })}
              </>
            )} />
          <p className="lm-ley" aria-hidden="true"><span><i data-forma="hueco" />aquí vive el 0/0</span>{listo && <span><i data-forma="nivel" />límite: {c.pedida === 1 / 6 ? "1/6" : vL(c.pedida)}</span>}</p>
          {c.guia && !listo && (
            <div className="ea-hoja h03-guia" aria-label="Pasos de ayuda">
              {c.guia.map((g) => <span key={g}><Formula tex={g} /></span>)}
            </div>
          )}
          {!listo && <h2 className="of-consigna">Simplifica y escribe el límite.</h2>}
          <PreguntaLimite key={c.id + "q"} pedida={c.pedida} tol={0.006} mostrar={c.pedida === 1 / 6 ? "1/6" : vL(c.pedida)} tipicos={c.tipicos} retroBien={c.bien}
            botones={[NO, MAS, MENOS]} prefijo="L =" retroOtro={c.tipo === "factorizar" ? "Ese no es. Factoriza, cancela y sustituye otra vez." : "Ese no es. Multiplica arriba y abajo por el conjugado."}
            onResuelta={({ ok, respuesta }) => ronda.anotar(c.id, ok, respuesta)} onFallo={() => onFallo?.({ item: c.id })} />
          {listo && (
            <div className="eo-gato of-cae" data-gato>
              <Gato tamano={62} animo="feliz" />
              <p className="of-texto" style={{ fontSize: 15, margin: 0 }}>Con x a una milésima de {vL(c.a)}, la fórmula original da ≈ {vL(Math.round(c.g(c.a + 0.001) * 1000) / 1000, 3)}.</p>
            </div>
          )}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H03 = `
.h03-tapa { position: relative; display: grid; gap: 8px; text-align: center; font-size: 22px; padding: 14px 8px 12px; border-radius: 14px;
  background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 18px rgba(0,0,0,.45); overflow-x: auto; }
.h03-tapa::before { content: ""; position: absolute; left: 10%; right: 10%; top: -7px; height: 12px; border-radius: 8px 8px 3px 3px;
  background: linear-gradient(180deg, #9aa6bd, #66708a); box-shadow: 0 2px 0 #3d4458; transition: transform 420ms cubic-bezier(.3,.9,.4,1); }
.h03-tapa[data-abierta]::before { transform: translateY(-10px) rotate(-6deg); }
.h03-sello { justify-self: center; padding: 6px 14px; border-radius: 10px; border: 2.5px dashed #c2502c; background: #fff1ec; color: #7a2d17; font-size: 19px; }
.h03-sello small { display: block; font: 700 12.5px/1.3 Geist, sans-serif; color: #7a2d17; }
.h03-guia { display: flex; gap: 12px; justify-content: center; align-items: center; flex-wrap: wrap; font-size: 17px; }
@media (prefers-reduced-motion: reduce) { .h03-tapa::before { transition: none; } }
`;
