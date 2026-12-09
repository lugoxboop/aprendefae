/*
 * EL PANEL DE «¿TE PERDISTE?» (Célula A, 9-dic-2026).
 *
 * Un <dialog> modal nativo (guía Modern Web Guidance «dialog»): el navegador
 * pone la pieza de atrás inerte, encierra el foco, cierra con Esc o el gesto
 * de atrás y devuelve el foco al botón. La pieza NO se desmonta: el estudiante
 * vuelve exactamente a donde estaba.
 *
 * Tres caminos, como pidió Mateo, y uno más:
 *   1. Ver el Aprender del concepto (la ficha corta, y si existe, el completo
 *      en otra pestaña para no perder la pieza).
 *   2. Ver el video, solo si el concepto tiene uno.
 *   3. Ir a las bases: la cadena de prerrequisitos y un botón directo a la que
 *      falta.
 *   +  Preguntarle a su mascota tutora (Bruno), con la pregunta ya escrita.
 *
 * Todo queda registrado para el panel docente (registro.js) y nada toca FP.
 *
 * ALTO FIJO: el panel mide lo mismo en las tres pantallas, para que cambiar
 * de una a otra no dé tirones (lección del 3-dic: lo que cambia por un toque
 * lleva alto fijo). Cada pantalla nueva vuelve su contenido arriba.
 */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { BookOpen, PlayCircle, Footprints, MessageCircle, ChevronRight, ChevronLeft, X, Check, ExternalLink, MapPin } from "lucide-react";
import Formula from "../mate/Formula.jsx";
import VideoYouTube from "../components/shared/VideoYouTube.jsx";
import { MATERIAS_BASE } from "./mapa.js";
import { concepto as buscar, cadena, basePendiente } from "./grafo.js";
import { estaRepasada, marcarRepasada, registrarAyuda } from "./registro.js";
import { aprenderDeConcepto, videoDeConcepto } from "../materias/registro.js";

const AMBAR = "#E9C46A";
const TEAL = "#2A9D8F";
const TEAL_CLARO = "#7FD3C8";
const BLANCO = "#F8F9FA";
const SUAVE = "#B9C6D8";
const CURVA = "cubic-bezier(.3,.9,.4,1)";

