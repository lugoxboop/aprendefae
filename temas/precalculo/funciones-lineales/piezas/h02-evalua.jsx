/*
 * pc-fl-h02 · EVALÚA LA FUNCIÓN (Gen) — L2 notación y evaluar. Fácil, 10 FP.
 *
 * Ingenio: la regla está pegada en la sumadora. El coordinador toca «Meter la entrada» y
 * la entrada VIAJA a cada x de la regla, ya entre paréntesis y en cian (plan L2, regla 7).
 * Luego escribe la salida. Al acertar, la sumadora la imprime en violeta.
 * Errores del plan: E-L2 (−2² sin paréntesis da 2; lo correcto es 10) en e2; f(x) leído
 * como «f por x» en e1; E-L3 (f(a + 1) = f(a) + 1) en e5.
 * Progresión: entero positivo → negativo con cuadrado → fracción → modelo de la oficina
 * (pesos a dólares) → una expresión como entrada.
 * Respaldo: ejemplo que se retira en procedimiento (Renkl y Atkinson, 2003): la entrada se
 * mueve sola en los tres primeros; en e4 y e5 el estudiante ya no ve el paso armado hasta
 * pedirlo. Recuperación activa: la salida siempre la escribe él.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Portada, PreguntaExpresion, PreguntaNumero, Progreso, RetroOF, Sumadora, Teo, useRonda } from "./comun/rectas.jsx";

const CIAN = "#4FC9E0";
const x = (v) => `\\textcolor{${CIAN}}{${v}}`;

/* partes: la regla con «X» donde va la entrada. */
export const EVALUACIONES = [
  { id: "e1", titulo: "La imprenta", nombre: "C", var: "q", partes: ["12 + 2", "X"], entrada: "5", entradaTex: "5", parentesis: true, pedida: 22,
    nota: "C(q): costo en miles por q ejemplares.", tipicos: [{ resp: "14", retro: "2q es 2 · q: con q = 5 son 10, más 12." }, { resp: "70", retro: "Primero 2 · 5 = 10; luego se suma 12." }],
    bien: "C(5) = 12 + 2 · 5 = 22: 22 mil pesos." },
  { id: "e2", titulo: "Una regla con cuadrado", nombre: "f", var: "x", partes: ["", "X", "^2 - 3", "X"], entrada: "−2", entradaTex: "-2", parentesis: true, pedida: 10,
    nota: "Entra x = −2.", tipicos: [{ resp: "2", retro: "Sin paréntesis, −2² da −4. Es (−2)² = 4." }, { resp: "-2", retro: "−3 · (−2) es +6, no −6." }, { resp: "-10", retro: "(−2)² es +4: el cuadrado de un negativo es positivo." }],
    bien: "f(−2) = (−2)² − 3(−2) = 4 + 6 = 10." },
  { id: "e3", titulo: "Media entrada", nombre: "g", var: "x", partes: ["4", "X", " + 3"], entrada: "½", entradaTex: "\\tfrac{1}{2}", parentesis: true, pedida: 5,
    nota: "Entra x = 1/2.", tipicos: [{ resp: "7", retro: "4 · ½ es 2, no 4: falta multiplicar por ½." }, { resp: "7/2", retro: "4 · ½ = 2; luego 2 + 3 = 5." }],
    bien: "g(½) = 4 · ½ + 3 = 2 + 3 = 5." },
  { id: "e4", titulo: "Pesos a dólares", nombre: "D", var: "p", partes: ["\\dfrac{", "X", "}{4000} - 2"], entrada: "200000", entradaTex: "200\\,000", parentesis: false, pedida: 48, retira: true,
    nota: "D(p): dólares que da la casa de cambio por p pesos, menos 2 de comisión.", tipicos: [{ resp: "50", retro: "Falta restar los 2 dólares de comisión." }, { resp: "-1.95", retro: "p = 200 000 va arriba, dividido entre 4000." }],
    bien: "D(200 000) = 200 000 / 4000 − 2 = 50 − 2 = 48 dólares." },
  { id: "e5", titulo: "La entrada es una expresión", nombre: "f", var: "x", partes: ["2", "X", " + 5"], entrada: "a + 1", entradaTex: "a+1", parentesis: true, expresion: "2a+7", retira: true,
    nota: "Entra x = a + 1. Escribe el resultado reducido.", tipicos: [{ resp: "2a+6", retro: "Eso es f(a) + 1. Se reemplaza x por (a + 1) completo." }, { resp: "2a+1+5", retro: "Falta el paréntesis: 2(a + 1) = 2a + 2." }, { resp: "2a+3", retro: "2(a + 1) es 2a + 2, y 2 + 5 = 7." }],
    bien: "f(a + 1) = 2(a + 1) + 5 = 2a + 7." },
];

