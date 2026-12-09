import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, Ficha, Dice } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* R6 · La recta como modelo: leer m (tasa, con unidades) y b (valor inicial). Puente explícito a la derivada (T8). */

const t = E("t");

function P1({ listo }) {
  const [hecho, setHecho] = useState({});
  const marcar = (k) => { const n = { ...hecho, [k]: true }; setHecho(n); if (n.m && n.b) listo(); };
  return (
    <>
      <T>El presupuesto de un programa social es <F t={`${S("P")} = ${P("3")}${t} + ${K("40")}`} /> (miles de millones; <F t={t} /> = años desde 2020; cifras de ejemplo).</T>
      <div className="c1-pizarra">
        <Plano x={[0, 8]} y={[30, 70]} marcasY={10} alto={190} rotuloX="t" rotuloY="P" rectas={[{ m: 3, b: 40, color: "p" }]} puntos={[{ id: "b", x: 0, y: 40, color: "k", etiqueta: "40", dx: 8 }]} />
      </div>
      <Opciones pregunta="¿Qué significa el 3?" onBien={() => marcar("m")} opciones={[
        { texto: "Cuánto aumenta el presupuesto cada año: 3 mil millones por año.", bien: true, devolucion: "Exacto. Es la pendiente, y sus unidades son (miles de millones) por (año)." },
        { texto: "El presupuesto en 2023.", bien: false, devolucion: "En 2023 (t = 3) el presupuesto es 3·3 + 40 = 49. El 3 es lo que se suma cada año." },
      ]} />
      {hecho.m && <Opciones pregunta="¿Y el 40?" onBien={() => marcar("b")} opciones={[
        { texto: "El presupuesto al final del periodo.", bien: false, devolucion: "No: b es el valor cuando t = 0, o sea al inicio (2020)." },
        { texto: "El presupuesto en 2020, cuando t = 0.", bien: true, devolucion: "Exacto: el valor inicial. Es el corte con el eje vertical." },
      ]} />}
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de un concejo." situacion="El presupuesto del programa es P = 3t + 40, en miles de millones, con t los años desde 2020."
        datos={`${S("P")} = ${P("3")}${t} + ${K("40")}`} pregunta="¿Cuánto será el presupuesto en 2025?" />
      <Respuesta tipo="numero" correcta={55} onBien={listo} onFallo={onFallo}
        alAcertar="Exacto: 2025 es t = 5, y 3·5 + 40 = 55 mil millones."
        tipicos={[{ resp: 6115, mensaje: "t no es el año: es cuántos años pasaron desde 2020. En 2025, t = 5." }, { resp: 15, mensaje: "Eso es lo que aumentó en 5 años. Falta sumar los 40 iniciales." }]} />
    </>
  );
}

function P3({ listo }) {
  return (
    <>
      <Dice quien="zorro">En una recta, la tasa de cambio es la misma siempre: 3 por año, hoy y en diez años.</Dice>
      <T>¿Y si el presupuesto crece cada vez más rápido? Entonces la tasa cambia en cada instante. Medir esa tasa <b>en un instante</b> es la <b>derivada</b>: la verás al final del curso.</T>
      <Ficha titulo="La recta como modelo" boton="Ver la ficha" definicion={<>En <F t={`y = ${P("m")}x + ${K("b")}`} />, <b>m</b> es la tasa de cambio constante (unidades de y por unidad de x) y <b>b</b> es el valor de y cuando x = 0.</>}
        ejemplos={[{ tex: "C = 2q + 500", nota: "costo: 500 fijo y 2 por unidad" }]} contraejemplos={[{ tex: "P = 40\\cdot 1{,}05^{t}", nota: "crece 5 % por año: no es recta (la tasa cambia)" }]} />
      <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={listo}>Entendido</button>
    </>
  );
}

export default function R6ModeloLineal({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Rectas · R6" titulo="La recta como modelo" etiqueta="calculo-1/modelo-lineal" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Lee la recta", C: P1 }, { titulo: "Ahora tú", C: P2 }, { titulo: "Lo que viene", C: P3 }]} />
  );
}
