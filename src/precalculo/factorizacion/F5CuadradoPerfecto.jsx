import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Mascota from "../../components/Mascota.jsx";
import Expresion, { e } from "../comun/Expresion.jsx";
import { Baldosas, LeyendaBaldosas } from "../comun/escenas.jsx";
import { Banda, EntradaMate, Ficha, M } from "../comun/piezas.jsx";

/*
 * F5 · Trinomio cuadrado perfecto          etiqueta: pc-fac-tcp   id: pc26-fac-a05-tcp
 * Lo que confunde: E-a, (a+b)² = a²+b², el error más famoso del álgebra.
 * Formato: PREDICE Y REVELA — el estudiante se compromete con su respuesta y el
 * dibujo la refuta (efecto de hipercorrección: Butterfield y Metcalfe, 2001).
 * Luego el camino al revés como ejemplo resuelto corto, y la ficha.
 */

const fila3 = ["x", "1", "1", "1"];

function P1Predice({ listo }) {
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={120} animo="tranquila" titulo="El zorro, que arma pisos" />
        <p className="pc-globo">Un piso cuadrado de lado <M t="x+3" />. ¿Cuánto mide su área?</p>
      </div>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"(\\htmlClass{t-lin}{x}+\\htmlClass{t-cte}{3})^2 = \\;?"} /></div></div>
      <EntradaMate etiqueta="Escríbela desarrollada (sin paréntesis)" placeholder="x²+…"
        ejercicio={{
          respuesta: "x^2+6x+9", pideFactorizada: false,
          alAcertar: "Bien. Ahora mira por qué en el dibujo: casi todo el mundo responde otra cosa.",
          errores: [{ codigo: "E-a", expresion: "x^2+9", mensaje: "Escribiste x² + 9: la respuesta más común… y le faltan piezas. Pasa a la siguiente pantalla y mira el piso." }],
          mensajes: { error: "No es esa. Pasa a la siguiente pantalla y mira el piso." },
        }}
        onIntento={() => listo()} />
    </>
  );
}

const SOLO_ESQUINAS = e("x^2:cuad#sq|+#o1|9:cte#c");
const CON_TIRAS = e("x^2:cuad#sq|+#o1|3x:lin#l1|+#o2|3x:lin#l2|+#o3|9:cte#c");
const JUNTAS = [{ k: "sq", tex: "x^2", rol: "cuad" }, { k: "o1", op: "+" }, { k: "L", tex: "6x", rol: "lin", desde: "l1" }, { k: "o3", op: "+" }, { k: "c", tex: "9", rol: "cte" }];
const CON_TIRAS_FANT = CON_TIRAS.map((p) => (p.k === "l2" || p.k === "o2" ? { ...p, hacia: "L" } : p));

function P2Revela({ listo }) {
  const [fase, setFase] = useState(0);
  const partes = fase === 0 ? SOLO_ESQUINAS : fase === 1 ? CON_TIRAS_FANT : JUNTAS;
  return (
    <>
      <div className="pc-pizarra" style={{ display: "grid", gap: 10 }}>
        <Baldosas filas={fila3} cols={fila3} ocultar={fase === 0 ? ["lin"] : []} marcar={fase === 1 ? ["lin"] : []} rotuloArriba="x + 3" rotuloIzq="x + 3" titulo={fase === 0 ? "Cuadrado de lado x más 3 con solo las esquinas: faltan dos franjas" : "Cuadrado completo: x cuadrado, dos franjas de 3x y 9 cuadritos"} />
        <LeyendaBaldosas />
        <Expresion partes={partes} lectura={fase === 0 ? "equis al cuadrado más nueve" : fase === 1 ? "equis al cuadrado más tres equis más tres equis más nueve" : "equis al cuadrado más seis equis más nueve"} />
      </div>
      {fase === 0 && <p className="pc-porque"><M t="x^2+9" /> solo cubre dos esquinas del piso. Los huecos punteados no tienen baldosas.</p>}
      {fase === 1 && <p className="pc-porque">Faltaban dos franjas de <M t="3x" />: una por cada lado. Juntas suman <M t="6x" />.</p>}
      {fase === 2 && <Banda tipo="bien"><M t="(x+3)^2 = x^2 + 6x + 9" />. El término del medio, <M t="2\cdot 3 \cdot x" />, es el que se olvida.</Banda>}
      {fase < 2 && <button type="button" className="pc-boton" style={{ flex: "0 0 auto" }} onClick={() => { const f = fase + 1; setFase(f); if (f === 2) listo(); }}>{fase === 0 ? "Llenar los huecos" : "Juntar las franjas"}</button>}
    </>
  );
}

