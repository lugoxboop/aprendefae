import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, PasoAPaso, Ficha } from "../../comun/base.jsx";

/* O6 · Formas indeterminadas y regla de l'Hospital. Predice: no se usa si no hay 0/0 o ∞/∞. Se deriva arriba y abajo por separado. */

function P1({ listo }) {
  return (
    <>
      <T>Calcula <F t={`\\lim_{${E("x")}\\to 1} \\dfrac{${E("x")}^2 + 1}{${E("x")} + 1}`} bloque /></T>
      <Opciones compromiso onBien={listo} pregunta="¿Sirve la regla de l'Hospital aquí?" opciones={[
        { texto: "Sí: derivo arriba y abajo y queda 2x/1 → 2.", bien: false, devolucion: "Sustituye primero: 2/2 = 1. No era 0/0, así que l'Hospital da un número falso (2)." },
        { texto: "No: al sustituir da 2/2 = 1, no es 0/0.", bien: true, devolucion: "Exacto. l'Hospital solo vale con 0/0 o ∞/∞." },
      ]} />
      <Ficha titulo="Regla de l'Hospital" definicion={<>Si <F t="\lim \tfrac{f}{g}" /> es de la forma <F t="\tfrac{0}{0}" /> o <F t="\tfrac{\infty}{\infty}" />, entonces <F t="\lim \tfrac{f}{g} = \lim \tfrac{f'}{g'}" /> (si este último existe). Se deriva arriba y abajo por separado.</>}
        ejemplos={[{ tex: "\\tfrac{e^x - 1}{x},\\ x\\to 0", nota: "0/0: sí aplica" }]}
        contraejemplos={[{ tex: "\\tfrac{x^2+1}{x+1},\\ x\\to 1", nota: "2/2: no aplica" }]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Calcula <F t={`\\lim_{${x}\\to 0} \\dfrac{e^{${x}} - 1}{${x}}`} bloque /></T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\dfrac{e^0 - 1}{0} = \\dfrac{0}{0}`, porque: "Sustituimos: forma indeterminada. Ahora sí aplica." },
        { tex: `\\lim_{${x}\\to 0} \\dfrac{${P(`e^{${x}}`)}}{${P("1")}}`, porque: "Derivamos arriba y abajo, cada uno por su lado.",
          pregunta: { texto: "¿Por qué no se usa la regla del cociente?", opciones: [
            { texto: "Porque l'Hospital deriva numerador y denominador por separado.", bien: true, devolucion: "Exacto: no es la derivada del cociente, es un cociente de derivadas." },
            { texto: "Porque el denominador es x.", bien: false, devolucion: "No depende de eso. La regla dice: f′ arriba, g′ abajo, cada una aparte." },
          ] } },
        { tex: `= ${K("1")}`, hueco: { tipo: "numero", pide: "sustituye x = 0 en eˣ/1.", correcta: 1,
          tipicos: [{ resp: 0, mensaje: "e⁰ = 1, no 0." }], alAcertar: "Bien: el límite vale 1." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asistente del curso." situacion="Al sustituir x = 1 en ln x / (x − 1) sale 0/0. Las derivadas son (ln x)′ = 1/x y (x − 1)′ = 1."
        datos={`\\lim_{${E("x")}\\to 1} \\dfrac{\\ln ${E("x")}}{${E("x")} - 1}`} pregunta="¿Cuánto vale el límite?" />
      <Respuesta tipo="numero" correcta={1} onBien={listo} onFallo={onFallo} alAcertar="Exacto: el límite es (1/x)/1 en x = 1, que da 1."
        tipicos={[{ resp: 0, mensaje: "Eso es solo el numerador al sustituir. Aplica l'Hospital: (1/x)/1 en x = 1." }]} />
    </>
  );
}

export default function O6LHospital({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Optimización · O6" titulo="Formas indeterminadas y l'Hospital" etiqueta="calculo-1/lhospital" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "Paso a paso", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
