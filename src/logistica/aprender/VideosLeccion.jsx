/*
 * LOGÍSTICA · LOS MICROVIDEOS QUE ABREN UNA LECCIÓN DE APRENDER
 *
 * Arriba de la lección interactiva, el video del tema (9:16, subtítulos
 * quemados) con su transcripción y, de último, la línea discreta de la fuente.
 * Si la lección tiene varios videos (p. ej. los cuatro planes), una fila de
 * episodios deja elegir cuál ver; al terminar uno, se ofrece el siguiente.
 *
 * Técnica (regla 6, Baseline amplio): <video> nativo con preload="metadata",
 * botones reales con aria-pressed, <details> para la transcripción.
 */
import { useState } from "react";
import { VIDEOS_LOG, videosDe } from "../microvideos.js";
import Fuente from "../../fuentes/Fuente.jsx";
import { BORDE, INK, INK_2, SUPERFICIE_2, TINTA_SOBRE_COLOR } from "../../macro2026/comun/colores-da.js";

const CSS = `
.lgv { display: grid; justify-items: center; gap: 10px; }
.lgv-etq { justify-self: start; margin: 0; font: 600 12px/16px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .1em; color: var(--lgt-acento, #f2c14e); }
.lgv-video { width: 100%; max-width: 320px; margin: 0; }
.lgv-video video { width: 100%; height: auto; border-radius: 14px; background: #1b2230; display: block; }
.lgv-video figcaption { font-size: 13px; margin-top: 6px; color: ${INK}; }
.lgv-video details { font-size: 13px; margin-top: 4px; color: ${INK_2}; }
.lgv-video summary { cursor: pointer; min-height: 24px; padding: 2px 0; }
.lgv-video details p { margin: 6px 0 0; line-height: 1.5; }
.lgv-epis { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; width: 100%; }
.lgv .lgv-epi { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; max-width: 100%; padding: 6px 12px; border-radius: 999px; border: 1px solid ${BORDE}; background: ${SUPERFICIE_2}; color: ${INK}; font: 600 13px/17px var(--planck-font-sans, system-ui, sans-serif); text-align: left; cursor: pointer; touch-action: manipulation; overflow-wrap: anywhere; }
.lgv .lgv-epi[aria-pressed="true"] { background: var(--lgt-acento, #f2c14e); border-color: transparent; color: ${TINTA_SOBRE_COLOR}; }
.lgv .lgv-epi:focus-visible { outline: 2px solid ${INK}; outline-offset: 2px; }
.lgv-num { font: 700 12px/16px var(--planck-font-mono, ui-monospace, monospace); opacity: .8; }
`;

export default function VideosLeccion({ aprenderId }) {
  const ids = videosDe(aprenderId);
  const [k, setK] = useState(0);
  if (!ids.length) return null;
  const actual = Math.min(k, ids.length - 1);
  const id = ids[actual];
  const v = VIDEOS_LOG[id];
  const hay = ids.length > 1;
  return (
    <section className="da26-tarjeta lgv" data-videos-leccion={aprenderId} aria-label="Microvideo de la lección">
      <style>{CSS}</style>
      <p className="lgv-etq">{hay ? `VIDEOS · ${actual + 1} DE ${ids.length}` : "VIDEO"}</p>
      <figure className="lgv-video" data-microvideo={id}>
        <video
          key={id}
          controls
          playsInline
          preload="metadata"
          width={360}
          height={640}
          poster={v.poster}
          onEnded={hay && actual < ids.length - 1 ? () => setK(actual + 1) : undefined}
          aria-label={`Microvideo: ${v.titulo} (${v.segundos} segundos, con subtítulos)`}
        >
          <source src={v.src} type="video/mp4" />
        </video>
        <figcaption><b>{v.titulo}</b> <span style={{ whiteSpace: "nowrap" }}>· {v.segundos} s</span></figcaption>
        <details data-transcripcion>
          <summary>Leer lo que dice el video</summary>
          {v.transcripcion.map((t, j) => <p key={j}>{t}</p>)}
        </details>
        <Fuente cita={v.fuente} />
      </figure>
      {hay && (
        <div className="lgv-epis" role="group" aria-label="Elegir video">
          {ids.map((vid, j) => (
            <button key={vid} type="button" className="lgv-epi" aria-pressed={j === actual ? "true" : "false"} onClick={() => setK(j)} data-episodio={vid}>
              <span className="lgv-num">{j + 1}</span>{VIDEOS_LOG[vid].titulo}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
