import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { e } from "../comun/Expresion.jsx";
import { Banda, EntradaMate, Ficha, M } from "../comun/piezas.jsx";

/*
 * F2 · Factor común                       etiqueta: pc-fac-comun   id: pc26-fac-a02-factor-comun
 * Formato: ejemplo resuelto que se RETIRA (Renkl y Atkinson, 2003): completo →
 * le falta un paso → le faltan dos → solo. Autoexplicación en el paso clave
 * (Chi et al., 1989). El factor común viaja fuera del paréntesis (regla 7).
 * Errores del plan: E-b (se pierde el 1) y E-i (signos al sacar un negativo).
 * Sin baldosas: aquí hay términos negativos y el modelo de área dejaría de ser fiel.
 */

const FICHA = (
  <Ficha titulo="Factor común"
    definicion={<>El factor común de una suma es el <strong>mayor</strong> factor (número y potencia de <M t="x" />) que divide a todos sus términos. Se aplica la distributiva al revés: <M t="ab + ac = a(b + c)" />.</>}
    ejemplos={[
      { tex: "6x^2+9x = 3x(2x+3)", nota: "3 divide a 6 y a 9; x está en los dos." },
      { tex: "4x+4 = 4(x+1)", nota: "El segundo término sale entero: deja un 1." },
    ]}
    contraejemplos={[
      { tex: "6x^2+9x = 3(2x^2+3x)", nota: "Es equivalente, pero no es el mayor: adentro queda una x común." },
      { tex: "4x+4 = 4(x)", nota: "Se perdió el 1: da 4x, no 4x + 4." },
    ]} />
);

/* Ejemplo 1, completo: 6x² + 9x */
const EJ1 = [
  { partes: e("6x^2:cuad#t1|+#o|9x:lin#t2"), lectura: "seis equis al cuadrado más nueve equis",
    porque: "Queremos escribirla como producto. Primero buscamos qué comparten los dos términos." },
  { partes: [
      { k: "f1", tex: "3", rol: "fac", desde: "t1", marca: 1 }, { k: "d1", op: "·" }, { k: "r1a", tex: "2", rol: "cuad", desde: "t1" }, { k: "d2", op: "·" },
      { k: "x1", tex: "x", rol: "fac", desde: "t1", marca: 1 }, { k: "d3", op: "·" }, { k: "r1b", tex: "x", rol: "cuad", desde: "t1" },
      { k: "o", op: "+" },
      { k: "f2", tex: "3", rol: "fac", desde: "t2", marca: 1 }, { k: "d4", op: "·" }, { k: "r2", tex: "3", rol: "lin", desde: "t2" }, { k: "d5", op: "·" }, { k: "x2", tex: "x", rol: "fac", desde: "t2", marca: 1 },
    ], lectura: "tres por dos por equis por equis, más tres por tres por equis",
    porque: "Partimos cada término en factores. Lo que se repite en los dos, en rosa: un 3 y una x." },
  { partes: [
      { k: "F", tex: "3x", rol: "fac", desde: "f1" }, { k: "pa", op: "(" }, { k: "r1", tex: "2x", rol: "cuad", desde: "r1a" }, { k: "o", op: "+" }, { k: "r2", tex: "3", rol: "lin" }, { k: "pc", op: ")" },
    ], lectura: "tres equis por, dos equis más tres",
    porque: "El 3x sale una sola vez, al frente. Adentro queda lo que le sobró a cada término.",
    pregunta: { texto: "¿Por qué se saca 3x y no solo 3?", opciones: [
      { texto: "Porque 3x es lo más grande que divide a los dos términos.", bien: true, devolucion: "Exacto: el factor común es el mayor. Con solo 3 quedaría 3(2x² + 3x), y adentro todavía hay una x común." },
      { texto: "Porque siempre se saca la x.", bien: false, devolucion: "No siempre: en 4x + 4 la x no está en los dos términos, así que no sale." },
      { texto: "Porque 3x es el primer término.", bien: false, devolucion: "El primer término es 6x². Se busca lo que comparten todos, no lo que va primero." },
    ] } },
  { partes: [
      { k: "F", tex: "3x", rol: "fac" }, { k: "d6", op: "·" }, { k: "r1", tex: "2x", rol: "cuad" }, { k: "o", op: "+" }, { k: "F2", tex: "3x", rol: "fac", desde: "F" }, { k: "d7", op: "·" }, { k: "r2", tex: "3", rol: "lin" },
      { k: "br", br: true }, { k: "eq", op: "=" }, { k: "t1", tex: "6x^2", rol: "cuad" }, { k: "o2", op: "+" }, { k: "t2", tex: "9x", rol: "lin" },
    ], lectura: "comprobación: tres equis por dos equis más tres equis por tres es igual a seis equis al cuadrado más nueve equis",
    porque: "Comprobamos multiplicando de vuelta: da la expresión original. Si no diera, algo se perdió por el camino." },
];

