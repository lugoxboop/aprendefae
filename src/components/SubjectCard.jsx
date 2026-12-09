import { FAE } from "../theme.js";
import { ArrowRight, TrendingUp, Compass, ClipboardCheck, Route, Truck } from "lucide-react";
import { materiaPlantilla } from "../materias/registro.js";
import { ICONOS } from "../materias/iconos.js";
import { CaraTema, LucesTema, TONOS, variablesDeTono } from "./shared/TarjetaTema.jsx";
import { SUBJECTS, temasVisibles, actividadesDeTipo, APRENDER, HACER } from "../data/subjects.js";

/*
 * Aspecto de tarjeta, compartido por la tarjeta simple y por la partida
 * (TopicSplitCard). Vive aquí y no duplicado en cada una para que las dos se
 * vean como la misma pieza: la partida es la misma tarjeta en otro estado, no
 * otro componente que se le parece.
 */
export const CARD_SHELL = {
  minHeight: "clamp(150px, 22vh, 230px)",
  padding: "clamp(18px, 2.4vh, 26px)",
  borderRadius: "18px",
  background: "rgba(248,249,250,0.055)",
  border: "1px solid rgba(248,249,250,0.14)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  color: FAE.text,
  font: "inherit",
  textAlign: "left",
  width: "100%",
};

/*
 * Tarjeta de materia de la pantalla de entrada.
 * `icon` es el bloque gráfico propio de cada materia; `accent` tiñe la flecha y
 * el estado hover, que vive en home.css y lee las variables --fae-card-hover-*.
 */
