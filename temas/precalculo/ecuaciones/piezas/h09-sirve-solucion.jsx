/*
 * pc-ec-h09 · ¿SIRVE ESA SOLUCIÓN? (Gen) — Q12 ecuaciones con fracciones algebraicas y soluciones extrañas. Medio.
 *
 * Ingenio: el pasante resolvió ecuaciones con x abajo multiplicando por el
 * denominador (paso válido para operar, pero que puede AGREGAR soluciones: plan
 * §1, regla 10). Llegan sus candidatos como pesas; el analista toca las que se
 * DESCARTAN (las que anulan un denominador) o dice «Todas sirven». Luego el gato
 * las prueba en la ecuación ORIGINAL: «no existe (÷ 0)» o los dos lados en
 * números. Queda escrita la restricción «x ≠ …» con marco y rótulo (T5 R1) y la
 * solución final. Error del plan: E-Q8 (aceptar el valor que anula un
 * denominador). s2 y s5 no descartan nada, para no responder «siempre se
 * descarta». s1 primero; el resto al azar.
 * Respaldo: comprobación como hábito (plan Q12); refutación con números.
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { Conejo, CSS_OF, Gato, Ilustrado, Portada, Progreso, RetroOF, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { fraccion, texNumero, verNumero } from "./comun/numeros.js";

/* Aritmética exacta: null si se divide entre 0. */
const q = (n, d = 1) => fraccion(n, d);
const sum = (a, b) => (a && b ? q(a.n * b.d + b.n * a.d, a.d * b.d) : null);
const res = (a, b) => (a && b ? q(a.n * b.d - b.n * a.d, a.d * b.d) : null);
const mul = (a, b) => (a && b ? q(a.n * b.n, a.d * b.d) : null);
const div = (a, b) => (a && b && b.n !== 0 ? q(a.n * b.d, a.d * b.n) : null);
const X = (v) => q(v);

export const ITEMS = [
  { id: "s1", titulo: "Las tres sillas", tex: "\\dfrac{x}{x-3}=\\dfrac{3}{x-3}+2", mult: "x-3", queda: "x=3+2(x-3)", cand: [3], prohibidos: [3],
    lados: (x) => [div(X(x), res(X(x), q(3))), sum(div(q(3), res(X(x), q(3))), q(2))],
    bien: "3 anula x − 3: es una solución extraña. No tiene solución.",
    retroTodas: "Con x = 3 el denominador x − 3 da 0: solución extraña." },
  { id: "s2", titulo: "Un cuarto del viaje", tex: "\\dfrac{1}{x}+\\dfrac{1}{2}=\\dfrac{3}{4}", mult: "4x", queda: "4+2x=3x", cand: [4], prohibidos: [0],
    lados: (x) => [sum(div(q(1), X(x)), q(1, 2)), q(3, 4)],
    bien: "Sirve: 4 no anula ningún denominador. Solo x = 0 está prohibido.",
    retroDescarta: { 4: "4 no anula x ni 2: 1/4 + 1/2 = 3/4." } },
  { id: "s3", titulo: "El cuadrado de la sala", tex: "\\dfrac{x^2}{x-1}=\\dfrac{1}{x-1}", mult: "x-1", queda: "x^2=1", cand: [1, -1], prohibidos: [1],
    lados: (x) => [div(mul(X(x), X(x)), res(X(x), q(1))), div(q(1), res(X(x), q(1)))],
    bien: "1 anula x − 1: es una solución extraña. Queda x = −1.",
    retroTodas: "Con x = 1 los denominadores dan 0: solución extraña.", retroDescarta: { "-1": "−1 no anula x − 1: da −2. Sirve." } },
  { id: "s4", titulo: "Dos por delegado", tex: "\\dfrac{2x}{x-1}-\\dfrac{2}{x-1}=x", mult: "x-1", queda: "x^2-3x+2=0", cand: [1, 2], prohibidos: [1],
    lados: (x) => [res(div(mul(q(2), X(x)), res(X(x), q(1))), div(q(2), res(X(x), q(1)))), X(x)],
    bien: "1 anula x − 1: es una solución extraña. Queda x = 2.",
    retroTodas: "Con x = 1 el denominador x − 1 da 0: solución extraña.", retroDescarta: { 2: "2 no anula x − 1: 4 − 2 = 2. Sirve." } },
  { id: "s5", titulo: "Seis por grupo", tex: "\\dfrac{6}{x+2}=x-3", mult: "x+2", queda: "x^2-x-12=0", cand: [4, -3], prohibidos: [-2],
    lados: (x) => [div(q(6), sum(X(x), q(2))), res(X(x), q(3))],
    bien: "Las dos sirven: solo x = −2 está prohibido.",
    retroDescarta: { 4: "4 no anula x + 2: 6/6 = 1 = 4 − 3.", "-3": "−3 no anula x + 2: 6/(−1) = −6 = −3 − 3." } },
];

