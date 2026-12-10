import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, Ficha } from "../../comun/base.jsx";

/* Z5 · Leer la tasa: una derivada se dice en una frase con valor de la entrada, sentido, magnitud y unidades. */

const PIEZAS = [
  { c: "var(--t-lin)", t: "En el mes 2", q: "¿dónde?", n: "el valor de la entrada" },
  { c: "var(--t-cuad)", t: "la aprobación", q: "¿qué cambia?", n: "la salida" },
  { c: "var(--c1-ok)", t: "aumenta", q: "¿sube o baja?", n: "el signo de la derivada" },
  { c: "var(--t-fac)", t: "a razón de 4", q: "¿qué tan rápido?", n: "el valor, sin signo" },
  { c: "var(--t-cte)", t: "puntos por mes", q: "¿en qué unidades?", n: "salida por entrada" },
];

function P1({ listo }) {
  const [k, setK] = useState(0);
  const sig = () => { const n = k + 1; setK(n); if (n >= PIEZAS.length - 1) listo(); };
  return (
    <>
      <T>El número solo no dice nada. <F t={`${S("A")}'(${E("2")}) = ${P("4")}`} /> se dice en una frase de cinco piezas:</T>
      <div className="c1-pizarra">
        <p className="c1-frase" aria-live="polite">
          {PIEZAS.slice(0, k + 1).map((x, i) => <span key={i} style={{ "--c": x.c }}>{x.t}</span>).reduce((a, b, i) => (i ? [...a, " ", b] : [b]), [])}{k >= PIEZAS.length - 1 ? "." : " …"}
        </p>
        <div className="c1-tramos">
          {PIEZAS.slice(0, k + 1).map((x, i) => <div key={i} className="c1-tramo c1-tramo--fila" style={{ "--c": x.c }} data-activo={i === k ? "1" : "0"}><b style={{ color: x.c }}>{x.q}</b>{x.n}</div>)}
        </div>
      </div>
      {k < PIEZAS.length - 1 && <button type="button" className="c1-boton c1-boton-2" onClick={sig}>Siguiente pieza</button>}
      {k >= PIEZAS.length - 1 && <Ficha titulo="Interpretar la derivada" definicion={<><F t={`f'(${E("a")}) = ${P("m")}`} /> se lee: cuando la entrada vale a, la salida aumenta (si m &gt; 0) o disminuye (si m &lt; 0) a razón de |m| unidades de salida por unidad de entrada.</>}
        ejemplos={[{ tex: "A'(2) = 4", nota: "en el mes 2, la aprobación aumenta 4 puntos por mes" }]}
        contraejemplos={[{ tex: "A'(2) = 4", nota: "«la aprobación es 4»: confunde A′ con A" }]} />}
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <T>Demanda de pasajes <F t={`${S("D")}(${E("p")})`} />, en miles, con p el precio en miles de pesos: <F t={`${S("D")}'(${E("3")}) = ${P("-1{,}5")}`} />.</T>
      <Opciones onBien={listo} pregunta="¿Qué frase lo dice completo?" opciones={[
        { texto: "Con precio 3, la demanda baja a razón de 1,5 mil pasajes por cada mil pesos.", bien: true, devolucion: "Exacto: entrada, sentido, valor y unidades." },
        { texto: "Con precio 3, se venden 1,5 mil pasajes menos en total que antes.", bien: false, devolucion: "No es un total: es un ritmo, mil pasajes por cada mil pesos de precio." },
        { texto: "Con precio 3, la demanda es de −1,5 mil pasajes en ese momento.", bien: false, devolucion: "Eso confunde D′ con D. Una demanda no es negativa; lo negativo es su ritmo." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un ministerio." situacion="La población rural de una región, en miles, cumple R′(4) = −2, con t en años. Vas a escribir: «En el año 4, la población rural disminuye a razón de ___ mil personas por año»."
        pregunta="¿Qué número completa la frase?" />
      <Respuesta tipo="numero" correcta={2} onBien={listo} onFallo={onFallo} alAcertar="Exacto: el signo ya lo dice «disminuye»; la razón se escribe sin signo, 2 mil por año."
        tipicos={[{ resp: -2, mensaje: "«Disminuye» ya dice el signo. Si escribes −2, la frase diría que baja a razón de menos dos: sube." }]} />
    </>
  );
}

export default function Z5LeerTasa({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Razones de cambio · Z5" titulo="Leer la tasa en una frase" etiqueta="calculo-1/interpretar-derivada" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "La frase", C: P1 }, { titulo: "Elige", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
