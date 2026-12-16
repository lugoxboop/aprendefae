/*
 * pc-ec-h01 · LA BALANZA DE LOS DÍAS (Gen) — Q1 qué es resolver y Q2 ecuaciones lineales. Fácil.
 *
 * Ingenio: el panda pone cada cuenta de la cumbre en la balanza (B0 del piloto).
 * El analista no «pasa términos»: elige una operación y la balanza la hace en los
 * DOS platos a la vez (ficha rosa que cae en los dos). La viga nunca se inclina:
 * cada paso deja una ecuación equivalente (plan Q1). Se termina cuando x queda
 * sola; entonces el panda mete el valor en la cuenta original y comprueba.
 * Toda operación es válida (equilibrio), pero no todas acercan: la retro de cada
 * ficha dice por qué (deshacer en orden inverso, plan Q2). Ejemplo que se
 * retira (M4): b1 trae la pista de Noether, b2–b4 sin pista, b5 sin fichas
 * (se escribe x directamente).
 * Respaldo: manipulación con un modelo fiel (balanza, plan §1); ejemplo que se
 * retira (Renkl y Atkinson, 2003); autoexplicación con retro por paso (Chi, 1994).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { Balanza, CSS_BZ, Panda } from "./comun/balanza.jsx";
import { Q, aplicar, resuelta, texEc, texLado, texOp, textoOp } from "./comun/lineal.js";
import { verNumero } from "./comun/numeros.js";

const ec = (a, b, c, d) => ({ a: Q(a), b: Q(b), c: Q(c), d: Q(d) });
const k = (op) => `${op.t}${typeof op.k === "object" ? `${op.k.n}/${op.k.d}` : op.k}`;

/* min = pasos de la ruta corta. retro por ficha (≤ 15 palabras). */
export const ITEMS = [
  { id: "b1", titulo: "Días de cumbre", ec: ec(2, 6, 0, 10), min: 2, pista: "Pista: deshaz en orden inverso. Primero quita el 6.",
    ops: [{ t: "+", k: -6 }, { t: "+", k: 6 }, { t: "/", k: 2 }, { t: "*", k: 2 }],
    retro: { "+-6": ["Bien: el 6 sale de los dos platos.", 1], "+6": ["Es válido, pero ahora hay más que quitar.", 0],
      "/2": ["Válido: ÷ 2 a TODO, al 2x y también al 6.", 1], "*2": ["Válido, pero la x quedó más lejos de estar sola.", 0] },
    comprueba: "2\\cdot 2+6=10" },
  { id: "b2", titulo: "Sillas por mesa", ec: ec(3, -4, 0, 11), min: 2,
    ops: [{ t: "+", k: 4 }, { t: "+", k: -4 }, { t: "/", k: 3 }, { t: "*", k: 3 }],
    retro: { "+4": ["Bien: −4 + 4 = 0 a la izquierda y 11 + 4 a la derecha.", 1], "+-4": ["Válido, pero −4 − 4 aleja: ahora hay −8.", 0],
      "/3": ["Válido: ÷ 3 a todo, también al −4 y al 11.", 1], "*3": ["Válido, pero ahora la x tiene un 9 delante.", 0] },
    comprueba: "3\\cdot 5-4=11" },
  { id: "b3", titulo: "Dos cotizaciones", ec: ec(5, 3, 2, 15), min: 3,
    ops: [{ t: "+x", k: -2 }, { t: "+x", k: 2 }, { t: "+", k: -3 }, { t: "/", k: 3 }],
    retro: { "+x-2": ["Bien: las x quedan en un solo plato.", 1], "+x2": ["Válido, pero ahora hay más x en los dos platos.", 0],
      "+-3": ["Bien: el 3 sale de los dos platos.", 1], "/3": ["Válido: ÷ 3 a todo. Si aún hay x en los dos, deja fracciones.", 1] },
    comprueba: "5\\cdot 4+3=2\\cdot 4+15" },
  { id: "b4", titulo: "Un cuarto del presupuesto", ec: { a: Q(1, 4), b: Q(1), c: Q(0), d: Q(3) }, min: 2,
    ops: [{ t: "+", k: -1 }, { t: "*", k: 4 }, { t: "/", k: 4 }, { t: "+", k: 1 }],
    retro: { "+-1": ["Bien: queda x/4 sola en la izquierda.", 1], "*4": ["Válido: × 4 a TODO, también al 1 y al 3.", 1],
      "/4": ["Válido, pero x/4 ÷ 4 es x/16: más lejos.", 0], "+1": ["Válido, pero el 1 se volvió 2.", 0] },
    comprueba: "\\tfrac{8}{4}+1=3" },
  { id: "b5", titulo: "La última cuenta", ec: ec(4, -7, 2, 5), escribir: 6,
    tipicos: [{ resp: "-1", retro: "El −7 pasa como +7: se suma 7 a los dos lados." }, { resp: "2", retro: "Revisa el 5: al sumar 7 a los dos lados queda 12." }, { resp: "1/3", retro: "4x − 2x = 2x, no 6x." }],
    comprueba: "4\\cdot 6-7=2\\cdot 6+5" },
];

