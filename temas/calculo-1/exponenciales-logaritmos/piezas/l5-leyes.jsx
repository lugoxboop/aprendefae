import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, Ficha, PasoAPaso, Dice } from "../../comun/base.jsx";

/* L5 · Leyes de los logaritmos: cada una es una ley de potencias leída al revés. */

function P1({ listo }) {
  return (
    <>
      <div className="c1-pizarra"><F t={`\\log ${S("10")} + \\log ${S("10")} \\overset{?}{=} \\log ${S("20")}`} bloque /></div>
      <Opciones compromiso onBien={listo} pregunta="(log es base 10.) ¿Es cierta la igualdad?" opciones={[
        { texto: "Sí: el log de una suma es la suma de los log.", bien: false, devolucion: "log 10 + log 10 = 1 + 1 = 2, y 2 = log 100, no log 20 (≈ 1,30). La suma de logs da el log del PRODUCTO: 10·10." },
        { texto: "No: da 2 = log 100, el log del producto.", bien: true, devolucion: "Exacto: log 10 + log 10 = log(10·10) = log 100 = 2." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const a = E("a"); const b = E("b");
  return (
    <>
      <T>¿Por qué la suma de logs da el log del producto? Porque los exponentes se suman al multiplicar.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${S("x")} = 10^{${a}},\\quad ${S("y")} = 10^{${b}}`, porque: "Es decir, log x = a y log y = b." },
        { tex: `${S("x")}${S("y")} = 10^{${a}}\\cdot 10^{${b}}`, porque: "Multiplicamos las dos." },
        { tex: `${S("x")}${S("y")} = 10^{${a} + ${b}}`, porque: "Ley de potencias: al multiplicar, los exponentes se suman.",
          pregunta: { texto: "¿Qué ley de potencias se usó?", opciones: [
            { texto: "10ᵃ · 10ᵇ = 10ᵃ⁺ᵇ.", bien: true, devolucion: "Esa. Cada ley de logaritmos es una ley de potencias al revés." },
            { texto: "10ᵃ + 10ᵇ = 10ᵃ⁺ᵇ.", bien: false, devolucion: "Esa no es cierta: 10 + 10 = 20, no 100. Se usó la del producto." },
          ] } },
        { tex: `\\log(${S("x")}${S("y")}) = ${a} + ${b}`, porque: "Tomamos log: el exponente es a + b." },
        { tex: `= \\log ${S("x")} + \\log ${S("y")}`, porque: "Porque a = log x y b = log y." },
      ]} />
    </>
  );
}

const LEYES = [
  { tex: "\\log_a(AB) = \\log_a A + \\log_a B", nota: "producto → suma" },
  { tex: "\\log_a\\!\\left(\\tfrac{A}{B}\\right) = \\log_a A - \\log_a B", nota: "cociente → resta" },
  { tex: "\\log_a(A^{C}) = C\\,\\log_a A", nota: "potencia → el exponente baja" },
];

function P3({ listo }) {
  return (
    <>
      <div className="c1-tramos" role="list" aria-label="Leyes de los logaritmos">
        {LEYES.map((l, k) => (
          <div key={k} role="listitem" className="c1-tramo" style={{ "--c": ["var(--t-lin)", "var(--t-fac)", "var(--t-cte)"][k] }}>
            <span className="c1-tramo-si">{l.nota}</span><F t={l.tex} />
          </div>
        ))}
      </div>
      <Dice quien="zorro">No hay ley para log(A + B). Y (log A)ᶜ no es C·log A.</Dice>
      <Ficha titulo="Leyes de los logaritmos" definicion={<>Para A, B &gt; 0 y cualquier número C: las tres leyes de la tarjeta. Salen de aᵐ·aⁿ = aᵐ⁺ⁿ, aᵐ/aⁿ = aᵐ⁻ⁿ y (aᵐ)ᶜ = aᵐᶜ.</>}
        ejemplos={[{ tex: "\\log 2 + \\log 50 = \\log 100 = 2", nota: "" }, { tex: "\\log 10^5 = 5", nota: "" }]}
        contraejemplos={[{ tex: "\\log(x+y) = \\log x + \\log y", nota: "falso" }, { tex: "\\tfrac{\\log x}{\\log y} = \\log(x-y)", nota: "falso" }]} />
      <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={listo}>Entendido</button>
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres estadístico de un ministerio." situacion="Tienes log 2 ≈ 0,301 y log 3 ≈ 0,477 (base 10), y necesitas log 6 sin calculadora."
        datos={`\\log ${S("6")} = \\log(${S("2")}\\cdot ${S("3")})`} pregunta="¿Cuánto vale log 6, con tres decimales?" />
      <Respuesta tipo="numero" correcta={0.778} tolerancia={0.0015} onBien={listo} onFallo={onFallo} alAcertar="Exacto: log 6 = log 2 + log 3 ≈ 0,301 + 0,477 = 0,778."
        tipicos={[{ resp: 0.144, mensaje: "Multiplicaste los logs. El log de un producto es la SUMA de los logs." }]} />
    </>
  );
}

export default function L5Leyes({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Exponenciales · L5" titulo="Leyes de los logaritmos" etiqueta="calculo-1/leyes-logaritmos" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "El porqué", C: P2 }, { titulo: "Las tres leyes", C: P3 }, { titulo: "Ahora tú", C: P4 }]} />
  );
}
