import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, PasoAPaso } from "../../comun/base.jsx";

/* Z3 · Ingreso marginal y utilidad marginal: U = I − C, así que U′ = I′ − C′. Mismo programa de talleres de Z2. */

function P1({ listo, onFallo }) {
  const q = E("q");
  return (
    <>
      <T>La fundación vende cada taller a municipios: ingreso <F t={`${S("I")}(${q}) = 50${q} - ${q}^2`} />; costo <F t={`${S("C")}(${q}) = 100 + 12${q} + 0{,}5${q}^2`} />.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${S("U")} = ${S("I")} - ${S("C")}`, porque: "La utilidad es lo que entra menos lo que cuesta." },
        { tex: `${S("U")}' = ${S("I")}' - ${S("C")}'`, porque: "La derivada de una resta es la resta de las derivadas.",
          pregunta: { texto: "¿Por qué se resta C′ y no se usa solo I′?", opciones: [
            { texto: "Porque cada taller extra también cuesta.", bien: true, devolucion: "Exacto: el ingreso extra no es ganancia hasta descontar el costo extra." },
            { texto: "Porque C′ siempre es mayor que I′.", bien: false, devolucion: "No siempre: al comienzo I′ es mayor. Se resta porque U = I − C." },
          ] } },
        { tex: `${S("U")}' = (50 - 2${q}) - (12 + ${q})`, porque: "Derivamos el ingreso y el costo." },
        { tex: `${S("U")}'(${q}) = ${P(`38 - 3${q}`)}`, porque: "Quitamos paréntesis y agrupamos: 50 − 12 y −2q − q." },
        { tex: `${S("U")}'(${E("6")}) = ${P("20")}`, hueco: { tipo: "numero", pide: "evalúa U′ en q = 6.", correcta: 20,
          tipicos: [{ resp: 38, mensaje: "Eso es I′(6), solo el ingreso marginal. Falta restar C′(6) = 18." }], alAcertar: "Bien: el taller 7 deja cerca de 20 millones más de utilidad." } },
      ]} />
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <T>Con <F t={`${S("U")}'(${E("q")}) = 38 - 3${E("q")}`} />: <F t={`${S("U")}'(${E("15")}) = ${P("-7")}`} />.</T>
      <Opciones compromiso onBien={listo} pregunta="Ya van 15 talleres. ¿Conviene dictar el 16?" opciones={[
        { texto: "No: la utilidad bajaría cerca de 7 millones.", bien: true, devolucion: "Exacto. U′ < 0: el taller extra cuesta más de lo que deja." },
        { texto: "Sí: todavía entra dinero por cada taller.", bien: false, devolucion: "Entra dinero (I′ > 0), pero cuesta más de lo que entra. Manda el signo de U′, no el de I′." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista financiero de la fundación." situacion="Para q talleres, el ingreso marginal es I′(q) = 50 − 2q y el costo marginal es C′(q) = 12 + q, en millones."
        datos={`\\begin{gathered} ${S("I")}'(${E("q")}) = 50 - 2${E("q")} \\\\ ${S("C")}'(${E("q")}) = 12 + ${E("q")} \\end{gathered}`} pregunta="¿Cuál es la utilidad marginal en q = 10?" />
      <Respuesta tipo="numero" correcta={8} onBien={listo} onFallo={onFallo} alAcertar="Exacto: U′(10) = 30 − 22 = 8 millones por taller."
        tipicos={[{ resp: 30, mensaje: "Eso es I′(10). La utilidad marginal resta el costo marginal: 30 − 22." }, { resp: 22, mensaje: "Eso es C′(10). Calcula I′(10) − C′(10)." }]} />
    </>
  );
}

export default function Z3UtilidadMarginal({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Razones de cambio · Z3" titulo="Ingreso y utilidad marginal" etiqueta="calculo-1/ingreso-utilidad-marginal" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Paso a paso", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
