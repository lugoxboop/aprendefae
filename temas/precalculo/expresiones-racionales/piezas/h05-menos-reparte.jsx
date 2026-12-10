/*
 * pc-fr-h05 · EL MENOS QUE REPARTE (Gen) — R5, sumar y restar con igual denominador. Medio.
 *
 * Ingenio: predecir y revelar. Teo junta dos presupuestos con el mismo
 * denominador; el analista escribe el resultado ANTES de ver cómo se hace.
 * Al comprobar, el numerador de la segunda fracción entra entre paréntesis y,
 * si se resta, el menos CAE sobre el paréntesis y voltea cada signo (fichas
 * que giran). El gato pone x = 5 en la cuenta original y en lo escrito. El
 * error del plan (E-R4: restar solo el primer término) es la respuesta
 * típica que se refuta con números. s1 suma (calienta), s2–s4 restan con 2 y 3
 * términos; s3 y s4 terminan simplificando (1 y 2).
 * Respaldo: predecir y revelar (refutación del error, hipercorrección;
 * Butterfield y Metcalfe, 2001); comprobar con un número (plan R5).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_RA, PreguntaFraccion, valorR } from "./comun/racional.jsx";
import { verNumero } from "./comun/numeros.js";

/* t2: términos del segundo numerador, con su signo (para voltearlos). */
export const ITEMS = [
  { id: "s1", titulo: "Café de la mañana + café de la tarde", op: "+", n1: "3x", n2: "2x", t2: ["+2x"], den: "x+1",
    pedida: { num: "5x", den: "x+1" }, junto: "3x+2x", bien: "5x/(x + 1): mismo denominador, se suman los de arriba.",
    tipicos: [{ num: "5x", den: "2x+2", retro: "El denominador no se suma: sigue siendo x + 1." }] },
  { id: "s2", titulo: "Presupuesto menos lo ya pagado", op: "-", n1: "x+1", n2: "x-3", t2: ["+x", "-3"], den: "x-2",
    pedida: { num: "4", den: "x-2" }, junto: "x+1-x+3", bien: "4/(x − 2): −(x − 3) = −x + 3.",
    tipicos: [{ num: "-2", den: "x-2", retro: "El −3 también cambia: −(−3) = +3." }, { num: "2x-2", den: "x-2", retro: "La x también se resta: x − x = 0." }] },
  { id: "s3", titulo: "Transporte menos descuento", op: "-", n1: "2x+5", n2: "x+2", t2: ["+x", "+2"], den: "x+3",
    pedida: { num: "1", den: "1" }, junto: "2x+5-x-2", bien: "1: queda (x + 3)/(x + 3), y eso es 1.",
    tipicos: [{ num: "x+7", den: "x+3", retro: "El +2 también cambia: −(+2) = −2." }] },
  { id: "s4", titulo: "Lo pedido menos lo devuelto", op: "-", n1: "x^2-x", n2: "x^2-3x-4", t2: ["+x^2", "-3x", "-4"], den: "x+2",
    pedida: { num: "2", den: "1" }, junto: "x^2-x-x^2+3x+4", bien: "2: arriba queda 2x + 4 = 2(x + 2).",
    tipicos: [{ num: "-4x-4", den: "x+2", retro: "Los tres signos cambian: −x², +3x y +4." }, { num: "2x-4", den: "x+2", retro: "El −4 cambia a +4: −(−4) = +4." }] },
];
const CON = 5;
const tx = (t) => t.replace(/\^2/g, "^2");
const voltea = (t) => (t[0] === "-" ? "+" + t.slice(1) : "-" + t.slice(1));
const texT = (t, primero) => { const s = t[0] === "+" ? (primero ? "" : "+") : "-"; return s + tx(t.slice(1)); };

const CSS = `
.h05-mesa { display: grid; gap: 10px; padding: 14px 10px; border-radius: 14px; background: #F6F1E7; color: #121418; text-align: center; box-shadow: 0 10px 24px rgba(0,0,0,.35); }
.h05-mesa .katex { color: #121418; }
.h05-cuenta { font-size: 21px; overflow-x: auto; }
.h05-fila { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px; font-size: 18px; }
.h05-sig { font: 800 24px/1 Geist, sans-serif; color: #b3277f; }
.h05-sig[data-cae="1"] { animation: h05-cae 520ms cubic-bezier(.3,.9,.4,1) both; }
.h05-paren { font: 300 30px/1 Geist, sans-serif; color: #565C66; }
.h05-t { display: inline-grid; place-items: center; min-width: 42px; min-height: 40px; padding: 2px 6px; border-radius: 9px; border: 2px solid #0b7d93; background: #fff; }
.h05-t[data-giro="1"] { animation: h05-gira 600ms ease-in-out both; border-color: #b3277f; border-style: dashed; }
@keyframes h05-cae { from { transform: translateY(-26px) scale(1.3); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes h05-gira { 0% { transform: rotateX(0); } 50% { transform: rotateX(90deg); } 100% { transform: rotateX(0); } }
@media (prefers-reduced-motion: reduce) { .h05-sig[data-cae="1"], .h05-t[data-giro="1"] { animation: none; } }
.h05-gato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h05-gato table { width: 100%; border-collapse: collapse; font: 600 14.5px/1.3 "Geist Mono", monospace; }
.h05-gato td { padding: 3px 4px; border-bottom: 1px dashed #3A3F49; } .h05-gato td:last-child { text-align: right; }
`;

