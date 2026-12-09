import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, PasoAPaso, Ficha } from "../../comun/base.jsx";

/* I5 · Comparar opciones con la tasa efectiva anual: (1 + r/n)ⁿ − 1, no con la nominal. */

function P1({ listo }) {
  return (
    <>
      <T>Al país le ofrecen dos préstamos, ambos al <b>12 % nominal anual</b>. El A capitaliza cada mes; el B, una vez al año.</T>
      <Opciones compromiso onBien={listo} pregunta="¿Cuál cuesta más?" opciones={[
        { texto: "Igual: los dos son al 12 %.", bien: false, devolucion: "El nominal es el mismo, pero A capitaliza 12 veces: su tasa efectiva es 12,68 %." },
        { texto: "El A: su tasa efectiva es mayor.", bien: true, devolucion: "Exacto: A cobra intereses sobre intereses cada mes. Efectiva: 12,68 % contra 12 %." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const r = P("0{,}12");
  return (
    <>
      <T>La tasa efectiva es lo que de verdad crece la deuda en un año.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `r_{ef} = \\left(1 + \\tfrac{${r}}{12}\\right)^{12} - 1`, porque: "Un año de capitalización mensual, menos el 1 que ya se tenía." },
        { tex: `= (1{,}01)^{12} - 1`, porque: "0,12/12 = 0,01.",
          pregunta: { texto: "¿Por qué se resta 1?", opciones: [
            { texto: "Porque 1 es el capital: queda solo lo que creció.", bien: true, devolucion: "Exacto: 1,1268 − 1 = 0,1268." },
            { texto: "Porque la fórmula siempre resta 1.", bien: false, devolucion: "Tiene razón de ser: el 1 es el capital inicial; se quita para ver solo el crecimiento." },
          ] } },
        { tex: `\\approx ${S("0{,}1268")} = ${S("12{,}68\\,\\%")}`, porque: "Más que el 12 % nominal." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de crédito público." situacion="Un préstamo cobra 10 % nominal anual, capitalizable cada trimestre."
        datos={`r_{ef} = \\left(1 + \\tfrac{${P("0{,}10")}}{4}\\right)^{4} - 1`} pregunta="¿Cuál es la tasa efectiva, en %? (dos decimales)" />
      <Respuesta tipo="numero" correcta={(1.025 ** 4 - 1) * 100} tolerancia={0.006} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 1,025⁴ − 1 ≈ 10,38 %."
        tipicos={[{ resp: 10, mensaje: "Esa es la nominal. La efectiva cuenta los intereses sobre intereses." }, { resp: 110.38, mensaje: "Falta restar 1 (el capital): 10,38 %." }]} />
      <Ficha titulo="Tasa efectiva anual" definicion={<>Si la tasa nominal anual es r y se capitaliza n veces al año, la <b>tasa efectiva anual</b> es <F t="r_{ef} = (1 + r/n)^n - 1" />. Para comparar préstamos se usa la efectiva.</>}
        ejemplos={[{ tex: "12\\,\\%\\text{ mensual} \\to 12{,}68\\,\\%", nota: "" }]}
        contraejemplos={[{ tex: "\\text{comparar solo la nominal}", nota: "engaña" }]} />
    </>
  );
}

export default function I5TasaEfectiva({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Interés compuesto · I5" titulo="Comparar opciones: la tasa efectiva" etiqueta="calculo-1/tasa-efectiva" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Calcúlala", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
