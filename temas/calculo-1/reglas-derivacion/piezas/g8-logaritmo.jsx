import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, PasoAPaso, Ficha } from "../../comun/base.jsx";
import { TX } from "./teclas.js";

/* G8 · (ln x)′ = 1/x y, con la cadena, (ln g)′ = g′/g. */

function P1({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <div className="c1-pizarra"><F t={`(\\ln ${x})' = \\dfrac{1}{${x}}`} bloque /></div>
      <T>Con la cadena: <F t={`(\\ln ${E("g")})' = \\dfrac{${E("g")}'}{${E("g")}}`} />. Por ejemplo:</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\big(\\ln(${E("x^2 + 1")})\\big)'`, porque: "Afuera ln; adentro x² + 1." },
        { tex: `= \\dfrac{1}{${E("x^2 + 1")}}\\cdot ${E("2x")}`, porque: "1/(lo de adentro), por la derivada de adentro.",
          pregunta: { texto: "¿Por qué se multiplica por 2x?", opciones: [
            { texto: "Por la regla de la cadena: es (x² + 1)′.", bien: true, devolucion: "Exacto." },
            { texto: "Porque ln siempre se multiplica por 2x.", bien: false, devolucion: "No siempre: es la derivada de lo de adentro, que aquí es 2x." },
          ] } },
        { tex: `= \\dfrac{2${x}}{${x}^2 + 1}`, porque: "Listo." },
      ]} />
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="¿(ln 3x)′ = 1/(3x)?" opciones={[
      { texto: "Sí: 1 sobre lo de adentro.", bien: false, devolucion: "Falta la cadena: (3x)′/(3x) = 3/(3x) = 1/x. También: ln 3x = ln 3 + ln x, y ln 3 es constante." },
      { texto: "No: es 3/(3x) = 1/x.", bien: true, devolucion: "Exacto. Y cuadra: ln 3x = ln 3 + ln x, y la constante ln 3 tiene derivada 0." },
    ]} />
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Escribe la derivada de <F t={`\\ln(${E("x")}^3 + 2${E("x")})`} />.</T>
      <Respuesta tipo="expresion" teclas={TX} correcta="(3x^2+2)/(x^3+2x)" onBien={listo} onFallo={onFallo} alAcertar="Exacto: (3x² + 2)/(x³ + 2x)."
        tipicos={[{ resp: "1/(x^3+2x)", mensaje: "Falta multiplicar por la derivada de adentro: 3x² + 2." }]} />
      <Ficha titulo="Derivada del logaritmo" definicion={<><F t="\tfrac{d}{dx}\ln x = \tfrac1x" /> (x &gt; 0) y <F t="\tfrac{d}{dx}\ln g(x) = \tfrac{g'(x)}{g(x)}" />. Otra base: <F t="\tfrac{d}{dx}\log_a x = \tfrac{1}{x\ln a}" />.</>}
        ejemplos={[{ tex: "(\\ln 3x)' = \\tfrac1x", nota: "" }]}
        contraejemplos={[{ tex: "(\\ln 3x)' = \\tfrac{1}{3x}", nota: "olvida la cadena" }]} />
    </>
  );
}

export default function G8Logaritmo({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Reglas · G8" titulo="Derivada del logaritmo" etiqueta="calculo-1/derivada-logaritmo" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "ln y la cadena", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
