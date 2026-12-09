import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Enunciado, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";

/* M1 · Límite: a qué valor se ACERCA f(x) cuando x se acerca a a, por los dos lados. No es f(a). */

const HS = [1, 0.5, 0.1, 0.01, 0.001];
const g = (x) => x + 1; // la curva; en x = 2 hay un dato mal registrado: f(2) = 5

function P1({ listo }) {
  const [k, setK] = useState(0);
  const mover = (i) => { setK(i); if (i >= 3) listo(); };
  const filas = HS.slice(Math.max(0, k - 2), k + 1); // las tres más cercanas: la tabla no crece sin fin
  return (
    <>
      <T>Una serie de datos sigue <F t={`${S("f")}(${E("x")}) = ${E("x")} + 1`} />, salvo en <F t={E("x = 2")} />, donde quedó mal registrado un 5. Acércate a 2 por los dos lados.</T>
      <div className="c1-pizarra">
        <Plano x={[-1, 5]} y={[-1, 6]} igual alto={220} curvas={[{ f: g, color: "s", huecos: [2] }]}
          puntos={[{ id: "f2", x: 2, y: 5, color: "k", etiqueta: "f(2) = 5", dx: 10, dy: 4 },
            { id: "i", x: 2 - HS[k], y: g(2 - HS[k]), color: "e" }, { id: "d", x: 2 + HS[k], y: g(2 + HS[k]), color: "p" }]} />
        <table className="c1-signos c1-signos--5" aria-label="Valores cerca de 2">
          <thead><tr><td>x (izq.)</td><td>f(x)</td><td>x (der.)</td><td>f(x)</td></tr></thead>
          <tbody>{filas.map((h) => <tr key={h}><td style={{ color: "var(--t-lin)" }}>{dec(2 - h, 3)}</td><td>{dec(g(2 - h), 3)}</td><td style={{ color: "var(--t-fac)" }}>{dec(2 + h, 3)}</td><td>{dec(g(2 + h), 3)}</td></tr>)}</tbody>
        </table>
      </div>
      <Deslizador etiqueta="Distancia a 2" valor={k} min={0} max={4} onCambio={mover} color="var(--t-lin)" formato={(i) => dec(HS[i], 3)} />
      <T dos>{k >= 3 ? "Por los dos lados, f(x) se acerca a 3, aunque f(2) sea 5." : "Acércate más."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <div className="c1-pizarra"><F t={`\\lim_{${E("x")} \\to 2} ${S("f")}(${E("x")}) = \\ ?`} bloque /></div>
      <Opciones compromiso onBien={listo} pregunta="f(2) = 5, pero la curva va hacia 3. ¿Cuál es el límite?" opciones={[
        { texto: "5, porque es lo que vale f en 2.", bien: false, devolucion: "El límite no mira x = 2: mira hacia dónde van los valores cerca de 2. Van a 3." },
        { texto: "3, porque es a donde se acercan los valores.", bien: true, devolucion: "Exacto. El límite es 3 aunque f(2) = 5. Pueden coincidir o no." },
      ]} />
      <Ficha titulo="Límite" definicion={<>Escribimos <F t="\lim_{x\to a} f(x) = L" /> si f(x) se acerca tanto como queramos a L tomando x suficientemente cerca de a, <b>por los dos lados</b> y sin que x sea igual a a.</>}
        ejemplos={[{ tex: "\\lim_{x\\to 2}(x+1) = 3", nota: "" }]}
        contraejemplos={[{ tex: "\\lim_{x\\to a} f(x) = f(a)\\ \\text{siempre}", nota: "falso: aquí f(2) = 5" }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de costos de un programa social." situacion="El costo por beneficiario C(q), cerca de q = 1 (miles), da estos valores:" pregunta="¿Cuánto vale el límite de C(q) cuando q → 1?">
        <div className="c1-pizarra">
          <table className="c1-signos c1-signos--5" aria-label="Tabla de C(q)">
            <tbody>
              <tr><th style={{ color: "var(--t-lin)" }}>q</th>{["0,9", "0,99", "1,01", "1,1"].map((v) => <td key={v} style={{ color: "var(--t-lin)" }}>{v}</td>)}</tr>
              <tr><th style={{ color: "var(--t-cuad)" }}>C</th>{["1,9", "1,99", "2,01", "2,1"].map((v) => <td key={v} style={{ color: "var(--t-cuad)" }}>{v}</td>)}</tr>
            </tbody>
          </table>
        </div>
      </Enunciado>
      <Respuesta tipo="numero" correcta={2} onBien={listo} onFallo={onFallo} alAcertar="Exacto: por los dos lados se acerca a 2."
        tipicos={[{ resp: 1, mensaje: "1 es hacia donde va q. Te piden hacia dónde va C." }]} />
    </>
  );
}

export default function M1Limite({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Límites · M1" titulo="El límite de una función" etiqueta="calculo-1/limite" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Acércate", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
