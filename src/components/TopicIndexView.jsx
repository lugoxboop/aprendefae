import { useContext, useState } from "react";
import { ChevronLeft } from "lucide-react";
import { NavigationContext } from "../navigation.js";
import { FAE } from "../theme.js";
import { ACTIVIDADES_TRANSVERSALES, APRENDER, EMPTY_TOPICS_MESSAGE, HACER, tieneContenidoDe, tiposDeTema } from "../data/subjects.js";
import SubjectCard from "./SubjectCard.jsx";
import TopicSplitCard from "./TopicSplitCard.jsx";
import Entrada, { EstiloEntrada, entrada } from "./shared/Entrada.jsx";

/*
 * Hasta dónde escalona la entrada de las tarjetas. Con 80 ms de paso, la
 * séptima ya entra a los 560 ms; de ahí en adelante todas entran a la vez.
 * Una materia de doce temas no puede tener la última tarjeta esperando casi
 * un segundo: eso deja de ser jerarquía y pasa a ser lentitud.
 */
const TOPE_ESCALON = 7;

/*
 * CUÁNTAS COLUMNAS, SEGÚN CUÁNTOS TEMAS (Magno, 3-dic-2026; Mateo: «la
 * estética del inicio me gusta mucho, llévala adentro de las materias»).
 * La misma cuadrícula de la portada (.fae-materias): tres en fila en
 * escritorio cuando los temas son 3, 5, 6 o más; de a dos cuando son 2 o 4
 * (cuatro en 3+1 dejarían una huérfana). La fila incompleta va centrada
 * (.fae-temas en home.css), nunca con un hueco al lado.
 */
export const columnasDeTemas = (n) => (n <= 2 || n === 4 ? 2 : 3);
import ActivityBadge from "./shared/ActivityBadge.jsx";
import BackgroundVeil from "./shared/BackgroundVeil.jsx";
import Logo from "./Logo.jsx";
import RankingFP from "./ranking/RankingFP.jsx";
import LigaBoard from "./ligas/LigaBoard.jsx";
import BannerRepaso from "./repaso/BannerRepaso.jsx";
import { marcaDeTema } from "./shared/contenidoNuevo.jsx";
import { CSS_IDENTIFICADOR } from "./shared/IdentificadorDeTema.jsx";
import { PastillaTema, identidadDeTema } from "./shared/TarjetaTema.jsx";

/*
 * Plantilla del índice de temas, compartida por las dos materias.
 * Lo único que cambia entre ellas es el contenido y el fondo animado,
 * que llega como nodo en `background`.
 */
