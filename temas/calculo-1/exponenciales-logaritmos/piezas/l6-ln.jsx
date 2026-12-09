import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, Ficha, PasoAPaso } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* L6 · El logaritmo natural ln x = log_e x, y el cambio de base: log_a x = ln x / ln a. */

function P1({ listo }) {
  return (
    <>
      <T>El logaritmo con base <F t={K("e")} /> tiene nombre propio: <F t={`\\ln ${S("x")} = \\log_{${K("e")}} ${S("x")}`} />.</T>
      <div className="c1-pizarra">
        <Plano x={[-1, 8]} y={[-3, 3]} igual alto={190} curvas={[{ f: (x) => (x > 0 ? Math.log(x) : NaN), color: "p" }]}
          puntos={[{ id: "u", x: 1, y: 0, color: "p", etiqueta: "(1, 0)", dx: 4, dy: 18 }, { id: "e", x: Math.E, y: 1, color: "k", etiqueta: "(e, 1)", dx: 6, dy: -8 }]} />
      </div>
      <Opciones compromiso onBien={listo} pregunta="¿Cuánto vale ln e?" opciones={[
        { texto: "0", bien: false, devolucion: "ln 1 = 0, porque e⁰ = 1. Pero ln e pregunta «e a la qué da e?»: a la 1." },
        { texto: "1", bien: true, devolucion: "Exacto: e¹ = e. Y ln 1 = 0, porque e⁰ = 1." },
      ]} />
      <Ficha titulo="Logaritmo natural" definicion={<>El <b>logaritmo natural</b> es el logaritmo con base e: <F t="\ln x = \log_e x" />. Así, <F t="\ln x = y \iff e^y = x" />. Solo existe para x &gt; 0.</>}
        ejemplos={[{ tex: "\\ln e = 1", nota: "" }, { tex: "\\ln 1 = 0", nota: "" }, { tex: "\\ln e^5 = 5", nota: "" }]}
        contraejemplos={[{ tex: "\\ln 0", nota: "no existe" }, { tex: "\\ln e = 0", nota: "falso: es 1" }]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const y = E("y");
  return (
    <>
      <T>La calculadora tiene <b>ln</b> y <b>log</b>, pero no log₂. ¿Cómo sacas <F t={`\\log_{2} 10`} />?</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${P("2")}^{${y}} = ${S("10")}`, porque: "log₂ 10 = y es esto." },
        { tex: `\\ln(${P("2")}^{${y}}) = \\ln ${S("10")}`, porque: "Aplicamos ln a los dos lados.",
          pregunta: { texto: "¿Se vale aplicar ln a los dos lados?", opciones: [
            { texto: "Sí: si dos números son iguales, sus ln también.", bien: true, devolucion: "Exacto, como sumar lo mismo a los dos lados." },
            { texto: "Solo si los dos lados son e.", bien: false, devolucion: "Se vale siempre que ambos sean positivos: números iguales tienen ln iguales." },
          ] } },
        { tex: `${y}\\,\\ln ${P("2")} = \\ln ${S("10")}`, porque: "Ley de la potencia: el exponente baja." },
        { tex: `${y} = \\dfrac{\\ln 10}{\\ln 2} \\approx 3{,}32`, porque: "Despejamos. Eso es el cambio de base." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un observatorio de violencia." situacion="Un indicador se triplica cada década. Quieres log₃ 20. Tienes ln 20 ≈ 2,996 y ln 3 ≈ 1,099."
        datos={`\\log_{3} 20 = \\dfrac{\\ln 20}{\\ln 3}`} pregunta="¿Cuánto vale log₃ 20, con dos decimales?" />
      <Respuesta tipo="numero" correcta={2.996 / 1.099} tolerancia={0.006} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 2,996 / 1,099 ≈ 2,73. Y 3²·⁷³ ≈ 20."
        tipicos={[{ resp: 1.897, mensaje: "Restaste: eso es ln(20/3). El cambio de base DIVIDE los ln." }]} />
    </>
  );
}

export default function L6Ln({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Exponenciales · L6" titulo="Logaritmo natural y cambio de base" etiqueta="calculo-1/logaritmo-natural" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "ln", C: P1 }, { titulo: "Cambio de base", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
