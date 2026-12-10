import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec, tdec } from "../../comun/numeros.js";

/* L2 · El número e ≈ 2,71828: a dónde llega (1 + 1/n)ⁿ cuando se capitaliza cada vez más seguido. */

const NS = [1, 2, 4, 12, 52, 365, 8760];
const NOMBRE = ["una vez al año", "cada semestre", "cada trimestre", "cada mes", "cada semana", "cada día", "cada hora"];
const v = (n) => (1 + 1 / n) ** n;

function P1({ listo }) {
  const [k, setK] = useState(0);
  const mover = (i) => { setK(i); if (i >= 5) listo(); };
  const n = NS[k];
  return (
    <>
      <T>Un fondo paga 100 % al año sobre 1 peso. Si el interés se suma <b>{NOMBRE[k]}</b>, al final del año tienes:</T>
      <div className="c1-pizarra">
        <F t={`\\left(1 + \\tfrac{1}{${P(n)}}\\right)^{${P(n)}} = ${S(tdec(v(n), 5))}`} bloque />
        <Plano x={[-0.5, 6.5]} y={[1.9, 2.8]} marcas={1} marcasY={0.2} alto={170} rotuloX="paso" rotuloY="pesos"
          rectas={[{ m: 0, b: Math.E, color: "k", guion: true }]}
          puntos={NS.slice(0, k + 1).map((m, i) => ({ id: "p" + i, x: i, y: v(m), color: "s" }))} />
        <p className="c1-estado" style={{ color: "var(--t-cte)" }}>Techo punteado: e ≈ 2,71828</p>
      </div>
      <Deslizador etiqueta="Capitalizar" valor={k} min={0} max={6} onCambio={mover} color="var(--t-fac)" formato={(i) => NOMBRE[i]} />
      <T dos>{k >= 5 ? "Cada vez más cerca de 2,71828…, pero nunca lo pasa. Ese número es e." : "Capitaliza más seguido."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <Opciones compromiso onBien={listo} pregunta="En f(x) = eˣ, ¿qué es e?" opciones={[
        { texto: "Una variable, como x.", bien: false, devolucion: "No cambia: e es un número fijo, ≈ 2,718, como π ≈ 3,14." },
        { texto: "Una constante: e ≈ 2,718.", bien: true, devolucion: "Exacto. eˣ es una exponencial más, con base 2,718…" },
      ]} />
      <div className="c1-pizarra">
        <Plano x={[-3, 3]} y={[-0.5, 6]} igual alto={210}
          curvas={[{ f: (x) => 2 ** x, color: "tenue", guion: true }, { f: (x) => 3 ** x, color: "tenue", guion: true }, { f: Math.exp, color: "s" }]}
          puntos={[{ id: "e", x: 1, y: Math.E, color: "k", etiqueta: "(1, e)", dx: 8, dy: 14 }]} />
        <p className="c1-texto-2" style={{ textAlign: "center" }}>eˣ (violeta) queda entre 2ˣ y 3ˣ (punteadas).</p>
      </div>
      <Ficha titulo="El número e" definicion={<>El número <b>e</b> es el valor al que se acerca <F t="(1 + 1/n)^n" /> cuando n crece sin límite: e ≈ 2,71828. La función <F t="f(x) = e^x" /> se llama <b>función exponencial natural</b>.</>}
        ejemplos={[{ tex: "e^1 \\approx 2{,}718", nota: "" }, { tex: "e^0 = 1", nota: "como cualquier a⁰" }]}
        contraejemplos={[{ tex: "e = \\text{una variable}", nota: "es una constante" }]} />
    </>
  );
}

export default function L2NumeroE({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Exponenciales · L2" titulo="El número e" etiqueta="calculo-1/numero-e" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Capitaliza más seguido", C: P1 }, { titulo: "¿Qué es e?", C: P2 }]} />
  );
}
