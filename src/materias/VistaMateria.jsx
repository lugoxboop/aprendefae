/*
 * LA PLANTILLA DE MATERIA EN PANTALLA (Erwin, integrador, 9-dic-2026).
 *
 * Una sola vista para TODAS las materias que entran por temas/<materia>/
 * materia.json. La ruta es #/materia/<modo?>/<materia>[.<tema>[.<pieza>]]:
 *
 *   #/materia/precalculo                         el índice de la materia
 *   #/materia/aprender/precalculo.factorizacion  el tema, mitad Aprender
 *   #/materia/hacer/precalculo.factorizacion     el tema, mitad Hacer (camino)
 *   #/materia/hacer/precalculo.factorizacion.<id> una pieza abierta
 *
 * Cada pieza abierta lleva en su cabecera el botón «¿Te perdiste?» y declara
 * su concepto: el contenido no tiene que hacer nada para tenerlo. Lo que
 * esté «en preparación» solo lo ve el equipo (registro.js · equipoVe).
 */
import { Suspense, useEffect, useMemo, useState, useLayoutEffect } from "react";
import { ChevronLeft, BookOpen, PlayCircle, Sparkles, Sigma, Lock } from "lucide-react";
import { ICONOS } from "./iconos.js";
import { FAE } from "../theme.js";
import { TONOS } from "../components/shared/TarjetaTema.jsx";
import { Raiz, Boton } from "../macro2026/comun/ui.jsx";
import { INK } from "../macro2026/comun/colores-da.js";
import FondoGP from "../gestion-proyectos/comun/FondoGP.jsx";
import CaminoHacer from "../components/shared/CaminoHacer.jsx";
import { useCompletadas, nodosDe } from "../hacer/completadas.js";
import { clasificacionDe } from "../data/subjects.js";
import PantallaResumen, { ContextoResumen, useResumenDePartida, caeAlCierreDeSiempre } from "../components/shared/PantallaResumen.jsx";
import { useRecompensa } from "../components/shared/RecompensaCierre.jsx";
import { registrarActividadCompletada } from "../fp/registrarActividad.js";
import { useAuth } from "../auth/AuthProvider.jsx";
import VideoYouTube from "../components/shared/VideoYouTube.jsx";
import TePerdiste from "../bases/TePerdiste.jsx";
import { useConceptoDePieza } from "../bases/pieza.js";
import { leerVistas, guardarVista } from "../macro2026/comun/CarteleraAprender.jsx";
import {
  materiaPlantilla, materiaVisible, temaVisible, paqueteDe, aprenderDeTema, hacerDeTema,
  piezaPlantilla, cargadorDe, leerExtra, extraDe, temaServidor, equipoVe,
} from "./registro.js";
import FichaConcepto from "./FichaConcepto.jsx";
import HacerPreguntas from "./HacerPreguntas.jsx";

const TENUE = "rgba(248,249,250,0.74)";

