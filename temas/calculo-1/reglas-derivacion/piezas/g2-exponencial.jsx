import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";
import { TX } from "./teclas.js";

/* G2 · (eˣ)′ = eˣ: en cada punto, la pendiente de eˣ es igual a su altura. (aˣ)′ = aˣ ln a. */

function P1({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="¿Se puede aplicar la regla de la potencia a eˣ y decir (eˣ)′ = x·eˣ⁻¹?" opciones={[
      { texto: "Sí: es una potencia de e.", bien: false, devolucion: "La regla de la potencia es para xⁿ: x abajo, exponente fijo. En eˣ la x está arriba: es otra función." },
      { texto: "No: en eˣ la x está en el exponente.", bien: true, devolucion: "Exacto. Su derivada es especial: (eˣ)′ = eˣ." },
    ]} />
  );
}

function P2({ listo }) {
  const [x, setX] = useState(0);
  const [movido, setMovido] = useState(0);
  const mover = (v) => { setX(v); const n = movido + 1; setMovido(n); if (n === 2) listo(); };
  const y = Math.exp(x);
  return (
    <>
      <T>Mueve el punto sobre <F t={`${S("y")} = e^{${E("x")}}`} /> y compara la <b>altura</b> con la <b>pendiente</b> de la tangente.</T>
      <div className="c1-pizarra">
        <Plano x={[-3, 2.5]} y={[-1, 8]} marcasY={2} alto={240} curvas={[{ f: Math.exp, color: "s" }]} rectas={[{ m: y, b: y - y * x, color: "p" }]}
          segmentos={[{ x1: x, y1: 0, x2: x, y2: y, color: "k", guion: true, ancho: 2 }]} puntos={[{ id: "p", x, y, color: "s" }]} />
        <p className="c1-estado"><span style={{ color: "var(--t-cte)" }}>altura {dec(y)}</span> · <span style={{ color: "var(--t-fac)" }}>pendiente {dec(y)}</span></p>
      </div>
      <Deslizador etiqueta="x" valor={x} min={-2} max={2} paso={0.5} onCambio={mover} color="var(--t-lin)" formato={dec} />
      <T dos>{movido >= 2 ? "Siempre iguales: por eso (eˣ)′ = eˣ. Es lo que hace especial al número e." : "Muévelo dos veces."}</T>
      <Ficha titulo="Derivada de la exponencial" definicion={<><F t="\tfrac{d}{dx}(e^x) = e^x" />. Para otra base a &gt; 0: <F t="\tfrac{d}{dx}(a^x) = a^x \ln a" />.</>}
        ejemplos={[{ tex: "(2^x)' = 2^x\\ln 2", nota: "" }]}
        contraejemplos={[{ tex: "(e^x)' = x\\,e^{x-1}", nota: "no es una potencia" }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Escribe la derivada de <F t={`${S("f")}(${E("x")}) = 5e^{${E("x")}} + ${E("x")}^2`} />.</T>
      <Respuesta tipo="expresion" teclas={TX} correcta="5e^x+2x" onBien={listo} onFallo={onFallo} alAcertar="Exacto: 5eˣ + 2x."
        tipicos={[{ resp: "5xe^(x-1)+2x", mensaje: "Le aplicaste la regla de la potencia a eˣ. Su derivada es eˣ." }]} />
    </>
  );
}

export default function G2Exponencial({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Reglas · G2" titulo="Derivada de la exponencial" etiqueta="calculo-1/derivada-exponencial" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Altura y pendiente", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
