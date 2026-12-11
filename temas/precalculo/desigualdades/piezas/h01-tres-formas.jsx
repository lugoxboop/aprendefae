/*
 * pc-de-h01 · TRES FORMAS, UN CONJUNTO (Gen) — D1 intervalos. Fácil, 10 FP.
 *
 * Ingenio: el reglamento de la cumbre trae reglas con «al menos», «más de», «a lo
 * sumo». Cada regla deja pasar MUCHOS valores, no uno. El coordinador la DIBUJA en
 * la recta (arrastra los dos extremos y elige en cada uno ● lleno, ○ hueco o ∞) y
 * luego la ESCRIBE en notación de intervalo. Al acertar aparecen las tres formas
 * alineadas (desigualdad, recta, intervalo), el mismo ámbar en los extremos.
 * Errores del plan que aparecen como retro: E-D1 (x < −2 escrito con corchete o
 * al revés), E-D2 ([12, ∞]), paréntesis contra corchete.
 * Progresión: cerrado-cerrado → abierto-cerrado → hacia ∞ → hacia −∞ con negativos.
 * Respaldo: varias representaciones enlazadas por color y posición (Ainsworth, 2006;
 * Mayer, contigüidad); generar la representación en vez de leerla (efecto de
 * generación, Slamecka y Graf, 1978).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Escena, Ilustrado, Portada, PreguntaConjunto, Progreso, RectaArmable, RectaConjunto, RetroOF, Teo, TresFormas, num, pedidaDe, useRonda } from "./comun/intervalos.jsx";

export const REGLAS = [
  { id: "r1", objeto: "termometro-pared", titulo: "Temperatura del salón", regla: "La temperatura t del salón va de 18 °C a 24 °C, ambas incluidas.",
    tex: "18 \\le t \\le 24", v: "t", min: 12, max: 30, rotulos: [12, 15, 18, 21, 24, 27, 30], inicio: { a: 14, b: 27, ac: false, bc: false }, pedida: "[18,24]",
    tipicos: [{ resp: "(18,24)", retro: "«Ambas incluidas»: 18 y 24 sirven, así que van con corchete." }, { resp: "[24,18]", retro: "El menor va primero: [18, 24]." }] },
  { id: "r2", objeto: "reloj-arena", titulo: "Duración del discurso", regla: "Cada discurso dura más de 5 minutos y a lo sumo 12.",
    tex: "5 < m \\le 12", v: "m", min: 0, max: 16, rotulos: [0, 2, 4, 6, 8, 10, 12, 14, 16], inicio: { a: 2, b: 14, ac: true, bc: true }, pedida: "(5,12]",
    tipicos: [{ resp: "[5,12]", retro: "«Más de 5» deja fuera el 5: paréntesis en 5." }, { resp: "(5,12)", retro: "«A lo sumo 12» incluye el 12: corchete en 12." }] },
  { id: "r3", objeto: "urna-vidrio", titulo: "Votos para aprobar", regla: "Una propuesta se aprueba con al menos 12 votos.",
    tex: "v \\ge 12", v: "v", min: 0, max: 24, rotulos: [0, 4, 8, 12, 16, 20, 24], inicio: { a: 4, b: 20, ac: false, bc: false }, pedida: "[12,∞)",
    tipicos: [{ resp: "(12,∞)", retro: "«Al menos 12» incluye el 12: corchete en 12." }, { resp: "(-∞,12]", retro: "Al revés: sirven 12 y MÁS, hacia la derecha." }] },
  { id: "r4", objeto: "termometro-pared", titulo: "Alerta de hielo en la vía", regla: "Hay alerta de hielo si afuera hace menos de −2 °C.",
    tex: "t < -2", v: "t", min: -8, max: 4, rotulos: [-8, -6, -4, -2, 0, 2, 4], inicio: { a: -6, b: 2, ac: false, bc: false }, pedida: "(-∞,-2)",
    tipicos: [{ resp: "(-∞,-2]", retro: "«Menos de −2» deja fuera el −2: paréntesis." }, { resp: "(-2,∞)", retro: "Menos de −2 es más frío: hacia la izquierda." }] },
];

/* Compara la franja armada con la regla y dice qué falla (≤15 palabras). */
function revisarFranja(f, meta) {
  const m = meta[0];
  if ((m.a === -Infinity) !== (f.a === -Infinity)) return m.a === -Infinity ? "Por la izquierda no hay tope: ese lado sigue hasta −∞." : "Por la izquierda sí hay tope: pon un punto, no −∞.";
  if ((m.b === Infinity) !== (f.b === Infinity)) return m.b === Infinity ? "Por la derecha no hay tope: ese lado sigue hasta ∞." : "Por la derecha sí hay tope: pon un punto, no ∞.";
  if (m.a !== -Infinity && f.a !== m.a) return `El extremo izquierdo va en ${num(m.a)}. Arrástralo.`;
  if (m.b !== Infinity && f.b !== m.b) return `El extremo derecho va en ${num(m.b)}. Arrástralo.`;
  if (m.a !== -Infinity && f.ac !== m.ac) return m.ac ? `${num(m.a)} sí sirve: punto lleno ●.` : `${num(m.a)} no sirve: punto hueco ○.`;
  if (m.b !== Infinity && f.bc !== m.bc) return m.bc ? `${num(m.b)} sí sirve: punto lleno ●.` : `${num(m.b)} no sirve: punto hueco ○.`;
  return null;
}

