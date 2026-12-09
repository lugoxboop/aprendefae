import { Aprender, T, F, E, S, P, K, Respuesta, Enunciado, PasoAPaso, Dice } from "../../comun/base.jsx";

/* L7 · Ecuaciones exponenciales: se aísla la exponencial y se aplica ln a ambos lados. */

function P1({ listo, onFallo }) {
  const t = E("t");
  return (
    <>
      <T>Un país de 50 millones crece según <F t={`${S("P")}(${t}) = 50e^{0{,}02${t}}`} />. ¿En cuántos años llega a 60 millones?</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `50e^{0{,}02${t}} = ${S("60")}`, porque: "Planteamos la ecuación." },
        { tex: `e^{0{,}02${t}} = ${K("1{,}2")}`, porque: "Dividimos entre 50: la exponencial queda sola.",
          pregunta: { texto: "¿Por qué dividir antes de aplicar ln?", opciones: [
            { texto: "Para que el ln quede sobre la exponencial sola.", bien: true, devolucion: "Exacto: ln(e^algo) = algo. Con el 50 pegado sería ln 50 + …, más largo." },
            { texto: "Porque el ln no se puede aplicar si hay un 50.", bien: false, devolucion: "Se podría, pero quedaría ln 50 + 0,02t. Aislar primero es más limpio." },
          ] } },
        { tex: `0{,}02${t} = \\ln ${K("1{,}2")}`, porque: "ln a ambos lados: ln(eˣ) = x." },
        { tex: `${t} = \\dfrac{\\ln 1{,}2}{0{,}02} \\approx ${E("9{,}1")}`, porque: "Unos 9 años." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Ahora te toca el último paso.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `e^{${x}} = ${S("5")}`, porque: "La exponencial ya está sola." },
        { tex: `${x} = \\ln ${S("5")}`, porque: "Aplicamos ln." },
        { tex: `${x} \\approx ${E("1{,}61")}`, hueco: { tipo: "numero", pide: "calcula x = ln 5 con dos decimales (ln 5 ≈ 1,609).", correcta: Math.log(5), tolerancia: 0.006,
          tipicos: [{ resp: 5 / Math.E, mensaje: "Dividiste 5/e. El exponente no baja dividiendo: se aplica ln." }], alAcertar: "Bien: x = ln 5 ≈ 1,61." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de hacienda municipal." situacion="La deuda de un municipio, en miles de millones, sigue el modelo de abajo, con t en años. Hoy es 100."
        datos={`${S("D")}(${E("t")}) = 100e^{0{,}05${E("t")}}`} pregunta="¿En cuántos años llega a 200? (un decimal)" />
      <Respuesta tipo="numero" correcta={Math.log(2) / 0.05} tolerancia={0.06} onBien={listo} onFallo={onFallo} alAcertar="Exacto: e elevado a 0,05t = 2 → t = ln 2 / 0,05 ≈ 13,9 años."
        tipicos={[{ resp: 40, mensaje: "Te faltó el ln: 0,05t = ln 2, no 2." }, { resp: 20, mensaje: "Eso es 1/0,05. Arriba va ln 2 ≈ 0,693, no 1." }]} />
      <Dice quien="gato">Comprueba: 100·e elevado a (0,05·13,9) ≈ 100·2 = 200.</Dice>
    </>
  );
}

export default function L7EcuacionExponencial({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Exponenciales · L7" titulo="Ecuaciones exponenciales" etiqueta="calculo-1/ecuacion-exponencial" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Paso a paso", C: P1 }, { titulo: "Te falta uno", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
