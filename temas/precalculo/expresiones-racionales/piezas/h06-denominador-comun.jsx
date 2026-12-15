/*
 * pc-fr-h06 · EL DENOMINADOR COMÚN (Gen) — R6, mínimo común denominador. Medio.
 *
 * Ingenio: construir. Cada denominador llega partido en factores. El analista
 * arma el m. c. d. en una bandeja: una fila por factor distinto y un
 * contador de exponente (− n +). El gato revisa si cada denominador CABE en
 * lo armado (✓ cabe / ✗ falta tal factor) y si sobra algo («sirve, pero no es
 * el mínimo»). m1 es con números (12 y 18 con primos, la pantalla partida del
 * plan R6) y m2–m5 con polinomios, en el mismo formato y los mismos colores.
 * En m3 y m5 los denominadores llegan sin factorizar: primero se factorizan
 * (botón) y luego se arma. Errores del plan: multiplicar todos los
 * denominadores (sobra) y tomar el factor sin su exponente mayor (falta).
 * Respaldo: analogía con un caso conocido (Richland, Zur y Holyoak, 2007);
 * construir en vez de elegir (efecto de generación, Slamecka y Graf, 1978).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_RA } from "./comun/racional.jsx";

/* dens: [{ tex (sin factorizar), f: { factor: exponente } }]. Las claves de f son TeX del factor. */
export const ITEMS = [
  { id: "m1", titulo: "Mesas de 12 y de 18", numeros: true,
    dens: [{ tex: "12", f: { "2": 2, "3": 1 } }, { tex: "18", f: { "2": 1, "3": 2 } }],
    bien: "2²·3² = 36: el 2 dos veces (del 12) y el 3 dos veces (del 18)." },
  { id: "m2", titulo: "Delegados de dos salas",
    dens: [{ tex: "x(x+1)", f: { "x": 1, "(x+1)": 1 } }, { tex: "x(x-1)", f: { "x": 1, "(x-1)": 1 } }],
    bien: "x(x + 1)(x − 1): la x una sola vez, porque está en los dos." },
  { id: "m3", titulo: "Pasajes y hoteles", factorizar: true,
    dens: [{ tex: "x^2-4", f: { "(x+2)": 1, "(x-2)": 1 } }, { tex: "x+2", f: { "(x+2)": 1 } }],
    bien: "(x + 2)(x − 2): x + 2 ya está dentro de x² − 4." },
  { id: "m4", titulo: "Folletos y carteles",
    dens: [{ tex: "x^2(x+3)", f: { "x": 2, "(x+3)": 1 } }, { tex: "x(x+3)^2", f: { "x": 1, "(x+3)": 2 } }],
    bien: "x²(x + 3)²: cada factor con su exponente mayor." },
  { id: "m5", titulo: "Refrigerios y almuerzos", factorizar: true,
    dens: [{ tex: "x^2+5x+6", f: { "(x+2)": 1, "(x+3)": 1 } }, { tex: "x^2-9", f: { "(x+3)": 1, "(x-3)": 1 } }],
    bien: "(x + 2)(x + 3)(x − 3): (x + 3) está en los dos, va una vez." },
];
const plano = (t) => t.replace(/[()]/g, "").replace(/-/g, " − ").replace(/\+/g, " + ");
const planoDen = (t) => t.replace(/-/g, " − ").replace(/\+/g, " + ").replace(/\^2/g, "²");
const VECES = { 1: "una vez", 2: "dos veces", 3: "tres veces" };
const texF = (f, e) => (e === 1 ? f : `${f}^{${e}}`);
const texDen = (f) => Object.entries(f).filter(([, e]) => e > 0).map(([k, e]) => texF(k, e)).join("\\cdot ") || "1";

const CSS = `
.h06-dens { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h06-den { padding: 10px 6px; border-radius: 12px; background: #F6F1E7; color: #121418; text-align: center; box-shadow: 0 8px 18px rgba(0,0,0,.3); border-top: 5px solid #F2C14E; }
.h06-den .katex { color: #121418; }
.h06-den small { display: block; font: 700 12px/1.3 Geist, sans-serif; color: #565C66; margin-top: 4px; }
.h06-den small .katex { font-size: 15.5px; }
.h06-total .katex-html { white-space: nowrap; }
.h06-cabe { display: table; margin: 6px auto 0; padding: 2px 8px; border-radius: 999px; font: 700 13px/1.4 Geist, sans-serif; }
.h06-cabe[data-ok="1"] { background: rgba(79,194,178,.2); color: #1d6f64; }
.h06-cabe[data-ok="0"] { background: rgba(242,139,106,.2); color: #9c3a22; }
.h06-bandeja { display: grid; gap: 6px; padding: 10px; border-radius: 14px; background: #1B1E24; border: 1.5px dashed #F2C14E; }
.h06-fila { display: grid; grid-template-columns: 1fr auto auto auto; align-items: center; gap: 6px; }
.h06-fila .katex { font-size: 1.15em; }
.h06-btn { width: 46px; height: 46px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; font: 700 22px/1 Geist, sans-serif; cursor: pointer; touch-action: manipulation; }
.h06-btn:disabled { opacity: .4; cursor: default; }
.h06-exp { min-width: 30px; text-align: center; font: 700 20px/1 "Geist Mono", monospace; }
.h06-total { text-align: center; padding: 8px; border-radius: 10px; background: #F6F1E7; color: #121418; font-size: 19px; overflow-x: auto; }
.h06-total .katex { color: #121418; }
@media (max-width: 420px) { .h06-total { font-size: 17px; padding: 8px 4px; } }
@media (max-width: 359px) { .h06-total { font-size: 14px; } }
`;

