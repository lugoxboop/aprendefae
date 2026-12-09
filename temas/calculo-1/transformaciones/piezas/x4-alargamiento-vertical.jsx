import { useState } from "react";
import { Aprender, T, F, E, S, P, Deslizador, Opciones } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { f, num, txt } from "./comun-curva.js";

/* X4 · Alargamientos y contracciones verticales y = c·f(x): c > 1 alarga, 0 < c < 1 contrae (todas las salidas se multiplican por c). */

function P1({ listo }) {
  const [c, setC] = useState(1);
  const [vistos, setVistos] = useState({});
  const mover = (v) => { setC(v); const n = { ...vistos, [v > 1 ? "al" : v < 1 ? "co" : "u"]: true }; setVistos(n); if (n.al && n.co) listo(); };
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-1, 9]} y={[-1, 6]} igual curvas={[{ f, color: "tenue", guion: true }, { f: (x) => c * f(x), color: "s" }]}
          segmentos={[{ x1: 4, y1: 0, x2: 4, y2: 2 * c, color: "p", rotulo: `${txt(2 * c)}`, dx: 20 }]} puntos={[{ id: "g", x: 4, y: 2, color: "tenue" }]} />
        <F t={`${S("y")} = ${P(num(c))}\\sqrt{${E("x")}}`} bloque />
      </div>
      <Deslizador etiqueta="c" valor={c} min={0.25} max={2.5} paso={0.25} onCambio={mover} color="var(--t-fac)" formato={txt} />
      <T dos>{vistos.al && vistos.co ? "Cada salida se multiplica por c: con c > 1 la curva se alarga hacia arriba; con 0 < c < 1 se aplasta." : "Prueba c mayor que 1 y c entre 0 y 1."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="¿Qué hace y = 0,5·f(x)?" opciones={[
      { texto: "La alarga: la vuelve el doble de alta.", bien: false, devolucion: "Multiplicar por 0,5 deja cada salida en la mitad: la contrae verticalmente." },
      { texto: "La contrae verticalmente: cada altura queda a la mitad.", bien: true, devolucion: "Exacto." },
    ]} />
  );
}

export default function X4AlargamientoVertical({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Transformaciones · X4" titulo="Alargamientos y contracciones verticales" etiqueta="calculo-1/alargamiento-vertical" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Estira la curva", C: P1 }, { titulo: "Predice", C: P2 }]} />
  );
}
