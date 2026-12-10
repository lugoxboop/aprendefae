import { Aprender, T, F, E, S, P, K, Opciones, PasoAPaso } from "../../comun/base.jsx";

/* M6 · Forma 0/0 con raíces: multiplicar arriba Y abajo por el conjugado (es multiplicar por 1). */

function P1({ listo, onFallo }) {
  const x = E("x"); const r = `\\sqrt{${x} + 9}`;
  return (
    <>
      <T>Al sustituir <F t={`${x} = 0`} /> en <F t={`\\dfrac{${r} - 3}{${x}}`} /> da 0/0, y no hay nada que factorizar a simple vista.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\cdot\\ \\dfrac{${r} + 3}{${r} + 3}`, porque: "Multiplicamos por el conjugado arriba y abajo.",
          pregunta: { texto: "¿Por qué arriba y abajo?", opciones: [
            { texto: "Porque así multiplicamos por 1 y el valor no cambia.", bien: true, devolucion: "Exacto. Si solo fuera arriba, cambiaría la función." },
            { texto: "Para que se vea más ordenado.", bien: false, devolucion: "Es para no cambiar el valor: (algo)/(lo mismo) = 1." },
          ] } },
        { tex: `= \\dfrac{(${x} + 9) - 9}{${x}(${r} + 3)}`, porque: "(a − b)(a + b) = a² − b²: la raíz se va de arriba." },
        { tex: `= \\dfrac{1}{${r} + 3}`, porque: "Arriba queda x; se cancela con la x de abajo (x ≠ 0)." },
        { tex: `\\to \\dfrac{1}{3 + 3} = ${S("\\tfrac16")}`, porque: "Ahora sí se sustituye x = 0." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Te toca el final de <F t={`\\lim_{${x}\\to 4} \\dfrac{\\sqrt{${x}} - 2}{${x} - 4}`} />.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\cdot\\ \\dfrac{\\sqrt{${x}} + 2}{\\sqrt{${x}} + 2}`, porque: "Conjugado arriba y abajo." },
        { tex: `= \\dfrac{${x} - 4}{(${x} - 4)(\\sqrt{${x}} + 2)}`, porque: "Arriba: (√x)² − 2² = x − 4." },
        { tex: `= \\dfrac{1}{\\sqrt{${x}} + 2} \\to ${S("\\tfrac14")}`, hueco: { tipo: "numero", pide: "cancela y sustituye x = 4. Escribe el límite.", correcta: 0.25,
          tipicos: [{ resp: 0, mensaje: "Eso es leer 0/0 como 0. Tras cancelar queda 1/(√x + 2)." }], alAcertar: "Bien: 1/(2 + 2) = 1/4." } },
      ]} />
    </>
  );
}

function P3({ listo }) {
  return (
    <Opciones compromiso onBien={listo} pregunta="¿Se puede multiplicar solo el numerador por √(x + 9) + 3?" opciones={[
      { texto: "Sí: lo importante es quitar la raíz de arriba.", bien: false, devolucion: "Así cambias la función: es como multiplicar por algo distinto de 1. El límite saldría mal." },
      { texto: "No: hay que multiplicar arriba y abajo.", bien: true, devolucion: "Exacto: solo (algo)/(lo mismo) = 1 deja la función igual." },
    ]} />
  );
}

export default function M6Racionalizar({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Límites · M6" titulo="Forma 0/0 con raíces: racionalizar" etiqueta="calculo-1/limite-racionalizar" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "El conjugado", C: P1 }, { titulo: "Te falta uno", C: P2 }, { titulo: "Predice", C: P3 }]} />
  );
}
