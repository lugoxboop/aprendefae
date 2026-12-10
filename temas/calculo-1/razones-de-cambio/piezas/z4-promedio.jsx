import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Enunciado } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";
import { C, dC, prom } from "./comun-costo.js";

/* Z4 · Costo promedio vs. marginal. Predice con la nota de un curso; luego el simulador muestra que el promedio baja mientras el marginal va por debajo. */

function P1({ listo }) {
  return (
    <>
      <T>Llevas promedio <F t={K("4{,}0")} /> en un curso. En el siguiente parcial sacas <F t={P("3{,}0")} />.</T>
      <Opciones compromiso onBien={listo} pregunta="¿Qué le pasa a tu promedio?" opciones={[
        { texto: "Baja, porque la nota nueva está por debajo.", bien: true, devolucion: "Exacto. Y con los costos pasa igual: si la unidad nueva (el marginal) cuesta menos que el promedio, el promedio baja." },
        { texto: "Sube, porque sumas una nota más.", bien: false, devolucion: "Sumar una nota menor que el promedio lo jala hacia abajo. Con los costos pasa igual: un marginal bajo baja el promedio." },
      ]} />
    </>
  );
}

function P2({ listo }) {
  const [q, setQ] = useState(6);
  const [lados, setLados] = useState({ a: true, b: false });
  const mover = (v) => { setQ(v); const n = { a: lados.a || v < 14, b: lados.b || v > 15 }; setLados(n); if (n.a && n.b) listo(); };
  const c = prom(q); const m = dC(q); const baja = m < c;
  return (
    <>
      <T>Promedio <F t={`${S("c")}(${E("q")}) = \\tfrac{${S("C")}(${E("q")})}{${E("q")}}`} /> (violeta) y marginal <F t={`${P("C'")}(${E("q")})`} /> (rosa).</T>
      <div className="c1-pizarra">
        <Plano x={[0, 24]} y={[0, 44]} marcas={2} marcasY={10} alto={200} rotuloX="q" rotuloY="$"
          curvas={[{ f: prom, color: "s", desde: 3.5, hasta: 24 }, { f: dC, color: "p", desde: 0, hasta: 24 }]}
          puntos={[{ id: "c", x: q, y: c, color: "s" }, { id: "m", x: q, y: m, color: "p" }]} />
        <div className="c1-barras" aria-live="polite">
          <div className="c1-barra" style={{ "--c": "var(--t-cuad)", "--w": `${(c / 44) * 100}%` }}><span>Promedio c({q})</span><i /><b>{dec(c, 1)}</b></div>
          <div className="c1-barra" style={{ "--c": "var(--t-fac)", "--w": `${(m / 44) * 100}%` }}><span>Marginal C′({q})</span><i /><b>{dec(m, 1)}</b></div>
        </div>
      </div>
      <Deslizador etiqueta="Talleres q" valor={q} min={4} max={22} onCambio={mover} color="var(--t-lin)" />
      <T dos>{baja ? "El marginal va por debajo: el promedio todavía baja." : "El marginal ya pasó al promedio: ahora el promedio sube."}{lados.a && lados.b ? " Se cruzan donde el promedio es mínimo (q ≈ 14)." : ""}</T>
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres jefe de presupuesto del programa." situacion="Dictar 10 talleres cuesta en total C(10) = 270 millones. El costo marginal en ese punto es C′(10) = 22 millones."
        pregunta="¿Cuál es el costo promedio por taller en q = 10?" />
      <Respuesta tipo="numero" correcta={27} onBien={listo} onFallo={onFallo} alAcertar="Exacto: c(10) = 270/10 = 27. Como el marginal (22) va por debajo, el promedio todavía baja."
        tipicos={[{ resp: 22, mensaje: "Ese es el marginal. El promedio reparte el total: C(10)/10." }, { resp: 270, mensaje: "Ese es el costo total. Divídelo entre los 10 talleres." }]} />
    </>
  );
}

export default function Z4Promedio({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Razones de cambio · Z4" titulo="Costo promedio y marginal" etiqueta="calculo-1/costo-promedio" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Compara", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
