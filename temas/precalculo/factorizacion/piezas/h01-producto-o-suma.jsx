/*
 * pc-fac-h01 · ¿PRODUCTO O SUMA? (Gen) — F1, qué es factorizar. Fácil.
 *
 * El inspector del taller de Teo clasifica 8 etiquetas de pedido. La pista que
 * enseña: lo que se hace DE ÚLTIMO. Al responder, el pedido se abre y se ve
 * qué era: un producto llega como piso armado (sus factores son los lados);
 * una suma llega como baldosas sueltas. Factorizar = pasar de lo segundo a lo
 * primero (plan.md §1). Spec completa en ../gen-hacer.md.
 */
import { useMemo, useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_TALLER, Expr, Ilustrado, Piso, RetroTT, Sueltas, Teo } from "./comun/taller.jsx";

const P = "producto", S = "suma";

/* De menos a más: productos y sumas evidentes → x afuera → la trampa (productos dentro de una suma) → potencia. */
export const ITEMS = [
  { id: "e1", es: P, partes: [["(x+2)", "lin"], ["(x+3)", "lin"]], lee: "paréntesis x más 2 por paréntesis x más 3",
    piso: { arriba: [1, 2], izq: [1, 3], ra: "x + 2", ri: "x + 3" },
    bien: "Lado por lado: (x+2) por (x+3). Así queda el piso armado.",
    mal: "Dos paréntesis seguidos se multiplican: es un producto, lado por lado." },
  { id: "e2", es: S, partes: [["x^2", "cuad"], ["+"], ["5x", "lin"], ["+"], ["6", "cte"]], lee: "x al cuadrado más 5 x más 6",
    sueltas: [1, 5, 6],
    bien: "Un x², cinco x y seis 1 sueltos: es una suma.",
    mal: "Los + separan los términos: lo último que haces es sumar." },
  { id: "e3", es: P, partes: [["3", "fac"], ["(x+1)", "lin"]], lee: "3 por paréntesis x más 1",
    piso: { arriba: [1, 1], izq: [0, 3], ra: "x + 1", ri: "3" },
    bien: "3 filas de x+1: el 3 es un factor, y (x+1) el otro.",
    mal: "El 3 multiplica a todo el paréntesis: es un producto." },
  { id: "e4", es: S, partes: [["3x", "lin"], ["+"], ["3", "cte"]], lee: "3 x más 3",
    sueltas: [0, 3, 3],
    bien: "Dos términos sumados. Factorizada sería 3(x+1).",
    mal: "El + está afuera de todo: es una suma de dos términos." },
  { id: "e5", es: P, partes: [["x", "fac"], ["(x+4)", "lin"]], lee: "x por paréntesis x más 4",
    piso: { arriba: [1, 4], izq: [1, 0], ra: "x + 4", ri: "x" },
    bien: "Lados x y x+4: la x de afuera es un factor.",
    mal: "La x de afuera multiplica al paréntesis: es un producto." },
  { id: "e6", es: S, partes: [["x^2", "cuad"], ["+"], ["4x", "lin"]], lee: "x al cuadrado más 4 x",
    sueltas: [1, 4, 0],
    bien: "Términos sueltos. Factorizada sería x(x+4), la etiqueta anterior.",
    mal: "El + separa x² de 4x: todavía es una suma." },
  { id: "e7", es: S, partes: [["x(x+1)"], ["+"], ["2(x+1)"]], lee: "x por paréntesis x más 1, más 2 por paréntesis x más 1",
    sueltas: [1, 3, 2],
    bien: "Tiene productos dentro, pero lo último es sumar: es suma.",
    mal: "Mira el + del medio: se suman dos productos. Aún es suma." },
  { id: "e8", es: P, partes: [["(x+1)^2", "lin"]], lee: "paréntesis x más 1 al cuadrado",
    piso: { arriba: [1, 1], izq: [1, 1], ra: "x + 1", ri: "x + 1" },
    bien: "(x+1)² es (x+1)(x+1): un piso cuadrado.",
    mal: "Elevar al cuadrado es multiplicar (x+1) por sí mismo: producto." },
];

const CSS = `
.h01-caja { display: grid; justify-items: center; gap: 10px; padding: 14px 12px 12px; min-height: 236px; align-content: center; }
.h01-etiqueta { position: relative; padding: 18px 18px 10px; border-radius: 10px; background: #F4EBD6; color: #121418; box-shadow: 0 6px 18px rgba(0,0,0,.35);
  min-width: 190px; max-width: 100%; text-align: center; transform: rotate(-1.5deg); }
.h01-etiqueta::before { content: ""; position: absolute; top: 4px; left: 50%; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: #121418; opacity: .35; }
.h01-etiqueta .tt-t-cuad { color: #5B3FC4; } .h01-etiqueta .tt-t-lin { color: #0B6E80; } .h01-etiqueta .tt-t-cte { color: #8A5A00; } .h01-etiqueta .tt-t-fac { color: #A3236F; }
.h01-etiqueta .tt-expr .fae-formula .katex { font-size: 1.55em; }
.h01-carpetas { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.h01-carpeta { display: grid; justify-items: center; gap: 4px; padding: 12px 8px; min-height: 96px; border-radius: 14px; border: 2px solid #3A3F49; background: #1B1E24;
  color: #F4F5F7; cursor: pointer; touch-action: manipulation; font: 700 17px/1.15 Geist, Inter, sans-serif; }
.h01-carpeta small { font: 500 13px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h01-carpeta:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h01-carpeta[data-estado="bien"] { border-color: #4FC2B2; background: rgba(79,194,178,.14); }
.h01-carpeta[data-estado="mal"] { border-color: #F28B6A; background: rgba(242,139,106,.12); }
.h01-carpeta:disabled { cursor: default; }
.h01-ico { font: 800 26px/1 Geist, Inter, sans-serif; }
.h01-barra { display: flex; gap: 5px; } .h01-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h01-barra span[data-hecho="1"] { background: #4FC2B2; } .h01-barra span[data-hecho="0"] { background: #F28B6A; }
.h01-inicio { display: grid; grid-template-columns: auto 1fr; align-items: end; gap: 4px; padding: 10px 10px 0; }
`;

