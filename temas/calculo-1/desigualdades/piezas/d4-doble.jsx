import { Aprender, T, E, K, PasoAPaso, Respuesta, Enunciado } from "../../comun/base.jsx";
import { Recta } from "../../comun/graficos.jsx";

/* D4 · Desigualdad doble: se opera en las tres partes a la vez (ER que se retira). */

const x = E("x");

function P1({ listo, onFallo }) {
  return (
    <>
      <T>Un evento cuesta <b>50 + 10x</b> millones si dura <b>x</b> días. El municipio quiere gastar <b>entre 100 y 200</b> millones, ambos incluidos.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${K("100")} \\le 50 + 10${x} \\le ${K("200")}`, porque: "Dos condiciones a la vez: al menos 100 y como mucho 200." },
        { tex: `${K("50")} \\le 10${x} \\le ${K("150")}`, porque: "Restamos 50 en las tres partes.",
          pregunta: { texto: "¿Por qué se resta 50 también a los extremos?", opciones: [
            { texto: "Porque lo que se hace en una parte se hace en todas, para no cambiar el orden.", bien: true, devolucion: "Eso es: es lo mismo que en una desigualdad simple, solo que aquí hay tres «lados»." },
            { texto: "Porque los extremos también tienen x.", bien: false, devolucion: "No tienen x: son 100 y 200. Se les resta 50 para que las tres partes sigan en el mismo orden." },
          ] } },
        { tex: `${K("5")} \\le ${x} \\le ${K("15")}`, porque: "Dividimos las tres partes entre 10 (positivo: nada se voltea)." },
        { tex: `${x} \\in [${K("5")},\\ ${K("15")}]`, porque: "El evento puede durar entre 5 y 15 días." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <T>Con un número negativo, se voltean <b>los dos</b> sentidos.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${K("1")} < 3 - 2${x} \\le ${K("7")}` },
        { tex: `-2 < -2${x} \\le 4`, porque: "Restamos 3 en las tres partes." },
        { tex: `1 > ${x} \\ge -2`, porque: "Dividimos entre −2 las tres partes: los dos sentidos se voltean." },
        { tex: `${x} \\in [-2,\\ 1)`, hueco: { tipo: "intervalo", pide: "lee 1 > x ≥ −2 de izquierda a derecha en la recta y escríbelo como intervalo.", correcta: "[-2, 1)",
          tipicos: [{ resp: "(-2, 1]", mensaje: "Mira qué extremo tiene el igual: x ≥ −2 incluye el −2; 1 > x no incluye el 1." }, { resp: "(1, -2]", mensaje: "En un intervalo el número menor va primero: [−2, 1)." }],
          alAcertar: "Bien: [−2, 1). El −2 entra (≥) y el 1 no (>)." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de una ONG." situacion="Las donaciones del mes son 2 + 4d millones, con d el número de días de campaña. La meta es recaudar más de 10 y menos de 30 millones."
        datos={`${K("10")} < 2 + 4${E("d")} < ${K("30")}`} pregunta="¿Cuántos días d cumplen la meta?" />
      <div className="c1-pizarra"><Recta min={0} max={10} /></div>
      <Respuesta tipo="intervalo" correcta="(2, 7)" onBien={listo} onFallo={onFallo}
        alAcertar="Exacto: 8 < 4d < 28, y entre 4: 2 < d < 7, o sea (2, 7)."
        tipicos={[{ resp: "(8, 28)", mensaje: "Te falta dividir las tres partes entre 4." }, { resp: "(3, 8)", mensaje: "Primero se resta 2 a las tres partes, y luego se divide entre 4." }, { resp: "[2, 7]", mensaje: "La meta es «más de» y «menos de»: los extremos no entran." }]} />
    </>
  );
}

export default function D4Doble({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Desigualdades · D4" titulo="Desigualdad doble" etiqueta="calculo-1/desigualdad-doble" terminar={terminar} onFallo={onFallo}
      pantallas={[
        { titulo: "Entre dos topes", C: P1 },
        { titulo: "Con un negativo", C: P2 },
        { titulo: "Ahora tú", C: P3 },
      ]} />
  );
}
