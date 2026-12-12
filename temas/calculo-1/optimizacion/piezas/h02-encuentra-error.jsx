/*
 * c1-opt-h02 · ENCUENTRA EL ERROR (Gen) — O1 números críticos y extremos (E-O1), O2 (E-O2). Medio, 25 FP.
 *
 * Ingenio: el pasante buscó máximos y mínimos para el informe de Hacienda y en cada hoja dio un
 * salto falso. El analista toca el renglón malo y elige cómo queda bien. Al cerrar la hoja, el
 * gato pone la curva en la pizarra y muestra POR QUÉ: la tangente plana que sigue subiendo
 * (t1), el crítico que cae fuera del intervalo (t2) y el pico en V donde la derivada no existe
 * (t3). Gancho visual: la tangente plana rosa sobre una curva que NO tiene pico ni valle.
 * Errores del plan: E-O1 «f′(c) = 0 ⇒ extremo» (t1), E-O2 no evaluar los bordes (t2), y la
 * otra mitad de la definición de número crítico, «f′ no existe» (t3).
 * Progresión: el error en el último renglón (t1) → en el último, con intervalo (t2) → en el
 * último, con una función sin derivada en un punto (t3); los renglones buenos dicen por qué lo
 * son si se tocan.
 * Respaldo: ejemplos con errores (erroneous examples, Adams et al. 2014) y práctica de
 * recuperación con retro por arreglo; contraste curva-tangente (Mayer, doble codificación).
 * Fidelidad (Stewart §4.1): c es número crítico si f′(c) = 0 o f′(c) no existe; un crítico es
 * candidato, no garantía (f(x) = x³ en 0). Cifras distintas de O1 (x³, x³ − 3x).
 */
import { useState } from "react";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_OT, CSS_PR, Conejo, Elige, Escena, Gato, I, PAPEL_T11, Pizarra, Portada, Progreso, Renglones, RetroOF, barajar, tangenteSeg, useRonda } from "./comun-hacer.jsx";

const T = (m) => m ** 3 - 3 * m * m + 3 * m + 5;
const E = (x) => Math.abs(x - 3) + 1;

export const HOJAS = [
  { id: "t1", tarea: "Recaudo del mes m: T(m) = m³ − 3m² + 3m + 5. El pasante buscó un pico.", mala: 2,
    renglones: [
      { tex: "T'(m) = 3(m - 1)^2", dice: "T prima de m = 3 por m menos 1 al cuadrado", por: "Bien: 3m² − 6m + 3 se factoriza como 3(m − 1)²." },
      { tex: "T'(1) = 0 \\Rightarrow m = 1 \\text{ es crítico}", dice: "T prima de 1 = 0, m = 1 es crítico", por: "Bien: T′ se anula en 1, así que 1 es número crítico." },
      { tex: "\\Rightarrow \\text{en } m = 1 \\text{ hay un máximo}", dice: "entonces en m = 1 hay un máximo" },
    ],
    arreglos: [
      { id: "a", texto: "T′ ≥ 0 a los dos lados de 1: no hay extremo.", retro: "Eso: 3(m − 1)² nunca es negativa; T sube antes y después." },
      { id: "b", texto: "En m = 1 hay un mínimo, no un máximo.", retro: "Tampoco: T sube antes de 1 y sigue subiendo después." },
      { id: "c", texto: "m = 1 no es crítico, porque T(1) ≠ 0.", retro: "Crítico mira T′, no T: T′(1) = 0, sí es crítico." },
    ], correcta: "a", cierre: "Tangente plana en m = 1, pero sin pico ni valle: crítico no es lo mismo que extremo.",
    plano: { x: [-0.5, 2.5], y: [0, 12], marcas: 1, marcasY: 2 }, f: T, rotX: "m", rotY: "T",
    capa: [tangenteSeg(T, 0, 1, { medio: 0.9 })], puntos: [{ id: "c", x: 1, y: 6, color: "k", etiqueta: "T′(1) = 0", dx: 10, dy: 22 }] },
  { id: "t2", tarea: "Peaje I(p) = 12p − p², con tarifa de 0 a 4. El pasante dio el máximo.", mala: 2,
    renglones: [
      { tex: "I'(p) = 12 - 2p", dice: "I prima de p = 12 menos 2p", por: "Bien: la derivada de 12p − p² es 12 − 2p." },
      { tex: "I'(p) = 0 \\Rightarrow p = 6", dice: "I prima igual a 0, p = 6", por: "Bien: 12 − 2p = 0 da p = 6." },
      { tex: "\\text{Máximo en } [0,\\ 4]\\text{: } I(6) = 36", dice: "Máximo en 0 a 4: I de 6 = 36" },
    ],
    arreglos: [
      { id: "a", texto: "6 no está en [0, 4]: el máximo es I(4) = 32.", retro: "Eso: sin críticos adentro, gana un borde: I(0) = 0, I(4) = 32." },
      { id: "b", texto: "El máximo es I(0) = 0, el primer borde.", retro: "I(0) = 0 es el mínimo. Compara con el otro borde, I(4)." },
      { id: "c", texto: "Es I(6) = 36, solo que queda fuera.", retro: "Fuera del intervalo no se puede cobrar: no cuenta." },
    ], correcta: "a", cierre: "El crítico cae fuera del tope del concejo: el máximo queda en el borde p = 4.",
    plano: { x: [0, 10], y: [0, 40], marcas: 1, marcasY: 10 }, f: I, rotX: "p", rotY: "I", intervalo: [0, 4],
    capa: [{ x1: 4, y1: 0, x2: 4, y2: 40, color: "#F2C14E", ancho: 1.5, guion: true }], puntos: [{ id: "b", x: 4, y: 32, color: "k", etiqueta: "▲ I(4) = 32", dx: 8, dy: 22 }, { id: "c", x: 6, y: 36, color: "tenue", etiqueta: "p = 6 (fuera)", dx: 6, dy: -10 }] },
  { id: "t3", tarea: "Error del pronóstico: E(x) = |x − 3| + 1 si se proyecta x. El pasante buscó el mínimo.", mala: 2,
    renglones: [
      { tex: "E'(x) = 1 \\text{ si } x > 3;\\ \\ -1 \\text{ si } x < 3", dice: "E prima vale 1 si x mayor que 3, menos 1 si x menor que 3", por: "Bien: a cada lado de 3, E es una recta." },
      { tex: "E'(x) \\ne 0 \\text{ para todo } x", dice: "E prima nunca vale 0", por: "Bien: E′ vale 1 o −1, nunca 0." },
      { tex: "\\Rightarrow E \\text{ no tiene números críticos ni mínimo}", dice: "entonces E no tiene números críticos ni mínimo" },
    ],
    arreglos: [
      { id: "a", texto: "E′(3) no existe: 3 es crítico y E(3) = 1 es el mínimo.", retro: "Eso: crítico es f′ = 0 O f′ que no existe. Ahí está el valle." },
      { id: "b", texto: "El mínimo está en x = 0, donde empieza la gráfica.", retro: "E(0) = 4. En x = 3 el error baja a 1." },
      { id: "c", texto: "E′(3) = 0, porque 3 queda en el centro.", retro: "En la punta de la V no hay tangente: E′(3) no existe." },
    ], correcta: "a", cierre: "En la punta de la V no hay tangente: la derivada no existe, y aun así hay mínimo.",
    plano: { x: [0, 6], y: [0, 5], marcas: 1, marcasY: 1 }, f: E, rotX: "x", rotY: "E",
    capa: [], puntos: [{ id: "v", x: 3, y: 1, color: "k", etiqueta: "▼ E(3) = 1", dx: 10, dy: 20 }] },
];

