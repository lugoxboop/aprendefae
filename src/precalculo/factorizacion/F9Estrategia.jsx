import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { e } from "../comun/Expresion.jsx";
import { EntradaMate, Ficha, M } from "../comun/piezas.jsx";

/*
 * F9 · Estrategia: factorizar por completo   etiqueta: pc-fac-estrategia   id: pc26-fac-a09-estrategia
 * Una clasificación → DIAGRAMA de decisión que se recorre con ejemplos MEZCLADOS
 * (Rohrer y Taylor, 2007: la práctica intercalada enseña a elegir el método).
 * Lo que confunde: E-e (parar a medias) y usar el último método visto.
 */

const NODOS = ["¿Factor común?", "¿Cuántos términos?", "¿Qué patrón?", "¿Se puede seguir?"];

function Diagrama({ actual }) {
  return (
    <ol className="pc-diagrama" aria-label="Orden para decidir">
      {NODOS.map((n, i) => (
        <li key={i} data-estado={i < actual ? "hecho" : i === actual ? "actual" : "luego"}>
          <span className="pc-diagrama-num">{i + 1}</span>{n}
        </li>
      ))}
    </ol>
  );
}

/* Cada paso: fase del diagrama, la expresión, y la pregunta de esa fase. */
const op = (texto, bien, devolucion) => ({ texto, bien, devolucion });
const EJ_A = [
  { fase: 0, partes: e("2x^2:cuad#a|-#o|8:cte#b"), lectura: "dos equis al cuadrado menos ocho",
    pregunta: { texto: "¿Tiene factor común?", opciones: [op("Sí: 2.", true, "Bien: siempre se mira primero. Simplifica todo lo que sigue."), op("No.", false, "2 divide a 2x² y a 8.")] } },
  { fase: 2, partes: e("2:fac#F|(#p1|x^2:cuad#a|-#o|4:cte#b|)#p2"), lectura: "dos por, equis al cuadrado menos cuatro",
    pregunta: { texto: "Adentro quedan dos términos. ¿Qué patrón es?", opciones: [op("Diferencia de cuadrados: x² − 2².", true, "Eso: dos términos restados, los dos cuadrados."), op("Trinomio cuadrado perfecto.", false, "Un trinomio tiene tres términos; aquí hay dos.")] } },
  { fase: 3, partes: e("2:fac#F|(#p1|x:lin#x1|+#o1|2:cte#c1|)#p2|(#p3|x:lin#x2|-#o|2:cte#c2|)#p4"), lectura: "dos por, equis más dos, por, equis menos dos",
    pregunta: { texto: "¿Algún factor se puede seguir factorizando?", opciones: [op("No: quedan factores de grado 1 y un número.", true, "Ahora sí está completa. Quien para en 2(x² − 4) comete el error E-e."), op("Sí: x + 2.", false, "x + 2 no tiene factor común ni patrón: es de grado 1.")] } },
];
const EJ_B = [
  { fase: 0, partes: e("x^3:cuad#a|-#o1|2x^2:cuad#b|-#o2|3x:lin#c"), lectura: "equis al cubo menos dos equis al cuadrado menos tres equis",
    pregunta: { texto: "¿Tiene factor común?", opciones: [op("Sí: x.", true, "Los tres términos tienen x."), op("No: son tres términos distintos.", false, "Distintos, pero los tres tienen x.")] } },
  { fase: 2, partes: e("x:fac#F|(#p1|x^2:cuad#a|-#o1|2x:lin#b|-#o2|3:cte#c|)#p2"), lectura: "equis por, equis al cuadrado menos dos equis menos tres",
    pregunta: { texto: "Quedan tres términos con x² sola. ¿Qué método?", opciones: [op("Dos números: multiplican −3 y suman −2.", true, "Eso (F6): 1 y −3."), op("Diferencia de cuadrados.", false, "Esa es para dos términos restados.")] } },
  { fase: 3, partes: e("x:fac#F|(#p1|x:lin#x1|+#o1|1:cte#c1|)#p2|(#p3|x:lin#x2|-#o2|3:cte#c2|)#p4"), lectura: "equis por, equis más uno, por, equis menos tres",
    pregunta: { texto: "¿Se puede seguir?", opciones: [op("No: todos los factores son de grado 1.", true, "Completa: x(x + 1)(x − 3)."), op("Sí: sacar otra x.", false, "La x ya salió; adentro no queda x común.")] } },
];

function Recorrido({ pasos, listo }) {
  const [f, setF] = useState(pasos[0].fase);
  return (
    <>
      <Diagrama actual={f} />
      <PasoAPaso pasos={pasos} onPaso={(i) => setF(pasos[i].fase)} onFin={() => { setF(4); listo(); }} />
    </>
  );
}

function P1({ listo }) { return <><p className="pc-texto-2">Siempre el mismo orden. Ejemplo 1:</p><Recorrido pasos={EJ_A} listo={listo} /></>; }
function P2({ listo }) { return <><p className="pc-texto-2">Ejemplo 2, otro método al final:</p><Recorrido pasos={EJ_B} listo={listo} /></>; }

function P3Mezcla({ listo }) {
  const [hechos, setHechos] = useState(0);
  const items = [
    { tex: "3x^2 - 27", ej: { respuesta: "3(x+3)(x-3)", errores: [{ codigo: "E-e", expresion: "3(x^2-9)", mensaje: "Equivalente, pero x² − 9 todavía se parte: llega hasta el final." }] } },
    { tex: "x^2 + 25", ej: { respuesta: "x^2+25", pideFactorizada: false, alAcertar: "Bien: es una suma de cuadrados; no se factoriza con reales. Se deja igual." } },
  ];
  return (
    <>
      <p className="pc-texto">Mezclados, como en un examen. Factoriza por completo; si no se puede, escríbela igual.</p>
      {items.map((it, k) => (
        <div key={k} style={{ display: "grid", gap: 8, gridTemplateColumns: "minmax(0, 1fr)" }}>
          <div className="pc-pizarra"><div className="pc-expr"><M t={it.tex} /></div></div>
          <EntradaMate etiqueta={`Expresión ${k + 1}`} ejercicio={it.ej} onIntento={(r) => { if (r.estado === "bien") { const h = hechos + 1; setHechos(h); if (h >= items.length) listo(); } }} />
        </div>
      ))}
      <Ficha titulo="Factorizar por completo"
        definicion={<>Una expresión está factorizada por completo cuando ningún factor se puede factorizar más con enteros. Orden: factor común → cuántos términos → patrón → ¿se puede seguir?</>}
        ejemplos={[{ tex: "2x^2-8 = 2(x+2)(x-2)", nota: "Completa." }]}
        contraejemplos={[{ tex: "2x^2-8 = 2(x^2-4)", nota: "A medias: x² − 4 se parte." }]} />
    </>
  );
}

export const F9 = {
  id: "pc26-fac-a09-estrategia",
  etiqueta: "pc-fac-estrategia",
  titulo: "Factorizar por completo",
  pantallas: [
    { C: P1, titulo: "Primero, el factor común" },
    { C: P2, titulo: "El mismo orden, otro final" },
    { C: P3Mezcla, titulo: "Mezclados" },
  ],
};

export default function F9Estrategia(props) {
  return <Aprender rotulo="Factorización · F9" titulo={F9.titulo} etiqueta={F9.etiqueta} pantallas={F9.pantallas} {...props} />;
}
