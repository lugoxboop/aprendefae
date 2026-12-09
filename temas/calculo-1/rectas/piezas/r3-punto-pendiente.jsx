import { Aprender, T, F, E, S, P, K, PasoAPaso, Respuesta, Enunciado, Dice } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* R3 · Forma punto-pendiente y − y₁ = m(x − x₁): ejemplo resuelto que se retira. */

const x = E("x"); const y = S("y");

function P1({ listo, onFallo }) {
  return (
    <>
      <T>El presupuesto crece <b>3</b> por año, y en el año <b>2</b> (desde 2020) era <b>46</b>. ¿Cuál es la recta?</T>
      <div className="c1-pizarra">
        <Plano x={[0, 8]} y={[30, 70]} marcas={1} marcasY={10} rotulosCada={2} alto={200} rectas={[{ m: 3, b: 40, color: "p" }]} puntos={[{ id: "p", x: 2, y: 46, color: "k", etiqueta: "(2, 46)" }]} />
      </div>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${y} - ${S("y_1")} = ${P("m")}(${x} - ${E("x_1")})`, porque: "La forma punto-pendiente: un punto conocido y la pendiente bastan." },
        { tex: `${y} - ${K("46")} = ${P("3")}(${x} - ${K("2")})`, porque: "Reemplazamos el punto (2, 46) y m = 3.",
          pregunta: { texto: "¿Por qué queda «x − 2» y no «x + 2»?", opciones: [
            { texto: "Porque la fórmula resta x₁, y x₁ = 2.", bien: true, devolucion: "Eso es. Con x = 2 el paréntesis da 0 y y = 46: la recta pasa por el punto." },
            { texto: "Porque 2 es positivo.", bien: false, devolucion: "No depende del signo de x₁: la fórmula siempre resta x₁. Si x₁ fuera −2, quedaría x − (−2) = x + 2." },
          ] } },
        { tex: `${y} = ${P("3")}${x} + ${K("40")}`, porque: "Si despejas y, sale la forma y = mx + b: en 2020 (x = 0) el presupuesto era 40." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <T>Ahora falta el paso de reemplazar. La recta pasa por <b>(1, 3)</b> con pendiente <b>2</b>.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${y} - ${S("y_1")} = ${P("m")}(${x} - ${E("x_1")})` },
        { tex: `${y} - 3 = 2(${x} - 1)`, hueco: { tipo: "recta", pide: "escribe la ecuación con el punto (1, 3) y m = 2.", correcta: { m: 2, b: 1 },
          tipicos: [{ resp: { m: 2, b: 5 }, mensaje: "Revisa el signo: la fórmula resta x₁. Con (1, 3) queda y − 3 = 2(x − 1)." }, { resp: { m: 3, b: 1 }, mensaje: "La pendiente es 2: va multiplicando el paréntesis." }],
          alAcertar: "Bien. Cualquier forma equivalente vale: y − 3 = 2(x − 1) o y = 2x + 1." } },
      ]} />
      <Dice quien="gato">Compruébalo: con x = 1, y − 3 = 2·0 = 0, así que y = 3. ¡Pasa por (1, 3)!</Dice>
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de un gobernador." situacion="La deuda de un departamento sube 4 mil millones por año. En el año 3 era 25 mil millones. x son los años; y, la deuda."
        datos={`${P("m")} = 4 \\qquad (${E("3")},\\ ${S("25")})`} pregunta="Escribe la ecuación de la recta." />
      <Respuesta tipo="recta" correcta={{ m: 4, b: 13 }} onBien={listo} onFallo={onFallo}
        alAcertar="Exacto: y − 25 = 4(x − 3), o sea y = 4x + 13."
        tipicos={[{ resp: { m: 4, b: 37 }, mensaje: "Revisa el signo: la fórmula resta x₁ = 3, así que queda (x − 3)." }, { resp: { m: 3, b: 13 }, mensaje: "La pendiente es 4, lo que sube por año." }]} />
    </>
  );
}

export default function R3PuntoPendiente({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Rectas · R3" titulo="Forma punto-pendiente" etiqueta="calculo-1/recta-punto-pendiente" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Un punto y una pendiente", C: P1 }, { titulo: "Falta un paso", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
