/*
 * pc-fr-h09 · EL EDIFICIO DE FRACCIONES (Gen) — R9, fracciones complejas. Difícil.
 *
 * Ingenio: una fracción compleja es un edificio de tres plantas: el piso de
 * arriba (una fracción), la raya gruesa (la planta principal) y el piso de
 * abajo (otra fracción). El analista ELIGE el método (los dos del plan R9):
 * «Método 1: juntar cada piso y dividir» o «Método 2: los dos pisos por el común» (los nombres de R9). La hoja
 * muestra el primer paso del método elegido y el analista termina y escribe.
 * El gato pone x = 3 en el edificio y en lo escrito. Retirada: f1 muestra el
 * primer paso de los dos métodos; f2 y f3, solo el elegido; f4 ninguno.
 * Errores: perderse en los niveles (dividir entre 1/(x(x + 1)) es
 * multiplicar), el signo de 2 − x = −(x − 2) y cancelar a medias.
 * Respaldo: comparar dos procedimientos correctos (Rittle-Johnson y Star,
 * 2007); ejemplo que se retira (Renkl y Atkinson, 2003).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_RA, PreguntaFraccion, valorR } from "./comun/racional.jsx";
import { fraccion, verNumero } from "./comun/numeros.js";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";

const SEP = "sep", MCD = "mcd";
export const ITEMS = [
  { id: "f1", titulo: "El hotel de la delegación", tex: "\\dfrac{1+\\dfrac{1}{x}}{1-\\dfrac{1}{x}}", mostrar: "ambos",
    arriba: { num: "x+1", den: "x" }, abajo: { num: "x-1", den: "x" },
    paso: { [SEP]: "=\\dfrac{\\dfrac{x+1}{x}}{\\dfrac{x-1}{x}}=\\dfrac{x+1}{x}\\cdot\\dfrac{x}{x-1}", [MCD]: "=\\dfrac{\\left(1+\\frac{1}{x}\\right)\\cdot x}{\\left(1-\\frac{1}{x}\\right)\\cdot x}" },
    pedida: { num: "x+1", den: "x-1" }, bien: "(x + 1)/(x − 1): los dos métodos llegan aquí.",
    tipicos: [{ num: "x-1", den: "x+1", retro: "Volteaste: el piso de arriba (x + 1) queda arriba." }] },
  { id: "f2", titulo: "Los turnos de seguridad", tex: "\\dfrac{\\dfrac{1}{x}-\\dfrac{1}{2}}{x-2}", mostrar: "elegido",
    arriba: { num: "2-x", den: "2x" }, abajo: { num: "x-2", den: "1" },
    paso: { [SEP]: "=\\dfrac{\\dfrac{2-x}{2x}}{x-2}=\\dfrac{2-x}{2x}\\cdot\\dfrac{1}{x-2}", [MCD]: "=\\dfrac{\\left(\\frac{1}{x}-\\frac{1}{2}\\right)\\cdot 2x}{(x-2)\\cdot 2x}=\\dfrac{2-x}{2x(x-2)}" },
    pedida: { num: "-1", den: "2x" }, bien: "−1/(2x): 2 − x = −(x − 2), y se cancela.",
    tipicos: [{ num: "1", den: "2x", retro: "2 − x = −(x − 2): el signo menos se queda." }] },
  { id: "f3", titulo: "Las sillas del auditorio", tex: "\\dfrac{x-\\dfrac{4}{x}}{1+\\dfrac{2}{x}}", mostrar: "elegido",
    arriba: { num: "x^2-4", den: "x" }, abajo: { num: "x+2", den: "x" },
    paso: { [SEP]: "=\\dfrac{\\dfrac{x^2-4}{x}}{\\dfrac{x+2}{x}}=\\dfrac{x^2-4}{x}\\cdot\\dfrac{x}{x+2}", [MCD]: "=\\dfrac{\\left(x-\\frac{4}{x}\\right)\\cdot x}{\\left(1+\\frac{2}{x}\\right)\\cdot x}=\\dfrac{x^2-4}{x+2}" },
    pedida: { num: "x-2", den: "1" }, bien: "x − 2: x² − 4 = (x + 2)(x − 2) y se va (x + 2).",
    tipicos: [{ num: "x+2", den: "1", retro: "Se cancela (x + 2): queda (x − 2)." }] },
  { id: "f4", titulo: "La traducción simultánea", tex: "\\dfrac{\\dfrac{1}{x}+\\dfrac{1}{x+1}}{\\dfrac{1}{x(x+1)}}", mostrar: "ninguno",
    arriba: { num: "2x+1", den: "x(x+1)" }, abajo: { num: "1", den: "x(x+1)" },
    paso: {},
    pedida: { num: "2x+1", den: "1" }, bien: "2x + 1: abajo hay 1/(x(x + 1)); dividir es multiplicar por x(x + 1).",
    tipicos: [{ num: "1", den: "2x+1", retro: "Volteaste: dividir entre 1/(x(x + 1)) es multiplicar por x(x + 1)." }, { num: "2x+1", den: "(x(x+1))^2", retro: "El piso de abajo divide: se multiplica por su recíproca." }] },
];
const CON = 3;
const METODOS = [{ v: SEP, rot: "Método 1: juntar cada piso y dividir" }, { v: MCD, rot: "Método 2: los dos pisos por el común" }];

const CSS = `
.h09-torre { display: grid; grid-template-columns: auto 1fr; align-items: end; gap: 6px; padding: 12px 8px 0; }
.h09-edif { position: relative; display: grid; place-items: center; min-height: 170px; padding: 14px 10px; border-radius: 14px 14px 4px 4px; background: #F6F1E7; color: #121418; font-size: 24px; box-shadow: 0 10px 24px rgba(0,0,0,.35); border-bottom: 8px solid #6b5a49; overflow-x: auto; }
.h09-edif .katex { color: #121418; }
.h09-edif::before { content: "piso de arriba"; position: absolute; top: 6px; left: 10px; font: 700 12px/1 Geist, sans-serif; letter-spacing: .03em; text-transform: uppercase; color: #0b7d93; }
.h09-edif::after { content: "piso de abajo"; position: absolute; bottom: 6px; left: 10px; font: 700 12px/1 Geist, sans-serif; letter-spacing: .03em; text-transform: uppercase; color: #9a6b00; }
.h09-metodos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h09-m { min-height: 58px; padding: 8px 10px; border-radius: 12px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; font: 600 15px/1.25 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.h09-m[aria-pressed="true"] { border-color: #6F86FF; box-shadow: 0 0 0 2px #6F86FF; }
.h09-paso { display: grid; gap: 6px; padding: 10px; border-radius: 12px; background: #F6F1E7; color: #121418; font-size: 17px; overflow-x: auto; }
.h09-paso .katex { color: #121418; }
.h09-paso .of-rotulo { color: #565C66; }
.h09-gato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h09-gato table { width: 100%; border-collapse: collapse; font: 600 14.5px/1.3 "Geist Mono", monospace; }
.h09-gato td { padding: 3px 4px; border-bottom: 1px dashed #3A3F49; } .h09-gato td:last-child { text-align: right; }
@media (max-width: 340px) { .h09-edif { font-size: 21px; } }
`;

export default function H09FraccionCompleja({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-fr-h09-fraccion-compleja";
  const [metodo, setMetodo] = useState(null);
  const [escrito, setEscrito] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_RA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={160} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="edificio-oficinas" alto={170} style={{ flex: "none", marginBottom: 18 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Algunas cuentas de la cumbre quedaron como fracciones complejas: una fracción encima de otra, como un edificio de dos pisos. Teo necesita cada una como una sola fracción simplificada."
        reto="Elige un método y simplifica la fracción compleja." />
    );
  }

  const it = ITEMS[ronda.paso];
  const necesitaMetodo = it.mostrar !== "ninguno";
  const vA = valorR(it.arriba.num, it.arriba.den, CON), vB = valorR(it.abajo.num, it.abajo.den, CON);
  const vOrig = vA && vB ? fraccion(vA.n * vB.d, vA.d * vB.n) : null;
  const vTuyo = escrito ? valorR(escrito.num, escrito.den, CON) : null;
  function seguir() { setMetodo(null); setEscrito(null); ronda.seguir(); }
  const pasos = it.mostrar === "ambos" ? METODOS : METODOS.filter((m) => m.v === metodo);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_RA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena of-escena--piso h09-torre" data-escena>
        <Teo tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none", marginBottom: 20 }} />
        <div style={{ minWidth: 0, paddingBottom: 18 }}>
          <p className="of-rotulo" style={{ marginBottom: 6 }}>{it.titulo}</p>
          <div className="h09-edif of-cae" key={it.id} aria-label="La fracción compleja"><Formula tex={it.tex} /></div>
        </div>
      </div>
      {necesitaMetodo && !metodo && !ronda.resuelto ? (
        <>
          <h2 className="of-consigna">¿Con qué método empiezas?</h2>
          <div className="h09-metodos" role="group" aria-label="Métodos">
            {METODOS.map((m) => <button key={m.v} type="button" className="h09-m" aria-pressed={metodo === m.v} onClick={() => setMetodo(m.v)} data-metodo={m.v}>{m.rot}</button>)}
          </div>
          <BarraAccion><span className="of-texto--2" style={{ fontSize: 14 }}>Los dos métodos sirven: elige uno.</span></BarraAccion>
        </>
      ) : (
        <>
          {necesitaMetodo && pasos.length > 0 && (
            <div className="h09-paso of-cae" aria-label="Primer paso">
              {pasos.map((m) => (
                <div key={m.v}><p className="of-rotulo">{m.rot}</p><Formula tex={it.paso[m.v]} /></div>
              ))}
            </div>
          )}
          {!necesitaMetodo && !ronda.resuelto && <p className="of-caso">Sin pasos esta vez: el método lo eliges en tu cabeza.</p>}
          {!ronda.resuelto && <h2 className="of-consigna">Termina y escribe la fracción simplificada.</h2>}
          <PreguntaFraccion key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta="El edificio simplificado"
            nota="Si abajo no queda nada, deja el denominador vacío."
            onIntento={(t) => setEscrito(t)}
            onResuelta={({ ok, respuesta, vio }) => { if (vio) setEscrito(it.pedida); ronda.anotar(it.id, ok, `${metodo ?? "-"}: ${respuesta}`); }}
            onFallo={() => onFallo?.({ item: it.id })} />
          {escrito && vTuyo !== undefined && (
            <div className="h09-gato of-cae" data-comprueba>
              <Gato tamano={70} animo={ronda.resuelto ? "feliz" : "tranquila"} />
              <div>
                <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato prueba con x = {CON}</p>
                <table><tbody>
                  <tr><td>El edificio</td><td>{vOrig ? verNumero(vOrig) : "—"}</td></tr>
                  <tr><td>Lo tuyo</td><td>{vTuyo ? verNumero(vTuyo) : "—"}</td></tr>
                </tbody></table>
              </div>
            </div>
          )}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
