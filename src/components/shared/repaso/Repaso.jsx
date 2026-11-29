/*
 * ═══════════════════════════════════════════════════════════════════════════
 * REPASAR CON EL VIDEO — el botón que lleva del reto al microvideo de su tema
 *
 * Pedido de Mateo (29-nov-2026): «si no terminé de entender una actividad,
 * que haya un botón de repasar que me mande directamente a un video que me
 * explique ese tema».
 *
 * Cómo funciona:
 *   · El reto que tenga video se envuelve en <ProveedorRepaso video={…}>.
 *     Sin proveedor (o sin video) nada de esto se pinta: una pieza sin video
 *     correspondiente no promete un repaso que no hay.
 *   · El video se abre ENCIMA del reto en un <dialog> modal: el estudiante no
 *     pierde lo que llevaba; cierra y sigue donde iba.
 *   · Tres puertas: <ChipRepasar> (siempre, arriba), <BotonRepasarError>
 *     (debajo de cada retro de error: lo pinta Retro solo) y
 *     <TarjetaRepasar> (en el cierre, con el póster grande).
 *
 * Modern Web Guidance (regla n): `dialog` con showModal(), título h1 con
 * aria-labelledby, cierre con <form method="dialog">, `closedby="any"` como
 * mejora progresiva, scroll contenido con overscroll-behavior en dialog:modal y
 * ::backdrop, y `display` solo en dialog[open].
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { BORDE, CORAL, FONDO, INK, INK_2, SUPERFICIE, SUPERFICIE_2, TINTA_SOBRE_COLOR } from "../../../macro2026/comun/colores-da.js";

const AMARILLO = "#f2c14e";

const ContextoRepaso = createContext(null);

/* El repaso del reto actual, o null si no hay. */
export const useRepaso = () => useContext(ContextoRepaso);

/* 57 → «0:57». */
export const duracionVideo = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