const CSS = `
.mp { --mp-base: #9B8CFF; --mp-claro: #C9C0FF; --mp-rgb: 155,140,255; color: ${FAE.text}; font-family: Inter, system-ui, sans-serif; }
.mp *, .mp *::before, .mp *::after { box-sizing: border-box; }
.mp-hoja { max-width: 800px; margin: 0 auto; padding: clamp(18px, 3vh, 30px) 16px 72px; }
/* En una pieza la barra del botón va fija abajo (BarraAccion): el colchón es su alto. */
.mp-hoja--pieza { padding-bottom: calc(112px + env(safe-area-inset-bottom, 0px)); }
.mp-cab { display: flex; align-items: center; gap: 10px; min-height: 48px; }
.mp-cab h1 { margin: 0; flex: 1; min-width: 0; font: 700 17px/1.2 Sora, Inter, sans-serif; letter-spacing: -0.02em; overflow-wrap: anywhere; }
.mp-volver { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 14px 0 8px; border-radius: 999px; cursor: pointer; flex: none;
  font: 600 14px/1 Sora, Inter, sans-serif; color: ${FAE.text}; background: rgba(248,249,250,0.08); border: 1px solid rgba(248,249,250,0.18); }
.mp-volver:focus-visible, .mp-tema:focus-visible, .mp-ap:focus-visible { outline: 3px solid var(--mp-base); outline-offset: 3px; }
.mp-portada { position: relative; margin-top: 18px; padding: clamp(20px, 4vw, 30px); border-radius: 24px; overflow: hidden;
  background: linear-gradient(155deg, rgba(var(--mp-rgb),0.26), rgba(29,53,87,0.55) 55%, rgba(14,27,46,0.7));
  border: 1px solid rgba(var(--mp-rgb),0.42); box-shadow: 0 18px 48px rgba(5,10,20,0.45), inset 0 1px 0 rgba(255,255,255,0.08); }
.mp-portada-agua { position: absolute; right: -24px; bottom: -30px; color: var(--mp-base); opacity: 0.12; pointer-events: none; }
.mp-estado { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; font: 700 12px/1.2 Inter, sans-serif; color: #121418; background: var(--mp-claro); }
.mp-titulo { position: relative; margin: 14px 0 8px; font: 800 clamp(32px, 9vw, 52px)/1.04 Sora, Inter, sans-serif; letter-spacing: -0.035em; overflow-wrap: anywhere; }
.mp-lema { position: relative; margin: 0; max-width: 40ch; font-size: 16px; line-height: 1.5; color: ${TENUE}; }
.mp-profe { position: relative; margin: 12px 0 0; font: 600 13px/1.3 Inter, sans-serif; color: var(--mp-claro); }
.mp-h2 { margin: 30px 0 12px; font: 700 20px/1.25 Sora, Inter, sans-serif; }
.mp-temas { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 14px; }
.mp-tema { width: 100%; text-align: left; position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 8px; min-height: 150px; padding: 18px; border-radius: 18px; cursor: pointer;
  color: ${FAE.text}; font: inherit; background: rgba(248,249,250,0.055); border: 1px solid rgba(248,249,250,0.14); }
.mp-tema::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--mp-base); }
.mp-tema[aria-disabled="true"] { cursor: default; opacity: .78; }
.mp-tema h3 { margin: 0; font: 700 18px/1.25 Sora, Inter, sans-serif; overflow-wrap: anywhere; }
.mp-tema p { margin: 0; font-size: 14px; line-height: 1.45; color: ${TENUE}; }
.mp-tema-num { font: 600 12.5px/1.2 Inter, sans-serif; color: var(--mp-claro); }
.mp-tema-pie { margin-top: auto; display: flex; flex-wrap: wrap; gap: 6px; }
.mp-chip { padding: 4px 10px; border-radius: 999px; font: 700 12px/1.3 Inter, sans-serif; background: rgba(var(--mp-rgb),0.14); color: var(--mp-claro); }
.mp-mitades { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-top: 16px; padding: 4px; border-radius: 999px; background: #16263D; border: 1px solid #3a4a63; }
.mp-mitad { min-height: 44px; border: 0; border-radius: 999px; background: transparent; color: #b6bbc5; font: 700 14px/1 Sora, Inter, sans-serif; cursor: pointer; }
.mp-mitad[aria-pressed="true"] { background: ${INK}; color: #121418; }
.mp-mitad:focus-visible { outline: 2px solid ${INK}; outline-offset: 3px; }
.mp-aps { list-style: none; margin: 16px 0 0; padding: 0; display: grid; gap: 10px; }
.mp-ap { width: 100%; min-height: 64px; display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-radius: 16px; cursor: pointer; text-align: left;
  color: ${FAE.text}; font: inherit; background: rgba(248,249,250,0.05); border: 1px solid rgba(248,249,250,0.14); }
.mp-ap-ico { flex: none; width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; background: rgba(var(--mp-rgb),0.16); color: var(--mp-claro); }
.mp-ap-n { flex: 1; min-width: 0; font: 700 15px/1.3 Sora, Inter, sans-serif; overflow-wrap: anywhere; }
.mp-ap-v { flex: none; font: 700 12px/1 Inter, sans-serif; color: #7FD3C8; }
.mp-pieza-cab { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin: 18px 0 14px; }
.mp-pieza-ceja { margin: 0; font: 800 10.5px/1.3 Sora, sans-serif; letter-spacing: .12em; text-transform: uppercase; color: var(--mp-claro); }
.mp-pieza-titulo { margin: 4px 0 0; font: 800 24px/1.2 Sora, Inter, sans-serif; letter-spacing: -0.02em; overflow-wrap: anywhere; text-wrap: balance; }
.mp-vacio { margin: 18px 0 0; padding: 18px; border-radius: 16px; background: rgba(248,249,250,0.05); color: ${TENUE}; font-size: 15px; line-height: 1.5; }
`;

