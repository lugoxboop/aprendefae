import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, PasoAPaso, Ficha } from "../../comun/base.jsx";
import { TX } from "./teclas.js";

/* G6 · Regla de la cadena: las razones de cambio se multiplican (engranajes). Afuera (violeta) por adentro (cian). */

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <T>Tres engranajes: A gira 3 vueltas por cada vuelta de B, y B gira 2 por cada vuelta de C.</T>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="¿Cuántas vueltas da A por cada vuelta de C?" opciones={[
        { texto: "5: se suman.", bien: false, devolucion: "Cada vuelta de C hace 2 de B, y cada una de esas hace 3 de A: 2·3 = 6." },
        { texto: "6: se multiplican.", bien: true, devolucion: "Exacto: 3·2 = 6. Las razones de cambio en cadena se multiplican." },
      ]} />
      {rev && <div className="c1-pizarra c1-entra"><F t={`\\dfrac{dA}{dC} = \\dfrac{dA}{dB}\\cdot\\dfrac{dB}{dC} = 3\\cdot 2 = 6`} bloque chica /></div>}
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Deriva <F t={`(${E("3x + 1")})^4`} />: <b style={{ color: "var(--t-cuad)" }}>afuera</b> está «a la 4»; <b style={{ color: "var(--t-lin)" }}>adentro</b>, 3x + 1.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${S("4")}(${E("3x + 1")})^{${S("3")}}`, porque: "Derivamos afuera y dejamos adentro igual." },
        { tex: `\\cdot\\ ${E("3")}`, porque: "Multiplicamos por la derivada de adentro.",
          pregunta: { texto: "¿De dónde sale ese 3?", opciones: [
            { texto: "Es la derivada de 3x + 1: lo rápido que cambia lo de adentro.", bien: true, devolucion: "Exacto: el engranaje de adentro también gira." },
            { texto: "Es el exponente menos 1.", bien: false, devolucion: "Ese ya está en el 3 del exponente. Este 3 es (3x + 1)′." },
          ] } },
        { tex: `= 12(${E("3x + 1")})^3`, porque: "4·3 = 12." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Te toca el final de <F t={`\\big((${E("x^2 + 5")})^3\\big)'`} />.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${S("3")}(${E("x^2 + 5")})^{${S("2")}}`, porque: "Afuera." },
        { tex: `\\cdot\\ ${E("2x")}`, hueco: { tipo: "expresion", teclas: TX, pide: "escribe la derivada completa.", correcta: "3(x^2+5)^2*2x",
          tipicos: [{ resp: "3(x^2+5)^2", mensaje: "Falta multiplicar por la derivada de adentro: (x² + 5)′ = 2x." }], alAcertar: "Bien: 6x(x² + 5)²." } },
      ]} />
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <T>Escribe la derivada de <F t={`e^{${E("x^2")}}`} />.</T>
      <Respuesta tipo="expresion" teclas={TX} correcta="2x e^(x^2)" onBien={listo} onFallo={onFallo} alAcertar="Exacto: afuera eᵘ se queda igual; adentro x² da 2x."
        tipicos={[{ resp: "e^(x^2)", mensaje: "Falta multiplicar por la derivada de adentro: (x²)′ = 2x." }, { resp: "x^2 e^(x^2-1)", mensaje: "eᵘ no es una potencia de u. Su derivada es eᵘ por u′." }]} />
      <Ficha titulo="Regla de la cadena" definicion={<>Si F(x) = f(g(x)), entonces <F t="F'(x) = f'(g(x))\cdot g'(x)" />: la derivada de afuera evaluada adentro, por la derivada de adentro.</>}
        ejemplos={[{ tex: "((3x+1)^4)' = 12(3x+1)^3", nota: "" }]}
        contraejemplos={[{ tex: "((3x+1)^4)' = 4(3x+1)^3", nota: "falta el 3" }]} />
    </>
  );
}

export default function G6Cadena({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Reglas · G6" titulo="Regla de la cadena" etiqueta="calculo-1/regla-cadena" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Engranajes", C: P1 }, { titulo: "Afuera y adentro", C: P2 }, { titulo: "Te falta uno", C: P3 }, { titulo: "Ahora tú", C: P4 }]} />
  );
}
