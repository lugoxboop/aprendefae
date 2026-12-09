import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import Expresion, { e } from "../comun/Expresion.jsx";
import { Autoexplicacion, Banda, EntradaMate, Ficha, M, Stepper } from "../comun/piezas.jsx";

/*
 * F11 · Simplificar fracciones algebraicas   etiqueta: pc-fac-fracciones   id: pc26-fac-a11-fracciones
 * Para qué sirve factorizar (2). Lo que confunde: E-f, cancelar TÉRMINOS en vez
 * de FACTORES. Formato: PREDICE Y REVELA con el gato probando números, y
 * un ejemplo resuelto donde numerador y denominador se transforman moviéndose.
 */

function Fraccion({ num, den, lecturaNum, lecturaDen, resto }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
      <div style={{ display: "inline-grid", gap: 4 }} role="group" aria-label={`fracción: ${lecturaNum}, sobre ${lecturaDen}`}>
        <Expresion partes={num} lectura={lecturaNum} sinCorte />
        <div style={{ borderTop: "2px solid var(--pc-ink)" }} />
        <Expresion partes={den} lectura={lecturaDen} sinCorte />
      </div>
      {resto && <Expresion partes={resto.partes} lectura={resto.lectura} />}
    </div>
  );
}

function P1Predice({ listo }) {
  const [ok, setOk] = useState(false);
  const [x, setX] = useState(1);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="gato" puestos={["gafas"]} tamano={120} animo="tranquila" titulo="El gato, que comprueba con números" />
        <p className="pc-globo">Arriba hay una x y abajo otra. ¿Se tachan?</p>
      </div>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"\\dfrac{\\htmlClass{t-lin}{x}+\\htmlClass{t-cte}{2}}{\\htmlClass{t-lin}{x}} \\overset{?}{=} 2"} /></div></div>
      <Autoexplicacion pregunta="Predice: ¿es cierto?" opciones={[
        { texto: "Sí: se tacha la x de arriba con la de abajo.", bien: false, devolucion: "Es el error más común (E-f). Pruébalo con el gato abajo." },
        { texto: "No: la x de arriba está sumando, no multiplicando.", bien: true, devolucion: "Eso. Compruébalo con números abajo." },
      ]} onBien={() => setOk(true)} />
      <div className="pc-pizarra" style={{ display: "grid", gap: 6 }}>
        <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`\\dfrac{${x}+2}{${x}} = ${Number(((x + 2) / x).toFixed(2))}`} /></div>
        <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={1} max={6} onCambio={(v) => { setX(v); if (ok || v !== 1) listo(); }} />
      </div>
      {x !== 1 && <Banda tipo="error">Con x = {x} da {Number(((x + 2) / x).toFixed(2))}, no 2. Tachar la x estaba mal.</Banda>}
    </>
  );
}

function P2Regla() {
  return (
    <>
      <div className="pc-pizarra" style={{ display: "grid", gap: 12 }}>
        <div className="pc-expr"><M t={"\\dfrac{3\\cancel{x}}{\\cancel{x}} = 3"} /></div>
        <div className="pc-expr"><M t={"\\dfrac{\\cancel{x}+2}{\\cancel{x}} \\neq 2"} /></div>
      </div>
      <p className="pc-porque">Solo se cancela un <strong>factor</strong>: algo que multiplica a <strong>todo</strong> el numerador y a todo el denominador. En <M t="x+2" />, la x es un término (suma): no se cancela.</p>
      <p className="pc-texto-2">Por eso se factoriza primero: para que aparezcan factores que sí se pueden cancelar.</p>
    </>
  );
}