const CSS = `
.h02-regla { display: grid; gap: 8px; padding: 12px 10px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h02-regla .katex { color: #1c2a5c; }
.h02-linea { font-size: 23px; min-height: 40px; display: flex; align-items: center; justify-content: center; flex-wrap: wrap; }
.h02-linea[data-nueva="1"] { animation: h02-entra 600ms cubic-bezier(.3,.9,.4,1); }
@keyframes h02-entra { from { opacity: 0; transform: translateY(-14px); } to { opacity: 1; transform: none; } }
.h02-nota { margin: 0; font: 600 13.5px/1.35 Geist, Inter, sans-serif; color: #565C66; text-align: center; }
@media (prefers-reduced-motion: reduce) { .h02-linea[data-nueva="1"] { animation: none; } }
`;

function texRegla(e, conEntrada) {
  const cuerpo = e.partes.map((p) => (p === "X" ? (conEntrada ? x(e.parentesis ? `(${e.entradaTex})` : e.entradaTex) : x(e.var)) : p)).join("");
  const izq = `${e.nombre}(${conEntrada ? x(e.entradaTex) : x(e.var)})`;
  return `${izq} = ${cuerpo}`;
}

export default function H02Evalua({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h02-evalua";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(EVALUACIONES.length, terminar);
  const e = EVALUACIONES[ronda.paso];
  const [metida, setMetida] = useState(false);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "sumadora", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "encuadernadora", alto: 74 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="f(x) no es «f por x»: es la salida de la máquina f cuando entra x. La entrada reemplaza cada x, entre paréntesis."
        reto="Calcula la salida de cada regla." />
    );
  }
  function seguir() { setMetida(false); ronda.seguir(); }
  const valor = e.expresion ? e.expresion.replace("a", "a ").replace("+", "+ ") : String(e.pedida);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_FL}{CSS}</style>
      <Progreso total={EVALUACIONES.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Regla {ronda.paso + 1} · {e.titulo}</p>
      <div className="dg-pizarra" style={{ padding: "4px 4px 6px" }}>
        <Sumadora variable={e.var} regla={`${e.nombre}(${e.var}) = ${e.partes.map((p) => (p === "X" ? e.var : p)).join("").replace("\\dfrac", "\\tfrac")}`} nombre={e.nombre} entrada={e.entrada}
          salidas={ronda.resuelto ? [valor] : []} fase={ronda.resuelto ? "fuera" : metida ? "dentro" : "quieta"} />
      </div>
      <div className="h02-regla of-cae" key={e.id} data-escena>
        <p className="h02-nota">{e.nota} Cifras inventadas.</p>
        <div className="h02-linea"><Formula tex={texRegla(e, false)} /></div>
        {metida && <div className="h02-linea" data-nueva="1"><Formula tex={texRegla(e, true)} /></div>}
      </div>
      {!metida && (
        <>
          <h2 className="of-consigna">{e.retira ? "¿Cómo queda la regla con la entrada?" : `Mete ${e.entrada} en cada ${e.var}.`}</h2>
          <button type="button" className="of-boton of-boton--primario" data-paso-auto style={{ width: "100%" }} onClick={() => setMetida(true)}>Meter la entrada</button>
        </>
      )}
      {metida && !ronda.resuelto && (
        <>
          <h2 className="of-consigna">¿Cuánto vale {e.nombre}({e.entrada})?</h2>
          {e.expresion
            ? <PreguntaExpresion key={e.id} pedida={e.expresion} mostrar="2a + 7" teclas={["a", "+", "−", "(", ")", "⌫"]} tipicos={e.tipicos} retroBien={e.bien} etiqueta={`${e.nombre}(${e.entrada})`}
                onResuelta={({ ok, respuesta }) => ronda.anotar(e.id, ok, respuesta)} onFallo={() => onFallo?.({ item: e.id })} />
            : <PreguntaNumero key={e.id} pedida={e.pedida} tipicos={e.tipicos} retroBien={e.bien} etiqueta={`${e.nombre}(${e.entrada})`}
                onResuelta={({ ok, respuesta }) => ronda.anotar(e.id, ok, respuesta)} onFallo={() => onFallo?.({ item: e.id })} />}
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{e.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
