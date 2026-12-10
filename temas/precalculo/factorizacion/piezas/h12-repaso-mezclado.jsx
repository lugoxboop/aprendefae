/*
 * pc-fac-h12 · REPASO MEZCLADO (Gen) — F2 a F11. Difícil.
 *
 * Práctica mezclada y de recuperación (Rohrer y Taylor 2007; M3 de la skill):
 * 6 pedidos al azar de un banco de 10, de métodos distintos y sin decir cuál
 * toca. El inspector los clava en el tablero de corcho (ilustrado) de Teo y
 * escribe cada uno factorizado POR COMPLETO, o dice que no se parte. El revisor
 * exige equivalencia + producto + cada factor primo. Tras un fallo aparece la
 * pista del método; tras dos, «Ver respuesta». La plataforma lo vuelve a
 * ofrecer a los 2 y a los 7 días (repaso espaciado del plan §5, pedido a Erwin).
 */
import { useMemo, useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_TALLER, Ilustrado, RetroTT, Teo, barajar } from "./comun/taller.jsx";
import EntradaMate from "./comun/entrada.jsx";
import { revisarCompleta } from "./comun/revisor.js";

export const BANCO = [
  { id: "m1", tex: "6x^2+15x", final: "3x(2x+5)", pista: "Pista: los dos términos comparten 3 y x." },
  { id: "m2", tex: "x^2-49", final: "(x+7)(x-7)", pista: "Pista: dos cuadrados que se restan." },
  { id: "m3", tex: "x^2+10x+25", final: "(x+5)^2", pista: "Pista: 25 = 5² y 10x = 2·5·x." },
  { id: "m4", tex: "x^2-2x-15", final: "(x-5)(x+3)", pista: "Pista: dos números que multiplican −15 y suman −2." },
  { id: "m5", tex: "2x^2+x-6", final: "(2x-3)(x+2)", pista: "Pista: método ac; a·c = −12." },
  { id: "m6", tex: "x^3+3x^2+2x+6", final: "(x+3)(x^2+2)", pista: "Pista: cuatro términos, agrupa de a dos." },
  { id: "m7", tex: "3x^2-12", final: "3(x+2)(x-2)", pista: "Pista: saca el 3 y sigue: ¿qué queda?" },
  { id: "m8", tex: "x^2+16", final: null, pista: "Pista: suma de dos cuadrados." },
  { id: "m9", tex: "x^3-9x", final: "x(x+3)(x-3)", pista: "Pista: saca la x y mira lo que queda." },
  { id: "m10", tex: "x^2+8x+12", final: "(x+2)(x+6)", pista: "Pista: dos números que multiplican 12 y suman 8." },
];
const N = 6;
const plano = (s) => s.replace(/\^2/g, "²").replace(/\^3/g, "³").replace(/-/g, "−");

const CSS = `
.h12-corcho { position: relative; padding: 0; min-height: 250px; border-radius: 14px; overflow: hidden; }
.h12-fondo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.h12-notas { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; padding: 26px 14px 16px; }
.h12-nota { min-height: 46px; display: grid; place-items: center; padding: 4px; border-radius: 4px; background: #F4EBD6; color: #121418; box-shadow: 0 3px 6px rgba(0,0,0,.35); font-size: 12px; }
.h12-nota[data-estado="actual"] { background: #FFF6C9; outline: 3px solid #6F86FF; }
.h12-nota[data-estado="bien"] { background: #D6F5EF; } .h12-nota[data-estado="mal"] { background: #FFE2D6; }
.h12-nota { min-width: 0; overflow: hidden; } .h12-nota .katex { white-space: nowrap; font-size: .8em; }
.h12-grande { position: relative; display: flex; justify-content: center; padding: 0 12px 18px; }
.h12-grande > span { padding: 10px 16px; border-radius: 6px; background: #FFF6C9; color: #121418; box-shadow: 0 6px 14px rgba(0,0,0,.4); transform: rotate(-1.5deg); }
.h12-grande .katex { font-size: 1.45em; white-space: nowrap; }
`;

