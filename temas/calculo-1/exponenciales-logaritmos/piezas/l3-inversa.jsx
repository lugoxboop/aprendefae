import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, Enunciado, Ficha, Dice } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";
import { Maquina } from "../../comun/escenas.jsx";
import { dec } from "../../comun/numeros.js";

/* L3 · Funciones inversas: f⁻¹ deshace lo que hace f. Entrada y salida cambian de papel (y de eje). */

const f = (x) => 2 * x + 3;

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <T>Una escala salarial pública: <F t={`${S("f")}(${E("x")}) = 2${E("x")} + 3`} /> da el salario (millones) según los años de servicio <F t={E("x")} />. Así, <F t={`${S("f")}(${E("1")}) = ${S("5")}`} />.</T>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="¿f⁻¹(x) es lo mismo que 1/f(x)?" opciones={[
        { texto: "Sí: el −1 es un exponente.", bien: false, devolucion: "Aquí no. f⁻¹(5) responde «¿cuántos años dan 5 millones?»: 1. En cambio 1/f(5) = 1/13." },
        { texto: "No: f⁻¹ deshace f; 1/f(x) es otra cosa.", bien: true, devolucion: "Exacto. f⁻¹(5) = 1 (los años), y 1/f(5) = 1/13." },
      ]} />
      {rev && <div className="c1-pizarra c1-entra"><Maquina nombre="f⁻¹" regla="(x − 3) / 2" entrada={5} salida={1} fase="fuera" /></div>}
    </>
  );
}

function P2({ listo }) {
  const [x, setX] = useState(-1);
  const [movido, setMovido] = useState(false);
  const mover = (v) => { setX(v); if (!movido) { setMovido(true); listo(); } };
  const y = f(x);
  return (
    <>
      <T>Si <F t={`(${E(dec(x))},\\ ${S(dec(y))})`} /> está en la gráfica de f, en la de f⁻¹ está <F t={`(${S(dec(y))},\\ ${E(dec(x))})`} />: las coordenadas se cambian de lugar.</T>
      <div className="c1-pizarra">
        <Plano x={[-4, 8]} y={[-4, 8]} igual alto={260}
          rectas={[{ m: 1, b: 0, color: "tenue", guion: true }]}
          curvas={[{ f, color: "s" }, { f: (t) => (t - 3) / 2, color: "p" }]}
          segmentos={[{ x1: x, y1: y, x2: y, y2: x, color: "k", guion: true, ancho: 2 }]}
          puntos={[{ id: "a", x, y, color: "s" }, { id: "b", x: y, y: x, color: "p" }]} />
        <p className="c1-texto-2" style={{ textAlign: "center" }}>f en violeta, f⁻¹ en rosa, espejo y = x punteado.</p>
      </div>
      <Deslizador etiqueta="x" valor={x} min={-3} max={2} paso={0.5} onCambio={mover} color="var(--t-lin)" formato={dec} />
    </>
  );
}

function P3({ listo }) {
  return (
    <>
      <div className="c1-pizarra">
        <Plano x={[-3, 3]} y={[-1, 5]} igual alto={200} curvas={[{ f: (t) => t * t, color: "s" }]} rectas={[{ m: 0, b: 4, color: "p" }]}
          puntos={[{ id: "a", x: -2, y: 4, color: "k" }, { id: "b", x: 2, y: 4, color: "k" }]} />
      </div>
      <Opciones compromiso onBien={listo} pregunta="¿y = x² (para todos los reales) tiene inversa?" opciones={[
        { texto: "No: la horizontal y = 4 la corta en x = −2 y x = 2.", bien: true, devolucion: "Exacto: f⁻¹(4) no sabría si devolver 2 o −2. No es uno a uno." },
        { texto: "Sí: la inversa es la raíz cuadrada.", bien: false, devolucion: "Solo si la recortas a x ≥ 0. Con todos los reales, 4 viene de 2 y de −2." },
      ]} />
      <Ficha titulo="Función inversa" definicion={<>Si f es <b>uno a uno</b> (nunca toma el mismo valor dos veces: ninguna horizontal la corta dos veces), su <b>inversa</b> f⁻¹ cumple f⁻¹(y) = x ⟺ f(x) = y.</>}
        ejemplos={[{ tex: "f(x)=2x+3,\\ f^{-1}(x)=\\tfrac{x-3}{2}", nota: "" }]}
        contraejemplos={[{ tex: "f^{-1}(x) = \\tfrac{1}{f(x)}", nota: "el −1 no es exponente" }, { tex: "x^2 \\text{ en } \\mathbb{R}", nota: "no es uno a uno" }]} />
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de talento humano." situacion="Con la escala f(x) = 2x + 3, una funcionaria gana 11 millones."
        datos={`${S("f")}(${E("x")}) = 2${E("x")} + 3`} pregunta="¿Cuánto vale f⁻¹(11), en años?" />
      <Respuesta tipo="numero" correcta={4} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 2x + 3 = 11 → x = 4 años. f⁻¹ deshace: resta 3 y divide entre 2."
        tipicos={[{ resp: 25, mensaje: "Eso es f(11): metiste 11 como años. Aquí 11 es el salario y buscas los años." }, { resp: 1 / 25, mensaje: "Eso es 1/f(11). f⁻¹ no es 1 sobre f." }]} />
      <Dice quien="gato">Comprueba: f(4) = 2·4 + 3 = 11.</Dice>
    </>
  );
}

export default function L3Inversa({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Exponenciales · L3" titulo="Funciones inversas" etiqueta="calculo-1/funcion-inversa" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "El espejo y = x", C: P2 }, { titulo: "Uno a uno", C: P3 }, { titulo: "Ahora tú", C: P4 }]} />
  );
}
