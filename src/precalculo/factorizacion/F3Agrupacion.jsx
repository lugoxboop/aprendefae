import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { e } from "../comun/Expresion.jsx";
import { Ficha } from "../comun/piezas.jsx";

/*
 * F3 · Agrupación                         etiqueta: pc-fac-agrupacion   id: pc26-fac-a03-agrupacion
 * Procedimiento → ejemplo resuelto que se retira (completo, falta uno, faltan dos).
 * Lo que confunde: parar en x²(x+2) + 3(x+2) (todavía es una SUMA) y el signo
 * del segundo grupo. El paréntesis repetido se marca y VIAJA al frente.
 */

const P = (k, desde) => [
  { k: `${k}pa`, op: "(", desde }, { k: `${k}x`, tex: "x", rol: "lin", marca: 1, desde }, { k: `${k}o`, op: "+" }, { k: `${k}c`, tex: "2", rol: "cte", marca: 1, desde }, { k: `${k}pc`, op: ")" },
];

const EJ1 = [
  { partes: e("x^3:cuad#a|+#o1|2x^2:cuad#b|+#o2|3x:lin#c|+#o3|6:cte#d"), lectura: "equis al cubo más dos equis al cuadrado más tres equis más seis",
    porque: "Cuatro términos y nada común a todos. Probamos en parejas." },
  { partes: [{ k: "g1a", op: "(" }, ...e("x^3:cuad#a|+#o1|2x^2:cuad#b"), { k: "g1c", op: ")" }, { k: "o2", op: "+" }, { k: "g2a", op: "(" }, ...e("3x:lin#c|+#o3|6:cte#d"), { k: "g2c", op: ")" }],
    lectura: "paréntesis equis al cubo más dos equis al cuadrado, más paréntesis tres equis más seis",
    porque: "Agrupamos de a dos. Cada pareja sí tiene algo en común." },
  { partes: [{ k: "F1", tex: "x^2", rol: "fac", desde: "a" }, ...P("p1", "b"), { k: "br", br: true }, { k: "o2", op: "+" }, { k: "F2", tex: "3", rol: "fac", desde: "c" }, ...P("p2", "d")],
    lectura: "equis al cuadrado por, equis más dos, más tres por, equis más dos",
    porque: "Factor común en cada pareja (rosa). Aparece el mismo paréntesis dos veces: (x + 2).",
    pregunta: { texto: "¿Por qué no paramos aquí?", opciones: [
      { texto: "Porque la última operación todavía es una suma: no es un producto.", bien: true, devolucion: "Eso es. Hay dos términos unidos por un «+». Falta un factor común más: el paréntesis repetido." },
      { texto: "Porque está mal agrupado.", bien: false, devolucion: "La agrupación está bien: lo prueba que salió el mismo paréntesis en las dos parejas." },
      { texto: "Porque falta sacar la x.", bien: false, devolucion: "La x no está en el 3 de la segunda pareja. Lo común a las dos es (x + 2)." },
    ] } },
  { partes: [...P("p1"), { k: "q1", op: "(" }, { k: "F1", tex: "x^2", rol: "fac" }, { k: "o2", op: "+" }, { k: "F2", tex: "3", rol: "fac" }, { k: "q2", op: ")" }].map((p) => (p.marca ? { ...p, marca: 0 } : p)),
    lectura: "equis más dos, por, equis al cuadrado más tres",
    porque: "El paréntesis repetido es ahora el factor común: sale al frente. Adentro queda lo que sobró: x² y 3." },
];
/* que el segundo paréntesis se una al primero al salir */
EJ1[2].partes = EJ1[2].partes.map((p) => (p.k.startsWith("p2") ? { ...p, hacia: p.k.replace("p2", "p1") } : p));

function P1({ listo }) {
  return <><p className="pc-texto-2">Ejemplo 1 · completo.</p><PasoAPaso pasos={EJ1} onFin={listo} /></>;
}