const CSS = `
.h09-hoja { padding: 12px; border-radius: 12px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35); text-align: center; display: grid; gap: 6px; }
.h09-hoja .katex { color: #121418; }
.h09-hoja .of-rotulo { color: #565C66; }
.h09-ecu { font-size: 21px; }
.h09-mult { justify-self: center; padding: 3px 10px; border-radius: 9px; border: 2px dashed #b3277f; background: #FDE3F3; font-size: 15px; }
.h09-mult .katex { color: #7d1356; }
.h09-pesas { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.h09-pesa { position: relative; min-width: 96px; min-height: 64px; padding: 10px 14px 8px; border-radius: 10px 10px 16px 16px; border: 2.5px solid #4FC9E0; background: linear-gradient(#2a3346, #1b2130);
  color: #F4F5F7; font: 800 20px/1 "Geist Mono", monospace; cursor: pointer; box-shadow: 0 6px 12px rgba(0,0,0,.4); }
.h09-pesa::before { content: ""; position: absolute; top: -10px; left: 50%; width: 22px; height: 12px; margin-left: -11px; border: 3px solid #4FC9E0; border-bottom: none; border-radius: 12px 12px 0 0; }
.h09-pesa small { display: block; margin-top: 4px; font: 700 11px/1 Geist, sans-serif; letter-spacing: .04em; text-transform: uppercase; color: #B6BBC5; }
.h09-pesa[aria-pressed="true"] { border-color: #F592CF; border-style: dashed; background: rgba(245,146,207,.12); }
.h09-pesa[aria-pressed="true"] .v { text-decoration: line-through; text-decoration-thickness: 3px; text-decoration-color: #F592CF; }
.h09-pesa[aria-pressed="true"]::before { border-color: #F592CF; }
.h09-pesa[aria-pressed="true"] small { color: #F7B6DD; }
.h09-pesa:disabled { cursor: default; }
.h09-restr { justify-self: center; padding: 4px 12px; border-radius: 8px; border: 2px solid #9a6b00; background: #fff4d6; font-size: 16px; }
.h09-tabla { width: 100%; border-collapse: collapse; font: 600 15px/1.3 "Geist Mono", monospace; }
.h09-tabla th { font: 600 11px/1.2 Geist, sans-serif; text-transform: uppercase; letter-spacing: .05em; color: #B6BBC5; text-align: left; padding: 4px; }
.h09-tabla td { padding: 5px 4px; border-top: 1px dashed #3A3F49; }
.h09-tabla td:last-child { text-align: right; font-family: Geist, sans-serif; }
`;