export default function H05MenosReparte({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-fr-h05-menos-reparte";
  const [revelado, setRevelado] = useState(false);
  const [escrito, setEscrito] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_RA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="factura" alto={86} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="carpeta-abierta" alto={80} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Teo junta presupuestos con el mismo denominador: se opera solo lo de arriba. Unos se suman y otros se restan (cifras inventadas)."
        reto="Escribe el resultado en una sola fracción." />
    );
  }

  const it = ITEMS[ronda.paso];
  const resta = it.op === "-";
  const cuenta = `\\dfrac{\\color{#0b7d93}{${tx(it.n1)}}}{\\color{#9a6b00}{${tx(it.den)}}}${resta ? "-" : "+"}\\dfrac{\\color{#0b7d93}{${tx(it.n2)}}}{\\color{#9a6b00}{${tx(it.den)}}}`;
  const v = (f) => valorR(f.num, f.den, CON);
  const vOrig = valorR(`${it.n1}${resta ? "-" : "+"}(${it.n2})`, it.den, CON);
  function seguir() { setRevelado(false); setEscrito(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_RA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{resta ? "Esta vez se resta." : "Esta vez se suma."}</p>
        </div>
      </div>
      <div className="h05-mesa of-cae" key={it.id} data-escena>
        <div className="h05-cuenta" aria-label="La cuenta"><Formula tex={cuenta} /></div>
        {revelado && (
          <div className="of-cae" data-revela>
            <p className="of-rotulo" style={{ color: "#565C66", marginBottom: 6 }}>Arriba, todo junto</p>
            <div className="h05-fila" aria-label="El numerador de la segunda entra entre paréntesis">
              <Formula tex={tx(it.n1)} />
              <span className="h05-sig" data-cae="1">{resta ? "−" : "+"}</span>
              <span className="h05-paren" aria-hidden="true">(</span>
              {it.t2.map((t, k) => <span key={k} className="h05-t"><Formula tex={texT(t, k === 0)} /></span>)}
              <span className="h05-paren" aria-hidden="true">)</span>
            </div>
            <div className="h05-fila" style={{ marginTop: 8 }} aria-label={resta ? "El menos voltea cada signo" : "Se suman sin cambiar signos"}>
              <span>=</span><Formula tex={tx(it.n1)} />
              {it.t2.map((t, k) => { const nuevo = resta ? voltea(t) : t; return <span key={k} className="h05-t" data-giro={resta ? "1" : undefined} style={{ animationDelay: `${300 + k * 220}ms` }}><Formula tex={texT(nuevo, false)} /></span>; })}
            </div>
          </div>
        )}
      </div>
      {!ronda.resuelto && <h2 className="of-consigna">{ronda.paso === 0 ? "Escribe la suma en una sola fracción." : "Escribe el resultado en una sola fracción."}</h2>}
      <PreguntaFraccion key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta="El resultado"
        nota="Simplifica si se puede. Si abajo no queda nada, déjalo vacío."
        onIntento={(t, r) => { setEscrito(t); if (r.ok || r.motivo === "tipico") setRevelado(true); }}
        onResuelta={({ ok, respuesta, vio }) => { setRevelado(true); if (vio) setEscrito(null); ronda.anotar(it.id, ok, respuesta); }}
        onFallo={() => onFallo?.({ item: it.id })} />
      {revelado && (
        <div className="h05-gato of-cae" data-comprueba>
          <Gato tamano={72} animo={ronda.resuelto ? "feliz" : "tranquila"} />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato prueba con x = {CON}</p>
            <table><tbody>
              <tr><td>La cuenta</td><td>{vOrig ? verNumero(vOrig) : "—"}</td></tr>
              {escrito && <tr><td>Lo tuyo</td><td>{v({ num: escrito.num, den: escrito.den }) ? verNumero(v({ num: escrito.num, den: escrito.den })) : "—"}</td></tr>}
            </tbody></table>
          </div>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
