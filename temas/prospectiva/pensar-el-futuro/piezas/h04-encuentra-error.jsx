/*
 * pro-pfu-h04 · ENCUENTRA EL ERROR (Gen) — PF5 prospectiva y estrategia (triángulo griego) y PF6
 * las ideas clave de Godet. Medio, 25 FP. Errores del plan: E-PF5 (el escenario deseable
 * presentado como estrategia ya decidida) y E-PF6 (un estudio hecho solo por la gerencia «basta»),
 * más la idea recibida del tamaño crítico (PF6).
 *
 * Ingenio: el pasante (conejo) redactó tres borradores para la asamblea. El analista los revisa
 * como un corrector: toca el renglón que está mal (se tacha en verde-azulado) y elige el arreglo.
 * Al arreglar, el TRIÁNGULO GRIEGO muestra qué punta faltaba (anticipación, apropiación, acción),
 * con su nombre escrito; en el tercero, la lupa de «desconfiar de las ideas recibidas» (gancho
 * visual: el triángulo que se completa).
 * Progresión: deseo tomado por estrategia (el más visible) → falta apropiación → idea recibida
 * (el mito del tamaño crítico, que suena razonable).
 * Respaldo: encontrar el error en ejemplos resueltos (Große y Renkl, 2007); retro por opción.
 * Fidelidad (Godet, 2000, cap. 1–2): prospectiva y estrategia son indisociables pero distintas
 * (primero anticipar, luego preparar la acción); no tomar los deseos por realidades; el triángulo
 * griego: anticipación + apropiación → acción (Godet la pinta azul, amarillo y verde; aquí cian,
 * ámbar y violeta, como dice el plan §6, y siempre con su nombre); desconfiar de las ideas
 * recibidas (el mito del tamaño crítico).
 * Palabras: contexto 22, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Documento, Elige, Escena, Img, PAPEL_PF, Pasante, Portada, Progreso, TONO, barajar, useRonda } from "../../comun/hacer.jsx";

export const ITEMS = [
  { id: "e1", titulo: "Informe: escenarios de Altomira a 2035", error: "l3", falta: "acc",
    lineas: [
      { id: "l1", texto: "Exploramos cuatro escenarios posibles para 2035." },
      { id: "l2", texto: "El escenario deseable: vender el 40 % como café especial." },
      { id: "l3", texto: "Como es el deseable, ya es nuestra estrategia: va desde enero." },
      { id: "l4", texto: "Los socios revisarán el informe en la asamblea de marzo." },
    ],
    retros: { l1: "Explorar varios escenarios es justo anticipar. Está bien.", l2: "Nombrar el futuro deseable está bien: es parte de anticipar.", l4: "Llevarlo a los socios está bien: eso es apropiación." },
    arreglos: [
      { id: "ok", texto: "El deseable no es la estrategia: falta elegir las opciones para llegar.", retro: "Godet: no tomar los deseos por realidades. Anticipar y decidir son dos tiempos." },
      { id: "fecha", texto: "Empezar en junio, para tener más tiempo.", retro: "El problema no es la fecha: un deseo aún no es una decisión." },
      { id: "quitar", texto: "Quitar el escenario deseable del informe.", retro: "El deseable sí va; lo que falla es tomarlo ya por estrategia." },
    ] },
  { id: "e2", titulo: "Plan 2035: cómo lo vamos a aplicar", error: "l2", falta: "apr",
    lineas: [
      { id: "l1", texto: "La gerencia hizo un estudio prospectivo muy completo." },
      { id: "l2", texto: "Como el estudio es bueno, basta con que la gerencia lo apruebe." },
      { id: "l3", texto: "Las acciones arrancan con la cosecha de 2027." },
      { id: "l4", texto: "Cada año se revisará qué tanto se cumplió." },
    ],
    retros: { l1: "Anticipar bien es la primera punta del triángulo. Está bien.", l3: "Pasar a la acción con fecha está bien.", l4: "Revisar el avance cada año está bien." },
    arreglos: [
      { id: "ok", texto: "Socios y recolectores deben hacer suyo el estudio antes de actuar.", retro: "Sin apropiación no hay acción: anticipación + apropiación → acción." },
      { id: "mas", texto: "Hacer un estudio todavía más completo.", retro: "El estudio ya es bueno: falta que otros lo hagan suyo." },
      { id: "fuera", texto: "Contratar una consultora que lo ejecute.", retro: "Delegarlo afuera tampoco logra que los socios lo hagan suyo." },
    ] },
  { id: "e3", titulo: "Memo: qué aprendimos del pasado", error: "l2", falta: null,
    lineas: [
      { id: "l1", texto: "Revisamos cómo enfrentó Altomira la caída del precio hace 20 años." },
      { id: "l2", texto: "Para crecer hay que ser más grandes: fusionémonos ya con otras." },
      { id: "l3", texto: "Antes de decidir, preguntamos qué problema queremos resolver." },
      { id: "l4", texto: "Los socios que votan en la asamblea son actores clave." },
    ],
    retros: { l1: "El mundo cambia pero los problemas permanecen: el pasado enseña.", l3: "Plantear las buenas preguntas es una idea clave de Godet.", l4: "Actores clave en el punto de bifurcación: idea clave de Godet." },
    arreglos: [
      { id: "ok", texto: "Comprobar si el tamaño de verdad da éxito antes de fusionarse.", retro: "Godet: desconfiar de las ideas recibidas, como el mito del tamaño crítico." },
      { id: "mas", texto: "Fusionarse con más cooperativas, para ser aún más grandes.", retro: "Repite la idea recibida sin cuestionarla." },
      { id: "sin", texto: "No mirar el pasado: esta época no tiene precedentes.", retro: "Godet: el mundo cambia, pero los problemas permanecen." },
    ] },
];

/* El triángulo griego: tres puntas con su nombre; la que falta, punteada y con «falta». */
function Triangulo({ falta }) {
  const P = { ant: { x: 70, y: 134, n: "Anticipación", c: TONO.ant }, apr: { x: 250, y: 134, n: "Apropiación", c: TONO.per }, acc: { x: 160, y: 40, n: "Acción", c: TONO.acc } };
  return (
    <figure style={{ margin: 0 }} className="of-cae" data-triangulo role="img"
      aria-label={`Triángulo griego: anticipación y apropiación llevan a la acción. Falta: ${P[falta].n.toLowerCase()}.`}>
      <svg viewBox="0 0 320 176" style={{ display: "block", width: "100%", height: "auto" }} aria-hidden="true">
        <path d="M70 134 L250 134 L160 40 Z" fill="rgba(255,255,255,.04)" stroke="#8E94A0" strokeWidth="2" />
        {Object.entries(P).map(([k, p]) => (
          <g key={k} transform={`translate(${p.x} ${p.y})`}>
            <circle r="16" fill="#151a26" stroke={p.c} strokeWidth="3" strokeDasharray={k === falta ? "4 4" : undefined} />
            <text y="5" textAnchor="middle" fill={p.c} style={{ font: "800 14px Geist, Inter, sans-serif" }}>{k === falta ? "?" : "✓"}</text>
            <text y={k === "acc" ? -22 : 34} textAnchor="middle" fill="#F4F5F7" style={{ font: "700 13px Geist, Inter, sans-serif" }}>{p.n}{k === falta ? " · falta" : ""}</text>
          </g>
        ))}
      </svg>
      <figcaption className="of-texto of-texto--2" style={{ fontSize: 13, textAlign: "center" }}>Triángulo griego de Godet (en su libro: azul, amarillo y verde).</figcaption>
    </figure>
  );
}

