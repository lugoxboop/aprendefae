/*
 * pc-num-h04 · ¿QUÉ VA PRIMERO? (Gen) — N4, jerarquía de las operaciones. Medio.
 *
 * Ingenio: la calculadora de la oficina se dañó y Teo dicta las cuentas del
 * informe. En la pantalla, cada operador es un botón: el analista toca el que va
 * PRIMERO, se enmarca su tramo y se COLAPSA en su resultado (el movimiento del
 * plan, N4: «la operación que toca se enmarca y se mueve a su resultado»). Así
 * hasta que queda un número. Es la versión que practica lo que el Aprender N4
 * muestra con el ejemplo que se retira.
 * Errores del plan: E-N5 (12 ÷ 3 · 2), 8 − 3 + 2 (izquierda a derecha), (−3)² y
 * paréntesis antes que potencia.
 * Respaldo: práctica de recuperación del PROCEDIMIENTO paso a paso con retro
 * inmediata (carga cognitiva: un paso a la vez, Sweller).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";

/*
 * Cada cuenta = pasos. Un paso: fichas (texto), op = índice del operador correcto,
 * tramo = [desde, hasta] que colapsa, mal = retro por índice de operador equivocado.
 * Fichas operador: "+", "−", "·", "÷", "²". Paréntesis: "(" y ")".
 */
const OPS = new Set(["+", "−", "·", "÷", "²"]);
export const CUENTAS = [
  { id: "j1", regla: "Multiplicación antes que suma.", pasos: [
    { f: ["6", "+", "4", "·", "3"], op: 3, tramo: [2, 4], res: "12", mal: { 1: "La suma espera: · va antes que +." } },
    { f: ["6", "+", "12"], op: 1, tramo: [0, 2], res: "18" }] },
  { id: "j2", regla: "· y ÷ tienen el mismo turno: de izquierda a derecha.", pasos: [
    { f: ["12", "÷", "3", "·", "2"], op: 1, tramo: [0, 2], res: "4", mal: { 3: "· y ÷ van en su orden de izquierda a derecha: primero ÷." } },
    { f: ["4", "·", "2"], op: 1, tramo: [0, 2], res: "8" }] },
  { id: "j3", regla: "+ y − tienen el mismo turno: de izquierda a derecha.", pasos: [
    { f: ["18", "−", "6", "÷", "2", "+", "1"], op: 3, tramo: [2, 4], res: "3", mal: { 1: "La resta espera: ÷ va antes que − y +.", 5: "La suma espera: ÷ va antes que + y −." } },
    { f: ["18", "−", "3", "+", "1"], op: 1, tramo: [0, 2], res: "15", mal: { 3: "+ y − van de izquierda a derecha: primero 18 − 3." } },
    { f: ["15", "+", "1"], op: 1, tramo: [0, 2], res: "16" }] },
  { id: "j4", regla: "La potencia va antes que · y −; el paréntesis guarda el signo.", pasos: [
    { f: ["(−3)", "²", "−", "2", "·", "5"], op: 1, tramo: [0, 1], res: "9", mal: { 2: "La resta va de último. Antes, potencia y ·.", 4: "Antes que ·, la potencia: (−3)²." } },
    { f: ["9", "−", "2", "·", "5"], op: 3, tramo: [2, 4], res: "10", mal: { 1: "· va antes que −: primero 2 · 5." } },
    { f: ["9", "−", "10"], op: 1, tramo: [0, 2], res: "−1" }] },
  { id: "j5", regla: "Paréntesis, potencia, ·, y la suma de último.", pasos: [
    { f: ["2", "+", "3", "·", "(", "4", "−", "1", ")", "²"], op: 6, tramo: [4, 8], res: "3", mal: { 1: "La suma va de último.", 3: "Antes que ·, lo de adentro del paréntesis.", 9: "La potencia es de todo el paréntesis: resuélvelo primero." } },
    { f: ["2", "+", "3", "·", "3", "²"], op: 5, tramo: [4, 5], res: "9", mal: { 1: "La suma va de último.", 3: "La potencia va antes que ·: 3² es solo del segundo 3." } },
    { f: ["2", "+", "3", "·", "9"], op: 3, tramo: [2, 4], res: "27", mal: { 1: "· va antes que +: primero 3 · 9." } },
    { f: ["2", "+", "27"], op: 1, tramo: [0, 2], res: "29" }] },
  { id: "j6", regla: "Paréntesis, potencia, ÷, y la resta de último.", pasos: [
    { f: ["10", "−", "(", "2", "+", "3", ")", "²", "÷", "5"], op: 4, tramo: [2, 6], res: "5", mal: { 1: "La resta va de último.", 7: "La potencia es de todo el paréntesis: primero 2 + 3.", 8: "Antes que ÷, el paréntesis y la potencia." } },
    { f: ["10", "−", "5", "²", "÷", "5"], op: 3, tramo: [2, 3], res: "25", mal: { 1: "La resta va de último.", 4: "La potencia va antes que ÷: 5² primero." } },
    { f: ["10", "−", "25", "÷", "5"], op: 3, tramo: [2, 4], res: "5", mal: { 1: "÷ va antes que −: primero 25 ÷ 5." } },
    { f: ["10", "−", "5"], op: 1, tramo: [0, 2], res: "5" }] },
];