const CSS = `
.h01-ops { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 8px; }
.h01-op { min-height: 52px; border-radius: 12px; border: 2px dashed #F592CF; background: rgba(245,146,207,.08); color: #F4F5F7; font: 700 18px/1 Geist, sans-serif; cursor: pointer; touch-action: manipulation; }
.h01-op .katex { color: #F7B6DD; font-size: 1.1em; }
.h01-op:disabled { opacity: .5; cursor: default; }
.h01-op:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h01-pasos { margin: 0; padding: 8px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; display: grid; gap: 2px; font-size: 16px; max-height: 150px; overflow-y: auto; }
.h01-pasos li { list-style: none; display: flex; justify-content: space-between; gap: 8px; align-items: center; }
.h01-pasos small { color: #F7B6DD; font: 700 12px/1 Geist, sans-serif; white-space: nowrap; }
.h01-check { padding: 10px 12px; border-radius: 12px; background: rgba(79,194,178,.1); border: 1.5px solid #4FC2B2; display: flex; gap: 10px; align-items: center; }
.h01-check .katex { font-size: 1.1em; }
`;

export default function H01BalanzaDias({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-ec-h01-balanza-dias";
  const [estado, setEstado] = useState(ITEMS[0].ec);
  const [pasos, setPasos] = useState([]); // [{ op, ec }]
  const [usados, setUsados] = useState(0);
  const [caida, setCaida] = useState(null);
  const [retro, setRetro] = useState(null);
  const [ops, setOps] = useState(() => barajar(ITEMS[0].ops));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_BZ + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="calendario-pared" alto={84} style={{ flex: "none", marginBottom: 26 }} />
            <Panda tamano={165} style={{ flex: "none", margin: "0 -2px" }} />
            <Ilustrado id="bolsa-dinero" alto={78} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="El panda pone cada cuenta de la cumbre en una balanza: x es lo que no se sabe. Lo que haces a un plato, la balanza lo hace al otro."
        reto="Deja la x sola en un plato." />
    );
  }

  const it = ITEMS[ronda.paso];
  const valor = resuelta(estado);
  const listo = valor !== null || ronda.resuelto;

  function aplicarOp(op) {
    if (listo) return;
    const nueva = aplicar(estado, op);
    const n = usados + 1;
    setUsados(n); setEstado(nueva); setPasos((p) => [...p, { op, ec: nueva }]);
    setCaida({ tex: texOp(op), clave: `${n}` });
    const v = resuelta(nueva);
    if (v !== null) {
      const ok = n <= it.min;
      setRetro({ estado: "bien", texto: ok ? `x = ${verNumero(v)}. Ruta corta: ${n} pasos.` : `x = ${verNumero(v)}. Llegaste; la ruta corta tenía ${it.min} pasos.` });
      ronda.anotar(it.id, ok, pasosTexto([...pasos, { op }]));
      return;
    }
    const [texto, acerca] = it.retro[k(op)] ?? ["Válido: ecuación equivalente, la balanza sigue nivelada. ¿Te acerca a x sola?", 1];
    setRetro({ estado: acerca ? "bien" : "mal", texto: acerca ? texto : `${texto} Puedes deshacerlo.` });
    if (!acerca) onFallo?.({ item: it.id, op: textoOp(op) });
  }
  function deshacer() {
    if (!pasos.length || listo) return;
    const p = pasos.slice(0, -1);
    setPasos(p); setEstado(p.length ? p[p.length - 1].ec : it.ec); setCaida(null);
    setRetro({ estado: "bien", texto: "Deshecho. La balanza vuelve al paso anterior." });
  }
  function seguir() {
    const sig = ITEMS[ronda.paso + 1];
    if (sig) { setEstado(sig.ec); setOps(barajar(sig.ops ?? [])); }
    setPasos([]); setUsados(0); setCaida(null); setRetro(null); ronda.seguir();
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_BZ}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena of-escena--piso" data-escena style={{ padding: "10px 8px 30px" }} key={it.id}>
        <p className="of-rotulo" style={{ textAlign: "center", marginBottom: 6 }}>{it.titulo} · cifras inventadas</p>
        <Balanza izq={texLado(estado.a, estado.b, true, true)} der={texLado(estado.c, estado.d, true, true)} caida={caida} nivel
          etiqueta={`Balanza nivelada. Izquierda: ${texLado(estado.a, estado.b, false)}. Derecha: ${texLado(estado.c, estado.d, false)}.`} />
        <div style={{ display: "flex", justifyContent: "center", marginTop: -8 }}><Panda tamano={92} animo={listo ? "feliz" : "tranquila"} /></div>
      </div>

      {it.escribir === undefined ? (
        <>
          {!listo && <h2 className="of-consigna">Haz lo mismo a los dos platos.</h2>}
          {it.pista && !listo && <p className="of-texto--2" style={{ margin: 0 }}>{it.pista}</p>}
          {!listo && (
            <div className="h01-ops" role="group" aria-label="Operaciones para los dos platos">
              {ops.map((op) => (
                <button key={k(op)} type="button" className="h01-op" onClick={() => aplicarOp(op)} aria-label={`${textoOp(op)} a los dos lados`} data-op={k(op)}>
                  <Formula tex={texOp(op)} />
                </button>
              ))}
            </div>
          )}
          {pasos.length > 0 && (
            <ol className="h01-pasos" aria-label="Tus pasos">
              <li><Formula tex={texEc(it.ec)} /></li>
              {pasos.map((p, i) => <li key={i}><Formula tex={texEc(p.ec)} /><small>{textoOp(p.op)}</small></li>)}
            </ol>
          )}
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          {!listo && pasos.length > 0 && (
            <BarraAccion><button type="button" className="of-boton" onClick={deshacer} data-deshacer>Deshacer el último paso</button></BarraAccion>
          )}
        </>
      ) : (
        <>
          {!ronda.resuelto && <h2 className="of-consigna">Sin fichas: ¿cuánto vale x?</h2>}
          <PreguntaNumero key={"q" + it.id} pedida={it.escribir} tipicos={it.tipicos} conFraccion etiqueta="El valor de x"
            prefijo={<span style={{ font: "700 20px/1 Geist Mono, monospace", color: "#4FC9E0", whiteSpace: "nowrap" }}>x =</span>}
            retroBien="x = 6: restas 2x, sumas 7 y divides entre 2."
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}

      {listo && (
        <div className="h01-check of-cae" data-comprueba>
          <Panda tamano={64} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El panda comprueba en la ecuación original</p>
            <Formula tex={`${it.comprueba}\\ \\checkmark`} />
          </div>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

function pasosTexto(p) { return p.map((x) => textoOp(x.op)).join(", "); }