const PASOS = [
  { num: e("x^2:cuad#a|-#o|9:cte#b"), den: e("x:lin#dx|-#do|3:cte#d3"), ln: "equis al cuadrado menos nueve", ld: "equis menos tres",
    porque: "No hay factores a la vista: arriba hay una resta. Primero, factorizar el numerador." },
  { num: [{ k: "p1", op: "(" }, { k: "x1", tex: "x", rol: "lin", desde: "a" }, { k: "o1", op: "+" }, { k: "c1", tex: "3", rol: "cte", desde: "b" }, { k: "p2", op: ")" }, { k: "p3", op: "(" }, { k: "x2", tex: "x", rol: "lin", desde: "a", marca: 1 }, { k: "o", op: "-" }, { k: "c2", tex: "3", rol: "cte", desde: "b", marca: 1 }, { k: "p4", op: ")" }],
    den: [{ k: "q1", op: "(" }, { k: "dx", tex: "x", rol: "lin", marca: 1 }, { k: "do", op: "-" }, { k: "d3", tex: "3", rol: "cte", marca: 1 }, { k: "q2", op: ")" }],
    ln: "equis más tres, por, equis menos tres", ld: "equis menos tres", porque: "Diferencia de cuadrados (F4). Ahora (x − 3) es un factor arriba y abajo." },
  { num: [{ k: "p1", op: "(" }, { k: "x1", tex: "x", rol: "lin" }, { k: "o1", op: "+" }, { k: "c1", tex: "3", rol: "cte" }, { k: "p2", op: ")" }], den: [{ k: "uno", tex: "1", rol: "cte" }],
    ln: "equis más tres", ld: "uno", resto: { partes: [{ k: "eq", op: "=" }, { k: "r", tex: "x+3" }, { k: "cond", tex: "\\quad (x\\neq 3)" }], lectura: "igual a equis más tres, con equis distinto de tres" },
    porque: "(x − 3) sobre (x − 3) es 1: se cancela. Queda x + 3, pero x no puede ser 3.",
    pregunta: { texto: "¿Por qué aparece «x ≠ 3»?", opciones: [
      { texto: "Porque en la original x = 3 haría 0 el denominador.", bien: true, devolucion: "Exacto: la fracción original no existe en x = 3, y simplificar no lo arregla." },
      { texto: "Porque x + 3 no puede valer 6.", bien: false, devolucion: "x + 3 sí puede valer 6. El problema es la división entre 0 de la original." },
    ] } },
];

function P3({ listo }) {
  const [i, setI] = useState(0);
  const p = PASOS[i];
  const ultimo = i === PASOS.length - 1;
  return (
    <>
      <div className="pc-pizarra"><Fraccion num={p.num} den={p.den} lecturaNum={p.ln} lecturaDen={p.ld} resto={p.resto} /></div>
      <p className="pc-porque">{p.porque}</p>
      {p.pregunta && <Autoexplicacion pregunta={p.pregunta.texto} opciones={p.pregunta.opciones} onBien={listo} />}
      {!ultimo && <button type="button" className="pc-boton" style={{ flex: "0 0 auto" }} onClick={() => setI(i + 1)}>Siguiente paso</button>}
    </>
  );
}

function P4Tu({ listo }) {
  return (
    <>
      <p className="pc-texto">Tu turno: simplifica. Factoriza primero el numerador.</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"\\dfrac{\\htmlClass{t-cuad}{x^2}+\\htmlClass{t-lin}{5x}+\\htmlClass{t-cte}{6}}{\\htmlClass{t-lin}{x}+\\htmlClass{t-cte}{2}}"} /></div></div>
      <EntradaMate etiqueta="Simplificada" ejercicio={{
        respuesta: "x+3", pideFactorizada: false,
        alAcertar: "Bien: (x + 2)(x + 3) / (x + 2) = x + 3, con x ≠ −2.",
        errores: [
          { codigo: "E-f", expresion: "x^2+5x+3", mensaje: "Tachaste el 2 con parte del 6: son términos, no factores. Factoriza primero: (x + 2)(x + 3)." },
          { codigo: "E-f", expresion: "x^2+5x+6", mensaje: "Ese es el numerador sin cambios. Factorízalo y busca un factor igual al denominador." },
        ],
      }} onIntento={(r) => { if (r.estado === "bien") listo(); }} />
      <Ficha titulo="Simplificar una fracción algebraica"
        definicion={<>Se factorizan numerador y denominador y se cancelan los <strong>factores</strong> comunes: <M t="\dfrac{A\cdot C}{B\cdot C} = \dfrac{A}{B}" />, con <M t="C \neq 0" />. Los términos sumados no se cancelan.</>}
        ejemplos={[{ tex: "\\dfrac{x^2-9}{x-3} = x+3", nota: "Con x ≠ 3." }]}
        contraejemplos={[{ tex: "\\dfrac{x+2}{x} \\neq 2", nota: "x es un término del numerador (E-f)." }]} />
    </>
  );
}

export const F11 = {
  id: "pc26-fac-a11-fracciones",
  etiqueta: "pc-fac-fracciones",
  titulo: "Simplificar fracciones",
  pantallas: [
    { C: P1Predice, titulo: "¿Se tachan?" },
    { C: P2Regla, titulo: "Factores, no términos", libre: true },
    { C: P3, titulo: "Factoriza y luego cancela" },
    { C: P4Tu, titulo: "Tu turno" },
  ],
};

export default function F11Fracciones(props) {
  return <Aprender rotulo="Factorización · F11" titulo={F11.titulo} etiqueta={F11.etiqueta} pantallas={F11.pantallas} {...props} />;
}
