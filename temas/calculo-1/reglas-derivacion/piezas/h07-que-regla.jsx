/*
 * c1-reg-h07 · ¿QUÉ REGLA USO? (Gen) — G9 estrategia. Medio, 25 FP. LA ÚNICA A-B-C-D DEL TEMA (1 de 8).
 *
 * Ingenio: Teo abre la CAJA DE HERRAMIENTAS de derivar (el tablero de herramientas ilustrado):
 * cada regla es una herramienta con su símbolo (xⁿ potencia, × producto, ÷ cociente, ⚙ cadena,
 * ln derivación logarítmica). Llega una fórmula del tablero y el analista elige la herramienta
 * que va PRIMERO. Al acertar, el gato saca esa herramienta y muestra el primer paso hecho con
 * ella: se ve que la herramienta encaja. Cada opción falsa tiene su retro con el porqué (la
 * herramienta que «se parece»: potencia para xˣ, E-G6; potencia sola para algo dentro de algo).
 * Por qué A-B-C-D aquí: el plan lo pide para G9 y lo que se evalúa es una DECISIÓN (qué regla),
 * no una cuenta; la animación del primer paso es el componente animado.
 * Progresión: suma de básicas → algo dentro de algo → producto → cociente → exponente variable.
 * Respaldo: práctica intercalada para aprender a ELEGIR el procedimiento (Rohrer y Taylor, 2007);
 * retro específica por opción; diagrama de decisión del plan (G9).
 * Fidelidad (Stewart §3.1–3.6): cada fórmula se deriva primero con la regla marcada. Fórmulas
 * distintas de las de G9 (x³ − 4x, x²eˣ, (x + 1)/(x − 1), (2x + 5)⁷, x^√x).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RD, Elige, Escena, Gato, Ilustrado, PAPEL, Portada, Progreso, Teo, barajar, useRonda } from "./comun-hacer.jsx";

export const HERRAMIENTAS = {
  bas: { simbolo: "xⁿ ±", texto: "Básicas: término a término" },
  pro: { simbolo: "×", texto: "Regla del producto" },
  coc: { simbolo: "÷", texto: "Regla del cociente" },
  cad: { simbolo: "⚙", texto: "Regla de la cadena" },
  log: { simbolo: "ln", texto: "Derivación logarítmica" },
};

export const ITEMS = [
  { id: "q1", ilustrado: "celular", dato: "Vistas del video más un extra fijo por día.", ftex: "f(x) = e^{x} + x^{5}", correcta: "bas",
    retros: { bas: "Eso: es una suma; cada término con su regla básica.", pro: "No hay dos factores multiplicándose: hay un +.", cad: "Nada está dentro de otra cosa: eˣ y x⁵ van solos.", log: "Los exponentes no cambian con x en x⁵; eˣ ya tiene su regla." },
    paso: "f'(x) = e^{x} + 5x^{4}" },
  { id: "q2", ilustrado: "pendon", dato: "Gasto en pendones: un polinomio entero elevado a la 7.", ftex: "g(x) = (x^{2} + 1)^{7}", correcta: "cad",
    retros: { cad: "Eso: «a la 7» por fuera, x² + 1 por dentro.", bas: "La potencia sola olvida lo de adentro: faltaría ·2x.", pro: "No hay dos factores distintos: es una sola cosa a la 7.", coc: "No hay nada dividiendo." },
    paso: "g'(x) = 7(x^{2} + 1)^{6}\\cdot 2x" },
  { id: "q3", ilustrado: "antena", dato: "Señal: alcance x³ multiplicado por la intensidad ln x.", ftex: "h(x) = x^{3}\\ln x", correcta: "pro",
    retros: { pro: "Eso: dos factores que cambian con x, x³ y ln x.", cad: "ln x no tiene nada adentro más que x: es un producto.", bas: "Término a término sirve con + y −, no con ×.", coc: "No hay división: x³ multiplica a ln x." },
    paso: "h'(x) = 3x^{2}\\ln x + x^{3}\\cdot\\dfrac{1}{x}" },
  { id: "q4", ilustrado: "urna-vidrio", dato: "Aprobación por cada peso: sen x entre x.", ftex: "k(x) = \\dfrac{\\operatorname{sen} x}{x}", correcta: "coc",
    retros: { coc: "Eso: arriba sen x, abajo x; dividen.", log: "No hay exponente que cambie con x: no hace falta ln.", cad: "sen x tiene solo x adentro: lo que pide regla es la división.", bas: "No se derivan arriba y abajo por separado." },
    paso: "k'(x) = \\dfrac{x\\cos x - \\operatorname{sen} x\\cdot 1}{x^{2}}" },
  { id: "q5", ilustrado: "letrero-luminoso", dato: "Un modelo raro: x elevado a 3x.", ftex: "m(x) = x^{3x}", correcta: "log",
    retros: { log: "Eso: x abajo y x arriba. Se saca ln primero.", bas: "La potencia pide exponente fijo; aquí 3x cambia.", cad: "Sola no alcanza: la base también cambia con x.", pro: "No hay dos factores: hay una potencia con exponente variable." },
    paso: "\\begin{gathered}\\ln m = 3x\\ln x\\\\ \\dfrac{m'}{m} = 3\\ln x + 3\\end{gathered}" },
];

export default function H07QueRegla({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-reg-h07-que-regla";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const [opciones, setOpciones] = useState(() => armar(ITEMS[0]));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_RD + CSS_H07;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-herramientas", alto: 100 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "cinturon-herramientas", alto: 76 }} alto={216} />}
        papel={PAPEL}
        contexto="Cada regla de derivación es una herramienta. Antes de derivar, hay que saber cuál sacar primero de la caja. Fórmulas de ejemplo."
        reto="Elige la herramienta que va primero." />
    );
  }

  function seguir() { const sig = ITEMS[ronda.paso + 1]; if (sig) setOpciones(armar(sig)); ronda.seguir(); }
  const h = HERRAMIENTAS[it.correcta];
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Fórmula {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
      </div>
      <div className="h07-caja" aria-label="Caja de herramientas de derivar">
        <Ilustrado id="tablero-herramientas" alto={120} className="h07-fondo" />
        <div className="rd-modelo h07-f"><Formula tex={it.ftex} /></div>
        <div className="h07-fichas" aria-hidden="true">
          {Object.entries(HERRAMIENTAS).map(([k, x]) => (
            <span key={k} className="h07-ficha" data-sacada={listo && k === it.correcta ? "1" : "0"}>{x.simbolo}</span>
          ))}
        </div>
      </div>
      {!listo && <h2 className="of-consigna">¿Qué herramienta va primero?</h2>}
      <Elige key={it.id + "e"} opciones={opciones} correcta={it.correcta} etiqueta="Herramientas"
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} onFallo={(o) => onFallo?.({ item: it.id, eleccion: o })} />
      {listo && (
        <div className="eo-gato h07-gato of-cae" data-gato>
          <Gato tamano={62} animo="feliz" />
          <div style={{ minWidth: 0 }}>
            <p className="of-rotulo" style={{ margin: 0 }}><span className="h07-ficha h07-mini" data-sacada="1">{h.simbolo}</span> Primer paso con {h.texto.toLowerCase()}</p>
            <div className="h07-paso"><Formula tex={it.paso} /></div>
          </div>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

function armar(it) {
  return barajar(Object.keys(it.retros).map((k) => ({ id: k, texto: `${HERRAMIENTAS[k].simbolo}  ${HERRAMIENTAS[k].texto}`, retro: it.retros[k] })));
}

const CSS_H07 = `
.h07-caja { position: relative; display: grid; gap: 10px; justify-items: center; padding: 12px 10px; border-radius: 18px;
  background: linear-gradient(180deg, #3b2f25, #2a211a); border: 3px solid #6b5340; box-shadow: inset 0 -6px 0 #1a140f, 0 10px 22px rgba(0,0,0,.45); overflow: hidden; }
.h07-fondo { position: absolute; inset: auto -10px -16px auto; opacity: .25; pointer-events: none; }
.h07-f { position: relative; width: 100%; }
.h07-fichas { position: relative; display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
.h07-ficha { display: inline-grid; place-items: center; min-width: 44px; height: 44px; padding: 0 8px; border-radius: 12px; background: #c9b98f; color: #2a211a;
  font: 800 18px/1 "Geist Mono", monospace; box-shadow: inset 0 -4px 0 #8f7f57; transition: transform .35s ease, background .35s ease; }
.h07-ficha[data-sacada="1"] { background: #4FC2B2; color: #0f1a18; transform: translateY(-8px) rotate(-6deg); box-shadow: 0 8px 14px rgba(0,0,0,.4); }
.h07-mini { text-transform: none; min-width: 30px; height: 28px; font-size: 14px; transform: none !important; margin-right: 4px; }
.h07-gato { grid-template-columns: auto 1fr; }
.h07-paso { overflow-x: auto; font-size: clamp(15px, 4.6vw, 19px); color: #F4F5F7; padding: 4px 0; }
.pr-elige .of-boton { font-size: 16px; }
@media (prefers-reduced-motion: reduce) { .h07-ficha { transition: none; } }
`;
