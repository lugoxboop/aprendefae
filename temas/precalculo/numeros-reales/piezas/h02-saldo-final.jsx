/*
 * pc-num-h02 · EL SALDO FINAL (Gen) — N2, operaciones con signos. Fácil.
 *
 * Ingenio: el saldo de la cuenta de Becas es un PUNTO en la recta. Cada
 * comprobante es un movimiento: sumar = moverse a la derecha; restar = a la
 * izquierda; ANULAR un cargo (restar un negativo) = subir. El analista escribe
 * el saldo nuevo y el punto camina hasta ahí.
 * Parte 2 (fidelidad, plan §1): el saldo NO explica multiplicar signos, y se dice
 * en pantalla. El gato muestra el patrón de la tabla (3·2, 3·1, 3·0, 3·(−1)…), que
 * sí es la razón matemática, y el analista escribe el siguiente.
 * Errores del plan: E-N2 (5 − (−3) = 2), «menos por menos es más» sin porqué.
 * Respaldo: recuperación (se escribe, no se elige) y doble codificación (número +
 * movimiento en la recta, Mayer).
 */
import { Fragment, useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, COLOR, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, Recta, Teo } from "./comun/oficina.jsx";

/* Movimientos de la cuenta de Becas (millones, inventados). desde → expresión → resultado. */
export const MOVIMIENTOS = [
  { id: "m1", desde: -3, comprobante: "Llega un abono de 7", tex: "-3+7", res: 4, retro: "−3 + 7 = 4: siete pasos a la derecha cruzan el 0.",
    tipicos: [{ resp: "10", retro: "Sumaste 3 y 7 sin el signo. Parte de −3, no de 3." }, { resp: "-10", retro: "Un abono sube el saldo: muévete a la derecha." }] },
  { id: "m2", desde: 4, comprobante: "Se paga un pasaje de 9", tex: "4-9", res: -5, retro: "4 − 9 = −5: nueve pasos a la izquierda.",
    tipicos: [{ resp: "5", retro: "Pagas más de lo que hay: el saldo queda negativo." }, { resp: "13", retro: "Un pago baja el saldo: resta, muévete a la izquierda." }] },
  { id: "m3", desde: -5, comprobante: "Se paga un hotel de 6", tex: "-5-6", res: -11, retro: "−5 − 6 = −11: la deuda crece seis pasos más.",
    tipicos: [{ resp: "1", retro: "Dos deudas no se cancelan: se juntan. Muévete a la izquierda." }, { resp: "-1", retro: "Dos deudas no se cancelan: se juntan. −5 − 6 llega a −11." }, { resp: "11", retro: "El saldo sigue a la izquierda del 0: lleva signo menos." }] },
  { id: "m4", desde: -11, comprobante: "El banco anula un cargo de 4 cobrado por error", tex: "-11-(-4)", res: -7, retro: "−11 − (−4) = −11 + 4 = −7. Quitar una deuda sube el saldo.",
    tipicos: [{ resp: "-15", retro: "Anular un cargo es quitar una deuda: el saldo sube, no baja." }, { resp: "7", retro: "Subió 4 pasos, pero sigue a la izquierda del 0." }] },
  { id: "m5", desde: 5, comprobante: "Nuevo mes: saldo 5. Se anula una deuda de 3", tex: "5-(-3)", res: 8, retro: "5 − (−3) = 5 + 3 = 8. Restar un negativo es sumar.",
    tipicos: [{ resp: "2", retro: "Ese es el error clásico: restar −3 es sumar 3, no restar 3." }, { resp: "-8", retro: "El saldo parte en +5 y sube: queda a la derecha." }] },
];
/* El patrón del producto: filas que ya se ven y la que falta. */
export const PATRONES = [
  { id: "p1", filas: [["3\\cdot 2", 6], ["3\\cdot 1", 3], ["3\\cdot 0", 0]], pide: "3\\cdot(-1)", res: -3, paso: "baja de 3 en 3",
    retro: "Baja de 3 en 3: 6, 3, 0, −3. Positivo por negativo da negativo.", tipicos: [{ resp: "3", retro: "Mira la columna: 6, 3, 0… el siguiente baja 3 más." }] },
  { id: "p2", filas: [["(-3)\\cdot 2", -6], ["(-3)\\cdot 1", -3], ["(-3)\\cdot 0", 0]], pide: "(-3)\\cdot(-1)", res: 3, paso: "sube de 3 en 3",
    retro: "Sube de 3 en 3: −6, −3, 0, 3. Por eso menos por menos da más.", tipicos: [{ resp: "-3", retro: "Mira la columna: −6, −3, 0… cada fila sube 3." }] },
  { id: "p3", filas: [["(-2)\\cdot 1", -2], ["(-2)\\cdot 0", 0], ["(-2)\\cdot(-1)", 2]], pide: "(-2)\\cdot(-5)", res: 10, paso: "sube de 2 en 2",
    retro: "(−2)·(−5) = 10: el mismo patrón, cinco filas abajo del 0.", tipicos: [{ resp: "-10", retro: "Negativo por negativo: el patrón ya dio (−2)·(−1) = 2, positivo." }, { resp: "-7", retro: "Es multiplicación, no suma: (−2)·(−5)." }] },
];