export default function H04EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h04-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [fase, setFase] = useState({ paso: -1, hallado: false, primero: true });
  const [arreglos, setArreglos] = useState(() => ITEMS.map((x) => barajar(x.arreglos)));
  if (fase.paso !== ronda.paso) setFase({ paso: ronda.paso, hallado: false, primero: true });
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setArreglos(ITEMS.map((x) => barajar(x.arreglos))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "memorando-clip", alto: 92 }} mascota={<Pasante tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "pluma", alto: 80 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El pasante redactó tres borradores para la asamblea. Cada uno tiene un renglón que contradice lo que dice Godet."
        reto="Toca el renglón equivocado y elige cómo arreglarlo." />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H04}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h04-escena">
        <Pasante tamano={104} animo={ronda.resuelto ? "feliz" : fase.hallado ? "triste" : "tranquila"} />
        <Img id="memorando-clip" alto={70} style={{ marginBottom: 10 }} />
        <p className="of-rotulo" style={{ alignSelf: "center" }}>Borrador {ronda.paso + 1} de {ITEMS.length}</p>
      </div>
      <h2 className="of-consigna">{fase.hallado ? "¿Cómo se arregla ese renglón?" : "Toca el renglón equivocado."}</h2>
      <Documento key={it.id} titulo={it.titulo} autor="Borrador del pasante" lineas={it.lineas} error={it.error} retros={it.retros}
        onHallado={(ok) => setFase({ paso: ronda.paso, hallado: true, primero: ok })}
        onFallo={(l) => onFallo?.({ item: it.id, paso: "renglon", eleccion: l })} />
      {ronda.resuelto && (it.falta ? <Triangulo falta={it.falta} /> : (
        <div className="ph-escena h04-lupa of-cae" data-lupa>
          <Img id="m:lupa" alto={70} />
          <p className="of-texto" style={{ margin: 0 }}><b style={{ color: TONO.per }}>Idea clave de Godet:</b> desconfiar de las ideas recibidas.</p>
        </div>
      ))}
      {fase.hallado && (
        <Elige key={it.id + "a"} opciones={arreglos[ronda.paso]} correcta="ok" etiqueta="Arreglos posibles"
          onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok && fase.primero, eleccion)}
          onFallo={(x) => onFallo?.({ item: it.id, paso: "arreglo", eleccion: x })} />
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-escena { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 14px 8px 0; min-height: 124px; }
.h04-lupa { display: flex; align-items: center; gap: 12px; padding: 12px; }
`;
