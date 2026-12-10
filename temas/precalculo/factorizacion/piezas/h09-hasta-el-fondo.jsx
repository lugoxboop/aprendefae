/*
 * pc-fac-h09 · HASTA EL FONDO (Gen) — F9, factorizar por completo. Difícil.
 *
 * Microdesafíos encadenados + práctica mezclada (Rohrer y Taylor): cada etiqueta
 * es un bloque de madera (ilustrado) que se parte por pasos. En cada paso el
 * inspector elige el método (la pregunta de la estrategia del plan F9: ¿factor
 * común? ¿cuántos términos? ¿patrón? ¿se puede seguir?) y escribe cómo queda.
 * Se termina solo cuando ningún bloque se puede partir más: elegir «ya no se
 * parte» antes de tiempo es el error E-e (2x² − 8 = 2(x² − 4) y parar), y x²+4
 * se queda entero (suma de cuadrados, E-d).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_TALLER, Ilustrado, RetroTT, Teo } from "./comun/taller.jsx";
import EntradaMate from "./comun/entrada.jsx";
import { revisar, leer, factores, poliDe, iguales } from "./comun/revisor.js";

const FC = "fc", DC = "dc", TCP = "tcp", TRI = "tri", AGR = "agr", FIN = "fin";
const METODOS = [[FC, "Factor común"], [DC, "Diferencia de cuadrados"], [TCP, "Trinomio cuadrado perfecto"], [TRI, "Trinomio: el par"], [AGR, "Agrupación"], [FIN, "Ya no se parte"]];

/* pasos: el método que toca y cómo queda; bloques: los factores tras ese paso. */
export const ETIQUETAS = [
  { id: "f1", finMal: ["Aún se parte: los dos términos tienen un 2 común.", "Aún se parte: x² − 4 es diferencia de cuadrados."], tex: "2x^2-8", mini: "Primer bloque: dos términos.",
    pasos: [{ m: FC, queda: "2(x^2-4)", bloques: ["2", "x^2-4"] }, { m: DC, queda: "2(x+2)(x-2)", bloques: ["2", "x+2", "x-2"] }],
    noEs: { [DC]: "2x² y 8 no son cuadrados. Primero saca el 2.", [FIN]: "Aún se parte: los dos términos tienen un 2 común." } },
  { id: "f2", finMal: ["Aún se parte: x⁴ y 16 son cuadrados que se restan.", "Aún se parte: x² − 4 todavía es diferencia de cuadrados."], tex: "x^4-16", mini: "Este bloque es más grueso: x a la cuarta.",
    pasos: [{ m: DC, queda: "(x^2+4)(x^2-4)", bloques: ["x^2+4", "x^2-4"] }, { m: DC, queda: "(x^2+4)(x+2)(x-2)", bloques: ["x^2+4", "x+2", "x-2"] }],
    noEs: { [FC]: "No hay nada común en x⁴ y 16, salvo el 1.", [FIN]: "Aún se parte: busca dos cuadrados que se restan." } },
  { id: "f3", finMal: ["Aún se parte: empieza por el factor común 3x.", "Aún se parte: x² + 2x − 8 es un trinomio con par."], tex: "3x^3+6x^2-24x", mini: "Tres términos y todos llevan algo en común.",
    pasos: [{ m: FC, queda: "3x(x^2+2x-8)", bloques: ["3x", "x^2+2x-8"] }, { m: TRI, queda: "3x(x+4)(x-2)", bloques: ["3x", "x+4", "x-2"] }],
    noEs: { [TRI]: "Primero lo común: 3x está en los tres términos.", [FIN]: "Aún se parte: empieza por el factor común." } },
  { id: "f4", finMal: ["Aún se parte: las dos partes llevan x.", "Aún se parte: x² − 1 es diferencia de cuadrados."], tex: "x^3-x", mini: "El último: parece pequeño.",
    pasos: [{ m: FC, queda: "x(x^2-1)", bloques: ["x", "x^2-1"] }, { m: DC, queda: "x(x+1)(x-1)", bloques: ["x", "x+1", "x-1"] }],
    noEs: { [DC]: "x³ no es un cuadrado. Saca primero la x común.", [FIN]: "Aún se parte: las dos partes llevan x." } },
];
/* Retro de método equivocado cuando la etiqueta no trae una propia (≤ 15 palabras). */
const NO_ES = {
  [FC]: "No queda nada común en ese bloque. Mira cuántos términos tiene.",
  [DC]: "No son dos cuadrados que se restan.",
  [TCP]: "No es un cuadrado perfecto: revisa el término del medio.",
  [TRI]: "No es un trinomio x² + bx + c.",
  [AGR]: "Agrupación es para cuatro términos.",
  [FIN]: "Aún se parte. Mira el bloque que sigue grande.",
};
const nFactores = (t) => factores(leer(t)).filter((f) => !(f.op === "n" && Math.abs(f.v) === 1)).length;

