/*
 * pc-num-h10 · ¿EN QUÉ CONJUNTO CAE? (Gen) — N12 y N13, irracionales y los
 * conjuntos de los reales. Fácil. LA ÚNICA PIEZA A-B-C-D DEL TEMA (1 de 12).
 *
 * Ingenio: el archivo de la oficina tiene cajones anidados: ℕ dentro de ℤ dentro
 * de ℚ, y aparte I; todo junto, ℝ. Cada cifra del informe va al cajón MÁS
 * PEQUEÑO que le sirve. El analista elige (A-B-C-D) y la cifra CAE en su anillo
 * del diagrama, con la cadena de pertenencia escrita (7 ∈ ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ).
 * Componente animado obligatorio para la A-B-C-D: la caída al anillo.
 * Errores del plan: E-N10 (π = 22/7), √4 «irracional», todo decimal largo es
 * irracional, un entero «no es racional», ℚ ∩ I ≠ ∅.
 * Naturales como en Stewart §1.1: 1, 2, 3, … (el 0 no se pregunta).
 * Respaldo: clasificación con contraejemplos (Noether, FI) + recuperación.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, COLOR, Gato, Ilustrado, Portada, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";

const C = {
  N: { sim: "\\mathbb{N}", nombre: "Naturales", cadena: "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}" },
  Z: { sim: "\\mathbb{Z}", nombre: "Enteros", cadena: "\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}" },
  Q: { sim: "\\mathbb{Q}", nombre: "Racionales", cadena: "\\mathbb{Q}\\subset\\mathbb{R}" },
  I: { sim: "\\mathbb{I}", nombre: "Irracionales", cadena: "\\mathbb{I}\\subset\\mathbb{R}" },
};
/* clase: N natural · Z entero negativo · Q racional no entero · I irracional. */
export const CIFRAS = [
  { id: "k1", tex: "7", clase: "N", bien: "7 es natural, y por eso también entero, racional y real." },
  { id: "k2", tex: "-4", clase: "Z", bien: "−4 es entero: sin parte decimal, pero negativo." },
  { id: "k3", tex: "0{,}75", clase: "Q", bien: "0,75 = 3/4: decimal finito, es racional." },
  { id: "k4", tex: "\\sqrt{2}", clase: "I", bien: "√2 no es ninguna fracción: su decimal no termina ni se repite." },
  { id: "k5", tex: "\\sqrt{9}", clase: "N", bien: "√9 = 3 exacto: natural. Una raíz no siempre es irracional." , siIrr: "√9 = 3 exacto: tiene raíz, pero no es irracional." },
  { id: "k6", tex: "\\pi", clase: "I", bien: "π es irracional: 3,14 y 22/7 solo se le acercan." },
  { id: "k7", tex: "0{,}333\\ldots", clase: "Q", bien: "0,333… = 1/3: un decimal periódico es racional.", siIrr: "Es infinito, pero periódico: 0,333… = 1/3." },
  { id: "k8", tex: "\\tfrac{22}{7}", clase: "Q", bien: "22/7 es una fracción: racional. Se parece a π, no es π.", siIrr: "22/7 es una fracción. Solo se parece a π (E-N10)." },
  { id: "k9", tex: "-\\tfrac{2}{3}", clase: "Q", bien: "−2/3 es racional: cociente de enteros, no es entero." },
  { id: "k10", tex: "1{,}0100100010\\ldots", corto: "1{,}01\\ldots", clase: "I", bien: "Infinito y sin bloque que se repita: irracional." },
];
const negativo = (c) => c.tex.startsWith("-");
function retroOpcion(c, op) {
  if (op === c.clase) return c.bien;
  if (op === "N") return negativo(c) ? "Los naturales no son negativos: 1, 2, 3…" : "Los naturales no tienen parte decimal: 1, 2, 3…";
  if (op === "Z") return c.clase === "N" ? "Es entero, sí, pero está en un conjunto más pequeño: ℕ." : "Un entero no tiene parte decimal.";
  if (op === "Q") return c.clase === "I" ? "Su decimal no termina ni se repite: no es una fracción." : `Es racional, sí, pero está en un conjunto más pequeño: ${c.clase === "N" ? "ℕ" : "ℤ"}.`;
  return c.siIrr ?? (c.clase === "I" ? c.bien : "Se escribe como fracción de enteros: no es irracional.");
}

/* Centro de cada anillo en el diagrama (viewBox 340 × 230). */
const CENTRO = { N: [96, 140], Z: [96, 82], Q: [180, 54], I: [290, 120] };

function Diagrama({ cae, clase, tex }) {
  return (
    <div style={{ position: "relative" }} role="img" aria-label={cae ? `El número cae en ${C[clase].nombre}` : "Diagrama de los conjuntos: ℕ dentro de ℤ dentro de ℚ, e I aparte, todo dentro de ℝ"}>
      <svg viewBox="0 0 340 230" style={{ display: "block", width: "100%", height: "auto" }} aria-hidden="true">
        <rect x="3" y="3" width="334" height="224" rx="16" fill="#151a26" stroke="#D7DAE0" strokeWidth="2" />
        <text x="16" y="24" fill="#F4F5F7" style={{ font: "800 15px Geist, sans-serif" }}>ℝ reales</text>
        <ellipse cx="128" cy="128" rx="118" ry="92" fill="rgba(79,201,224,.08)" stroke={COLOR.pos} strokeWidth="2" />
        <text x="196" y="68" fill={COLOR.pos} style={{ font: "800 14px Geist, sans-serif" }}>ℚ</text>
        <ellipse cx="108" cy="138" rx="86" ry="68" fill="rgba(242,193,78,.08)" stroke={COLOR.den} strokeWidth="2" strokeDasharray="6 4" />
        <text x="54" y="92" fill={COLOR.den} style={{ font: "800 14px Geist, sans-serif" }}>ℤ</text>
        <ellipse cx="100" cy="150" rx="52" ry="40" fill="rgba(245,146,207,.1)" stroke={COLOR.fac} strokeWidth="2" strokeDasharray="2 3" />
        <text x="62" y="180" fill={COLOR.fac} style={{ font: "800 14px Geist, sans-serif" }}>ℕ</text>
        <rect x="254" y="40" width="74" height="176" rx="14" fill="rgba(185,164,255,.1)" stroke={COLOR.neg} strokeWidth="2" />
        <text x="291" y="62" textAnchor="middle" fill={COLOR.neg} style={{ font: "800 14px Geist, sans-serif" }}>I</text>
      </svg>
      {cae && (
        <span className="h10-ficha" style={{ left: `${(CENTRO[clase][0] / 340) * 100}%`, top: `${(CENTRO[clase][1] / 230) * 100}%`, maxWidth: clase === "I" ? "22%" : null, fontSize: clase === "I" ? 13 : null }} aria-hidden="true">
          <Formula tex={tex} />
        </span>
      )}
    </div>
  );
}

