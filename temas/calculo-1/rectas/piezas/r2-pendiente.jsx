import { useState } from "react";
import { Aprender, T, F, E, S, P, Opciones, Respuesta, Enunciado } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* R2 · Pendiente m = Δy/Δx: cuánto sube la salida por cada unidad que avanza la entrada (simulador). */

const fr = (a, b) => {
  if (b === 0) return "\\text{no existe}";
  const g = (x, y) => (y ? g(y, x % y) : Math.abs(x));
  const d = g(a, b); let n = a / d; let m = b / d;
  if (m < 0) { n = -n; m = -m; }
  return m === 1 ? String(n) : `${n < 0 ? "-" : ""}\\tfrac{${Math.abs(n)}}{${m}}`;
};

function P1({ listo }) {
  const A = { x: 1, y: 2 };
  const [B, setB] = useState({ x: 5, y: 4 });
  const [vistos, setVistos] = useState({});
  const mover = (_, pt) => {
    if (pt.x === A.x && pt.y === A.y) return;
    setB(pt);
    const m = pt.x === A.x ? "v" : (pt.y - A.y) / (pt.x - A.x);
    const n = { ...vistos, [m === "v" ? "v" : m > 0 ? "sube" : m < 0 ? "baja" : "plana"]: true };
    setVistos(n);
    if (n.sube && n.baja) listo();
  };
  const dx = B.x - A.x; const dy = B.y - A.y;
  const m = dx === 0 ? null : dy / dx;
  return (
    <>
      <T>Arrastra el punto <b>B</b>. La pendiente <F t={P("m")} /> mide cuánto sube la recta por cada paso a la derecha.</T>
      <div className="c1-pizarra">
        <Plano x={[0, 8]} y={[0, 7]} igual onMover={mover} arrastrables={["B"]}
          rectas={[dx === 0 ? { vertical: A.x, color: "p" } : { m: dy / dx, b: A.y - (dy / dx) * A.x, color: "p" }]}
          segmentos={[
            { x1: A.x, y1: A.y, x2: B.x, y2: A.y, color: "e", rotulo: dx ? `Δx = ${dx}` : "", dy: dy >= 0 ? 18 : -10 },
            { x1: B.x, y1: A.y, x2: B.x, y2: B.y, color: "s", rotulo: dy ? `Δy = ${dy}` : "", dx: dx >= 0 ? 30 : -30 },
          ]}
          puntos={[{ id: "A", ...A, etiqueta: "A" }, { id: "B", ...B, etiqueta: "B", nombre: "punto B" }]} />
        <F t={`${P("m")} = \\dfrac{${S("\\Delta y")}}{${E("\\Delta x")}} = \\dfrac{${S(dy)}}{${E(dx)}} = ${P(fr(dy, dx))}`} bloque />
      </div>
      <p className="c1-estado">{m === null ? "Vertical: no hay pendiente" : m > 0 ? "Sube hacia la derecha: m > 0" : m < 0 ? "Baja hacia la derecha: m < 0" : "Horizontal: m = 0"}</p>
      {!(vistos.sube && vistos.baja) && <T dos>Haz que la recta suba y luego que baje.</T>}
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <T>El presupuesto de un ministerio (en miles de millones, cifras de ejemplo) pasó de <b>40</b> en 2020 a <b>52</b> en 2024.</T>
      <div className="c1-pizarra"><F t={`${P("m")} = \\dfrac{${S("52 - 40")}}{${E("2024 - 2020")}} = \\dfrac{${S("12")}}{${E("4")}} = ${P("3")}`} bloque /></div>
      <Opciones compromiso onBien={listo} pregunta="¿Qué dice m = 3?" opciones={[
        { texto: "El presupuesto crece 3 mil millones por año.", bien: true, devolucion: "Exacto. La pendiente tiene unidades: (miles de millones) por (año)." },
        { texto: "El presupuesto es 3 mil millones.", bien: false, devolucion: "No: el presupuesto es 40, luego 52. La pendiente dice cuánto cambia por año, no cuánto vale." },
        { texto: "El presupuesto creció 3 veces.", bien: false, devolucion: "No se multiplicó por 3 (40 × 3 = 120). Se sumaron 3 por cada año." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de una campaña." situacion="La intención de voto de un candidato era 18 % en la semana 2 y 30 % en la semana 6."
        datos={`(${E("2")},\\ ${S("18")}) \\qquad (${E("6")},\\ ${S("30")})`} pregunta="¿Cuál es la pendiente, en puntos por semana?" />
      <Respuesta tipo="numero" correcta={3} onBien={listo} onFallo={onFallo} alAcertar="Exacto: (30 − 18)/(6 − 2) = 12/4 = 3 puntos por semana."
        tipicos={[{ resp: 1 / 3, mensaje: "Pusiste Δx/Δy. «Cuánto sube» (Δy = 12) va arriba; «cuánto avanza» (Δx = 4), abajo." }, { resp: 12, mensaje: "12 es lo que subió en total. Falta dividir entre las 4 semanas." }, { resp: -3, mensaje: "Revisa el orden: resta los dos en el mismo orden, (30 − 18)/(6 − 2)." }]} />
    </>
  );
}

export default function R2Pendiente({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Rectas · R2" titulo="La pendiente" etiqueta="calculo-1/pendiente" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Mueve la recta", C: P1 }, { titulo: "La pendiente tiene unidades", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