const CSS = `
.h01-cartel { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #2a2418, #1d1a14); border: 1.5px solid #6b5a33; box-shadow: inset 0 0 0 4px rgba(242,193,78,.06); }
.h01-cartel p { margin: 0; }
.h01-regla { font-size: 15.5px; line-height: 1.4; color: #F4F5F7; }
.h01-tex { font-size: 22px; color: #F2C14E; margin-top: 4px !important; }
`;

export default function H01TresFormas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h01-tres-formas";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(REGLAS.length, terminar);
  const r = REGLAS[ronda.paso];
  const meta = pedidaDe(r.pedida);
  const [franja, setFranja] = useState(r.inicio);
  const [dibujada, setDibujada] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "termometro-pared", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "urna-vidrio", alto: 86 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="El reglamento de la cumbre trae reglas con «al menos», «más de» y «a lo sumo». Cada regla deja pasar muchos valores, no uno solo."
        reto="Dibuja cada regla en la recta y escribe su intervalo." />
    );
  }

  function comprobarFranja() {
    const mal = revisarFranja(franja, meta);
    if (!mal) { setDibujada(true); setRetro({ estado: "bien", texto: "Esa es la franja. Ahora escríbela como intervalo." }); return; }
    setFallos((f) => f + 1); onFallo?.({ item: r.id }); setRetro({ estado: "mal", texto: mal });
  }
  function seguir() {
    const sig = REGLAS[ronda.paso + 1];
    if (sig) setFranja(sig.inicio);
    setDibujada(false); setFallos(0); setRetro(null); ronda.seguir();
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={REGLAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: r.objeto, alto: 70, abajo: 24 }} alto={132} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Regla {ronda.paso + 1} · {r.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Reglamento de la cumbre (cifras inventadas).</p>
        </div>
      </Escena>
      <div className="h01-cartel of-cae" key={r.id}>
        <Ilustrado id="pliego-acta" alto={58} />
        <div>
          <p className="h01-regla">{r.regla}</p>
          <p className="h01-tex"><Formula tex={r.tex} /></p>
        </div>
      </div>
      <div className="dg-pizarra" data-escena>
        {!dibujada
          ? <RectaArmable key={r.id} min={r.min} max={r.max} valor={franja} onCambio={setFranja} />
          : <RectaConjunto min={r.min} max={r.max} rotulos={r.rotulos} partes={meta} puntos={[]} />}
        {ronda.resuelto && <TresFormas partes={meta} v={r.v} />}
      </div>
      {!dibujada && <h2 className="of-consigna">Arrastra los extremos y elige ●, ○ o ∞.</h2>}
      {!dibujada && <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>}
      {!dibujada && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobarFranja} data-comprobar-franja>Comprobar la franja</button></BarraAccion>}
      {dibujada && !ronda.resuelto && (
        <>
          <RetroOF estado="bien">{retro?.texto}</RetroOF>
          <h2 className="of-consigna">Escríbela en notación de intervalo.</h2>
          <PreguntaConjunto key={"q" + r.id} pedida={r.pedida} tipicos={r.tipicos} variable={r.v} soloIntervalo etiqueta="El intervalo"
            retroBien={`Desigualdad, recta e intervalo dicen lo mismo.`}
            onResuelta={({ ok, respuesta }) => ronda.anotar(r.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: r.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">Desigualdad, recta e intervalo: tres formas del mismo conjunto.</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
