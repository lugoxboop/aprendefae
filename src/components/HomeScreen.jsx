import { FAE } from "../theme.js";
import MeshGradientBackground from "./backgrounds/MeshGradientBackground.jsx";
import BackgroundVeil from "./shared/BackgroundVeil.jsx";
import Hero from "./Hero.jsx";
import SubjectCard from "./SubjectCard.jsx";
import Logo from "./Logo.jsx";
import Footer from "./shared/Footer.jsx";
import Entrada, { EstiloEntrada } from "./shared/Entrada.jsx";
import BotonOpinion from "./opinion/BotonOpinion.jsx";
import PorQueFunciona from "./PorQueFunciona.jsx";
import FilaAmigos from "./social/FilaAmigos.jsx";
import BannerCasoDia from "./juego/BannerCasoDia.jsx";
import { materiasDeFacultad } from "../facultades/estructura.js";
import { SelectorFacultadEnPagina } from "./entrada/SelectorFacultad.jsx";

/*
 * ⚑ La tarjeta de Pensamiento Estratégico en la portada. false = no se enseña
 * (orden de Mateo, 27-oct). Cambiarla a true la devuelve: una línea,
 * reversible, que no toca la materia ni los datos de nadie.
 */
export const PORTADA_ESTRATEGICO = false;

/* Cuántas tarjetas enseña la portada: decide si van de a 3 o de a 2 por fila. */
const MATERIAS_EN_PORTADA = 3 + (PORTADA_ESTRATEGICO ? 1 : 0);

