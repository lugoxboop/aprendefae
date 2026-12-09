import { useState } from "react";
import { Aprender, T, F, E, S, Opciones } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { f } from "./comun-curva.js";

/* X3 · Reflexiones: −f(x) cambia el signo de la SALIDA (espejo en el eje x); f(−x) cambia el de la ENTRADA (espejo en el eje y). */

const MODOS = {
  sal: { l: "−f(x)", tex: `${S("y")} = -\\sqrt{${E("x")}}`, g: (x) => -f(x), dice: "El signo afecta la salida (violeta): la curva se refleja en el eje x." },
  ent: { l: "f(−x)", tex: `${S("y")} = \\sqrt{-${E("x")}}`, g: (x) => f(-x), dice: "El signo afecta la entrada (cian): la curva se refleja en el eje y." },
};

function P1({ listo }) {
  const [m, setM] = useState(null);
  const [vistos, setVistos] = useState({});
  const ver = (k) => { setM(k); const n = { ...vistos, [k]: true }; setVistos(n); if (n.sal && n.ent) listo(); };
  const o = m && MODOS[m];
  return (
    <>
      <div className="c1-nav">{Object.entries(MODOS).map(([k, v]) => <button key={k} type="button" className="c1-boton c1-boton-2" aria-pressed={m === k} onClick={() => ver(k)}>{v.l}</button>)}</div>
      <div className="c1-pizarra">
        <Plano x={[-5, 5]} y={[-3, 3]} igual curvas={[{ f, color: "tenue", guion: true }, ...(o ? [{ f: o.g, color: "s" }] : [])]}
          segmentos={m === "sal" ? [{ x1: -5, y1: 0, x2: 5, y2: 0, color: "s", ancho: 5 }] : m === "ent" ? [{ x1: 0, y1: -3, x2: 0, y2: 3, color: "e", ancho: 5 }] : []} />
        {o && <F t={o.tex} bloque />}
      </div>
      <T dos>{o ? o.dice : "Toca cada botón y mira en qué eje se refleja."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="¿Qué hace y = −f(x)?" opciones={[
      { texto: "Refleja la curva en el eje y.", bien: false, devolucion: "Ese es f(−x). El signo de afuera cambia las salidas: arriba pasa a abajo, espejo en el eje x." },
      { texto: "Refleja la curva en el eje x.", bien: true, devolucion: "Exacto: cada salida cambia de signo; lo de arriba pasa abajo." },
    ]} />
  );
}

export default function X3Reflexiones({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Transformaciones · X3" titulo="Reflexiones" etiqueta="calculo-1/reflexiones" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Dos espejos", C: P1 }, { titulo: "Predice", C: P2 }]} />
  );
}