export default function H06DenominadorComun({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-fr-h06-denominador-comun";
  const [exps, setExps] = useState({});
  const [factorizado, setFactorizado] = useState(false);
  const [revisado, setRevisado] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_RA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="bandeja-madera" alto={58} style={{ flex: "none", marginBottom: 24 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="archivador-cajones" alto={110} style={{ flex: "none", marginBottom: 20 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Teo va a sumar costos con distinto denominador. Antes necesita el mínimo común denominador: el más pequeño donde caben todos los denominadores."
        reto="Arma el mínimo común denominador." />
    );
  }

  const it = ITEMS[ronda.paso];
  const listo = !it.factorizar || factorizado;
  const claves = [...new Set(it.dens.flatMap((d) => Object.keys(d.f)))];
  const max = Object.fromEntries(claves.map((k) => [k, Math.max(...it.dens.map((d) => d.f[k] ?? 0))]));
  const e = (k) => exps[k] ?? 0;
  const cabe = (d) => Object.entries(d.f).every(([k, n]) => e(k) >= n);

  function cambiar(k, delta) {
    if (ronda.resuelto) return;
    setRevisado(false); setRetro(null);
    setExps((x) => ({ ...x, [k]: Math.max(0, Math.min(3, (x[k] ?? 0) + delta)) }));
  }
  function comprobar() {
    setRevisado(true);
    const falta = claves.find((k) => e(k) < max[k]);
    const sobra = claves.find((k) => e(k) > max[k]);
    if (!falta && !sobra) { setRetro({ estado: "bien", texto: it.bien }); ronda.anotar(it.id, fallos === 0, texDen(exps)); return; }
    setFallos((f) => f + 1); onFallo?.({ item: it.id });
    if (falta) {
      const d = it.dens.find((x) => (x.f[falta] ?? 0) > e(falta));
      const n = d.f[falta];
      setRetro({ estado: "mal", texto: n > 1 ? `${planoDen(d.tex)} no cabe: ${planoDen(falta)} va ${VECES[n]}.` : `${planoDen(d.tex)} no cabe: le falta ${planoDen(falta)}.` });
      return;
    }
    setRetro({ estado: "mal", texto: `Todos caben, pero sobra ${planoDen(sobra)}: basta ${VECES[max[sobra]]}.` });
  }
  function ver() { setExps(max); setRevisado(true); setRetro({ estado: "bien", texto: it.bien }); ronda.anotar(it.id, false, "vio la respuesta"); }
  function seguir() { setExps({}); setFactorizado(false); setRevisado(false); setFallos(0); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_RA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{it.numeros ? "Primero con números." : "Los dos denominadores de la suma."}</p>
        </div>
      </div>
      <div className="h06-dens of-cae" key={it.id} data-escena>
        {it.dens.map((d, k) => (
          <div key={k} className="h06-den">
            <Formula tex={d.tex} />
            {listo && (it.factorizar || it.numeros) && <small className="of-cae"><Formula tex={`=${texDen(d.f)}`} /></small>}
            {revisado && <span className="h06-cabe" data-ok={cabe(d) ? "1" : "0"}>{cabe(d) ? "✓ cabe" : "✗ no cabe"}</span>}
          </div>
        ))}
      </div>
      {!listo ? (
        <>
          <h2 className="of-consigna">Primero, factoriza los dos denominadores.</h2>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={() => setFactorizado(true)} data-factorizar>Factorizar los denominadores</button></BarraAccion>
        </>
      ) : (
        <>
          <h2 className="of-consigna">Arma el mínimo común denominador.</h2>
          <div className="h06-bandeja" role="group" aria-label="Denominador común: factores y exponentes">
            {claves.map((k) => (
              <div key={k} className="h06-fila">
                <Formula tex={k} />
                <button type="button" className="h06-btn" onClick={() => cambiar(k, -1)} disabled={ronda.resuelto || e(k) === 0} aria-label={`Quitar ${plano(k)}`} data-menos={k}>−</button>
                <span className="h06-exp" aria-live="polite" aria-label={`${plano(k)}: ${e(k)} veces`}>{e(k)}</span>
                <button type="button" className="h06-btn" onClick={() => cambiar(k, 1)} disabled={ronda.resuelto || e(k) === 3} aria-label={`Poner ${plano(k)}`} data-mas={k}>+</button>
              </div>
            ))}
            <div className="h06-total" aria-label="Lo que llevas armado"><Formula tex={`\\text{común}=${texDen(exps)}${it.numeros && Object.keys(exps).length ? `=${claves.reduce((p, k) => p * Number(k) ** e(k), 1)}` : ""}`} /></div>
          </div>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          {revisado && (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }} className="of-cae">
              <Gato tamano={64} animo={ronda.resuelto ? "feliz" : "tranquila"} />
              <p className="of-texto of-texto--2" style={{ fontSize: 14 }}>El gato revisa si cada denominador cabe en lo armado.</p>
            </div>
          )}
          {!ronda.resuelto && (
            <BarraAccion>
              {fallos >= 2 ? (
                <div className="of-dos">
                  <button type="button" className="of-boton" onClick={ver} data-ver>Ver respuesta</button>
                  <button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
                </div>
              ) : <button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>}
            </BarraAccion>
          )}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
