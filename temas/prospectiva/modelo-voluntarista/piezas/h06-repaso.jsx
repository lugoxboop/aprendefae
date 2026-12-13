/*
 * pro-mv-h06 · REPASO MEZCLADO T1–T3 (Gen) — práctica intercalada de T1 (pensar el futuro), T2
 * (estrategia) y T3 (el modelo voluntarista). Medio, 25 FP.
 *
 * Ingenio: la ASAMBLEA DE SOCIOS de Altomira revisa la pasada por el modelo. Cada socio hace una
 * pregunta rápida. Las de T3 se responden tocando la franja del EMBUDO (el mismo de h01, ahora
 * tocable: el estudiante señala el paso); las de T1 y T2, con cajones ilustrados (figuras de Godet,
 * lentes de Mintzberg, prospectiva o pronóstico). Intercalado: T3, T1, T2, T3, T1, T3.
 * Gancho visual: el embudo se vuelve el tablero de respuesta.
 * Progresión: ubicar un paso por lo que decide → actitud ante el futuro → una P → ubicar una
 * herramienta → prospectiva vs pronóstico (E-MV1) → ubicar el plan vigía.
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007; Cepeda et al., 2006).
 * Fidelidad: plan T1 (PF1, PF3), plan T2 (ES1–ES7) y plan T3 (MV2, MV5, MV6), con las mismas palabras.
 * Palabras: contexto 24, reto 6; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH4, EligeImagen, Escena, FASES, FIGURAS, Gerente, Img, LENTES, PAPEL_PF, PASOS, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";

const fig = (k, retro) => ({ id: k, texto: FIGURAS[k].nombre, sub: FIGURAS[k].actitud, img: FIGURAS[k].img, alto: 42, retro });
const lente = (k, retro) => ({ id: k, texto: LENTES[k].nombre, img: LENTES[k].img, alto: 42, retro });

export const ITEMS = [
  { id: "r1", tema: "T3", embudo: true, correcta: "escenarios", pista: "el paso donde se elige el futuro.",
    situacion: "Un socio: «¿En qué paso elegimos el café que queremos tener en 2035?».", pregunta: "Toca el paso del embudo.",
    bien: "Escenarios: ahí sale el escenario apuesta." },
  { id: "r2", tema: "T1", correcta: "conspirador", columnas: 2,
    situacion: "Una socia: «Elegimos el café con marca propia y ya trabajamos para que pase».", pregunta: "¿Qué figura de Godet es?",
    opciones: [
      fig("avestruz", "No ignoran el futuro: lo eligieron y lo trabajan."),
      fig("bombero", "No esperan a que pase algo: se adelantan."),
      fig("asegurador", "No solo se preparan: provocan el cambio que desean."),
      fig("conspirador", "Eso: proactivo. Es la actitud del modelo voluntarista."),
    ] },
  { id: "r3", tema: "T2", correcta: "patron", columnas: 3,
    situacion: "Un socio: «Desde hace diez años, en cada cosecha separamos un lote especial».", pregunta: "¿Qué P de la estrategia es?",
    opciones: [
      lente("plan", "No se habla de una decisión previa: se habla de lo que se repite."),
      lente("patron", "Eso: una conducta que se repite, cosecha tras cosecha."),
      lente("posicion", "No habla de su lugar ante los clientes: habla de lo que hacen."),
    ] },
  { id: "r4", tema: "T3", embudo: true, correcta: "variables", pista: "el paso que filtra los factores que más influyen.",
    situacion: "La tesorera: «Pagamos un taller de MICMAC. ¿En qué paso lo usamos?».", pregunta: "Toca el paso del embudo.",
    bien: "Variables estratégicas: MICMAC halla las que más influyen." },
  { id: "r5", tema: "T1", correcta: "pronostico", columnas: 2,
    situacion: "Un socio: «Que el modelo nos diga el precio exacto de la libra en 2035».", pregunta: "¿Eso es prospectiva o pronóstico?",
    opciones: [
      { id: "prospectiva", texto: "Prospectiva", sub: "varios futuros", img: "mapa-plegable", retro: "Una cifra exacta no explora futuros: es pronóstico." },
      { id: "pronostico", texto: "Pronóstico", sub: "un solo futuro", img: "calculadora", retro: "Eso: y el modelo voluntarista no adivina, construye." },
    ] },
  { id: "r6", tema: "T3", embudo: true, correcta: "vigia", pista: "el paso que mide la probabilidad de cada escenario.",
    situacion: "La gerente: «¿Qué paso nos avisa si la apuesta se vuelve más probable?».", pregunta: "Toca el paso del embudo.",
    bien: "Plan vigía: mide la probabilidad de los escenarios." },
];

/* El embudo de h01, tocable: cada franja es un botón con su número, objeto y nombre. */
function EmbudoTocable({ it, onResuelta, onFallo }) {
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [hecha, setHecha] = useState(false);
  useEffect(() => { setMarcas({}); setRetro(null); setFallos(0); setHecha(false); }, [it.id]);
  function tocar(p) {
    if (hecha || fallos >= 2) return;
    if (p.id === it.correcta) { setMarcas({ ...marcas, [p.id]: "bien" }); setHecha(true); setRetro({ estado: "bien", texto: it.bien }); onResuelta({ ok: fallos === 0, eleccion: p.id }); return; }
    const f = fallos + 1; setFallos(f); onFallo(p.id);
    setMarcas((m) => ({ ...m, [p.id]: "mal" })); setRetro({ estado: "mal", texto: `${p.nombre} responde «${p.pregunta}». Buscamos ${it.pista}` });
    if (f >= 2) setTimeout(() => { setMarcas((m) => ({ ...m, [it.correcta]: "bien" })); setHecha(true); setRetro({ estado: "bien", texto: it.bien }); onResuelta({ ok: false, eleccion: p.id }); }, 1100);
  }
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div className="ph-escena ph-embudo h06-embudo">
        <Img id="embudo" alto={44} style={{ margin: "0 auto 2px" }} />
        <ol role="group" aria-label="Pasos del modelo">
          {PASOS.map((p, k) => (
            <li key={"t-" + p.id} className="ph-franja" data-on="1" style={{ width: `${100 - k * 5.5}%`, "--fase": FASES[p.fase].color }}>
              <button type="button" className="ph-franja-in h06-franja" data-opcion={p.id} data-marca={marcas[p.id]} disabled={hecha || fallos >= 2} onClick={() => tocar(p)}>
                <span className="ph-franja-n">{p.n}</span>
                <Img id={p.img} alto={24} style={{ flex: "none" }} />
                <span className="ph-franja-txt"><b>{marcas[p.id] === "mal" ? "✗ " : marcas[p.id] === "bien" ? "✓ " : ""}{p.nombre}</b></span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
    </div>
  );
}

export default function H06Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-mv-h06-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [orden, setOrden] = useState(() => ITEMS.map((x) => x.opciones && barajar(x.opciones)));
  const it = ITEMS[ronda.paso];
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOrden(ITEMS.map((x) => x.opciones && barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "salon-comunal", alto: 84 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "embudo", alto: 80 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="La asamblea de socios de Altomira revisa la pasada por el modelo. Cada socio hace una pregunta rápida sobre futuro, estrategia y el modelo."
        reto="Responde las seis preguntas de la asamblea." />
    );
  }
  const temaN = { T1: "Pensar el futuro", T2: "Estrategia", T3: "El modelo" }[it.tema];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH4 + CSS_H06}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h06-asamblea">
        <Img id="salon-comunal" alto={64} style={{ marginBottom: 10, maxWidth: 120, height: "auto" }} />
        <Gerente tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <p className="of-rotulo" style={{ alignSelf: "center" }}>Pregunta {ronda.paso + 1} de {ITEMS.length}<br />{temaN}</p>
      </div>
      <p className="of-caso" key={"s" + it.id}>{it.situacion}</p>
      <h2 className="of-consigna">{it.pregunta}</h2>
      {it.embudo ? (
        <EmbudoTocable it={it} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} />
      ) : (
        <EligeImagen key={it.id} opciones={orden[ronda.paso]} correcta={it.correcta} columnas={it.columnas} etiqueta="Respuestas"
          onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })}
          onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-asamblea { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 12px 8px 0; min-height: 112px; }
.h06-embudo { padding: 8px 6px 10px; }
.h06-franja { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 6px; padding: 4px 8px; width: 100%; min-height: 40px; cursor: pointer; touch-action: manipulation; border-radius: 8px; }
.h06-franja:focus-visible { outline: 3px solid #6F86FF; }
.h06-franja:disabled { cursor: default; }
.h06-franja[data-marca="mal"] { background: #fbe3db; box-shadow: inset 0 0 0 2px #b0402a; }
.h06-franja[data-marca="bien"] { background: #dcf3ef; box-shadow: inset 0 0 0 2px #0e7f70; }
.of .ph-cajones[style*="repeat(3"] .ph-cajon { padding: 8px 2px; }
.of .ph-cajones[style*="repeat(3"] .ph-cajon-nombre { font-size: 12.5px; letter-spacing: -.01em; }
`;