const CSS = `
.h10-ficha { position: absolute; transform: translate(-50%, -50%); padding: 4px 8px; border-radius: 10px; background: #F4F5F7; color: #121418; border: 2px solid #0d1220;
  box-shadow: 0 4px 10px rgba(0,0,0,.4); white-space: nowrap; animation: h10-cae 600ms cubic-bezier(.3,1.2,.5,1) both; }
@keyframes h10-cae { from { top: -12%; opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .h10-ficha { animation: of-funde 150ms linear both; } }
.h10-cifra { display: grid; justify-items: center; gap: 4px; padding: 10px; border-radius: 14px; background: #F4F5F7; color: #121418; font-size: 30px; min-height: 76px; align-content: center; }
.h10-ops { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h10-op { display: grid; gap: 2px; justify-items: start; min-height: 58px; padding: 8px 12px; border-radius: 12px; border: 2px solid #3A3F49; background: #1B1E24; color: #F4F5F7; cursor: pointer; font: inherit; text-align: left; touch-action: manipulation; }
.h10-op b { font-size: 20px; } .h10-op small { font: 600 13px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h10-op:disabled { opacity: .4; cursor: default; }
.h10-op[data-sel="bien"] { border-color: ${COLOR.bien}; opacity: 1; } .h10-op[data-sel="mal"] { border-color: ${COLOR.mal}; opacity: 1; }
.h10-op:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
`;

export default function H10Conjunto({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [elegida, setElegida] = useState(null);
  const [orden, setOrden] = useState(() => barajar(["N", "Z", "Q", "I"]));
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h10-conjunto";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={150} style={{ flex: "none" }} />
            <Ilustrado id="archivador-cajones" alto={170} style={{ flex: "none", marginBottom: 10, marginLeft: -6 }} />
          </div>
        }
        papel="analista de la oficina de cooperación"
        contexto="Teo archiva cada cifra del informe por tipo de número. Cada cajón es un conjunto, uno dentro de otro; cada cifra va al más pequeño que la contiene."
        reto="Elige el conjunto más pequeño para cada cifra." />
    );
  }

  const c = CIFRAS[i];
  function elegir(op) {
    if (elegida) return;
    setElegida(op);
    const ok = op === c.clase;
    if (!ok) onFallo?.({ item: c.id });
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: c.id, ok, respuesta: op, orden: i + 1 });
  }
  function seguir() {
    if (i + 1 < CIFRAS.length) { setI(i + 1); setElegida(null); setOrden(barajar(["N", "Z", "Q", "I"])); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / CIFRAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={CIFRAS.length} resultados={resultados} etiqueta={`Cifra ${i + 1} de ${CIFRAS.length}`} />
      <div style={{ display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", gap: 8, alignItems: "center" }}>
        <Teo tamano={88} animo={elegida ? (elegida === c.clase ? "feliz" : "tranquila") : "tranquila"} />
        <div className="h10-cifra" key={c.id} style={c.tex.length > 16 ? { fontSize: 22 } : null}><span className="of-rotulo" style={{ color: "#565C66" }}>Cifra {i + 1}</span><Formula tex={c.tex} /></div>
      </div>
      <div data-escena><Diagrama cae={!!elegida} clase={c.clase} tex={c.corto ?? c.tex} /></div>
      <h2 className="of-consigna">¿En qué conjunto va, el más pequeño?</h2>
      <div className="h10-ops" role="group" aria-label="Conjuntos">
        {orden.map((k) => (
          <button key={k} type="button" className="h10-op" data-op={k} disabled={!!elegida && elegida !== k && k !== c.clase} onClick={() => elegir(k)}
            data-sel={elegida && (k === elegida || k === c.clase) ? (k === c.clase ? "bien" : "mal") : undefined}>
            <b><Formula tex={C[k].sim} /> {elegida && k === c.clase ? "✓" : elegida === k ? "✗" : ""}</b><small>{C[k].nombre}</small>
          </button>
        ))}
      </div>
      {elegida && <RetroOF estado={elegida === c.clase ? "bien" : "mal"}>{retroOpcion(c, elegida)}</RetroOF>}
      {elegida && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Gato tamano={80} animo="feliz" style={{ flex: "none" }} />
            <p className="of-texto of-texto--2" style={{ fontSize: 17 }}><Formula tex={`${c.corto ?? c.tex}\\in ${C[c.clase].cadena}`} /></p>
          </div>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{i + 1 < CIFRAS.length ? "Siguiente cifra" : "Terminar"}</button></BarraAccion>
        </>
      )}
    </div>
  );
}
