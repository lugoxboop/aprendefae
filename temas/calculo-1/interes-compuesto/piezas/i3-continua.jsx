import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, Deslizador, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec, tdec } from "../../comun/numeros.js";

/* I3 · Capitalizar más seguido da más, pero con techo: A = Pe^{rt} (capitalización continua). Puente a límites. */

const NS = [1, 2, 4, 12, 52, 365];
const NOM = ["anual", "semestral", "trimestral", "mensual", "semanal", "diaria"];
const A = (n) => 100 * (1 + 0.1 / n) ** (n * 10);
const TECHO = 100 * Math.exp(1);

function P1({ listo }) {
  const [k, setK] = useState(0);
  const mover = (i) => { setK(i); if (i === NS.length - 1) listo(); };
  return (
    <>
      <T>Un fondo de <F t={K("100")} /> millones al <F t={P("10\\,\\%")} /> anual durante <F t={E("10")} /> años. Cambia cada cuánto se capitaliza.</T>
      <div className="c1-pizarra">
        <F t={`${S("A")} = 100\\left(1 + \\tfrac{0{,}1}{${NS[k]}}\\right)^{${NS[k] * 10}}`} bloque chica />
        <Plano margenIzq={36} x={[-0.5, 5.5]} y={[255, 275]} marcas={1} marcasY={5} alto={170} rotuloX="frecuencia" rotuloY="A"
          rectas={[{ m: 0, b: TECHO, color: "k", guion: true }]}
          puntos={NS.slice(0, k + 1).map((n, i) => ({ id: "p" + i, x: i, y: A(n), color: "s" }))} />
        <p className="c1-estado"><span style={{ color: "var(--t-cuad)" }}>A ≈ {dec(A(NS[k]))}</span> · <span style={{ color: "var(--t-cte)" }}>techo 100·e ≈ {dec(TECHO)}</span></p>
      </div>
      <Deslizador etiqueta="Capitalización" valor={k} min={0} max={5} onCambio={mover} color="var(--t-fac)" formato={(i) => NOM[i]} />
      <T dos>{k === 5 ? "Cada vez da un poco más, pero se frena cerca del techo. Ese techo es la capitalización continua." : "Capitaliza más seguido."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <Opciones compromiso onBien={listo} pregunta="Si capitalizas cada segundo, ¿el monto crece sin límite?" opciones={[
        { texto: "Sí: más veces, más intereses, sin tope.", bien: false, devolucion: "Cada vez suma menos. Se acerca a 100·e ≈ 271,83 y nunca lo pasa." },
        { texto: "No: se acerca a P·eʳᵗ y no lo pasa.", bien: true, devolucion: "Exacto: 100·e elevado a (0,1·10) = 100·e ≈ 271,83. Es el número e de nuevo." },
      ]} />
      <div className="c1-pizarra"><F t={`${S("A")} = ${K("P")}\\,e^{${P("r")}${E("t")}}`} bloque /></div>
      <Ficha titulo="Capitalización continua" definicion={<>Si el interés se capitaliza un número de veces cada vez mayor, <F t="P(1 + r/n)^{nt}" /> se acerca a <F t="A = Pe^{rt}" />: el monto con <b>capitalización continua</b>.</>}
        ejemplos={[{ tex: "100\\,e^{0{,}1\\cdot 10} \\approx 271{,}83", nota: "" }]}
        contraejemplos={[{ tex: "n \\to \\infty \\Rightarrow A \\to \\infty", nota: "falso: hay techo" }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor financiero de una gobernación." situacion="Una inversión de 200 millones gana 5 % anual con capitalización continua durante 10 años."
        datos={`${S("A")} = ${K("200")}\\,e^{${P("0{,}05")}\\cdot ${E("10")}}`} pregunta="¿Cuál es el monto, en millones? (dos decimales)" />
      <Respuesta tipo="numero" correcta={200 * Math.exp(0.5)} tolerancia={0.06} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 200·e elevado a 0,5 ≈ 329,74 millones."
        tipicos={[{ resp: 200 * 1.05 ** 10, mensaje: "Eso es capitalización anual: 200·1,05¹⁰. Continua es con e." }, { resp: 200 * Math.exp(50), mensaje: "Usaste r = 5. El 5 % es 0,05." }]} />
    </>
  );
}

export default function I3Continua({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Interés compuesto · I3" titulo="Capitalización continua" etiqueta="calculo-1/capitalizacion-continua" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Más seguido", C: P1 }, { titulo: "¿Hay techo?", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
