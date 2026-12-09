import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Enunciado, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";
import { C, dC } from "./comun-costo.js";

/* Z2 · Costo marginal: la derivada C′(q) se parece mucho al costo del taller q + 1. Se ve con dos barras y la tangente. */

function P1({ listo }) {
  const [q, setQ] = useState(4);
  const [vistos, setVistos] = useState(new Set([4]));
  const mover = (v) => { setQ(v); const n = new Set(vistos).add(v); setVistos(n); if (n.size >= 3) listo(); };
  const real = C(q + 1) - C(q); const m = dC(q); const tope = 40;
  return (
    <>
      <T>Costo de ejemplo de un programa: <F t={`${S("C")}(${E("q")}) = 100 + 12${E("q")} + 0{,}5${E("q")}^2`} />, en millones, con q talleres.</T>
      <div className="c1-pizarra">
        <Plano x={[0, 22]} y={[0, 620]} marcas={2} marcasY={100} alto={190} rotuloX="q" rotuloY="C" margenIzq={38}
          curvas={[{ f: C, color: "s", desde: 0, hasta: 22 }]}
          rectas={[{ m, b: C(q) - m * q, color: "p", ancho: 2 }]}
          puntos={[{ id: "a", x: q, y: C(q), color: "k" }, { id: "b", x: q + 1, y: C(q + 1), color: "e" }]} />
        <div className="c1-barras" aria-live="polite">
          <div className="c1-barra" style={{ "--c": "var(--t-cte)", "--w": `${(real / tope) * 100}%` }}><span>Taller {q + 1}, exacto</span><i /><b>{dec(real, 1)}</b></div>
          <div className="c1-barra" style={{ "--c": "var(--t-fac)", "--w": `${(m / tope) * 100}%` }}><span>C′({q}), tangente</span><i /><b>{dec(m, 1)}</b></div>
        </div>
      </div>
      <Deslizador etiqueta="Talleres q" valor={q} min={2} max={20} onCambio={mover} color="var(--t-lin)" />
      <T dos>{vistos.size >= 3 ? "Siempre difieren en 0,5: la curva se dobla un poco entre q y q + 1. Por eso C′(q) es una buena aproximación." : "Mueve q y compara las dos barras."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <T>Con el mismo programa, <F t={`${S("C")}'(${E("10")}) = ${P("22")}`} />.</T>
      <Opciones compromiso onBien={listo} pregunta="¿Qué dice ese 22?" opciones={[
        { texto: "Dictar el taller 11 cuesta cerca de 22 millones.", bien: true, devolucion: "Exacto: el costo marginal es el costo aproximado de una unidad más." },
        { texto: "Dictar los 10 talleres cuesta 22 millones.", bien: false, devolucion: "Eso sería C(10), el costo total, y vale 270. C′(10) es lo que cuesta, más o menos, el siguiente." },
      ]} />
      <Ficha titulo="Costo marginal" definicion={<>Es <F t={`${S("C")}'(${E("q")})`} />, la razón de cambio del costo total respecto a la cantidad. Aproxima el costo de producir una unidad más: <F t={`${S("C")}'(${E("q")}) \\approx ${S("C")}(${E("q")}+1) - ${S("C")}(${E("q")})`} />.</>}
        ejemplos={[{ tex: "C'(10) = 22", nota: "el taller 11 cuesta ≈ 22" }]}
        contraejemplos={[{ tex: "C'(10) = C(10)", nota: "el marginal no es el costo total" }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres jefe de presupuesto del programa." situacion="El costo de dictar q talleres es C(q) = 100 + 12q + 0,5q², en millones. Su derivada es C′(q) = 12 + q."
        datos={`${S("C")}'(${E("q")}) = 12 + ${E("q")}`} pregunta="¿Cuál es el costo marginal en q = 16?" />
      <Respuesta tipo="numero" correcta={28} onBien={listo} onFallo={onFallo} alAcertar="Exacto: C′(16) = 28. El taller 17 cuesta cerca de 28 millones."
        tipicos={[{ resp: 420, mensaje: "Eso es C(16), el costo total. Te piden el marginal, C′(16)." }, { resp: 28.5, mensaje: "Ese es el costo exacto del taller 17. El marginal es la derivada: C′(16)." }]} />
    </>
  );
}

export default function Z2CostoMarginal({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Razones de cambio · Z2" titulo="Costo marginal" etiqueta="calculo-1/costo-marginal" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Un taller más", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