export default function SubjectCard({ icon, title, accent, hoverBg, hoverBorder, onClick, label, badges, tema = null, materia = null, resumen = null, nueva = false }) {
  if (materia) return <TarjetaMateria materia={materia} title={title} label={label} onClick={onClick} resumen={resumen} nueva={nueva} />;
  /*
   * Con `tema` (el índice de temas lo pasa), la tarjeta lleva la identidad de
   * su tema: pastilla, tono, luces y flecha en círculo (shared/TarjetaTema).
   * Sin él —la portada— es exactamente la de siempre.
   */
  if (tema) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={label || title}
        className="fae-card fae-tema"
        data-tono={tema.nombreTono}
        style={{
          ...CARD_SHELL,
          ...variablesDeTono(tema.tono),
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "clamp(18px, 3vh, 34px)",
          cursor: "pointer",
        }}
      >
        <LucesTema Glifo={tema.Glifo} />
        <CaraTema pastilla={icon} badges={badges} numero={tema.numero} titulo={title} tema={tema.datos} />
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label || title}
      className="fae-card"
      style={{
        ...CARD_SHELL,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "clamp(20px, 3.5vh, 40px)",
        cursor: "pointer",
        "--fae-card-hover-bg": hoverBg,
        "--fae-card-hover-border": hoverBorder,
      }}
    >
      {/* Icono y, si la actividad está clasificada, sus insignias en la misma fila. */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px", width: "100%" }}>
        {icon}
        {badges && badges.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", justifyContent: "flex-end" }}>{badges}</div>
        )}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "16px" }}>
        <h2
          style={{
            fontFamily: "Sora, sans-serif",
            fontWeight: 600,
            fontSize: "clamp(24px, 2.6vw, 30px)",
            lineHeight: 1.12,
            letterSpacing: "-0.025em",
            margin: 0,
            color: FAE.text,
          }}
        >
          {title}
        </h2>
        <span style={{ fontSize: "22px", lineHeight: 1, color: accent }}>→</span>
      </div>
    </button>
  );
}

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LA TARJETA DE MATERIA DE LA PORTADA (Mateo, 18 nov.: «actualízalo al diseño
 * que ahorita estamos manejando»).
 *
 * Es la misma pieza que la tarjeta de tema (#686): pastilla de color con el
 * ícono de siempre en blanco, halo, filo de luz, dibujo en marca de agua,
 * destello y flecha en círculo. Así la portada y el índice se ven como un
 * solo sitio: entras por una tarjeta y llegas a otras de la misma familia.
 *
 * LOS TONOS. Coral y teal no son tonos de tarjeta (coral es «error», teal es
 * «correcto»/«debe»), así que Macro pasa al durazno —el pariente cálido del
 * coral, la materia se sigue reconociendo— Contabilidad, que iba
 * en ámbar, salió de la plataforma el 28-nov-2026. Estrategia, oculta hoy, va en menta para cuando vuelva.
 *
 * El rótulo dice cuántos temas hay y el conteo cuánto hay dentro: el
 * estudiante sabe qué le espera antes de entrar.
 * ═══════════════════════════════════════════════════════════════════════════
 */
const MATERIAS = {
  macroeconomia: { tono: "durazno", Glifo: TrendingUp, Icono: () => <MacroIcon color="#fff" /> },
  "pensamiento-estrategico": { tono: "menta", Glifo: Compass, Icono: () => <EstrategiaIcon enPastilla /> },
  /* Gestión de Proyectos (27-nov-2026): aún sin entrada en subjects.js, su rótulo llega por props. */
  /* Logística (1-dic-2026): ámbar de carga y cinta de bodega; el camión en la pastilla y una ruta en marca de agua. */
  logistica: { tono: "ambar", Glifo: Route, Icono: () => <Truck size={34} color="#fff" strokeWidth={2.2} aria-hidden="true" focusable="false" /> },
  "gestion-proyectos": { tono: "cielo", Glifo: ClipboardCheck, Icono: () => <ClipboardCheck size={34} color="#fff" strokeWidth={2.2} aria-hidden="true" focusable="false" /> },
};

/*
 * Las materias de la plantilla (src/materias/, 9-dic-2026) traen tono e
 * ícono en su materia.json: no hace falta tocar este archivo para agregarlas.
 */
function identidadDeMateria(materia) {
  if (MATERIAS[materia]) return MATERIAS[materia];
  const m = materiaPlantilla(materia);
  if (!m) return MATERIAS.macroeconomia;
  const I = ICONOS[m.icono] ?? ICONOS.Sigma;
  return { tono: m.tono, Glifo: I, Icono: () => <I size={34} color="#fff" strokeWidth={2.2} aria-hidden="true" focusable="false" /> };
}

export function resumenDeMateria(id) {
  const temas = temasVisibles(SUBJECTS[id]);
  let aprender = 0;
  let retos = 0;
  for (const t of temas) {
    aprender += actividadesDeTipo(t, APRENDER).length;
    retos += actividadesDeTipo(t, HACER).length;
  }
  const n = temas.length;
  const rotulo = n === 0 ? "En construcción" : n === 1 ? "1 tema" : `${n} temas`;
  const partes = [];
  if (aprender > 0) partes.push(aprender === 1 ? "1 para aprender" : `${aprender} para aprender`);
  if (retos > 0) partes.push(retos === 1 ? "1 reto" : `${retos} retos`);
  return { rotulo, conteo: partes.join(" · ") || null };
}

/*
 * LA CARA ES LA MISMA EN TODAS (Erwin, 2-dic-2026; Mateo: «la estética de la
 * página principal se arruinó»). Con Logística llegó la tercera tarjeta y se
 * vio lo que estaba suelto: cada tarjeta repartía su espacio según su título
 * (el de Formulación, en tres líneas, empujaba todo), el rótulo de una decía
 * «Nueva» donde las otras decían cuántos temas, y la tercera quedaba sola.
 *
 * Ahora el esqueleto es fijo: pastilla y, si toca, la cinta «Nueva» arriba;
 * debajo, a la misma altura en todas, el rótulo de temas y un título con
 * espacio para DOS líneas (los largos bajan un punto para caber ahí); y la
 * base pegada abajo. Así los títulos, los conteos y las flechas quedan en la
 * misma línea de tarjeta a tarjeta, tenga el nombre una palabra o seis. La
 * cuadrícula (.fae-materias, home.css) pone las tres en fila y centra la que
 * quede sola cuando no caben.
 */
const TITULO_LARGO = 22;

function TarjetaMateria({ materia, title, label, onClick, resumen = null, nueva = false }) {
  const { tono, Glifo, Icono } = identidadDeMateria(materia);
  const { rotulo, conteo } = resumen ?? resumenDeMateria(materia);
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label || title}
      className="fae-card fae-tema fae-materia"
      data-tono={tono}
      style={{
        ...CARD_SHELL,
        ...variablesDeTono(TONOS[tono]),
        minHeight: 0,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
      }}
    >
      <LucesTema Glifo={Glifo} />
      <div className="fae-tema__fila">
        <span className="fae-tema__pastilla" aria-hidden="true">
          <span className="fae-tema__pastilla-anillo" />
          <Icono />
        </span>
        {nueva && <span className="fae-materia__nueva">{typeof nueva === "string" ? nueva : "Nueva"}</span>}
      </div>
      <div className="fae-tema__pie">
        <p className="fae-tema__rotulo">{rotulo}</p>
        <h2 className="fae-tema__titulo" data-largo={title.length > TITULO_LARGO ? "" : undefined}>{title}</h2>
        <div className="fae-tema__base">
          <p className="fae-tema__conteo">{conteo ?? "\u00a0"}</p>
          <span className="fae-tema__flecha" aria-hidden="true">
            <ArrowRight size={20} strokeWidth={2.4} focusable="false" />
          </span>
        </div>
      </div>
    </button>
  );
}

/* Barras ascendentes — Macroeconomía. `color` las pinta en blanco dentro de la pastilla. */
export function MacroIcon({ color = FAE.coral }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: "5px", height: "34px" }}>
      <div style={{ width: "9px", height: "16px", background: color, borderRadius: "2px" }} />
      <div style={{ width: "9px", height: "25px", background: color, borderRadius: "2px" }} />
      <div style={{ width: "9px", height: "34px", background: color, borderRadius: "2px" }} />
    </div>
  );
}

/* Matriz 2×2 — Pensamiento Estratégico. */
export function EstrategiaIcon({ enPastilla = false }) {
  const cell = { width: "15px", height: "15px", borderRadius: "2px" };
  const fuerte = enPastilla ? "#fff" : FAE.teal;
  const soft = enPastilla ? "rgba(255,255,255,0.4)" : "rgba(42,157,143,0.35)";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 15px)", gap: "4px", width: "34px" }}>
      <div style={{ ...cell, background: fuerte }} />
      <div style={{ ...cell, background: soft }} />
      <div style={{ ...cell, background: soft }} />
      <div style={{ ...cell, background: fuerte }} />
    </div>
  );
}

