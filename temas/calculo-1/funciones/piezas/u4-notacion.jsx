import { useState } from "react";
import { Aprender, T, F, E, S, P, Opciones, PasoAPaso, Respuesta, Dice } from "../../comun/base.jsx";
import { Maquina } from "../../comun/escenas.jsx";

/* U4 · Notación f(x) y evaluar, incluido f(a + h): lo que entra a la máquina es TODO lo del paréntesis. Base de la derivada. */

function P1({ listo }) {
  const [elegida, setElegida] = useState(false);
  return (
    <>
      <div className="c1-pizarra"><F t={`${S("f")}(${E("x")}) = ${E("x")}^2`} bloque /></div>
      <Opciones compromiso onElegir={() => { setElegida(true); listo(); }} pregunta="¿Es cierto que f(3 + 1) = f(3) + 1?" opciones={[
        { texto: "Sí: se suma el 1 afuera.", bien: false, devolucion: "Es la intuición más común. Pero f(3 + 1) = f(4) = 16, y f(3) + 1 = 9 + 1 = 10." },
        { texto: "No: f(3 + 1) = f(4) = 16, y f(3) + 1 = 10.", bien: true, devolucion: "Exacto. Lo que entra a la máquina es todo el paréntesis: 3 + 1 = 4." },
      ]} />
      {elegida && <div className="c1-pizarra"><Maquina regla="x²" entrada="3+1" salida={16} fase="fuera" /></div>}
    </>
  );
}

function P2({ listo, onFallo }) {
  const a = E("a"); const h = P("h");
  return (
    <>
      <T>Con letras pasa igual. Donde decía <F t={E("x")} />, entra <b>todo</b> <F t={`(${E("a")} + ${P("h")})`} />.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${S("f")}(${E("x")}) = ${E("x")}^2` },
        { tex: `${S("f")}(${a} + ${h}) = (${a} + ${h})^2`, porque: "Cambiamos cada x por (a + h), con su paréntesis.",
          pregunta: { texto: "¿Por qué va el paréntesis?", opciones: [
            { texto: "Porque lo que se eleva al cuadrado es toda la entrada.", bien: true, devolucion: "Eso es. Sin paréntesis quedaría a + h², que es otra cosa." },
            { texto: "Por costumbre: da igual ponerlo.", bien: false, devolucion: "No da igual: a + h² ≠ (a + h)². Prueba a = 1, h = 1: 2 contra 4." },
          ] } },
        { tex: `= ${a}^2 + 2${a}${h} + ${h}^2`, porque: "Desarrollamos el cuadrado de un binomio (no es a² + h²)." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Sea <F t={`${S("f")}(${E("x")}) = 3${E("x")} - 2`} />. Escribe <F t={`${S("f")}(${E("a")} + ${P("h")})`} />.</T>
      <Respuesta tipo="expresion" correcta="3(a+h)-2" onBien={listo} onFallo={onFallo} alAcertar="Exacto: 3(a + h) − 2 = 3a + 3h − 2."
        tipicos={[{ resp: "3a-2+h", mensaje: "Sumaste h afuera: eso es f(a) + h. La h entra a la máquina: 3(a + h) − 2." }, { resp: "3a+h-2", mensaje: "El 3 multiplica a toda la entrada: también a la h." }]} />
      <Dice quien="gato">Comprueba con a = 1, h = 1: f(2) = 3·2 − 2 = 4.</Dice>
    </>
  );
}

export default function U4Notacion({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U4" titulo="La notación f(x)" etiqueta="calculo-1/notacion-funcional" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "f(a + h)", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