const CSS_REPASO = `
.rep-chip { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 4px 14px 4px 4px; border-radius: 999px; border: 1px solid ${AMARILLO}; background: ${SUPERFICIE_2}; color: ${INK}; font: 700 15px/20px var(--planck-font-sans, system-ui, sans-serif); cursor: pointer; touch-action: manipulation; transition: transform 160ms cubic-bezier(.2,.8,.2,1); }
.rep-chip:active, .rep-error:active, .rep-tarjeta:active { transform: scale(.97); }
.rep-chip:focus-visible, .rep-error:focus-visible, .rep-tarjeta:focus-visible, .rep-cerrar:focus-visible { outline: 3px solid ${AMARILLO}; outline-offset: 2px; }
.rep-mini { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; object-position: 50% 62%; flex: none; background: ${FONDO}; border: 2px solid ${AMARILLO}; }
.rep-play { display: inline-grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: ${AMARILLO}; color: ${TINTA_SOBRE_COLOR}; flex: none; }
.rep-play svg { width: 10px; height: 10px; margin-left: 2px; }

.rep-error { display: flex; align-items: center; gap: 10px; width: 100%; margin-top: 8px; min-height: 52px; padding: 6px 12px 6px 6px; border-radius: 14px; border: 1px dashed ${CORAL}; background: rgba(231,111,81,.08); color: ${INK}; text-align: left; font: 600 14px/19px var(--planck-font-sans, system-ui, sans-serif); cursor: pointer; touch-action: manipulation; transition: transform 160ms cubic-bezier(.2,.8,.2,1); animation: rep-entra 260ms cubic-bezier(.2,.8,.2,1) both; }
.rep-error .rep-mini { width: 40px; height: 40px; }
.rep-error b { display: block; font-size: 15px; }
.rep-error small { color: ${INK_2}; font-size: 13px; }

.rep-tarjeta { display: grid; grid-template-columns: 96px 1fr; gap: 14px; align-items: center; width: 100%; margin-top: 14px; padding: 10px; border-radius: 18px; border: 1px solid ${BORDE}; background: linear-gradient(135deg, ${SUPERFICIE_2}, ${SUPERFICIE}); color: ${INK}; text-align: left; cursor: pointer; touch-action: manipulation; transition: transform 160ms cubic-bezier(.2,.8,.2,1); }
.rep-tarjeta[data-destacada] { border: 2px solid ${AMARILLO}; box-shadow: 0 0 0 4px rgba(242,193,78,.12); }
.rep-tarjeta-poster { position: relative; width: 96px; aspect-ratio: 9 / 16; border-radius: 12px; overflow: hidden; background: ${FONDO}; }
.rep-tarjeta-poster img { width: 100%; height: 100%; object-fit: cover; display: block; }
.rep-tarjeta-poster .rep-play { position: absolute; left: 50%; top: 50%; width: 40px; height: 40px; transform: translate(-50%, -50%); box-shadow: 0 4px 14px rgba(0,0,0,.45); }
.rep-tarjeta-poster .rep-play svg { width: 16px; height: 16px; }
.rep-etq { font: 700 11px/14px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .08em; color: ${AMARILLO}; text-transform: uppercase; }
.rep-tarjeta-titulo { display: block; margin: 4px 0; font: 800 18px/23px var(--planck-font-sans, system-ui, sans-serif); }
.rep-tarjeta-pie { color: ${INK_2}; font-size: 14px; }

dialog.rep-hoja { width: min(440px, calc(100vw - 16px)); max-width: none; max-height: calc(100vh - 16px); padding: 0; border: 1px solid ${BORDE}; border-radius: 22px; background: ${SUPERFICIE}; color: ${INK}; overflow: auto; }
dialog.rep-hoja:modal { overscroll-behavior: contain; }
dialog.rep-hoja::backdrop { background: rgba(6,12,22,.78); overflow: hidden; overscroll-behavior: contain; }
dialog.rep-hoja[open] { display: block; animation: rep-sube 280ms cubic-bezier(.2,.8,.2,1) both; }
.rep-hoja-cabeza { display: flex; align-items: center; gap: 10px; padding: 12px 12px 8px 16px; }
.rep-hoja-cabeza h1 { flex: 1; margin: 2px 0 0; font: 800 18px/23px var(--planck-font-sans, system-ui, sans-serif); }
.rep-cerrar { min-width: 44px; min-height: 44px; border-radius: 999px; border: 1px solid ${BORDE}; background: ${SUPERFICIE_2}; color: ${INK}; font: 700 20px/1 system-ui, sans-serif; cursor: pointer; }
.rep-video { display: block; width: auto; max-width: 100%; height: min(70vh, 640px); aspect-ratio: 9 / 16; margin: 0 auto; border-radius: 14px; background: ${FONDO}; }
.rep-hoja-pie { display: grid; gap: 10px; padding: 12px 16px 16px; }
.rep-hoja-pie details { font-size: 14px; color: ${INK_2}; }
.rep-hoja-pie summary { cursor: pointer; min-height: 32px; color: ${INK}; }
.rep-hoja-pie p { margin: 6px 0 0; line-height: 1.5; }
.rep-volver { min-height: 48px; border-radius: 999px; border: 0; background: ${INK}; color: ${TINTA_SOBRE_COLOR}; font: 800 16px/20px var(--planck-font-sans, system-ui, sans-serif); cursor: pointer; width: 100%; }

@media (max-width: 480px) {
  dialog.rep-hoja { width: 100vw; max-height: 100vh; margin: auto 0 0; border-radius: 22px 22px 0 0; border-bottom: 0; }
  .rep-video { height: min(62vh, 560px); }
}
@keyframes rep-entra { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@keyframes rep-sube { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .rep-error, dialog.rep-hoja[open] { animation: none; }
  .rep-chip, .rep-error, .rep-tarjeta { transition: none; }
}
`;

function Play() {
  return (
    <span className="rep-play" aria-hidden="true">
      <svg viewBox="0 0 10 12"><path d="M0 0 L10 6 L0 12 Z" fill="currentColor" /></svg>
    </span>
  );
}

