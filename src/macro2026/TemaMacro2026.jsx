/*
 * ═══════════════════════════════════════════════════════════════════════════
 * MACRO 2026 · LO PUBLICADO DE CADA TEMA (Aprender y Hacer)
 *
 * Una sola vista para los temas nuevos de Macroeconomía. Cada tema ve SOLO
 * las piezas anotadas en su lista de publicadas (PUBLICADAS_T1, PUBLICADAS_T2)
 * y declaradas en subjects.js; lo que no está publicado no se carga ni se
 * enlaza desde aquí (sigue en la vista previa por dirección, que esta vista
 * no nombra).
 *
 * Aprender: la lista y una pieza a la vez. No da FP ni escribe nada.
 * Hacer: el camino compartido (CaminoHacer) con los retos publicados y, al
 * terminar uno, el mismo flujo que las Hacer de Contabilidad: la
 * clasificación sale del catálogo (subjects.js = actividad_catalogo del
 * servidor), registrarActividadCompletada registra el intento y otorga el FP
 * (el servidor lo paga una sola vez por actividad), y la pantalla de resumen
 * común cierra la partida.
 *
 * Rutas: #/<tema>/aprender[/<id>] y #/<tema>/hacer[/<id>].
 * Las filas de volver llevan .fae-cabecera-titulo: así reservan el hueco de
 * la pastilla de FP (fija arriba a la izquierda) y no quedan debajo de ella.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { createContext, lazy, Suspense, useContext, useEffect, useMemo, useState } from "react";
import { APRENDER, HACER, SUBJECTS, actividadesDeTipo, clasificacionDe } from "../data/subjects.js";
import { serializar } from "../ruta.js";
import CaminoHacer from "../components/shared/CaminoHacer.jsx";
import PantallaResumen, { ContextoResumen, useResumenDePartida, caeAlCierreDeSiempre } from "../components/shared/PantallaResumen.jsx";
import { useRecompensa } from "../components/shared/RecompensaCierre.jsx";
import { useCompletadas, nodosDe } from "../hacer/completadas.js";
import { registrarActividadCompletada } from "../fp/registrarActividad.js";
import { useAuth } from "../auth/AuthProvider.jsx";
import * as T1 from "./demanda-agregada/catalogo.js";
import * as T2 from "./politica-economica/catalogo.js";
import * as T3 from "./politica-fiscal/catalogo.js";
import * as T4 from "./politica-monetaria/catalogo.js";
import * as T5 from "./politica-cambiaria/catalogo.js";
import { Raiz, Boton } from "./comun/ui.jsx";
import { videoDeRepasoMacro } from "./comun/repasoVideo.js";
import { ProveedorRepaso, ChipRepasar, TarjetaRepasar } from "../components/shared/repaso/Repaso.jsx";
import CierreAprender from "./comun/CierreAprender.jsx";
import IndiceAprender, { marcarVista } from "./comun/IndiceAprender.jsx";
import { INK } from "./comun/colores-da.js";
import FondoPagina, { ESCENA_DE_TEMA } from "./comun/FondoPagina.jsx";
import { MASCOTAS, rutaMascota } from "./comun/mascotas.jsx";
import { conVideo } from "./comun/ConVideo.jsx";
import { simuladorDe } from "./simulador/escenas.js";

const MATERIA = "macroeconomia";

/*
 * Qué componente pinta cada id publicable. Solo lo que ya se puede publicar:
 * una pieza sin componente aquí no se abre aunque alguien la anote.
 */
