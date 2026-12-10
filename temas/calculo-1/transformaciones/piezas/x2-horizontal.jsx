import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Deslizador, Respuesta, Enunciado, Opciones, Dice } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { f, txt } from "./comun-curva.js";

/*
 * X2 · Desplazamiento horizontal y = f(x − h): se mueve h a la DERECHA (al revés de lo que parece).
 * Predice y revela con la tabla: para que la máquina reciba lo mismo, x tiene que ser h más grande.
 */

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-3, 8]} y={[-1, 4]} igual curvas={[{ f, color: "tenue", guion: true }, ...(rev ? [{ f: (x) => f(x - 2), color: "s" }] : [])]}
          puntos={[{ id: "o", x: 0, y: 0, color: "tenue" }, ...(rev ? [{ id: "n", x: 2, y: 0, color: "s", etiqueta: "empieza en 2", dx: 6, dy: 18 }] : [])]} />
      </div>
      <Opciones compromiso onElegir={() => setTimeout(() => { setRev(true); listo(); }, 250)} pregunta="La gris es y = √x. ¿Hacia dónde se mueve y = √(x − 2)?" opciones={[
        { texto: "2 a la izquierda (por el «−»).", bien: false, devolucion: "Es lo que casi todos predicen. Pero se movió a la derecha: mira la tabla en la siguiente pantalla." },
        { texto: "2 a la derecha.", bien: true, devolucion: "Bien predicho. Veamos por qué." },
      ]} />
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <T>La máquina √ recibe <F t={`${E("x")} - 2`} />. Para que reciba 0, 1 o 4 (lo mismo que antes), <F t={E("x")} /> tiene que ser <b>2 más grande</b>.</T>
      <div className="c1-pizarra">
        <table className="c1-signos c1-signos--5">
          <thead><tr><td /><td>antes</td><td /><td>ahora</td></tr></thead>
          <tbody>
            {[0, 1, 4].map((v) => (
              <tr key={v}><th>sale {Math.sqrt(v)}</th><td style={{ color: "var(--t-lin)" }}>x = {v}</td><td>→</td><td style={{ color: "var(--t-lin)" }}>x = {v + 2}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <Dice quien="zorro">Si la campaña arranca 2 semanas tarde, todo le pasa 2 semanas <b>después</b>: la curva se corre a la derecha.</Dice>
      <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={listo}>Entendido</button>
    </>
  );
}

function P3({ listo }) {
  const [h, setH] = useState(0);
  const mover = (v) => { setH(v); if (v < 0) listo(); };
  const dentro = h === 0 ? E("x") : `${E("x")} ${h > 0 ? "-" : "+"} ${P(Math.abs(h))}`;
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-4, 8]} y={[-1, 4]} igual curvas={[{ f, color: "tenue", guion: true }, { f: (x) => f(x - h), color: "s" }]}
          puntos={[{ id: "n", x: h, y: 0, color: "p", etiqueta: `x = ${txt(h)}`, dx: -56, dy: -12 }]} />
        <F t={`${S("y")} = \\sqrt{${dentro}}`} bloque />
      </div>
      <Deslizador etiqueta="h" valor={h} min={-3} max={4} onCambio={mover} color="var(--t-fac)" formato={txt} />
      <T dos>{h < 0 ? <>Con h negativo queda <F t={`\\sqrt{${E("x")} + ${K(Math.abs(h))}}`} />: se va a la izquierda.</> : "Prueba con h negativo."}</T>
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de campaña." situacion="La intención de voto de tu candidato sigue V(t). La de su rival sigue exactamente la misma curva, pero 3 semanas después."
        datos={`${S("V")}(${E("t")} - ${P("h")})`} pregunta="¿Qué número h describe la curva del rival?" />
      <Respuesta tipo="numero" correcta={3} onBien={listo} onFallo={onFallo} alAcertar="Exacto: V(t − 3). Pasa 3 semanas después: se corre a la derecha."
        tipicos={[{ resp: -3, mensaje: "Con h = −3 quedaría V(t + 3): todo pasaría 3 semanas ANTES." }]} />
    </>
  );
}

export default function X2Horizontal({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Transformaciones · X2" titulo="Desplazamiento horizontal" etiqueta="calculo-1/desplazamiento-horizontal" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "¿Por qué a la derecha?", C: P2 }, { titulo: "Muévela tú", C: P3 }, { titulo: "Ahora tú", C: P4 }]} />
  );
}