export default function H09SirveSolucion({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [ITEMS[0], ...barajar(ITEMS.slice(1))]);
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-ec-h09-sirve-solucion";
  const [fuera, setFuera] = useState([]);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Conejo tamano={150} style={{ flex: "none" }} />
            <Ilustrado id="sello-goma" alto={70} style={{ flex: "none", marginBottom: 22 }} />
            <Gato tamano={120} style={{ flex: "none" }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="El pasante multiplicó por el denominador y halló candidatos. Un candidato prohibido, que hace 0 un denominador, es una solución extraña."
        reto="Toca las soluciones extrañas para descartarlas." />
    );
  }

  const it = orden[ronda.paso];
  const listo = ronda.resuelto;

  function comprobar() {
    if (listo) return;
    const bien = it.prohibidos.filter((p) => it.cand.includes(p));
    const ok = bien.length === fuera.length && bien.every((p) => fuera.includes(p));
    if (ok) { setRetro({ estado: "bien", texto: it.bien }); ronda.anotar(it.id, fallos === 0, fuera.length ? `descarta ${fuera.map(verNumero).join(", ")}` : "todas sirven"); return; }
    setFallos((f) => f + 1); onFallo?.({ item: it.id });
    const sobra = fuera.find((v) => !bien.includes(v));
    const texto = sobra !== undefined ? it.retroDescarta?.[sobra] ?? `${verNumero(sobra)} no anula ningún denominador: sirve.` : it.retroTodas ?? "Revisa qué x hace 0 un denominador.";
    if (fallos >= 1) { setRetro({ estado: "mal", texto: `${texto} ${it.bien}` }); ronda.anotar(it.id, false, fuera.length ? `descarta ${fuera.map(verNumero).join(", ")}` : "todas sirven"); return; }
    setRetro({ estado: "mal", texto });
  }
  function seguir() { setFuera([]); setFallos(0); setRetro(null); ronda.seguir(); }
  const sol = it.cand.filter((c) => !it.prohibidos.includes(c));

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Conejo tamano={92} animo={listo && it.prohibidos.some((p) => it.cand.includes(p)) ? "triste" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">{it.titulo} · cifras inventadas</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>Los candidatos del pasante.</p>
        </div>
      </div>
      <div className="h09-hoja of-cae" key={it.id} data-escena>
        <div className="h09-ecu"><Formula tex={it.tex} /></div>
        <span className="h09-mult"><Formula tex={`\\times\\,(${it.mult})\\ \\text{a los dos lados}`} /></span>
        <div style={{ fontSize: 18 }}><Formula tex={it.queda} /></div>
        {listo && <span className="h09-restr of-cae" aria-label={`Restricción: x distinto de ${it.prohibidos.map(verNumero).join(" y ")}`}><Formula tex={`x\\neq ${it.prohibidos.map(texNumero).join(",\\ ")}`} /></span>}
      </div>
      {!listo && <h2 className="of-consigna">Toca los que se descartan.</h2>}
      <div className="h09-pesas" role="group" aria-label="Candidatos">
        {it.cand.map((c) => {
          const tocado = fuera.includes(c);
          return (
            <button key={c} type="button" className="h09-pesa" aria-pressed={tocado} disabled={listo} data-cand={c}
              onClick={() => setFuera((f) => (tocado ? f.filter((v) => v !== c) : [...f, c]))}>
              <span className="v">x = {verNumero(c)}</span><small>{tocado ? "se descarta" : "candidato"}</small>
            </button>
          );
        })}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {listo && (
        <div className="of-escena of-cae" style={{ padding: 12, display: "grid", gridTemplateColumns: "auto 1fr", gap: 8, alignItems: "center" }} data-comprueba>
          <Gato tamano={70} animo="feliz" />
          <div style={{ minWidth: 0 }}>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato prueba en la ecuación original</p>
            <table className="h09-tabla"><thead><tr><th>x</th><th>izq.</th><th>der.</th><th>¿Sirve?</th></tr></thead><tbody>
              {it.cand.map((c) => { const [a, b] = it.lados(c); const ok = a && b && a.n === b.n && a.d === b.d; return (
                <tr key={c}><td>{verNumero(c)}</td><td>{a ? verNumero(a) : "÷ 0"}</td><td>{b ? verNumero(b) : "÷ 0"}</td><td style={{ color: ok ? "#4FC2B2" : "#F28B6A" }}>{ok ? "✓ sí" : a && b ? "✗ no" : "✗ no existe"}</td></tr>
              ); })}
            </tbody></table>
            <p className="of-texto" style={{ fontSize: 15, marginTop: 6 }}>{sol.length ? `Solución: x = ${sol.map(verNumero).join(" o x = ")}` : "No tiene solución."}</p>
          </div>
        </div>
      )}
      {!listo && (
        <BarraAccion>
          <button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar>{fuera.length ? "Descartar los tocados" : "Todas sirven"}</button>
        </BarraAccion>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