export default function H01ProductoOSuma({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [intentos, setIntentos] = useState([]); // respuestas del ítem actual
  const [resultados, setResultados] = useState([]); // true/false al primer intento
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const it = ITEMS[i];
  const resuelto = intentos.includes(it?.es);
  const ultimo = intentos[intentos.length - 1];

  function elegir(op) {
    if (resuelto) return;
    const primera = intentos.length === 0;
    setIntentos((v) => [...v, op]);
    if (primera) {
      const ok = op === it.es;
      setResultados((r) => [...r, ok]);
      detalle.current.push({ item: it.id, ok, respuesta: op, orden: i + 1 });
      if (!ok) onFallo?.({ item: it.id });
    }
  }

  function seguir() {
    if (i + 1 < ITEMS.length) { setI(i + 1); setIntentos([]); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / ITEMS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={pieza?.id ?? "pc-fac-h01-producto-o-suma"} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena">
          <div className="h01-inicio">
            <Teo tamano={180} animo="saluda" />
            <Ilustrado id="banco-taller" alto={170} style={{ justifySelf: "end", maxWidth: "100%", height: "auto" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, padding: "0 10px 12px" }}>
            <Ilustrado id="caja-paquete" alto={64} />
            <Ilustrado id="patio-cuadricula" alto={64} />
          </div>
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">Teo arma pisos con baldosas. Cada pedido llega con una etiqueta: unas dicen los lados del piso; otras, solo qué baldosas sumar.</p>
        <h2 className="tt-consigna">¿Cada etiqueta es un producto o una suma?</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  const estadoDe = (op) => (!intentos.includes(op) ? undefined : op === it.es ? "bien" : "mal");
  return (
    <div className="tt" data-pieza={pieza?.id ?? "pc-fac-h01-producto-o-suma"}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h01-barra" aria-label={`Etiqueta ${i + 1} de ${ITEMS.length}`}>
        {ITEMS.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="tt-pizarra h01-caja" data-escena>
        {!resuelto ? (
          <>
            <Ilustrado id="caja-paquete" alto={92} />
            <div className={`h01-etiqueta${ultimo && ultimo !== it.es ? " tt-sacude" : ""}`} key={`${i}-${intentos.length}`}>
              <Expr partes={it.partes} etiqueta={it.lee} />
            </div>
          </>
        ) : it.piso ? (
          <Piso arriba={it.piso.arriba} izquierda={it.piso.izq} rotuloArriba={it.piso.ra} rotuloIzq={it.piso.ri} anchoMax={270}
            etiqueta={`Piso armado: lados ${it.piso.ra} y ${it.piso.ri}`} />
        ) : (
          <>
            <Sueltas n2={it.sueltas[0]} n1={it.sueltas[1]} n0={it.sueltas[2]} etiqueta="Baldosas sueltas, sin armar" />
            <p className="tt-rotulo">Baldosas sueltas</p>
          </>
        )}
        {resuelto && <div className="h01-etiqueta" style={{ transform: "none", padding: "8px 14px" }}><Expr partes={it.partes} etiqueta={it.lee} /></div>}
      </div>
      <p className="tt-rotulo" style={{ marginBottom: -6 }}>Pedido {i + 1} de {ITEMS.length}</p>
      <h2 className="tt-consigna">¿Esta etiqueta es un producto o una suma?</h2>
      <div className="h01-carpetas" role="group" aria-label="Elige una carpeta">
        <button type="button" className="h01-carpeta" data-op="producto" data-estado={estadoDe(P)} disabled={resuelto} onClick={() => elegir(P)}>
          <span className="h01-ico" aria-hidden="true">×</span>Producto<small>forma factorizada</small>
        </button>
        <button type="button" className="h01-carpeta" data-op="suma" data-estado={estadoDe(S)} disabled={resuelto} onClick={() => elegir(S)}>
          <span className="h01-ico" aria-hidden="true">+</span>Suma<small>forma desarrollada</small>
        </button>
      </div>
      {ultimo && <RetroTT estado={ultimo === it.es ? "bien" : "mal"}>{ultimo === it.es ? it.bien : `${it.mal} Elige la otra.`}</RetroTT>}
      {resuelto && (
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < ITEMS.length ? "Siguiente pedido" : "Terminar"}</button></BarraAccion>
      )}
    </div>
  );
}
