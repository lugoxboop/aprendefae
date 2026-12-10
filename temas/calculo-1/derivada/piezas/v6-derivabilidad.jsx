import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* V6 · Dónde no hay derivada: pico, salto, tangente vertical. Derivable ⇒ continua; al revés no. */

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-3, 3]} y={[-1, 3]} igual alto={170} curvas={[{ f: Math.abs, color: "s" }]}
          rectas={rev ? [{ m: -1, b: 0, color: "e", guion: true }, { m: 1, b: 0, color: "p", guion: true }] : []} puntos={[{ id: "o", x: 0, y: 0, color: "k" }]} />
      </div>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="¿y = |x| tiene derivada en x = 0?" opciones={[
        { texto: "Sí: la curva pasa por ahí sin cortarse.", bien: false, devolucion: "Pasar sin cortarse es ser continua. Pero por la izquierda la pendiente es −1 y por la derecha +1: no hay una sola tangente." },
        { texto: "No: la pendiente salta de −1 a +1.", bien: true, devolucion: "Exacto. En el pico no hay una tangente única: no es derivable." },
      ]} />
    </>
  );
}

const CASOS = [
  { n: "Pico", f: Math.abs, d: "Pendientes distintas a cada lado." },
  { n: "Salto", f: (x) => (x < 0 ? x + 2 : x), d: "No es continua: no hay tangente." },
  { n: "Tangente vertical", f: Math.cbrt, d: "La tangente es vertical: pendiente infinita." },
];

function P2({ listo }) {
  const [k, setK] = useState(0);
  const [vistos, setVistos] = useState(new Set([0]));
  const ver = (i) => { setK(i); const n = new Set(vistos); n.add(i); setVistos(n); if (n.size === 3) listo(); };
  const c = CASOS[k];
  return (
    <>
      <div className="c1-rejilla-3" role="group" aria-label="Tres maneras">
        {CASOS.map((o, i) => <button key={o.n} type="button" className="c1-boton c1-boton-2" aria-pressed={k === i} onClick={() => ver(i)}>{o.n}</button>)}
      </div>
      <div className="c1-pizarra">
        <Plano x={[-3, 3]} y={[-2, 3]} igual alto={190} curvas={k === 1 ? [{ f: c.f, color: "s", desde: -3, hasta: -0.001, huecos: [-0.001] }, { f: c.f, color: "s", desde: 0, hasta: 3 }] : [{ f: c.f, color: "s" }]}
          rectas={k === 2 ? [{ vertical: 0, color: "p", guion: true }] : []} />
        <p className="c1-estado">{c.d}</p>
      </div>
      <Ficha titulo="Derivable y continua" definicion={<>Si f es <b>derivable</b> en a, entonces es <b>continua</b> en a. Al revés no: |x| es continua en 0 y no es derivable ahí. f no es derivable en un pico, en un salto o donde la tangente es vertical.</>}
        ejemplos={[{ tex: "x^2", nota: "derivable en todo punto" }]}
        contraejemplos={[{ tex: "|x| \\text{ en } 0", nota: "continua, no derivable" }]} />
    </>
  );
}

function P3({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="Si f es continua en a, ¿es derivable en a?" opciones={[
      { texto: "Sí: continua y derivable son lo mismo.", bien: false, devolucion: "|x| es continua en 0 y no es derivable ahí. Lo que sí vale es al revés: derivable ⇒ continua." },
      { texto: "No necesariamente: |x| en 0 es continua y no derivable.", bien: true, devolucion: "Exacto. Derivable ⇒ continua, pero no al revés." },
    ]} />
  );
}

export default function V6Derivabilidad({ terminar, onFallo }) {
  return (
    <Aprender rotulo="La derivada · V6" titulo="Dónde no hay derivada" etiqueta="calculo-1/derivabilidad" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Tres maneras", C: P2 }, { titulo: "Al revés", C: P3 }]} />
  );
}