function P1Completo({ listo }) {
  return <><p className="pc-texto-2">Ejemplo 1 · completo. Toca «Siguiente paso» y mira de dónde sale cada término.</p><PasoAPaso pasos={EJ1} onFin={listo} /></>;
}

/* Ejemplo 2, le falta un paso: 4x + 4 */
const EJ2 = [
  { partes: e("4x:lin#t1|+#o|4:cte#t2"), lectura: "cuatro equis más cuatro", porque: "Los dos términos tienen un 4. La x solo está en el primero." },
  { partes: [
      { k: "f1", tex: "4", rol: "fac", desde: "t1", marca: 1 }, { k: "d1", op: "·" }, { k: "r1", tex: "x", rol: "lin", desde: "t1" },
      { k: "o", op: "+" }, { k: "f2", tex: "4", rol: "fac", desde: "t2", marca: 1 }, { k: "d2", op: "·" }, { k: "r2", tex: "1", rol: "cte", desde: "t2" },
    ], lectura: "cuatro por equis más cuatro por uno", porque: "Ojo: 4 es 4·1. Ese 1 no desaparece cuando el 4 sale." },
  { partes: [{ k: "F", tex: "4", rol: "fac", desde: "f1" }, { k: "pa", op: "(" }, { k: "r1", tex: "x", rol: "lin" }, { k: "o", op: "+" }, { k: "r2", tex: "1", rol: "cte" }, { k: "pc", op: ")" }],
    lectura: "cuatro por, equis más uno",
    hueco: { pide: "saca el 4 y escribe la forma factorizada.", etiqueta: "Forma factorizada",
      ejercicio: { respuesta: "4(x+1)", errores: [
        { codigo: "E-b", expresion: "4x", mensaje: "Eso da 4x al multiplicar: se perdió el +4. Cuando un término sale entero, adentro deja un 1." },
        { codigo: "E-b", expresion: "4(x+4)", mensaje: "El 4 ya salió: adentro no vuelve a quedar. Del segundo término solo sobra el 1." },
      ] } } },
  { partes: [{ k: "F", tex: "4", rol: "fac" }, { k: "pa", op: "(" }, { k: "r1", tex: "x", rol: "lin" }, { k: "o", op: "+" }, { k: "r2", tex: "1", rol: "cte" }, { k: "pc", op: ")" }],
    lectura: "cuatro por, equis más uno", porque: "Comprueba: 4·x + 4·1 = 4x + 4. Es la original." },
];

function P2Falta1({ listo }) {
  return <><p className="pc-texto-2">Ejemplo 2 · te falta un paso.</p><PasoAPaso pasos={EJ2} onFin={listo} /></>;
}

