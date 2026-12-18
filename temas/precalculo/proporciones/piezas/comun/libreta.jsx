/*
 * PROPORCIONES · LA LIBRETA DEL PASANTE — el «encuentra el error» de T7 (h05 y h08).
 * Matemática fuera del cuento: las páginas, la portada y las pistas entran por props.
 */
import { useState } from "react";
import BarraAccion from "../../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../../src/mate/Formula.jsx";
import { BotonSeguir, Conejo, CSS_EA, CSS_OF, CSS_PR, Escena, Gato, Portada, PreguntaNumero, Progreso, RetroOF, barajar, useRonda } from "./delegacion.jsx";

export const CSS_LIB = `
.h05-libreta { position: relative; padding: 12px 12px 12px 34px; border-radius: 12px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35);
  background-image: linear-gradient(90deg, transparent 24px, #e7a6a6 24px 26px, transparent 26px), repeating-linear-gradient(#F6F1E7 0 39px, #dfe6f2 39px 40px); }
.h05-enun { margin: 0 0 8px; font: 600 15.5px/1.4 Geist, Inter, sans-serif; color: #2a2f38; }
.h05-linea { display: block; width: 100%; min-height: 50px; margin: 4px 0; padding: 8px 10px; border-radius: 10px; border: 2px solid transparent; background: rgba(255,255,255,.55);
  text-align: left; cursor: pointer; touch-action: manipulation; font: 600 17px/1.3 "Geist Mono", ui-monospace, monospace; color: #1c2a5c; }
.h05-linea:focus-visible { outline: 3px solid #6F86FF; }
.h05-linea[data-marca="mala"] { border-color: #F28B6A; background: rgba(242,139,106,.14); }
.h05-linea[data-marca="mala"]::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.h05-linea[data-marca="bien"] { border-color: #4FC2B2; }
.h05-linea[data-marca="bien"]::before { content: "✓ "; color: #1f7f72; font-weight: 800; }
.h05-linea:disabled { cursor: default; }
.h05-buena { margin: 6px 0 0; padding: 6px 10px; border-radius: 8px; border: 2px solid #1f7f72; color: #1f7f72; font: 700 16px/1.3 "Geist Mono", monospace; background: rgba(79,194,178,.12); }
`;

const NO_ERROR = "no-error";

/*
 * La libreta del pasante: tocar la PRIMERA línea mala (o «No hay error»), escribir el
 * número bueno y ver la comprobación del gato. El cuento entra por props:
 *   paginas: [{ id, titulo, objeto, enunciado, lineas, mala (índice o null), pedida, porLinea, bien, prueba (tex), tipicos }]
 *   portada: { contexto, reto, objetos: [izq, der] } · pistaNoError: retro si dice «No hay error» y sí lo hay.
 * Orden: la primera página fija, las del medio al azar, la última fija.
 */
export function LibretaError({ id, paginas, portada, pistaNoError, papel, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [paginas[0], ...barajar(paginas.slice(1, -1)), paginas[paginas.length - 1]]);
  const ronda = useRonda(orden.length, terminar);
  const [hallada, setHallada] = useState(false);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_LIB} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: portada.objetos[0], alto: 84 }} mascota={<Conejo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: portada.objetos[1], alto: 88 }} alto={210} />}
        papel={papel} contexto={portada.contexto} reto={portada.reto} />
    );
  }

  const pg = orden[ronda.paso];
  const escribir = hallada && pg.mala !== null && !ronda.resuelto;

  function tocar(k) {
    if (hallada || ronda.resuelto) return;
    if (k === pg.mala) { setMarcas((m) => ({ ...m, [k]: "mala" })); setHallada(true); setRetro({ estado: "bien", texto: pg.porLinea[k] }); return; }
    if (k === NO_ERROR) {
      if (pg.mala === null) { setMarcas(Object.fromEntries(pg.lineas.map((_, i) => [i, "bien"]))); setHallada(true); setRetro({ estado: "bien", texto: "Correcto: esta página no tiene error." }); ronda.anotar(pg.id, fallos === 0, "no hay error"); return; }
      setFallos((f) => f + 1); onFallo?.({ item: pg.id }); setRetro({ estado: "mal", texto: pistaNoError }); return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: pg.id });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: pg.porLinea[k] });
  }
  function seguir() { setHallada(false); setMarcas({}); setFallos(0); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_LIB}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <Escena mascota={<Conejo tamano={116} animo={hallada && pg.mala !== null ? "triste" : "tranquila"} style={{ flex: "none" }} />} der={{ id: pg.objeto ?? "libreta-anillada", alto: 62, abajo: 24 }} alto={140} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Página {ronda.paso + 1} · {pg.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>La libreta del pasante (cifras inventadas).</p>
        </div>
      </Escena>
      <div className="h05-libreta of-cae" key={pg.id} data-escena>
        <p className="h05-enun">{pg.enunciado}</p>
        {pg.lineas.map((l, k) => (
          <button key={k} type="button" className="h05-linea" data-linea={k} data-marca={marcas[k]} disabled={hallada || ronda.resuelto} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}: ${l}`}>{l}</button>
        ))}
        {ronda.resuelto && pg.mala !== null && <p className="h05-buena of-cae">Bien: {String(pg.pedida).replace(".", ",")}</p>}
      </div>
      {!hallada && <h2 className="of-consigna">Toca la primera línea con error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {escribir && (
        <>
          <h2 className="of-consigna">¿Cuál es la respuesta correcta?</h2>
          <PreguntaNumero key={"q" + pg.id} pedida={pg.pedida} tipicos={pg.tipicos} retroBien={pg.bien} etiqueta="La respuesta correcta"
            onResuelta={({ ok, respuesta }) => ronda.anotar(pg.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: pg.id })} />
        </>
      )}
      {ronda.resuelto && (
        <div className="ea-comprueba of-cae" data-comprueba>
          <Gato tamano={74} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato comprueba</p>
            <div style={{ fontSize: 18 }}>{partirEnIgual(pg.prueba).map((t, i) => <div key={i} style={{ whiteSpace: "nowrap" }}><Formula tex={t} /></div>)}</div>
          </div>
        </div>
      )}
      {!hallada && !ronda.resuelto && (
        <BarraAccion><button type="button" className="of-boton" onClick={() => tocar(NO_ERROR)} data-no-error>No hay error en esta página</button></BarraAccion>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

/* Una cuenta con dos «=» se parte a propósito antes del último, para que KaTeX no la corte a 320. */
function partirEnIgual(tex) {
  const n = (tex.match(/=/g) || []).length;
  if (n < 2) return [tex];
  const i = tex.lastIndexOf("=");
  return [tex.slice(0, i).trim(), tex.slice(i).trim()];
}