const CSS = `
.h09-patio { display: flex; flex-wrap: wrap; justify-content: center; align-items: flex-end; gap: 8px; padding: 14px 8px; min-height: 190px; align-content: center; }
.h09-bloque { position: relative; display: grid; justify-items: center; }
.h09-rot { position: absolute; left: 50%; top: 52%; transform: translate(-50%, -50%); padding: 4px 8px; border-radius: 8px; background: rgba(244,235,214,.96); color: #121418; white-space: nowrap; box-shadow: 0 2px 6px rgba(0,0,0,.3); }
.h09-bloque[data-fin="1"] .h09-rot { outline: 2px solid #1F7A6E; }
.h09-metodos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h09-metodo { min-height: 48px; padding: 8px 10px; border-radius: 12px; border: 1.5px solid #3A3F49; background: #1B1E24; color: #F4F5F7; font: 600 15px/1.2 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.h09-metodo[data-fin="1"] { grid-column: 1 / -1; border-style: dashed; }
.h09-metodo:disabled { opacity: .45; cursor: default; }
.h09-metodo:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h09-barra { display: flex; gap: 5px; } .h09-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h09-barra span[data-hecho="1"] { background: #4FC2B2; } .h09-barra span[data-hecho="0"] { background: #F28B6A; }
`;

