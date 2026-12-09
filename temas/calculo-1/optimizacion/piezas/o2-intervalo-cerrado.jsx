import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, PasoAPaso } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* O2 · Método del intervalo cerrado: candidatos = números críticos dentro + los dos extremos. Predice: el máximo está en el borde. */

const g = (x) => x * x - 4 * x + 5;

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <T><F t={`${S("g")}(${E("x")}) = ${E("x")}^2 - 4${E("x")} + 5`} /> en <F t="[0,\ 5]" />. Su derivada se anula en <F t={E("x = 2")} />.</T>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="¿Dónde está el máximo en [0, 5]?" opciones={[
        { texto: "En x = 2, donde g′ = 0.", bien: false, devolucion: "En x = 2 hay un valle: g(2) = 1 es el mínimo. El máximo está en un borde." },
        { texto: "En x = 5, un borde del intervalo.", bien: true, devolucion: "Exacto: g(5) = 10. Los bordes también son candidatos." },
      ]} />
      {rev && <div className="c1-pizarra c1-entra"><Plano x={[0, 5]} y={[0, 11]} marcasY={2} alto={200}
        curvas={[{ f: g, color: "s", desde: 0, hasta: 5 }]}
        puntos={[{ id: "a", x: 0, y: 5, color: "e", etiqueta: "g(0) = 5", dx: 8, dy: 4 }, { id: "b", x: 2, y: 1, color: "p", etiqueta: "g(2) = 1", dx: 8, dy: 20 }, { id: "c", x: 5, y: 10, color: "k", etiqueta: "g(5) = 10", dx: -74, dy: 4 }]} /></div>}
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Máximo de <F t={`${S("f")}(${x}) = ${x}^3 - 3${x}`} /> en <F t="[0,\ 3]" />.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `3${x}^2 - 3 = 0 \\Rightarrow ${x} = \\pm 1`, porque: "Números críticos: f′(x) = 3x² − 3 se iguala a 0." },
        { tex: `${E("x = 1")}\\ \\text{(se descarta } {-1}\\text{)}`, porque: "Solo cuentan los críticos dentro del intervalo.",
          pregunta: { texto: "¿Por qué se descarta x = −1?", opciones: [
            { texto: "Porque no está en [0, 3].", bien: true, devolucion: "Exacto: fuera del intervalo no compite." },
            { texto: "Porque es negativo.", bien: false, devolucion: "No es por el signo: en [−3, 0] sí contaría. Se descarta por estar fuera de [0, 3]." },
          ] } },
        { tex: `${S("f")}(0) = 0, \\quad ${S("f")}(1) = -2`, porque: "Evaluamos el borde izquierdo y el crítico." },
        { tex: `${S("f")}(${E("3")}) = ${K("18")}`, hueco: { tipo: "numero", pide: "evalúa f en el borde x = 3.", correcta: 18,
          tipicos: [{ resp: 0, mensaje: "Ese es f(0). Calcula f(3) = 27 − 9." }], alAcertar: "Bien: el máximo en [0, 3] es 18, en el borde x = 3." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres logístico de una jornada electoral." situacion="El costo por día es g(x) = x² − 4x + 5, en millones, y la jornada dura entre 3 y 5 días. La derivada g′(x) = 2x − 4 se anula en x = 2."
        pregunta="¿Cuál es el costo mínimo en [3, 5]?" />
      <Respuesta tipo="numero" correcta={2} onBien={listo} onFallo={onFallo} alAcertar="Exacto: x = 2 queda fuera; g(3) = 2 y g(5) = 10, así que el mínimo es 2."
        tipicos={[{ resp: 1, mensaje: "g(2) = 1, pero x = 2 no está en [3, 5]. Compara solo los bordes." }, { resp: 3, mensaje: "Ese es el día. Te piden el costo: g(3)." }]} />
    </>
  );
}

export default function O2IntervaloCerrado({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Optimización · O2" titulo="Método del intervalo cerrado" etiqueta="calculo-1/intervalo-cerrado" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Paso a paso", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