export const TEMAS_2026 = {
  "demanda-agregada": {
    titulo: "Demanda agregada",
    piezas: T1.PIEZAS_T1,
    publicada: T1.estaPublicada,
    componentes: {
      "da26-a0-ley-demanda": lazy(() => conVideo(() => import("./demanda-agregada/A0LeyDemanda.jsx"), "da26-a0-ley-demanda")),
      "da26-a1-carrito": lazy(() => conVideo(() => import("./demanda-agregada/A1Carrito.jsx"), "da26-a1-carrito")),
      "da26-a2-vaso-renta": lazy(() => conVideo(() => import("./demanda-agregada/A2VasoRenta.jsx"), "da26-a2-vaso-renta")),
      "da26-a3-columpio-tasa": lazy(() => conVideo(() => import("./demanda-agregada/A3ColumpioTasa.jsx"), "da26-a3-columpio-tasa")),
      "da26-a4-no-miran-renta": lazy(() => conVideo(() => import("./demanda-agregada/A4NoMiranRenta.jsx"), "da26-a4-no-miran-renta")),
      "da26-a5-bisagra-ascensor": lazy(() => conVideo(() => import("./demanda-agregada/A5BisagraAscensor.jsx"), "da26-a5-bisagra-ascensor")),
      "da26-a6-eco-multiplicador": lazy(() => conVideo(() => import("./demanda-agregada/A6EcoMultiplicador.jsx"), "da26-a6-eco-multiplicador")),
      "da26-h1-llena-carrito": lazy(() => import("./demanda-agregada/H1LlenaCarrito.jsx")),
      "da26-h4-empresario": lazy(() => import("./demanda-agregada/H4Empresario.jsx")),
      "da26-h3-gira-o-sube": lazy(() => import("./demanda-agregada/H3GiraOSube.jsx")),
      "da26-h2-arma-formula": lazy(() => import("./demanda-agregada/H2ArmaFormula.jsx")),
      "da26-h5-libreta": lazy(() => import("./demanda-agregada/H5Libreta.jsx")),
      "da26-h6-meta": lazy(() => import("./demanda-agregada/H6Meta.jsx")),
    },
  },
  "politica-economica": {
    titulo: "Política económica",
    piezas: T2.PIEZAS_T2,
    publicada: T2.estaPublicadaT2,
    componentes: {
      "pe26-a1-mecanico": lazy(() => conVideo(() => import("./politica-economica/A1Mecanico.jsx"), "pe26-a1-mecanico")),
      "pe26-a2-fiebre": lazy(() => conVideo(() => import("./politica-economica/A2Fiebre.jsx"), "pe26-a2-fiebre")),
      "pe26-a3-problema-resuelto": lazy(() => conVideo(() => import("./politica-economica/A3ProblemaResuelto.jsx"), "pe26-a3-problema-resuelto")),
      "pe26-a4-perillas": lazy(() => conVideo(() => import("./politica-economica/A4Perillas.jsx"), "pe26-a4-perillas")),
      "pe26-a5-escalera": lazy(() => conVideo(() => import("./politica-economica/A5Escalera.jsx"), "pe26-a5-escalera")),
      "pe26-h3-cables": lazy(() => import("./politica-economica/H3Cables.jsx")),
      "pe26-h1-seis-cajones": lazy(() => import("./politica-economica/H1SeisCajones.jsx")),
      "pe26-h2-grupo-logico": lazy(() => import("./politica-economica/H2GrupoLogico.jsx")),
      "pe26-h4-expediente": lazy(() => import("./politica-economica/H4Expediente.jsx")),
      "pe26-h5-dos-fiebres": lazy(() => import("./politica-economica/H5DosFiebres.jsx")),
    },
  },
  "politica-fiscal": {
    titulo: "Política fiscal",
    piezas: T3.PIEZAS_T3,
    publicada: T3.estaPublicadaT3,
    componentes: {
      "pf26-a1-lupa": lazy(() => conVideo(() => import("./politica-fiscal/A1Lupa.jsx"), "pf26-a1-lupa")),
      "pf26-a2-buzones": lazy(() => conVideo(() => import("./politica-fiscal/A2Buzones.jsx"), "pf26-a2-buzones")),
      "pf26-a3-cajeros": lazy(() => conVideo(() => import("./politica-fiscal/A3Cajeros.jsx"), "pf26-a3-cajeros")),
      "pf26-a4-tanque": lazy(() => conVideo(() => import("./politica-fiscal/A4Tanque.jsx"), "pf26-a4-tanque")),
      "pf26-a5-balanza": lazy(() => conVideo(() => import("./politica-fiscal/A5Balanza.jsx"), "pf26-a5-balanza")),
      "pf26-h1-moneda": lazy(() => import("./politica-fiscal/H1Moneda.jsx")),
      "pf26-h2-cajero": lazy(() => import("./politica-fiscal/H2Cajero.jsx")),
      "pf26-h3-factura": lazy(() => import("./politica-fiscal/H3Factura.jsx")),
      "pf26-h5-montanas": lazy(() => import("./politica-fiscal/H5Montanas.jsx")),
      "pf26-h4-expande": lazy(() => import("./politica-fiscal/H4Expande.jsx")),
      "pf26-h6-memo": lazy(() => import("./politica-fiscal/H6Memo.jsx")),
    },
  },
  "politica-monetaria": {
    titulo: "Política monetaria",
    piezas: T4.PIEZAS_T4,
    publicada: T4.estaPublicadaT4,
    componentes: {
      "pm26-a1-billetera": lazy(() => conVideo(() => import("./politica-monetaria/A1Billetera.jsx"), "pm26-a1-billetera")),
      "pm26-a2-ventanilla": lazy(() => conVideo(() => import("./politica-monetaria/A2Ventanilla.jsx"), "pm26-a2-ventanilla")),
      "pm26-h1-entra-sale": lazy(() => import("./politica-monetaria/H1EntraSale.jsx")),
      "pm26-a3-cascada": lazy(() => conVideo(() => import("./politica-monetaria/A3Cascada.jsx"), "pm26-a3-cascada")),
      "pm26-h2-cascada-meta": lazy(() => import("./politica-monetaria/H2CascadaMeta.jsx")),
      "pm26-a4-cajas": lazy(() => conVideo(() => import("./politica-monetaria/A4Cajas.jsx"), "pm26-a4-cajas")),
      "pm26-h3-cajas": lazy(() => import("./politica-monetaria/H3Cajas.jsx")),
      "pm26-a5-precio-dinero": lazy(() => conVideo(() => import("./politica-monetaria/A5PrecioDinero.jsx"), "pm26-a5-precio-dinero")),
      "pm26-h4-mueve-tasa": lazy(() => import("./politica-monetaria/H4MueveTasa.jsx")),
      "pm26-a6-palancas": lazy(() => conVideo(() => import("./politica-monetaria/A6Palancas.jsx"), "pm26-a6-palancas")),
      "pm26-h6-domino": lazy(() => import("./politica-monetaria/H6Domino.jsx")),
      "pm26-a7-termostato": lazy(() => conVideo(() => import("./politica-monetaria/A7Termostato.jsx"), "pm26-a7-termostato")),
      "pm26-h5-junta": lazy(() => import("./politica-monetaria/H5Junta.jsx")),
    },
  },
  "politica-cambiaria": {
    titulo: "Política cambiaria",
    piezas: T5.PIEZAS_T5,
    publicada: T5.estaPublicadaT5,
    componentes: {
      "pc26-a1-balanza": lazy(() => conVideo(() => import("./politica-cambiaria/A1Balanza.jsx"), "pc26-a1-balanza")),
      "pc26-h1-quien-aprecia": lazy(() => import("./politica-cambiaria/H1QuienAprecia.jsx")),
      "pc26-a2-subasta": lazy(() => conVideo(() => import("./politica-cambiaria/A2Subasta.jsx"), "pc26-a2-subasta")),
      "pc26-h2-empuja-curva": lazy(() => import("./politica-cambiaria/H2EmpujaCurva.jsx")),
      "pc26-a3-nominal-real": lazy(() => conVideo(() => import("./politica-cambiaria/A3NominalReal.jsx"), "pc26-a3-nominal-real")),
      "pc26-a4-banano": lazy(() => conVideo(() => import("./politica-cambiaria/A4Banano.jsx"), "pc26-a4-banano")),
      "pc26-h3-aguja": lazy(() => import("./politica-cambiaria/H3Aguja.jsx")),
      "pc26-h4-a-quien-sirve": lazy(() => import("./politica-cambiaria/H4AQuienSirve.jsx")),
      "pc26-a5-tuberias": lazy(() => conVideo(() => import("./politica-cambiaria/A5Tuberias.jsx"), "pc26-a5-tuberias")),
      "pc26-a6-imanes": lazy(() => conVideo(() => import("./politica-cambiaria/A6Imanes.jsx"), "pc26-a6-imanes")),
      "pc26-h5-donde-ahorro": lazy(() => import("./politica-cambiaria/H5DondeAhorro.jsx")),
      "pc26-a7-correa": lazy(() => conVideo(() => import("./politica-cambiaria/A7Correa.jsx"), "pc26-a7-correa")),
      "pc26-h6-correa": lazy(() => import("./politica-cambiaria/H6Correa.jsx")),
    },
  },
};

