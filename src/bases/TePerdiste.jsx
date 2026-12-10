/*
 * «¿TE PERDISTE?» — el botón (Célula A, 9-dic-2026, pedido de Mateo).
 *
 * VA DENTRO DE LA PIEZA, EN SU CABECERA, NO FLOTANDO. Se probó flotando
 * (abajo a la izquierda y luego encima de Bruno, apartándose al bajar) y el
 * verificador dio NO PASA dos veces: un botón fijo siempre termina encima de
 * algo, y en una pieza de matemáticas ese algo es la fórmula que hay que leer
 * («+ 6» tapado a 375 px). Regla p.4: tras dos intentos, se cambia de
 * técnica. En el flujo del documento no tapa nada, nunca.
 *
 * La pieza lo pone con una línea, junto a su «Paso N de M» o su título:
 *
 *   useConceptoDePieza("precalculo/factor-comun", { pieza: "pc-fac-h1", materia: "precalculo" });
 *   ...
 *   <TePerdiste />            (lee el concepto que declaró la pieza)
 *
 * Solo se pinta si el interruptor deja verlo (interruptor.js: apagado para
 * estudiantes) y hay concepto. Abre el panel ENCIMA (un <dialog> modal): la
 * pieza no se desmonta, así que no se pierde nada de lo que se llevaba. El
 * panel pesa (trae KaTeX): se descarga la primera vez que se abre.
 */
import { lazy, Suspense, useState, useSyncExternalStore } from "react";
import { Compass } from "lucide-react";
import { basesVisibles } from "./interruptor.js";
import { piezaActual, suscribirPieza } from "./pieza.js";
import { concepto as buscarConcepto } from "./grafo.js";
import { registrarAyuda } from "./registro.js";
import { equipoVe } from "../materias/registro.js";

const PanelTePerdiste = lazy(() => import("./PanelTePerdiste.jsx"));

const CSS = `
.fae-perdiste-boton {
  display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 14px 0 10px; flex: none;
  border-radius: 999px; border: 1.5px solid rgba(233,196,106,0.55);
  background: rgba(233,196,106,0.10); color: #F8F9FA; cursor: pointer;
  font: 700 13.5px/1 Sora, sans-serif; letter-spacing: -0.005em; white-space: nowrap;
  transition: transform 160ms cubic-bezier(.3,.9,.4,1), background-color 160ms;
  -webkit-tap-highlight-color: transparent;
}
.fae-perdiste-boton:hover { background: rgba(233,196,106,0.18); }
.fae-perdiste-boton:active { transform: scale(0.96); }
.fae-perdiste-boton:focus-visible { outline: 3px solid #E9C46A; outline-offset: 3px; }
.fae-perdiste-boton svg { color: #E9C46A; flex: none; }
@media (prefers-reduced-motion: reduce) { .fae-perdiste-boton { transition: none; } }
`;

export default function TePerdiste({ concepto = null, pieza: piezaId = null, materia = null, className = "" }) {
  const declarada = useSyncExternalStore(suscribirPieza, piezaActual, () => null);
  const pieza = concepto ? { concepto, pieza: piezaId, materia } : declarada;
  const [abierto, setAbierto] = useState(false);

  const nodo = pieza ? buscarConcepto(pieza.concepto) : null;
  /* El equipo (?equipo=1) lo ve siempre, para probar las materias en preparación. */
  if (!nodo || !(basesVisibles() || equipoVe())) return null;

  const abrir = () => {
    setAbierto(true);
    registrarAyuda({ concepto: nodo.id, accion: "abrir", pieza: pieza.pieza, materia: pieza.materia ?? nodo.materia });
  };

  return (
    <>
      <style>{CSS}</style>
      <button type="button" className={`fae-perdiste-boton ${className}`.trim()} onClick={abrir} aria-haspopup="dialog" data-te-perdiste>
        <Compass size={18} strokeWidth={2.2} aria-hidden="true" />
        ¿Te perdiste?
      </button>
      {abierto && (
        <Suspense fallback={null}>
          <PanelTePerdiste conceptoId={nodo.id} pieza={pieza} onCerrar={() => setAbierto(false)} />
        </Suspense>
      )}
    </>
  );
}
