/*
 * HACER «PREGUNTAS» — el Hacer que la plataforma arma sola con la lista de
 * preguntas del paquete (formato "preguntas"), sin que nadie escriba código.
 * Las mismas preguntas alimentan el caso del día y las salas.
 *
 * Una pregunta a la vez: consigna, opciones grandes, retro al responder
 * (la correcta en teal, la elegida errada en coral, sin quitar las opciones:
 * lección del 2-dic, la página no da tirones) y «Siguiente». Al final
 * entrega el porcentaje de aciertos a quien la abrió.
 *
 * Fallar la misma pregunta avisa al diagnóstico (onFallo), que puede
 * sugerir la base del concepto.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Boton } from "../macro2026/comun/ui.jsx";
import BarraAccion from "./BarraAccion.jsx";

const CSS = `
.mp-hp { display: grid; gap: 14px; }
.mp-hp-cuenta { margin: 0; font: 800 10.5px/1.3 Sora, sans-serif; letter-spacing: .12em; text-transform: uppercase; color: #b6bbc5; }
.mp-hp-barra { display: flex; gap: 6px; }
.mp-hp-barra span { flex: 1; height: 6px; border-radius: 999px; background: rgba(203,220,242,.16); }
.mp-hp-barra span[data-hecho="1"] { background: #2A9D8F; }
.mp-hp-consigna { margin: 0; font: 700 19px/1.35 Sora, sans-serif; color: #f4f5f7; overflow-wrap: anywhere; }
.mp-hp-ops { display: grid; gap: 10px; }
.mp-hp-op { min-height: 52px; padding: 10px 14px; border-radius: 14px; border: 1.5px solid rgba(203,220,242,.22); background: rgba(255,255,255,.04);
  color: #f4f5f7; font: 600 16px/1.35 Inter, sans-serif; text-align: left; cursor: pointer; touch-action: manipulation; }
.mp-hp-op:disabled { cursor: default; }
.mp-hp-op[data-estado="bien"] { border-color: #2A9D8F; background: rgba(42,157,143,.18); }
.mp-hp-op[data-estado="mal"] { border-color: #E76F51; background: rgba(231,111,81,.14); }
.mp-hp-op:focus-visible { outline: 3px solid #E9C46A; outline-offset: 2px; }
.mp-hp-retro { margin: 0; min-height: 66px; font-size: 15px; line-height: 1.45; scroll-margin-bottom: calc(112px + env(safe-area-inset-bottom, 0px)); }
`;

/*
 * Una cuenta como «x = 5 − 2 = 3» no se parte en dos renglones (revisión del
 * 9-dic, a 375 px): los espacios junto a = + − · × ÷ pasan a no separables.
 */
export const sinCortarCuentas = (t) => String(t ?? "").replace(/ ([=+−·×÷<>≤≥]) /g, "\u00a0$1\u00a0");

export default function HacerPreguntas({ pieza, terminar, onFallo }) {
  const preguntas = pieza.preguntas ?? [];
  const [i, setI] = useState(0);
  const [elegida, setElegida] = useState(null);
  const aciertos = useRef(0);
  /* El detalle por ítem que lee el panel docente (fp_detalle, 0017): «q1», «q2»… */
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const raiz = useRef(null);
  const retro = useRef(null);
  const q = preguntas[i];

  /* Cada pregunta nueva empieza a la vista (lección del 2-dic). */
  useLayoutEffect(() => { if (i > 0) raiz.current?.scrollIntoView?.({ block: "start" }); }, [i]);

  /* Al responder, la retroalimentación sube entera por encima de la barra fija (revisión 2 del 9-dic). */
  useEffect(() => {
    if (elegida === null) return;
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    retro.current?.scrollIntoView?.({ block: "nearest", behavior: quieto ? "auto" : "smooth" });
  }, [elegida]);

  if (!q) return null;
  const respondida = elegida !== null;
  const acerto = elegida === q.correcta;

  const elegir = (k) => {
    if (respondida) return;
    setElegida(k);
    detalle.current.push({ item: `q${i + 1}`, ok: k === q.correcta, respuesta: String(q.opciones[k]).slice(0, 120), orden: i + 1 });
    if (k === q.correcta) aciertos.current += 1;
    else onFallo?.({ pregunta: i });
  };
  const seguir = () => {
    if (i + 1 < preguntas.length) { setI(i + 1); setElegida(null); return; }
    const pct = Math.round((aciertos.current / preguntas.length) * 100);
    terminar?.({ pct, duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  };

  return (
    <div className="mp-hp" ref={raiz} data-hacer-preguntas={pieza.id} style={{ scrollMarginTop: 84 }}>
      <style>{CSS}</style>
      <div className="mp-hp-barra" aria-hidden="true">
        {preguntas.map((_, k) => <span key={k} data-hecho={k < i || (k === i && respondida) ? "1" : "0"} />)}
      </div>
      <p className="mp-hp-cuenta">Pregunta {i + 1} de {preguntas.length}</p>
      <p className="mp-hp-consigna">{sinCortarCuentas(q.consigna)}</p>
      <div className="mp-hp-ops" role="group" aria-label="Opciones">
        {q.opciones.map((o, k) => (
          <button key={o} type="button" className="mp-hp-op" aria-disabled={respondida ? "true" : undefined}
            data-estado={respondida ? (k === q.correcta ? "bien" : k === elegida ? "mal" : "") : ""}
            onClick={() => elegir(k)}>
            {sinCortarCuentas(o)}
          </button>
        ))}
      </div>
      <p className="mp-hp-retro" ref={retro} aria-live="polite" style={{ color: !respondida ? "#b6bbc5" : acerto ? "#7FD3C8" : "#F4A28C" }}>
        {!respondida ? "Elige una opción." : `${acerto ? "¡Bien! " : "Casi. "}${sinCortarCuentas(q.retro)}`}
      </p>
      <BarraAccion>
        <Boton primario disabled={!respondida} onClick={seguir}>{i + 1 < preguntas.length ? "Siguiente" : "Terminar"}</Boton>
      </BarraAccion>
    </div>
  );
}
