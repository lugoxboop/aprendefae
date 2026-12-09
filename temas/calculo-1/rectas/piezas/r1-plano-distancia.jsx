import { useState } from "react";
import { Aprender, T, F, E, S, K, Respuesta, Enunciado, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* R1 · Plano cartesiano y distancia entre dos puntos (Pitágoras con Δx y Δy). */

const fmt = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(".", "{,}")).replace("-", "−");

function P1({ listo }) {
  const [A, setA] = useState({ x: 1, y: 1 });
  const [B, setB] = useState({ x: 5, y: 4 });
  const [movio, setMovio] = useState(false);
  const mover = (id, pt) => { (id === "A" ? setA : setB)(pt); if (!movio) { setMovio(true); listo(); } };
  const dx = B.x - A.x; const dy = B.y - A.y; const d = Math.hypot(dx, dy);
  return (
    <>
      <T>Un mapa de una ciudad en kilómetros: la alcaldía <b>A</b> y un colegio <b>B</b>. Arrastra los puntos.</T>
      <div className="c1-pizarra">
        <Plano x={[0, 8]} y={[0, 7]} igual onMover={mover} arrastrables={["A", "B"]}
          segmentos={[
            { x1: A.x, y1: A.y, x2: B.x, y2: A.y, color: "e", rotulo: dx ? `Δx = ${fmt(dx)}` : "", dy: 18 },
            { x1: B.x, y1: A.y, x2: B.x, y2: B.y, color: "s", rotulo: dy ? `Δy = ${fmt(dy)}` : "", dx: dx >= 0 ? 34 : -34 },
            { x1: A.x, y1: A.y, x2: B.x, y2: B.y, color: "k", guion: true },
          ]}
          puntos={[{ id: "A", ...A, color: "ink", etiqueta: `A(${A.x}, ${A.y})`, nombre: "alcaldía" }, { id: "B", ...B, color: "ink", etiqueta: `B(${B.x}, ${B.y})`, nombre: "colegio" }]} />
        <F t={`d = \\sqrt{(${E("\\Delta x")})^2 + (${S("\\Delta y")})^2}`} bloque chica />
        <F t={`d = \\sqrt{${E(dx * dx)} + ${S(dy * dy)}} ${Number.isInteger(d) ? "=" : "\\approx"} ${K(fmt(d))}\\text{ km}`} bloque chica />
      </div>
      <T dos>Δx (cian) es cuánto avanzas a lo ancho; Δy (violeta), a lo alto. La distancia es la hipotenusa.</T>
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres urbanista de un municipio." situacion="En el mapa (en km), la alcaldía está en (1, 2) y el hospital en (4, 6)."
        datos={`A(1,\\ 2) \\qquad H(4,\\ 6)`} pregunta="¿A cuántos km está el hospital de la alcaldía?" />
      <Respuesta tipo="numero" correcta={5} onBien={listo} onFallo={onFallo} alAcertar="Exacto: Δx = 3, Δy = 4, y √(9 + 16) = 5 km."
        tipicos={[{ resp: 7, mensaje: "Sumaste 3 + 4. La distancia es la hipotenusa: √(3² + 4²)." }, { resp: 25, mensaje: "Ese es d². Falta sacar la raíz." }]} />
      <Ficha titulo="Distancia entre dos puntos" definicion={<><F t={`d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}`} /><br />Es el teorema de Pitágoras con los catetos Δx y Δy.</>}
        ejemplos={[{ tex: "(0,0)\\to(3,4):\\ d = 5", nota: "3, 4, 5" }]} contraejemplos={[{ tex: "d = \\Delta x + \\Delta y", nota: "eso es el camino por las calles, no la línea recta" }]} />
    </>
  );
}

export default function R1PlanoDistancia({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Rectas · R1" titulo="El plano y la distancia" etiqueta="calculo-1/plano-distancia" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Dos puntos en el mapa", C: P1 }, { titulo: "Ahora tú", C: P2 }]} />
  );
}
