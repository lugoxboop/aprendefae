import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { e } from "../comun/Expresion.jsx";
import { EntradaMate, Ficha, M } from "../comun/piezas.jsx";

/*
 * F7 · Trinomio ax² + bx + c (método ac)    etiqueta: pc-fac-trinomio-ac   id: pc26-fac-a07-trinomio-ac
 * Procedimiento de cuatro pasos → ejemplo resuelto que se retira. El término
 * del medio SE PARTE EN DOS y cada mitad viaja a su pareja (lo mismo puede
 * hacerlo Jane en video). Reusa F3 (agrupación) y F6 (dos números).
 * Lo que confunde: dividir todo entre a y perderlo; olvidar multiplicar a·c.
 */

const EJ1 = [
  { partes: e("2x^2:cuad#a|+#o1|7x:lin#b|+#o2|3:cte#c"), lectura: "dos equis al cuadrado más siete equis más tres",
    porque: "Con un 2 delante de x², buscar dos números que multipliquen 3 no basta. Primero se multiplica a·c." },
  { partes: [{ k: "a", tex: "2x^2", rol: "cuad", marca: 1 }, { k: "o1", op: "+" }, { k: "b", tex: "7x", rol: "lin" }, { k: "o2", op: "+" }, { k: "c", tex: "3", rol: "cte", marca: 1 }],
    lectura: "dos equis al cuadrado más siete equis más tres",
    porque: "a·c = 2·3 = 6. Buscamos dos números que multipliquen 6 y sumen 7 (el b): 1 y 6." },
  { partes: [{ k: "a", tex: "2x^2", rol: "cuad" }, { k: "o1", op: "+" }, { k: "b1", tex: "x", rol: "lin", desde: "b" }, { k: "o3", op: "+" }, { k: "b2", tex: "6x", rol: "lin", desde: "b" }, { k: "o2", op: "+" }, { k: "c", tex: "3", rol: "cte" }],
    lectura: "dos equis al cuadrado más equis más seis equis más tres",
    porque: "Partimos 7x en x + 6x: vale lo mismo, pero ahora hay cuatro términos.",
    pregunta: { texto: "¿Por qué partir 7x en x + 6x y no en 3x + 4x?", opciones: [
      { texto: "Porque 1 y 6 multiplican a·c = 6; así cada pareja tendrá factor común.", bien: true, devolucion: "Eso. Con 3x + 4x las parejas 2x² + 3x y 4x + 3 no comparten paréntesis." },
      { texto: "Cualquier partición que sume 7 sirve.", bien: false, devolucion: "Suma 7, pero prueba 3x + 4x: 2x² + 3x y 4x + 3 no dan el mismo paréntesis." },
      { texto: "Porque 6 es el más grande.", bien: false, devolucion: "No es por tamaño: es porque 1·6 = a·c." },
    ] } },
  { partes: e("x:fac#F1|(#p1|2x:lin#q1|+#o1|1:cte#r1|)#p2|BR|+#o2|3:fac#F2|(#p3|2x:lin#q2|+#o3|1:cte#r2|)#p4"),
    lectura: "equis por dos equis más uno, más tres por dos equis más uno",
    porque: "Agrupación (F3): factor común en cada pareja. Sale el mismo paréntesis, (2x + 1)." },
  { partes: e("(#p1|2x:lin#q1|+#o1|1:cte#r1|)#p2|(#p5|x:fac#F1|+#o2|3:fac#F2|)#p6"), lectura: "dos equis más uno, por, equis más tres",
    porque: "El paréntesis repetido sale al frente. Comprueba: (2x + 1)(x + 3) = 2x² + 7x + 3." },
];
EJ1[3].partes = EJ1[3].partes.map((p) => (["q2", "r2", "p3", "p4", "o3"].includes(p.k) ? { ...p, hacia: { q2: "q1", r2: "r1", p3: "p1", p4: "p2", o3: "o1" }[p.k] } : p));

function P1({ listo }) {
  return <><p className="pc-texto-2">Ejemplo 1 · completo. Mira cómo se parte el término del medio.</p><PasoAPaso pasos={EJ1} onFin={listo} /></>;
}

