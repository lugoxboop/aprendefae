import { useState, useCallback, useLayoutEffect, lazy, Suspense } from "react";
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
import { useAuthOpcional } from "./auth/AuthProvider.jsx";
import { supabaseConfigurado } from "./lib/supabase.js";
import { useAccesoDocente } from "./docente/useAccesoDocente.js";
import { facultadDe, esAdministrador, leerVistaAdmin, guardarVistaAdmin } from "./facultades/facultades.js";
import { vistaPermitida, facultadPrevia, fijarFacultadPrevia, FACULTAD_HISTORICA } from "./facultades/estructura.js";
import { equipoVe } from "./materias/registro.js";
import { SelectorFacultadContext } from "./components/entrada/SelectorFacultad.jsx";
import EntradaPlanck from "./components/entrada/EntradaPlanck.jsx";
import AvisoFP from "./components/shared/AvisoFP.jsx";
import MomentoRacha from "./components/racha/MomentoRacha.jsx";

/*
 * Cada índice de materia trae su propio fondo animado, así que se cargan aparte:
 * la escena 3D de ajedrez solo se descarga si el estudiante abre esa materia.
 */
/* Fundamentos y el mapa de bases, vista previa interna (#/fundamentos): solo por dirección. */
const FundamentosView = lazy(() => import("./bases/FundamentosView.jsx"));
/* La plantilla de materias (9-dic-2026): toda materia de temas/<materia>/materia.json, en una sola vista. */
const VistaMateria = lazy(() => import("./materias/VistaMateria.jsx"));
const MacroTopicIndex = lazy(() => import("./components/MacroTopicIndex.jsx"));
const EstrategiaTopicIndex = lazy(() => import("./components/EstrategiaTopicIndex.jsx"));
const PensamientoSistemicoView = lazy(() => import("./components/PensamientoSistemicoView.jsx"));
const IcebergView = lazy(() => import("./components/IcebergView.jsx"));
const PorterView = lazy(() => import("./components/PorterView.jsx"));
const PerfilView = lazy(() => import("./components/PerfilView.jsx"));
const TiendaView = lazy(() => import("./components/tienda/TiendaView.jsx"));
const AmigosView = lazy(() => import("./components/social/AmigosView.jsx"));
const SalasView = lazy(() => import("./components/entreno/SalasView.jsx"));
const JugarView = lazy(() => import("./components/juego/JugarView.jsx"));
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
const RepasoLogistica = lazy(() => import("./logistica/repaso/RepasoLog.jsx"));
const TemaGestionProyectos = lazy(() => import("./gestion-proyectos/TemaGP.jsx"));
/* Logística (2-dic-2026): índice, cada tema con Aprender y Hacer, y cada reto. */
const IndiceLogistica = lazy(() => import("./logistica/IndiceLogistica.jsx"));
const TemaLogistica = lazy(() => import("./logistica/Tema.jsx"));
const HacerLogistica = lazy(() => import("./logistica/Hacer.jsx"));
const TEMAS_LOG = new Set(["log-planeacion", "log-pronosticos", "log-inventarios", "log-repaso"]);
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
/* Bruno no sale en el inicio, los índices de materia ni las páginas de cuenta: ahí no hay actividad que orientar. */
const VISTAS_SIN_BRUNO = new Set(["home", "macroeconomia", "pensamiento-estrategico", "docente", "que-es", "perfil", "tienda", "vivo", "vivo-profesor", "salas", "jugar", "macro-2026", "gestion-proyectos", "gp-fundamentos", "gp-inicio", "gp-planificacion", "gp-ejecucion", "gp-monitoreo-control", "gp-cierre", "repaso-diario-gestion-proyectos", "logistica", "log-planeacion", "log-pronosticos", "log-inventarios", "log-repaso", "repaso-diario-logistica"]);
const VISTAS_PE = new Set(["pensamiento-sistemico", "modelo-iceberg", "fuerzas-porter"]);
const materiaDeVista = (v) => (v === "fundamentos" ? "Matemáticas (Fundamentos)" : VISTAS_PE.has(v) ? "Pensamiento Estratégico" : "Macroeconomía");

