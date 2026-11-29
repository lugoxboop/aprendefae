import { useState, useCallback, lazy, Suspense } from "react";
import Bruno from "./bruno/Bruno.jsx";
import { FAE } from "./theme.js";
import { NavigationContext } from "./navigation.js";
import { useRuta, vistaDeTema } from "./ruta.js";

/* La pantalla de entrada se carga de forma estática: es lo primero que ve el estudiante. */
import HomeScreen from "./components/HomeScreen.jsx";
import QueEsView from "./components/QueEsView.jsx";

/*
 * El indicador de cuenta y el diálogo de login acompañan a todas las vistas, y
 * los monta `wrap` para que queden DENTRO del proveedor de navegación. Si se
 * montan fuera —como estaban, desde main.jsx— el contexto les llega en null y
 * sus acciones de navegación no hacen nada, en silencio.
 */
import AccountControl from "./components/auth/AccountControl.jsx";
import AuthDialog from "./components/auth/AuthDialog.jsx";
import AvisoFP from "./components/shared/AvisoFP.jsx";
import MomentoRacha from "./components/racha/MomentoRacha.jsx";

/*
 * Cada índice de materia trae su propio fondo animado, así que se cargan aparte:
 * la escena 3D de ajedrez solo se descarga si el estudiante abre esa materia.
 */
const MacroTopicIndex = lazy(() => import("./components/MacroTopicIndex.jsx"));
const EstrategiaTopicIndex = lazy(() => import("./components/EstrategiaTopicIndex.jsx"));
const ContabilidadTopicIndex = lazy(() => import("./components/ContabilidadTopicIndex.jsx"));
const PensamientoSistemicoView = lazy(() => import("./components/PensamientoSistemicoView.jsx"));
const IcebergView = lazy(() => import("./components/IcebergView.jsx"));
const PorterView = lazy(() => import("./components/PorterView.jsx"));
const PerfilView = lazy(() => import("./components/PerfilView.jsx"));
const TiendaView = lazy(() => import("./components/tienda/TiendaView.jsx"));
const AmigosView = lazy(() => import("./components/social/AmigosView.jsx"));
const SalasView = lazy(() => import("./components/entreno/SalasView.jsx"));
const IntroContabilidadView = lazy(() => import("./components/IntroContabilidadView.jsx"));
const CuentasDebeHaberView = lazy(() => import("./components/CuentasDebeHaberView.jsx"));
const ContabilidadTema3View = lazy(() => import("./components/ContabilidadTema3View.jsx"));
const ContabilidadT4View = lazy(() => import("./components/ContabilidadT4View.jsx"));
const ContabilidadTema5View = lazy(() => import("./components/ContabilidadTema5View.jsx"));
const ContabilidadTema6View = lazy(() => import("./components/ContabilidadTema6View.jsx"));
const ContabilidadT7_1View = lazy(() => import("./components/ContabilidadT7_1View.jsx"));
const ContabilidadT7_2View = lazy(() => import("./components/ContabilidadT7_2View.jsx"));
const ContabilidadT7_3View = lazy(() => import("./components/ContabilidadT7_3View.jsx"));
/* El repaso del capítulo 5 (Célula E): el banco de ejercicios, solo Hacer. */
const RepasoCapitulo5View = lazy(() => import("./components/RepasoCapitulo5View.jsx"));
const RepasoView = lazy(() => import("./components/repaso/RepasoView.jsx"));
const PanelDocente = lazy(() => import("./components/docente/PanelDocente.jsx"));
const VivoEstudiante = lazy(() => import("./components/vivo/VivoEstudiante.jsx"));
const VivoProfesor = lazy(() => import("./components/vivo/VivoProfesor.jsx"));

