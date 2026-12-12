/*
 * pro-pfu-h10 · REPASO MEZCLADO (Gen) — PF1 a PF11. Medio, 25 FP. Práctica mezclada.
 *
 * Ingenio: el día de la asamblea de Altomira. La gerente presenta el plan 2035 y el analista
 * responde seis preguntas rápidas de los socios, cada una con su propio tablero: el mapa contra la
 * calculadora (PF1), las cuatro figuras (PF3), el triángulo griego (PF5), las barras de Barnett
 * (PF8), las zonas del sistema (PF9) y un ciclo causal (PF10). Ninguna mecánica se repite seguida
 * (gancho visual: seis tableros distintos en una sola asamblea).
 * Progresión: de Godet (concepto) a Barnett (dato) a Liévano (procedimiento con signos).
 * Respaldo: práctica mezclada e intercalada (Rohrer y Taylor, 2007); recuperación (Roediger y
 * Karpicke, 2006). Retro por opción.
 * Fidelidad: la de cada pieza del tema (h01–h09); situaciones nuevas, mismas ideas del plan.
 * Palabras: contexto 23, reto 6; consignas ≤ 12; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Ciclo, EligeImagen, Escena, FIGURAS, Gerente, Img, PAPEL_PF, Portada, Producto, Progreso, TONO, barajar, useRonda } from "../../comun/hacer.jsx";

const fig = (k, retro) => ({ id: k, texto: FIGURAS[k].nombre, sub: FIGURAS[k].actitud, img: FIGURAS[k].img, alto: 44, retro });
const punta = (n, c) => <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="14" fill="#151a26" stroke={c} strokeWidth="3" /><text x="17" y="22" textAnchor="middle" fill={c} style={{ font: "800 14px Geist, sans-serif" }}>{n}</text></svg>;

export const ITEMS = [
  { id: "r1", idea: "PF1", situacion: "Un socio pide: «Hagamos el plan con el precio que dé el modelo para 2035».",
    pregunta: "¿Eso es prospectiva o pronóstico?", columnas: 2, correcta: "pronostico",
    opciones: [
      { id: "prospectiva", texto: "Prospectiva", sub: "varios futuros", img: "mapa-plegable", retro: "Un solo precio para 2035 no explora futuros: es pronóstico." },
      { id: "pronostico", texto: "Pronóstico", sub: "un solo futuro", img: "calculadora", retro: "Eso: una cifra única, como si 2035 estuviera escrito." },
    ] },
  { id: "r2", idea: "PF3", situacion: "Otro socio cuenta: «Antes de la sequía anunciada, dejamos listos los tanques de agua».",
    pregunta: "¿Qué figura de Godet es?", columnas: 2, correcta: "asegurador",
    opciones: [
      fig("avestruz", "Sí miraron lo que venía y actuaron."),
      fig("bombero", "Actuaron antes de la sequía, no después."),
      fig("asegurador", "Eso: se prepararon para un cambio previsible. Preactivo."),
      fig("conspirador", "La sequía no se provoca: se prepararon para ella."),
    ] },
  { id: "r3", idea: "PF5", situacion: "Los socios discutieron el estudio en tres reuniones y ya lo sienten suyo.",
    pregunta: "¿Qué punta del triángulo griego es?", columnas: 3, correcta: "apr",
    opciones: [
      { id: "ant", texto: "Anticipación", dibujo: punta("1", TONO.ant), retro: "Anticipar fue hacer el estudio; esto es hacerlo suyo." },
      { id: "apr", texto: "Apropiación", dibujo: punta("2", TONO.per), retro: "Eso: sin apropiación no hay acción. Ahora sí se puede actuar." },
      { id: "acc", texto: "Acción", dibujo: punta("3", TONO.acc), retro: "Aún no actúan: primero lo hicieron suyo." },
    ] },
  { id: "r4", idea: "PF8", situacion: "La caficultora más antigua dice: «Nadie en la gerencia sabe hacia dónde vamos».",
    pregunta: "¿Qué barrera de Barnett es?", columnas: 2, correcta: "liderazgo",
    opciones: [
      { id: "corto", texto: "Cortoplacismo", sub: "25 %", img: "reloj-arena", retro: "No habla de la presión por hoy, sino del rumbo." },
      { id: "estructura", texto: "Estructura y recursos", sub: "18 %", img: "tablero-organigrama", retro: "No dice que falten gente o dinero: falta rumbo." },
      { id: "mercado", texto: "Mercado externo", sub: "18 %", img: "m:nube-tormenta", retro: "El problema está adentro, en la gerencia." },
      { id: "liderazgo", texto: "Liderazgo inadecuado", sub: "14 %", img: "timon", retro: "Eso: sin quien marque el rumbo, el largo plazo no arranca." },
    ] },
  { id: "r5", idea: "PF9", situacion: "El comprador pregunta por la tasa de cambio del dólar en el modelo.",
    pregunta: "¿Qué tipo de variable es para Altomira?", columnas: 3, correcta: "exogena",
    opciones: [
      { id: "exogena", texto: "Exógena", img: "m:globo", retro: "Eso: afecta a la cooperativa y ella no la controla." },
      { id: "endogena", texto: "Endógena", img: "lote-cerca", retro: "La cooperativa no fija el dólar: viene de afuera." },
      { id: "estado", texto: "De estado", img: "silo", retro: "No es un acumulado de la cooperativa: es del mercado." },
    ] },
  { id: "r6", idea: "PF10", ciclo: { nodos: [{ l1: "Ingreso" }, { l1: "Renovación" }, { l1: "Cafetales", l2: "enfermos" }], signos: ["+", "-", "-"], tipo: "R" },
    situacion: "Para cerrar, la gerente muestra este ciclo del plan.",
    pregunta: "¿Refuerzo o balance?", columnas: 2, correcta: "R",
    opciones: [
      { id: "R", texto: "R · refuerzo", retro: "Eso: + · − · − = +. Más ingreso trae más ingreso." },
      { id: "B", texto: "B · balance", retro: "Hay dos «−»: se cancelan. El producto es +." },
    ] },
];

export default function H10Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h10-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [orden, setOrden] = useState(() => ITEMS.map((x) => (x.id === "r3" ? x.opciones : barajar(x.opciones))));
  const it = ITEMS[ronda.paso];
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH + CSS_H10} onEmpezar={() => { setOrden(ITEMS.map((x) => (x.id === "r3" ? x.opciones : barajar(x.opciones)))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "tarima-microfonos", alto: 96 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "pliego-acta", alto: 90 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Es el día de la asamblea. La gerente presenta el plan 2035 y los socios hacen preguntas rápidas. Tú respondes."
        reto="Responde las seis preguntas de los socios." />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H10}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h10-asamblea">
        <Img id="tarima-microfonos" alto={74} style={{ marginBottom: 10, maxWidth: 110, height: "auto" }} />
        <Gerente tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <p className="of-rotulo" style={{ alignSelf: "center" }}>Pregunta {ronda.paso + 1} de {ITEMS.length}</p>
      </div>
      <p className="of-caso" key={"s" + it.id}>{it.situacion}</p>
      {it.ciclo && (
        <div className="ph-escena h10-ciclo">
          <Ciclo nodos={it.ciclo.nodos} signos={it.ciclo.signos} centro={ronda.resuelto ? it.ciclo.tipo : "?"} alto={210}
            titulo="Ciclo: ingreso a renovación (más), renovación a cafetales enfermos (menos), cafetales enfermos a ingreso (menos)." />
          {ronda.resuelto && <Producto signos={it.ciclo.signos} />}
        </div>
      )}
      <h2 className="of-consigna">{it.pregunta}</h2>
      <EligeImagen key={it.id} opciones={orden[ronda.paso]} correcta={it.correcta} columnas={it.columnas} etiqueta="Respuestas"
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })}
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H10 = `
.h10-asamblea { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 12px 8px 0; min-height: 118px; }
.of .ph-cajones[style*="repeat(3"] .ph-cajon { padding: 8px 2px; }
.of .ph-cajones[style*="repeat(3"] .ph-cajon-nombre { font-size: 12.5px; letter-spacing: -.01em; }
.h10-ciclo { display: grid; gap: 8px; padding: 8px 10px 12px; background: radial-gradient(130% 100% at 50% 0%, #20352f 0%, #15201d 75%); }
`;
