import { Aprender, T, F, E, S, P, K, Respuesta, Enunciado, PasoAPaso, Dice } from "../../comun/base.jsx";

/* I4 · Despejar el tiempo (con logaritmos) o la tasa (con raíces) en el interés compuesto. */

function P1({ listo, onFallo }) {
  const t = E("t");
  return (
    <>
      <T>¿En cuántos años se duplica una deuda al 6 % anual compuesto?</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `2${K("P")} = ${K("P")}(1{,}06)^{${t}}`, porque: "Duplicar es llegar a 2P." },
        { tex: `2 = (1{,}06)^{${t}}`, porque: "Dividimos entre P.",
          pregunta: { texto: "¿Qué dice que P desaparezca?", opciones: [
            { texto: "Que cualquier deuda al 6 % se duplica en el mismo tiempo.", bien: true, devolucion: "Exacto: el tiempo de duplicación no depende del monto." },
            { texto: "Que P vale 1.", bien: false, devolucion: "P puede valer cualquier cosa: se cancela en los dos lados." },
          ] } },
        { tex: `\\ln 2 = ${t}\\,\\ln 1{,}06`, porque: "ln a ambos lados; el exponente baja." },
        { tex: `${t} = \\dfrac{\\ln 2}{\\ln 1{,}06} \\approx ${E("11{,}9")}`, porque: "Casi 12 años." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de deuda pública." situacion="Una deuda crece al 4 % anual con capitalización continua."
        datos={`2 = e^{${P("0{,}04")}${E("t")}}`} pregunta="¿En cuántos años se duplica? (un decimal)" />
      <Respuesta tipo="numero" correcta={Math.log(2) / 0.04} tolerancia={0.06} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 0,04t = ln 2 → t ≈ 17,3 años."
        tipicos={[{ resp: 50, mensaje: "Te faltó el ln: 0,04t = ln 2 ≈ 0,693, no 2." }, { resp: Math.log(2) / 4, mensaje: "Usaste r = 4. El 4 % es 0,04." }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres auditor de un fondo público." situacion="El fondo pasó de 100 a 150 millones en 5 años, con interés compuesto anual."
        datos={`150 = 100(1 + ${P("r")})^{5}`} pregunta="¿Cuál fue la tasa r, en %? (un decimal)" />
      <Dice quien="gato">1 + r = 1,5 elevado a 1/5 ≈ 1,0845.</Dice>
      <Respuesta tipo="numero" correcta={(1.5 ** 0.2 - 1) * 100} tolerancia={0.06} onBien={listo} onFallo={onFallo} alAcertar="Exacto: r ≈ 0,0845, es decir 8,4 % anual."
        tipicos={[{ resp: 10, mensaje: "Eso sería interés simple: 50 % repartido en 5 años. Compuesto da menos: 8,4 %." }, { resp: 0.0845, mensaje: "Ese es r en decimal. Te piden el porcentaje: multiplica por 100." }]} />
    </>
  );
}

export default function I4Despejar({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Interés compuesto · I4" titulo="Despejar el tiempo o la tasa" etiqueta="calculo-1/despejar-interes" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "¿Cuándo se duplica?", C: P1 }, { titulo: "Continua", C: P2 }, { titulo: "La tasa", C: P3 }]} />
  );
}
