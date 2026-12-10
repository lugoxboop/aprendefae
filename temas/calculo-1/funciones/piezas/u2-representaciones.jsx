import { useState } from "react";
import { Aprender, T, F, E, S, K, Respuesta, Enunciado, Deslizador } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/*
 * U2 · Las cuatro maneras de representar una función: verbal, tabular, gráfica y algebraica.
 * La misma función en las cuatro, conectadas: tocas una semana y se ilumina en todas (Ainsworth, 2006).
 */

const A = (t) => 30 + 3 * t;

function P1({ listo }) {
  const [t, setT] = useState(2);
  const [vistas, setVistas] = useState(new Set([2]));
  const mover = (v) => { setT(v); const n = new Set(vistas); n.add(v); setVistas(n); if (n.size >= 3) listo(); };
  return (
    <>
      <div className="c1-pizarra" style={{ display: "grid", gap: 10 }}>
        <div><span className="c1-rotulo">Verbal</span><p className="c1-texto" style={{ fontSize: 15 }}>La aprobación empezó en 30 % y sube 3 puntos por semana.</p></div>
        <div><span className="c1-rotulo">Tabular</span>
          <table className="c1-signos c1-signos--5 c1-signos--7" aria-label="Tabla de aprobación por semana">
            <tbody>
              <tr><th style={{ color: "var(--t-lin)" }}>t</th>{[0, 1, 2, 3, 4, 5].map((v) => <td key={v} data-actual={v === t ? "1" : undefined} style={{ color: "var(--t-lin)" }}>{v}</td>)}</tr>
              <tr><th style={{ color: "var(--t-cuad)" }}>A</th>{[0, 1, 2, 3, 4, 5].map((v) => <td key={v} data-actual={v === t ? "1" : undefined} style={{ color: "var(--t-cuad)" }}>{A(v)}</td>)}</tr>
            </tbody>
          </table>
        </div>
        <div><span className="c1-rotulo">Gráfica</span>
          <Plano x={[0, 6]} y={[20, 50]} marcasY={10} alto={160} rotuloX="t" rotuloY="A" curvas={[{ f: A, color: "s", desde: 0, hasta: 5.5 }]}
            segmentos={[{ x1: t, y1: 20, x2: t, y2: A(t), color: "e", guion: true, ancho: 2 }]} puntos={[{ id: "p", x: t, y: A(t), color: "s", etiqueta: `(${t}, ${A(t)})`, dx: -60 }]} />
        </div>
        <div><span className="c1-rotulo">Algebraica</span><F t={`${S("A")}(${E("t")}) = 30 + 3${E("t")}`} bloque chica /><F t={`${S("A")}(${E(t)}) = 30 + 3\\cdot ${E(t)} = ${S(A(t))}`} bloque chica /></div>
      </div>
      <Deslizador etiqueta="Semana t" valor={t} min={0} max={5} onCambio={mover} color="var(--t-lin)" />
      <T dos>{vistas.size >= 3 ? "Es una sola función: cuatro maneras de verla." : "Mueve la semana y mira las cuatro."}</T>
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres periodista político." situacion="La aprobación de un alcalde es A(t) = 30 + 3t (en %), con t en semanas desde que asumió."
        datos={`${S("A")}(${E("t")}) = 30 + 3${E("t")}`} pregunta="¿Cuál es la aprobación en la semana 7?" />
      <Respuesta tipo="numero" correcta={51} onBien={listo} onFallo={onFallo} alAcertar="Exacto: A(7) = 30 + 21 = 51 %."
        tipicos={[{ resp: 21, mensaje: "Eso es lo que subió en 7 semanas. Falta sumar el 30 inicial." }, { resp: 33, mensaje: "Reemplaza t por 7: 3·7, no 3." }]} />
    </>
  );
}

export default function U2Representaciones({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U2" titulo="Cuatro maneras de representar una función" etiqueta="calculo-1/representaciones" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Una función, cuatro vistas", C: P1 }, { titulo: "Ahora tú", C: P2 }]} />
  );
}
