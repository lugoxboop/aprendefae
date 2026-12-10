import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Deslizador, Respuesta, Enunciado, PasoAPaso } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { dec } from "../../comun/numeros.js";

/* O8 · Optimización aplicada: plantear, derivar, verificar. Recaudo vs. tasa (modelo de ejemplo) y costo de una campaña. */

const R = (t) => 100 * t * (1 - t);

function P1({ listo }) {
  const [p, setP] = useState(10);
  const [vistos, setVistos] = useState({ a: false, b: false });
  const mover = (v) => { setP(v); const n = { a: vistos.a || v === 50, b: vistos.b || v > 60 }; setVistos(n); if (n.a && n.b) listo(); };
  const t = p / 100; const r = R(t);
  return (
    <>
      <T>Recaudo de ejemplo <F t={`${S("R")}(${E("t")}) = 100${E("t")}(1 - ${E("t")})`} />, en miles de millones, con t la tasa del impuesto.</T>
      <div className="c1-pizarra">
        <Plano x={[0, 1]} y={[0, 30]} marcas={0.25} marcasY={5} alto={190} rotuloX="t" rotuloY="R"
          curvas={[{ f: R, color: "s", desde: 0, hasta: 1 }]}
          rectas={p === 50 ? [{ m: 0, b: 25, color: "p", ancho: 2 }] : []}
          puntos={[{ id: "a", x: t, y: r, color: "e" }]} />
        <p className="c1-estado" aria-live="polite"><F t={`${S("R")}(${E(dec(t, 2).replace(",", "{,}"))}) = ${K(dec(r, 2).replace(",", "{,}"))}`} /></p>
      </div>
      <Deslizador etiqueta="Tasa" valor={p} min={0} max={100} paso={5} onCambio={mover} color="var(--t-lin)" formato={(v) => `${v} %`} />
      <T dos>{p > 50 ? "Más tasa, menos recaudo: la gente evade o produce menos." : p === 50 ? "Aquí la tangente es plana: R′ = 0. Es el máximo." : "Subir la tasa todavía aumenta el recaudo."}</T>
    </>
  );
}

function P2({ listo, onFallo }) {
  const t = E("t");
  return (
    <>
      <T>¿Qué tasa da el mayor recaudo? <F t={`${S("R")}(${t}) = 100${t} - 100${t}^2`} />.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${S("R")}'(${t}) = 100 - 200${t} = 0`, porque: "Derivamos e igualamos a cero." },
        { tex: `${t} = ${E("0{,}5")}`, porque: "Despejamos: una tasa del 50 %." },
        { tex: `${P("R''")}(${t}) = -200 < 0`, porque: "Verificamos: cóncava hacia abajo, así que es máximo.",
          pregunta: { texto: "¿Para qué se calcula R″?", opciones: [
            { texto: "Para confirmar que t = 0,5 es máximo y no mínimo.", bien: true, devolucion: "Exacto: R′ = 0 solo da el candidato; R″ < 0 confirma el pico." },
            { texto: "Para encontrar el recaudo máximo.", bien: false, devolucion: "El recaudo se saca con R(0,5). R″ solo dice si es pico o valle." },
          ] } },
        { tex: `${S("R")}(${E("0{,}5")}) = ${K("25")}`, hueco: { tipo: "numero", pide: "calcula R(0,5) = 100 · 0,5 · 0,5.", correcta: 25,
          tipicos: [{ resp: 0.5, mensaje: "Esa es la tasa. Te piden el recaudo: R(0,5)." }, { resp: 50, mensaje: "Falta el factor (1 − t) = 0,5: 50 · 0,5." }], alAcertar: "Bien: 25 mil millones con la tasa del 50 %." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres jefe de logística de una campaña." situacion="El costo diario es C(g) = g + 400/g, en millones, con g los puntos de inscripción abiertos. Su derivada es C′(g) = 1 − 400/g²."
        datos={`${S("C")}'(${E("g")}) = 1 - \\dfrac{400}{${E("g")}^2}`} pregunta="¿Con cuántos puntos el costo es mínimo?" />
      <Respuesta tipo="numero" correcta={20} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 400/g² = 1 da g = 20 (g > 0). C″ = 800/g³ > 0 confirma el mínimo."
        tipicos={[{ resp: 40, mensaje: "Ese es el costo mínimo, C(20). Te piden cuántos puntos: g." }, { resp: 400, mensaje: "Despeja g² = 400 y saca la raíz." }]} />
    </>
  );
}

export default function O8Optimizacion({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Optimización · O8" titulo="Optimización en gobierno y economía" etiqueta="calculo-1/optimizacion" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "El recaudo", C: P1 }, { titulo: "Paso a paso", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