/* Las piezas que se ven de un tema y una mitad: publicadas y con componente. */
export const piezasVisibles = (temaId, tipo) => {
  const t = TEMAS_2026[temaId];
  if (!t) return [];
  return t.piezas.filter((p) => p.tipo === tipo && t.publicada(p.id) && t.componentes[p.id]);
};

/*
 * Cómo se navega dentro del tema: con el `navegar` de App (onIr), no tocando
 * el hash a mano. CaminoHacer abre cada nodo DENTRO de una transición, y
 * mientras dura, useRuta no atiende hashchange (lo espera de `navegar`): con
 * el hash a mano la dirección cambiaba y la pantalla no. Sin onIr (pruebas),
 * se cae al hash.
 */
const irPorHash = (temaId, modo, id = null) => { window.location.hash = serializar(temaId, modo, id) || "#/"; };
const IrContexto = createContext(irPorHash);

function FilaVolver({ children }) {
  return (
    <div className="fae-cabecera-titulo" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, maxWidth: 640, margin: "0 auto 12px" }}>
      {children}
    </div>
  );
}

/* ─── Aprender ─── */

function ListaAprender({ temaId }) {
  const ir = useContext(IrContexto);
  const [escenas, setEscenas] = useState(null);
  useEffect(() => {
    let vivo = true;
    textosDelTema(temaId).then((T) => { if (vivo) setEscenas(T?.ESCENAS ?? {}); }).catch(() => {});
    return () => { vivo = false; };
  }, [temaId]);
  return (
    <IndiceAprender
      temaId={temaId}
      titulo={TEMAS_2026[temaId].titulo}
      escenaTema={ESCENA_DE_TEMA[temaId]}
      piezas={piezasVisibles(temaId, APRENDER)}
      escenas={escenas}
      retos={piezasVisibles(temaId, HACER).length}
      onAbrir={(id) => ir(temaId, APRENDER, id)}
      onRetos={() => ir(temaId, HACER)}
    />
  );
}

