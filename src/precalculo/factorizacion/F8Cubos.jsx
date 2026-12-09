import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Mascota from "../../components/Mascota.jsx";
import { e } from "../comun/Expresion.jsx";
import { Autoexplicacion, EntradaMate, Ficha, M, Stepper } from "../comun/piezas.jsx";

/*
 * F8 · Suma y diferencia de cubos          etiqueta: pc-fac-cubos   id: pc26-fac-a08-cubos
 * Una fórmula para reconocer: ficha + ejemplo resuelto corto + comprobación con
 * números (el gato). Lo que confunde: copiar el patrón de cuadrados,
 * a³ + b³ = (a + b)³. Sin baldosas: el modelo de volumen en el celular no es legible.
 */

const FICHA = (
  <Ficha titulo="Suma y diferencia de cubos"
    definicion={<><M t="a^3 + b^3 = (a+b)(a^2 - ab + b^2)" /> y <M t="a^3 - b^3 = (a-b)(a^2 + ab + b^2)" />. El primer factor lleva el signo de la expresión; el término del medio del segundo, el contrario.</>}
    ejemplos={[{ tex: "x^3+8 = (x+2)(x^2-2x+4)", nota: "8 = 2³." }, { tex: "x^3-27 = (x-3)(x^2+3x+9)", nota: "27 = 3³." }]}
    contraejemplos={[{ tex: "x^3+8 \\neq (x+2)^3", nota: "(x+2)³ = x³ + 6x² + 12x + 8." }, { tex: "x^3+8 \\neq (x+2)(x^2+4)", nota: "Falta el término −2x." }]} />
);

function P1Predice({ listo }) {
  const [x, setX] = useState(1);
  const [eligio, setEligio] = useState(false);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="gato" puestos={["gafas"]} tamano={120} animo="tranquila" titulo="El gato, que comprueba con números" />
        <p className="pc-globo">Muchos escriben <M t="x^3+8 = (x+2)^3" />. ¿Será?</p>
      </div>
      <Autoexplicacion pregunta="Pruébalo antes de responder: ¿es cierta esa igualdad?"
        opciones={[
          { texto: "No: con x = 1 da 9 a la izquierda y 27 a la derecha.", bien: true, devolucion: "Eso. Un solo contraejemplo basta para tumbar una identidad." },
          { texto: "Sí: es como con los cuadrados.", bien: false, devolucion: "Con los cuadrados tampoco funciona: (x+3)² ≠ x² + 9. Prueba con x = 1." },
        ]} onBien={() => { setEligio(true); listo(); }} />
      {eligio && (
        <div className="pc-pizarra" style={{ display: "grid", gap: 6 }}>
          <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`${x}^3 + 8 = ${x ** 3 + 8}`} /></div>
          <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`(${x}+2)^3 = ${(x + 2) ** 3}`} /></div>
          <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={-3} max={4} onCambio={setX} />
        </div>
      )}
    </>
  );
}

const EJ = [
  { partes: e("x^3:cuad#a|+#o|8:cte#b"), lectura: "equis al cubo más ocho", porque: "¿De qué son cubo? x³ es x·x·x y 8 es 2·2·2." },
  { partes: e("x^3:cuad#a|+#o|2^3:cte#b"), lectura: "equis al cubo más dos al cubo", porque: "Los «lados» del cubo son x y 2. Con ellos se arma la fórmula de la ficha." },
  { partes: [{ k: "p1", op: "(" }, { k: "x1", tex: "x", rol: "lin", desde: "a" }, { k: "o1", op: "+" }, { k: "d1", tex: "2", rol: "cte", desde: "b" }, { k: "p2", op: ")" },
      { k: "p3", op: "(" }, { k: "q", tex: "x^2", rol: "cuad", desde: "a" }, { k: "o2", op: "-" }, { k: "m", tex: "2x", rol: "lin" }, { k: "o3", op: "+" }, { k: "c", tex: "4", rol: "cte", desde: "b" }, { k: "p4", op: ")" }],
    lectura: "equis más dos, por, equis al cuadrado menos dos equis más cuatro",
    porque: "Primer factor: x + 2. Segundo: x², menos x·2, más 2².",
    pregunta: { texto: "¿Por qué el segundo factor no se sigue factorizando?", opciones: [
      { texto: "Porque ningún par de enteros multiplica 4 y suma −2.", bien: true, devolucion: "Exacto (F6): sin ese par, x² − 2x + 4 no se parte con enteros." },
      { texto: "Porque tiene tres términos.", bien: false, devolucion: "x² + 5x + 6 también tiene tres y sí se factoriza. Lo que decide es el par de números." },
      { texto: "Porque la fórmula lo prohíbe.", bien: false, devolucion: "La fórmula no prohíbe nada: compruébalo con la caja de pares (F6)." },
    ] } },
];

function P2({ listo }) {
  return <><PasoAPaso pasos={EJ} onFin={listo} />{FICHA}</>;
}

function P3Tu({ listo }) {
  return (
    <>
      <p className="pc-texto">Tu turno, con resta. Primero: ¿de qué es cubo 27?</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"\\htmlClass{t-cuad}{x^3} - \\htmlClass{t-cte}{27}"} /></div></div>
      <EntradaMate etiqueta="Forma factorizada"
        ejercicio={{
          respuesta: "(x-3)(x^2+3x+9)",
          alAcertar: "Bien: con resta, el primer factor lleva menos y el del medio del segundo, más.",
          errores: [
            { codigo: "F8", expresion: "(x-3)^3", mensaje: "(x − 3)³ = x³ − 9x² + 27x − 27. No es x³ − 27: es el patrón de cuadrados copiado." },
            { codigo: "F8", expresion: "(x-3)(x^2-3x+9)", mensaje: "Signo del medio: en la resta, el segundo factor lleva +3x. Mira la ficha." },
            { codigo: "F8", expresion: "(x-3)(x^2+9)", mensaje: "Falta el término del medio, 3x." },
          ],
        }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
      {FICHA}
    </>
  );
}

export const F8 = {
  id: "pc26-fac-a08-cubos",
  etiqueta: "pc-fac-cubos",
  titulo: "Suma y diferencia de cubos",
  pantallas: [
    { C: P1Predice, titulo: "¿Como los cuadrados?" },
    { C: P2, titulo: "La fórmula, paso a paso" },
    { C: P3Tu, titulo: "Tu turno" },
  ],
};

export default function F8Cubos(props) {
  return <Aprender rotulo="Factorización · F8" titulo={F8.titulo} etiqueta={F8.etiqueta} pantallas={F8.pantallas} {...props} />;
}
