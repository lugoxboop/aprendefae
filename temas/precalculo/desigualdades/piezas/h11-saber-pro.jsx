/*
 * pc-de-h11 · PROBLEMA TIPO SABER PRO (Gen) — D13 elegir el camino. Difícil, 50 FP.
 *
 * Ingenio: cinco problemas mezclados de la cumbre, como en la prueba Saber Pro. Paso 1: el
 * coordinador ELIGE el camino (despejar, las tres partes a la vez, o pasar a un lado y
 * tabla de signos) y el diagrama de decisión (plan D13) ilumina la ruta: ¿tiene x²? →
 * ¿tiene tres partes? Paso 2: escribe el conjunto solución (con ∅ y ℝ).
 * Mezcla intercalada a propósito: el tipo no se repite dos veces seguidas.
 * Errores del plan: usar tabla de signos en una lineal, despejar x² como lineal, (x − 2)² < 0
 * con solución (k4).
 * Respaldo: práctica intercalada que obliga a elegir la estrategia (Rohrer y Taylor, 2007);
 * diagrama de decisión como andamio (plan F9 del piloto).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Hoja, Portada, PreguntaConjunto, Progreso, RectaConjunto, RetroOF, T, Teo, barajar, leer, useRonda } from "./comun/intervalos.jsx";

const CAMINOS = [
  { id: "lineal", texto: "Despejar x, como una ecuación" },
  { id: "doble", texto: "Operar las tres partes a la vez" },
  { id: "cuadratica", texto: "Pasar a un lado y tabla de signos" },
];
/* RETRO_CAMINO[elegido][correcto]: por qué el elegido no sirve. */
const RETRO_CAMINO = {
  lineal: { doble: "Tiene tres partes: lo que se haga, va a las tres.", cuadratica: "Tiene x²: despejar no sirve; se factoriza y se mira el signo." },
  doble: { lineal: "Solo hay dos lados: se despeja como una lineal.", cuadratica: "Tiene x²: va a un lado y tabla de signos." },
  cuadratica: { lineal: "No hay x²: basta despejar.", doble: "No hay x² y sí tres partes: se opera en las tres." },
};
export const PROBLEMAS = [
  { id: "k1", objeto: "tranvia", contexto: "La tarifa del transporte es 5 + 2k (k = km) y debe quedar entre 15 y 25, incluidos.", tex: "15 \\le 5 + 2k \\le 25", v: "k", camino: "doble", pedida: "[5,10]", min: 0, max: 14, rot: [0, 2, 4, 5, 6, 8, 10, 12, 14],
    tipicos: [{ resp: "[10,20]", retro: "Resta 5 en las tres partes: 10 ≤ 2k ≤ 20, y luego entre 2." }], bien: "10 ≤ 2k ≤ 20, entre 2: 5 ≤ k ≤ 10." },
  { id: "k2", objeto: "tablero-corcho", contexto: "El costo extra de un taller es x² − 6x + 8 y se quiere que sea negativo.", tex: "x^2 - 6x + 8 < 0", v: "x", camino: "cuadratica", pedida: "(2,4)", min: 0, max: 6, rot: [0, 1, 2, 3, 4, 5, 6],
    tipicos: [{ resp: "(-∞,2)∪(4,∞)", retro: "Ahí el producto es +. Se pide < 0: entre los cortes." }, { resp: "[2,4]", retro: "En 2 y 4 vale 0, y 0 no es < 0." }], bien: "(x − 2)(x − 4) < 0 entre 2 y 4." },
  { id: "k3", objeto: "bolsa-dinero", contexto: "Lo que sobra del fondo, −3(x − 2), no puede ser menor que 2x + 1.", tex: "-3(x - 2) \\ge 2x + 1", v: "x", camino: "lineal", pedida: "(-∞,1]", min: -3, max: 4, rot: [-3, -2, -1, 0, 1, 2, 3, 4],
    tipicos: [{ resp: "[1,∞)", retro: "−5x ≥ −5: al dividir entre −5 se voltea. x ≤ 1." }, { resp: "(-∞,1)", retro: "Con x = 1: 3 ≥ 3 sí cumple. Lleva corchete." }], bien: "−3x + 6 ≥ 2x + 1 → −5x ≥ −5 → x ≤ 1." },
  { id: "k4", objeto: "calculadora", contexto: "Teo dice que x² + 4 es menor que 4x para algún x. ¿Para cuáles?", tex: "x^2 + 4 < 4x", v: "x", camino: "cuadratica", pedida: "∅", min: -1, max: 5, rot: [-1, 0, 1, 2, 3, 4, 5],
    tipicos: [{ resp: "ℝ", retro: "Con x = 0: 4 < 0 es falso. No sirve todo ℝ." }, { resp: "(-∞,2)∪(2,∞)", retro: "(x − 2)² nunca es negativo: < 0 no se cumple nunca." }], bien: "x² − 4x + 4 = (x − 2)² ≥ 0 siempre: nunca < 0, ∅." },
  { id: "k5", objeto: "termometro-pared", contexto: "La bodega debe estar entre −1 y 8 grados: la lectura es 2 − 3t, con t = horas de apagón.", tex: "-1 < 2 - 3t < 8", v: "t", camino: "doble", pedida: "(-2,1)", min: -4, max: 3, rot: [-4, -3, -2, -1, 0, 1, 2, 3],
    tipicos: [{ resp: "(1,-2)", retro: "Al voltear, se reescribe de menor a mayor: −2 < t < 1." }, { resp: "(-1,2)", retro: "Resta 2: −3 < −3t < 6; entre −3 y voltea: −2 < t < 1." }], bien: "−3 < −3t < 6; entre −3 se voltea: −2 < t < 1." },
];