/* Ejemplo 3, le faltan dos: 10x³ − 15x² */
const EJ3 = [
  { partes: e("10x^3:cuad#t1|-#o|15x^2:lin#t2"), lectura: "diez equis al cubo menos quince equis al cuadrado",
    porque: "Número: el mayor que divide a 10 y a 15. Letra: la menor potencia de x que aparece." },
  { partes: [{ k: "F", tex: "5x^2", rol: "fac", desde: "t1", marca: 1 }], lectura: "cinco equis al cuadrado",
    hueco: { pide: "escribe el factor común (número y potencia de x).", etiqueta: "Factor común",
      ejercicio: { respuesta: "5x^2", pideFactorizada: false, errores: [
        { codigo: "F2", expresion: "5x", mensaje: "5x es común, pero no el mayor: los dos términos tienen al menos x²." },
        { codigo: "F2", expresion: "5", mensaje: "5 es común, pero también lo es x²: los dos términos la tienen." },
        { codigo: "F2", expresion: "5x^3", mensaje: "15x² no tiene x³. Se saca la menor potencia que aparece: x²." },
      ] } } },
  { partes: [{ k: "F", tex: "5x^2", rol: "fac" }, { k: "pa", op: "(" }, { k: "r1", tex: "2x", rol: "cuad", desde: "t1" }, { k: "o", op: "-" }, { k: "r2", tex: "3", rol: "lin", desde: "t2" }, { k: "pc", op: ")" }],
    lectura: "cinco equis al cuadrado por, dos equis menos tres",
    hueco: { pide: "escribe la forma factorizada completa.", etiqueta: "Forma factorizada",
      ejercicio: { respuesta: "5x^2(2x-3)", errores: [
        { codigo: "E-i", expresion: "5x^2(2x+3)", mensaje: "El signo: 5x²·(+3) daría +15x². El segundo término era −15x², así que adentro va −3." },
      ] } } },
];

function P3Falta2({ listo }) {
  return <><p className="pc-texto-2">Ejemplo 3 · te faltan dos pasos.</p><PasoAPaso pasos={EJ3} onFin={listo} />{FICHA}</>;
}

function P4Solo({ listo }) {
  const [hecho, setHecho] = useState(false);
  return (
    <>
      <p className="pc-texto">Solo, y con un signo menos adelante. Saca el factor común <strong>con su signo</strong>:</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"-\\htmlClass{t-cuad}{2x^2} + \\htmlClass{t-lin}{8x}"} /></div></div>
      <EntradaMate etiqueta="Forma factorizada" placeholder="−2x(…)"
        ejercicio={{
          respuesta: "-2x(x-4)",
          alAcertar: "Bien. Sacar −2x cambia el signo de todo lo de adentro: −2x·(−4) = +8x.",
          errores: [
            { codigo: "E-i", expresion: "-2x(x+4)", mensaje: "Revisa el signo de adentro: −2x·(+4) = −8x, y el original tiene +8x. Al sacar un negativo, cambian todos los signos." },
            { codigo: "E-b", expresion: "-2x(x)", mensaje: "Se perdió el segundo término: −2x·x solo da −2x²." },
          ],
        }}
        onIntento={(r) => { if (r.estado === "bien") { setHecho(true); listo(); } }} />
      {hecho && <Banda tipo="bien">También valía <M t="2x(4-x)" />: es la misma expresión, sacando +2x.</Banda>}
    </>
  );
}

export const F2 = {
  id: "pc26-fac-a02-factor-comun",
  etiqueta: "pc-fac-comun",
  titulo: "Factor común",
  pantallas: [
    { C: P1Completo, titulo: "Saca lo que se repite" },
    { C: P2Falta1, titulo: "El 1 que no se ve" },
    { C: P3Falta2, titulo: "Número y potencia" },
    { C: P4Solo, titulo: "Tu turno, con signo" },
  ],
};

export default function F2FactorComun(props) {
  return <Aprender rotulo="Factorización · F2" titulo={F2.titulo} etiqueta={F2.etiqueta} pantallas={F2.pantallas} {...props} />;
}
