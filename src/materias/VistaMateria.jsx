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
import { ChevronLeft, Sigma } from "lucide-react";
import { ICONOS } from "./iconos.js";
import { FAE } from "../theme.js";
import { TONOS, identidadDeTema } from "../components/shared/TarjetaTema.jsx";
import TopicIndexView from "../components/TopicIndexView.jsx";
import { CapaFondoGP } from "../gestion-proyectos/comun/FondoGP.jsx";
import CarteleraAprender from "../macro2026/comun/CarteleraAprender.jsx";
import { CSS_TEMA_MITADES, MitadesTema } from "../components/shared/TemaMitades.jsx";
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
import { guardarVista } from "../macro2026/comun/CarteleraAprender.jsx";
import {
  materiaPlantilla, materiaVisible, temaVisible, aprenderDeTema, hacerDeTema,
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
.mp-volver { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 14px 0 8px; border-radius: 999px; cursor: pointer; flex: 0 1 auto; min-width: 0; max-width: 100%;
  font: 600 14px/1 Sora, Inter, sans-serif; color: ${FAE.text}; background: rgba(248,249,250,0.08); border: 1px solid rgba(248,249,250,0.18); }
.mp-volver > svg { flex: none; }
/* Nombres largos de tema («Nuevas funciones a partir de funciones viejas») no desbordan a 320. */
.mp-volver-t { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
      <button type="button" className="mp-volver" onClick={volver}><ChevronLeft size={20} aria-hidden="true" /><span className="mp-volver-t">{texto}</span></button>
      <h1>{titulo}</h1>
      {derecha}
    </header>
  );
}

/*
 * ── El índice y el tema: LOS MISMOS DE LA FAE (Mateo, 10-dic-2026) ──────
 * «GRI tiene que ser una copia literal de la FAE; lo único que cambia es el
 * contenido.» El índice es TopicIndexView (el de Logística, Proyectos y
 * Macro: cabecera, Repaso, cuadrícula de temas con su entrada escalonada,
 * tarjetas partidas Aprender | Hacer, liga y ranking) y el tema es el de
 * Logística: la cartelera de Aprender y el camino de Hacer bajo el mismo
 * selector (shared/TemaMitades.jsx). Aquí solo se traduce el materia.json.
 */
const CLAVE_VISTAS = (m) => `fae-plantilla-vistas-${m.id}`;
const esVideo = (pz) => pz.formato === "youtube" || pz.formato === "almacenamiento";

/* Lo que se ve de un tema: sin paquete visible, el tema existe pero está vacío (como en la FAE). */
function contenidoDe(m, temaId, equipo = equipoVe()) {
  if (!temaVisible(m, temaId, equipo)) return { aprender: [], hacer: [] };
  return { aprender: aprenderDeTema(m.id, temaId), hacer: hacerDeTema(m.id, temaId) };
}

/* Los temas del materia.json con la forma que lee TopicIndexView (data/subjects.js). */
function temasParaIndice(m) {
  return m.temas.map((t) => {
    const { aprender, hacer } = contenidoDe(m, t.id);
    return {
      id: t.id,
      title: t.nombre,
      actividades: [
        ...aprender.map((pz) => ({ id: pz.id, clasificacion: { tipo: "aprender" } })),
        ...hacer.map((pz) => ({ id: pz.id, clasificacion: { tipo: "hacer", dificultad: pz.dificultad } })),
      ],
    };
  });
}

function Indice({ m, onIr }) {
  const Icono = ICONOS[m.icono] ?? Sigma;
  const tono = TONOS[m.tono] ?? TONOS.violeta;
  const topics = useMemo(() => temasParaIndice(m), [m]);
  const abrir = (temaId, modo = null) => {
    const { aprender } = contenidoDe(m, temaId);
    onIr(modo ?? (aprender.length > 0 ? "aprender" : "hacer"), extraDe(m.id, temaId));
  };
  return (
    <div data-materia-plantilla={m.id}>
      <TopicIndexView
        subjectId={m.id}
        name={m.nombre}
        accent={tono.base}
        hoverBg={`rgba(${tono.rgb},0.12)`}
        hoverBorder={`rgba(${tono.rgb},0.7)`}
        background={<CapaFondoGP />}
        topics={topics}
        renderTopicIcon={() => <Icono size={26} strokeWidth={2} aria-hidden="true" />}
        onOpenTopic={abrir}
      />
    </div>
  );
}

