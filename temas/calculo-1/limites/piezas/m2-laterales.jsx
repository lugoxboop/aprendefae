import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Seg, Respuesta, Enunciado, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* M2 · Límites laterales: por la izquierda (x → a⁻) y por la derecha (x → a⁺). Si son distintos, el límite no existe. */

const izq = (t) => 50 + 2 * t; // antes del escándalo
const der = (t) => 40 + t;     // desde el escándalo (t = 4)

function P1({ listo }) {
  const [lado, setLado] = useState(null);
  const [vistos, setVistos] = useState({});
  const ver = (v) => { setLado(v); const n = { ...vistos, [v]: true }; setVistos(n); if (n.i && n.d) listo(); };
  return (
    <>
      <T>La aprobación de un gobierno (ejemplo), con <F t={E("t")} /> en semanas. En la semana 4 estalla un escándalo.</T>
      <Seg etiqueta="Acercarse" valor={lado} onCambio={ver} opciones={[{ v: "i", l: "Por la izquierda" }, { v: "d", l: "Por la derecha" }]} />
      <div className="c1-pizarra">
        <Plano x={[0, 8]} y={[30, 66]} marcasY={10} alto={210} rotuloX="t" rotuloY="A"
          curvas={[{ f: izq, color: lado === "i" ? "e" : "s", desde: 0, hasta: 4, huecos: [4 - 1e-9] }, { f: der, color: lado === "d" ? "p" : "s", desde: 4, hasta: 8 }]}
          puntos={[{ id: "c", x: 4, y: 44, color: "s" }, ...(lado === "i" ? [{ id: "a", x: 3.6, y: izq(3.6), color: "e", etiqueta: "→ 58", dx: -54, dy: -10 }] : lado === "d" ? [{ id: "b", x: 4.4, y: der(4.4), color: "p", etiqueta: "← 44", dx: 8, dy: 22 }] : [])]} />
        {lado && <F t={lado === "i" ? `\\lim_{${E("t")}\\to 4^-} ${S("A")}(${E("t")}) = ${S("58")}` : `\\lim_{${E("t")}\\to 4^+} ${S("A")}(${E("t")}) = ${S("44")}`} bloque chica />}
      </div>
      <T dos>{vistos.i && vistos.d ? "Cada lado llega a un valor distinto: 58 y 44." : "Acércate por cada lado."}</T>
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <Opciones compromiso onBien={listo} pregunta="Por la izquierda va a 58 y por la derecha a 44. ¿Existe el límite en t = 4?" opciones={[
        { texto: "Sí: existe al menos por un lado.", bien: false, devolucion: "El límite pide que los dos lados lleguen al MISMO valor. Aquí no: no existe." },
        { texto: "No: los dos lados no coinciden.", bien: true, devolucion: "Exacto. Existen los dos laterales, pero el límite no." },
      ]} />
      <Ficha titulo="Límites laterales" definicion={<><F t="\lim_{x\to a^-} f(x)" /> mira solo x &lt; a; <F t="\lim_{x\to a^+} f(x)" />, solo x &gt; a. El límite existe y vale L si y solo si los dos laterales existen y valen L.</>}
        ejemplos={[{ tex: "58 \\ne 44 \\Rightarrow \\nexists\\lim", nota: "el escándalo" }]}
        contraejemplos={[{ tex: "\\text{basta un lado}", nota: "falso" }]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de movilidad." situacion="Una tarifa de ejemplo: $2.000 hasta 10 km (incluido) y $3.500 si el viaje pasa de 10 km. T(x) en pesos, x en km."
        pregunta="¿Cuánto vale el límite de T(x) cuando x → 10⁺?" />
      <Respuesta tipo="numero" correcta={3500} onBien={listo} onFallo={onFallo} alAcertar="Exacto: por la derecha, los viajes de poco más de 10 km cuestan 3.500. Por la izquierda, 2.000."
        tipicos={[{ resp: 2000, mensaje: "Ese es el límite por la izquierda (y T(10)). El ⁺ mira viajes un poco MÁS largos que 10 km." }]} />
    </>
  );
}

export default function M2Laterales({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Límites · M2" titulo="Límites laterales" etiqueta="calculo-1/limites-laterales" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Dos lados", C: P1 }, { titulo: "¿Existe?", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
