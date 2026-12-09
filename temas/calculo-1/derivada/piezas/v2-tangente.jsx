import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Enunciado } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec, tdec } from "../../comun/numeros.js";
import { A, dA } from "./comun-aprobacion.js";

/* V2 · De la secante a la tangente: el segundo punto se acerca (h → 0) y la pendiente converge. La pieza clave del curso. */

const HS = [2, 1, 0.5, 0.1, 0.01];

function P1({ listo }) {
  const [k, setK] = useState(0);
  const mover = (i) => { setK(i); if (i >= 3) listo(); };
  const h = HS[k]; const m = (A(2 + h) - A(2)) / h;
  return (
    <>
      <T>Acerca el segundo punto al mes <F t={E("2")} />. Mira la pendiente de la secante.</T>
      <div className="c1-pizarra">
        <Plano x={[0, 6]} y={[35, 60]} marcasY={5} alto={210} rotuloX="t" rotuloY="A"
          curvas={[{ f: A, color: "s", desde: 0, hasta: 6 }]}
          rectas={[{ m, b: A(2) - 2 * m, color: "tenue" }, ...(k >= 3 ? [{ m: dA(2), b: A(2) - 2 * dA(2), color: "p" }] : [])]}
          puntos={[{ id: "a", x: 2, y: A(2), color: "k" }, { id: "b", x: 2 + h, y: A(2 + h), color: "e" }]} />
        <table className="c1-signos c1-signos--5" aria-label="Pendientes de las secantes">
          <tbody>
            <tr><th style={{ color: "var(--t-lin)" }}>h</th>{HS.slice(0, k + 1).map((v) => <td key={v} style={{ color: "var(--t-lin)" }}>{dec(v, 2)}</td>)}</tr>
            <tr><th style={{ color: "var(--t-fac)" }}>m</th>{HS.slice(0, k + 1).map((v) => <td key={v} style={{ color: "var(--t-fac)" }}>{dec((A(2 + v) - A(2)) / v, 2)}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <Deslizador etiqueta="Distancia h" valor={k} min={0} max={4} onCambio={mover} color="var(--t-lin)" formato={(i) => dec(HS[i], 2)} />
      <T dos>{k >= 3 ? "La secante (gris) gira hasta la tangente (rosa). Las pendientes se acercan a 4." : "Acerca más el punto."}</T>
    </>
  );
}

function P2({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="¿La recta tangente toca la curva en un solo punto?" opciones={[
        { texto: "Sí: por eso se llama tangente.", bien: false, devolucion: "Eso pasa en un círculo, no en general. La tangente a y = x³ en x = 1 vuelve a cortarla en x = −2." },
        { texto: "No siempre: puede cortarla en otro punto.", bien: true, devolucion: "Exacto. Lo que la define es la pendiente en ese punto, no cuántas veces la toca." },
      ]} />
      {rev && <div className="c1-pizarra c1-entra"><Plano x={[-3, 3]} y={[-9, 5]} marcasY={2} alto={220} curvas={[{ f: (x) => x ** 3, color: "s" }]} rectas={[{ m: 3, b: -2, color: "p" }]}
        puntos={[{ id: "a", x: 1, y: 1, color: "k", etiqueta: "tangente en x = 1", dx: -130, dy: -6 }, { id: "b", x: -2, y: -8, color: "p", etiqueta: "la vuelve a cortar", dx: 8, dy: 4 }]} /></div>}
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de una campaña." situacion="Las pendientes de las secantes desde t = 2, con h cada vez menor, fueron 4,1; 4,01 y 4,001."
        pregunta="¿Cuál es la pendiente de la tangente en t = 2?" />
      <Respuesta tipo="numero" correcta={4} onBien={listo} onFallo={onFallo} alAcertar="Exacto: las secantes se acercan a 4. Esa es la pendiente de la tangente."
        tipicos={[{ resp: 4.001, mensaje: "Esa es una secante más. La tangente es el valor al que se acercan." }]} />
    </>
  );
}

export default function V2Tangente({ terminar, onFallo }) {
  return (
    <Aprender rotulo="La derivada · V2" titulo="De la secante a la tangente" etiqueta="calculo-1/recta-tangente" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Acerca el punto", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
