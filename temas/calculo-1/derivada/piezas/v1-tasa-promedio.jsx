import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Deslizador, Respuesta, Enunciado, PasoAPaso } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec, tdec } from "../../comun/numeros.js";
import { A } from "./comun-aprobacion.js";

/* V1 · Tasa de cambio promedio = pendiente de la secante = [f(b) − f(a)] / (b − a). Es la pendiente de T2. */

function P1({ listo }) {
  const [b, setB] = useState(3);
  const [movido, setMovido] = useState(false);
  const mover = (v) => { setB(v); if (!movido) { setMovido(true); listo(); } };
  const m = (A(b) - A(1)) / (b - 1);
  return (
    <>
      <T>La aprobación (ejemplo) <F t={`${S("A")}(${E("t")}) = 40 + 8${E("t")} - ${E("t")}^2`} />, en %, con <F t={E("t")} /> en meses. Del mes 1 al mes <F t={E("b")} />:</T>
      <div className="c1-pizarra">
        <Plano x={[0, 8]} y={[30, 60]} marcasY={10} alto={200} rotuloX="t" rotuloY="A"
          curvas={[{ f: A, color: "s", desde: 0, hasta: 8 }]} rectas={[{ m, b: A(1) - m, color: "p" }]}
          puntos={[{ id: "a", x: 1, y: A(1), color: "k" }, { id: "b", x: b, y: A(b), color: "k" }]} />
        <F t={`\\dfrac{${S("A")}(${E(b)}) - ${S("A")}(${E(1)})}{${E(b)} - ${E(1)}} = \\dfrac{${A(b) - A(1)}}{${b - 1}} = ${P(tdec(m))}`} bloque chica />
      </div>
      <Deslizador etiqueta="Mes final b" valor={b} min={2} max={7} onCambio={mover} color="var(--t-lin)" />
      <T dos>Es la pendiente de la recta rosa (la secante): puntos por mes, en promedio.</T>
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
      { tex: `${S("A")}(${E("3")}) = 55,\\quad ${S("A")}(${E("1")}) = 47`, porque: "Evaluamos en los dos meses." },
      { tex: `\\dfrac{55 - 47}{3 - 1}`, porque: "Lo que cambió A, entre lo que cambió t, en el mismo orden.",
        pregunta: { texto: "¿Por qué el mismo orden arriba y abajo?", opciones: [
          { texto: "Porque si no, el signo sale al revés.", bien: true, devolucion: "Exacto: (47 − 55)/(3 − 1) daría −4, como si bajara." },
          { texto: "Da igual el orden.", bien: false, devolucion: "No da igual: arriba y abajo deben ir del mismo punto al otro." },
        ] } },
      { tex: `= ${P("4")}\\ \\tfrac{\\text{puntos}}{\\text{mes}}`, porque: "En promedio, sube 4 puntos por mes." },
    ]} />
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de presupuesto." situacion="El presupuesto de educación de un departamento (ejemplo) fue 300 en 2020 y 420 en 2024, en miles de millones."
        pregunta="¿Cuál fue la tasa de cambio promedio, en miles de millones por año?" />
      <Respuesta tipo="numero" correcta={30} onBien={listo} onFallo={onFallo} alAcertar="Exacto: (420 − 300)/(2024 − 2020) = 120/4 = 30 por año."
        tipicos={[{ resp: 120, mensaje: "Eso es el cambio total. Falta dividir entre los 4 años." }, { resp: -30, mensaje: "Revisa el orden: el presupuesto subió." }]} />
    </>
  );
}

export default function V1TasaPromedio({ terminar, onFallo }) {
  return (
    <Aprender rotulo="La derivada · V1" titulo="Tasa de cambio promedio" etiqueta="calculo-1/tasa-promedio" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "La secante", C: P1 }, { titulo: "Paso a paso", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
