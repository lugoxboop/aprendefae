import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Respuesta, Enunciado, Deslizador, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec, tdec } from "../../comun/numeros.js";

/* L9 · Modelos A(t) = A₀e^{kt}: crecimiento (k > 0) y decaimiento (k < 0). Tiempo de duplicación ln 2 / k. */

const A0 = 50;

function P1({ listo }) {
  const [k, setK] = useState(0.04);
  const [vistos, setVistos] = useState({ c: true });
  const mover = (v) => { setK(v); const n = { ...vistos, [v > 0 ? "c" : "d"]: true }; setVistos(n); if (n.c && n.d) listo(); };
  const crece = k > 0;
  const T2 = Math.log(2) / Math.abs(k);
  const meta = crece ? 2 * A0 : A0 / 2;
  return (
    <>
      <T>Una población de <F t={K("50")} /> millones: <F t={`${S("A")}(${E("t")}) = ${K("50")}\\,e^{${P("k")}${E("t")}}`} />, con <F t={E("t")} /> en años.</T>
      <div className="c1-pizarra">
        <Plano margenIzq={34} x={[0, 70]} y={[0, 120]} marcas={10} marcasY={25} alto={200} rotuloX="t" rotuloY="A"
          curvas={[{ f: (t) => A0 * Math.exp(k * t), color: "s", desde: 0, hasta: 70 }]}
          rectas={[{ m: 0, b: meta, color: "tenue", guion: true }]}
          segmentos={T2 <= 70 ? [{ x1: T2, y1: 0, x2: T2, y2: meta, color: "e", guion: true, ancho: 2 }] : []}
          puntos={T2 <= 70 ? [{ id: "d", x: T2, y: meta, color: "p", etiqueta: `t ≈ ${dec(T2, 1)}`, dx: T2 > 45 ? -70 : 8, dy: crece ? -10 : -12 }] : []} />
        <p className="c1-estado" style={{ color: crece ? "var(--c1-ok)" : "var(--t-fac)" }}>
          {crece ? `Se duplica en ln 2 / k ≈ ${dec(T2, 1)} años` : `Se reduce a la mitad en ln 2 / |k| ≈ ${dec(T2, 1)} años`}
        </p>
      </div>
      <Deslizador etiqueta="Tasa k (por año)" valor={k} min={-0.1} max={0.1} paso={0.01} onCambio={(v) => v !== 0 && mover(Math.round(v * 100) / 100)} color="var(--t-fac)" formato={(v) => dec(v)} />
      <T dos>{vistos.c && vistos.d ? "k > 0: crecimiento. k < 0: decaimiento. Más grande |k|, más rápido." : "Prueba un k negativo."}</T>
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres demógrafo de una alcaldía." situacion="La población de la ciudad crece de forma continua al 3,5 % anual, con el modelo de abajo."
        datos={`${S("A")}(${E("t")}) = A_0\\,e^{${P("0{,}035")}${E("t")}}`} pregunta="¿En cuántos años se duplica? (un decimal)" />
      <Respuesta tipo="numero" correcta={Math.log(2) / 0.035} tolerancia={0.06} onBien={listo} onFallo={onFallo} alAcertar="Exacto: ln 2 / 0,035 ≈ 19,8 años."
        tipicos={[{ resp: Math.log(2) / 3.5, mensaje: "Usaste k = 3,5. El 3,5 % es 0,035." }]} />
      <Ficha titulo="Crecimiento exponencial" definicion={<>Una cantidad con tasa relativa de crecimiento constante k sigue <F t="A(t) = A_0 e^{kt}" />, donde A₀ es la cantidad inicial. Si k &gt; 0 crece; si k &lt; 0 decae. Se duplica (o se reduce a la mitad) en <F t="\ln 2/|k|" />.</>}
        ejemplos={[{ tex: "k = 0{,}02:\\ \\ln 2/0{,}02 \\approx 34{,}7", nota: "años para duplicarse" }]}
        contraejemplos={[{ tex: "k = 2 \\text{ para } 2\\,\\%", nota: "el porcentaje va como 0,02" }]} />
    </>
  );
}

export default function L9Crecimiento({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Exponenciales · L9" titulo="Crecimiento y decaimiento" etiqueta="calculo-1/crecimiento-exponencial" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Mueve la tasa", C: P1 }, { titulo: "Ahora tú", C: P2 }]} />
  );
}