const AL_REVES = [
  { partes: e("x^2:cuad#a|+#o1|10x:lin#b|+#o2|25:cte#c"), lectura: "equis al cuadrado más diez equis más veinticinco",
    porque: "Al revés: ¿esta área es un piso cuadrado? Miramos primero los extremos." },
  { partes: [{ k: "a", tex: "x^2", rol: "cuad", marca: 1 }, { k: "o1", op: "+" }, { k: "b", tex: "10x", rol: "lin" }, { k: "o2", op: "+" }, { k: "c", tex: "5^2", rol: "cte", marca: 1 }],
    lectura: "equis al cuadrado más diez equis más cinco al cuadrado", porque: "Los extremos son cuadrados: x² es x·x y 25 es 5·5. Candidato: (x+5)²." },
  { partes: [{ k: "a", tex: "x^2", rol: "cuad" }, { k: "o1", op: "+" }, { k: "b", tex: "2\\cdot x\\cdot 5", rol: "lin", marca: 1 }, { k: "o2", op: "+" }, { k: "c", tex: "5^2", rol: "cte" }],
    lectura: "equis al cuadrado más dos por equis por cinco más cinco al cuadrado", porque: "El del medio debe ser las dos franjas: 2·x·5 = 10x. Coincide.",
    pregunta: { texto: "¿Por qué hay que revisar el término del medio?", opciones: [
      { texto: "Porque un cuadrado perfecto tiene exactamente dos franjas iguales: 2·x·5.", bien: true, devolucion: "Eso es. Si el del medio no es 2·x·5, el piso no cierra como cuadrado." },
      { texto: "No hace falta: basta con que los extremos sean cuadrados.", bien: false, devolucion: "Falla con x² + 9x + 25: extremos cuadrados, pero 9x ≠ 2·x·5, y no es (x+5)²." },
      { texto: "Porque el del medio siempre es 10x.", bien: false, devolucion: "Depende del lado: en (x+3)² era 6x. Siempre es 2 por los dos lados." },
    ] } },
  { partes: [{ k: "pa", op: "(" }, { k: "xx", tex: "x", rol: "lin", desde: "a" }, { k: "o1", op: "+" }, { k: "c", tex: "5", rol: "cte" }, { k: "pc", tex: ")^2" }],
    lectura: "equis más cinco, al cuadrado", porque: "Forma factorizada: (x + 5)². Es un producto: (x+5)(x+5)." },
];

function P3AlReves({ listo }) {
  return <><p className="pc-texto-2">Ahora al revés: de la expresión al cuadrado.</p><PasoAPaso pasos={AL_REVES} onFin={listo} /></>;
}

function P4Tu({ listo }) {
  return (
    <>
      <p className="pc-texto">Tu turno, con un menos en el medio:</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"\\htmlClass{t-cuad}{x^2} - \\htmlClass{t-lin}{6x} + \\htmlClass{t-cte}{9}"} /></div></div>
      <EntradaMate etiqueta="Forma factorizada"
        ejercicio={{
          respuesta: "(x-3)^2",
          alAcertar: "Bien: (x − 3)². Con el medio negativo, el lado lleva menos: 2·x·(−3) = −6x.",
          errores: [{ codigo: "F5", expresion: "(x+3)^2", mensaje: "(x+3)² da +6x en el medio. Aquí es −6x: el lado lleva un menos." }],
        }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
      <Ficha titulo="Trinomio cuadrado perfecto"
        definicion={<>Es el desarrollo de un binomio al cuadrado: <M t="a^2 + 2ab + b^2 = (a+b)^2" /> y <M t="a^2 - 2ab + b^2 = (a-b)^2" />. Se reconoce por los extremos cuadrados y el medio igual a <M t="2ab" />.</>}
        ejemplos={[{ tex: "x^2+10x+25 = (x+5)^2", nota: "10x = 2·x·5." }, { tex: "x^2-6x+9 = (x-3)^2", nota: "−6x = 2·x·(−3)." }]}
        contraejemplos={[{ tex: "x^2+9", nota: "No hay término del medio. No es (x+3)²." }, { tex: "x^2+6x+8", nota: "8 no es un cuadrado." }]} />
    </>
  );
}

export const F5 = {
  id: "pc26-fac-a05-tcp",
  etiqueta: "pc-fac-tcp",
  titulo: "Trinomio cuadrado perfecto",
  pantallas: [
    { C: P1Predice, titulo: "Predice" },
    { C: P2Revela, titulo: "Mira el piso" },
    { C: P3AlReves, titulo: "Al revés" },
    { C: P4Tu, titulo: "Tu turno" },
  ],
};

export default function F5CuadradoPerfecto(props) {
  return <Aprender rotulo="Factorización · F5" titulo={F5.titulo} etiqueta={F5.etiqueta} pantallas={F5.pantallas} {...props} />;
}