const CSS = `
.fae-pp { margin: auto auto 0; padding: 0; border: 0; width: 100%; max-width: 100%;
  height: min(86vh, 640px); height: min(86dvh, 640px); max-height: none;
  border-radius: 22px 22px 0 0; background: #13243D; color: ${BLANCO};
  font-family: Inter, sans-serif; box-shadow: 0 -18px 60px rgba(0,0,0,0.5);
  border-top: 1px solid rgba(203,220,242,0.16); overflow: hidden; }
.fae-pp[open] { display: flex; flex-direction: column; animation: fae-pp-sube 300ms ${CURVA}; }
.fae-pp[data-cerrando="1"] { animation: fae-pp-baja 200ms ease-in forwards; }
.fae-pp[data-cerrando="1"]::backdrop { animation: fae-pp-velo 200ms ease-in reverse forwards; }
.fae-pp:modal { overscroll-behavior: contain; }
.fae-pp::backdrop { background: rgba(5,12,24,0.66); overflow: hidden; overscroll-behavior: contain; animation: fae-pp-velo 280ms ${CURVA}; }
@keyframes fae-pp-sube { from { transform: translateY(100%); } to { transform: none; } }
@keyframes fae-pp-baja { from { transform: none; } to { transform: translateY(100%); } }
@keyframes fae-pp-aparece { from { transform: translateY(16px); opacity: 0; } to { transform: none; opacity: 1; } }
@keyframes fae-pp-desaparece { from { opacity: 1; } to { transform: translateY(16px); opacity: 0; } }
@keyframes fae-pp-velo { from { opacity: 0; } to { opacity: 1; } }
@media (min-width: 640px) {
  .fae-pp { margin: auto; width: 440px; height: min(86vh, 620px); border-radius: 22px; border: 1px solid rgba(203,220,242,0.16); }
  .fae-pp[open] { animation-name: fae-pp-aparece; }
  .fae-pp[data-cerrando="1"] { animation-name: fae-pp-desaparece; }
}
@media (prefers-reduced-motion: reduce) { .fae-pp[open], .fae-pp::backdrop, .fae-pp[data-cerrando="1"], .fae-pp[data-cerrando="1"]::backdrop { animation: none; } }

.fae-pp-cab { flex: none; display: flex; align-items: center; gap: 8px; padding: 12px 12px 8px 16px; min-height: 56px; }
.fae-pp-cab-txt { flex: 1; min-width: 0; font: 800 10.5px/1.2 Sora, sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: ${AMBAR}; }
.fae-pp-icono { flex: none; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 999px; border: 0; background: rgba(255,255,255,0.06); color: ${BLANCO}; cursor: pointer; }
.fae-pp-icono:hover { background: rgba(255,255,255,0.11); }
.fae-pp-icono:focus-visible, .fae-pp-op:focus-visible, .fae-pp-cta:focus-visible, .fae-pp-paso:focus-visible, .fae-pp-enlace:focus-visible { outline: 3px solid ${AMBAR}; outline-offset: 2px; }

.fae-pp-cuerpo { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 4px 16px 16px; }
/* Cuando queda contenido abajo, el borde se desvanece: se nota que sigue (verificador, 9-dic). */
.fae-pp-cuerpo[data-sigue="1"] { -webkit-mask-image: linear-gradient(to bottom, #000 calc(100% - 56px), transparent); mask-image: linear-gradient(to bottom, #000 calc(100% - 56px), transparent); }
.fae-pp-medio { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column; }
.fae-pp-titulo { margin: 0; font: 700 22px/1.2 Sora, sans-serif; letter-spacing: -0.01em; overflow-wrap: anywhere; text-wrap: balance; }
.fae-pp-sub { margin: 8px 0 0; font-size: 14px; line-height: 1.45; color: ${SUAVE}; }

.fae-pp-ops { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 10px; }
.fae-pp-op { width: 100%; min-height: 64px; display: flex; align-items: center; gap: 12px; padding: 10px 12px 10px 12px; text-align: left;
  border-radius: 16px; border: 1px solid rgba(203,220,242,0.14); background: rgba(255,255,255,0.04); color: ${BLANCO}; cursor: pointer;
  font: inherit; transition: background-color 160ms, border-color 160ms; }
.fae-pp-op:hover { background: rgba(255,255,255,0.08); border-color: rgba(203,220,242,0.28); }
.fae-pp-op-ico { flex: none; width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; }
.fae-pp-op-txt { flex: 1; min-width: 0; }
.fae-pp-op-t { display: block; font: 700 15px/1.25 Sora, sans-serif; }
.fae-pp-op-d { display: block; margin-top: 3px; font-size: 13px; line-height: 1.35; color: ${SUAVE}; overflow-wrap: anywhere; }
.fae-pp-op--suave { min-height: 52px; background: transparent; }
.fae-pp-op > svg:last-child { flex: none; color: ${SUAVE}; }

.fae-pp-idea { margin: 14px 0 0; font-size: 16px; line-height: 1.55; }
.fae-pp-ejemplo { margin-top: 12px; padding: 12px 10px; border-radius: 14px; background: ${BLANCO}; color: #1D3557; font-size: 17px; }
.fae-pp-chip { display: inline-flex; align-items: center; gap: 6px; margin-top: 10px; padding: 4px 10px; border-radius: 999px; font: 700 12px/1.4 Inter, sans-serif; background: rgba(233,196,106,0.14); color: ${AMBAR}; }

.fae-pp-pie { flex: none; padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px)); border-top: 1px solid rgba(203,220,242,0.1); background: #13243D; }
.fae-pp-cta { width: 100%; min-height: 52px; border: 0; border-radius: 14px; background: ${AMBAR}; color: #1D3557; cursor: pointer;
  font: 800 15px/1.2 Sora, sans-serif; display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 0 16px; text-align: center; }
.fae-pp-cta:active { transform: scale(0.98); }
.fae-pp-nota { margin: 0; font-size: 12.5px; line-height: 1.4; color: ${SUAVE}; text-align: center; }
.fae-pp-enlace { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; margin-top: 8px; color: ${TEAL_CLARO}; font-weight: 700; font-size: 14px; text-decoration: none; }

.fae-pp-cadena { list-style: none; margin: 16px 0 0; padding: 0; position: relative; }
.fae-pp-cadena li { position: relative; padding-left: 0; }
.fae-pp-cadena li + li { margin-top: 8px; }
.fae-pp-cadena li:not(:last-child)::after { content: ""; position: absolute; left: 27px; top: 50px; bottom: -10px; width: 2px; background: rgba(203,220,242,0.18); }
.fae-pp-paso { width: 100%; min-height: 56px; display: flex; align-items: center; gap: 12px; padding: 8px 10px 8px 12px; border-radius: 14px;
  border: 1px solid transparent; background: transparent; color: ${BLANCO}; cursor: pointer; font: inherit; text-align: left; }
.fae-pp-paso:hover { background: rgba(255,255,255,0.05); }
.fae-pp-paso--falta { border-color: rgba(233,196,106,0.5); background: rgba(233,196,106,0.07); }
.fae-pp-paso--aqui { border-color: rgba(203,220,242,0.2); cursor: default; }
.fae-pp-bola { flex: none; position: relative; z-index: 1; width: 32px; height: 32px; border-radius: 999px; display: grid; place-items: center; font: 800 13px/1 Sora, sans-serif; }
.fae-pp-paso-n { flex: 1; min-width: 0; font-weight: 600; font-size: 15px; line-height: 1.3; overflow-wrap: anywhere; }
.fae-pp-paso-e { flex: none; font: 700 11.5px/1.2 Inter, sans-serif; }
`;