const VISTAS_CON_TITULO = new Set([
  "macroeconomia", "pensamiento-estrategico",
  /*
   * Los índices de Proyectos y Logística (3-dic-2026): les faltaba estar
   * aquí, así que la pastilla de FP salía completa y tapaba el «‹ Inicio»
   * (captura de Mateo en Logística). Con título, la pastilla va compacta y
   * la cabecera le reserva su hueco, igual que en Macroeconomía.
   */
  "gestion-proyectos", "logistica",
  "demanda-agregada",
  "politica-economica",
  "politica-fiscal",
  "politica-monetaria",
  "politica-cambiaria",
  "pensamiento-sistemico", "modelo-iceberg", "fuerzas-porter",
  "repaso-diario-macro",
  "repaso-diario-gestion-proyectos",
  "repaso-diario-logistica",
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

  /*
   * PANTALLA NUEVA, ARRIBA DEL TODO (Erwin, 1-dic-2026). Nada devolvía el
   * desplazamiento al cambiar de vista: la pantalla nueva heredaba el de la
   * anterior y solo quedaba arriba si por casualidad la espera de carga la
   * acortaba. Medido a 320: de la portada bajada a Logística, se abría en el
   * tema 2, sin cabecera. Es de layout para que pase antes de la foto de la
   * transición de vista, que corre dentro del mismo flushSync.
   */
  /*
   * LA PANTALLA, no solo la vista. Las materias de la plantilla (las de
   * Gobierno) viven todas en la vista «materia»: su índice, cada tema y cada
   * pieza se distinguen por la dirección. Sin esto, un tema se abría con el
   * desplazamiento del índice y saltaba arriba (lo vio el verificador, 10-dic).
   * En las vistas de siempre la pantalla es la vista y nada cambia.
   */
  const extraMateria = view === "materia" ? String(ruta.extra ?? "").split("?")[0] : "";
  const pantalla = view === "materia" ? `materia:${extraMateria.split(".").slice(0, 2).join(".")}` : view;
  useLayoutEffect(() => {
    if (typeof window !== "undefined") window.scrollTo(0, 0);
  }, [view, extraMateria]);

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
        * La entrada de CUALQUIER vista, incluidas las que nadie coreografió.
        * `key={view}` es lo que la hace funcionar: sin ella React reutiliza el
        * div al cambiar de pantalla, la animación no se reinicia y solo se
        * vería la primera vez de la sesión.
        */}
      <SelectorFacultadContext.Provider value={verSelector ? { actual: facultad, onCambiar: cambiarVistaAdmin } : null}>
        <div className="fae-vista-entra" key={pantalla}>
          {node}
        </div>
      </SelectorFacultadContext.Provider>
      <AccountControl conTitulo={VISTAS_CON_TITULO.has(view)} />
      {/* Bruno, el tutor: solo dentro de un tema, donde hay actividades. */}
      {!VISTAS_SIN_BRUNO.has(view) && (facultad === FACULTAD_HISTORICA || view === "materia") && !(view === "materia" && String(ruta.extra ?? "").split(".").length < 3) && (
        <Bruno materia={view === "materia" ? String(ruta.extra ?? "").split(".")[0] : materiaDeVista(view)} tema={view === "materia" ? String(ruta.extra ?? "").split(".")[1] ?? view : view} />
      )}
      <AuthDialog />
      {/* Escucha al motor de FP y confirma en pantalla. Se monta una sola vez. */}
      <AvisoFP />
      {/* Va aparte del aviso de FP: uno es la esquina, el otro el centro. */}
      <MomentoRacha />
    </NavigationContext.Provider>
  );

  /*
   * ═══════════ EL DIFERENCIADOR DE CAMINOS (9-dic-2026, Mateo) ═══════════
   *
   * 1. Quien no ha entrado y abre la portada ve la ENTRADA DE PLANCK (Crear
   *    cuenta / Ingresar), no el hub de la FAE. Los enlaces directos a una
   *    materia siguen abriéndose sin cuenta, como siempre: un profesor puede
   *    seguir mandando el enlace de una actividad.
   * 2. Cada estudiante va a SU facultad. Uno de Gobierno no ve contenido de la
   *    FAE: desde cualquier vista de la FAE se le muestra su hub. Su perfil y
   *    la tienda son de la cuenta y siguen abiertos.
   * 3. Mientras se sabe si hay sesión (y, con sesión, de qué facultad es),
   *    la portada no pinta nada: así no se ve un instante la FAE ni la
   *    entrada a quien no le toca (el mismo cuidado que el apodo, ver
   *    esPrimerIngreso).
   *
   * Sin Supabase (desarrollo local) no hay cuentas: todo sigue como antes.
   */
  const auth = useAuthOpcional();
  /* Comparte la respuesta en memoria con AuthDialog y la cabecera: no pregunta dos veces. */
  const acceso = useAccesoDocente();
  const [vistaAdmin, setVistaAdmin] = useState(leerVistaAdmin);
  const conCuentas = supabaseConfigurado && Boolean(auth);
  const sinSaber = conCuentas && (auth.cargando || (auth.session && !auth.perfil && auth.leyendoPerfil));
  /*
   * Administración (Mateo, 9-dic): las dos cuentas de CORREOS_ADMIN eligen qué
   * hub ver con el selector de abajo a la izquierda. Solo cambia la vista en
   * este navegador; la facultad guardada no se toca.
   */
  const admin = conCuentas && esAdministrador(auth.session);
  const facultadPropia = conCuentas && auth.perfil ? facultadDe(auth.perfil) : FACULTAD_HISTORICA;
  /* El equipo también puede probar como otra facultad (?equipo=1&facultad=gri); un estudiante, nunca. */
  const facultad = facultadPrevia() ?? (admin ? (vistaAdmin ?? facultadPropia) : facultadPropia);
  /*
   * El selector también sale en modo equipo (?equipo=1), con o sin cuenta
   * (Mateo, 10-dic: «quiero el botón, no tocar la dirección»). Antes solo
   * salía con sesión de administrador y, si la dirección traía «facultad=»,
   * el botón no podía con ella: ahora la elección del botón manda.
   */
  const equipo = equipoVe();
  const verSelector = admin || equipo;
  const cambiarVistaAdmin = (id) => {
    if (admin) guardarVistaAdmin(id);
    if (equipo) fijarFacultadPrevia(id);
    setVistaAdmin(id); setView("home");
  };

  if (conCuentas && view === "home" && sinSaber) {
    return <div style={{ minHeight: "100vh", backgroundColor: "#121418" }} />;
  }
  /*
   * Detrás del registro (apodo y facultad) de una cuenta NUEVA va la portada
   * de Planck, no el hub de la FAE: quien todavía no eligió facultad no tiene
   * por qué ver la página de una (lo vio el verificador el 9-dic).
   */
  const registrando = conCuentas && Boolean(auth.session) && !auth.errorPerfil && (
    !auth.perfil ||
    /* A un docente no se le pide facultad: nunca se le tapa su inicio. */
    (!auth.perfil.facultad && !auth.perfil.mascota_especie && !acceso.esDocente && !acceso.pendiente)
  );
  /* El equipo que prueba como una facultad (?equipo=1&facultad=…) ve su hub aunque no haya entrado. */
  if (conCuentas && view === "home" && ((!auth.session && !facultadPrevia()) || registrando)) {
    return (
      <NavigationContext.Provider value={navigation}>
        <SelectorFacultadContext.Provider value={verSelector ? { actual: facultadPrevia(), onCambiar: cambiarVistaAdmin } : null}>
          <EntradaPlanck />
        </SelectorFacultadContext.Provider>
        <AuthDialog />
      </NavigationContext.Provider>
    );
  }
  /*
   * Cada estudiante en SU facultad (Erwin, 9-dic): lo que no es de su
   * facultad —ni de la cuenta, ni transversal como Fundamentos— lo devuelve a
   * su hub. Una materia de la plantilla se abre desde todas las facultades a
   * las que sirve; «¿Te perdiste?» puede llevar a Fundamentos desde cualquiera.
   */
  if (facultad !== FACULTAD_HISTORICA && (view === "home" || !vistaPermitida(view, ruta.extra, facultad))) {
    /* La misma portada de la FAE, con las materias de SU facultad (Mateo, 10-dic: «copia literal»). */
    return wrap(<HomeScreen facultad={facultad} onSelectSubject={(subject) => setView(subject)} onQueEs={() => setView("que-es")} onAbrirMateria={(id) => navegar("materia", null, { extra: id })} />);
  }
  if (facultad === FACULTAD_HISTORICA && !vistaPermitida(view, ruta.extra, facultad)) {
    return wrap(<HomeScreen onSelectSubject={(subject) => setView(subject)} onQueEs={() => setView("que-es")} onAbrirMateria={(id) => navegar("materia", null, { extra: id })} />);
  }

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

  if (view === "logistica") {
    return wrap(
      <Suspense fallback={siteFallback}>
        {ruta.modo === "hacer" && ruta.extra
          ? <HacerLogistica key={ruta.extra} extra={ruta.extra} onBack={(pz) => (pz?.moduloId ? navegar(pz.moduloId, "hacer") : navegar("logistica"))} />
          : <IndiceLogistica onOpenTopic={abrirTema} />}
      </Suspense>
    );
  }

  if (TEMAS_LOG.has(view)) {
    return wrap(
      <Suspense fallback={siteFallback}>
        <TemaLogistica
          key={view}
          temaId={view}
          modo={modoTema}
          extra={ruta.extra}
          onBack={() => navegar("logistica")}
          onIr={(vista, modo, extra = null) => navegar(vista, modo, { extra })}
          onAbrirReto={(id) => navegar("logistica", "hacer", { extra: id })}
        />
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

  if (view === "materia") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <VistaMateria modo={ruta.modo} extra={ruta.extra} onIr={(v, m, ex) => navegar(v, m, { extra: ex })} onBack={goHome} />
      </Suspense>
    );
  }

  if (view === "fundamentos") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <FundamentosView onBack={goHome} />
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

  /* El Repaso Diario de Logística: el mismo motor y la misma regla que el de GP. */
  if (view === "repaso-diario-logistica") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <RepasoLogistica onBack={() => navegar("logistica")} />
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

  /* El Caso del Día y los parches (0179): #/jugar y sus pantallas en `extra`. */
  if (view === "jugar") {
    return wrap(
      <Suspense fallback={siteFallback}>
        <JugarView extra={ruta.extra} onBack={() => setView(prevView === "jugar" ? "home" : prevView)} />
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
  return wrap(<HomeScreen onSelectSubject={(subject) => setView(subject)} onQueEs={() => setView("que-es")} onAbrirMateria={(id) => navegar("materia", null, { extra: id })} />);
}
