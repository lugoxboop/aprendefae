/*
 * pc-fl-h15 · REPASO MEZCLADO T7–T9 (Gen) — práctica intercalada. Medio, 25 FP.
 *
 * Ingenio: el último día antes de la cumbre, Teo repasa con el coordinador siete cuentas
 * sueltas de la logística: porcentajes y proporciones (T7), una desigualdad (T8) y
 * funciones, rectas y sistemas (T9), MEZCLADAS. Cada ítem trae el campo que pide su
 * respuesta (número, conjunto, recta o par), así que el estudiante debe reconocer el tipo
 * sin que se lo digan.
 * Errores de los planes: porcentaje sumado a la base equivocada (T7), no voltear / olvidar
 * el corchete (T8), pendiente al revés, solo x en un sistema, dominio con paréntesis (T9).
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007; M3 de la skill).
 */
import { useState } from "react";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Portada, PreguntaConjunto, PreguntaNumero, PreguntaPar, PreguntaRecta, Progreso, RetroOF, Teo, useRonda } from "./comun/rectas.jsx";

export const ITEMS = [
  { id: "r1", tema: "T9 · pendiente", objeto: "escalera", texto: "La tarifa pasa por (1, 3) y (4, 9). ¿Cuál es su pendiente?", tipo: "numero", pedida: 2,
    tipicos: [{ resp: "1/2", retro: "Al revés: subida 6 sobre avance 3." }], bien: "(9 − 3)/(4 − 1) = 6/3 = 2." },
  { id: "r2", tema: "T7 · porcentaje", objeto: "sobre-boleto", texto: "Un pasaje cuesta 400 mil y sube 15 %. ¿Cuánto cuesta ahora, en miles?", tipo: "numero", pedida: 460,
    tipicos: [{ resp: "60", retro: "Ese es el aumento; falta sumarlo a 400." }, { resp: "415", retro: "15 % de 400 es 60, no 15." }], bien: "400 · 1,15 = 460 mil." },
  { id: "r3", tema: "T8 · desigualdad", objeto: "bolsa-dinero", texto: "El refrigerio cuesta 30 fijos más 12 por delegado, y hay a lo sumo 150: 30 + 12d ≤ 150.", pregunta: "Escribe el conjunto solución de la desigualdad.", tipo: "conjunto", pedida: "(-∞,10]", v: "d",
    tipicos: [{ resp: "(-∞,10)", retro: "«A lo sumo» incluye el 10: corchete." }, { resp: "[10,∞)", retro: "12d ≤ 120 da d ≤ 10: hacia la izquierda." }], bien: "12d ≤ 120 → d ≤ 10: (−∞, 10]." },
  { id: "r4", tema: "T9 · sistema", objeto: "estacion-tranvia", texto: "Entre buses x y tranvías y salen 10 viajes, y hay 4 buses más que tranvías: x + y = 10, x − y = 4.", tipo: "par", x: 7, y: 3,
    tipicos: [{ x: 3, y: 7, retro: "Al revés: x son los buses, 7." }], bien: "Sumando: 2x = 14, x = 7; y = 3." },
  { id: "r5", tema: "T7 · proporción", objeto: "mesa-redonda", texto: "3 delegados gastan 450 mil en comida. A la misma razón, ¿cuánto gastan 8?", tipo: "numero", pedida: 1200,
    tipicos: [{ resp: "455", retro: "No se suma: cada delegado gasta 150; por 8." }, { resp: "1350", retro: "Eso es 450 · 3. Es 150 por delegado, por 8." }], bien: "450/3 = 150 por delegado; 150 · 8 = 1200." },
  { id: "r6", tema: "T9 · dominio", objeto: "semaforo", texto: "La sumadora usa la regla g(x) = √(x + 4).", pregunta: "Escribe el dominio de g.", tipo: "conjunto", pedida: "[-4,∞)", v: "x",
    tipicos: [{ resp: "(-4,∞)", retro: "x = −4 da √0 = 0: entra, corchete." }, { resp: "[4,∞)", retro: "x + 4 ≥ 0 da x ≥ −4." }], bien: "x + 4 ≥ 0 → x ≥ −4: [−4, ∞)." },
  { id: "r7", tema: "T9 · recta", objeto: "tranvia", texto: "La tarifa empieza en −2 (descuento) y sube 3 por km.", pregunta: "Escribe la recta de la tarifa.", tipo: "recta", m: 3, b: -2, mostrar: "y = 3x - 2",
    tipicos: [{ m: -2, b: 3, retro: "Al revés: 3 es la pendiente y −2 el corte." }, { m: 3, b: 2, retro: "El corte es −2: y = 3x − 2." }], bien: "m = 3, b = −2: y = 3x − 2." },
];

const CSS = `
.h15-caso { padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h15-caso p { margin: 0; font: 600 15.5px/1.4 Geist, Inter, sans-serif; }
.h15-tag { display: inline-block; margin-bottom: 4px; padding: 2px 8px; border-radius: 6px; background: #1c2a5c; color: #F6F1E7; font: 700 11.5px/1.3 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .05em; }
`;

export default function H15RepasoMezclado({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h15-repaso-mezclado";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "calendario-pared", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "maleta", alto: 76 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Último día antes de la cumbre. Teo repasa siete cuentas sueltas: porcentajes, desigualdades, rectas y sistemas, todas mezcladas."
        reto="Resuelve cada cuenta con su respuesta." />
    );
  }
  const anotar = ({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta);
  const fallo = () => onFallo?.({ item: it.id });

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: it.objeto, alto: 62, abajo: 24 }} alto={118} style={{ justifyContent: "center" }} />
      <div className="h15-caso of-cae" key={it.id} data-escena>
        <span className="h15-tag">{it.tema}</span>
        <p>{it.texto} <span style={{ color: "#565C66", fontWeight: 500 }}>(Cifras inventadas.)</span></p>
      </div>
      {!ronda.resuelto && (
        <>
          <h2 className="of-consigna">{it.pregunta ?? (it.tipo === "par" ? "¿Cuántos buses y tranvías? Escribe (x, y)." : "Escribe tu respuesta.")}</h2>
          {it.tipo === "numero" && <PreguntaNumero key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.texto} onResuelta={anotar} onFallo={fallo} />}
          {it.tipo === "conjunto" && <PreguntaConjunto key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} variable={it.v} etiqueta={it.pregunta} onResuelta={anotar} onFallo={fallo} />}
          {it.tipo === "par" && <PreguntaPar key={"q" + it.id} x={it.x} y={it.y} tipicos={it.tipicos} retroBien={it.bien} onResuelta={anotar} onFallo={fallo} />}
          {it.tipo === "recta" && <PreguntaRecta key={"q" + it.id} m={it.m} b={it.b} tipicos={it.tipicos} retroBien={it.bien} mostrar={it.mostrar} onResuelta={anotar} onFallo={fallo} />}
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{it.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