function Tema({ m, temaId, modo, onIr }) {
  const i = m.temas.findIndex((x) => x.id === temaId);
  const t = m.temas[i];
  const { aprender, hacer } = contenidoDe(m, temaId);
  const soloHacer = aprender.length === 0;
  const mitad = modo === "hacer" || soloHacer ? "hacer" : "aprender";
  const hechas = useCompletadas();
  const acento = identidadDeTema(m.id, { id: temaId }, i).tono.claro;
  const nodos = nodosDe(hacer.map((pz) => ({ id: pz.id, nombre: pz.nombre, clasificacion: { dificultad: pz.dificultad } })), hechas);
  const piezas = useMemo(() => aprender.map((pz) => ({
    id: pz.id, nombre: pz.nombre, grupo: 0, tipo: esVideo(pz) ? "video" : "interactiva",
    texto: pz.resumen, accion: esVideo(pz) ? "Ver el video" : "Empezar",
  })), [aprender]);
  const mitades = (
    <MitadesTema mitad={mitad} aprender={aprender.length} hacer={hacer.length}
      onAprender={() => onIr("aprender", extraDe(m.id, temaId))} onHacer={() => onIr("hacer", extraDe(m.id, temaId))} />
  );
  const ceja = m.nombre.toUpperCase();
  return (
    <FondoGP style={{ color: INK }}>
      <Raiz data-tema-plantilla={`${m.id}/${temaId}`} data-mitad={mitad}>
        <div style={{ padding: "16px 16px 56px", maxWidth: 672, margin: "0 auto" }}>
          <div className="fae-cabecera-titulo" style={{ display: "flex", alignItems: "center", maxWidth: 640, margin: "0 auto 12px" }}>
            <Boton onClick={() => onIr(null, m.id)} data-volver-indice>‹ {m.nombre}</Boton>
          </div>
          <div className="lgt" style={{ "--lgt-acento": acento }}>
            <style>{CSS_TEMA_MITADES}</style>
            {mitad === "hacer" && (
              <header className="lgt-cabeza">
                <p className="lgt-ceja">{ceja} · HACER</p>
                <h1 className="lgt-titulo">{t?.nombre}</h1>
                <p className="lgt-resumen" data-resumen>{hacer.length} {hacer.length === 1 ? "reto" : "retos"}{t?.resumen ? ` · ${t.resumen}` : ""}</p>
              </header>
            )}
            {mitad === "hacer" && !soloHacer && mitades}
            {mitad === "aprender" ? (
              <CarteleraAprender
                temaId={`${m.id}.${temaId}`}
                ceja={`${ceja} · APRENDER`}
                titulo={t?.nombre ?? ""}
                acento={acento}
                piezas={piezas}
                claveVistas={CLAVE_VISTAS(m)}
                bajoCabeza={mitades}
                onAbrir={(p) => onIr("aprender", extraDe(m.id, temaId, p.id))}
                puente={hacer.length > 0 ? { sub: `${hacer.length} ${hacer.length === 1 ? "reto" : "retos"} de ${t?.nombre}`, onClick: () => onIr("hacer", extraDe(m.id, temaId)) } : null}
              />
            ) : (
              <div data-camino-plantilla>
                <CaminoHacer nodos={nodos} onAbrir={(id) => onIr("hacer", extraDe(m.id, temaId, id))} vacio="Este tema todavía no tiene retos." />
              </div>
            )}
          </div>
        </div>
      </Raiz>
    </FondoGP>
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
    guardarVista(CLAVE_VISTAS(m), pz.id);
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
  /* Un tema del materia.json se abre aunque su paquete no haya llegado: vacío, como un tema de la FAE sin material. */
  const temaOk = temaId && m?.temas.some((t) => t.id === temaId);
  /* Lo que no existe o no se puede ver vuelve a la portada, sin pantalla en blanco. */
  useEffect(() => { if (!visible) onBack?.(); }, [visible, onBack]);
  /* Índice → tema → pieza no pasan por el cambio de vista de App: sin esto el
   * camino abría con el desplazamiento heredado de la lista (verificador, 10-dic). */
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [materiaId, temaId, piezaId]);
  if (!visible) return null;
  const ir = (mod, ex) => onIr("materia", mod, ex);
  /* El índice y el tema pintan su propia página, igual que en la FAE. */
  if (!piezaOk && temaOk) return <Tema m={m} temaId={temaId} modo={modo} onIr={ir} />;
  if (!piezaOk) return <Indice m={m} onIr={ir} />;
  return (
    <FondoGP style={{ color: INK }}>
      <Raiz data-vista-materia={m.id}>
        <div className="mp" style={estiloTono(m)}>
          <style>{CSS}</style>
          <Suspense fallback={null}><Pieza key={pz.id} m={m} pz={pz} onIr={ir} /></Suspense>
        </div>
      </Raiz>
    </FondoGP>
  );
}