export default function H12RepasoMezclado({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const items = useMemo(() => barajar(BANCO).slice(0, N), []);
  const [i, setI] = useState(0);
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [listo, setListo] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const it = items[i];
  const id = pieza?.id ?? "pc-fac-h12-repaso-mezclado";

  function anotar(ok, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: it.id, ok, respuesta, orden: i + 1 });
    if (!ok) onFallo?.({ item: it.id });
  }

  function fallo(msg) {
    if (fallos === 0) anotar(false, texto || "no se parte");
    setFallos((f) => f + 1);
    setRetro({ estado: "mal", texto: `${msg} ${it.pista}` });
  }

  function comprobar() {
    const r = revisarCompleta(texto, it.tex);
    if (r.motivo === "vacio" || r.motivo === "ilegible") { setRetro({ estado: "mal", texto: r.motivo === "vacio" ? "Escribe tu respuesta, o toca «No se parte»." : "No logro leerlo. Revisa paréntesis y signos." }); return; }
    if (r.ok) {
      if (fallos === 0) anotar(true, texto);
      setListo(true);
      setRetro({ estado: "bien", texto: it.final ? `Por completo: ${plano(it.final)}.` : "Así se queda: no se parte en los reales." });
      return;
    }
    fallo(r.motivo === "incompleto" ? "Vas bien, pero un factor aún se parte." : r.motivo === "suma" ? (it.final ? "Aún es una suma: sí se puede factorizar." : "") : "Multiplica lo tuyo: no da la etiqueta.");
  }

  function noSeParte() {
    if (!it.final) { if (fallos === 0) anotar(true, "no se parte"); setListo(true); setRetro({ estado: "bien", texto: "Correcto: x² + 16 es suma de cuadrados y no se parte." }); return; }
    fallo("Sí se parte.");
  }

  function verRespuesta() { setListo(true); setRetro({ estado: "bien", texto: `La respuesta: ${plano(it.final ?? "no se parte")}.` }); }

  function seguir() {
    if (i + 1 < items.length) { setI(i + 1); setTexto(""); setFallos(0); setRetro(null); setListo(false); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / items.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 4, padding: "10px 6px 8px" }}>
          <Teo tamano={150} animo="tranquila" style={{ flex: "none" }} />
          <Ilustrado id="tablero-corcho" alto={104} style={{ flex: "none", marginBottom: 14, maxWidth: "48%", height: "auto" }} />
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">Fin de semana en el taller: llegan seis pedidos mezclados y nadie dice qué método toca.</p>
        <h2 className="tt-consigna">Factoriza cada pedido por completo.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  return (
    <div className="tt" data-pieza={id} data-item={it.id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h12-corcho" data-escena>
        <Ilustrado id="tablero-corcho" alto={300} className="h12-fondo" />
        <div className="h12-notas" aria-label="Los pedidos del tablero">
          {items.map((x, k) => (
            <span key={x.id} className="h12-nota" data-estado={k === i ? "actual" : k < resultados.length ? (resultados[k] ? "bien" : "mal") : undefined}>
              {k <= i ? <Formula tex={x.tex} /> : <span style={{ color: "#565C66" }}>?</span>}
            </span>
          ))}
        </div>
        <div className="h12-grande tt-cae" key={it.id}><span><Formula tex={it.tex} /></span></div>
      </div>
      <p className="tt-rotulo" style={{ marginBottom: -6 }}>Pedido {i + 1} de {items.length}</p>
      <h2 className="tt-consigna">Factoriza por completo, o di que no se parte.</h2>
      <EntradaMate valor={texto} onCambio={setTexto} onEnviar={() => !listo && comprobar()} disabled={listo} estado={retro?.estado} etiqueta="La etiqueta factorizada por completo" />
      {!listo && <button type="button" className="tt-boton" onClick={noSeParte} data-noparte>No se parte en los reales</button>}
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      <BarraAccion>
        {listo ? <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < items.length ? "Siguiente pedido" : "Terminar"}</button>
          : fallos >= 2 ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button type="button" className="tt-boton" onClick={verRespuesta} data-ver>Ver respuesta</button>
              <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
            </div>
          ) : <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>}
      </BarraAccion>
    </div>
  );
}