/* Macroeconomía 2026: vista previa de lo que aún no se publica, solo por dirección (#/macro-2026). */
const VistaPreviaMacro2026 = lazy(() => import("./macro2026/VistaPrevia.jsx"));
/* Gestión de Proyectos: la materia publicada (27-nov, orden de Mateo) y, en #/gestion-proyectos/previa, la vista previa interna. */
const MateriaGestionProyectos = lazy(() => import("./gestion-proyectos/Materia.jsx"));
const VistaPreviaGestionProyectos = lazy(() => import("./gestion-proyectos/VistaPrevia.jsx"));
/* El simulador «Arma tu acta», dentro del sitio (#/gestion-proyectos/acta). */
const ArmaTuActa = lazy(() => import("./gestion-proyectos/simulador/ArmaTuActa.jsx"));
/* Gestión de Proyectos, cada Hacer publicada: #/gestion-proyectos/hacer/<id> (el camino está en Materia.jsx). */
const HacerGestionProyectos = lazy(() => import("./gestion-proyectos/Hacer.jsx"));
/* Gestión de Proyectos como Macroeconomía (28-nov): índice de temas y cada tema con Aprender y Hacer. */
const IndiceGestionProyectos = lazy(() => import("./gestion-proyectos/IndiceGP.jsx"));
/* Su Repaso Diario (29-nov): RepasoView con el pool de GP ya registrado. */
const RepasoGestionProyectos = lazy(() => import("./gestion-proyectos/repaso/RepasoGP.jsx"));
const TemaGestionProyectos = lazy(() => import("./gestion-proyectos/TemaGP.jsx"));
const TEMAS_GP = new Set(["gp-fundamentos", "gp-inicio", "gp-planificacion", "gp-ejecucion", "gp-monitoreo-control", "gp-cierre"]);
/* Macroeconomía 2026, lo publicado de cada tema: solo las piezas de PUBLICADAS_T1 / PUBLICADAS_T2. */
const TemaMacro2026 = lazy(() => import("./macro2026/TemaMacro2026.jsx"));
const RepasoMacroView = lazy(() => import("./macro2026/repaso/RepasoMacroView.jsx"));

/*
 * ═══════════ QUÉ VISTAS LLEVAN TÍTULO EN LA CABECERA ═══════════
 *
 * Las que lo llevan usan el header compacto en pantallas estrechas: sin logo,
 * sin divisor y con la pastilla de cuenta encogida a solo los FP. La lista vive
 * aquí porque es App quien sabe qué vista está puesta, y la pastilla se pinta
 * fuera del árbol de la vista —no puede deducirlo mirando a su alrededor—.
 *
 * NO ESTÁN el perfil, la Tienda ni el panel docente, aunque sus cabeceras
 * también tienen un título: la tabla de variantes de Xeno pone el perfil con la
 * pastilla completa, y sus cabeceras no llevan insignia ni compiten por el
 * ancho como las de actividad. Queda anotado porque la regla general, leída al
 * pie de la letra, los incluiría.
 */
/* Las vistas de Contabilidad: llevan la reserva de la banda de la ficha (#349). */
const VISTAS_CONTABILIDAD = new Set([
  "contabilidad", "introduccion-contabilidad", "cuentas-debe-haber", "ingresos-gastos-y-caja",
  "efectivo-caja-menor-bancos", "activos-financieros", "cuentas-por-cobrar",
  "inventarios-periodico", "inventarios-permanente", "inventarios-descuentos-nic2", "repaso-capitulo-5",
]);

/* Bruno no sale en el inicio, los índices de materia ni las páginas de cuenta: ahí no hay actividad que orientar. */
const VISTAS_SIN_BRUNO = new Set(["home", "macroeconomia", "pensamiento-estrategico", "contabilidad", "docente", "que-es", "perfil", "tienda", "vivo", "vivo-profesor", "salas", "macro-2026", "gestion-proyectos", "gp-fundamentos", "gp-inicio", "gp-planificacion", "gp-ejecucion", "gp-monitoreo-control", "gp-cierre", "repaso-diario-gestion-proyectos"]);
const VISTAS_PE = new Set(["pensamiento-sistemico", "modelo-iceberg", "fuerzas-porter"]);
const materiaDeVista = (v) => (VISTAS_CONTABILIDAD.has(v) || v === "repaso-diario-contabilidad" ? "Contabilidad" : VISTAS_PE.has(v) ? "Pensamiento Estratégico" : "Macroeconomía");

