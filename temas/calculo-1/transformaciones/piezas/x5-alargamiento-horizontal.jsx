import { useState } from "react";
import { Aprender, T, F, E, S, P, Deslizador, Opciones, Dice } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { f, num, txt } from "./comun-curva.js";

/* X5 · Contracciones y alargamientos horizontales y = f(cx): con c > 1 se CONTRAE (al revés de lo que parece, igual que X2). */

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-1, 9]} y={[-1, 4]} igual curvas={[{ f, color: "tenue", guion: true }, ...(rev ? [{ f: (x) => f(2 * x), color: "s" }] : [])]}
          puntos={[{ id: "a", x: 4, y: 2, color: "tenue", etiqueta: "x = 4", dx: 6 }, ...(rev ? [{ id: "b", x: 2, y: 2, color: "s", etiqueta: "x = 2", dx: -46 }] : [])]} />
      </div>
      <Opciones compromiso onElegir={() => setTimeout(() => { setRev(true); listo(); }, 250)} pregunta="La gris es y = √x. ¿Cómo queda y = √(2x)?" opciones={[
        { texto: "Más ancha: el doble de ancha.", bien: false, devolucion: "Es la predicción común. Pero se angostó: la altura 2 ahora llega en x = 2, no en x = 4." },
        { texto: "Más angosta: la mitad de ancha.", bien: true, devolucion: "Bien. La máquina recibe 2x: llega a cada valor con la mitad de x." },
      ]} />
    </>
  );
}

function P2({ listo }) {
  const [c, setC] = useState(1);
  const mover = (v) => { setC(v); if (v !== 1) listo(); };
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-1, 9]} y={[-1, 4]} igual curvas={[{ f, color: "tenue", guion: true }, { f: (x) => f(c * x), color: "s" }]} />
        <F t={`${S("y")} = \\sqrt{${P(num(c))}${E("x")}}`} bloque />
      </div>
      <Deslizador etiqueta="c" valor={c} min={0.25} max={3} paso={0.25} onCambio={mover} color="var(--t-fac)" formato={txt} />
      <Dice quien="gato">Con c = 2, para sacar √4 = 2 basta x = 2. Todo llega antes: la curva se contrae.</Dice>
    </>
  );
}

export default function X5AlargamientoHorizontal({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Transformaciones · X5" titulo="Contracciones y alargamientos horizontales" etiqueta="calculo-1/alargamiento-horizontal" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Muévela tú", C: P2 }]} />
  );
}