const sig = (v) => (v < 0 ? `−${-v}` : `${v}`);
const CSS = `
.h02-cuenta { display: grid; gap: 6px; padding: 12px 10px 4px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; }
.h02-saldo { display: flex; justify-content: space-between; align-items: flex-end; padding: 0 6px; }
.h02-saldo b { font: 800 26px/1 "Geist Mono", monospace; }
.h02-comp { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #F6F1E7; color: #121418; }
.h02-comp p { margin: 0; font: 600 16px/1.35 Geist, Inter, sans-serif; }
.h02-comp .fae-formula .katex { font-size: 1.2em; }
.h02-tabla { display: grid; grid-template-columns: 1fr auto; gap: 0; padding: 6px 14px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; font-size: 18px; }
.h02-tabla > span { padding: 8px 4px; border-bottom: 1px dashed #3A3F49; display: flex; align-items: center; }
.h02-tabla > span:nth-child(2n) { justify-content: flex-end; font: 700 20px/1 "Geist Mono", monospace; min-width: 64px; }
.h02-tabla > span.h02-pide { border-bottom: none; }
.h02-hueco { display: inline-block; min-width: 46px; padding: 4px 8px; border-radius: 8px; border: 2px dashed #6F86FF; text-align: center; color: #C9D2FF; }
.h02-cambio { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: rgba(242,193,78,.1); border: 1.5px solid #F2C14E; }
`;

export default function H02SaldoFinal({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [paso, setPaso] = useState(0);
  const [resuelto, setResuelto] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h02-saldo-final";
  const total = MOVIMIENTOS.length + PATRONES.length;

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="factura" alto={110} style={{ flex: "none", marginBottom: 22, transform: "rotate(-7deg)" }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="sumadora" alto={84} style={{ flex: "none", marginBottom: 20 }} />
          </div>
        }
        papel="analista financiero de la oficina de cooperación"
        contexto="La cuenta del proyecto Becas arranca en −3 millones (debe). Teo te pasa los comprobantes del mes, uno por uno."
        reto="Escribe el saldo después de cada comprobante." />
    );
  }

  const enMov = paso < MOVIMIENTOS.length;
  const m = enMov ? MOVIMIENTOS[paso] : null;
  const pt = enMov ? null : PATRONES[paso - MOVIMIENTOS.length];
  const saldo = enMov ? (resuelto ? m.res : m.desde) : null;

  function resolver({ ok, respuesta }) {
    const item = enMov ? m.id : pt.id;
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item, ok, respuesta, orden: detalle.current.length + 1 });
    setResuelto(true);
  }
  function seguir() {
    if (paso + 1 < total) { setPaso(paso + 1); setResuelto(false); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / total) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={total} resultados={resultados} />
      {enMov ? (
        <>
          <div className="h02-cuenta" data-escena>
            <div className="h02-saldo">
              <Teo tamano={104} animo={resuelto ? "feliz" : "tranquila"} style={{ flex: "none", margin: "-6px 0 -10px -6px" }} />
              <span style={{ display: "grid", justifyItems: "end", gap: 4 }}>
                <span className="of-rotulo">Saldo de Becas</span>
                <b className={saldo < 0 ? "of-neg" : "of-pos"} aria-live="polite" style={{ fontSize: 40 }}>{sig(saldo)}</b>
                <span className="of-texto--2" style={{ fontSize: 13 }}>{saldo < 0 ? "debe" : "a favor"}</span>
              </span>
            </div>
            <Recta min={-12} max={10} rotulos={[-12, -10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10]} punto={saldo} alto={78}
              etiqueta={`Recta de −12 a 10. El saldo está en ${saldo}.`} />
          </div>
          <div className="h02-comp of-cae" key={m.id}>
            <Ilustrado id="factura" alto={64} />
            <div>
              <p className="of-rotulo" style={{ color: "#565C66" }}>Comprobante {paso + 1}</p>
              <p>{m.comprobante}.</p>
              <p style={{ marginTop: 4 }}><Formula tex={`${m.tex}=\\,?`} /></p>
            </div>
          </div>
          <h2 className="of-consigna">¿Cuál es el saldo nuevo?</h2>
          <PreguntaNumero key={"q" + m.id} pedida={m.res} tipicos={m.tipicos} conFraccion={false} retroBien={m.retro} etiqueta="Saldo nuevo"
            retroDistinto="Ubica el saldo en la recta y cuenta los pasos." onResuelta={resolver} onFallo={() => onFallo?.({ item: m.id })} />
        </>
      ) : (
        <>
          {paso === MOVIMIENTOS.length && (
            <div className="h02-cambio of-cae">
              <Gato tamano={80} />
              <p className="of-texto" style={{ fontSize: 15 }}>Un saldo no se multiplica por una deuda: eso no significa nada. Para el signo del producto, sigue el patrón de la tabla.</p>
            </div>
          )}
          <div className="h02-tabla of-cae" key={pt.id} data-escena role="table" aria-label="Tabla del patrón">
            {pt.filas.map(([tex, v]) => (
              <Fragment key={tex}>
                <span><Formula tex={`${tex}=`} /></span>
                <span className={v < 0 ? "of-neg" : v > 0 ? "of-pos" : undefined}>{sig(v)}</span>
              </Fragment>
            ))}
            <span className="h02-pide"><Formula tex={`${pt.pide}=`} /></span>
            <span className="h02-pide">{resuelto ? <b className={pt.res < 0 ? "of-neg" : "of-pos"}>{sig(pt.res)}</b> : <span className="h02-hueco">?</span>}</span>
          </div>
          <p className="of-texto of-texto--2" style={{ textAlign: "center" }}>La columna {pt.paso}.</p>
          <h2 className="of-consigna">Sigue el patrón: ¿qué va en el hueco?</h2>
          <PreguntaNumero key={"q" + pt.id} pedida={pt.res} tipicos={pt.tipicos} conFraccion={false} retroBien={pt.retro} etiqueta="Lo que va en el hueco"
            retroDistinto="Mira cuánto cambia cada fila y da un paso más." onResuelta={resolver} onFallo={() => onFallo?.({ item: pt.id })} />
        </>
      )}
      {resuelto && (
        <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{paso + 1 < total ? "Siguiente" : "Terminar"}</button></BarraAccion>
      )}
    </div>
  );
}
