import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, PasoAPaso } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* M5 · Forma 0/0: factorizar y simplificar. 0/0 no es un valor: es una señal de que hay un factor común. */

function P1({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <div className="c1-pizarra"><F t={`\\lim_{${E("x")}\\to 3} \\dfrac{${E("x")}^2 - 9}{${E("x")} - 3}`} bloque /></div>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="Al sustituir da 0/0. ¿Cuánto vale el límite?" opciones={[
        { texto: "0, porque 0/0 = 0.", bien: false, devolucion: "0/0 no es 0 ni ningún número: es una forma indeterminada. Mira la gráfica: va hacia 6." },
        { texto: "No existe, porque se divide entre 0.", bien: false, devolucion: "En x = 3 no está definida, pero el límite no mira x = 3. Cerca de 3 los valores van a 6." },
        { texto: "6.", bien: true, devolucion: "Exacto. Es la recta x + 3 con un hueco en x = 3." },
      ]} />
      {rev && <div className="c1-pizarra c1-entra"><Plano x={[-1, 5]} y={[-1, 9]} igual alto={220} curvas={[{ f: (x) => x + 3, color: "s", huecos: [3] }]} puntos={[]} /><p className="c1-texto-2" style={{ textAlign: "center" }}>Una recta con un hueco en (3, 6).</p></div>}
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
      { tex: `\\dfrac{${x}^2 - 9}{${x} - 3}`, porque: "Arriba hay una diferencia de cuadrados." },
      { tex: `= \\dfrac{(${x} - 3)(${x} + 3)}{${x} - 3}`, porque: "Factorizamos." },
      { tex: `= ${x} + 3`, porque: "Cancelamos (x − 3).",
        pregunta: { texto: "¿Por qué se vale cancelar x − 3?", opciones: [
          { texto: "Porque en el límite x ≠ 3, así que x − 3 ≠ 0.", bien: true, devolucion: "Exacto: el límite mira x cerca de 3, nunca igual a 3." },
          { texto: "Porque 0/0 = 1.", bien: false, devolucion: "0/0 no es 1. Se vale porque x ≠ 3 en el límite." },
        ] } },
      { tex: `\\lim_{${x}\\to 3}(${x} + 3) = ${S("6")}`, porque: "Ahora sí, sustitución directa." },
    ]} />
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Calcula <F t={`\\lim_{${E("x")}\\to -1} \\dfrac{${E("x")}^2 + 3${E("x")} + 2}{${E("x")} + 1}`} />.</T>
      <Respuesta tipo="numero" correcta={1} onBien={listo} onFallo={onFallo} alAcertar="Exacto: (x + 1)(x + 2)/(x + 1) = x + 2 → −1 + 2 = 1."
        tipicos={[{ resp: 0, mensaje: "Eso es 0/0 leído como 0. Factoriza arriba: (x + 1)(x + 2)." }]} />
    </>
  );
}

export default function M5Factorizar({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Límites · M5" titulo="Forma 0/0: factorizar" etiqueta="calculo-1/limite-factorizar" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Factoriza", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
