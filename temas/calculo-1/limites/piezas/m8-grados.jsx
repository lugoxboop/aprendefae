import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Ficha, Banda } from "../../comun/base.jsx";

/* M8 · Atajo para racionales cuando x → ±∞: comparar el grado de arriba con el de abajo. Solo vale lejos. */

const CASOS = [
  { id: "menor", n: "Arriba menor", tex: "\\dfrac{5x^2}{x^3 + 1} \\to 0", d: "Abajo crece más rápido: el cociente se va a 0." },
  { id: "igual", n: "Iguales", tex: "\\dfrac{4x^3 - x}{2x^3 + 7} \\to \\dfrac{4}{2}", d: "Cociente de los coeficientes principales." },
  { id: "mayor", n: "Arriba mayor", tex: "\\dfrac{x^3}{x + 1} \\to \\infty", d: "Arriba gana: no hay asíntota horizontal." },
];

function P1({ listo }) {
  const [k, setK] = useState(null);
  const [vistos, setVistos] = useState(new Set());
  const ver = (i) => { setK(i); const n = new Set(vistos); n.add(i); setVistos(n); if (n.size === 3) listo(); };
  const c = k != null ? CASOS[k] : null;
  return (
    <>
      <T>Para una racional cuando <F t={`${E("x")}\\to\\infty`} />, compara el grado de arriba con el de abajo.</T>
      <div className="c1-rejilla-3" role="group" aria-label="Casos">
        {CASOS.map((o, i) => <button key={o.id} type="button" className="c1-boton c1-boton-2" aria-pressed={k === i} onClick={() => ver(i)}>{o.n}</button>)}
      </div>
      <div className="c1-pizarra" style={{ minHeight: 110 }}>
        {c ? <><F t={c.tex} bloque chica /><p className="c1-texto-2" style={{ textAlign: "center" }}>{c.d}</p></> : <p className="c1-texto-2" style={{ textAlign: "center" }}>Toca un caso.</p>}
      </div>
      <Ficha titulo="Comparación de grados" definicion={<>Sea f = P/Q con grados m (arriba) y n (abajo). Cuando x → ±∞: si m &lt; n, f → 0; si m = n, f → cociente de coeficientes principales; si m &gt; n, no hay asíntota horizontal.</>}
        ejemplos={[{ tex: "\\tfrac{3x+5}{6x-1} \\to \\tfrac12", nota: "" }]}
        contraejemplos={[{ tex: "x \\to a \\text{ finito}", nota: "el atajo no aplica" }]} />
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="¿El atajo sirve para el límite de (x² + 1)/(x + 1) cuando x → 1?" opciones={[
      { texto: "Sí: arriba es mayor, así que da ∞.", bien: false, devolucion: "El atajo es solo para x → ±∞. Aquí x → 1 y se sustituye: 2/2 = 1." },
      { texto: "No: x → 1 es finito; se sustituye y da 1.", bien: true, devolucion: "Exacto: (1 + 1)/(1 + 1) = 1." },
    ]} />
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Calcula <F t={`\\lim_{${E("x")}\\to\\infty} \\dfrac{4${E("x")}^3 - ${E("x")}}{2${E("x")}^3 + 7}`} />.</T>
      <Respuesta tipo="numero" correcta={2} onBien={listo} onFallo={onFallo} alAcertar="Exacto: grados iguales (3 y 3): 4/2 = 2."
        tipicos={[{ resp: 0, mensaje: "Eso es si arriba tuviera menor grado. Aquí los dos son de grado 3." }, { resp: 1, mensaje: "∞/∞ no es 1. Con grados iguales: 4/2." }]} />
    </>
  );
}

export default function M8Grados({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Límites · M8" titulo="Comparar grados" etiqueta="calculo-1/limite-grados" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Tres casos", C: P1 }, { titulo: "¿Cuándo no?", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