const EJ2 = [
  { partes: e("3x^2:cuad#a|+#o1|10x:lin#b|+#o2|8:cte#c"), lectura: "tres equis al cuadrado más diez equis más ocho",
    porque: "a·c = 3·8 = 24. Dos números que multipliquen 24 y sumen 10: 4 y 6." },
  { partes: [{ k: "a", tex: "3x^2", rol: "cuad" }, { k: "o1", op: "+" }, { k: "b1", tex: "4x", rol: "lin", desde: "b" }, { k: "o3", op: "+" }, { k: "b2", tex: "6x", rol: "lin", desde: "b" }, { k: "o2", op: "+" }, { k: "c", tex: "8", rol: "cte" }],
    lectura: "tres equis al cuadrado más cuatro equis más seis equis más ocho", porque: "Partimos 10x en 4x + 6x." },
  { partes: e("x:fac#F1|(#p1|3x:lin#q1|+#o1|4:cte#r1|)#p2|BR|+#o2|2:fac#F2|(#p3|3x:lin#q2|+#o3|4:cte#r2|)#p4"),
    lectura: "equis por tres equis más cuatro, más dos por tres equis más cuatro", porque: "Factor común en cada pareja: sale (3x + 4) dos veces." },
  { partes: e("(#p1|3x:lin#q1|+#o1|4:cte#r1|)#p2|(#p5|x:fac#F1|+#o2|2:fac#F2|)#p6"), lectura: "tres equis más cuatro, por, equis más dos",
    hueco: { pide: "escribe la forma factorizada.", etiqueta: "Forma factorizada", ejercicio: {
      respuesta: "(3x+4)(x+2)",
      errores: [
        { codigo: "F7", expresion: "(3x+2)(x+4)", mensaje: "Da 3x² + 14x + 8: el medio no coincide. El 4 va con el 3x, como en el paréntesis repetido." },
        { codigo: "F7", expresion: "(x+4)(x+2)", mensaje: "Se perdió el 3 de 3x²: da x² + 6x + 8." },
      ],
      mensajes: { desarrollada: "Ese es el paso intermedio: todavía es una suma. Saca el paréntesis repetido." },
    } } },
];

function P2({ listo }) {
  return <><p className="pc-texto-2">Ejemplo 2 · te falta el último paso.</p><PasoAPaso pasos={EJ2} onFin={listo} /></>;
}

function P3({ listo }) {
  return (
    <>
      <p className="pc-texto">Solo, con signos. Pista: <M t="a\cdot c = -12" />; busca dos números que multipliquen −12 y sumen −1.</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"\\htmlClass{t-cuad}{6x^2} - \\htmlClass{t-lin}{x} - \\htmlClass{t-cte}{2}"} /></div></div>
      <EntradaMate etiqueta="Forma factorizada"
        ejercicio={{
          respuesta: "(2x+1)(3x-2)",
          alAcertar: "Bien: 3 y −4 parten −x en 3x − 4x, y salen (2x + 1)(3x − 2).",
          errores: [
            { codigo: "F7", expresion: "(2x-1)(3x+2)", mensaje: "Da 6x² + x − 2: el medio sale con el signo contrario. Cambia los signos de adentro." },
            { codigo: "F7", expresion: "(x+1)(6x-2)", mensaje: "Da 6x² + 4x − 2. Además 6x − 2 todavía tiene factor común 2." },
          ],
        }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
      <Ficha titulo="Método ac"
        definicion={<>Para <M t="ax^2+bx+c" />: (1) multiplica <M t="a\cdot c" />; (2) busca dos números que den ese producto y sumen <M t="b" />; (3) parte <M t="bx" /> con ellos; (4) factoriza por agrupación.</>}
        ejemplos={[{ tex: "2x^2+7x+3 = (2x+1)(x+3)", nota: "a·c = 6 → 1 y 6." }]}
        contraejemplos={[{ tex: "2x^2+7x+3 \\neq (x+1)(x+6)", nota: "Usar a·c como si fuera c pierde el 2." }]} />
    </>
  );
}

export const F7 = {
  id: "pc26-fac-a07-trinomio-ac",
  etiqueta: "pc-fac-trinomio-ac",
  titulo: "Trinomio ax² + bx + c",
  pantallas: [
    { C: P1, titulo: "Parte el del medio" },
    { C: P2, titulo: "El último paso" },
    { C: P3, titulo: "Tu turno, con signos" },
  ],
};

export default function F7TrinomioAC(props) {
  return <Aprender rotulo="Factorización · F7" titulo={F7.titulo} etiqueta={F7.etiqueta} pantallas={F7.pantallas} {...props} />;
}
