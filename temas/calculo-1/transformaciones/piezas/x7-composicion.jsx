import { useState } from "react";
import { Aprender, T, F, E, S, Opciones, PasoAPaso, Respuesta, Ficha } from "../../comun/base.jsx";
import { Cadena } from "../../comun/escenas.jsx";

/*
 * X7 · Composición f ∘ g: dos máquinas en cadena; la salida de g entra a f. El orden importa.
 * Es la base de la regla de la cadena (T9). Contexto: un subsidio que se duplica (g) y luego suma un bono (f).
 */

const G = { nombre: "g", regla: "2x" }; const Fm = { nombre: "f", regla: "x + 3" };

function P1({ listo }) {
  const [fase, setFase] = useState(0);
  const correr = () => { setFase(0); setTimeout(() => setFase(1), 60); setTimeout(() => setFase(2), 800); setTimeout(listo, 900); };
  return (
    <>
      <T>Un subsidio de <b>x</b> (millones): primero el gobierno lo duplica (<b>g</b>) y luego suma un bono de 3 (<b>f</b>). Datos de ejemplo.</T>
      <div className="c1-pizarra"><Cadena g={G} f={Fm} entrada={2} medio={4} salida={7} fase={fase} /></div>
      <button type="button" className="c1-boton" style={{ flex: "0 0 auto" }} onClick={correr}>Meter x = 2</button>
      <F t={`(${S("f")} \\circ g)(${E("2")}) = ${S("f")}(g(${E("2")}))`} bloque chica /><F t={`= ${S("f")}(4) = ${S("7")}`} bloque chica />
    </>
  );
}

function P2({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="Si cambias el orden (primero el bono, luego duplicar), ¿da lo mismo con x = 2?" opciones={[
      { texto: "Sí: son las mismas dos operaciones.", bien: false, devolucion: "g(f(2)) = g(5) = 10, y f(g(2)) = 7. El orden cambia el resultado." },
      { texto: "No: g(f(2)) = 10 y f(g(2)) = 7.", bien: true, devolucion: "Exacto. En general f ∘ g ≠ g ∘ f: el orden importa." },
    ]} />
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `(${S("f")} \\circ g)(${E("x")}) = ${S("f")}(g(${E("x")}))`, porque: "Primero g, y su salida entra a f." },
        { tex: `= ${S("f")}(2${E("x")})`, porque: "g(x) = 2x." },
        { tex: `= 2${E("x")} + 3`, porque: "f suma 3 a lo que le entra: a 2x.",
          pregunta: { texto: "¿Es lo mismo que f(x)·g(x)?", opciones: [
            { texto: "No: f(x)·g(x) = (x + 3)·2x, que es otra cosa.", bien: true, devolucion: "Exacto. Componer es encadenar máquinas, no multiplicarlas." },
            { texto: "Sí: el círculo ∘ es otra forma de multiplicar.", bien: false, devolucion: "El ∘ no es un producto: significa «aplicar g y luego f»." },
          ] } },
      ]} />
      <Ficha titulo="Composición" definicion={<>Dadas f y g, la <b>composición</b> es <F t="(f \circ g)(x) = f(g(x))" />. Su dominio son las x del dominio de g cuyo g(x) está en el dominio de f.</>}
        ejemplos={[{ tex: "f(x)=\\sqrt x,\\ g(x)=x-1:\\ \\sqrt{x-1}", nota: "" }]} contraejemplos={[{ tex: "(f\\circ g)(x) = f(x)\\,g(x)", nota: "componer no es multiplicar" }]} />
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <T>Sean <F t={`${S("f")}(${E("x")}) = ${E("x")}^2`} /> y <F t={`g(${E("x")}) = ${E("x")} + 1`} />. Escribe <F t={`${S("f")}(g(${E("x")}))`} />.</T>
      <Respuesta tipo="expresion" correcta="(x+1)^2" onBien={listo} onFallo={onFallo} alAcertar="Exacto: entra x + 1 a la máquina que eleva al cuadrado: (x + 1)²."
        tipicos={[{ resp: "x^2+1", mensaje: "Eso es g(f(x)): primero el cuadrado y luego +1. Aquí primero va g." }, { resp: "x^2(x+1)", mensaje: "Eso es f(x)·g(x). Componer es meter g(x) dentro de f." }]} />
    </>
  );
}

export default function X7Composicion({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Transformaciones · X7" titulo="Composición de funciones" etiqueta="calculo-1/composicion" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Dos máquinas en cadena", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Con letras", C: P3 }, { titulo: "Ahora tú", C: P4 }]} />
  );
}