const VISTAS_CON_TITULO = new Set([
  "macroeconomia", "pensamiento-estrategico", "contabilidad",
  "demanda-agregada",
  "politica-economica",
  "politica-fiscal",
  "politica-monetaria",
  "politica-cambiaria",
  "pensamiento-sistemico", "modelo-iceberg", "fuerzas-porter",
  "introduccion-contabilidad",
  "cuentas-debe-haber",
  "ingresos-gastos-y-caja",
  "efectivo-caja-menor-bancos",
  "activos-financieros",
  "cuentas-por-cobrar",
  "inventarios-periodico",
  "inventarios-permanente",
  "inventarios-descuentos-nic2",
  "repaso-capitulo-5",
  "repaso-diario-contabilidad",
  "repaso-diario-macro",
  "repaso-diario-gestion-proyectos",
]);

export default function App() {
  /*
   * ═══════════ LA VISTA VIVE EN LA URL, NO EN ESTADO SUELTO ═══════════
   *
   * Antes era un useState y recargar devolvía a la portada desde cualquier
   * punto, con el botón atrás sacando del sitio porque no había ni una entrada
   * de historial que retroceder. Ahora la URL manda: recargar deja donde
   * estabas y atrás retrocede un paso.
   *
   * setView sigue existiendo con el mismo nombre y la misma forma —una función
   * de un argumento— para no tocar las llamadas repartidas por el archivo. Lo
   * que cambia es lo que hace por dentro.
   */
  const [ruta, navegar] = useRuta();
  const view = ruta.vista;
  const setView = useCallback((vista) => navegar(vista, null), [navegar]);

  /* A dónde vuelve el perfil o el panel docente: a donde estaba, no al inicio. */
  const [prevView, setPrevView] = useState("home");
  /*
   * Con qué mitad del tema se entró: "aprender", "hacer", o null cuando el tema
   * no tiene las dos y se entra directo. Lo elige la tarjeta partida del índice
   * y lo consume la vista del tema para filtrar sus mecánicas.
   */
  const modoTema = ruta.modo;

  /* Entrar a un tema, con o sin mitad elegida. */
  const abrirTema = (topicId, modo = null) => navegar(topicId, modo);

  const goHome = () => setView("home");

  /*
   * El logo y el indicador de cuenta viven fuera del árbol de vistas, así que
   * navegan por contexto en vez de recibir callbacks.
   */
  const navigation = {
    goHome,
    irAPerfil: () => { setPrevView(view); setView("perfil"); },
    irAPanelDocente: () => { setPrevView(view); setView("docente"); },
    /* La Tienda. Se entra desde el perfil y desde la pestaña «Nivel» del selector. */
    irATienda: () => { setPrevView(view); setView("tienda"); },
    /*
     * La navegación con estado en el hash. La usan los dos enlaces que cruzan
     * entre una actividad y su rendimiento; `prevView` se recuerda igual que
     * con el perfil, para que volver del panel devuelva a donde se estaba.
     */
    irA: (vista, modo = null, extra = null) => {
      setPrevView(view);
      navegar(vista, modo, { extra });
    },
    /*
     * A2: el nodo abierto de un tema, en la URL —ver useNodoEnRuta—.
     * REEMPLAZA la entrada en vez de empujar otra: abrir un juego no es una
     * página nueva para el botón atrás. Existe para que recargar devuelva al
     * camino con ese nodo a la vista.
     */
    marcarNodo: (extra) => navegar(view, ruta.modo, { extra, reemplazar: true }),
  };
  const siteFallback = <div style={{ minHeight: "100vh", backgroundColor: FAE.bg }} />;
  const wrap = (node) => (
    <NavigationContext.Provider value={navigation}>
      {/*
        * La banda de la ficha de FP (#349). En Contabilidad todo destino de un
        * desplazamiento automático —scrollIntoView, o un focus() que mueve la
        * pantalla— aterriza 84 px más abajo, fuera de la ficha. Va por CSS y
        * no destino por destino porque son casi cien. Macro no entra.
        *
        * EL ENVOLTORIO YA NO LLEVA `display: contents`, y es a propósito: un
        * elemento con contents no genera caja, y lo que no tiene caja no se
        * puede animar. Como la entrada de vista vive en este mismo div, hacía
        * falta una caja de verdad. Un div en flujo normal alrededor de una
        * vista que ya trae su propio `min-height: 100vh` no cambia nada del
        * diseño, y el selector de la reserva es `.fae-reserva-ficha *`, que
        * funciona igual con caja que sin ella.
        */}
      {/*
        * La entrada de CUALQUIER vista, incluidas las que nadie coreografió.
        * `key={view}` es lo que la hace funcionar: sin ella React reutiliza el
        * div al cambiar de pantalla, la animación no se reinicia y solo se
        * vería la primera vez de la sesión.
        *
        * La clase va DENTRO del envoltorio de la ficha y no fuera, para no
        * meter un elemento entre `display: contents` y la vista.
        */}
      <div className={`fae-vista-entra${VISTAS_CONTABILIDAD.has(view) ? " fae-reserva-ficha" : ""}`} key={view}>
        {node}
      </div>
      <AccountControl conTitulo={VISTAS_CON_TITULO.has(view)} />
      {/* Bruno, el tutor: solo dentro de un tema, donde hay actividades. */}
      {!VISTAS_SIN_BRUNO.has(view) && <Bruno materia={materiaDeVista(view)} tema={view} />}
      <AuthDialog />
      {/* Escucha al motor de FP y confirma en pantalla. Se monta una sola vez. */}
      <AvisoFP />
      {/* Va aparte del aviso de FP: uno es la esquina, el otro el centro. */}
      <MomentoRacha />
    </NavigationContext.Provider>
  );

  if (view === "macroeconomia") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <MacroTopicIndex
          onOpenTopic={(topicId, modo) => {
            /*
             * Desde el 22-nov-2026 los temas son los de Macro 2026 (Demanda
             * agregada y Política económica), cada uno con su vista
             * (TemaMacro2026, por mitad: aprender u hacer). Si un
             * tema nuevo tiene una vista por mitad, la excepción va en
             * vistaDeTema(), la misma que usa el panel.
             */
            abrirTema(vistaDeTema(topicId, modo) ?? topicId, modo);
          }}
        />
      </Suspense>
    );
  }

  if (view === "gestion-proyectos") {
    const volverAGestion = () => navegar("gestion-proyectos");
    /* Al volver de un reto se cae en su tema, en la mitad Hacer y en su capítulo. */
    const volverDelReto = (pieza) => (pieza?.moduloId
      ? navegar(pieza.moduloId, "hacer", { extra: pieza.capitulo ? `cap-${pieza.capitulo}` : null })
      : volverAGestion());
    return wrap(
      <Suspense fallback={siteFallback}>
        {ruta.modo === "hacer" && ruta.extra
          ? <HacerGestionProyectos key={ruta.extra} extra={ruta.extra} onBack={volverDelReto} />
          : ruta.extra === "previa"
            ? <VistaPreviaGestionProyectos onBack={goHome} />
            : ruta.extra === "acta"
              ? <ArmaTuActa onBack={() => navegar("gp-inicio", "aprender")} />
              : ruta.extra === "pagina"
                /* La página única de antes (27-nov), por dirección: no se borra. */
                ? <MateriaGestionProyectos onBack={goHome} onAbrirHacer={(id) => navegar("gestion-proyectos", "hacer", { extra: id })} onSimulador={() => navegar("gestion-proyectos", null, { extra: "acta" })} />
                : <IndiceGestionProyectos onOpenTopic={abrirTema} />}
      </Suspense>
    );
  }

  if (TEMAS_GP.has(view)) {
    return wrap(
      <Suspense fallback={siteFallback}>
        <TemaGestionProyectos
          key={view}
          moduloId={view}
          modo={modoTema}
          extra={ruta.extra}
          onBack={() => navegar("gestion-proyectos")}
          onIr={(vista, modo, extra = null) => navegar(vista, modo, { extra })}
          onAbrirReto={(id) => navegar("gestion-proyectos", "hacer", { extra: id })}
          onSimulador={() => navegar("gestion-proyectos", null, { extra: "acta" })}
        />
      </Suspense>
    );
  }

  if (view === "macro-2026") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <VistaPreviaMacro2026 extra={ruta.extra} onBack={goHome} />
      </Suspense>
    );
  }

  if (view === "demanda-agregada" || view === "politica-economica" || view === "politica-fiscal" || view === "politica-monetaria" || view === "politica-cambiaria") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <TemaMacro2026 key={view} temaId={view} modo={modoTema} extra={ruta.extra} onBack={() => setView("macroeconomia")} onIr={(vista, modo, extra) => navegar(vista, modo, { extra })} />
      </Suspense>
    );
  }

  if (view === "pensamiento-estrategico") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <EstrategiaTopicIndex onOpenTopic={abrirTema} />
      </Suspense>
    );
  }

  if (view === "contabilidad") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <ContabilidadTopicIndex onOpenTopic={abrirTema} />
      </Suspense>
    );
  }

  /*
   * El primer tema de Contabilidad, con sus dos mitades como los demás.
   *
   * Y AHORA TAMBIÉN CON `wrap`, que le faltaba. Era la única de las 23 vistas
   * que devolvía sin envolver, así que al entrar aquí desaparecían la ficha de
   * la cuenta, el aviso de FP, el momento de racha, el diálogo de acceso y el
   * contexto de navegación. Lo peor no era la ficha: este tema tiene siete
   * juegos que dan FP, y quien los ganaba aquí no veía ninguna confirmación.
   * Se notó midiendo la ficha para #349 — en T1 no aparecía, y la causa no
   * era la ficha.
   */
  if (view === "introduccion-contabilidad") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <IntroContabilidadView modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  if (view === "cuentas-debe-haber") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <CuentasDebeHaberView modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  /* El Tema 3 de Contabilidad: por ahora, su primera pieza de Aprender. */
  if (view === "ingresos-gastos-y-caja") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <ContabilidadTema3View modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  /* T4 de Contabilidad (Célula D): sus piezas de Aprender, A0 y A1. */
  if (view === "efectivo-caja-menor-bancos") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <ContabilidadT4View modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  /* El Tema 5 de Contabilidad (Célula B): por ahora, su pieza 1 de Aprender. Catálogo: decide Erwin. */
  if (view === "activos-financieros") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <ContabilidadTema5View modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  /* El Tema 6 de Contabilidad (Célula B): su pieza 1 de Aprender y su act. 1 de Hacer. Catálogo: decide Erwin. */
  if (view === "cuentas-por-cobrar") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <ContabilidadTema6View modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  /* T7-1 de Contabilidad (Célula C): por ahora, su pieza 1 de Aprender. */
  if (view === "inventarios-periodico") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <ContabilidadT7_1View modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  /* T7-2 de Contabilidad (Célula C): sus piezas de Aprender y sus actividades de Hacer. */
  if (view === "inventarios-permanente") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <ContabilidadT7_2View modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  /* T7-3 de Contabilidad (Célula C): sus piezas de Aprender y sus actividades de Hacer. */
  if (view === "inventarios-descuentos-nic2") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <ContabilidadT7_3View modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  /* El repaso del capítulo 5 (Célula E): solo Hacer, así que no lleva modo. */
  if (view === "repaso-capitulo-5") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <RepasoCapitulo5View nodoInicial={ruta.extra} onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  if (view === "pensamiento-sistemico") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <PensamientoSistemicoView modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("pensamiento-estrategico")} />
      </Suspense>
    );
  }

  if (view === "modelo-iceberg") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <IcebergView modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("pensamiento-estrategico")} />
      </Suspense>
    );
  }

  /* El Repaso Diario de Contabilidad: el mismo motor, su propio pool (repasos.js). */
  if (view === "repaso-diario-contabilidad") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <RepasoView idRepaso="repaso-diario-contabilidad" onBack={() => setView("contabilidad")} />
      </Suspense>
    );
  }

  /* El Repaso Diario de Macro 2026: el mismo motor, con la ronda del economista (src/macro2026/repaso/). */
  if (view === "repaso-diario-macro") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <RepasoMacroView onBack={() => setView("macroeconomia")} />
      </Suspense>
    );
  }

  /* El Repaso Diario de Gestión de Proyectos: el mismo motor, solo con lo que el estudiante ya respondió (repasos.js · soloVistos). */
  if (view === "repaso-diario-gestion-proyectos") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <RepasoGestionProyectos onBack={() => navegar("gestion-proyectos")} />
      </Suspense>
    );
  }

  if (view === "docente") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <PanelDocente
          actividadInicial={ruta.extra}
          onBack={() => setView(prevView === "docente" ? "home" : prevView)}
        />
      </Suspense>
    );
  }

  if (view === "que-es") {
    /* Se vuelve a la portada y no al historial: se entra aquí desde el pie,
     * y el pie está en la portada. */
    return wrap(<QueEsView onBack={goHome} />);
  }

  /*
   * La clase en vivo (0159). El estudiante entra por #/vivo, o por #/vivo/123456
   * desde el QR del tablero; el profesor abre su tablero desde el panel.
   */
  if (view === "vivo") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <VivoEstudiante codigoInicial={ruta.extra} onBack={goHome} />
      </Suspense>
    );
  }

  if (view === "vivo-profesor") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <VivoProfesor materiaInicial={ruta.extra} onBack={() => setView("docente")} />
      </Suspense>
    );
  }

  if (view === "perfil") {
    return wrap(
      <Suspense fallback={siteFallback}>
        {/*
          Volver devuelve a donde estaba el estudiante, no siempre al inicio.

          `seccion` es el tercer segmento del hash: #/perfil/avatar entra
          directo al selector de avatar, sin pasar por apodo y nombre real. Lo
          usa «Mi avatar» del menú de cuenta.
        */}
        <PerfilView
          seccion={ruta.extra}
          onBack={() => setView(prevView === "perfil" ? "home" : prevView)}
        />
      </Suspense>
    );
  }

  if (view === "tienda") {
    return wrap(
      <Suspense fallback={siteFallback}>
        {/* Se entra desde el perfil o desde el selector de avatar; vuelve a donde estaba. */}
        <TiendaView onBack={() => setView(prevView === "tienda" ? "perfil" : prevView)} />
      </Suspense>
    );
  }

  if (view === "amigos") {
    return wrap(
      <Suspense fallback={siteFallback}>
        {/* Destino propio, desde el menú de cuenta; vuelve a donde estaba. */}
        <AmigosView onBack={() => setView(prevView === "amigos" ? "home" : prevView)} />
      </Suspense>
    );
  }

  /* Las salas de entrenamiento (0172): #/salas, #/salas/<código>, #/salas/duelo-<amigo>. */
  if (view === "salas") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <SalasView extra={ruta.extra} onBack={() => setView(prevView === "salas" ? "amigos" : prevView)} />
      </Suspense>
    );
  }

  if (view === "fuerzas-porter") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <PorterView modo={modoTema} nodoInicial={ruta.extra} onBack={() => setView("pensamiento-estrategico")} />
      </Suspense>
    );
  }

  /*
   * La portada, y también la salida por defecto. ruta.js filtra los hashes que
   * no son vistas conocidas, así que llegar aquí con otra cosa no debería
   * pasar; si pasa, se ve la portada y no una pantalla en blanco.
   */
  return wrap(<HomeScreen onSelectSubject={(subject) => setView(subject)} onQueEs={() => setView("que-es")} />);
}