const CSS = `
.h11-diagrama { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 6px; font: 600 12.5px/1.25 Geist, Inter, sans-serif; text-align: center; }
.h11-preg { grid-column: 1 / -1; display: flex; gap: 6px; justify-content: center; align-items: center; color: #B6BBC5; flex-wrap: wrap; }
.h11-preg span { padding: 4px 8px; border-radius: 999px; border: 1.5px dashed #3A3F49; }
.h11-caja { padding: 8px 4px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #1B1E24; color: #B6BBC5; transition: all 300ms; }
.h11-caja[data-on="1"] { border-color: #4FC9E0; background: rgba(79,201,224,.14); color: #F4F5F7; box-shadow: 0 0 0 3px rgba(79,201,224,.25); }
.h11-caja b { display: block; font: 800 13px/1.2 "Geist Mono", monospace; margin-bottom: 2px; }
.h11-prob { font-size: 23px; text-align: center; padding: 4px 0; }
.h11-ctx { margin: 0; font-size: 14.5px; line-height: 1.4; color: #2a2f38; }
`;

export default function H11SaberPro({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h11-saber-pro";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PROBLEMAS.length, terminar);
  const pr = PROBLEMAS[ronda.paso];
  const [camino, setCamino] = useState(null);
  const [limpio, setLimpio] = useState(true);
  const [orden] = useState(() => Object.fromEntries(PROBLEMAS.map((q) => [q.id, barajar(CAMINOS)])));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "portapapeles", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "reloj-arena", alto: 84 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Antes de la cumbre llegan problemas mezclados, como en la prueba Saber Pro. Cada uno pide un camino distinto: lineal, doble o cuadrática."
        reto="Elige el camino y escribe el conjunto solución." />
    );
  }
  function seguir() { setCamino(null); setLimpio(true); ronda.seguir(); }
  const on = (k) => (camino === k ? "1" : undefined);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={PROBLEMAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: pr.objeto, alto: 62, abajo: 24 }} alto={118} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1 }}><p className="of-rotulo">Problema {ronda.paso + 1} de {PROBLEMAS.length}</p><p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Tipo Saber Pro (cifras inventadas).</p></div>
      </Escena>
      <Hoja key={pr.id}>
        <p className="h11-ctx">{pr.contexto}</p>
        <div className="h11-prob"><Formula tex={pr.tex} /></div>
      </Hoja>
      <div className="dg-pizarra" data-escena aria-label="Diagrama de decisión" role="group">
        <div className="h11-diagrama">
          <div className="h11-preg"><span>¿Tiene x²?</span>→<span>No: ¿tres partes?</span></div>
          <div className="h11-caja" data-on={on("lineal")}><b>Lineal</b>no x², dos lados</div>
          <div className="h11-caja" data-on={on("doble")}><b>Doble</b>no x², tres partes</div>
          <div className="h11-caja" data-on={on("cuadratica")}><b>Cuadrática</b>sí x²</div>
        </div>
      </div>
      {!camino && <h2 className="of-consigna">¿Qué camino sigues?</h2>}
      {!camino && (
        <Elige key={"c" + pr.id} etiqueta="El camino" correcta={pr.camino} opciones={orden[pr.id].map((o) => ({ ...o, retro: o.id === pr.camino ? "Ese es el camino." : RETRO_CAMINO[o.id][pr.camino] }))}
          onResuelta={({ ok }) => { if (!ok) setLimpio(false); setTimeout(() => setCamino(pr.camino), ok ? 400 : 0); }} onFallo={() => { setLimpio(false); onFallo?.({ item: pr.id }); }} />
      )}
      {camino && !ronda.resuelto && (
        <>
          <RetroOF estado="bien">{`Camino: ${CAMINOS.find((c) => c.id === camino).texto.toLowerCase()}.`}</RetroOF>
          <h2 className="of-consigna">Escribe el conjunto solución.</h2>
          <PreguntaConjunto key={"q" + pr.id} pedida={pr.pedida} tipicos={pr.tipicos} variable={pr.v} conTodo etiqueta="El conjunto solución" retroBien={pr.bien}
            onResuelta={({ ok, respuesta }) => ronda.anotar(pr.id, ok && limpio, `${camino} · ${respuesta}`)} onFallo={() => onFallo?.({ item: pr.id })} />
        </>
      )}
      {ronda.resuelto && (
        <div className="dg-pizarra of-cae">
          <RectaConjunto min={pr.min} max={pr.max} rotulos={pr.rot} partes={leer(pr.pedida).partes} />
          <RetroOF estado="bien">{pr.bien}</RetroOF>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
