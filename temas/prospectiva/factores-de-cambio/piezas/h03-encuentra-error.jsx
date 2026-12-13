/*
 * pro-fc-h03 · ENCUENTRA EL ERROR: LA MATRIZ DEL CAMBIO (Gen) — FC4, con E-FC4. Medio, 25 FP.
 *
 * Ingenio: el pasante armó la matriz del cambio del taller de Altomira con nueve cambios, pero
 * pensó por TONO (lo bueno en esperados o anhelados, lo malo en temidos) y no por la ACTITUD
 * de la organización. Tres tarjetas quedaron en la columna equivocada. El analista toca una
 * tarjeta mal puesta y la manda a su columna; la tarjeta salta y se enciende la pregunta que
 * dispara esa columna (¿qué hacer si llega?, ¿para evitarlo?, ¿para lograrlo?).
 * Gancho visual: la matriz como tablero de tres franjas ilustradas (calendario, nube, meta) donde
 * las tarjetas cambian de franja; la pregunta de cada columna se enciende al recibir la tarjeta.
 * Progresión: el estudiante elige el orden; la tercera que queda suele ser la más difícil
 * (la carretera ya contratada: buena Y esperada, E-FC4 directo).
 * Respaldo: encontrar el error en un ejemplo resuelto obliga a explicitar la regla (Große y Renkl,
 * 2007, ejemplos con errores); retro inmediata y específica (Shute, 2008).
 * Fidelidad: plan T5 FC4 (esperados = llegarán; temidos = se quieren evitar; anhelados = se quieren
 * lograr; Godet, caso Axa). Cambios de Altomira de juguete.
 * Palabras: contexto 27, reto 8; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CAMBIOS, CSS_PF, CSS_PH, CSS_PH6, EligeImagen, Escena, Gato, Img, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";

export const TARJETAS = [
  { id: "norma", texto: "La norma europea de trazabilidad, ya aprobada, rige desde 2027.", puso: "esperados", va: "esperados", porque: "Bien puesta: ya está aprobada y llegará en 2027." },
  { id: "salario", texto: "El salario mínimo sube cada año.", puso: "esperados", va: "esperados", porque: "Bien puesta: sube cada año; llegará sí o sí." },
  { id: "marca", texto: "Tener marca propia en tres países.", puso: "esperados", va: "anhelados",
    retro: { esperados: "No llegará sola: Altomira tiene que construirla.", temidos: "Nadie quiere evitarla: es una meta." },
    bien: "Anhelado: Altomira quiere lograrla. ¿Qué hacer para lograrlo?" },
  { id: "sello", texto: "Perder el sello de comercio justo.", puso: "esperados", va: "temidos",
    retro: { esperados: "Nadie sabe si pasará: no es seguro que llegue.", anhelados: "Nadie lo quiere: se quiere evitar." },
    bien: "Temido: se quiere evitar. ¿Qué hacer para evitarlo?" },
  { id: "plaga", texto: "Que llegue una plaga nueva a la región.", puso: "temidos", va: "temidos", porque: "Bien puesta: no se sabe si llega y se quiere evitar." },
  { id: "recolectores", texto: "Quedarse sin recolectores en cosecha.", puso: "temidos", va: "temidos", porque: "Bien puesta: es justo lo que Altomira quiere evitar." },
  { id: "carretera", texto: "La carretera pavimentada a la vereda, ya contratada, se entrega en 2026.", puso: "anhelados", va: "esperados",
    retro: { anhelados: "Ya está contratada: llega sin que Altomira la busque.", temidos: "No se quiere evitar, y llegará igual." },
    bien: "Esperado: llegará. Que sea buena no la vuelve anhelada." },
  { id: "escuela", texto: "Una escuela propia de catadores.", puso: "anhelados", va: "anhelados", porque: "Bien puesta: no existe aún y Altomira quiere lograrla." },
  { id: "asia", texto: "Vender a Asia sin intermediarios.", puso: "anhelados", va: "anhelados", porque: "Bien puesta: es una meta que Altomira quiere alcanzar." },
];
const MALAS = TARJETAS.filter((t) => t.puso !== t.va);

export default function H03EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-fc-h03-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(MALAS.length, terminar);
  const [col, setCol] = useState(() => Object.fromEntries(TARJETAS.map((t) => [t.id, t.puso])));
  const [arregladas, setArregladas] = useState([]);
  const [sel, setSel] = useState(null);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallosB, setFallosB] = useState(0);
  const [limpio, setLimpio] = useState(true);
  const [recien, setRecien] = useState(null);
  const [orden, setOrden] = useState(() => Object.keys(CAMBIOS));
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOrden(barajar(Object.keys(CAMBIOS))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "calendario-pared", alto: 64 }} mascota={<Pasante tamano={140} style={{ flex: "none" }} />} der={{ id: "tablero-corcho", alto: 74 }} alto={200} />}
        papel={PAPEL_PF}
        contexto="El pasante armó la matriz del cambio del taller. Puso nueve cambios en esperados, temidos y anhelados, pero tres quedaron en la columna equivocada."
        reto="Encuentra las tres tarjetas mal puestas y muévelas." />
    );
  }
  const buscando = !sel && !ronda.resuelto;
  function tocarTarjeta(t) {
    if (!buscando || arregladas.includes(t.id)) return;
    if (t.puso !== t.va) { setSel(t); setMarcas({ [t.id]: "error" }); setRetro(null); setFallosB(0); return; }
    setLimpio(false); onFallo?.({ item: `buscar-${ronda.paso + 1}`, eleccion: t.id });
    setMarcas({ [t.id]: "mal" }); setRetro({ estado: "mal", texto: t.porque });
  }
  function mover({ ok, eleccion }) {
    const t = sel;
    setCol((c) => ({ ...c, [t.id]: t.va })); setArregladas((a) => [...a, t.id]); setRecien(t.id); setMarcas({});
    ronda.anotar(t.id, ok && limpio, eleccion); setSel(null);
  }
  function seguir() { setRetro(null); setLimpio(true); setRecien(null); ronda.seguir(); }
  const opciones = sel ? orden.map((k) => ({ id: k, texto: CAMBIOS[k].nombre, sub: CAMBIOS[k].sub, img: CAMBIOS[k].img, alto: 34, retro: k === sel.va ? sel.bien : sel.retro[k] })) : [];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_H03}</style>
      <Progreso total={MALAS.length} resultados={ronda.resultados} />
      <div className="h03-cabeza">
        <Pasante tamano={74} animo={ronda.resuelto ? "feliz" : "quieta"} />
        <p className="of-rotulo">Matriz del cambio · borrador del pasante<br /><b>{arregladas.length} de 3</b> corregidas</p>
      </div>
      {!sel && !ronda.resuelto && <h2 className="of-consigna">Toca una tarjeta mal puesta.</h2>}
      <div className="h03-matriz">
        {Object.entries(CAMBIOS).map(([k, c]) => (
          <section key={"col-" + k} className="h03-col" data-col={k} data-recibe={recien && TARJETAS.find((t) => t.id === recien).va === k ? "1" : undefined} aria-label={`${c.nombre}: ${c.sub}`}>
            <header><Img id={c.img} alto={34} /><span><b>{c.nombre}</b><small>{c.sub}</small></span><em className="h03-preg">{c.pregunta}</em></header>
            <div className="h03-tarjetas">
              {TARJETAS.filter((t) => col[t.id] === k).map((t) => (
                <button key={"t-" + t.id} type="button" className={"ph-renglon h03-t" + (recien === t.id ? " ph-cae" : "")} data-renglon={t.id}
                  data-marca={marcas[t.id] ?? (arregladas.includes(t.id) ? "movida" : undefined)} disabled={!buscando || arregladas.includes(t.id)} onClick={() => tocarTarjeta(t)}>
                  {t.texto}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {sel && (
        <div className="h03-mover of-cae">
          <h2 className="of-consigna">¿A qué columna va?</h2>
          <EligeImagen key={sel.id} opciones={opciones} correcta={sel.va} columnas={3} etiqueta="Columnas de la matriz"
            onFallo={(x) => onFallo?.({ item: sel.id, eleccion: x })} onResuelta={mover} />
        </div>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{TARJETAS.find((t) => t.id === recien)?.bien}</RetroOF>}
      {ronda.resuelto && ronda.ultimo && (
        <div className="h03-cierre of-cae"><Gato tamano={66} animo="feliz" /><p>Esperado dice si llega, no si es bueno. La columna la da la actitud de Altomira.</p></div>
      )}
      {ronda.resuelto && <BotonSeguir ronda={{ ...ronda, seguir }} />}
    </div>
  );
}

const CSS_H03 = `
.h03-cabeza { display: flex; align-items: flex-end; gap: 8px; }
.h03-cabeza .of-rotulo b { color: #4FC9E0; }
.h03-matriz { display: grid; gap: 8px; }
.h03-col { border-radius: 14px; border: 1px solid #3A3F49; background: #1B1E24; padding: 6px 8px 8px; }
.h03-col header { display: grid; grid-template-columns: auto 1fr; gap: 2px 8px; align-items: center; color: #F4F5F7; }
.h03-col header b { display: block; font: 700 15px/1.2 Geist, Inter, sans-serif; }
.h03-col header small { display: block; font: 500 12.5px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h03-preg { grid-column: 1 / -1; font: italic 600 12.5px/1.2 Geist, Inter, sans-serif; color: #8E94A0; }
.h03-col[data-recibe] { border: 2px solid ${"#4FC2B2"}; }
.h03-col[data-recibe] .h03-preg { color: #F2C14E; }
.h03-tarjetas { display: grid; gap: 4px; margin-top: 4px; }
.h03-t { background: #F6EFD9; font-size: 14.5px; padding: 7px 9px; }
.h03-t[data-marca="movida"] { border-color: #0e7f70; background: #dcf3ef; }
.h03-t[data-marca="movida"]::before { content: "✓ "; color: #0e7f70; font-weight: 800; }
.h03-mover { position: sticky; bottom: 88px; z-index: 2; padding: 8px; border-radius: 14px; background: #141820; border: 1px solid #3A3F49; box-shadow: 0 -8px 18px rgba(0,0,0,.45); }
.h03-mover .ph-cajon-nombre { font-size: 13px; }
.h03-mover .ph-cajon-sub { font-size: 11px; }
.h03-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h03-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