/* Pantalla de entrada: degradado en malla + titular rotativo + las materias en curso. */
export default function HomeScreen({ onSelectSubject, onQueEs, onAbrirMateria }) {
  return (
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
      <MeshGradientBackground />
      {/*
        * Velo por defecto, sin subirle el centro. Medido sobre el ciclo completo,
        * el peor contraste del titular es 8.62:1 incluso con el velo en cero: las
        * manchas van tan desenfocadas y tan sobre navy que no necesitan tapa
        * extra, y bajarla deja ver el color, que es de lo que va este fondo.
        */}
      <BackgroundVeil />

      <EstiloEntrada />

      <div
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
          * LA COREOGRAFÍA DE LA PORTADA. El orden de entrada es el orden en que
          * queremos que se mire: primero de dónde estás (la marca, que baja),
          * luego qué es esto (el titular), luego lo único que hay que hacer
          * (elegir materia, y las tarjetas entran una detrás de otra para que
          * se lean como dos opciones y no como un bloque), y al final lo
          * accesorio. Toda la pantalla está puesta en 440 ms: se arma delante
          * de ti y ya puedes tocar.
          *
          * El fondo NO entra: es el escenario, ya está encendido cuando llegas.
          * Y tampoco se puede envolver, porque va en position:fixed y un
          * envoltorio animado le cambiaría el marco de referencia.
          */}
        {/* Marca de identidad, deliberadamente por debajo del titular y las tarjetas. */}
        {/* A la derecha desde el 15-nov: la izquierda es de la cuenta y su panel. */}
        <Entrada orden={0} modo="baja" style={{ alignSelf: "flex-end" }}>
          <Logo variant="full" size={30} theme="dark" />
        </Entrada>
        {/*
          * Solo para administración y el equipo: ver la otra facultad (10-dic).
          * A la MISMA altura que en el hub de Gobierno (86 px; 108 desde 720),
          * para que no salte bajo el dedo al cambiar (verificador, 10-dic).
          */}
        <SelectorFacultadEnPagina className="pl-selfac-en-fae" />

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "clamp(24px, 4vh, 44px)",
            padding: "clamp(20px, 5vh, 56px) 0 clamp(16px, 4vh, 40px)",
          }}
        >
          <Entrada orden={1} modo="sube">
            <Hero />
          </Entrada>

          {/*
            * LOS AMIGOS, ENTRE EL TITULAR Y LAS MATERIAS (Mateo, 20-nov). Sin
            * sesión no pinta nada y la portada queda como estaba. Sin amigos
            * muestra sugerencias; con el primero, los amigos. Ver FilaAmigos.
            */}
          <FilaAmigos orden={2} />

          {/* El Caso del Día (3-dic): una franja, «HOY», con una sola acción. Sin sesión no sale. */}
          <BannerCasoDia orden={2} />

          {/*
            * La cuadrícula de materias: el número de columnas sale de cuántas
            * hay (ver .fae-materias en home.css). Al agregar o quitar una
            * materia, actualizar MATERIAS_EN_PORTADA.
            */}
          <div className="fae-materias" data-columnas={MATERIAS_EN_PORTADA % 3 === 0 ? 3 : 2}>
            <Entrada orden={2} modo="crece" estira>
            <SubjectCard
              materia="macroeconomia"
              title="Macroeconomía"
              label="Card Macroeconomía"
              onClick={() => onSelectSubject("macroeconomia")}
            />
            </Entrada>
            {/*
              PENSAMIENTO ESTRATÉGICO, FUERA DE LA PORTADA. Orden de Mateo del
              27 de octubre: este semestre la portada enseña solo las dos
              materias en curso.

              Se esconde la tarjeta, NO la materia: `pensamiento-estrategico`
              sigue entera en subjects.js, sus temas se siguen construyendo y
              quien tenga el enlace o venga de su propio progreso entra igual.
              Volver a enseñarla es poner PORTADA_ESTRATEGICO en true.
            */}
            {PORTADA_ESTRATEGICO && (
              <Entrada orden={4} modo="crece" estira>
              <SubjectCard
                materia="pensamiento-estrategico"
                title="Pensamiento Estratégico"
                label="Card Pensamiento Estratégico"
                onClick={() => onSelectSubject("pensamiento-estrategico")}
              />
              </Entrada>
            )}
            {/* Contabilidad salió de la plataforma el 28-nov-2026 (orden de Mateo, 0284). */}
            {/* Gestión de Proyectos, publicada por orden de Mateo el 27-nov-2026. */}
            <Entrada orden={3} modo="crece" estira>
            <SubjectCard
              materia="gestion-proyectos"
              title="Formulación y Desarrollo de Proyectos"
              label="Card Formulación y Desarrollo de Proyectos"
              nueva
              onClick={() => onSelectSubject("gestion-proyectos")}
            />
            </Entrada>
            {/* Logística, publicada por orden de Mateo el 2-dic-2026 (curso del profesor Andrés Botero). */}
            <Entrada orden={4} modo="crece" estira>
            <SubjectCard
              materia="logistica"
              title="Logística"
              label="Card Logística"
              nueva
              onClick={() => onSelectSubject("logistica")}
            />
            </Entrada>
            {/*
              * LAS MATERIAS DE LA PLANTILLA (9-dic-2026): salen solas de
              * temas/<materia>/materia.json. Mientras estén «en preparación»
              * solo las ve el equipo (?equipo=1); al publicarlas, todos.
              * Este es el inicio de la FAE: solo las suyas y las transversales.
              */}
            {materiasDeFacultad("fae").map((m) => (
              <Entrada key={m.id} orden={4} modo="crece" estira>
              <SubjectCard
                materia={m.id}
                title={m.nombre}
                label={`Card ${m.nombre}`}
                nueva={m.estado === "publicado" ? true : "En preparación"}
                onClick={() => onAbrirMateria?.(m.id)}
              />
              </Entrada>
            ))}
          </div>
        </div>

        <Entrada orden={5} modo="pie" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
          {/*
            * El botón de opinión va aquí y no flotando en una esquina: ver la
            * cabecera de BotonOpinion.jsx. Entra con el pie porque es
            * accesorio, y la única decisión de esta pantalla sigue siendo
            * elegir materia.
            */}
          <BotonOpinion origen="inicio" />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "12.5px", color: "#A8B6C8", whiteSpace: "nowrap" }}>
              Entrar no pide registro.
            </span>
            <Footer onQueEs={onQueEs} />
          </div>
          {/*
            * Desde el 9-dic-2026 la página entera es Planck: ya no hay
            * «AprendeFAE es de planck». Lo que queda al pie es para quién es
            * esta portada, la de Administración de Empresas.
            */}
          <p style={{ margin: "2px 0 0", fontSize: "12.5px", lineHeight: "18px", color: "#A8B6C8", textAlign: "center" }}>
            Administración de Empresas{" "}
            <span style={{ whiteSpace: "nowrap" }}>· Externado</span>
          </p>
        </Entrada>

        {/*
          * LA EVIDENCIA, DEBAJO DE LA PORTADA. No entra en la coreografía (va
          * bajo el pliegue): quien entra ve primero la marca y las materias;
          * quien baja encuentra por qué usarla. Sección aparte, aditiva y
          * reversible — se quita volviendo a borrar esta línea y su import.
          */}
        <PorQueFunciona />
      </div>
    </div>
  );
}