/* Click fuera para cerrar donde no hay closedby (Safari). Guía «dialog», fallback. */
function cierreFueraSinClosedby(dialog, cerrar) {
  if (!dialog || typeof HTMLDialogElement === "undefined" || "closedBy" in HTMLDialogElement.prototype) return () => {};
  const fuera = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pulsoFuera = false;
  const abajo = (e) => { pulsoFuera = fuera(e); };
  const arriba = (e) => { if (pulsoFuera && fuera(e)) cerrar(); };
  dialog.addEventListener("pointerdown", abajo);
  dialog.addEventListener("pointerup", arriba);
  return () => { dialog.removeEventListener("pointerdown", abajo); dialog.removeEventListener("pointerup", arriba); };
}

function hrefDe(aprender) {
  if (!aprender?.vista) return null;
  return `#/${[aprender.vista, aprender.modo, aprender.extra].filter(Boolean).map((x) => encodeURIComponent(x).replace(/%2E/g, ".")).join("/")}`;
}

function Opcion({ icono: Icono, color, titulo, detalle, onClick, suave = false }) {
  return (
    <li>
      <button type="button" className={`fae-pp-op ${suave ? "fae-pp-op--suave" : ""}`} onClick={onClick}>
        <span className="fae-pp-op-ico" style={{ background: `${color}22`, color }}><Icono size={22} strokeWidth={2.2} aria-hidden="true" /></span>
        <span className="fae-pp-op-txt">
          <span className="fae-pp-op-t">{titulo}</span>
          {detalle && <span className="fae-pp-op-d">{detalle}</span>}
        </span>
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </li>
  );
}

/*
 * `inicial` permite abrir directo en una pantalla: el diagnóstico abre la
 * ficha de la base sugerida ({ tipo: "ficha", id, sugerida: true }).
 */