export default function H09HastaElFondo({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [paso, setPaso] = useState(0);
  const [fase, setFase] = useState("metodo"); // metodo → escribir → (siguiente paso) … → listo
  const [malos, setMalos] = useState([]);
  const [texto, setTexto] = useState("");
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [resultados, setResultados] = useState([]);
  const limpio = useRef(true);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const e = ETIQUETAS[i];
  const id = pieza?.id ?? "pc-fac-h09-hasta-el-fondo";
  const bloques = paso === 0 ? [e.tex] : e.pasos[paso - 1].bloques;
  const previo = paso === 0 ? e.tex : e.pasos[paso - 1].queda;
  const terminado = paso === e.pasos.length;

  function anotar(ok, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: e.id, ok, respuesta, orden: i + 1 });
    if (!ok) onFallo?.({ item: e.id });
  }

  function metodo(m) {
    if (terminado) {
      if (m === FIN) { anotar(limpio.current, e.pasos[e.pasos.length - 1].queda); setFase("listo"); setRetro({ estado: "bien", texto: e.id === "f2" ? "Hasta el fondo. x² + 4 se queda: suma de cuadrados." : "Factorizada por completo: ningún factor se puede seguir partiendo." }); return; }
      limpio.current = false; setMalos((v) => [...v, m]);
      setRetro({ estado: "mal", texto: "Ya no queda nada por partir: ningún factor se puede factorizar más." });
      return;
    }
    if (m === e.pasos[paso].m) { setFase("escribir"); setRetro({ estado: "bien", texto: "Ese método. Ahora escribe cómo queda." }); return; }
    limpio.current = false; setMalos((v) => [...v, m]);
    setRetro({ estado: "mal", texto: m === FIN ? e.finMal[paso] : (paso === 0 && e.noEs[m]) || NO_ES[m] });
  }

  function comprobar() {
    const r = revisar(texto, { pedida: e.tex, forma: "producto" });
    if (r.motivo === "vacio" || r.motivo === "ilegible") { setRetro({ estado: "mal", texto: r.motivo === "vacio" ? "Escribe tu respuesta en el campo." : "No logro leerlo. Revisa paréntesis y signos." }); return; }
    if (!r.ok) { limpio.current = false; setFallos((f) => f + 1); setRetro({ estado: "mal", texto: r.motivo === "suma" ? "Eso aún es una suma. Escríbelo como producto." : "Multiplica lo que escribiste: no da la etiqueta. Revisa signos." }); return; }
    if (nFactores(texto) <= nFactores(previo)) { limpio.current = false; setFallos((f) => f + 1); setRetro({ estado: "mal", texto: "Equivale, pero no partiste nada nuevo. Aplica el método al bloque." }); return; }
    setPaso((v) => v + 1); setTexto(""); setFallos(0); setMalos([]); setFase("metodo");
    setRetro({ estado: "bien", texto: "Se partió. ¿Algún bloque se puede partir más?" });
  }

  function verRespuesta() { limpio.current = false; setPaso((v) => v + 1); setTexto(""); setFallos(0); setMalos([]); setFase("metodo"); setRetro({ estado: "bien", texto: `Queda: ${e.pasos[paso].queda}.`.replace(/\^2/g, "²").replace(/-/g, "−") }); }

  function seguir() {
    if (i + 1 < ETIQUETAS.length) { setI(i + 1); setPaso(0); setFase("metodo"); setMalos([]); setTexto(""); setFallos(0); setRetro(null); limpio.current = true; return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / ETIQUETAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 0, padding: "10px 6px 8px" }}>
          <Teo tamano={180} animo="tranquila" style={{ flex: "none" }} />
          <div style={{ display: "grid", justifyItems: "center", flex: "none", paddingBottom: 8 }}>
            <Ilustrado id="bloque-madera" alto={64} />
            <div style={{ display: "flex", gap: 4 }}><Ilustrado id="bloque-madera" alto={42} /><Ilustrado id="bloque-madera" alto={42} /></div>
          </div>
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">Cada etiqueta es un bloque de madera. Teo lo parte con un método a la vez, hasta que ningún pedazo se pueda partir.</p>
        <h2 className="tt-consigna">Parte cada bloque hasta el fondo.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  const altoBloque = bloques.length === 1 ? 130 : bloques.length === 2 ? 100 : 72;
  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h09-barra" aria-label={`Bloque ${i + 1} de ${ETIQUETAS.length}`}>
        {ETIQUETAS.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="tt-pizarra" data-escena>
        <div className="h09-patio" aria-label={`Bloques: ${bloques.join(" por ")}`}>
          {bloques.map((b, k) => (
            <div key={`${paso}-${k}`} className="h09-bloque tt-cae" data-fin={fase === "listo" ? "1" : undefined} style={{ animationDelay: `${k * 90}ms` }}>
              <Ilustrado id="bloque-madera" alto={altoBloque} />
              <span className="h09-rot"><Formula tex={b} /></span>
            </div>
          ))}
        </div>
        <p style={{ margin: 0, textAlign: "center", padding: "0 8px 10px", fontSize: 15, color: "#B6BBC5" }}>{paso === 0 ? "Bloque entero" : <>Va así: <Formula tex={e.pasos[paso - 1].queda} /></>}</p>
      </div>
      <p className="tt-texto--2" style={{ margin: 0, fontSize: 15 }}>{e.mini}</p>
      {fase === "metodo" && (
        <>
          <h2 className="tt-consigna">{paso === 0 ? "¿Con qué método empiezas?" : "¿Y ahora? ¿Sigue partiéndose?"}</h2>
          <div className="h09-metodos" role="group" aria-label="Métodos">
            {METODOS.map(([m, nombre]) => (
              <button key={m} type="button" className="h09-metodo" data-fin={m === FIN ? "1" : undefined} data-metodo={m} disabled={malos.includes(m)} onClick={() => metodo(m)}>{nombre}</button>
            ))}
          </div>
        </>
      )}
      {fase === "escribir" && (
        <>
          <h2 className="tt-consigna">Escribe cómo queda después de este paso.</h2>
          <EntradaMate valor={texto} onCambio={setTexto} onEnviar={comprobar} estado={retro?.estado} etiqueta="Cómo queda tras el paso" />
        </>
      )}
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      <BarraAccion>
        {fase === "listo" ? <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < ETIQUETAS.length ? "Siguiente bloque" : "Terminar"}</button>
          : fase === "escribir" ? (fallos >= 2 ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button type="button" className="tt-boton" onClick={verRespuesta} data-ver>Ver cómo queda</button>
              <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
            </div>
          ) : <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>)
          : <span />}
      </BarraAccion>
    </div>
  );
}
