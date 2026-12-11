/*
 * pc-de-h10 · ¿CUÁNTAS MEMORIAS SIN PERDER? (Gen) — D12 aplicación cuadrática. Difícil, 50 FP.
 *
 * Ingenio: la delegación vende las memorias impresas de la cumbre. Teo trae el ingreso
 * (cuadrático: si se imprimen muchas, hay que bajar el precio) y el costo (lineal).
 * Microdesafíos encadenados, mismo caso:
 *   m1 PASAR A UN LADO: escribir la utilidad U = I − C (revisor por equivalencia; E del plan:
 *      dejar I ≥ C sin pasar, restar C a medias).
 *   m2 RESOLVER: escribir el intervalo donde U ≥ 0. Al acertar, la parábola de U aparece
 *      y la parte sobre el eje se pinta (D10: «encima del eje» = positivo).
 *   m3 DECIRLO EN PALABRAS: qué significa el intervalo para la venta (el plan pide la
 *      respuesta dicha, no solo el intervalo).
 * Luego un segundo caso (tazas, > estricto) con m2 y m3.
 * Respaldo: microdesafíos encadenados que separan plantear, resolver e interpretar
 * (descomposición de la tarea, Sweller, carga cognitiva); representación gráfica enlazada.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { PreguntaExpresion } from "../../ecuaciones/piezas/comun/presupuesto.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Hoja, Plano, Portada, PreguntaConjunto, Progreso, RetroOF, Teo, barajar, leer, texIntervalo, useRonda } from "./comun/intervalos.jsx";

const U1 = (x) => -x * x + 30 * x - 200;
const U2 = (x) => -x * x + 14 * x - 40;
export const PASOS = [
  { id: "m1", caso: 1, tipo: "expresion", consigna: "Escribe la utilidad U = I − C.", pedida: "-x^2+30x-200",
    tipicos: [{ resp: "x^2-30x+200", retro: "Esa es C − I. La utilidad es ingreso menos costo." }, { resp: "-x^2+50x+200", retro: "C se resta entero: −(10x + 200) = −10x − 200." }, { resp: "-x^2+30x+200", retro: "El 200 del costo también se resta: −200." }],
    bien: "U = −x² + 30x − 200. Pedir U ≥ 0 es pedir no perder." },
  { id: "m2", caso: 1, tipo: "conjunto", consigna: "¿Para qué x es U ≥ 0?", pedida: "[10,20]",
    tipicos: [{ resp: "(10,20)", retro: "Con 10 o 20, U = 0: no se pierde. ≥ incluye los cortes." }, { resp: "(-∞,10]∪[20,∞)", retro: "Ahí U es negativa: se pierde. Divide entre −1 y voltea." }, { resp: "[20,∞)", retro: "Con x = 25, U = −75: se pierde. Hay tope." }],
    bien: "U = −(x − 10)(x − 20) ≥ 0 entre 10 y 20." },
  { id: "m3", caso: 1, tipo: "palabras", consigna: "¿Qué le dices a la delegación?", correcta: "rango",
    opciones: [
      { id: "rango", texto: "Entre 1000 y 2000 memorias no se pierde.", retro: "Eso: x va en cientos, y los dos extremos dan U = 0." },
      { id: "exacto", texto: "Hay que vender 1000 o 2000, exactamente.", retro: "Esos son solo los cortes; todo lo de en medio también sirve." },
      { id: "masde", texto: "Con más de 1000 memorias siempre se gana.", retro: "Con 2500 (x = 25), U = −75: con muchas se vuelve a perder." },
    ] },
  { id: "m4", caso: 2, tipo: "conjunto", consigna: "¿Para qué x es U > 0?", pedida: "(4,10)",
    tipicos: [{ resp: "[4,10]", retro: "Con 4 o 10, U = 0: ahí no se gana. > deja fuera los cortes." }, { resp: "(-∞,4)∪(10,∞)", retro: "Ahí U es negativa. Por −1 se voltea: (x − 4)(x − 10) < 0." }],
    bien: "U = −(x − 4)(x − 10) > 0 entre 4 y 10, sin los cortes." },
  { id: "m5", caso: 2, tipo: "palabras", consigna: "¿Qué le dices a la delegación?", correcta: "rango",
    opciones: [
      { id: "rango", texto: "Con más de 400 y menos de 1000 tazas hay ganancia.", retro: "Eso: x en cientos, sin los cortes porque > es estricto." },
      { id: "cerrado", texto: "Con 400 a 1000 tazas, incluidas, hay ganancia.", retro: "Con 400 o 1000 justas, U = 0: no hay ganancia." },
      { id: "menos", texto: "Con menos de 1000 tazas siempre hay ganancia.", retro: "Con 200 tazas (x = 2), U = −16: se pierde." },
    ] },
];
const CASOS = {
  1: { titulo: "Las memorias impresas", objeto: "album-fotos", I: "I = 40x - x^2", C: "C = 10x + 200", U: U1, cortes: [10, 20], y: [-120, 40], nota: "x = cientos de memorias; dinero en miles (cifras inventadas)." },
  2: { titulo: "Las tazas con el logo", objeto: "taza-marca-azul", I: "I = 20x - x^2", C: "C = 6x + 40", U: U2, cortes: [4, 10], y: [-40, 16], nota: "x = cientos de tazas; dinero en miles (cifras inventadas).", Utex: "U = -x^2 + 14x - 40" },
};

const CSS = `
.h10-hoja { display: grid; gap: 2px; font-size: 20px; text-align: center; }
.h10-nota { margin: 0; font-size: 13.5px; color: #565C66; text-align: left; }
.h10-palabras .pr-elige button { font-size: 15.5px; }
`;

export default function H10Memorias({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h10-memorias";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const p = PASOS[ronda.paso];
  const c = CASOS[p.caso];
  const [grafica, setGrafica] = useState(false);
  const [opciones] = useState(() => Object.fromEntries(PASOS.filter((q) => q.opciones).map((q) => [q.id, barajar(q.opciones)])));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "album-fotos", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "caja-paquete", alto: 80 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La delegación venderá memorias impresas de la cumbre. Si imprime muchas, debe bajar el precio. Teo trae el ingreso y el costo."
        reto="Encuentra cuántas imprimir sin perder dinero." />
    );
  }
  const partes = p.pedida && p.tipo === "conjunto" ? leer(p.pedida).partes : null;
  const verGrafica = grafica || (p.tipo === "palabras");
  function seguir() { setGrafica(false); ronda.seguir(); }
  const [a, b] = c.cortes;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: c.objeto, alto: 64, abajo: 24 }} alto={120} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1 }}><p className="of-rotulo">Caso {p.caso} · {c.titulo}</p><p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Paso {ronda.paso + 1} de {PASOS.length}</p></div>
      </Escena>
      <Hoja key={"h" + p.caso}>
        <div className="h10-hoja">
          <p className="h10-nota">{c.nota}</p>
          <Formula tex={c.I} /><Formula tex={c.C} />
          {(p.caso === 2 || ronda.paso >= 1) && <Formula tex={p.caso === 1 ? "U = -x^2 + 30x - 200" : c.Utex} />}
        </div>
      </Hoja>
      {verGrafica && (
        <div className="dg-pizarra of-cae" data-escena>
          <div className="c1 dg-lienzo">
            <Plano x={[0, p.caso === 1 ? 28 : 14]} y={c.y} marcas={p.caso === 1 ? 2 : 1} marcasY={p.caso === 1 ? 20 : 8} alto={220} margenIzq={34} rotuloY="U" titulo={`Parábola de la utilidad; sobre el eje entre ${a} y ${b}`}
              curvas={[{ f: c.U, color: "s" }]}
              segmentos={[{ x1: a, y1: 0, x2: b, y2: 0, color: "e", ancho: 7 }]}
              puntos={[{ id: "a", x: a, y: 0, color: "k", etiqueta: String(a), dx: -10, dy: 18 }, { id: "b", x: b, y: 0, color: "k", etiqueta: String(b), dx: -6, dy: 18 }]}
              hijos={({ X, Y }) => {
                const pts = []; for (let k = 0; k <= 40; k++) { const x = a + ((b - a) * k) / 40; pts.push(`${X(x).toFixed(1)},${Y(c.U(x)).toFixed(1)}`); }
                return <polygon points={`${X(a)},${Y(0)} ${pts.join(" ")} ${X(b)},${Y(0)}`} fill="rgba(79,201,224,.18)" />;
              }} />
          </div>
          <p style={{ textAlign: "center", margin: "2px 0", fontSize: 18 }}><Formula tex={`U ${p.caso === 1 ? "\\ge" : ">"} 0 \\iff x \\in ${texIntervalo(leer(p.caso === 1 ? "[10,20]" : "(4,10)").partes)}`} /></p>
        </div>
      )}
      {!ronda.resuelto && <h2 className="of-consigna">{p.consigna}</h2>}
      {p.tipo === "expresion" && !ronda.resuelto && (
        <PreguntaExpresion key={p.id} pedida={p.pedida} mostrar={p.pedida} tipicos={p.tipicos} retroBien={p.bien} teclas={["x", "²", "+", "−", "(", ")", "⌫"]} etiqueta="La utilidad U"
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {p.tipo === "conjunto" && !ronda.resuelto && (
        <PreguntaConjunto key={p.id} pedida={p.pedida} tipicos={p.tipicos} retroBien={p.bien} etiqueta="Los x que sirven"
          onResuelta={({ ok, respuesta }) => { setGrafica(true); ronda.anotar(p.id, ok, respuesta); }} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {p.tipo === "palabras" && (
        <div className="h10-palabras">
          <Elige key={p.id} etiqueta="Qué decir" correcta={p.correcta} opciones={opciones[p.id]}
            onResuelta={({ ok, eleccion }) => ronda.anotar(p.id, ok, eleccion)} onFallo={() => onFallo?.({ item: p.id })} />
        </div>
      )}
      {ronda.resuelto && p.tipo !== "palabras" && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