export default function H02EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-opt-h02-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(HOJAS.length, terminar);
  const h = HOJAS[ronda.paso];
  const [marcas, setMarcas] = useState({});
  const [hallado, setHallado] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [arreglos, setArreglos] = useState(() => barajar(HOJAS[0].arreglos));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_OT + CSS_H02;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libreta-anillada", alto: 90 }} mascota={<Conejo tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "maqueta-montana", alto: 84 }} alto={214} />}
        papel={PAPEL_T11}
        contexto="El pasante buscó máximos y mínimos para el informe de Hacienda. En cada hoja dio un salto falso al final. Fórmulas de ejemplo."
        reto="Toca el renglón con el error y arréglalo." />
    );
  }

  const listo = ronda.resuelto;
  function tocar(k) {
    if (hallado || listo) return;
    if (k === h.mala) { setMarcas((m) => ({ ...m, [k]: "mal" })); setHallado(true); setRetro(null); return; }
    setFallos((f) => f + 1); onFallo?.({ item: h.id, paso: "renglon" });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: `${h.renglones[k].por} Busca otro renglón.` });
  }
  function arreglado({ ok }) { ronda.anotar(h.id, ok && fallos === 0, "arreglo"); }
  function seguir() {
    const sig = HOJAS[ronda.paso + 1];
    setMarcas({}); setHallado(false); setFallos(0); setRetro(null);
    if (sig) setArreglos(barajar(sig.arreglos));
    ronda.seguir();
  }
  const curvas = h.intervalo
    ? [{ f: h.f, color: "tenue", ancho: 2, guion: true }, { f: h.f, color: "s", ancho: 4, desde: h.intervalo[0], hasta: h.intervalo[1] }]
    : [{ f: h.f, color: "s", ancho: 4 }];
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={HOJAS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={h.id}>
        <Conejo tamano={64} animo={listo ? "feliz" : "quieta"} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Hoja {ronda.paso + 1} de {HOJAS.length}</p>
          <p className="eo-frase">{h.tarea}</p>
        </div>
      </div>
      <Renglones renglones={h.renglones} marcas={marcas} onTocar={tocar} deshabilitado={hallado || listo} rotulo="Hoja del pasante" />
      {!hallado && <h2 className="of-consigna">Toca el renglón con el error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {hallado && (
        <>
          {!listo && <h2 className="of-consigna">¿Cómo queda bien ese renglón?</h2>}
          <Elige key={h.id + "e"} opciones={arreglos} correcta={h.correcta} onResuelta={arreglado} onFallo={() => onFallo?.({ item: h.id, paso: "arreglo" })} etiqueta="Arreglos" />
        </>
      )}
      {listo && (
        <div className="h02-gato of-cae" data-gato>
          <p className="of-rotulo h02-tit"><Gato tamano={44} animo="feliz" /> El gato lo pone en la pizarra</p>
          <Pizarra {...h.plano} alto={200} rotuloX={h.rotX} rotuloY={h.rotY} titulo={h.cierre} curvas={curvas} segmentos={h.capa} puntos={h.puntos}
            leyenda={h.id === "t1" ? [{ texto: "tangente plana", color: "#F592CF" }] : h.id === "t2" ? [{ texto: "permitido: [0, 4]", color: "#B9A4FF" }, { texto: "tope", color: "#F2C14E", guion: true }] : [{ texto: "punta de la V: sin tangente", color: "#F2C14E" }]} />
          <p className="of-texto" style={{ fontSize: 15, margin: 0 }}>{h.cierre}</p>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H02 = `
.h02-gato { display: grid; gap: 8px; padding: 10px; border-radius: 16px; border: 2px dashed #4FC2B2; background: #141a24; }
.h02-tit { display: flex; gap: 8px; align-items: center; margin: 0; }
`;