const EJ2 = [
  { partes: e("x^3:cuad#a|-#o1|3x^2:cuad#b|+#o2|4x:lin#c|-#o3|12:cte#d"), lectura: "equis al cubo menos tres equis al cuadrado más cuatro equis menos doce",
    porque: "Primero las parejas: (x³ − 3x²) y (4x − 12)." },
  { partes: e("x^2:fac#F1|(#pa|x:lin#x1|-#m1|3:cte#c1|)#pc|BR|+#o2|4:fac#F2|(#pa2|x:lin#x2|-#m2|3:cte#c2|)#pc2"), lectura: "equis al cuadrado por equis menos tres, más cuatro por equis menos tres",
    porque: "Factor común en cada pareja. Sale el mismo paréntesis: (x − 3)." },
  { partes: e("(#pa|x:lin#x1|-#m1|3:cte#c1|)#pc|(#q1|x^2:fac#F1|+#o2|4:fac#F2|)#q2"), lectura: "equis menos tres, por, equis al cuadrado más cuatro",
    hueco: { pide: "saca el paréntesis repetido y escribe la forma factorizada.", etiqueta: "Forma factorizada", ejercicio: {
      respuesta: "(x-3)(x^2+4)",
      mensajes: { desarrollada: "Vas bien: ese es el paso intermedio, pero sigue siendo una suma. Ahora el paréntesis repetido sale como factor común." },
    } } },
];

function P2({ listo }) {
  return <><p className="pc-texto-2">Ejemplo 2 · te falta el último paso.</p><PasoAPaso pasos={EJ2} onFin={listo} /></>;
}

const EJ3 = [
  { partes: e("x^3:cuad#a|+#o1|x^2:cuad#b|-#o2|5x:lin#c|-#o3|5:cte#d"), lectura: "equis al cubo más equis al cuadrado menos cinco equis menos cinco",
    porque: "Parejas: (x³ + x²) y (−5x − 5). La segunda empieza con menos: sacaremos −5." },
  { partes: e("x^2:fac#F1|(#pa|x:lin#x1|+#m1|1:cte#c1|)#pc|BR|-#o2|5:fac#F2|(#pa2|x:lin#x2|+#m2|1:cte#c2|)#pc2"), lectura: "equis al cuadrado por equis más uno, menos cinco por equis más uno",
    hueco: { pide: "saca el factor común de la segunda pareja, −5x − 5 (con su signo).", etiqueta: "Segunda pareja factorizada", ejercicio: {
      respuesta: "-5(x+1)",
      errores: [{ codigo: "E-i", expresion: "-5(x-1)", mensaje: "Revisa el signo: −5·(−1) = +5, y la pareja tiene −5. Al sacar −5, adentro queda +1." }],
    } } },
  { partes: e("(#pa|x:lin#x1|+#m1|1:cte#c1|)#pc|(#q1|x^2:fac#F1|-#o2|5:fac#F2|)#q2"), lectura: "equis más uno, por, equis al cuadrado menos cinco",
    hueco: { pide: "escribe la forma factorizada completa.", etiqueta: "Forma factorizada", ejercicio: {
      respuesta: "(x+1)(x^2-5)",
      errores: [{ codigo: "E-i", expresion: "(x+1)(x^2+5)", mensaje: "El 5 de adentro lleva el signo que sacaste: −5. Multiplica y verás que +5 no da la original." }],
      mensajes: { desarrollada: "Ese es el paso intermedio: todavía es una suma. Saca el paréntesis repetido." },
    } } },
];

function P3({ listo }) {
  return (
    <>
      <p className="pc-texto-2">Ejemplo 3 · te faltan dos pasos, con un signo menos en el camino.</p>
      <PasoAPaso pasos={EJ3} onFin={listo} />
      <Ficha titulo="Factorizar por agrupación"
        definicion={<>Con cuatro términos sin factor común a todos: se agrupan de a dos, se saca el factor común de cada pareja y, si sale el <strong>mismo paréntesis</strong>, ese paréntesis es el factor común final.</>}
        ejemplos={[{ tex: "x^3+2x^2+3x+6 = (x+2)(x^2+3)", nota: "Sale (x + 2) dos veces." }]}
        contraejemplos={[{ tex: "x^2(x+2)+3(x+2)", nota: "Es equivalente pero sigue siendo una suma: falta el último paso." }]} />
    </>
  );
}

export const F3 = {
  id: "pc26-fac-a03-agrupacion",
  etiqueta: "pc-fac-agrupacion",
  titulo: "Agrupación",
  pantallas: [
    { C: P1, titulo: "De a dos" },
    { C: P2, titulo: "El último paso" },
    { C: P3, titulo: "Con signo menos" },
  ],
};

export default function F3Agrupacion(props) {
  return <Aprender rotulo="Factorización · F3" titulo={F3.titulo} etiqueta={F3.etiqueta} pantallas={F3.pantallas} {...props} />;
}
