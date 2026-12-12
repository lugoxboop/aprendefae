/*
 * c1-lim-h05 · ¿QUÉ TÉCNICA? (Gen) — M9 estrategia. Medio, 25 FP. LA ÚNICA A-B-C-D DEL TEMA (1 de 6).
 *
 * Ingenio: el tablero de herramientas del analista tiene cinco técnicas. Llega un límite y hay
 * que elegir con cuál empezar. Al elegir, el gato SUSTITUYE en voz alta y un semáforo dice qué
 * dio: «un número» (listo), «0/0» (simplificar: factorizar o conjugado), «k/0» (mirar el signo por
 * cada lado) o «x → ∞» (dividir por la mayor potencia). Es el diagrama de M9 hecho práctica.
 * Cada técnica equivocada tiene su retro propia por ítem.
 * Progresión: sustitución directa → 0/0 con polinomio → k/0 → al infinito → 0/0 con raíz.
 * Respaldo: práctica mezclada que obliga a elegir el método (Rohrer y Taylor, 2007); el criterio
 * de decisión se ve en una sola señal (señalización, Mayer).
 * Cifras distintas de las de M9 ((x² − 4)/(x − 2), x²/(3x² + 1), (√(x + 4) − 2)/x, 2/(x − 1)).
 * Va al caso del día y a la sala (preguntas en piezas.json).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_LIM, CSS_OF, CSS_PR, Elige, Escena, Gato, Ilustrado, PAPEL, Portada, Progreso, Teo, barajar, useRonda } from "./comun-hacer.jsx";

const TEC = { sus: "Sustitución directa", fac: "Factorizar y cancelar", con: "Multiplicar por el conjugado", k0: "Mirar el signo por cada lado", inf: "Dividir por la mayor potencia" };
const SEM = { num: ["Da un número", "#4FC2B2", "●"], "00": ["Da 0/0", "#F2C14E", "▲"], k0: ["Da k/0", "#F592CF", "■"], inf: ["x → ∞", "#6F86FF", "◆"] };

export const CASOS = [
  { id: "t1", tex: "\\lim_{x\\to 3}\\,(x^{2}+2x)", correcta: "sus", sem: "num", gato: "3^{2}+2\\cdot 3 = 15", fin: "Polinomio: sustituir basta. El límite es 15.",
    mal: { fac: "No hay fracción ni 0/0: sustituye y listo.", con: "No hay raíces: sustituye y listo.", k0: "No hay denominador que dé 0.", inf: "x va a 3, no a ∞." } },
  { id: "t2", tex: "\\lim_{x\\to -1}\\dfrac{x^{2}-1}{x+1}", correcta: "fac", sem: "00", gato: "\\dfrac{1-1}{-1+1} = \\dfrac{0}{0}", fin: "0/0 con polinomios: (x − 1)(x + 1)/(x + 1) → −2.",
    mal: { sus: "Al sustituir da 0/0: no es un resultado. Hay que simplificar.", con: "No hay raíces; x² − 1 se factoriza.", k0: "Arriba también da 0: es 0/0, no k/0.", inf: "x va a −1, no a ∞." } },
  { id: "t3", tex: "\\lim_{x\\to 2}\\dfrac{3}{x-2}", correcta: "k0", sem: "k0", gato: "\\dfrac{3}{2-2} = \\dfrac{3}{0}", fin: "3/0: límite infinito. Por la derecha +∞, por la izquierda −∞.",
    mal: { sus: "Sustituir da 3/0: no es un número. Mira el signo por lado.", fac: "No hay nada que factorizar: arriba es 3.", con: "No hay raíces.", inf: "x va a 2, no a ∞." } },
  { id: "t4", tex: "\\lim_{x\\to\\infty}\\dfrac{5x^{3}-x}{2x^{3}+7}", correcta: "inf", sem: "inf", gato: "x \\to \\infty:\\ \\dfrac{\\infty}{\\infty}", fin: "Divide entre x³: 5/2. Mismo grado, cociente de los coeficientes.",
    mal: { sus: "No hay número que sustituir: x crece sin fin.", fac: "Factorizar no quita el ∞/∞: divide entre x³.", con: "No hay raíces.", k0: "Nada se va a 0 abajo: x crece sin fin." } },
  { id: "t5", tex: "\\lim_{x\\to 0}\\dfrac{\\sqrt{x+25}-5}{x}", correcta: "con", sem: "00", gato: "\\dfrac{\\sqrt{25}-5}{0} = \\dfrac{0}{0}", fin: "0/0 con una raíz: por √(x + 25) + 5 queda 1/10.",
    mal: { sus: "Da 0/0: no es un resultado. Hay una raíz: conjugado.", fac: "Con la raíz no hay factor a la vista: usa el conjugado.", k0: "Arriba también da 0: es 0/0.", inf: "x va a 0, no a ∞." } },
];

export default function H05QueTecnica({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-lim-h05-que-tecnica";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const c = CASOS[ronda.paso];
  const [orden, setOrden] = useState(() => barajar(Object.keys(TEC)));
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_LIM + CSS_H05;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-herramientas", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "semaforo", alto: 96 }} alto={214} />}
        papel={PAPEL}
        contexto="Antes del informe, Teo te pasa cinco límites de los modelos de la campaña. Con cada uno hay que saber por dónde empezar."
        reto="Elige con qué técnica empiezas cada límite." />
    );
  }

  const opciones = orden.map((k) => ({ id: k, texto: TEC[k], retro: k === c.correcta ? c.fin : c.mal[k] }));
  function seguir() { setOrden(barajar(Object.keys(TEC))); ronda.seguir(); }
  const [rot, col, forma] = SEM[c.sem];
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <div className="lm-tablero of-cae" key={c.id}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Ilustrado id="tablero-herramientas" alto={44} style={{ flex: "none" }} />
          <p className="of-rotulo" style={{ margin: 0 }}>Límite {ronda.paso + 1} de {CASOS.length}</p>
        </div>
        <div className="lm-expr"><Formula tex={c.tex} /></div>
      </div>
      {listo && (
        <div className="h05-gato of-cae" data-gato>
          <Gato tamano={78} animo="feliz" />
          <div style={{ minWidth: 0 }}>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato sustituye primero</p>
            <div className="h05-pizarra"><Formula tex={c.gato} /></div>
            <p className="h05-semaforo" style={{ color: col, borderColor: col }}><span aria-hidden="true">{forma}</span> {rot}</p>
          </div>
        </div>
      )}
      {!listo && <h2 className="of-consigna">¿Con qué técnica empiezas?</h2>}
      <Elige key={c.id + "e"} opciones={opciones} correcta={c.correcta} etiqueta="Técnicas"
        onResuelta={({ ok, eleccion }) => ronda.anotar(c.id, ok, eleccion)} onFallo={(o) => onFallo?.({ item: c.id, eleccion: o })} />
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H05 = `
.h05-gato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px; background: #1b2230; border: 1.5px dashed #4FC2B2; }
.h05-pizarra { padding: 8px 10px; border-radius: 10px; background: #233127; color: #F4F5F7; font-size: 19px; overflow-x: auto; box-shadow: inset 0 0 0 3px #6b4f2a; }
.h05-semaforo { display: inline-flex; gap: 6px; align-items: center; margin: 8px 0 0; padding: 4px 10px; border-radius: 999px; border: 2px solid; font: 800 14px/1.2 Geist, sans-serif; }
`;