/* La hoja con el video: <dialog> modal encima del reto. */
function HojaRepaso({ video, abierta, onCerrar }) {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const idTitulo = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (abierta && !d.open) {
      d.showModal();
      const v = videoRef.current;
      if (v) { v.currentTime = 0; v.play?.()?.catch?.(() => {}); }
    } else if (!abierta && d.open) d.close();
  }, [abierta]);

  /* Esc, gesto atrás, clic fuera o el botón: todo pasa por «close». */
  useEffect(() => {
    const d = ref.current;
    if (!d) return undefined;
    const alCerrar = () => { videoRef.current?.pause?.(); onCerrar(); };
    d.addEventListener("close", alCerrar);
    /* closedby="any" donde no existe: cerrar al tocar el fondo (guía `dialog`). */
    let fuera = false;
    const esFuera = (e) => {
      const r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const abajo = (e) => { fuera = esFuera(e); };
    const arriba = (e) => { if (fuera && esFuera(e)) d.close(); };
    const sinClosedBy = typeof HTMLDialogElement !== "undefined" && !("closedBy" in HTMLDialogElement.prototype);
    if (sinClosedBy) { d.addEventListener("pointerdown", abajo); d.addEventListener("pointerup", arriba); }
    return () => {
      d.removeEventListener("close", alCerrar);
      if (sinClosedBy) { d.removeEventListener("pointerdown", abajo); d.removeEventListener("pointerup", arriba); }
    };
  }, [onCerrar]);

  return (
    <dialog ref={ref} className="rep-hoja" aria-labelledby={idTitulo} closedby="any" data-hoja-repaso>
      <div className="rep-hoja-cabeza">
        <div style={{ flex: 1 }}>
          <span className="rep-etq">Repaso · {duracionVideo(video.segundos)}</span>
          <h1 id={idTitulo}>{video.titulo}</h1>
        </div>
        <form method="dialog"><button className="rep-cerrar" aria-label="Cerrar el video">×</button></form>
      </div>
      <video
        ref={videoRef}
        className="rep-video"
        controls
        playsInline
        preload="none"
        width={360}
        height={640}
        poster={video.poster}
        aria-label={`Microvideo: ${video.titulo} (${video.segundos} segundos, con subtítulos)`}
        data-video-repaso
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <div className="rep-hoja-pie">
        {video.transcripcion?.length > 0 && (
          <details data-transcripcion>
            <summary>Leer lo que dice el video</summary>
            {video.transcripcion.map((t, k) => <p key={k}>{t}</p>)}
          </details>
        )}
        <form method="dialog"><button className="rep-volver" autoFocus data-volver-reto>Volver al reto</button></form>
      </div>
    </dialog>
  );
}

/*
 * Envuelve un reto. `video`: { titulo, segundos, src, poster, transcripcion }.
 * `onAbrir(origen)` (opcional) avisa de dónde se abrió: "chip" | "error" | "final".
 */
export function ProveedorRepaso({ video, onAbrir = null, children }) {
  const [abierta, setAbierta] = useState(false);
  const abrir = useCallback((origen) => { setAbierta(true); onAbrir?.(origen); }, [onAbrir]);
  const cerrar = useCallback(() => setAbierta(false), []);
  const valor = useMemo(() => (video ? { video, abrir } : null), [video, abrir]);
  if (!video) return children;
  return (
    <ContextoRepaso.Provider value={valor}>
      <style>{CSS_REPASO}</style>
      {children}
      <HojaRepaso video={video} abierta={abierta} onCerrar={cerrar} />
    </ContextoRepaso.Provider>
  );
}

/* Arriba del reto, siempre a mano. */
export function ChipRepasar() {
  const r = useRepaso();
  if (!r) return null;
  return (
    <button type="button" className="rep-chip" onClick={() => r.abrir("chip")} data-repasar="chip" aria-label={`Repasar con el video «${r.video.titulo}»`}>
      <img className="rep-mini" src={r.video.poster} alt="" width={36} height={36} loading="lazy" decoding="async" />
      Repasar
      <Play />
    </button>
  );
}

/* Debajo de una retro de error (la pinta Retro cuando estado = «mal»). */
export function BotonRepasarError() {
  const r = useRepaso();
  if (!r) return null;
  return (
    <button type="button" className="rep-error" onClick={() => r.abrir("error")} data-repasar="error">
      <img className="rep-mini" src={r.video.poster} alt="" width={40} height={40} loading="lazy" decoding="async" />
      <span style={{ flex: 1 }}>
        <b>¿No te quedó claro? Repasa el video</b>
        <small>{r.video.titulo} · {duracionVideo(r.video.segundos)}</small>
      </span>
      <Play />
    </button>
  );
}

/* En el cierre del reto: el póster grande. Destacada si no fue 100 %. */
export function TarjetaRepasar({ pct = null }) {
  const r = useRepaso();
  if (!r) return null;
  const destacada = pct !== null && pct < 100;
  return (
    <button type="button" className="rep-tarjeta" onClick={() => r.abrir("final")} data-repasar="final" {...(destacada ? { "data-destacada": "" } : {})}>
      <span className="rep-tarjeta-poster">
        <img src={r.video.poster} alt="" loading="lazy" decoding="async" width={96} height={171} />
        <Play />
      </span>
      <span>
        <span className="rep-etq">{destacada ? "¿Algo no cerró? Repásalo" : "Repaso en video"}</span>
        <span className="rep-tarjeta-titulo">{r.video.titulo}</span>
        <span className="rep-tarjeta-pie">Ver el video · {duracionVideo(r.video.segundos)}</span>
      </span>
    </button>
  );
}