function PiezaAprender({ temaId, id }) {
  const ir = useContext(IrContexto);
  const tema = TEMAS_2026[temaId];
  const pieza = tema.piezas.find((p) => p.id === id);
  const Componente = tema.componentes[id];
  const [intento, setIntento] = useState(0);
  const [terminada, setTerminada] = useState(false);
  const piezas = piezasVisibles(temaId, APRENDER);
  const siguiente = piezas[piezas.findIndex((p) => p.id === id) + 1] ?? null;
  return (
    <>
      <FilaVolver><Boton onClick={() => ir(temaId, APRENDER)} data-volver-lista>‹ {tema.titulo}</Boton></FilaVolver>
      {terminada ? (
        <CierreAprender
          data-pieza-terminada={id} nombre={pieza.nombre}
          onRepetir={() => { setTerminada(false); setIntento((n) => n + 1); }}
          onSiguiente={() => (siguiente ? ir(temaId, APRENDER, siguiente.id) : ir(temaId, APRENDER))}
          textoSiguiente={siguiente ? "Siguiente pieza" : "Volver al tema"} hayFlecha={Boolean(siguiente)}
        />
      ) : (
        <Suspense fallback={<div className="da26-tarjeta" style={{ minHeight: 320 }} />}>
          <Componente key={intento} onTerminar={() => { marcarVista(id); setTerminada(true); }} />
        </Suspense>
      )}
    </>
  );
}

