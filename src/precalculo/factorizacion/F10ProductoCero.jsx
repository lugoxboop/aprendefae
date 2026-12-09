import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Mascota from "../../components/Mascota.jsx";
import { e } from "../comun/Expresion.jsx";
import { Balanza } from "../comun/escenas.jsx";
import { Banda, EntradaMate, Ficha, M, Stepper } from "../comun/piezas.jsx";

/*
 * F10 · Ecuaciones por producto cero        etiqueta: pc-fac-producto-cero   id: pc26-fac-a10-producto-cero
 * Para qué sirve factorizar (1). Puente con B0: la balanza vuelve.
 * Formato: PREDICE Y REVELA (E-g: igualar cada factor a 6) + ejemplo resuelto
 * (E-h: dividir entre x y perder x = 0). El término que cruza el «=» se MUEVE
 * y cambia de signo al llegar.
 */

function P1Cero({ listo }) {
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="panda" puestos={["traje"]} tamano={120} animo="tranquila" titulo="El panda, que cuida la balanza de la igualdad" />
        <p className="pc-globo">Si una multiplicación da 0, ¿qué puedes decir de sus factores?</p>
      </div>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"(\\htmlClass{t-lin}{x}-\\htmlClass{t-cte}{2})(\\htmlClass{t-lin}{x}-\\htmlClass{t-cte}{3}) = 0"} /></div></div>
      <EntradaMate etiqueta="Escribe un valor de x que la cumpla" placeholder="Un número" teclas={false}
        ejercicio={{ respuestas: ["2", "3"], pideFactorizada: false,
          alAcertar: "Bien. Con ese x, un factor vale 0, y 0 por cualquier cosa da 0. El otro valor también sirve: 2 y 3.",
          mensajes: { error: "Prueba: con ese x ningún factor vale 0, y el producto no da 0. ¿Qué x hace x − 2 = 0?" } }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
    </>
  );
}

function P2Seis({ listo }) {
  const [x, setX] = useState(8);
  const [vistos, setVistos] = useState(new Set());
  const v = (x - 2) * (x - 3);
  const mover = (n) => { setX(n); const s = new Set(vistos); if ((n - 2) * (n - 3) === 6) s.add(n); setVistos(s); if (s.size >= 2) listo(); };
  return (
    <>
      <p className="pc-texto">Ahora <M t="(x-2)(x-3) = 6" />. Un truco tentador: x − 2 = 6, así x = 8. Pruébalo en la balanza.</p>
      <div className="pc-pizarra">
        <Balanza izq={v} der={6} etqIzq={String(v)} etqDer="6" titulo={v === 6 ? "Nivelada" : "Desnivelada"} />
      </div>
      <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={-2} max={8} onCambio={mover} />
      {x === 8 && <Banda tipo="error">Con x = 8: (6)(5) = 30, no 6. El truco solo sirve con 0 al otro lado.</Banda>}
      {vistos.size < 2 && x !== 8 && <p className="pc-texto-2">Busca los dos valores de x que la nivelan ({vistos.size} de 2).</p>}
      {vistos.size >= 2 && <Banda tipo="bien">x = 0 y x = 5. El 6 se puede formar de muchas maneras; el 0 solo si un factor es 0. Por eso primero se deja 0 a un lado.</Banda>}
    </>
  );
}

