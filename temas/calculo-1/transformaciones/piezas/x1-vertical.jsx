import { useState } from "react";
import { Aprender, T, F, E, S, P, Deslizador, Respuesta, Enunciado } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { f, txt } from "./comun-curva.js";

/* X1 · Desplazamiento vertical y = f(x) + k: lo de afuera mueve la salida, como uno espera. */

function P1({ listo }) {
  const [k, setK] = useState(0);
  const mover = (v) => { setK(v); if (v !== 0) listo(); };
  return (
    <>
      <T>La curva gris es <F t={`${S("f")}(${E("x")}) = \\sqrt{${E("x")}}`} />. Si a <b>todas</b> las salidas les sumas <F t={P("k")} />, ¿qué pasa?</T>
      <div className="c1-pizarra">
        <Plano x={[-2, 8]} y={[-3, 6]} igual curvas={[{ f, color: "tenue", guion: true }, { f: (x) => f(x) + k, color: "s" }]}
          segmentos={k ? [{ x1: 4, y1: 2, x2: 4, y2: 2 + k, color: "p", rotulo: `${k > 0 ? "+" : ""}${txt(k)}`, dx: 22 }] : []} />
        <F t={`${S("y")} = \\sqrt{${E("x")}} ${k < 0 ? "-" : "+"} ${P(Math.abs(k))}`} bloque />
      </div>
      <Deslizador etiqueta="k" valor={k} min={-3} max={3} onCambio={mover} color="var(--t-fac)" formato={txt} />
      <T dos>Sumar k afuera sube la curva k unidades (k &gt; 0) o la baja (k &lt; 0). Esta es la intuitiva.</T>
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de opinión." situacion="La aprobación de un ministro sigue A(t). Un escándalo baja 5 puntos todas las mediciones desde hoy."
        datos={`${S("A")}(${E("t")}) + ${P("k")}`} pregunta="¿Qué número k da la nueva aprobación?" />
      <Respuesta tipo="numero" correcta={-5} onBien={listo} onFallo={onFallo} alAcertar="Exacto: A(t) − 5. La curva entera baja 5."
        tipicos={[{ resp: 5, mensaje: "Bajar es restar: k es negativo." }]} />
    </>
  );
}

export default function X1Vertical({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Transformaciones · X1" titulo="Desplazamiento vertical" etiqueta="calculo-1/desplazamiento-vertical" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Sube y baja", C: P1 }, { titulo: "Ahora tú", C: P2 }]} />
  );
}
