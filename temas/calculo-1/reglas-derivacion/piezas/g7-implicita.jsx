import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, PasoAPaso } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* G7 · Derivación implícita: y es una función escondida de x; cada y que se deriva pide su y′ (cadena). */

function P1({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="Si y depende de x, ¿la derivada de y² respecto a x es 2y?" opciones={[
      { texto: "Sí: como (x²)′ = 2x.", bien: false, devolucion: "y no es x: es una función de x. Por la cadena, (y²)′ = 2y·y′." },
      { texto: "No: es 2y·y′, por la regla de la cadena.", bien: true, devolucion: "Exacto: afuera «al cuadrado», adentro y(x)." },
    ]} />
  );
}

function P2({ listo, onFallo }) {
  const x = E("x"); const y = S("y");
  return (
    <>
      <T>El círculo <F t={`${x}^2 + ${y}^2 = 25`} /> no es una función, pero cerca de cada punto sí: deriva los dos lados.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `2${x} + 2${y}\\,${P("y'")} = 0`, porque: "x² da 2x; y² da 2y·y′; 25 da 0.",
          pregunta: { texto: "¿Por qué aparece y′ solo junto a y?", opciones: [
            { texto: "Porque y es función de x: la cadena pide su derivada.", bien: true, devolucion: "Exacto. Con x no hace falta: x′ = 1." },
            { texto: "Porque y′ siempre se pone al final.", bien: false, devolucion: "No es costumbre: es la cadena, porque y depende de x." },
          ] } },
        { tex: `${P("y'")} = -\\dfrac{${x}}{${y}}`, porque: "Despejamos y′." },
      ]} />
      <div className="c1-pizarra">
        <Plano x={[-6, 6]} y={[-6, 6]} igual alto={220} curvas={[{ f: (t) => Math.sqrt(25 - t * t), color: "s" }, { f: (t) => -Math.sqrt(25 - t * t), color: "s" }]}
          rectas={[{ m: -0.75, b: 4 + 0.75 * 3, color: "p" }]} puntos={[{ id: "p", x: 3, y: 4, color: "k", etiqueta: "(3, 4)", dx: 8, dy: -8 }]} />
      </div>
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Con <F t={`${S("y")}' = -\\dfrac{${E("x")}}{${S("y")}}`} />, ¿cuál es la pendiente de la tangente en <F t="(3,\\ 4)" />?</T>
      <Respuesta tipo="numero" correcta={-0.75} onBien={listo} onFallo={onFallo} alAcertar="Exacto: −3/4 = −0,75. Es la recta rosa de la pantalla anterior."
        tipicos={[{ resp: -4 / 3, mensaje: "Al revés: x va arriba. −3/4." }, { resp: 0.75, mensaje: "Falta el signo menos." }]} />
    </>
  );
}

export default function G7Implicita({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Reglas · G7" titulo="Derivación implícita" etiqueta="calculo-1/derivacion-implicita" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "El círculo", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
