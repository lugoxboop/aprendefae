import { Aprender, T, F, E, S, P, K, Respuesta, Enunciado, PasoAPaso } from "../../comun/base.jsx";

/* Z1 · Razón de cambio en contexto: el mismo procedimiento con distinto disfraz (aprobación, gasto, población). */

function P1({ listo, onFallo }) {
  const t = E("t");
  return (
    <>
      <T>Aprobación de ejemplo <F t={`${S("A")}(${t}) = 40 + 8${t} - ${t}^2`} />, en %, con t en meses. ¿Qué tan rápido cambia en el mes 2?</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${S("A")}'(${t}) = 8 - 2${t}`, porque: "Derivamos (regla de la potencia)." },
        { tex: `${S("A")}'(${E("2")}) = 8 - 4 = ${P("4")}`, porque: "Evaluamos en t = 2." },
        { tex: `${P("4")}\\ \\tfrac{\\text{puntos}}{\\text{mes}}`, porque: "Unidades: las de A (puntos) por las de t (mes).",
          pregunta: { texto: "¿Por qué «puntos por mes»?", opciones: [
            { texto: "Porque A se mide en puntos y t en meses.", bien: true, devolucion: "Exacto: (unidad de la salida) por (unidad de la entrada)." },
            { texto: "Porque la derivada siempre es por mes.", bien: false, devolucion: "Depende de la entrada: aquí t está en meses." },
          ] } },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const t = E("t");
  return (
    <>
      <T>Mismo procedimiento, otro disfraz: gasto <F t={`${S("G")}(${t}) = 2${t}^2 + 100`} />, en miles de millones, con t en años.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${S("G")}'(${t}) = 4${t}`, porque: "Derivamos." },
        { tex: `${S("G")}'(${E("5")}) = ${P("20")}`, hueco: { tipo: "numero", pide: "evalúa G′ en t = 5.", correcta: 20,
          tipicos: [{ resp: 150, mensaje: "Eso es G(5), el gasto. Te piden G′(5), qué tan rápido cambia." }], alAcertar: "Bien: 20 miles de millones por año." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres demógrafo de una gobernación." situacion="Un modelo de ejemplo da la población P(t) de un departamento, en millones, con t en años desde hoy. Su derivada está abajo."
        datos={`${S("P")}'(${E("t")}) = 0{,}5\\,e^{0{,}01${E("t")}}`} pregunta="¿A qué ritmo crece hoy, en millones por año?" />
      <Respuesta tipo="numero" correcta={0.5} onBien={listo} onFallo={onFallo} alAcertar="Exacto: P′(0) = 0,5·e⁰ = 0,5 millones de personas por año."
        tipicos={[{ resp: 50, mensaje: "Eso es P(0), la población. El ritmo es P′(0)." }]} />
    </>
  );
}

export default function Z1Razon({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Razones de cambio · Z1" titulo="Razón de cambio en contexto" etiqueta="calculo-1/razon-de-cambio" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Aprobación", C: P1 }, { titulo: "Gasto", C: P2 }, { titulo: "Población", C: P3 }]} />
  );
}
