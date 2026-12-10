import { useState } from "react";
import { Aprender, T, F, E, K, Opciones, PasoAPaso, Respuesta, Enunciado } from "../../comun/base.jsx";
import { Recta } from "../../comun/graficos.jsx";

/* D8 · Ecuaciones y desigualdades con valor absoluto, siempre con la imagen de la distancia. */

const x = E("x");

function P1b(props) {
  const [ok, setOk] = useState(false);
  return (
    <>
      <div className="c1-pizarra">
        <F t={`|${x} - ${K("5")}| = 2`} bloque />
        <Recta min={0} max={10} tramos={ok ? [{ a: 3, b: 7, ac: false, bc: false, color: "k" }] : []}
          puntos={[{ id: "c", x: 5, color: "k", etiqueta: "5", arriba: false }, ...(ok ? [{ id: "a", x: 3, color: "e", etiqueta: "3" }, { id: "b", x: 7, color: "e", etiqueta: "7" }] : [])]} />
      </div>
      <T>Se lee: «x está a distancia 2 del 5». ¿Qué números cumplen?</T>
      <Opciones compromiso onBien={() => { setOk(true); props.listo(); }} opciones={[
        { tex: "x = 7", bien: false, devolucion: "7 sí está a 2 del 5. Pero hay otro, del otro lado: 3. Son dos: x = 3 o x = 7." },
        { tex: "x = 3 \\;\\text{ o }\\; x = 7", bien: true, devolucion: "Exacto: una distancia se puede medir hacia los dos lados." },
        { tex: "x = -3 \\;\\text{ o }\\; x = 7", bien: false, devolucion: "−3 está a 8 del 5. Es 5 − 2 = 3 y 5 + 2 = 7." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
      { tex: `|${E("p")} - ${K("52")}| \\le ${K("3")}`, porque: "La encuesta: p está a 3 o menos de 52." },
      { tex: `-3 \\le ${E("p")} - 52 \\le 3`, porque: "«A distancia ≤ 3» es lo mismo que «entre −3 y 3» de diferencia.",
        pregunta: { texto: "¿Por qué aparece −3 a la izquierda?", opciones: [
          { texto: "Porque p puede quedar por debajo de 52 hasta en 3.", bien: true, devolucion: "Eso es: p − 52 puede ser negativa (p menor que 52), pero no menos de −3." },
          { texto: "Porque el valor absoluto cambia el signo de todo.", bien: false, devolucion: "No cambia el signo de todo: dice que la diferencia p − 52 está entre −3 y 3." },
        ] } },
      { tex: `${K("49")} \\le ${E("p")} \\le ${K("55")}`, porque: "Sumamos 52 a las tres partes (desigualdad doble)." },
      { tex: `${E("p")} \\in [${K("49")},\\ ${K("55")}]` },
    ]} />
  );
}

function P3({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <div className="c1-pizarra"><F t={`|${x}| > ${K("3")}`} bloque />
        <Recta min={-6} max={6} tramos={rev ? [{ a: -Infinity, b: -3, ac: false, bc: false, color: "p" }, { a: 3, b: Infinity, ac: false, bc: false, color: "p" }] : []}
          puntos={[{ id: "o", x: 0, color: "k", etiqueta: "0", arriba: false }]} />
      </div>
      <Opciones compromiso onBien={() => { setRev(true); listo(); }} pregunta="«Más lejos de 3 del 0». ¿Qué números son?" opciones={[
        { tex: "-3 < x < 3", bien: false, devolucion: "Esos son los cercanos al 0. Los lejanos están afuera: x < −3 o x > 3. Dos pedazos." },
        { tex: "x < -3 \\;\\text{ o }\\; x > 3", bien: true, devolucion: "Exacto: «lejos» se sale por los dos lados. Por eso son dos pedazos y se unen con ∪." },
      ]} />
      {rev && <T dos><b>Cerca</b> (&lt;, ≤) da un solo pedazo: desigualdad doble. <b>Lejos</b> (&gt;, ≥) da dos pedazos: se unen con ∪.</T>}
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <T>Ahora tú, de principio a fin.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `|2${x} - 1| < ${K("5")}` },
        { tex: `-5 < 2${x} - 1 < 5`, porque: "Cerca: un solo pedazo, desigualdad doble." },
        { tex: `-2 < ${x} < 3`, hueco: { tipo: "intervalo", pide: "suma 1 y divide entre 2 las tres partes. Escribe el intervalo.", correcta: "(-2, 3)",
          tipicos: [{ resp: "(-4, 6)", mensaje: "Sumaste 1, pero falta dividir las tres partes entre 2." }, { resp: "(-3, 2)", mensaje: "Revisa: −5 + 1 = −4 y 5 + 1 = 6; luego entre 2." }, { resp: "(-∞,-2) ∪ (3,∞)", mensaje: "Es «<»: cerca. Da un solo pedazo, no dos." }],
          alAcertar: "Bien: (−2, 3)." } },
      ]} />
    </>
  );
}

function P5({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista electoral." situacion="Un sondeo es «atípico» si se aleja más de 4 puntos del promedio, 45 %. Un sondeo da s %."
        datos={`|${E("s")} - ${K("45")}| > ${K("4")}`} pregunta="¿Qué valores de s son atípicos?" />
      <Respuesta tipo="intervalo" correcta="s<41 o s>49" onBien={listo} onFallo={onFallo}
        alAcertar="Exacto: lejos de 45 por los dos lados: s < 41 o s > 49."
        tipicos={[{ resp: "(41, 49)", mensaje: "Esos son los normales (cerca). «Más de 4» es lejos: dos pedazos." }, { resp: "s>49", mensaje: "Ese es un lado. También es atípico quedar 4 puntos por debajo." }, { resp: "s<=41 o s>=49", mensaje: "«Más de 4»: los que están justo a 4 (41 y 49) no son atípicos." }]} />
    </>
  );
}

export default function D8ValorAbsolutoDesigualdad({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Desigualdades · D8" titulo="Valor absoluto en ecuaciones y desigualdades" etiqueta="calculo-1/desigualdad-valor-absoluto" terminar={terminar} onFallo={onFallo}
      pantallas={[
        { titulo: "Dos números a la misma distancia", C: P1b },
        { titulo: "Cerca: un pedazo", C: P2 },
        { titulo: "Lejos: dos pedazos", C: P3 },
        { titulo: "Falta el último paso", C: P4 },
        { titulo: "Ahora tú", C: P5 },
      ]} />
  );
}

