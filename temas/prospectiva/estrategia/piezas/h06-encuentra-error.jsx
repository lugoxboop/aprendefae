/*
 * pro-est-h06 · ENCUENTRA EL ERROR (Gen) — ES1–ES7. Medio, 25 FP. Errores del plan: E-ES1 («si no
 * estaba escrito, no era estrategia»), E-ES3 («emergente = improvisada = mala») y E-ES5 («las cinco
 * P se excluyen»).
 *
 * Ingenio: el pasante (conejo) escribió tres borradores sobre la estrategia de Altomira. El analista
 * los corrige: toca el renglón que contradice a Mintzberg (se tacha) y elige el arreglo. Al
 * arreglar, el visual muestra por qué: en el primero se enciende la lente PATRÓN (lo que se repite
 * también es estrategia); en el segundo, el camino EMERGENTE del diagrama de Mintzberg llega a
 * «realizada» (y funciona); en el tercero se encienden DOS lentes a la vez (gancho visual: cada
 * corrección enciende su propio dibujo).
 * Progresión: E-ES1 (el más común) → E-ES3 → E-ES5 (el más sutil: suena a «hay que elegir»).
 * Respaldo: encontrar el error en ejemplos resueltos (Große y Renkl, 2007); retro por opción.
 * Fidelidad: Mintzberg (1987): un patrón es estrategia aunque nadie la haya escrito ni
 * planeado; las estrategias emergentes no son necesariamente malas (aprendizaje); ninguna
 * definición predomina: las cinco P se complementan.
 * Palabras: contexto 21, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_LENTES, CSS_PF, CSS_PH, CSS_PH2, Documento, Elige, Escena, Img, LentesEncendidas, Mintzberg, PAPEL_PF, Pasante, Portada, Progreso, barajar, useRonda } from "../../comun/hacer.jsx";

export const ITEMS = [
  { id: "e1", titulo: "Informe: ¿Altomira tiene estrategia?", error: "l3", visual: { lentes: ["patron"] },
    lineas: [
      { id: "l1", texto: "Hace 15 años Altomira compra solo café de altura." },
      { id: "l2", texto: "Y en cada cosecha paga primero a los recolectores." },
      { id: "l3", texto: "Como nada de eso está escrito, Altomira no tiene estrategia." },
      { id: "l4", texto: "Propongo escribir un plan para 2030." },
    ],
    retros: { l1: "Es un hecho que se repite: dato útil. Está bien.", l2: "Otro comportamiento constante: dato útil. Está bien.", l4: "Escribir un plan está bien; no es el error." },
    arreglos: [
      { id: "ok", texto: "Lo que se repite también es estrategia: es un patrón.", retro: "Mintzberg: el patrón es estrategia, esté escrito o no." },
      { id: "escribir", texto: "Escribir ya el plan, para que exista una estrategia.", retro: "Ya existe una: el patrón. Escribirla no la crea." },
      { id: "quitar", texto: "Quitar los ejemplos que no están escritos.", retro: "Esos ejemplos son justo la estrategia que se ve al actuar." },
    ] },
  { id: "e2", titulo: "Memo: el secado bajo techo", error: "l3", visual: { mintzberg: "emergente" },
    lineas: [
      { id: "l1", texto: "Tras la sequía, las fincas empezaron a secar bajo techo." },
      { id: "l2", texto: "Nadie lo había planeado." },
      { id: "l3", texto: "Por ser emergente, es mala estrategia y hay que cambiarla." },
      { id: "l4", texto: "Hoy los compradores pagan más por ese café." },
    ],
    retros: { l1: "Así nació el patrón: es un hecho. Está bien.", l2: "Cierto: no hubo intención previa. Está bien.", l4: "Es el resultado real: está bien." },
    arreglos: [
      { id: "ok", texto: "Emergente no es mala: nació actuando, funciona y es aprendizaje.", retro: "Mintzberg: lo emergente puede ser aprendizaje valioso." },
      { id: "sol", texto: "Volver al secado al sol, que sí estaba planeado.", retro: "Cambiar algo que funciona solo por no planeado repite el error." },
      { id: "renombrar", texto: "Llamarla deliberada, para que suene mejor.", retro: "No hubo intención previa: es emergente, y eso no es malo." },
    ] },
  { id: "e3", titulo: "Resumen para la asamblea: nuestra estrategia", error: "l3", visual: { lentes: ["plan", "posicion"] },
    lineas: [
      { id: "l1", texto: "Plan: abrir la tienda del pueblo en 2027." },
      { id: "l2", texto: "Posición: el café especial de los turistas." },
      { id: "l3", texto: "Hay que escoger cuál de las dos es la estrategia de verdad." },
      { id: "l4", texto: "La gerente lo revisa el lunes." },
    ],
    retros: { l1: "Es un plan bien dicho: acción con fecha.", l2: "Es una posición bien dicha: un nicho.", l4: "Es un trámite: no tiene error." },
    arreglos: [
      { id: "ok", texto: "No hay que escoger: plan y posición se complementan.", retro: "Mintzberg: ninguna P predomina; se ven juntas en la misma decisión." },
      { id: "plan", texto: "Quedarse con el plan, que está escrito.", retro: "Escrito o no, la posición también es estrategia." },
      { id: "posicion", texto: "Quedarse con la posición, que es más importante.", retro: "Ninguna P vale más: se complementan." },
    ] },
];

export default function H06EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-est-h06-encuentra-error";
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
        contexto="El pasante escribió tres borradores sobre la estrategia de Altomira. Cada uno tiene un renglón que contradice a Mintzberg."
        reto="Toca el renglón equivocado y elige cómo arreglarlo." />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH2 + CSS_LENTES + CSS_H06}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h06-escena">
        <Pasante tamano={104} animo={ronda.resuelto ? "feliz" : fase.hallado ? "triste" : "tranquila"} />
        <Img id="memorando-clip" alto={70} style={{ marginBottom: 10 }} />
        <p className="of-rotulo" style={{ alignSelf: "center" }}>Borrador {ronda.paso + 1} de {ITEMS.length}</p>
      </div>
      <h2 className="of-consigna">{fase.hallado ? "¿Cómo se arregla ese renglón?" : "Toca el renglón equivocado."}</h2>
      <Documento key={it.id} titulo={it.titulo} autor="Borrador del pasante" lineas={it.lineas} error={it.error} retros={it.retros}
        onHallado={(ok) => setFase({ paso: ronda.paso, hallado: true, primero: ok })}
        onFallo={(l) => onFallo?.({ item: it.id, paso: "renglon", eleccion: l })} />
      {ronda.resuelto && (it.visual.lentes
        ? <LentesEncendidas encendidas={it.visual.lentes} />
        : <div className="ph-escena of-cae" style={{ padding: 8 }}><Mintzberg resalta={it.visual.mintzberg} rotulo="Emergente y realizada: funciona." /></div>)}
      {fase.hallado && (
        <Elige key={it.id + "a"} opciones={arreglos[ronda.paso]} correcta="ok" etiqueta="Arreglos posibles"
          onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok && fase.primero, eleccion)}
          onFallo={(x) => onFallo?.({ item: it.id, paso: "arreglo", eleccion: x })} />
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-escena { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 14px 8px 0; min-height: 124px; }
`;
