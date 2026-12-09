import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Expresion, { e } from "../comun/Expresion.jsx";
import { CuadradoMenos } from "../comun/escenas.jsx";
import { Autoexplicacion, EntradaMate, Ficha, M } from "../comun/piezas.jsx";

/*
 * F4 · Diferencia de cuadrados            etiqueta: pc-fac-dif-cuadrados   id: pc26-fac-a04-dif-cuadrados
 * Formato: problema antes de la explicación + PREDICE Y REVELA con la prueba
 * geométrica (cortar la franja y girarla). Es un movimiento en el tiempo: Jane
 * puede hacer su versión en video con el mismo dibujo y colores.
 * Fidelidad: el dibujo pide x > 3 (los lados son longitudes); el álgebra vale para todo x,
 * y la pantalla lo dice. Errores: (a−b)² = a² − b²; intentar factorizar x² + 9 (E-d).
 */

function P1Intenta({ listo }) {
  return (
    <>
      <p className="pc-texto">Antes del método, inténtalo: ¿puedes escribir esto como un producto?</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"\\htmlClass{t-cuad}{x^2} - \\htmlClass{t-cte}{9}"} /></div></div>
      <EntradaMate etiqueta="Tu intento" placeholder="(…)(…)"
        ejercicio={{
          respuesta: "(x+3)(x-3)",
          alAcertar: "¡Lo tienes! En la siguiente pantalla ves por qué funciona.",
          errores: [
            { codigo: "F4", expresion: "(x-3)^2", mensaje: "(x − 3)² da x² − 6x + 9: aparece un término del medio que aquí no está. En la siguiente pantalla está la idea." },
            { codigo: "F4", expresion: "(x+3)^2", mensaje: "(x + 3)² da x² + 6x + 9. Aquí no hay término del medio. Mira la siguiente pantalla." },
          ],
          mensajes: { error: "Todavía no. No pasa nada: era para intentarlo. La siguiente pantalla te muestra la forma." },
        }}
        onIntento={() => listo()} />
    </>
  );
}

const PASOS = [
  e("x^2:cuad#a"),
  e("x^2:cuad#a|-#m|9:cte#b"),
  [{ k: "p1", op: "(" }, { k: "x1", tex: "x", rol: "lin", desde: "a" }, { k: "o1", op: "+" }, { k: "t1", tex: "3", rol: "cte", desde: "b" }, { k: "p2", op: ")" },
   { k: "p3", op: "(" }, { k: "x2", tex: "x", rol: "lin", desde: "a" }, { k: "m", op: "-" }, { k: "t2", tex: "3", rol: "cte", desde: "b" }, { k: "p4", op: ")" }],
];
const TEXTO = [
  "Un piso cuadrado de lado x. Su área es x².",
  "Le quitamos una esquina de 3 × 3: quedan x² − 9 de área, con forma de L.",
  "Cortamos la franja de abajo y la giramos al costado. Mismo piso, ahora rectángulo: (x + 3)(x − 3).",
];
const BOTON = ["Quitar la esquina", "Cortar y girar"];

function P2Revela({ listo }) {
  const [f, setF] = useState(0);
  return (
    <>
      <div className="pc-pizarra" style={{ display: "grid", gap: 10 }}>
        <CuadradoMenos fase={f} />
        <Expresion partes={PASOS[f]} lectura={["equis al cuadrado", "equis al cuadrado menos nueve", "equis más tres, por, equis menos tres"][f]} />
      </div>
      <p className="pc-porque">{TEXTO[f]}</p>
      {f < 2
        ? <button type="button" className="pc-boton" style={{ flex: "0 0 auto" }} onClick={() => { const n = f + 1; setF(n); if (n === 2) listo(); }}>{BOTON[f]}</button>
        : <p className="pc-texto-2">El dibujo pide x mayor que 3 (son longitudes). Multiplicando se comprueba que vale para cualquier x.</p>}
    </>
  );
}