export default function TopicIndexView({
  subjectId,
  name,
  accent,
  hoverBg,
  hoverBorder,
  background,
  topics,
  renderTopicIcon,
  /*
   * Sin píldoras en la cara cerrada cuando la tarjeta se parte (kit.md, el
   * sistema de identificadores). Un dato idéntico en las nueve tarjetas no
   * informa. Va como opción y NO por defecto porque esta vista también la usa
   * Macroeconomía, que tiene estudiantes reales: las demás materias no la
   * pasan y se ven igual.
   */
  sinPildorasAlCerrar = false,
  veilCenterAlpha,
  onOpenTopic,
}) {
  /*
   * Qué tarjeta está mostrando su elección. Solo una a la vez: dos tarjetas
   * abiertas en la misma rejilla convierten una decisión en un formulario.
   */
  const [abierta, setAbierta] = useState(null);
  const nav = useContext(NavigationContext);

  return (
    <>
      {/* Una vez por página, no una por tarjeta: el movimiento y sus colores. */}
      <style>{CSS_IDENTIFICADOR}</style>
      {/*
        Por debajo de 360 px el botón «Inicio» se queda en la flecha sola, el
        mismo círculo de 44 px que el volver de los temas. Medido a 320: con la
        palabra puesta, a «Pensamiento Estratégico» le quedaban 82 px y se
        partía a media palabra («Pensamie-nto»). Sin ella le quedan 128 y
        entra en dos renglones. Para el lector, el nombre sigue en aria-label.
      */}
      <style>{`@media (max-width: 359px) { .fae-boton-inicio { width: 44px; padding: 0 !important; justify-content: center; } .fae-boton-inicio__texto { display: none; } }`}</style>
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        background: FAE.bg,
        fontFamily: "Inter, sans-serif",
        color: FAE.text,
        overflow: "hidden",
      }}
    >
      {background}
      <BackgroundVeil centerAlpha={veilCenterAlpha} />

      <EstiloEntrada />

      <div
        className="fae-indice-hoja"
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          padding: "clamp(18px, 3vh, 30px) 24px clamp(18px, 3vh, 34px)",
        }}
      >
        {/*
          El logo hace de regreso al inicio: aquí no hay botón de volver aparte.

          Por eso la cabecera lleva `fae-sin-volver`. La regla del header
          compacto esconde el logo en pantallas estrechas porque «el botón de
          volver ya cubre la salida», y aquí esa premisa no se cumple: el logo
          ES la salida. Esconderlo dejaría al estudiante dentro del índice sin
          forma de ir al inicio. Lo demás de la regla —sin divisor, pastilla
          compacta, título que trunca el último— sí se aplica.
        */}
        {/*
          LA COREOGRAFÍA DE LA PANTALLA DE MATERIA. Mismo criterio que la
          portada: entra primero dónde estás (la cabecera), luego lo que hay
          que hacer hoy (el Repaso), luego los temas uno detrás de otro, y al
          final con qué te comparas. El escalón de las tarjetas se corta en la
          sexta: una materia de doce temas no puede hacer esperar medio
          segundo a la última.
        */}
        {/*
          Y DESDE EL 18-NOV, UN BOTÓN «INICIO» DE VERDAD. Mateo no encontraba
          cómo volver al inicio desde aquí: la única salida era el símbolo del
          logo, 28 px sin texto, que nadie lee como «atrás». Ahora la cabecera
          es la misma de cualquier tema —[‹ Inicio] Título— y el botón dice a
          dónde lleva. Con él, la premisa de la regla compacta vuelve a
          cumplirse («el botón de volver ya cubre la salida»), así que la
          cabecera deja de llevar fae-sin-volver y en el teléfono el logo se
          esconde como en los temas; en escritorio sigue a la derecha.
        */}
        <div {...entrada(0, "baja")} className="fae-cabecera-titulo fae-cabecera-ancha" style={{ ...entrada(0, "baja").style, display: "flex", alignItems: "center", gap: "12px" }}>
          <span className="fae-cabecera-marca"><Logo variant="symbol" size={28} theme="dark" /></span>
          <button
            type="button"
            onClick={() => nav?.goHome?.()}
            aria-label="Volver al inicio"
            className="fae-boton-inicio"
            style={{
              display: "inline-flex", alignItems: "center", gap: "4px",
              minHeight: "44px", padding: "0 16px 0 10px", flexShrink: 0,
              borderRadius: "999px", cursor: "pointer",
              fontFamily: "Sora, sans-serif", fontSize: "14px", fontWeight: 600, color: FAE.text,
              background: "rgba(248,249,250,0.08)", border: "1px solid rgba(248,249,250,0.18)",
            }}
          >
            <ChevronLeft size={20} aria-hidden="true" />
            <span className="fae-boton-inicio__texto">Inicio</span>
          </button>
          <h1
            style={{
              fontFamily: "Sora, sans-serif",
              fontWeight: 700,
              fontSize: "17px",
              letterSpacing: "-0.02em",
              color: FAE.text,
              lineHeight: 1,
              margin: 0,
            }}
          >
            {name}
          </h1>
        </div>

        {/*
          Lo transversal de esta materia —hoy, el Repaso Diario— va ARRIBA, justo
          bajo la cabecera y FUERA de la rejilla: no es un tema y no se ve como
          uno. Sale de ACTIVIDADES_TRANSVERSALES por `indice`, así que cada
          materia enseña solo el suyo y una materia sin ninguno no reserva sitio.
        */}
        {/* `publicado: false` la deja fuera mientras se construye; el Repaso de Macro no lo lleva y se ve como siempre. */}
        {ACTIVIDADES_TRANSVERSALES.filter((a) => a.indice === subjectId && a.publicado !== false).map((a) => (
          <div key={a.id} {...entrada(1)} data-encabezado-materia className="fae-temas-ancho" data-columnas={columnasDeTemas(topics.length)} style={{ ...entrada(1).style, margin: "clamp(18px, 3vh, 28px) auto 0" }}>
            {/* La expansión vive dentro del banner; el botón de empezar navega a la partida. */}
            <BannerRepaso actividad={a} onEmpezar={() => onOpenTopic(a.temaId)} />
          </div>
        ))}

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            /*
             * Arriba, como la portada, y no centrado en el alto: centrado, una
             * materia de tres temas dejaba una franja vacía entre el Repaso y
             * las tarjetas que se leía como «aquí falta algo».
             */
            justifyContent: "flex-start",
            alignItems: "center",
            gap: "clamp(24px, 4vh, 44px)",
            padding: "clamp(22px, 4vh, 40px) 0 clamp(16px, 4vh, 40px)",
          }}
        >
          {topics.length > 0 ? (
            /*
             * La cuadrícula de la portada (ver columnasDeTemas): todas las
             * tarjetas del mismo ancho y de la misma altura, con el título y
             * la flecha en la misma línea de tarjeta a tarjeta. Encima, el
             * rótulo «Temas (N)», como «Amigos (11)» en la portada.
             */
            <section className="fae-temas-ancho" data-columnas={columnasDeTemas(topics.length)} aria-labelledby="fae-temas-titulo">
            <Entrada orden={1} modo="baja">
              <h2 id="fae-temas-titulo" className="fae-temas__titulo">Temas <span>({topics.length})</span></h2>
            </Entrada>
            <div className="fae-temas" data-columnas={columnasDeTemas(topics.length)}>
              {topics.map((topic, i) => {
                /*
                 * Un tema con actividades de los dos tipos muestra las dos
                 * insignias; uno sin clasificar no muestra ninguna. Sale del
                 * dato, sin lógica por tema.
                 */
                const badges = tiposDeTema(topic).map((tipo) => (
                  <ActivityBadge key={tipo} tipo={tipo} size="sm" />
                ));
                /*
                 * La identidad del tema (shared/TarjetaTema.jsx): su tono, su
                 * dibujo y su número. El dibujo propio del tema si lo tiene
                 * (identificadoresDeTema.js), el glifo elegido si no, y el
                 * ícono de la materia como último recurso, ahora dentro de una
                 * pastilla de su color.
                 */
                const identidad = identidadDeTema(subjectId, topic, i);
                const tema = { ...identidad, numero: i + 1, datos: topic };
                const comun = {
                  icon: (
                    <PastillaTema
                      materia={subjectId}
                      tema={topic}
                      Glifo={identidad.Glifo}
                      respaldo={renderTopicIcon(topic)}
                    />
                  ),
                  badges,
                  accent,
                  hoverBg,
                  hoverBorder,
                  tema,
                };

                /*
                 * La tarjeta se parte cuando hay algo que elegir de verdad: las
                 * dos mitades con contenido. Con una sola llena —hoy, Demanda
                 * Agregada, que no tiene material— la elección sería un clic de
                 * más hacia el único destino que existe, con la otra opción
                 * apagada al lado.
                 *
                 * La respuesta sale del contenido, no de una marca por tema: en
                 * cuanto Gen clasifique la mitad que falta, ese tema se parte
                 * solo, sin tocar código.
                 */
                const hayQueElegir =
                  tieneContenidoDe(topic, APRENDER) && tieneContenidoDe(topic, HACER);

                const tarjeta = hayQueElegir ? (
                  <TopicSplitCard
                    key={topic.id}
                    topic={topic}
                    {...comun}
                    {...(sinPildorasAlCerrar ? { badges: null } : {})}
                    abierta={abierta === topic.id}
                    onAbrir={() => setAbierta(topic.id)}
                    onCerrar={() => setAbierta(null)}
                    onElegirModo={onOpenTopic}
                    marca={marcaDeTema(subjectId, topic.id)}
                  />
                ) : (
                  <SubjectCard
                    key={topic.id}
                    {...comun}
                    title={topic.title}
                    label={`Tema ${topic.title}`}
                    onClick={() => onOpenTopic(topic.id)}
                  />
                );
                return (
                  <Entrada key={topic.id} orden={2 + Math.min(i, TOPE_ESCALON - 2)} modo="crece" estira>
                    {tarjeta}
                  </Entrada>
                );
              })}
            </div>
            </section>
          ) : (
            <p
              style={{
                fontSize: "16px",
                lineHeight: 1.5,
                color: "rgba(248,249,250,0.75)",
                margin: 0,
                textAlign: "center",
                maxWidth: "min(90vw, 460px)",
                /* el fondo animado puede tener zonas claras justo detrás */
                textShadow: "0 1px 12px rgba(10,20,34,0.85)",
              }}
            >
              {EMPTY_TOPICS_MESSAGE}
            </p>
          )}

          {/*
            Liga y ranking conviven: la liga te compara con un grupo de tu
            tamaño, el ranking con toda la materia. La liga va primero porque
            es la que cambia cada semana.
          */}
          <Entrada orden={TOPE_ESCALON + 1} modo="fondo" style={{ width: "100%", maxWidth: "560px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {/*
              SIN DECORACIÓN, por orden de Mateo del 25 de octubre. La banda se
              construyó (#565, #567) y se retiró de aquí el mismo día: el ranking
              ya estaba bien y la decoración lo empeoraba. Lo que Mateo pidió era
              volumen en el CAMINO de actividades, no adornos en las tablas.
              El componente sigue en src/components/decoracion/ y LigaBoard y
              RankingFP siguen aceptando la prop: volver a encenderlo es pasarla
              de nuevo. No se borra nada.
            */}
            <LigaBoard subjectId={subjectId} />
            <RankingFP
              subjectId={subjectId}
              titulo={`Ranking de ${name}`}
              nota="Solo esta materia"
            />
          </Entrada>
        </div>
      </div>
    </div>
    </>
  );
}
