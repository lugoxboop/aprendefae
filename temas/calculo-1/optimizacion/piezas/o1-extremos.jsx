import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Seg, Respuesta, Enunciado, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { f } from "./comun-cubica.js";

/* O1 · Máximos y mínimos, locales y absolutos; números críticos. Predice con x³ (f′ = 0 sin extremo). */

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <T>En <F t={`${S("f")}(${E("x")}) = ${E("x")}^3`} />, la derivada en 0 vale cero: <F t={`${S("f")}'(${E("0")}) = ${P("0")}`} />.</T>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="¿Hay un máximo o un mínimo en x = 0?" opciones={[
        { texto: "Sí: donde f′ = 0 siempre hay uno.", bien: false, devolucion: "Mira la curva: sube antes de 0 y sigue subiendo después. La tangente es plana, pero no hay pico ni valle." },
        { texto: "No: la curva sube antes y después.", bien: true, devolucion: "Exacto. f′ = 0 marca un candidato, no un extremo seguro." },
      ]} />
      {rev && <div className="c1-pizarra c1-entra"><Plano x={[-2, 2]} y={[-4, 4]} marcasY={2} alto={200}
        curvas={[{ f: (x) => x ** 3, color: "s" }]} rectas={[{ m: 0, b: 0, color: "p", ancho: 2 }]}
        puntos={[{ id: "o", x: 0, y: 0, color: "k", etiqueta: "sin pico ni valle", dx: 10, dy: 22 }]} /></div>}
    </>
  );
}

const VISTAS = {
  loc: { t: "Locales: el pico y el valle de su vecindario.", p: [{ id: "a", x: -1, y: 2, color: "p", etiqueta: "máx. local (−1, 2)", dx: -60, dy: -14 }, { id: "b", x: 1, y: -2, color: "p", etiqueta: "mín. local (1, −2)", dx: -60, dy: 24 }] },
  abs: { t: "Absolutos: lo más alto y lo más bajo de todo [−2,5; 2,5]. Aquí están en los bordes.", p: [{ id: "c", x: 2.5, y: f(2.5), color: "k", etiqueta: "máx. absoluto", dx: -112, dy: 4 }, { id: "d", x: -2.5, y: f(-2.5), color: "k", etiqueta: "mín. absoluto", dx: 10, dy: 0 }] },
};

function P2({ listo }) {
  const [v, setV] = useState(null);
  const [vistos, setVistos] = useState(new Set());
  const ver = (x) => { setV(x); const n = new Set(vistos).add(x); setVistos(n); if (n.size >= 2) listo(); };
  return (
    <>
      <T><F t={`${S("f")}(${E("x")}) = ${E("x")}^3 - 3${E("x")}`} /> en <F t={`[-2{,}5;\\ 2{,}5]`} />. Mira los dos tipos de extremo.</T>
      <Seg etiqueta="Tipo de extremo" valor={v} onCambio={ver} opciones={[{ v: "loc", l: "Locales" }, { v: "abs", l: "Absolutos" }]} />
      <div className="c1-pizarra">
        <Plano x={[-2.5, 2.5]} y={[-9, 9]} marcasY={3} alto={220}
          curvas={[{ f, color: "s", desde: -2.5, hasta: 2.5 }]} puntos={v ? VISTAS[v].p : []} />
      </div>
      <T dos>{v ? VISTAS[v].t : "Toca «Locales» y luego «Absolutos»."}</T>
      {vistos.size >= 2 && <Ficha titulo="Número crítico" definicion={<>c es número crítico de f si está en el dominio y <F t={`f'(c) = 0`} /> o <F t="f'(c)" /> no existe. Todo extremo local está en un número crítico; no todo número crítico es extremo.</>}
        ejemplos={[{ tex: "x^3 - 3x:\\ c = \\pm 1", nota: "críticos y extremos" }]}
        contraejemplos={[{ tex: "x^3:\\ c = 0", nota: "crítico, pero no extremo" }]} />}
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de una campaña." situacion="Un modelo de ejemplo da la intención de voto f(x) = x² − 6x + 1 (puntos sobre la base), con x en semanas. Su derivada es f′(x) = 2x − 6."
        datos={`${S("f")}'(${E("x")}) = 2${E("x")} - 6`} pregunta="¿Cuál es el número crítico de f?" />
      <Respuesta tipo="numero" correcta={3} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 2x − 6 = 0 da x = 3, la semana candidata a extremo."
        tipicos={[{ resp: -8, mensaje: "Eso es f(3), el valor. El número crítico es la x donde f′ = 0." }, { resp: 6, mensaje: "Resolviste 2x = 12. Despeja 2x − 6 = 0." }]} />
    </>
  );
}

export default function O1Extremos({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Optimización · O1" titulo="Máximos, mínimos y números críticos" etiqueta="calculo-1/maximos-minimos" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Locales y absolutos", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
