/*
 * pro-pfu-h08 · ¿R O B? (Gen) — PF10 diagramas causales: polaridad de las flechas y tipo de
 * ciclo. Difícil, 50 FP. Error del plan: E-PF9 (un ciclo con dos polaridades negativas leído como
 * de balance; «un − siempre frena»).
 *
 * Ingenio: el gato con gafas dibujó en la pizarra los ciclos que mueven a Altomira. El analista
 * lee cada ciclo y dice si es de refuerzo (R) o de balance (B). Al responder, los signos bajan a
 * una fila y se multiplican uno por uno hasta dar el tipo de ciclo, y el centro del diagrama gira
 * con su letra. El último ciclo tiene una flecha punteada sin signo: el analista se lo pone
 * (gancho visual: el ciclo que se cierra con su cuenta de signos).
 * Progresión: todo «+» (R) → un «−» (B) → la roya (B) → dos «−» (R: E-PF9, la trampa) → poner el
 * signo que falta pensando en el sentido real de la relación.
 * Respaldo: práctica del procedimiento con retroalimentación que muestra el paso (Shute, 2008);
 * el «−» en rosa Y en cuadrado (no depende del color).
 * Fidelidad (Liévano y Londoño, 2012; Sterman, 2000, en el plan §2 PF10): flecha «+» si las dos
 * variables van en el mismo sentido, «−» si van en sentido contrario; el ciclo es R si el producto
 * de polaridades es positivo y B si es negativo. Relaciones de ejemplo, plausibles en una
 * cooperativa cafetera (no se afirma ningún dato real).
 * Palabras: contexto 23, reto 7; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Ciclo, Elige, Escena, Gato, Img, PAPEL_PF, Portada, Producto, Progreso, barajar, useRonda } from "../../comun/hacer.jsx";

const RB = (retroR, retroB) => [
  { id: "R", texto: "R · refuerzo: se alimenta solo", retro: retroR },
  { id: "B", texto: "B · balance: se frena solo", retro: retroB },
];

export const ITEMS = [
  { id: "c1", tipo: "R", nodos: [{ l1: "Calidad", l2: "del café" }, { l1: "Precio", l2: "que pagan" }, { l1: "Inversión en", l2: "beneficiadero" }], signos: ["+", "+", "+"],
    pregunta: "¿Este ciclo es de refuerzo o de balance?",
    opciones: RB("Eso: + · + · + = +. Más calidad trae más calidad.", "No hay ningún «−»: el producto es + y el ciclo refuerza.") },
  { id: "c2", tipo: "B", nodos: [{ l1: "Café", l2: "en bodega" }, { l1: "Ventas con", l2: "descuento" }], signos: ["+", "-"],
    pregunta: "¿Este ciclo es de refuerzo o de balance?",
    opciones: RB("Hay un «−»: + · − = −. El ciclo se frena solo.", "Eso: + · − = −. Más café en bodega, más ventas, y la bodega baja.") },
  { id: "c3", tipo: "B", nodos: [{ l1: "Roya en", l2: "la finca" }, { l1: "Fumigación" }], signos: ["+", "-"],
    pregunta: "¿Este ciclo es de refuerzo o de balance?",
    opciones: RB("Cuenta los «−»: hay uno, el producto es −.", "Eso: más roya, más fumigación, y la roya baja. Balance.") },
  { id: "c4", tipo: "R", nodos: [{ l1: "Deuda" }, { l1: "Renovación", l2: "de cafetales" }, { l1: "Productividad" }], signos: ["-", "+", "-"],
    pregunta: "Hay dos «−». ¿Refuerzo o balance?",
    opciones: RB("Eso: − · + · − = +. Dos «−» se cancelan: más deuda, más deuda.", "Trampa: dos «−» dan +. Se multiplica, no se cuenta un «−».") },
  { id: "c5", tipo: "R", falta: 2, nodos: [{ l1: "Cafetales", l2: "enfermos" }, { l1: "Productividad" }, { l1: "Ingreso de", l2: "los socios" }], signos: ["-", "+", "?"], completo: ["-", "+", "-"],
    pregunta: "Más ingreso, ¿más o menos cafetales enfermos? Pon el signo.",
    opciones: [
      { id: "R", texto: "− : más ingreso, menos cafetales enfermos (se renuevan)", retro: "Eso: sentido contrario es «−». Y − · + · − = +: refuerzo." },
      { id: "B", texto: "+ : más ingreso, más cafetales enfermos", retro: "Con más ingreso se renuevan cafetales: van en sentido contrario, «−»." },
    ] },
];

export default function H08RoB({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h08-r-o-b";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [orden, setOrden] = useState(() => ITEMS.map((x) => barajar(x.opciones)));
  const [pista, setPista] = useState(-1);
  const it = ITEMS[ronda.paso];
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH + CSS_H08} onEmpezar={() => { setOrden(ITEMS.map((x) => barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "rotafolio", alto: 110 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -2px" }} />} der={{ id: "rama-cafeto", alto: 100 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El gato dibujó los ciclos que mueven a Altomira. Una flecha «+» va en el mismo sentido; una «−», en sentido contrario."
        reto="Di si cada ciclo refuerza o se frena." />
    );
  }
  const signos = ronda.resuelto && it.completo ? it.completo : it.signos;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H08}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h08-pizarra" key={"p" + it.id}>
        <div className="h08-cabeza"><Gato tamano={70} animo={ronda.resuelto ? "feliz" : "tranquila"} /><p className="of-rotulo">Ciclo {ronda.paso + 1} de {ITEMS.length}</p></div>
        <Ciclo nodos={it.nodos} signos={signos} centro={ronda.resuelto ? it.tipo : "?"} resalta={it.falta ?? null}
          titulo={`Ciclo causal: ${it.nodos.map((n, k) => `${n.l1} ${n.l2 ?? ""} (${signos[k] === "-" ? "menos" : signos[k] === "+" ? "más" : "sin signo"})`).join(", luego ")}, y vuelve al inicio.`} />
        {(ronda.resuelto || pista === ronda.paso) && <Producto signos={signos.filter((s) => s !== "?")} resultado={ronda.resuelto} />}
        {pista === ronda.paso && !ronda.resuelto && <p className="of-texto of-texto--2" style={{ textAlign: "center", margin: 0 }}>Pista: multiplica los signos, uno por uno.</p>}
      </div>
      <h2 className="of-consigna">{it.pregunta}</h2>
      <Elige key={it.id} opciones={orden[ronda.paso]} correcta={it.falta != null ? "R" : it.tipo} etiqueta={it.falta != null ? "Signo de la flecha que falta" : "Tipo de ciclo"}
        onFallo={(x) => { if (it.falta == null) setPista(ronda.paso); onFallo?.({ item: it.id, eleccion: x }); }}
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H08 = `
.h08-pizarra { display: grid; gap: 8px; padding: 10px 10px 12px; background: radial-gradient(130% 100% at 50% 0%, #20352f 0%, #15201d 75%); border-color: #3c5a50; }
.h08-cabeza { display: flex; align-items: center; gap: 8px; }
`;
