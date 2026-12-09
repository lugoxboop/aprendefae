import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado, PasoAPaso } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* O5 · Prueba de la segunda derivada: en un crítico, f″ > 0 es valle (mínimo) y f″ < 0 es pico (máximo). Si f″ = 0, no concluye. */

function P1({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Clasifica los críticos de <F t={`${S("f")}(${x}) = ${x}^3 - 3${x}`} /> sin dibujar.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `3${x}^2 - 3 = 0 \\Rightarrow ${x} = \\pm 1`, porque: "Primero, los números críticos: f′(x) = 3x² − 3 igual a 0." },
        { tex: `${P("f''")}(${x}) = 6${x}`, porque: "Derivamos otra vez." },
        { tex: `${P("f''")}(${E("1")}) = 6 > 0 \\Rightarrow \\text{mín.}`, porque: "Cóncava hacia arriba en el crítico: es un valle.",
          pregunta: { texto: "¿Por qué f″ > 0 indica un mínimo?", opciones: [
            { texto: "La curva se abre hacia arriba: el punto plano es el fondo.", bien: true, devolucion: "Exacto: tangente plana + cóncava hacia arriba = fondo del valle." },
            { texto: "Porque f es positiva en ese punto.", bien: false, devolucion: "f(1) = −2, es negativa. Lo que cuenta es la concavidad, f″." },
          ] } },
        { tex: `${P("f''")}(${E("-1")}) = ${P("-6")} \\Rightarrow \\text{máx.}`, hueco: { tipo: "numero", pide: "calcula f″(−1).", correcta: -6,
          tipicos: [{ resp: 6, mensaje: "Cuidado con el signo: 6 · (−1) = −6." }], alAcertar: "Bien: f″(−1) < 0, cóncava hacia abajo: es un pico, máximo local." } },
      ]} />
    </>
  );
}

function P2({ listo }) {
  const [rev, setRev] = useState(false);
  return (
    <>
      <T>En <F t={`${S("f")}(${E("x")}) = ${E("x")}^4`} />: <F t={`f'(0) = 0`} /> y <F t={`${P("f''")}(0) = 0`} />.</T>
      <Opciones compromiso onElegir={() => { setRev(true); listo(); }} pregunta="¿Entonces x = 0 es un punto de inflexión?" opciones={[
        { texto: "Sí: f″ = 0 marca una inflexión.", bien: false, devolucion: "No: x⁴ tiene un mínimo en 0 y no cambia de concavidad. Con f″ = 0 la prueba no concluye." },
        { texto: "No se sabe con f″: hay que mirar más.", bien: true, devolucion: "Exacto. Con f″ = 0 la prueba no decide; aquí, con f′, se ve que es un mínimo." },
      ]} />
      {rev && <div className="c1-pizarra c1-entra"><Plano x={[-2, 2]} y={[-1, 6]} alto={170}
        curvas={[{ f: (x) => x ** 4, color: "s" }]} puntos={[{ id: "o", x: 0, y: 0, color: "k", etiqueta: "mínimo, no inflexión", dx: 10, dy: -12 }]} /></div>}
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres organizador de un cabildo abierto." situacion="La asistencia esperada es A(x) = −x² + 8x, en cientos, con x las semanas de convocatoria. A′(x) = −2x + 8 y A″(x) = −2."
        pregunta="¿Cuál es la asistencia máxima, en cientos?" />
      <Respuesta tipo="numero" correcta={16} onBien={listo} onFallo={onFallo} alAcertar="Exacto: A′ = 0 en x = 4; A″ < 0 confirma máximo; A(4) = −16 + 32 = 16."
        tipicos={[{ resp: 4, mensaje: "Esa es la semana. Te piden la asistencia: A(4)." }, { resp: -2, mensaje: "Ese es A″, que solo confirma que es máximo. Calcula A(4)." }]} />
    </>
  );
}

export default function O5SegundaDerivada({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Optimización · O5" titulo="Prueba de la segunda derivada" etiqueta="calculo-1/segunda-derivada" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Paso a paso", C: P1 }, { titulo: "Predice", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