export default function PanelTePerdiste({ conceptoId, pieza = null, onCerrar, inicial = null }) {
  const dialogo = useRef(null);
  const quieto = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  /* Salida animada: la hoja baja y luego se cierra de verdad (el navegador devuelve el foco al botón). */
  function cerrarAnimado() {
    const d = dialogo.current;
    if (!d?.open || d.dataset.cerrando === "1") return;
    if (quieto()) { d.close(); return; }
    d.dataset.cerrando = "1";
    setCerrando(true);
    window.setTimeout(() => d.close(), 200);
  }
  const cuerpo = useRef(null);
  const [pila, setPila] = useState(() => [inicial ?? { tipo: "inicio" }]);
  const [, setVersion] = useState(0);
  const [, setCerrando] = useState(false);
  const [sigue, setSigue] = useState(false);
  const nodo = buscar(conceptoId);
  const pantalla = pila[pila.length - 1];
  const materia = pieza?.materia ?? nodo?.materia ?? null;
  const reg = (accion, extra = {}) => registrarAyuda({ concepto: conceptoId, accion, pieza: pieza?.pieza ?? null, materia, ...extra });

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return undefined;
    if (!d.open) d.showModal?.();
    const alCerrar = () => onCerrar?.();
    /* Esc, atrás o tocar fuera: se anima la salida y luego se cierra. */
    const alCancelar = (e) => { e.preventDefault(); cerrarAnimado(); };
    d.addEventListener("close", alCerrar);
    d.addEventListener("cancel", alCancelar);
    const quitar = cierreFueraSinClosedby(d, () => cerrarAnimado());
    return () => { d.removeEventListener("close", alCerrar); d.removeEventListener("cancel", alCancelar); quitar(); };
  }, [onCerrar]);

  /* Cada pantalla empieza arriba (lección del 2-dic: lo que cambia por estado no vuelve arriba solo). */
  const medir = () => {
    const c = cuerpo.current;
    if (c) setSigue(c.scrollHeight - c.clientHeight - c.scrollTop > 8);
  };
  useLayoutEffect(() => { cuerpo.current?.scrollTo?.(0, 0); medir(); }, [pila.length, pantalla.tipo, pantalla.id]);

  if (!nodo) return null;

  const ir = (p) => setPila((s) => [...s, p]);
  const atras = () => setPila((s) => (s.length > 1 ? s.slice(0, -1) : s));
  const cerrar = () => cerrarAnimado();

  /* El video: el del mapa, o el primer video de la plantilla con ese concepto. */
  const pzVideo = videoDeConcepto(conceptoId);
  const video = nodo.video ?? (pzVideo?.formato === "youtube" ? { youtube: pzVideo.youtube } : pzVideo ? { url: pzVideo.url } : null);
  const bases = cadena(conceptoId);
  const falta = basePendiente(conceptoId, (id) => estaRepasada(id));
  const nodoFalta = falta ? buscar(falta) : null;

  const preguntarABruno = () => {
    reg("bruno");
    const mensaje = `¿Me explicas «${nodo.nombre}» con un ejemplo?`;
    cerrarAnimado();
    /* Primero baja la hoja; después se abre el chat (sin corte entre los dos). */
    window.setTimeout(() => window.dispatchEvent(new CustomEvent("fae:bruno-abrir", { detail: { mensaje } })), quieto() ? 0 : 220);
  };

  let titulo = "¿Te perdiste?";
  let contenido = null;
  let pie = <p className="fae-pp-nota">Tu progreso sigue aquí. Usar esto no te quita FP.</p>;

  if (pantalla.tipo === "inicio") {
    contenido = (
      <>
        <h1 id="fae-pp-titulo" className="fae-pp-titulo">{nodo.nombre}</h1>
        <p className="fae-pp-sub">Elige cómo quieres retomarlo.</p>
        <ul className="fae-pp-ops">
          <Opcion icono={BookOpen} color={TEAL_CLARO} titulo="Ver el Aprender" detalle={`Repaso de ${nodo.ficha?.minutos ?? 2} min con un ejemplo`}
            onClick={() => { reg("aprender", { detalle: nodo.id }); ir({ tipo: "ficha", id: nodo.id }); }} />
          {video && (
            <Opcion icono={PlayCircle} color="#F4A261" titulo="Ver el video" detalle="El video corto de este concepto"
              onClick={() => { reg("video"); ir({ tipo: "video" }); }} />
          )}
          <Opcion icono={Footprints} color={AMBAR} titulo="Ir a las bases"
            detalle={bases.length === 0 ? "Esta ya es una base: no tiene otras debajo" : nodoFalta ? `Te falta: ${nodoFalta.nombre}` : "Ya repasaste todas sus bases"}
            onClick={() => { reg("bases"); ir({ tipo: "bases" }); }} />
          <Opcion icono={MessageCircle} color={SUAVE} titulo="Preguntarle a tu mascota" detalle="Te lo explica con otras palabras" onClick={preguntarABruno} suave />
        </ul>
      </>
    );
  } else if (pantalla.tipo === "ficha") {
    const f = buscar(pantalla.id) ?? nodo;
    /* El Aprender completo: el del mapa, o la primera pieza Aprender de la plantilla con ese concepto (si no es la que está abierta). */
    const destino = f.aprender ?? aprenderDeConcepto(f.id);
    const href = destino && !(pieza?.pieza && String(destino.extra ?? "").endsWith(`.${pieza.pieza}`)) ? hrefDe(destino) : null;
    const yaRepasada = estaRepasada(f.id);
    titulo = pantalla.sugerida ? "Un repaso rápido" : f.id === nodo.id ? "Aprender" : "Base";
    contenido = (
      <>
        <h1 id="fae-pp-titulo" className="fae-pp-titulo">
          {pantalla.sugerida ? `¿Repasamos ${f.nombre.charAt(0).toLowerCase()}${f.nombre.slice(1)}?` : f.nombre}
        </h1>
        <span className="fae-pp-chip">{MATERIAS_BASE[f.materia]?.nombre} · {f.ficha?.minutos ?? 2} min</span>
        <p className="fae-pp-idea">{f.ficha?.idea}</p>
        {(f.ficha?.ejemplos ?? []).map((tex) => (
          <div key={tex} className="fae-pp-ejemplo"><Formula tex={tex} bloque /></div>
        ))}
        {href && (
          <a className="fae-pp-enlace" href={href} target="_blank" rel="noopener">
            Abrir el Aprender completo <ExternalLink size={16} aria-hidden="true" />
          </a>
        )}
      </>
    );
    pie = (
      <button type="button" className="fae-pp-cta" onClick={() => {
        marcarRepasada(f.id);
        reg(pantalla.sugerida ? "sugerencia-aceptada" : "repasada", { detalle: f.id });
        setVersion((v) => v + 1);
        if (pila.length > 1) atras(); else cerrar();
      }}>
        <Check size={20} strokeWidth={2.6} aria-hidden="true" /> {yaRepasada ? "Listo, sigo" : "Listo, ya lo repasé"}
      </button>
    );
  } else if (pantalla.tipo === "bases") {
    titulo = "Las bases";
    contenido = (
      <>
        <h1 id="fae-pp-titulo" className="fae-pp-titulo">Lo que necesitas para {nodo.nombre.charAt(0).toLowerCase()}{nodo.nombre.slice(1)}</h1>
        <p className="fae-pp-sub">De la más básica a la tuya. Toca una para repasarla.</p>
        <ol className="fae-pp-cadena">
          {bases.map((id, i) => {
            const b = buscar(id);
            const ok = estaRepasada(id);
            const esFalta = id === falta;
            return (
              <li key={id}>
                <button type="button" className={`fae-pp-paso ${esFalta ? "fae-pp-paso--falta" : ""}`} onClick={() => { reg("aprender", { detalle: id }); ir({ tipo: "ficha", id }); }}>
                  <span className="fae-pp-bola" style={ok ? { background: TEAL, color: BLANCO } : { background: "#13243D", color: esFalta ? AMBAR : SUAVE, border: `2px solid ${esFalta ? AMBAR : "rgba(203,220,242,0.35)"}` }}>
                    {ok ? <Check size={16} strokeWidth={3} aria-hidden="true" /> : i + 1}
                  </span>
                  <span className="fae-pp-paso-n">{b?.nombre}</span>
                  <span className="fae-pp-paso-e" style={{ color: ok ? TEAL_CLARO : esFalta ? AMBAR : SUAVE }}>{ok ? "Repasada" : esFalta ? "Te falta" : "Por repasar"}</span>
                </button>
              </li>
            );
          })}
          <li>
            <div className="fae-pp-paso fae-pp-paso--aqui">
              <span className="fae-pp-bola" style={{ background: AMBAR, color: "#1D3557" }}><MapPin size={16} strokeWidth={2.6} aria-hidden="true" /></span>
              <span className="fae-pp-paso-n">{nodo.nombre}</span>
              <span className="fae-pp-paso-e" style={{ color: AMBAR }}>Aquí estás</span>
            </div>
          </li>
        </ol>
      </>
    );
    pie = nodoFalta ? (
      <button type="button" className="fae-pp-cta" onClick={() => { reg("aprender", { detalle: nodoFalta.id }); ir({ tipo: "ficha", id: nodoFalta.id }); }}>
        Repasar lo que falta · {nodoFalta.ficha?.minutos ?? 2} min
      </button>
    ) : (
      <p className="fae-pp-nota">Ya repasaste todas las bases. ¡Vuelve con todo!</p>
    );
  } else if (pantalla.tipo === "video") {
    titulo = "Video";
    contenido = (
      <>
        <h1 id="fae-pp-titulo" className="fae-pp-titulo">{nodo.nombre}</h1>
        <div style={{ marginTop: 14 }}>
          {video?.youtube
            ? <VideoYouTube videoId={video.youtube} titulo={nodo.nombre} />
            : <video src={video?.url} controls playsInline preload="metadata" style={{ width: "100%", borderRadius: 14, background: "#000" }} />}
        </div>
      </>
    );
  }

  return (
    <dialog ref={dialogo} className="fae-pp" aria-labelledby="fae-pp-titulo" closedby="any" data-panel-perdiste>
      <style>{CSS}</style>
      <div className="fae-pp-cab">
        {pila.length > 1 ? (
          <button type="button" className="fae-pp-icono" onClick={atras} aria-label="Atrás"><ChevronLeft size={22} aria-hidden="true" /></button>
        ) : null}
        <span className="fae-pp-cab-txt">{titulo}</span>
        <button type="button" className="fae-pp-icono" onClick={cerrar} aria-label="Cerrar y volver a la actividad"><X size={22} aria-hidden="true" /></button>
      </div>
      <div className="fae-pp-medio">
        <div className="fae-pp-cuerpo" ref={cuerpo} onScroll={medir} data-sigue={sigue ? "1" : "0"}>{contenido}</div>
      </div>
      <div className="fae-pp-pie">{pie}</div>
    </dialog>
  );
}
