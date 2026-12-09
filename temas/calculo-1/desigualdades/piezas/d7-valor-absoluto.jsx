import { useState } from "react";
import { Aprender, T, F, E, K, Opciones, Ficha, Enunciado, Respuesta } from "../../comun/base.jsx";
import { Recta } from "../../comun/graficos.jsx";

/* D7 · Valor absoluto como distancia: |x − a| es la distancia de x a a. Contexto: margen de error de una encuesta. */

const fmt = (v) => String(v).replace(".", ",").replace("-", "−");

function P1({ listo }) {
  const [v, setV] = useState(-4);
  const [vistos, setVistos] = useState({});
  const mover = (_, nv) => { setV(nv); const n = { ...vistos, [nv < 0 ? "neg" : nv > 0 ? "pos" : "cero"]: true }; setVistos(n); if (n.neg && n.pos) listo(); };
  return (
    <>
      <T>El valor absoluto <F t={`|${E("x")}|`} /> es la <b>distancia</b> de <F t={E("x")} /> al 0. Una distancia nunca es negativa.</T>
      <div className="c1-pizarra">
        <Recta min={-6} max={6} arrastrables={["x"]} onMover={mover}
          tramos={[{ a: Math.min(0, v), b: Math.max(0, v), ac: true, bc: true, color: "k" }]}
          puntos={[{ id: "x", x: v, color: "e", etiqueta: `x = ${fmt(v)}`, nombre: "valor de x" }]} />
        <F t={`|${E(fmt(v))}| = ${K(fmt(Math.abs(v)))}`} bloque />
      </div>
      <T dos>{vistos.neg && vistos.pos ? "−4 y 4 están a la misma distancia del 0: |−4| = |4| = 4." : "Prueba con un número negativo y uno positivo."}</T>
    </>
  );
}

function P2({ listo }) {
  const [p, setP] = useState(50);
  const [dentro, setDentro] = useState(false);
  const d = Math.abs(p - 52);
  const mover = (_, nv) => { setP(nv); if (Math.abs(nv - 52) <= 3) { setDentro(true); listo(); } };
  return (
    <>
      <T>Una encuesta da <b>52 %</b> con margen de error de <b>3 puntos</b> (datos de ejemplo). El valor real <F t={E("p")} /> está a 3 o menos de 52.</T>
      <div className="c1-pizarra">
        <Recta min={44} max={60} marcas={1} rotulos={[44, 46, 48, 50, 52, 54, 56, 58, 60]} arrastrables={["p"]} onMover={mover}
          tramos={[{ a: 49, b: 55, ac: true, bc: true, color: "p" }]}
          puntos={[{ id: "k", x: 52, color: "k", etiqueta: "52", arriba: false }, { id: "p", x: p, color: "e", etiqueta: `p = ${p}`, nombre: "valor real" }]} />
        <F t={`|${E("p")} - ${K("52")}| = ${d} \\;\\; ${d <= 3 ? "\\le" : ">"} \\;\\; 3`} bloque />
      </div>
      <T dos>{dentro ? <>La franja rosa son todos los p con <F t={`|${E("p")} - ${K("52")}| \\le 3`} />: de 49 a 55.</> : "Lleva p a un valor posible según la encuesta."}</T>
    </>
  );
}

function P3({ listo }) {
  return (
    <>
      <Opciones compromiso onBien={listo} pregunta="¿Es cierto que |x| = x siempre?" opciones={[
        { texto: "Sí: el valor absoluto «quita el signo» y deja x.", bien: false, devolucion: "Prueba x = −4: |−4| = 4, pero x = −4. Cuando x es negativo, |x| = −x (que es positivo)." },
        { texto: "No: si x es negativo, |x| = −x.", bien: true, devolucion: "Exacto. −x con x negativo es un número positivo: −(−4) = 4." },
      ]} />
      <Ficha titulo="Valor absoluto" definicion={<><F t={`|x| = \\begin{cases} x & \\text{si } x \\ge 0 \\\\ -x & \\text{si } x < 0 \\end{cases}`} /><br />Y |x − a| es la distancia entre x y a.</>}
        ejemplos={[{ tex: "|-7| = 7", nota: "distancia de −7 al 0" }, { tex: "|x - 52| \\le 3", nota: "x está a 3 o menos de 52" }]}
        contraejemplos={[{ tex: "|-x| = -x", nota: "falso para x = 2: |−2| = 2" }, { tex: "|a + b| = |a| + |b|", nota: "falso para a = 3, b = −3" }]} />
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres periodista de datos." situacion="Una encuesta da 40 % a un candidato, con margen de error de 2 puntos. El valor real es p."
        pregunta="¿Cuál es la distancia máxima entre p y 40?" />
      <Respuesta tipo="numero" correcta={2} onBien={listo} onFallo={onFallo}
        alAcertar="Eso es: |p − 40| ≤ 2. El margen de error es la distancia máxima." tipicos={[{ resp: 40, mensaje: "40 es el centro. Piden la distancia máxima al centro: el margen." }, { resp: 4, mensaje: "4 es el ancho total (de 38 a 42). La distancia al centro es la mitad." }]} />
    </>
  );
}

export default function D7ValorAbsoluto({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Desigualdades · D7" titulo="Valor absoluto" etiqueta="calculo-1/valor-absoluto" terminar={terminar} onFallo={onFallo}
      pantallas={[
        { titulo: "Una distancia", C: P1 },
        { titulo: "El margen de error", C: P2 },
        { titulo: "¿|x| = x?", C: P3 },
        { titulo: "Ahora tú", C: P4 },
      ]} />
  );
}
