/*
 * c1-exp-h06 · ¿SIRVE ESTA SOLUCIÓN? (Gen) — L8 ecuaciones logarítmicas y soluciones extrañas.
 * Medio, 25 FP. La ÚNICA A-B-C-D del tema (1 de 7), con componente animado.
 *
 * Ingenio: el pasante resolvió ecuaciones del informe y le salieron dos candidatos. El analista
 * decide cuáles sirven en la ecuación ORIGINAL. Al responder, el gato mete cada candidato en
 * cada logaritmo: por argumento, una barra que crece hacia la derecha (positivo: existe, ✓) o
 * hacia la izquierda rayada en coral (negativo o cero: «no existe», ✗). Nunca solo color: barra
 * a un lado u otro, rayas y ✓/✗.
 * Errores del plan: E-L5 aceptar un x que deja negativo un argumento (s1, s2) y su espejo: creer
 * que «las soluciones negativas nunca valen» (s3: x = −1 sí sirve) o descartar sin comprobar
 * (s4: las dos sirven).
 * Progresión: el caso del Aprender con otros números → otra base → un negativo que SÍ sirve →
 * las dos sirven.
 * Respaldo: autoexplicación y verificación como paso explícito (Chi et al., 1989); contraste de
 * casos que se parecen en la superficie (Rittle-Johnson y Star, 2007).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Conejo, Elige, Escena, Gato, PAPEL, Portada, Progreso, barajar, d, useRonda } from "./comun-hacer.jsx";

export const ECUACIONES = [
  { id: "s1", tex: "\\log_3 x + \\log_3(x - 8) = 2", pasos: "x(x − 8) = 9 → x = 9 o x = −1", c: [9, -1], args: [["x", (x) => x], ["x − 8", (x) => x - 8]], correcta: "a",
    op: { a: ["Solo x = 9", "x = 9 deja los dos argumentos positivos; x = −1 no."], b: ["Solo x = −1", "Con x = −1, log₃(−1) no existe."], c: ["Las dos", "x = −1 deja log₃(−1): no existe. Es extraña."], d: ["Ninguna", "x = 9 sirve: log₃ 9 + log₃ 1 = 2 + 0 = 2."] } },
  { id: "s2", tex: "\\log(x + 3) + \\log x = 1", pasos: "x(x + 3) = 10 → x = 2 o x = −5", c: [2, -5], args: [["x + 3", (x) => x + 3], ["x", (x) => x]], correcta: "a",
    op: { a: ["Solo x = 2", "x = 2: log 5 + log 2 = log 10 = 1. Sirve."], b: ["Solo x = −5", "Con x = −5, log(−2) y log(−5) no existen."], c: ["Las dos", "x = −5 da log(−2): no existe. Se descarta."], d: ["Ninguna", "x = 2 sí: log 5 + log 2 = 1."] } },
  { id: "s3", tex: "\\log_2(x + 5) + \\log_2(x + 3) = 3", pasos: "(x + 5)(x + 3) = 8 → x = −1 o x = −7", c: [-1, -7], args: [["x + 5", (x) => x + 5], ["x + 3", (x) => x + 3]], correcta: "a",
    op: { a: ["Solo x = −1", "x = −1 deja argumentos 4 y 2, positivos. Sirve aunque x sea negativa."], b: ["Solo x = −7", "Con x = −7, log₂(−2) no existe."], c: ["Las dos", "x = −7 da log₂(−2) y log₂(−4): no existen."], d: ["Ninguna", "x negativa no basta para descartar: mira los argumentos. x = −1 da 4 y 2."] } },
  { id: "s4", tex: "\\log_2(x^2) = 4", pasos: "x² = 16 → x = 4 o x = −4", c: [4, -4], args: [["x²", (x) => x * x]], correcta: "c",
    op: { a: ["Solo x = 4", "Con x = −4 el argumento es (−4)² = 16: positivo. También sirve."], b: ["Solo x = −4", "x = 4 también da 16 adentro: sirve."], c: ["Las dos", "Las dos dejan x² = 16 adentro: log₂ 16 = 4."], d: ["Ninguna", "Las dos dejan 16 adentro, positivo: sirven."] } },
];
const LETRAS = { a: "a", b: "b", c: "c", d: "d" };

/* Barra de un argumento: positiva a la derecha (existe), negativa a la izquierda rayada (no existe). */
function Barra({ rot, valor, max, retraso }) {
  const ok = valor > 0;
  const w = Math.min(50, (Math.abs(valor) / max) * 50);
  return (
    <div className="h6-fila" style={{ animationDelay: `${retraso}ms` }}>
      <span className="h6-rot">{rot} = {d(valor)}</span>
      <div className="h6-pista" aria-hidden="true">
        <span className="h6-cero" />
        <span className="h6-barra" data-ok={ok ? "1" : "0"} style={{ width: `${w}%`, [ok ? "left" : "right"]: "50%", animationDelay: `${retraso}ms` }} />
      </div>
      <b className="h6-sello" data-ok={ok ? "1" : "0"}>{ok ? "✓ existe" : "✗ no existe"}</b>
    </div>
  );
}

