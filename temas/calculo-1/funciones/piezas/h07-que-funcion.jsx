/*
 * c1-fun-h07 · ¿QUÉ FUNCIÓN ES? (Gen) — U9 catálogo de funciones esenciales. Fácil, 10 FP.
 *
 * Ingenio: el equipo de datos prueba modelos para cuatro curvas de la campaña. Arriba, las
 * FÓRMULAS como fichas; abajo, cuatro GRÁFICAS en su tablero. El analista toca una fórmula y
 * luego su gráfica: si es la suya, la ficha VUELA dentro de la tarjeta de la gráfica y
 * aparece el tipo (lineal, potencia, raíz, racional, polinomial, exponencial), con las
 * palabras de U9. Si no, la retro dice qué forma tiene esa fórmula.
 * Errores del plan: E-U6 (x³ y 3ˣ del mismo tipo) en la ronda 2, con las dos gráficas
 * juntas; 1/x confundida con una recta que baja; √x confundida con x² (ronda 1).
 * Progresión: ronda 1 con formas muy distintas → ronda 2 con parecidas (x³ y 3ˣ crecen
 * las dos; x² − 4 y 1/(x − 2) cortan el eje en x = 2 o cerca).
 * Respaldo: emparejar representaciones (Ainsworth, 2006); contraste entre casos parecidos
 * para separar categorías (Rittle-Johnson y Star, 2007).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1F, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, PAPEL, Pizarra, Portada, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun-hacer.jsx";

export const RONDAS = [
  { id: "r1", titulo: "Cuatro curvas, formas distintas", x: [-3, 3], y: [-3, 3],
    fichas: [
      { id: "lin", tex: "f(x) = 2x + 1", tipo: "Lineal", f: (x) => 2 * x + 1, pista: "2x + 1 es una recta: sube 2 por cada 1." },
      { id: "pot", tex: "g(x) = x^3", tipo: "Potencia", f: (x) => x ** 3, pista: "x³ pasa por el origen: abajo a la izquierda, arriba a la derecha." },
      { id: "raiz", tex: "h(x) = \\sqrt{x}", tipo: "Raíz", f: (x) => (x >= 0 ? Math.sqrt(x) : NaN), pista: "√x solo existe para x ≥ 0: empieza en el origen." },
      { id: "rac", tex: "k(x) = \\dfrac{1}{x}", tipo: "Racional", f: (x) => 1 / x, pista: "1/x no existe en x = 0: tiene dos ramas." },
    ] },
  { id: "r2", titulo: "Cuatro curvas que se parecen", x: [-3, 3], y: [-5, 9],
    fichas: [
      { id: "pot", tex: "g(x) = x^3", tipo: "Potencia (y polinomial)", f: (x) => x ** 3, pista: "x³ es negativa para x < 0: baja por la izquierda.", contra: { exp: "Ahí la x está en el exponente: esa es 3ˣ." } },
      { id: "exp", tex: "e(x) = 3^x", tipo: "Exponencial: no es potencia", f: (x) => 3 ** x, pista: "3ˣ nunca es negativa: casi plana por la izquierda.", contra: { pot: "Esa baja a negativos: es x³. 3ˣ siempre es positiva." } },
      { id: "pol", tex: "p(x) = x^2 - 4", tipo: "Polinomial", f: (x) => x * x - 4, pista: "x² − 4 es una parábola que corta en −2 y 2." },
      { id: "rac", tex: "r(x) = \\dfrac{1}{x - 2}", tipo: "Racional", f: (x) => 1 / (x - 2), pista: "1/(x − 2) no existe en x = 2: se parte ahí." },
    ] },
];

const CSS = `
.h07f-fichas { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; }
.h07f-ficha { min-height: 52px; padding: 6px 8px; border-radius: 12px; border: 2px solid #F2C14E; background: #2a2618; color: #F4F5F7; font-size: 16px; cursor: pointer; overflow-x: auto; }
.h07f-ficha[data-sel="1"] { background: #F2C14E; color: #0d1220; box-shadow: 0 0 0 3px #F6F1E7; }
.h07f-ficha[data-sel="1"] .katex { color: #0d1220; }
.h07f-ficha:disabled { visibility: hidden; }
.h07f-ficha:focus-visible, .h07f-graf:focus-visible { outline: 3px solid #6F86FF; outline-offset: 2px; }
.h07f-tablero { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h07f-graf { position: relative; padding: 4px; border-radius: 14px; border: 2px dashed #5a6378; background: #151a26; cursor: pointer; text-align: center; color: #F4F5F7; }
.h07f-graf .fl-pizarra { padding: 2px; border: 0; }
.h07f-graf[data-mal="1"] { border: 2px solid #F28B6A; }
.h07f-graf[data-hecho="1"] { border: 2px solid #4FC2B2; cursor: default; }
.h07f-graf .h07f-letra { position: absolute; z-index: 2; top: 6px; left: 9px; font: 800 14px/1 "Geist Mono", monospace; color: #B6BBC5; }
.h07f-puesta { display: grid; gap: 2px; justify-items: center; padding: 4px 2px 2px; font-size: 14px; }
.h07f-tipo { font: 700 12.5px/1.2 Geist, Inter, sans-serif; color: #4FC2B2; }
.h07f-tipo::before { content: "✓ "; }
@keyframes h07f-entra { from { transform: translateY(-70px) scale(.7); opacity: 0; } to { transform: none; opacity: 1; } }
.h07f-puesta { animation: h07f-entra 480ms cubic-bezier(.3,.9,.4,1) both; }
@media (prefers-reduced-motion: reduce) { .h07f-puesta { animation: none; } }
`;

export default function H07QueFuncion({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-fun-h07-que-funcion";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(RONDAS.length, terminar);
  const R = RONDAS[ronda.paso];
  const [orden] = useState(() => RONDAS.map((r) => ({ fichas: barajar(r.fichas), grafs: barajar(r.fichas) })));
  const [sel, setSel] = useState(null);
  const [hechos, setHechos] = useState([]);
  const [mal, setMal] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1F + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-corcho", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "rotafolio", alto: 96 }} alto={214} />}
        papel={PAPEL}
        contexto="El equipo de datos prueba modelos para cuatro curvas de la campaña. Cada fórmula tiene una sola gráfica."
        reto="Une cada fórmula con su gráfica." />
    );
  }

  const { fichas, grafs } = orden[ronda.paso];
  function tocarGraf(g) {
    if (!sel || hechos.includes(g.id)) return;
    const fi = R.fichas.find((x) => x.id === sel);
    if (g.id === sel) {
      const n = [...hechos, g.id]; setHechos(n); setSel(null); setMal(null);
      setRetro({ estado: "bien", texto: `${fi.tipo}: ${fi.pista}` });
      if (n.length === R.fichas.length) ronda.anotar(R.id, fallos === 0, "emparejadas");
      return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: R.id }); setMal(g.id);
    setRetro({ estado: "mal", texto: fi.contra?.[g.id] ?? `No es esa. ${fi.pista}` });
  }
  function seguir() { setSel(null); setHechos([]); setMal(null); setFallos(0); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={RONDAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={88} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={104} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 28, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Ronda {ronda.paso + 1} · {R.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>{hechos.length} de 4 unidas.</p>
        </div>
      </Escena>
      {!ronda.resuelto && <h2 className="of-consigna">{sel ? "Ahora toca su gráfica." : "Toca una fórmula."}</h2>}
      <div className="h07f-fichas" role="group" aria-label="Fórmulas">
        {fichas.map((f) => (
          <button key={f.id} type="button" className="h07f-ficha" data-ficha={f.id} data-sel={sel === f.id ? "1" : undefined} disabled={hechos.includes(f.id)}
            aria-pressed={sel === f.id} aria-label={`Fórmula ${f.tex.replace(/\\dfrac\{(.+?)\}\{(.+?)\}/, "$1 sobre $2").replace(/\\sqrt\{x\}/, "raíz de x")}`}
            onClick={() => { setSel(f.id); setMal(null); }}><Formula tex={f.tex} /></button>
        ))}
      </div>
      <div className="h07f-tablero" role="group" aria-label="Gráficas">
        {grafs.map((g, k) => {
          const hecho = hechos.includes(g.id);
          return (
            <div key={g.id} role="button" tabIndex={hecho ? -1 : 0} className="h07f-graf" data-graf={g.id} data-hecho={hecho ? "1" : undefined} data-mal={mal === g.id ? "1" : undefined}
              aria-label={`Gráfica ${"ABCD"[k]}${hecho ? `: ${g.tipo}` : ""}`} onClick={() => tocarGraf(g)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocarGraf(g); } }}>
              <span className="h07f-letra" aria-hidden="true">{"ABCD"[k]}</span>
              <Pizarra x={R.x} y={R.y} alto={300} marcas={1} marcasY={R.y[1] > 5 ? 3 : 1} rotuloX="" rotuloY="" titulo={`Gráfica ${"ABCD"[k]}`}
                curvas={[{ f: g.f, color: hecho ? "s" : "#F4F5F7", ancho: 3 }]} />
              {hecho && (
                <div className="h07f-puesta">
                  <Formula tex={g.tex} />
                  <span className="h07f-tipo">{g.tipo}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