const CSS = `
.h04-pantalla { position: relative; display: grid; gap: 10px; padding: 14px 6px 16px; border-radius: 16px; border: 3px solid #3A4152;
  background: linear-gradient(180deg, #C9D8B6 0%, #B6C8A0 100%); box-shadow: inset 0 3px 10px rgba(0,0,0,.25); color: #1d2616; }
.h04-fichas { display: flex; flex-wrap: nowrap; justify-content: center; align-items: center; gap: 2px; min-height: 64px; }
.h04-num { font: 700 clamp(22px, 7vw, 28px)/1 "Geist Mono", ui-monospace, monospace; padding: 6px 2px; border-radius: 8px; transition: background-color 200ms; }
.h04-op { flex: none; min-width: clamp(30px, 9.5vw, 44px); min-height: 48px; padding: 0 3px; border-radius: 10px; border: 2px solid #2b3a22; background: #E9F1DD; color: #1d2616;
  font: 800 clamp(20px, 6.5vw, 26px)/1 "Geist Mono", ui-monospace, monospace; cursor: pointer; touch-action: manipulation; box-shadow: 0 3px 0 #2b3a22; }
.h04-op[data-tipo="pot"] { min-width: 30px; min-height: 40px; font-size: 18px; align-self: flex-start; margin-left: -2px; }
.h04-op:active { transform: translateY(2px); box-shadow: 0 1px 0 #2b3a22; }
.h04-op:focus-visible { outline: 3px solid #2747F5; outline-offset: 2px; }
.h04-op[data-mal="1"] { border-color: #B8471F; background: #FFE2D6; text-decoration: line-through; }
.h04-op:disabled { cursor: default; }
.h04-en-tramo { background: rgba(39,71,245,.16); outline: 3px solid #2747F5; outline-offset: -1px; }
.h04-resultado { font: 800 34px/1 "Geist Mono", monospace; padding: 6px 10px; border-radius: 10px; background: #E9F1DD; border: 3px solid #1F7A6E; }
.h04-pista { margin: 0; text-align: center; font: 600 13px/1.3 "Geist Mono", monospace; color: #2b3a22; letter-spacing: .04em; }
`;