export default function H06SirveSolucion({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-exp-h06-sirve-solucion";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ECUACIONES.length, terminar);
  const e = ECUACIONES[ronda.paso];
  const [opciones, setOpciones] = useState(() => armar(ECUACIONES[0]));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_H6;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libreta-anillada", alto: 92 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 84 }} alto={214} />}
        papel={PAPEL}
        contexto="El pasante resolvió ecuaciones con logaritmos del informe. A cada una le salieron dos candidatos. Cifras de ejemplo."
        reto="Decide qué candidatos sirven en la ecuación original." />
    );
  }

  const listo = ronda.resuelto;
  function seguir() { const sig = ECUACIONES[ronda.paso + 1]; if (sig) setOpciones(armar(sig)); ronda.seguir(); }
  const max = Math.max(...e.c.flatMap((x) => e.args.map(([, f]) => Math.abs(f(x)))), 1);

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ECUACIONES.length} resultados={ronda.resultados} />
      <div className="eo-libreta of-cae" key={e.id} style={{ paddingLeft: 34 }}>
        <p className="of-rotulo eo-libreta-rot">Ecuación {ronda.paso + 1} de {ECUACIONES.length} · libreta del pasante</p>
        <div style={{ fontSize: 21, padding: "6px 0", overflowX: "auto" }}><Formula tex={e.tex} /></div>
        <p style={{ margin: 0, paddingRight: 52, font: "600 15px/1.5 'Geist Mono', monospace" }}>{e.pasos}</p>
        <div style={{ position: "absolute", right: 6, bottom: -6 }}><Conejo tamano={54} animo={listo ? "feliz" : "quieta"} /></div>
      </div>
      {!listo && <h2 className="of-consigna">¿Cuáles candidatos sirven en la ecuación original?</h2>}
      <Elige key={e.id + "e"} opciones={opciones} correcta={e.correcta} onResuelta={({ ok, eleccion }) => ronda.anotar(e.id, ok, eleccion)} onFallo={(o) => onFallo?.({ item: e.id, opcion: o })} etiqueta="Candidatos que sirven" />
      {listo && (
        <div className="eo-gato of-cae" data-gato style={{ gridTemplateColumns: "auto 1fr", alignItems: "start" }}>
          <Gato tamano={64} animo="feliz" />
          <div style={{ display: "grid", gap: 10, minWidth: 0 }}>
            <p className="of-rotulo">El gato mete cada candidato en cada log</p>
            {e.c.map((x, i) => (
              <div key={x} className="h6-cand">
                <p className="h6-x">x = {d(x)}</p>
                {e.args.map(([rot, f], j) => <Barra key={rot} rot={rot} valor={f(x)} max={max} retraso={(i * e.args.length + j) * 260} />)}
              </div>
            ))}
          </div>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

function armar(e) { return barajar(Object.keys(LETRAS).map((k) => ({ id: k, texto: e.op[k][0], retro: e.op[k][1] }))); }

const CSS_H6 = `
.h6-cand { display: grid; gap: 4px; padding: 6px 8px; border-radius: 10px; background: #151a26; border: 1px solid #3A3F49; }
.h6-x { margin: 0; font: 800 16px/1.2 "Geist Mono", monospace; color: #F2C14E; }
.h6-fila { display: grid; grid-template-columns: minmax(0, 1fr); gap: 2px; animation: of-cae 280ms cubic-bezier(.3,.9,.4,1) both; }
.h6-rot { font: 600 14px/1.2 "Geist Mono", monospace; color: #F4F5F7; }
.h6-pista { position: relative; height: 14px; border-radius: 7px; background: #262A32; overflow: hidden; }
.h6-cero { position: absolute; left: 50%; top: -2px; bottom: -2px; width: 2px; background: #F4F5F7; }
.h6-barra { position: absolute; top: 2px; bottom: 2px; border-radius: 5px; animation: h6-crece 520ms cubic-bezier(.3,.9,.4,1) both; }
.h6-barra[data-ok="1"] { background: #4FC2B2; transform-origin: left; }
.h6-barra[data-ok="0"] { background: repeating-linear-gradient(135deg, #F28B6A 0 5px, #f6b29d 5px 10px); transform-origin: right; }
@keyframes h6-crece { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.h6-sello { font: 700 13px/1.2 Geist, sans-serif; }
.h6-sello[data-ok="1"] { color: #4FC2B2; } .h6-sello[data-ok="0"] { color: #F28B6A; }
@media (prefers-reduced-motion: reduce) { .h6-barra, .h6-fila { animation: none; } }
`;
