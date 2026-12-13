/*
 * pro-fc-h05 · LEE EL MOSAICO (Gen) — FC6, con E-FC6. Medio, 25 FP.
 *
 * Ingenio: siete expertos calificaron cinco factores de Altomira con los colores del ábaco de
 * Régnier. El analista lee el mosaico para el taller: primero toca la fila de MÁS DIVERGENCIA
 * (y la fila se reordena por color para ver el choque verde contra rojo), luego la de MÁS ACUERDO.
 * Después el pasante suelta dos lecturas falsas del ábaco: que el blanco y el negro son lo mismo,
 * y que «ganó la mayoría». El analista las corrige.
 * Gancho visual: el mosaico de 5 × 7 cuadros del semáforo, con signo en cada cuadro, que se
 * reordena al tocar una fila; el ábaco ilustrado y la leyenda siempre a la vista.
 * Progresión: ver la divergencia (lo más visible) → ver el acuerdo (más fino: una fila casi igual)
 * → blanco y negro → el error grande: leerlo como votación (E-FC6).
 * Respaldo: leer una representación y explicarla (Ainsworth, 2006, múltiples representaciones);
 * corregir concepciones erradas con refutación explícita (Tippett, 2010).
 * Fidelidad: plan T5 FC6 (Godet, ficha 10: semáforo, blanco = voto en blanco, negro = abstención;
 * se debate y cada uno puede cambiar su color justificándolo; no busca el consenso). Colores del
 * semáforo SOLO dentro del mosaico (plan §6), con signo y rayas: no depende del color.
 * Votos de juguete.
 * Palabras: contexto 22, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH6, EligeImagen, Escena, Gato, Img, Leyenda, Mosaico, PAPEL_PF, Pasante, Portada, Progreso, REGNIER, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";

export const FILAS = [
  { id: "precio", nombre: "Precio internacional del café", votos: ["vv", "vv", "v", "vv", "v", "vv", "vv"] },
  { id: "marca", nombre: "Demanda de café con marca propia", votos: ["vv", "v", "rr", "vv", "rr", "v", "r"] },
  { id: "jovenes", nombre: "Interés de los jóvenes por el campo", votos: ["v", "v", "vv", "v", "n", "v", "v"] },
  { id: "lluvias", nombre: "Régimen de lluvias", votos: ["vv", "v", "vv", "b", "v", "vv", "n"] },
  { id: "trazab", nombre: "Normas de trazabilidad digital", votos: ["n", "n", "r", "x", "n", "v", "n"] },
];

const sw = (...ks) => <span style={{ display: "flex", gap: 3 }} aria-hidden="true">{ks.map((k) => <span key={k} style={{ width: 24, height: 20, borderRadius: 4, background: REGNIER[k].c, color: REGNIER[k].t, border: "1.5px solid #8E94A0", font: "800 11px/20px 'Geist Mono', monospace", textAlign: "center" }}>{REGNIER[k].s}</span>)}</span>;

export const PASOS = [
  { id: "divergencia", tipo: "fila", correcta: "marca", pregunta: "¿En qué factor chocan más los expertos?",
    bien: "Eso: verdes y rojos en la misma fila. Ahí hay que debatir.",
    retro: { precio: "Aquí casi todos dicen verde oscuro: es la de más acuerdo.", jovenes: "Casi todo verde claro y un dudoso: poco choque.", lluvias: "Hay un voto en blanco, pero el resto está de acuerdo.", trazab: "Mucho naranja dudoso, pero no hay verde contra rojo." } },
  { id: "acuerdo", tipo: "fila", correcta: "precio", pregunta: "¿En qué factor hay más acuerdo?",
    bien: "Sí: los siete en verde. Todos creen que pesará.",
    retro: { marca: "Esa es la de más divergencia: verdes y rojos a la vez.", jovenes: "Casi, pero tiene un dudoso. Busca la fila sin naranja.", lluvias: "Tiene un blanco y un dudoso: no es la de más acuerdo.", trazab: "Es la más dudosa: casi todo naranja." } },
  { id: "blanco-negro", tipo: "elige", correcta: "distintos", dice: "«El blanco y el negro son lo mismo: nadie opinó».", pregunta: "¿Qué le respondes al pasante?",
    opciones: [
      { id: "distintos", texto: "No: blanco es voto en blanco; negro, abstención", dibujo: sw("b", "x"), retro: "Eso: son dos respuestas distintas, con su propio color." },
      { id: "iguales", texto: "Sí: los dos dicen que nadie opinó", dibujo: sw("b", "x"), retro: "El ábaco les da colores distintos porque significan cosas distintas." },
      { id: "favor", texto: "No: blanco es a favor y negro en contra", dibujo: sw("vv", "rr"), retro: "A favor y en contra van en verde y rojo, no en blanco y negro." },
    ] },
  { id: "mayoria", tipo: "elige", correcta: "debatir", dice: "«Marca propia: 4 de 7 a favor. Ganó la mayoría, lo aprobamos».", pregunta: "¿Qué se hace con esa fila en el ábaco?",
    opciones: [
      { id: "debatir", texto: "Debatir; cada uno puede cambiar su color justificándolo", img: "mesa-redonda", retro: "Sí: el ábaco no busca consenso, sino que se debata la divergencia." },
      { id: "aprobar", texto: "Aprobarlo: ganó la mayoría", img: "urna-vidrio", retro: "El ábaco no es una votación: muestra dónde hay que debatir." },
      { id: "promediar", texto: "Promediar los colores: queda naranja", img: "calculadora", retro: "Promediar borra la divergencia, que es lo que más importa." },
    ] },
];

export default function H05LeeElMosaico({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-fc-h05-lee-el-mosaico";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const [orden, setOrden] = useState(() => PASOS.map((p) => p.opciones ?? null));
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [ordenadas, setOrdenadas] = useState([]);
  const [hecho, setHecho] = useState([]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOrden(PASOS.map((p) => (p.opciones ? barajar(p.opciones) : null))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "abaco", alto: 96 }} mascota={<Gato tamano={130} style={{ flex: "none" }} />} der={{ id: "semaforo", alto: 110 }} alto={200} />}
        papel={PAPEL_PF}
        contexto="Siete expertos calificaron cinco factores de Altomira con los colores del ábaco de Régnier. Tú lees el mosaico para el taller."
        reto="Lee el mosaico: ¿dónde hay acuerdo y dónde divergencia?" />
    );
  }
  const p = PASOS[ronda.paso];
  function tocarFila(f) {
    if (ronda.resuelto || fallos >= 2) return;
    if (f === p.correcta) {
      setMarcas({ [f]: "bien" }); setRetro({ estado: "bien", texto: p.bien }); setOrdenadas((o) => [...o, f]); setHecho((h) => [...h, f]);
      ronda.anotar(p.id, fallos === 0, f); return;
    }
    const n = fallos + 1; setFallos(n); onFallo?.({ item: p.id, eleccion: f });
    setMarcas({ ...marcas, [f]: "mal" }); setRetro({ estado: "mal", texto: p.retro[f] });
    if (n >= 2) setTimeout(() => { setMarcas({ [p.correcta]: "bien" }); setRetro({ estado: "bien", texto: `Era «${FILAS.find((x) => x.id === p.correcta).nombre}». ${p.bien}` }); setOrdenadas((o) => [...o, p.correcta]); setHecho((h) => [...h, p.correcta]); ronda.anotar(p.id, false, f); }, 1100);
  }
  function seguir() { setMarcas({}); setRetro(null); setFallos(0); ronda.seguir(); }
  const marcasFijas = Object.fromEntries(hecho.map((f) => [f, "bien"]));
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_H05}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <div className="h05-cabeza">
        <Img id="abaco" alto={52} />
        <p className="of-rotulo">Ábaco de Régnier · 7 expertos<br />¿Este factor pesará en el 2035 de Altomira?</p>
      </div>
      <Leyenda />
      {p.tipo === "fila" && <h2 className="of-consigna">{p.pregunta}</h2>}
      <Mosaico filas={FILAS} onFila={p.tipo === "fila" ? tocarFila : null} marcas={p.tipo === "fila" ? { ...marcasFijas, ...marcas } : marcasFijas} ordenada={ordenadas}
        deshabilitado={p.tipo !== "fila" || ronda.resuelto || fallos >= 2} resalta={p.id === "mayoria" ? "marca" : null} />
      {p.tipo === "fila" && <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>}
      {p.tipo === "elige" && (
        <div className="h05-pasante of-cae" key={p.id}>
          <div className="h05-dice"><Pasante tamano={72} /><p className="of-caso">{p.dice}</p></div>
          <h2 className="of-consigna">{p.pregunta}</h2>
          <EligeImagen key={p.id} opciones={orden[ronda.paso]} correcta={p.correcta} columnas={1} etiqueta="Respuestas al pasante"
            onFallo={(x) => onFallo?.({ item: p.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(p.id, ok, eleccion)} />
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H05 = `
.h05-cabeza { display: flex; align-items: center; gap: 10px; }
.h05-cabeza .of-rotulo { margin: 0; }
.h05-pasante { display: grid; gap: 8px; }
.h05-dice { display: flex; align-items: flex-end; gap: 6px; }
.h05-dice .of-caso { margin: 0 0 10px; flex: 1; }
.of[data-pieza^="pro-fc-h05"] .h05-pasante .ph-cajon { grid-template-columns: auto 1fr; grid-template-rows: auto; justify-items: start; align-items: center; text-align: left; gap: 10px; padding: 8px 10px; }
.of[data-pieza^="pro-fc-h05"] .h05-pasante .ph-cajon-nombre { font-size: 14.5px; }
`;