/* ─── Hacer ─── */

/*
 * LAS MASCOTAS DEL CAMINO (24-nov, Mateo). Cada nodo lleva la mascota de la
 * escena de su pieza (ESCENAS: mismo id y pose), así el camino anticipa a
 * quién vas a encontrar y hereda la rotación de especies. Los textos de cada
 * tema se piden aparte (son los mismos trozos que cargan sus piezas): el
 * camino se dibuja ya con el sitio de las mascotas, y ellas aparecen al llegar.
 */
const TEXTOS_TEMA = {
  "demanda-agregada": () => import("./demanda-agregada/textos.js"),
  "politica-economica": () => import("./politica-economica/textos.js"),
  "politica-fiscal": () => import("./politica-fiscal/textos.js"),
  "politica-monetaria": () => import("./politica-monetaria/textos.js"),
  "politica-cambiaria": () => import("./politica-cambiaria/textos.js"),
};
export const textosDelTema = (temaId) => TEXTOS_TEMA[temaId]?.() ?? Promise.resolve(null);

/* { idNodo: { id, pose, especie, src, w, h } } para CaminoHacer; sin mascota en su escena, sin entrada. */
export function mascotasDelCamino(ids, escenas) {
  const out = {};
  for (const id of ids) {
    const m = escenas?.[id]?.mascota;
    if (!m || !MASCOTAS[m.id]) continue;
    const { src, tam, pose } = rutaMascota(m.id, m.pose);
    out[id] = { id: m.id, pose, especie: MASCOTAS[m.id].especie, src, w: tam[0], h: tam[1] };
  }
  return out;
}

function CaminoRetos({ temaId }) {
  const ir = useContext(IrContexto);
  const hechas = useCompletadas();
  const tema = SUBJECTS[MATERIA].topics.find((t) => t.id === temaId);
  const visibles = new Set(piezasVisibles(temaId, HACER).map((p) => p.id));
  const nodos = nodosDe(actividadesDeTipo(tema, HACER).filter((a) => visibles.has(a.id)), hechas);
  const [escenas, setEscenas] = useState(null);
  useEffect(() => {
    let vivo = true;
    textosDelTema(temaId).then((T) => { if (vivo) setEscenas(T?.ESCENAS ?? {}); }).catch(() => {});
    return () => { vivo = false; };
  }, [temaId]);
  const ids = nodos.map((n) => n.id).join(",");
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const mascotas = useMemo(() => mascotasDelCamino(ids ? ids.split(",") : [], escenas), [ids, escenas]);
  return (
    <div data-camino-macro2026={temaId}>
      <p className="da26-rotulo da26-mono" style={{ margin: "0 0 4px" }}>MACROECONOMÍA · HACER</p>
      <h1 style={{ font: "700 22px/28px var(--planck-font-sans, system-ui)", margin: "0 0 12px" }}>{TEMAS_2026[temaId].titulo}</h1>
      <CaminoHacer nodos={nodos} onAbrir={(id) => ir(temaId, HACER, id)} vacio="Este tema todavía no tiene retos." mascotas={mascotas} />
    </div>
  );
}

