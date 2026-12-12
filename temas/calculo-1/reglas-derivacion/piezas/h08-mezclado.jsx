/*
 * c1-reg-h08 · MEZCLADO DE REGLAS (Gen) — G1 a G9, práctica mezclada. Difícil, 50 FP. (M3)
 *
 * Ingenio: el cierre del tema. Seis fórmulas del tablero llegan REVUELTAS (nunca dos seguidas
 * con la misma regla) y el analista escribe cada derivada. A la izquierda está el MAPA DE
 * DECISIÓN del Aprender G9, en fila: ¿exponente que cambia? → ¿suma? → ¿producto? → ¿cociente?
 * → ¿algo dentro de algo? (el exponente variable va primero: si no, xˣ parece «algo dentro») Al acertar, el mapa se recorre: cada pregunta que no aplica se marca
 * «no» y la que aplica se enciende «sí» con su regla. Así el estudiante ve el CAMINO que debió
 * seguir para elegir, no solo la cuenta.
 * Aquí entran G5 (seno y coseno) y G8 (ln), que no tienen Hacer propio en el plan.
 * Errores del plan: E-G1 (m2: 2x cos x), E-G2 (m4: 1/eˣ), E-G3 (m3: −sen 3x), E-G6 (m6:
 * 2x·x^(2x − 1)), d/dx(cos x) = sen x (m3: 3 sen 3x), d/dx ln(5x) = 1/(5x) (m5), la constante
 * (m1: 12x³ − 3).
 * Progresión: básicas → cadena con coseno → producto con seno → cociente con eˣ → ln con algo
 * adentro (que se simplifica) → exponente variable.
 * Respaldo: práctica intercalada (Rohrer y Taylor, 2007) y espaciada (M3 de la skill);
 * respuesta abierta con revisor por equivalencia (M1); el mapa visible baja la carga de elegir
 * mientras se automatiza (carga cognitiva, Sweller).
 * Fidelidad (Stewart §3.1–3.6). Fórmulas distintas de las de los Aprender y de h01–h07.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RD, Escena, Gato, Ilustrado, PAPEL, Portada, PreguntaFuncion, Progreso, Teo, teclas, texMate, useRonda } from "./comun-hacer.jsx";

const E = Math.exp; const sen = Math.sin; const cos = Math.cos; const ln = Math.log;
const TECLAS = teclas(["x", "^", "+", "−", "·", "/", "(", ")", "eˣ", "ln", "sen", "cos"]);

export const NODOS = [
  { id: "log", pregunta: "¿Exponente que cambia con x?", regla: "derivación logarítmica" },
  { id: "suma", pregunta: "¿Suma o resta?", regla: "término a término" },
  { id: "pro", pregunta: "¿Producto?", regla: "regla del producto" },
  { id: "coc", pregunta: "¿Cociente?", regla: "regla del cociente" },
  { id: "cad", pregunta: "¿Algo dentro de algo?", regla: "regla de la cadena" },
];

export const ITEMS = [
  { id: "m1", nodo: "suma", ilustrado: "cartel-obra", dato: "El costo de las vallas, otra vez.", ftex: "f(x) = 3x^{4} - 5x + 2",
    g: (x) => 12 * x ** 3 - 5, mostrar: "12x^3 − 5",
    tipicos: [{ g: (x) => 12 * x ** 3 - 3, retro: "El 2 es constante: deriva en 0, no suma ni resta." }, { g: (x) => 12 * x ** 4 - 5, retro: "A 3x⁴ le falta restar 1 al exponente." }],
    bien: "Suma de básicas: 12x³ − 5." },
  { id: "m2", nodo: "cad", ilustrado: "reloj-pared", dato: "Visitas que suben y bajan tres veces más rápido.", ftex: "f(x) = \\cos(3x)",
    g: (x) => -3 * sen(3 * x), mostrar: "−3sen(3x)",
    tipicos: [{ g: (x) => -sen(3 * x), retro: "Falta ·3, la derivada de adentro." }, { g: (x) => 3 * sen(3 * x), retro: "(cos u)′ = −sen u: falta el signo menos." }, { g: (x) => -3 * sen(x), retro: "Afuera, adentro se deja igual: sen(3x)." }],
    bien: "Afuera cos, adentro 3x: −sen(3x)·3." },
  { id: "m3", nodo: "pro", ilustrado: "antena", dato: "La señal: alcance x² por la onda sen x.", ftex: "f(x) = x^{2}\\operatorname{sen} x",
    g: (x) => 2 * x * sen(x) + x * x * cos(x), mostrar: "2x·sen(x) + x^2·cos(x)",
    tipicos: [{ g: (x) => 2 * x * cos(x), retro: "Eso es f′g′. Faltan las dos franjas: f′g + fg′." }, { g: (x) => 2 * x * sen(x) - x * x * cos(x), retro: "(sen x)′ = +cos x: sin signo menos." }],
    bien: "2x·sen x + x²·cos x: las dos franjas." },
  { id: "m4", nodo: "coc", ilustrado: "urna-vidrio", dato: "Votos x entre el ruido eˣ que crece.", ftex: "f(x) = \\dfrac{x}{e^{x}}",
    g: (x) => (1 - x) / E(x), mostrar: "(e^(x) − x·e^(x))/e^(2x)",
    tipicos: [{ g: (x) => 1 / E(x), retro: "Eso es f′/g′. Abajo·(arriba)′ − arriba·(abajo)′, sobre abajo²." }, { g: (x) => (x - 1) / E(x), retro: "El orden se volteó: primero eˣ·1." }],
    bien: "(eˣ − x·eˣ)/e^(2x) = (1 − x)/eˣ." },
  { id: "m5", nodo: "cad", ilustrado: "megafono", dato: "Alcance del megáfono con 5 parlantes.", ftex: "f(x) = \\ln(5x)",
    g: (x) => 1 / x, mostrar: "5/(5x)",
    tipicos: [{ g: (x) => 1 / (5 * x), retro: "Falta ·5, la derivada de adentro: 5/(5x) = 1/x." }, { g: (x) => 5 / x, retro: "Se divide entre todo lo de adentro, 5x." }],
    bien: "5/(5x) = 1/x. Claro: ln 5x = ln 5 + ln x." },
  { id: "m6", nodo: "log", ilustrado: "letrero-luminoso", dato: "El modelo raro del final: x elevado a 2x.", ftex: "f(x) = x^{2x}",
    g: (x) => x ** (2 * x) * (2 * ln(x) + 2), mostrar: "x^(2x)·(2ln(x) + 2)",
    tipicos: [{ g: (x) => 2 * x * x ** (2 * x - 1), retro: "La potencia pide exponente fijo. Saca ln: ln f = 2x·ln x." }, { g: (x) => x ** (2 * x) * (2 * ln(x)), retro: "Falta un término: (2x·ln x)′ = 2 ln x + 2." }],
    bien: "ln f = 2x ln x, así que f′ = x^(2x)(2 ln x + 2)." },
];

export default function H08Mezclado({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-reg-h08-mezclado";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RD + CSS_H08;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mapa-plegable", alto: 86 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-herramientas", alto: 92 }} alto={216} />}
        papel={PAPEL}
        contexto="Último encargo: seis fórmulas del tablero llegan revueltas, cada una con su regla. El mapa te recuerda qué preguntarte. Fórmulas de ejemplo."
        reto="Deriva cada fórmula; elige tú la regla." />
    );
  }

  const hasta = NODOS.findIndex((x) => x.id === it.nodo);
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Fórmula {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
      </div>
      <div className="rd-modelo"><Formula tex={it.ftex} /></div>
      <div className="h08-mapa" role="list" aria-label="Mapa de decisión: qué preguntarte para elegir la regla">
        {NODOS.map((x, k) => {
          const estado = !listo ? "espera" : k < hasta ? "no" : k === hasta ? "si" : "fuera";
          return (
            <div key={x.id} role="listitem" className="h08-nodo of-cae" data-estado={estado} style={{ animationDelay: listo ? `${k * 180}ms` : "0ms" }}
              aria-label={`${x.pregunta} ${estado === "no" ? "No." : estado === "si" ? `Sí: ${x.regla}.` : ""}`}>
              <span className="h08-rombo" aria-hidden="true"><i>{k + 1}</i></span>
              <span className="h08-preg">{x.pregunta}</span>
              <span className="h08-resp" aria-hidden="true">{estado === "no" ? "no ↓" : estado === "si" ? `sí → ${x.regla}` : ""}</span>
            </div>
          );
        })}
      </div>
      {listo && (
        <div className="eo-gato of-cae" data-gato style={{ gridTemplateColumns: "auto 1fr" }}>
          <Gato tamano={58} animo="feliz" />
          <p className="of-texto" style={{ margin: 0, fontSize: 15 }}>El camino: {hasta > 0 ? `${hasta} «no» y luego` : "a la primera,"} {NODOS[hasta].regla}.</p>
        </div>
      )}
      {!listo && <h2 className="of-consigna">Escribe f′(x).</h2>}
      <PreguntaFuncion key={it.id + "q"} g={it.g} mostrar={it.mostrar} tipicos={it.tipicos} retroBien={it.bien}
        prefijo="f′(x) =" etiqueta="La derivada f′(x)" placeholder="usa el teclado" teclas={TECLAS} aTex={texMate}
        retroOtro="Esa no es. Recorre el mapa: ¿qué regla va primero?"
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H08 = `
.h08-mapa { display: grid; gap: 6px; padding: 10px; border-radius: 16px; background: #FBF7EE; color: #1c2a5c; box-shadow: 0 10px 22px rgba(0,0,0,.45);
  background-image: repeating-linear-gradient(0deg, transparent 0 23px, #e6dcc4 23px 24px); }
.h08-nodo { display: grid; grid-template-columns: 32px 1fr; align-items: center; gap: 2px 8px; padding: 6px 8px; border-radius: 12px; border: 2px solid #c9b98f; background: #fffaf0; }
.h08-rombo { width: 26px; height: 26px; display: grid; place-items: center; transform: rotate(45deg); border-radius: 5px; background: #1c2a5c; color: #FBF7EE; font: 800 12px/1 "Geist Mono", monospace; }
.h08-rombo i { font-style: normal; transform: rotate(-45deg); }
.h08-preg { font: 700 15px/1.25 Geist, sans-serif; }
.h08-resp { grid-column: 2; font: 800 13.5px/1.2 Geist, sans-serif; }
.h08-resp:empty { display: none; }
.h08-nodo[data-estado="no"] { opacity: .6; border-style: dashed; }
.h08-nodo[data-estado="no"] .h08-resp { color: #565C66; }
.h08-nodo[data-estado="si"] { border-color: #2f9e8f; background: #dff5f0; box-shadow: 0 0 0 3px #4FC2B266; }
.h08-nodo[data-estado="si"] .h08-rombo { background: #2f9e8f; }
.h08-nodo[data-estado="si"] .h08-resp { color: #1d6f64; }
.h08-nodo[data-estado="fuera"] { opacity: .35; }
`;