export default function H04QueVaPrimero({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [c, setC] = useState(0);
  const [p, setP] = useState(0);
  const [malos, setMalos] = useState([]);
  const [colapsando, setColapsando] = useState(false);
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [resultados, setResultados] = useState([]);
  const [hecha, setHecha] = useState(false);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h04-que-va-primero";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={170} animo="tranquila" style={{ flex: "none" }} />
            <Ilustrado id="calculadora" alto={92} style={{ flex: "none", marginBottom: 20, transform: "rotate(8deg)", filter: "grayscale(.6) brightness(.8)" }} />
          </div>
        }
        papel="analista financiero de la oficina de cooperación"
        contexto="La calculadora de la oficina se dañó. Teo dicta seis cuentas del informe y tú las resuelves en la pantalla, paso a paso."
        reto="Toca la operación que va primero." />
    );
  }

  const cuenta = CUENTAS[c];
  const paso = cuenta.pasos[p];
  const fin = hecha;

  function tocar(k) {
    if (colapsando || fin || malos.includes(k)) return;
    if (k !== paso.op) {
      setMalos((m) => [...m, k]); setFallos((f) => f + 1); onFallo?.({ item: cuenta.id });
      setRetro({ estado: "mal", texto: paso.mal?.[k] ?? "Esa todavía no. Mira qué operación tiene el turno." });
      return;
    }
    setRetro(null); setColapsando(true);
    const quieto = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => {
      setColapsando(false); setMalos([]);
      if (p + 1 < cuenta.pasos.length) { setP(p + 1); return; }
      const ok = fallos === 0;
      setResultados((r) => [...r, ok]);
      detalle.current.push({ item: cuenta.id, ok, respuesta: `${fallos} toques equivocados`, orden: c + 1 });
      setHecha(true);
      setRetro({ estado: "bien", texto: `Resultado: ${paso.res}. ${cuenta.regla}` });
    }, quieto ? 250 : 650);
  }
  function seguir() {
    if (c + 1 < CUENTAS.length) { setC(c + 1); setP(0); setMalos([]); setRetro(null); setFallos(0); setHecha(false); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / CUENTAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  const [a, b] = paso.tramo;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={CUENTAS.length} resultados={resultados} etiqueta={`Cuenta ${c + 1} de ${CUENTAS.length}`} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
        <Teo tamano={96} animo={fin ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <p className="of-texto of-texto--2" style={{ paddingBottom: 10 }}>Cuenta {c + 1} de {CUENTAS.length}. {fin ? "Lista para el informe." : `Paso ${p + 1}.`}</p>
      </div>
      <div className="h04-pantalla" data-escena>
        <p className="h04-pista" aria-hidden="true">PANTALLA · TOCA UN OPERADOR</p>
        <div className="h04-fichas" role="group" aria-label="La cuenta en la pantalla" key={`${c}-${p}`}>
          {fin ? <span className="h04-resultado of-cae" data-resultado>{paso.res}</span> : paso.f.map((t, k) => {
            const enTramo = colapsando && k >= a && k <= b;
            if (OPS.has(t)) {
              return <button key={k} type="button" className={`h04-op${enTramo ? " h04-en-tramo" : ""}`} data-op={k} data-tipo={t === "²" ? "pot" : undefined} data-mal={malos.includes(k) ? "1" : undefined}
                disabled={colapsando} onClick={() => tocar(k)} aria-label={{ "+": "más", "−": "menos", "·": "por", "÷": "entre", "²": "al cuadrado" }[t]}>{t}</button>;
            }
            return <span key={k} className={`h04-num${enTramo ? " h04-en-tramo" : ""} of-cae`}>{t}</span>;
          })}
        </div>
        {colapsando && <p className="h04-pista of-cae" style={{ fontSize: 16 }}>→ {paso.res}</p>}
      </div>
      {!fin && <h2 className="of-consigna">Toca la operación que va primero.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {fin && (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Gato tamano={84} animo="feliz" style={{ flex: "none" }} />
          <p className="of-texto of-texto--2">{cuenta.pasos.map((x) => x.res).join(" → ")}</p>
        </div>
      )}
      {fin && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{c + 1 < CUENTAS.length ? "Siguiente cuenta" : "Terminar"}</button></BarraAccion>}
    </div>
  );
}
