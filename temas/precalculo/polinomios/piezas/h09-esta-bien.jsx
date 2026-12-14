/*
 * pc-po-h09 · ¿ESTÁ BIEN LA DIVISIÓN? (Gen) — P10. Medio. LA ÚNICA A-B-C-D DEL TEMA.
 *
 * Ingenio: no se repite la división: se COMPRUEBA con el algoritmo de la
 * división, dividendo = divisor · cociente + residuo, y grado del residuo menor
 * que el del divisor. El pasante entrega su ficha (cociente y residuo); el
 * analista elige qué pasa. Al responder, el gato arma la comprobación renglón
 * por renglón (multiplica, suma el residuo, compara con el dividendo y mira el
 * grado del residuo). v3 cuadra la igualdad pero el residuo aún cabe: la
 * igualdad sola no basta (por eso el algoritmo trae las dos condiciones).
 * Respaldo: autoexplicación (Chi et al., 1994);
 * la comprobación por operación inversa como hábito (plan P10).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { COLOR, CSS_OF, Conejo, Gato, Ilustrado, Portada, Progreso, RetroOF, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { mul, suma, texP } from "./comun/evento.jsx";

const OPCIONES = [
  { id: "A", txt: "Está bien" },
  { id: "B", txt: "El cociente no cuadra" },
  { id: "C", txt: "Se paró antes: el residuo aún cabe" },
  { id: "D", txt: "El residuo está mal" },
];
const grado = (p) => (p.length ? Math.max(...p.map(([, e]) => e)) : -Infinity);
export const ITEMS = [
  { id: "v1", D: [[1, 2], [5, 1], [7, 0]], d: [[1, 1], [2, 0]], q: [[1, 1], [3, 0]], r: [[1, 0]], ok: "A",
    retro: { A: "Bien: (x + 2)(x + 3) + 1 da el dividendo y el residuo es de grado 0.", B: "El cociente sí cuadra: multiplica (x + 2)(x + 3) y suma 1.", C: "El residuo 1 es de grado 0, menor que el del divisor.", D: "Sin el 1 faltaría: x² + 5x + 6 + 1 = x² + 5x + 7." } },
  { id: "v2", D: [[1, 2], [-1, 0]], d: [[1, 1], [-1, 0]], q: [[1, 1], [-1, 0]], r: [], ok: "B",
    retro: { B: "(x − 1)(x − 1) = x² − 2x + 1: el cociente era x + 1.", A: "Multiplica: (x − 1)(x − 1) = x² − 2x + 1, no x² − 1.", C: "Residuo 0 no estorba: el problema es el cociente.", D: "Con cualquier residuo, (x − 1)² deja −2x: falla el cociente." } },
  { id: "v3", D: [[1, 3], [1, 2], [2, 0]], d: [[1, 2]], q: [[1, 1]], r: [[1, 2], [2, 0]], ok: "C",
    retro: { C: "x² + 2 aún se divide entre x²: el cociente sigue con + 1.", A: "La igualdad cuadra, pero el residuo es de grado 2, igual al divisor.", B: "x² · x = x³ sí cuadra; falta seguir dividiendo.", D: "La igualdad cuadra; falla que el residuo aún cabe." } },
  { id: "v4", D: [[2, 2], [1, 1], [1, 0]], d: [[1, 1], [1, 0]], q: [[2, 1], [-1, 0]], r: [[2, 0]], ok: "A",
    retro: { A: "(x + 1)(2x − 1) + 2 = 2x² + x + 1: está completa.", B: "(x + 1)(2x − 1) = 2x² + x − 1; con + 2 cuadra.", C: "Residuo 2 es de grado 0, menor que 1: ya no cabe.", D: "2x² + x − 1 + 2 = 2x² + x + 1: el 2 es correcto." } },
  { id: "v5", D: [[1, 2], [4, 1], [6, 0]], d: [[1, 1], [2, 0]], q: [[1, 1], [2, 0]], r: [], ok: "D",
    retro: { D: "(x + 2)(x + 2) = x² + 4x + 4: sobran 2, el residuo es 2.", A: "(x + 2)² = x² + 4x + 4: faltan 2 para llegar a + 6.", B: "El cociente x + 2 está bien; falla el residuo.", C: "Un residuo 0 no «cabe»: falta el 2." } },
];

const CSS = `
.h09-ficha { display: grid; grid-template-columns: 1fr; gap: 2px; align-items: center; padding: 14px 12px; border-radius: 12px; background: #fffbe9; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35); font-size: 16px; border-top: 6px solid #F592CF; }
.h09-ficha .katex { color: #121418; }
.h09-ficha dt { font: 700 12px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #565C66; }
.h09-ficha dd { margin: 0 0 4px; min-width: 0; white-space: nowrap; }
@media (max-width: 359px) { .h09-ficha { font-size: 15px; padding: 12px 10px; } }
.h09-ops { display: grid; gap: 8px; }
.h09-op { display: flex; gap: 10px; align-items: center; min-height: 52px; padding: 8px 12px; border-radius: 12px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; font: 600 15.5px/1.25 Geist, Inter, sans-serif; text-align: left; cursor: pointer; touch-action: manipulation; }
.h09-op b { display: grid; place-items: center; flex: none; width: 28px; height: 28px; border-radius: 8px; background: #1B1E24; font: 700 14px/1 "Geist Mono", monospace; }
.h09-op[data-estado="bien"] { border-color: ${COLOR.bien}; background: rgba(79,194,178,.14); }
.h09-op[data-estado="mal"] { border-color: ${COLOR.mal}; background: rgba(242,139,106,.12); }
.h09-op:disabled { cursor: default; }
.h09-op:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h09-check { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: start; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h09-check ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 4px; font-size: 15px; }
.h09-check li { animation: h09-entra 360ms cubic-bezier(.3,.9,.4,1) both; }
.h09-linea { display: block; }
.h09-linea .katex-html { white-space: nowrap; }
@keyframes h09-entra { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .h09-check li { animation: none; } }
`;

function Comprobacion({ it }) {
  const prod = mul(it.d, it.q);
  const tot = suma(prod, it.r);
  const iguales = texP(tot) === texP(it.D);
  const gradoOk = grado(it.r) < grado(it.d);
  const rTex = it.r.length ? texP(it.r) : "0";
  const filas = [
    { tex: `(${texP(it.d)})(${texP(it.q)})`, der: `=${texP(prod)}` },
    { tex: `${texP(prod)}+${it.r.length ? `(${rTex})` : "0"}`, der: `=${texP(tot)}` },
    { tex: texP(tot), der: `${iguales ? "=" : "\\neq"}\\ ${texP(it.D)}`, ok: iguales, txt: iguales ? "igual al dividendo" : "no es el dividendo" },
    { tex: `\\text{grado}(${rTex})${gradoOk ? "<" : "\\geq"}\\text{grado}(${texP(it.d)})`, ok: gradoOk, txt: gradoOk ? "el residuo ya no cabe" : "el residuo aún cabe" },
  ];
  return (
    <div className="h09-check" data-comprueba>
      <Gato tamano={70} animo={iguales && gradoOk ? "feliz" : "tranquila"} />
      <div>
        <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato comprueba: divisor · cociente + residuo</p>
        <ol>
          {filas.map((f, k) => (
            <li key={k} style={{ animationDelay: `${k * 380}ms` }}>
              <span className="h09-linea"><Formula tex={f.tex} /></span>
              {f.der && <span className="h09-linea"><Formula tex={f.der} /></span>}
              {f.txt && <span style={{ marginLeft: 6, font: "700 13px Geist, Inter, sans-serif", color: f.ok ? COLOR.bien : COLOR.mal }}>{f.ok ? "✓" : "✗"} {f.txt}</span>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function H09EstaBien({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-po-h09-esta-bien";
  const [orden, setOrden] = useState(() => barajar(OPCIONES));
  const [elegida, setElegida] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Conejo tamano={145} style={{ flex: "none" }} />
            <Ilustrado id="ficha-fichero" alto={70} style={{ flex: "none", marginBottom: 24 }} />
            <Gato tamano={120} style={{ flex: "none" }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="El pasante hizo las divisiones del reparto. No hace falta repetirlas: se comprueba que dividendo = divisor · cociente + residuo."
        reto="Revisa cada división: ¿está bien o qué falla?" />
    );
  }

  const it = ITEMS[ronda.paso];
  function elegir(o) {
    if (elegida) return;
    setElegida(o.id);
    const ok = o.id === it.ok;
    if (!ok) onFallo?.({ item: it.id });
    ronda.anotar(it.id, ok, o.txt);
  }
  function seguir() { setElegida(null); setOrden(barajar(OPCIONES)); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
        <Conejo tamano={82} animo={elegida ? (it.ok === "A" ? "feliz" : "triste") : "tranquila"} style={{ flex: "none" }} />
        <dl className="h09-ficha" key={it.id} style={{ flex: 1, minWidth: 0, margin: 0 }} aria-label="Ficha del pasante">
          <dt>Divide</dt><dd><Formula tex={`(${texP(it.D)})\\div(${texP(it.d)})`} /></dd>
          <dt>Cociente</dt><dd><Formula tex={texP(it.q)} /></dd>
          <dt>Residuo</dt><dd><Formula tex={it.r.length ? texP(it.r) : "0"} /></dd>
        </dl>
      </div>
      <h2 className="of-consigna">¿La división del pasante está bien?</h2>
      <div className="h09-ops" role="group" aria-label="Opciones">
        {orden.map((o, k) => (
          <button key={o.id} type="button" className="h09-op" data-op={o.id} disabled={!!elegida} onClick={() => elegir(o)}
            data-estado={elegida && (o.id === it.ok ? "bien" : o.id === elegida ? "mal" : undefined)}>
            <b aria-hidden="true">{"ABCD"[k]}</b>{o.txt}{elegida && o.id === it.ok ? " ✓" : elegida && o.id === elegida ? " ✗" : ""}
          </button>
        ))}
      </div>
      <RetroOF estado={elegida ? (elegida === it.ok ? "bien" : "mal") : null}>{elegida ? it.retro[elegida] : null}</RetroOF>
      {elegida && <Comprobacion it={it} />}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
