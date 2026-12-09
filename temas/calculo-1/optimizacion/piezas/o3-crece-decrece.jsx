import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Enunciado } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";
import { f, df } from "./comun-cubica.js";

/* O3 · Prueba de la primera derivada: la tabla de signos de f′ (la de T1 D5) dice dónde f sube y dónde baja. */

const COLS = [
  { h: "x < −1", s: "+", fl: "↗", en: (x) => x < -1 },
  { h: "−1", s: "0", fl: "máx", en: (x) => x === -1 },
  { h: "−1 a 1", s: "-", fl: "↘", en: (x) => x > -1 && x < 1 },
  { h: "1", s: "0", fl: "mín", en: (x) => x === 1 },
  { h: "x > 1", s: "+", fl: "↗", en: (x) => x > 1 },
];

function P1({ listo }) {
  const [x, setX] = useState(-2);
  const [vistos, setVistos] = useState(new Set([0]));
  const act = COLS.findIndex((c) => c.en(x));
  const mover = (v) => { setX(v); const n = new Set(vistos).add(COLS.findIndex((c) => c.en(v))); setVistos(n); if ([0, 2, 4].every((i) => n.has(i))) listo(); };
  const m = df(x);
  return (
    <>
      <T>Signo de <F t={`${P("f'")}(${E("x")}) = 3(${E("x")}+1)(${E("x")}-1)`} /> y lo que hace <F t={`${S("f")}(${E("x")}) = ${E("x")}^3 - 3${E("x")}`} />.</T>
      <div className="c1-pizarra">
        <Plano x={[-2.5, 2.5]} y={[-6, 6]} marcasY={2} alto={180}
          curvas={[{ f, color: "s", desde: -2.5, hasta: 2.5 }]} rectas={[{ m, b: f(x) - m * x, color: "p", ancho: 2 }]}
          puntos={[{ id: "a", x, y: f(x), color: "e" }]} />
        <table className="c1-signos c1-signos--5" aria-label="Tabla de signos de f′">
          <thead><tr><th />{COLS.map((c, i) => <td key={i}>{c.h}</td>)}</tr></thead>
          <tbody>
            <tr><th style={{ color: "var(--t-fac)" }}>f′</th>{COLS.map((c, i) => <td key={i} data-s={vistos.has(i) || i === act ? c.s : undefined} data-actual={i === act ? "1" : undefined}>{vistos.has(i) || i === act ? (c.s === "-" ? "−" : c.s) : ""}</td>)}</tr>
            <tr><th style={{ color: "var(--t-cuad)" }}>f</th>{COLS.map((c, i) => <td key={i} style={{ fontSize: c.fl.length > 1 ? 12 : 18 }}>{vistos.has(i) || i === act ? c.fl : ""}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <Deslizador etiqueta="Punto x" valor={x} min={-2.5} max={2.5} paso={0.5} onCambio={mover} color="var(--t-lin)" formato={(v) => dec(v, 1)} />
      <T dos>{m > 0 ? "f′ > 0: la tangente sube, f crece." : m < 0 ? "f′ < 0: la tangente baja, f decrece." : "f′ = 0: tangente plana. f′ cambia de signo: hay extremo."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <T>Entre <F t={E("0")} /> y <F t={E("\\sqrt{3}")} />, <F t={`${S("f")}(${E("x")}) = ${E("x")}^3 - 3${E("x")}`} /> es negativa.</T>
      <Opciones compromiso onBien={listo} pregunta="¿Entonces f decrece en todo ese tramo?" opciones={[
        { texto: "Sí: si f es negativa, f baja.", bien: false, devolucion: "Ser negativa es estar abajo, no bajar. Entre 1 y √3, f es negativa pero f′ > 0: sube." },
        { texto: "No: decide el signo de f′, no el de f.", bien: true, devolucion: "Exacto. f decrece solo donde f′ < 0, es decir, entre −1 y 1." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de opinión." situacion="Un modelo de ejemplo da el apoyo a una reforma h(x) = x² − 6x, con x en semanas. Su derivada es h′(x) = 2x − 6."
        datos={`${P("h'")}(${E("x")}) = 2${E("x")} - 6`} pregunta="¿En qué intervalo decrece h?" />
      <Respuesta tipo="intervalo" correcta="(-∞, 3)" onBien={listo} onFallo={onFallo} alAcertar="Exacto: h′ < 0 cuando x < 3. Ahí el apoyo baja."
        tipicos={[{ resp: "(3, ∞)", mensaje: "Ahí h′ > 0: el apoyo sube. Busca donde 2x − 6 < 0." }, { resp: "(0, 6)", mensaje: "Ahí h es negativa. Decrecer depende del signo de h′, no del de h." }]} />
    </>
  );
}

export default function O3CreceDecrece({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Optimización · O3" titulo="Crece y decrece con f′" etiqueta="calculo-1/primera-derivada" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Tabla de signos", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