const EJ = [
  { partes: e("x^2:cuad#a|=#eq|4x:lin#b"), lectura: "equis al cuadrado igual a cuatro equis",
    porque: "Tentación: dividir entre x y concluir x = 4. Pero eso pierde una solución.",
    pregunta: { texto: "¿Por qué no conviene dividir entre x?", opciones: [
      { texto: "Porque x puede ser 0, y no se divide entre 0: se perdería x = 0.", bien: true, devolucion: "Exacto: con x = 0, 0² = 4·0 se cumple. Dividir entre x la borra (error E-h)." },
      { texto: "Porque dividir está prohibido en ecuaciones.", bien: false, devolucion: "Se puede dividir entre un número distinto de 0. El problema es que x podría ser 0." },
    ] } },
  { partes: [{ k: "a", tex: "x^2", rol: "cuad" }, { k: "m", op: "-" }, { k: "b", tex: "4x", rol: "lin" }, { k: "eq", op: "=" }, { k: "z", tex: "0", rol: "cte" }],
    lectura: "equis al cuadrado menos cuatro equis igual a cero", porque: "Se deja 0 a un lado: 4x cruza el «=» restando a los dos lados (la balanza sigue nivelada)." },
  { partes: [{ k: "F", tex: "x", rol: "fac", desde: "a" }, { k: "p1", op: "(" }, { k: "x2", tex: "x", rol: "lin", desde: "a" }, { k: "m", op: "-" }, { k: "c", tex: "4", rol: "cte", desde: "b" }, { k: "p2", op: ")" }, { k: "eq", op: "=" }, { k: "z", tex: "0", rol: "cte" }],
    lectura: "equis por, equis menos cuatro, igual a cero", porque: "Factor común x (F2). Ahora es un producto igualado a 0." },
  { partes: [{ k: "F", tex: "x", rol: "fac" }, { k: "eq", op: "=" }, { k: "z", tex: "0", rol: "cte" }, { k: "br", br: true }, { k: "o", op: "o" }, { k: "x2", tex: "x", rol: "lin" }, { k: "eq2", op: "=" }, { k: "c", tex: "4", rol: "cte" }],
    lectura: "equis igual a cero, o, equis igual a cuatro", porque: "Si el producto es 0, algún factor es 0: x = 0 o x − 4 = 0. Dos soluciones." },
];

function P3({ listo }) {
  return <><PasoAPaso pasos={EJ} onFin={listo} />
    <Ficha titulo="Propiedad del producto cero"
      definicion={<>Si <M t="A\cdot B = 0" />, entonces <M t="A = 0" /> o <M t="B = 0" />. Solo vale con 0 al otro lado. Por eso se iguala a 0, se factoriza y se iguala cada factor a 0.</>}
      ejemplos={[{ tex: "(x-2)(x-3)=0 \\Rightarrow x=2 \\text{ o } x=3", nota: "Un factor tiene que ser 0." }]}
      contraejemplos={[{ tex: "(x-2)(x-3)=6 \\not\\Rightarrow x=8", nota: "Con 6 no hay atajo (E-g)." }, { tex: "x^2=4x \\Rightarrow x=4", nota: "Se perdió x = 0 (E-h)." }]} /></>;
}

function P4Tu({ listo }) {
  const [paso, setPaso] = useState(0);
  return (
    <>
      <p className="pc-texto">Tu turno: resuelve <M t={"\\htmlClass{t-cuad}{x^2} - \\htmlClass{t-lin}{5x} + \\htmlClass{t-cte}{6} = 0"} />. Primero, factoriza el lado izquierdo.</p>
      <EntradaMate etiqueta="Lado izquierdo factorizado" ejercicio={{ respuesta: "(x-2)(x-3)", errores: [{ codigo: "F6", expresion: "(x+2)(x+3)", mensaje: "Da +5x en el medio. Aquí es −5x: los dos números son negativos." }] }}
        onIntento={(r) => { if (r.estado === "bien") setPaso(1); }} />
      {paso >= 1 && <EntradaMate etiqueta="Escribe una de las soluciones" placeholder="x = …" teclas={false}
        ejercicio={{ respuestas: ["2", "3"], pideFactorizada: false, alAcertar: "Bien. Las dos soluciones son x = 2 y x = 3: cada una hace 0 un factor.", errores: [{ codigo: "F10", expresion: "-2", mensaje: "Con x = −2, x − 2 = −4. ¿Qué x hace x − 2 = 0?" }] }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />}
    </>
  );
}

export const F10 = {
  id: "pc26-fac-a10-producto-cero",
  etiqueta: "pc-fac-producto-cero",
  titulo: "Ecuaciones por producto cero",
  pantallas: [
    { C: P1Cero, titulo: "Cuando da cero" },
    { C: P2Seis, titulo: "¿Y si da 6?" },
    { C: P3, titulo: "No dividas entre x" },
    { C: P4Tu, titulo: "Tu turno" },
  ],
};

export default function F10ProductoCero(props) {
  return <Aprender rotulo="Factorización · F10" titulo={F10.titulo} etiqueta={F10.etiqueta} pantallas={F10.pantallas} {...props} />;
}