function P3PorQue({ listo }) {
  return (
    <>
      <div className="pc-pizarra" style={{ display: "grid", gap: 6 }}>
        <div className="pc-expr"><M t={"(x+3)(x-3) = x^2 \\htmlClass{t-lin}{- 3x + 3x} - 9 = x^2 - 9"} /></div>
      </div>
      <p className="pc-porque">Al multiplicar, los términos del medio se cancelan: <M t="-3x + 3x = 0" />. Por eso no queda término del medio.</p>
      <Autoexplicacion pregunta="Entonces, ¿se puede factorizar x² + 9 de la misma forma?"
        opciones={[
          { texto: "No: (x + 3)(x − 3) da x² − 9, con menos. Con más no se cancela nada así.", bien: true, devolucion: "Exacto. x² + 9 no se factoriza con números reales: la suma de cuadrados no se parte." },
          { texto: "Sí: (x + 3)(x + 3).", bien: false, devolucion: "(x + 3)² da x² + 6x + 9: sobra el término del medio." },
          { texto: "Sí: (x + 3)(x − 3).", bien: false, devolucion: "Multiplícalo: da x² − 9, no x² + 9. Ese es el error E-d del tema." },
        ]} onBien={listo} />
      <Ficha titulo="Diferencia de cuadrados"
        definicion={<><M t="a^2 - b^2 = (a+b)(a-b)" />. Dos cuadrados restados se factorizan como «suma por diferencia» de sus lados. La suma <M t="a^2+b^2" /> no se factoriza con reales.</>}
        ejemplos={[{ tex: "x^2-9 = (x+3)(x-3)", nota: "9 = 3²." }, { tex: "4x^2-25 = (2x+5)(2x-5)", nota: "4x² = (2x)²." }]}
        contraejemplos={[{ tex: "x^2+9", nota: "Suma de cuadrados: no se parte." }, { tex: "(x-3)^2 \\neq x^2-9", nota: "Da x² − 6x + 9." }]} />
    </>
  );
}

function P4Tu({ listo }) {
  return (
    <>
      <p className="pc-texto">Tu turno. Primero: ¿de qué es cuadrado cada término?</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"\\htmlClass{t-cuad}{4x^2} - \\htmlClass{t-cte}{25}"} /></div></div>
      <EntradaMate etiqueta="Forma factorizada"
        ejercicio={{
          respuesta: "(2x+5)(2x-5)",
          alAcertar: "Bien: 4x² = (2x)² y 25 = 5². Suma por diferencia de los lados.",
          errores: [
            { codigo: "F4", expresion: "(4x+5)(4x-5)", mensaje: "(4x)² es 16x², no 4x². ¿Qué al cuadrado da 4x²?" },
            { codigo: "F4", expresion: "(2x-5)^2", mensaje: "(2x − 5)² tiene término del medio (−20x). Aquí no hay: es suma por diferencia." },
            { codigo: "F4", expresion: "(2x+25)(2x-25)", mensaje: "El 25 es el cuadrado; su lado es 5." },
          ],
        }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
      <p className="pc-texto-2">Pista de forma: <M t="(\square + \square)(\square - \square)" /></p>
    </>
  );
}

export const F4 = {
  id: "pc26-fac-a04-dif-cuadrados",
  etiqueta: "pc-fac-dif-cuadrados",
  titulo: "Diferencia de cuadrados",
  pantallas: [
    { C: P1Intenta, titulo: "Inténtalo primero" },
    { C: P2Revela, titulo: "Corta y gira" },
    { C: P3PorQue, titulo: "¿Y con más?" },
    { C: P4Tu, titulo: "Tu turno" },
  ],
};

export default function F4DiferenciaCuadrados(props) {
  return <Aprender rotulo="Factorización · F4" titulo={F4.titulo} etiqueta={F4.etiqueta} pantallas={F4.pantallas} {...props} />;
}