function RetoHacer({ temaId, id }) {
  const ir = useContext(IrContexto);
  const tema = TEMAS_2026[temaId];
  const pieza = tema.piezas.find((p) => p.id === id);
  const Componente = tema.componentes[id];
  const video = useMemo(() => videoDeRepasoMacro(id), [id]);
  const { pedirCuenta } = useAuth();
  const [recompensa, celebrar, celebrando] = useRecompensa();
  const resumen = useResumenDePartida(MATERIA, celebrando);
  const [intento, setIntento] = useState(0);
  const [cerrada, setCerrada] = useState(null);
  const volver = () => { resumen.limpiar(); ir(temaId, HACER); };
  const ctx = resumen.contexto(id, volver);
  const repetir = () => { resumen.limpiar(); setCerrada(null); setIntento((n) => n + 1); };

  const completar = async ({ pct, detalle, duracionMs }) => {
    setCerrada({ pct });
    const clas = clasificacionDe(MATERIA, temaId, id);
    celebrar(clas?.dificultad, id);
    const res = await resumen.registrar({ actividadId: id, clasificacion: clas, pct, detalle }, () =>
      registrarActividadCompletada(clas, {
        materiaId: MATERIA, temaId, actividadId: id, porcentajeAciertos: pct, duracionMs, detalle,
      }));
    if (res?.motivo === "sin-sesion") pedirCuenta("guardar tus FP");
  };

  let cuerpo;
  if (!cerrada) {
    cuerpo = (
      <Suspense fallback={<div className="da26-tarjeta" style={{ minHeight: 320 }} />}>
        <Componente key={intento} onTerminar={completar} />
      </Suspense>
    );
  } else if (!ctx.activa || caeAlCierreDeSiempre(ctx)) {
    /* El cierre de siempre: cuando la pantalla de resumen no aplica. */
    cuerpo = (
      <div className="da26-tarjeta" data-cierre-macro2026={id}>
        <p style={{ margin: "0 0 4px", fontSize: 16 }}>Terminaste «{pieza.nombre}».</p>
        <p className="da26-mono" style={{ margin: "0 0 12px", fontSize: 20 }}>{cerrada.pct} %</p>
        <div className="da26-nav">
          <Boton onClick={repetir}>Repetir</Boton>
          <Boton primario onClick={volver}>Volver a los retos</Boton>
        </div>
        <TarjetaRepasar pct={cerrada.pct} />
      </div>
    );
  } else {
    cuerpo = (
      <div className="da26-tarjeta" data-cierre-macro2026={id}>
        <ContextoResumen.Provider value={ctx}>
          <PantallaResumen onRepetir={repetir} />
        </ContextoResumen.Provider>
        <TarjetaRepasar pct={cerrada.pct} />
      </div>
    );
  }

  return (
    <ProveedorRepaso video={video}>
      <FilaVolver><Boton onClick={volver} data-volver-camino>‹ Retos</Boton><ChipRepasar /></FilaVolver>
      {recompensa}
      {cuerpo}
    </ProveedorRepaso>
  );
}

export default function TemaMacro2026({ temaId, modo = null, extra = null, onBack, onIr = null }) {
  const tema = TEMAS_2026[temaId];
  const mitad = modo === HACER ? HACER : APRENDER;
  const id = extra ? String(extra).split("?")[0] : null;
  const pieza = id && tema?.publicada(id) && tema.componentes[id] ? tema.piezas.find((p) => p.id === id && p.tipo === mitad) : null;
  return (
    <FondoPagina tema={pieza ? ESCENA_DE_TEMA[temaId] : null} style={{ color: INK }}>
      <IrContexto.Provider value={onIr ? (t, m, i = null) => onIr(t, m, i) : irPorHash}>
      <Raiz data-macro2026-publicado={temaId}>
        <div style={{ padding: "16px 16px 56px", maxWidth: pieza && mitad === APRENDER && simuladorDe(pieza.id) ? 1112 : 672, margin: "0 auto" }}>
          {!pieza && <FilaVolver><Boton onClick={onBack} data-volver-indice>‹ Macroeconomía</Boton></FilaVolver>}
          {pieza && mitad === HACER && <RetoHacer key={pieza.id} temaId={temaId} id={pieza.id} />}
          {pieza && mitad === APRENDER && <PiezaAprender key={pieza.id} temaId={temaId} id={pieza.id} />}
          {!pieza && mitad === HACER && <CaminoRetos temaId={temaId} />}
          {!pieza && mitad === APRENDER && <ListaAprender temaId={temaId} />}
        </div>
      </Raiz>
      </IrContexto.Provider>
    </FondoPagina>
  );
}
