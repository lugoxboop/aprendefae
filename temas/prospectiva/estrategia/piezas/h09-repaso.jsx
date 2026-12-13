/*
 * pro-est-h09 · REPASO MEZCLADO T1–T2 (Gen) — práctica intercalada de T1 (pensar el futuro) y T2
 * (estrategia y prospectiva). Medio, 25 FP.
 *
 * Ingenio: la junta directiva de Altomira se reúne con la gerente; cada directivo lanza una
 * pregunta rápida y el analista responde tocando un cajón ilustrado. Las preguntas alternan T2 y
 * T1 (intercalado), y dos traen su dibujo: el diagrama de Mintzberg (que se ilumina en el camino
 * elegido) y la escalera Q0–Q4 (con el peldaño de la prospectiva). Gancho visual: los dibujos de
 * los dos temas reaparecen juntos en la misma junta.
 * Progresión: P de la estrategia → prospectiva o pronóstico → deliberada o emergente → figura de
 * Godet → qué pregunta responde la prospectiva → qué estrategia ante incertidumbre alta.
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007; Cepeda et al., 2006).
 * Fidelidad: plan T1 (PF1, PF3) y plan T2 (ES2, ES4, ES8, ES10), con las mismas palabras.
 * Palabras: contexto 24, reto 7; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH2, EligeImagen, Escena, FIGURAS, Gerente, Img, LENTES, Mintzberg, PAPEL_PF, Portada, Progreso, TONO, barajar, useRonda } from "../../comun/hacer.jsx";

const lente = (k, retro) => ({ id: k, texto: LENTES[k].nombre, img: LENTES[k].img, alto: 42, retro });
const fig = (k, retro) => ({ id: k, texto: FIGURAS[k].nombre, sub: FIGURAS[k].actitud, img: FIGURAS[k].img, alto: 42, retro });
const q = (cod, c) => <svg width="40" height="34" viewBox="0 0 40 34" aria-hidden="true"><rect x="2" y="2" width="36" height="30" rx="8" fill="#151a26" stroke={c} strokeWidth="3" /><text x="20" y="22" textAnchor="middle" fill={c} style={{ font: "800 14px Geist Mono, monospace" }}>{cod}</text></svg>;

export const ITEMS = [
  { id: "r1", tema: "T2", situacion: "Un directivo: «Le dijimos a Cafexport que tendríamos trilladora, solo para que pague mejor la carga».",
    pregunta: "¿Qué P de la estrategia es?", columnas: 3, correcta: "pauta",
    opciones: [
      lente("plan", "No se piensa comprar: el fin es mover a Cafexport."),
      lente("pauta", "Eso: una maniobra. La estrategia real es la amenaza."),
      lente("patron", "No es algo que se repita: es una jugada."),
    ] },
  { id: "r2", tema: "T1", situacion: "Otra directiva: «Pongamos en el plan el precio exacto que tendrá la libra en 2035».",
    pregunta: "¿Eso es prospectiva o pronóstico?", columnas: 2, correcta: "pronostico",
    opciones: [
      { id: "prospectiva", texto: "Prospectiva", sub: "varios futuros", img: "mapa-plegable", retro: "Una sola cifra no explora futuros: es pronóstico." },
      { id: "pronostico", texto: "Pronóstico", sub: "un solo futuro", img: "calculadora", retro: "Eso: una cifra única, como si 2035 ya estuviera escrito." },
    ] },
  { id: "r3", tema: "T2", diagrama: "emergente", situacion: "Un directivo: «Vender en la feria no lo planeó nadie; empezó solo y hoy es una línea fija».",
    pregunta: "¿Por qué camino de Mintzberg va?", columnas: 3, correcta: "emergente",
    opciones: [
      { id: "deliberada", texto: "Deliberada", img: "plano-enrollado", retro: "No hubo intención previa: no es deliberada." },
      { id: "emergente", texto: "Emergente", img: "rama-cafeto", retro: "Eso: patrón realizado sin intención previa." },
      { id: "no-realizada", texto: "No realizada", img: "caneca", retro: "Sí se realizó: hoy es una línea fija." },
    ] },
  { id: "r4", tema: "T1", situacion: "Una directiva: «Cuando el precio ya se había caído, salimos a buscar compradores a la carrera».",
    pregunta: "¿Qué figura de Godet es?", columnas: 2, correcta: "bombero",
    opciones: [
      fig("avestruz", "Sí actuaron; el problema es que fue tarde."),
      fig("bombero", "Eso: reactivo. Actuar cuando el problema ya llegó."),
      fig("asegurador", "No se prepararon antes: reaccionaron después."),
      fig("conspirador", "No provocaron ningún cambio: corrieron detrás de él."),
    ] },
  { id: "r5", tema: "T2", escalera: true, situacion: "El presidente de la junta: «¿Y la prospectiva, a cuál de las preguntas de Godet responde?».",
    pregunta: "¿Qué pregunta responde la prospectiva?", columnas: 3, correcta: "q1",
    opciones: [
      { id: "q0", texto: "¿Quiénes somos?", dibujo: q("Q0", TONO.per), retro: "Q0 es la pregunta previa de identidad, no la prospectiva." },
      { id: "q1", texto: "¿Qué puede ocurrir?", dibujo: q("Q1", TONO.ant), retro: "Eso: la prospectiva sola responde Q1." },
      { id: "q3", texto: "¿Qué vamos a hacer?", dibujo: q("Q3", TONO.acc), retro: "Q3 ya es estrategia: elegir qué hacer." },
    ] },
  { id: "r6", tema: "T2", situacion: "Para cerrar: «Los seis escenarios a 2035 son casi igual de probables. ¿Qué hacemos?».",
    pregunta: "¿Qué estrategia conviene?", columnas: 3, correcta: "flexible",
    opciones: [
      { id: "arriesgada", texto: "Arriesgada", img: "m:cohete", retro: "Apostar a un escenario con tanta incertidumbre es el error." },
      { id: "robusta", texto: "Robusta", img: "muro-contencion", retro: "Con incertidumbre alta, lo clave es poder echarse atrás." },
      { id: "flexible", texto: "Flexible", img: "m:caja-herramientas", retro: "Eso: opciones reversibles cuando la incertidumbre es alta." },
    ] },
];

function Escalera() {
  const P = [["Q0", "¿Quiénes somos?", TONO.per], ["Q1", "¿Qué puede ocurrir?", TONO.ant], ["Q2", "¿Qué podemos hacer?", TONO.ant], ["Q3", "¿Qué haremos?", TONO.acc], ["Q4", "¿Cómo?", TONO.acc]];
  return (
    <div className="ph-escena h09-escalera of-cae" role="img" aria-label="Escalera de Godet: Q0 a Q4. Resaltado Q1, la pregunta de la prospectiva.">
      <Img id="escalones-madera" alto={64} />
      <ol aria-hidden="true">
        {P.map(([c, t, col], k) => <li key={c} data-on={k === 1 ? "1" : undefined} style={{ borderColor: col }}><b style={{ color: col }}>{c}</b> {t}</li>).reverse()}
      </ol>
    </div>
  );
}

export default function H09Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-est-h09-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [orden, setOrden] = useState(() => ITEMS.map((x) => barajar(x.opciones)));
  const it = ITEMS[ronda.paso];
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH + CSS_H09} onEmpezar={() => { setOrden(ITEMS.map((x) => barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "mesa-conferencias", alto: 84 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "pliego-acta", alto: 88 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="La junta directiva de Altomira revisa el plan 2035. Cada directivo lanza una pregunta rápida sobre futuro y estrategia. Tú respondes."
        reto="Responde las seis preguntas de la junta." />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH2 + CSS_H09}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h09-junta">
        <Img id="mesa-conferencias" alto={70} style={{ marginBottom: 10, maxWidth: 120, height: "auto" }} />
        <Gerente tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <p className="of-rotulo" style={{ alignSelf: "center" }}>Pregunta {ronda.paso + 1} de {ITEMS.length}<br />{it.tema === "T1" ? "Pensar el futuro" : "Estrategia"}</p>
      </div>
      <p className="of-caso" key={"s" + it.id}>{it.situacion}</p>
      {it.diagrama && <div className="ph-escena" style={{ padding: 8 }}><Mintzberg resalta={ronda.resuelto ? it.diagrama : null} /></div>}
      {it.escalera && ronda.resuelto && <Escalera />}
      <h2 className="of-consigna">{it.pregunta}</h2>
      <EligeImagen key={it.id} opciones={orden[ronda.paso]} correcta={it.correcta} columnas={it.columnas} etiqueta="Respuestas"
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })}
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H09 = `
.h09-junta { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 12px 8px 0; min-height: 118px; }
.of .ph-cajones[style*="repeat(3"] .ph-cajon { padding: 8px 2px; }
.of .ph-cajones[style*="repeat(3"] .ph-cajon-nombre { font-size: 12.5px; letter-spacing: -.01em; }
.h09-escalera { display: flex; align-items: center; gap: 10px; padding: 10px; }
.h09-escalera ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 3px; flex: 1; min-width: 0; }
.h09-escalera li { padding: 3px 8px; border-radius: 7px; border: 1.5px solid; font: 600 12.5px/1.25 Geist, Inter, sans-serif; color: #D7DAE0; opacity: .55; }
.h09-escalera li[data-on] { opacity: 1; border-width: 3px; background: rgba(79,201,224,.12); color: #F4F5F7; }
.h09-escalera li[data-on]::after { content: "  ← prospectiva"; font-weight: 800; }
`;
