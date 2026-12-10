import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, Deslizador } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* R4 · y = mx + b con deslizadores; rectas horizontales y verticales (predice y revela). */

const x = E("x"); const y = S("y");
const num = (v) => String(v).replace(".", "{,}");

function P1({ listo }) {
  const [m, setM] = useState(1);
  const [b, setB] = useState(1);
  const [tocados, setTocados] = useState({});
  const toca = (k) => { const n = { ...tocados, [k]: true }; setTocados(n); if (n.m && n.b) listo(); };
  return (
    <>
      <T>Mueve <F t={P("m")} /> y <F t={K("b")} />. Mira qué hace cada uno.</T>
      <div className="c1-pizarra">
        <Plano x={[-5, 5]} y={[-5, 5]} igual rectas={[{ m, b, color: "p" }]} puntos={[{ id: "b", x: 0, y: b, color: "k", etiqueta: `(0, ${String(b).replace("-", "−")})`, dx: 10, dy: -10 }]} />
        <F t={`${y} = ${P(num(m))}${x} ${b < 0 ? "-" : "+"} ${K(num(Math.abs(b)))}`} bloque />
      </div>
      <Deslizador etiqueta="Pendiente m" valor={m} min={-3} max={3} paso={0.5} onCambio={(v) => { setM(v); toca("m"); }} color="var(--t-fac)" formato={(v) => String(v).replace(".", ",").replace("-", "−")} />
      <Deslizador etiqueta="Corte con el eje y: b" valor={b} min={-4} max={4} paso={1} onCambio={(v) => { setB(v); toca("b"); }} color="var(--t-cte)" formato={(v) => String(v).replace("-", "−")} />
      {tocados.m && tocados.b && <T dos><b>m</b> gira la recta (su inclinación). <b>b</b> la sube o la baja: es donde corta el eje y, cuando x = 0.</T>}
    </>
  );
}

function P2({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-1, 5]} y={[-1, 5]} alto={210} rectas={rev ? [{ vertical: 2, color: "p" }, { m: 0, b: 3, color: "k" }] : [{ vertical: 2, color: "p" }]}
          puntos={[{ id: "a", x: 2, y: 1, color: "p", etiqueta: "x = 2" }, ...(rev ? [{ id: "c", x: 4, y: 3, color: "k", etiqueta: "y = 3", dy: -12, dx: -40 }] : [])]} />
      </div>
      <Opciones compromiso onBien={() => { setRev(true); listo(); }} pregunta="¿Cuál es la pendiente de la recta vertical x = 2?" opciones={[
        { tex: "m = 0", bien: false, devolucion: "Pendiente 0 es la horizontal (y = 3, en ámbar). En la vertical Δx = 0, y no se puede dividir entre 0." },
        { texto: "No está definida", bien: true, devolucion: "Exacto: Δx = 0 y no se divide entre 0. La horizontal y = 3 (ámbar) sí tiene m = 0." },
        { tex: "m = 2", bien: false, devolucion: "El 2 dice dónde está la recta, no cuánto se inclina. Como Δx = 0, la pendiente no está definida." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un ministerio." situacion="El gasto en becas es 12 mil millones el primer año (x = 0) y sube 2 mil millones cada año. y es el gasto."
        pregunta="Escribe la recta en la forma y = mx + b." />
      <Respuesta tipo="recta" correcta={{ m: 2, b: 12 }} onBien={listo} onFallo={onFallo}
        alAcertar="Exacto: y = 2x + 12. La pendiente es lo que sube por año; b, el valor inicial."
        tipicos={[{ resp: { m: 12, b: 2 }, mensaje: "Están al revés: lo que sube por año es la pendiente (m = 2); el valor inicial es b = 12." }]} />
    </>
  );
}

export default function R4PendienteInterseccion({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Rectas · R4" titulo="y = mx + b" etiqueta="calculo-1/recta-pendiente-interseccion" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Gira y desplaza la recta", C: P1 }, { titulo: "Horizontal y vertical", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
