/*
 * pc-fl-h03 · ¿QUÉ ENTRADAS SE PUEDEN ECHAR? (Gen) — L3 dominio. Medio, 25 FP.
 *
 * Ingenio: antes de escribir, el coordinador PRUEBA entradas en la sumadora (tres fichas):
 * con unas sale un valor; con la prohibida la máquina se traba y dice por qué («no se
 * divide entre 0», «no hay raíz cuadrada de un negativo en ℝ»). Luego escribe el dominio
 * en notación de intervalo (T8) y la recta lo pinta: cian lo que entra, hueco o corchete
 * en el borde.
 * Errores del plan: E-L4 (dominio de 1/(x − 2) = ℝ) en d2; dar ℝ siempre (d3, d5);
 * olvidar que el borde de la raíz sí entra (d3: [3, ∞), no (3, ∞)).
 * Progresión: lineal (todo ℝ) → división → raíz → intervalo del contexto → raíz con −2x
 * (al despejar se voltea, T8).
 * Respaldo: probar antes de generalizar (Kapur, 2014, fracaso productivo); recta y
 * notación juntas (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Portada, PreguntaConjunto, Progreso, RectaConjunto, RetroOF, Sumadora, Teo, texIntervalo, useRonda } from "./comun/rectas.jsx";

const INF = Infinity;
export const DOMINIOS = [
  { id: "d1", titulo: "Recargo por delegado", nombre: "f", tex: "f(x) = 3x + 1", f: (v) => 3 * v + 1, pruebas: [-5, 0, 12], prohibida: null,
    pedida: "(-∞,∞)", conTodo: true, partes: [{ a: -INF, b: INF, ac: false, bc: false }], min: -6, max: 6,
    tipicos: [{ resp: "[0,∞)", retro: "Una recta acepta negativos también: −5 da −14." }],
    bien: "Toda entrada funciona: dominio ℝ = (−∞, ∞)." },
  { id: "d2", titulo: "Reparto del bono", nombre: "g", tex: "g(x) = \\dfrac{1}{x - 2}", f: (v) => 1 / (v - 2), pruebas: [0, 2, 5], prohibida: 2, porque: "x − 2 = 0: no se divide entre 0.",
    pedida: "(-∞,2)∪(2,∞)", partes: [{ a: -INF, b: 2, ac: false, bc: false }, { a: 2, b: INF, ac: false, bc: false }], min: -3, max: 7,
    tipicos: [{ resp: "(-∞,∞)", retro: "Con x = 2 se divide entre 0: ese no entra." }, { resp: "(2,∞)", retro: "Los menores que 2 sí entran: 0 da −½." }],
    bien: "Todo menos el 2: (−∞, 2) ∪ (2, ∞)." },
  { id: "d3", titulo: "El ancho del pendón", nombre: "h", tex: "h(x) = \\sqrt{x - 3}", f: (v) => Math.sqrt(v - 3), pruebas: [1, 3, 7], prohibida: 1, porque: "√(1 − 3) = √(−2): no existe en ℝ.",
    pedida: "[3,∞)", partes: [{ a: 3, b: INF, ac: true, bc: false }], min: -1, max: 9,
    tipicos: [{ resp: "(3,∞)", retro: "x = 3 da √0 = 0: el 3 sí entra, corchete." }, { resp: "(-∞,∞)", retro: "Con x = 1 queda √(−2): no existe en ℝ." }, { resp: "(-∞,3]", retro: "Al revés: x − 3 ≥ 0 da x ≥ 3." }],
    bien: "x − 3 ≥ 0, o sea x ≥ 3: [3, ∞)." },
  { id: "d4", titulo: "El registro de la bodega", nombre: "T", var: "t", tex: "T(t) = 18 + 0{,}5t,\\ \\ 0 \\le t \\le 12", f: (v) => (v < 0 || v > 12 ? NaN : 18 + 0.5 * v), pruebas: [-2, 6, 12], prohibida: -2, porque: "El registro empieza en t = 0: no hay horas negativas.",
    pedida: "[0,12]", partes: [{ a: 0, b: 12, ac: true, bc: true }], min: -2, max: 14, nota: "T: temperatura (°C) a las t horas; se mide de 0 a 12.",
    tipicos: [{ resp: "(0,12)", retro: "0 ≤ t ≤ 12 incluye los extremos: corchetes." }, { resp: "(-∞,∞)", retro: "El contexto dice de 0 a 12 horas." }],
    bien: "El contexto manda: t de 0 a 12, [0, 12]." },
  { id: "d5", titulo: "La rampa del salón", nombre: "k", tex: "k(x) = \\sqrt{6 - 2x}", f: (v) => Math.sqrt(6 - 2 * v), pruebas: [0, 3, 4], prohibida: 4, porque: "√(6 − 8) = √(−2): no existe en ℝ.",
    pedida: "(-∞,3]", partes: [{ a: -INF, b: 3, ac: false, bc: true }], min: -3, max: 6,
    tipicos: [{ resp: "[3,∞)", retro: "6 − 2x ≥ 0 da −2x ≥ −6: al dividir entre −2 se voltea." }, { resp: "(-∞,3)", retro: "x = 3 da √0 = 0: el 3 entra." }],
    bien: "6 − 2x ≥ 0 → x ≤ 3: (−∞, 3]." },
];

const CSS = `
.h03-regla { padding: 10px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; text-align: center; font-size: 22px; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h03-regla .katex { color: #1c2a5c; }
.h03-nota { margin: 4px 0 0; font: 600 13px/1.35 Geist, Inter, sans-serif; color: #565C66; }
.h03-fichas { display: flex; gap: 8px; justify-content: center; align-items: center; flex-wrap: wrap; }
.h03-fichas button { min-width: 64px; min-height: 48px; border-radius: 24px; border: 2px solid #4FC9E0; background: rgba(79,201,224,.12); color: #F4F5F7; font: 800 18px/1 "Geist Mono", monospace; cursor: pointer; touch-action: manipulation; }
.h03-fichas button[aria-pressed="true"] { background: #4FC9E0; color: #0d1220; }
`;

const fmt = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace("-", "−");

export default function H03QueEntradas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h03-que-entradas";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(DOMINIOS.length, terminar);
  const d = DOMINIOS[ronda.paso];
  const [prueba, setPrueba] = useState(null);
  const [fase, setFase] = useState("quieta");

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "sumadora", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "semaforo", alto: 86 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Algunas entradas traban la máquina: no se divide entre 0 ni hay raíz cuadrada de un negativo. El dominio es todo lo que sí entra."
        reto="Prueba entradas y escribe el dominio en intervalo." />
    );
  }
  function probar(v) {
    setPrueba(v); setFase("quieta");
    setTimeout(() => setFase("dentro"), 60);
    setTimeout(() => setFase(Number.isFinite(d.f(v)) ? "fuera" : "trabada"), 650);
  }
  function seguir() { setPrueba(null); setFase("quieta"); ronda.seguir(); }
  const sale = prueba != null && Number.isFinite(d.f(prueba));

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={DOMINIOS.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Regla {ronda.paso + 1} · {d.titulo} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
      <div className="h03-regla of-cae" key={d.id} data-escena>
        <Formula tex={d.tex} />
        {d.nota && <p className="h03-nota">{d.nota}</p>}
      </div>
      <div className="dg-pizarra" style={{ padding: "4px 4px 8px" }}>
        <Sumadora nombre={d.nombre} variable={d.var ?? "x"} entrada={prueba == null ? "?" : fmt(prueba)} salidas={prueba == null ? [] : [sale ? fmt(d.f(prueba)) : "✗"]} fase={prueba == null ? "quieta" : fase} alto={100} />
        <div className="h03-fichas" role="group" aria-label="Entradas de prueba">
          <span className="of-rotulo" style={{ margin: 0 }}>Prueba:</span>
          {d.pruebas.map((v) => <button key={v} type="button" aria-pressed={prueba === v} onClick={() => probar(v)}>{fmt(v)}</button>)}
        </div>
      </div>
      {prueba != null && fase !== "dentro" && fase !== "quieta" && (
        <RetroOF estado={sale ? "bien" : "mal"}>{sale ? `Entra ${fmt(prueba)}, sale ${fmt(d.f(prueba))}: esa entrada vale.` : `Se traba con ${fmt(prueba)}: ${d.porque}`}</RetroOF>
      )}
      {!ronda.resuelto && (
        <>
          <h2 className="of-consigna">¿Cuál es el dominio de {d.nombre}?</h2>
          <PreguntaConjunto key={d.id} pedida={d.pedida} tipicos={d.tipicos} retroBien={d.bien} conTodo={d.conTodo} variable={d.var ?? "x"} soloIntervalo etiqueta={`Dominio de ${d.nombre}`}
            onResuelta={({ ok, respuesta }) => ronda.anotar(d.id, ok, respuesta)} onFallo={() => onFallo?.({ item: d.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{d.bien}</RetroOF>}
      {ronda.resuelto && (
        <div className="dg-pizarra of-cae" data-comprueba>
          <p className="of-rotulo" style={{ margin: "2px 6px 0" }}>Dominio: <Formula tex={texIntervalo(d.partes)} /></p>
          <RectaConjunto min={d.min} max={d.max} partes={d.partes} />
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