function estiloTono(m) {
  const t = TONOS[m?.tono] ?? TONOS.violeta;
  return { "--mp-base": t.base, "--mp-claro": t.claro, "--mp-rgb": t.rgb };
}

function Cabecera({ volver, texto, titulo, derecha = null }) {
  return (
    <header className="mp-cab">
      <button type="button" className="mp-volver" onClick={volver}><ChevronLeft size={20} aria-hidden="true" />{texto}</button>
      <h1>{titulo}</h1>
      {derecha}
    </header>
  );
}

/* ── El índice de la materia ─────────────────────────────────────────── */
function Indice({ m, onIr, onBack }) {
  const Icono = ICONOS[m.icono] ?? Sigma;
  const equipo = equipoVe();
  return (
    <main className="mp-hoja" data-materia-plantilla={m.id}>
      <Cabecera volver={onBack} texto="Inicio" titulo={m.nombre} />
      <section className="mp-portada" aria-labelledby="mp-titulo">
        <span className="mp-portada-agua" aria-hidden="true"><Icono size={170} strokeWidth={1.1} /></span>
        {m.estado !== "publicado" && <span className="mp-estado"><Lock size={13} strokeWidth={2.6} aria-hidden="true" /> En preparación · solo el equipo</span>}
        <h2 id="mp-titulo" className="mp-titulo">{m.nombre}</h2>
        <p className="mp-lema">{m.descripcion}</p>
        <p className="mp-profe">{m.transversal ? "Materia transversal · la usan todas" : `Profesor: ${m.profesor}`}</p>
      </section>
      <h2 className="mp-h2">Temas</h2>
      <ul className="mp-temas">
        {m.temas.map((t, i) => {
          const abierto = temaVisible(m, t.id, equipo);
          const p = paqueteDe(m.id, t.id);
          const nA = p ? aprenderDeTema(m.id, t.id).length : 0;
          const nH = p ? hacerDeTema(m.id, t.id).length : 0;
          return (
            <li key={t.id}>
              <button type="button" className="mp-tema" aria-disabled={abierto ? undefined : "true"} data-tema={t.id}
                onClick={() => abierto && onIr(nA > 0 ? "aprender" : "hacer", extraDe(m.id, t.id))}>
                <span className="mp-tema-num">Tema {i + 1}</span>
                <h3>{t.nombre}</h3>
                <p>{t.resumen}</p>
                <span className="mp-tema-pie">
                  {abierto
                    ? <>{nA > 0 && <span className="mp-chip">{nA} para aprender</span>}{nH > 0 && <span className="mp-chip">{nH} {nH === 1 ? "reto" : "retos"}</span>}{p?.estado !== "publicado" && <span className="mp-chip">En preparación</span>}</>
                    : <span className="mp-chip">Próximamente</span>}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

/* ── El tema: mitad Aprender (lista) y mitad Hacer (camino) ─────────── */
function Tema({ m, temaId, modo, onIr }) {
  const t = m.temas.find((x) => x.id === temaId);
  const aprender = aprenderDeTema(m.id, temaId);
  const retos = hacerDeTema(m.id, temaId);
  const mitad = modo === "hacer" || aprender.length === 0 ? "hacer" : "aprender";
  const hechas = useCompletadas();
  const clave = `fae-plantilla-vistas-${m.id}`;
  const vistas = useMemo(() => leerVistas(clave), [clave]);
  const nodos = nodosDe(retos.map((pz) => ({ id: pz.id, nombre: pz.nombre, clasificacion: { dificultad: pz.dificultad } })), hechas);
  const Ico = { ficha: Sparkles, componente: BookOpen, youtube: PlayCircle, almacenamiento: PlayCircle };
  return (
    <main className="mp-hoja" data-tema-plantilla={`${m.id}/${temaId}`} data-mitad={mitad}>
      <Cabecera volver={() => onIr(null, m.id)} texto={m.nombre} titulo={t?.nombre ?? ""} />
      <div className="mp-mitades" role="group" aria-label="Mitad del tema">
        <button type="button" className="mp-mitad" aria-pressed={mitad === "aprender" ? "true" : "false"} onClick={() => onIr("aprender", extraDe(m.id, temaId))}>Aprender · {aprender.length}</button>
        <button type="button" className="mp-mitad" aria-pressed={mitad === "hacer" ? "true" : "false"} onClick={() => onIr("hacer", extraDe(m.id, temaId))}>Hacer · {retos.length}</button>
      </div>
      {mitad === "aprender" ? (
        <ul className="mp-aps">
          {aprender.map((pz) => {
            const I = Ico[pz.formato] ?? BookOpen;
            return (
              <li key={pz.id}>
                <button type="button" className="mp-ap" data-pieza={pz.id} onClick={() => onIr("aprender", extraDe(m.id, temaId, pz.id))}>
                  <span className="mp-ap-ico"><I size={20} aria-hidden="true" /></span>
                  <span className="mp-ap-n">{pz.nombre}</span>
                  {vistas.has(pz.id) && <span className="mp-ap-v">✓ Visto</span>}
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div style={{ marginTop: 16 }} data-camino-plantilla>
          <CaminoHacer nodos={nodos} onAbrir={(id) => onIr("hacer", extraDe(m.id, temaId, id))} vacio="Este tema todavía no tiene retos." />
        </div>
      )}
    </main>
  );
}

/* ── Una pieza abierta ───────────────────────────────────────────────── */
function Cuerpo({ pz, terminar, onFallo }) {
  const [Componente, setComponente] = useState(null);
  useEffect(() => {
    const cargar = pz.formato === "componente" ? cargadorDe(pz.id) : null;
    if (!cargar) return undefined;
    let vivo = true;
    cargar().then((mod) => { if (vivo) setComponente(() => mod.default); }).catch(() => { if (vivo) setComponente(() => () => <p className="mp-vacio">No se pudo abrir esta pieza. Vuelve a intentarlo.</p>); });
    return () => { vivo = false; };
  }, [pz.id, pz.formato]);
  if (pz.formato === "ficha") return <FichaConcepto pieza={pz} terminar={terminar} />;
  if (pz.formato === "preguntas") return <HacerPreguntas pieza={pz} terminar={terminar} onFallo={onFallo} />;
  if (pz.formato === "youtube") return <><VideoYouTube videoId={pz.youtube} titulo={pz.nombre} /><div style={{ marginTop: 14 }}><Boton primario onClick={() => terminar?.()}>Listo, lo vi</Boton></div></>;
  if (pz.formato === "almacenamiento") return <><video src={pz.url} controls playsInline preload="metadata" style={{ width: "100%", borderRadius: 16, background: "#000" }} /><div style={{ marginTop: 14 }}><Boton primario onClick={() => terminar?.()}>Listo, lo vi</Boton></div></>;
  if (!Componente) return <p className="mp-vacio">Cargando…</p>;
  return <Componente pieza={pz} terminar={terminar} onFallo={onFallo} />;
}

function HacerAbierto({ m, pz, volver }) {
  const { pedirCuenta } = useAuth();
  const [recompensa, celebrar, celebrando] = useRecompensa();
  const resumen = useResumenDePartida(m.id, celebrando);
  const [intento, setIntento] = useState(0);
  const [cerrada, setCerrada] = useState(null);
  const salir = () => { resumen.limpiar(); volver(); };
  const ctx = resumen.contexto(pz.id, salir);
  const repetir = () => { resumen.limpiar(); setCerrada(null); setIntento((n) => n + 1); };
  const temaId = temaServidor(m.id, pz.temaId);

  const completar = async ({ pct, detalle = null, duracionMs = null }) => {
    setCerrada({ pct });
    const clas = clasificacionDe(m.id, temaId, pz.id);
    celebrar(clas?.dificultad, pz.id);
    const res = await resumen.registrar({ actividadId: pz.id, clasificacion: clas, pct, detalle }, () =>
      registrarActividadCompletada(clas, { materiaId: m.id, temaId, actividadId: pz.id, porcentajeAciertos: pct, duracionMs, detalle }));
    if (res?.motivo === "sin-sesion") pedirCuenta("guardar tus FP");
  };

  if (!cerrada) return <Cuerpo key={intento} pz={pz} terminar={completar} />;
  return (
    <div data-cierre-plantilla={pz.id}>
      {recompensa}
      {!ctx.activa || caeAlCierreDeSiempre(ctx) ? (
        <div className="mp-vacio" style={{ color: FAE.text }}>
          <p style={{ margin: "0 0 4px", fontSize: 16 }}>Terminaste «{pz.nombre}».</p>
          <p style={{ margin: "0 0 14px", fontSize: 22, fontWeight: 800 }}>{cerrada.pct} %</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Boton onClick={repetir}>Repetir</Boton>
            <Boton primario onClick={salir}>Volver a los retos</Boton>
          </div>
        </div>
      ) : (
        <ContextoResumen.Provider value={ctx}>
          <PantallaResumen onRepetir={repetir} />
        </ContextoResumen.Provider>
      )}
    </div>
  );
}

function Pieza({ m, pz, onIr }) {
  useConceptoDePieza(pz.concepto, { pieza: pz.id, materia: m.id });
  const t = m.temas.find((x) => x.id === pz.temaId);
  const mitad = pz.tipo === "hacer" ? "hacer" : "aprender";
  const volver = () => onIr(mitad, extraDe(m.id, pz.temaId));
  const siguienteAprender = () => {
    guardarVista(`fae-plantilla-vistas-${m.id}`, pz.id);
    const lista = aprenderDeTema(m.id, pz.temaId);
    const sig = lista[lista.findIndex((x) => x.id === pz.id) + 1];
    onIr(sig ? "aprender" : "hacer", extraDe(m.id, pz.temaId, sig?.id));
  };
  return (
    <main className="mp-hoja mp-hoja--pieza" data-pieza-plantilla={pz.id}>
      <Cabecera volver={volver} texto={t?.nombre ?? m.nombre} titulo="" />
      <div className="mp-pieza-cab">
        <div style={{ minWidth: 0, flex: "1 1 200px" }}>
          <p className="mp-pieza-ceja">{m.nombre} · {pz.tipo === "hacer" ? "Hacer" : pz.tipo === "video" ? "Video" : "Aprender"}</p>
          <h2 className="mp-pieza-titulo">{pz.nombre}</h2>
        </div>
        <TePerdiste />
      </div>
      {pz.tipo === "hacer" ? <HacerAbierto m={m} pz={pz} volver={volver} /> : <Cuerpo pz={pz} terminar={siguienteAprender} />}
    </main>
  );
}

export default function VistaMateria({ modo = null, extra = null, onIr, onBack }) {
  const { materiaId, temaId, piezaId } = leerExtra(extra);
  const m = materiaPlantilla(materiaId);
  const visible = materiaVisible(m);
  const pz = piezaId ? piezaPlantilla(piezaId) : null;
  const piezaOk = pz && pz.materiaId === materiaId && pz.temaId === temaId && temaVisible(m, temaId);
  const temaOk = temaId && temaVisible(m, temaId);
  /* Lo que no existe o no se puede ver vuelve a la portada, sin pantalla en blanco. */
  useEffect(() => { if (!visible) onBack?.(); }, [visible, onBack]);
  /* Índice → tema → pieza no pasan por el cambio de vista de App: sin esto el
   * camino abría con el desplazamiento heredado de la lista (verificador, 10-dic). */
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [materiaId, temaId, piezaId]);
  if (!visible) return null;
  const ir = (mod, ex) => onIr("materia", mod, ex);
  let cuerpo;
  if (piezaOk) cuerpo = <Pieza key={pz.id} m={m} pz={pz} onIr={ir} />;
  else if (temaOk) cuerpo = <Tema m={m} temaId={temaId} modo={modo} onIr={ir} />;
  else cuerpo = <Indice m={m} onIr={ir} onBack={onBack} />;
  return (
    <FondoGP style={{ color: INK }}>
      <Raiz data-vista-materia={m.id}>
        <div className="mp" style={estiloTono(m)}>
          <style>{CSS}</style>
          <Suspense fallback={null}>{cuerpo}</Suspense>
        </div>
      </Raiz>
    </FondoGP>
  );
}
