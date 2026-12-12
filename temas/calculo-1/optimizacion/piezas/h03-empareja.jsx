/*
 * c1-opt-h03 · EMPAREJA f, f′ Y f″ (Gen) — O3 crece/decrece con f′ y O4 concavidad con f″ (E-O3). Difícil, 50 FP.
 *
 * Ingenio: la impresora del despacho mezcló las gráficas de tres indicadores con las de sus
 * derivadas. El analista toca, entre tres gráficas chicas, la de f′ y luego la de f″. Al cerrar
 * el trío, las tres gráficas se APILAN y un deslizador mueve una misma vertical por las tres: el
 * estudiante ve que donde f′ es positiva f sube, donde f′ = 0 f es plana, y donde f″ es negativa
 * f es un arco ∩ (gancho visual: el barrido sincronizado de tres pisos; nunca solo color, cada
 * piso dice su signo con palabra y flecha).
 * Errores del plan: mirar el signo de f en vez del de f′ (distractor «f otra vez» en t1 y t3);
 * E-O3 «cóncava hacia arriba = creciente» (retro de t2); confundir f′ con f″ (distractor fijo).
 * Progresión: parábola (f′ recta, f″ constante) → cúbica (f′ parábola, f″ recta) → campana
 * 6/(1 + x²) (dos inflexiones).
 * Respaldo: comparar y emparejar representaciones (Ainsworth 2006, múltiples representaciones);
 * práctica de recuperación con retro por opción; el barrido es exploración guiada (Mayer).
 * Fidelidad (Stewart §4.3): f′ > 0 ⇒ f crece; f″ > 0 ⇒ cóncava hacia arriba; inflexión donde f″
 * cambia de signo. Funciones distintas de O3–O5 (x³ − 3x).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_OT, CSS_PR, Deslizador, Escena, Gato, Ilustrado, MiniGrafica, PAPEL_T11, Pizarra, Portada, Progreso, RetroOF, Teo, barajar, nn, useRonda } from "./comun-hacer.jsx";

const X3 = [-4, 4];
export const ITEMS = [
  { id: "g1", ilustrado: "urna-vidrio", nombre: "Recaudo de una feria", tex: "f(x) = -x^2 + 4x", x: [-1, 5],
    f: (x) => -x * x + 4 * x, yf: [-6, 5],
    fp: { f: (x) => -2 * x + 4, y: [-7, 7], tex: "f'(x) = -2x + 4" }, fpp: { f: () => -2, y: [-4, 4], tex: "f''(x) = -2" },
    opFp: [{ id: "a", bien: true, retro: "Eso: f′ es + antes de 2 (f sube) y − después (f baja)." },
      { id: "b", f: (x) => 2 * x - 4, y: [-7, 7], retro: "Esa va de − a +: sería un valle. f tiene un pico en 2." },
      { id: "c", f: (x) => -x * x + 4 * x, y: [-6, 5], retro: "Esa es f otra vez. Busca la de su pendiente, no su altura." }],
    opFpp: [{ id: "a", bien: true, retro: "Eso: f′ baja a ritmo fijo, f″ = −2 < 0: cóncava hacia abajo." },
      { id: "b", f: () => 2, y: [-4, 4], retro: "f″ > 0 sería cóncava hacia arriba. f es un arco ∩." },
      { id: "c", f: (x) => -2 * x + 4, y: [-7, 7], retro: "Esa es f′. f″ es la pendiente de f′: una recta da constante." }] },
  { id: "g2", ilustrado: "termometro-pared", nombre: "Saldo de la deuda", tex: "f(x) = \\tfrac{x^3}{3} - 4x", x: X3,
    f: (x) => x ** 3 / 3 - 4 * x, yf: [-8, 8],
    fp: { f: (x) => x * x - 4, y: [-5, 12], tex: "f'(x) = x^2 - 4" }, fpp: { f: (x) => 2 * x, y: [-8, 8], tex: "f''(x) = 2x" },
    opFp: [{ id: "a", bien: true, retro: "Eso: f′ = 0 en x = ±2, justo en el pico y el valle de f." },
      { id: "b", f: (x) => 4 - x * x, y: [-12, 5], retro: "Esa es − a los lados; ahí f sube. Signo al revés." },
      { id: "c", f: (x) => 2 * x, y: [-8, 8], retro: "Esa se anula en 0, pero f es plana en x = ±2." }],
    opFpp: [{ id: "a", bien: true, retro: "Eso: f″ = 2x cambia de signo en 0: ahí está la inflexión." },
      { id: "b", f: (x) => -2 * x, y: [-8, 8], retro: "Cóncava hacia arriba no es «sube»: f″ > 0 donde f′ crece, a la derecha de 0." },
      { id: "c", f: (x) => x * x - 4, y: [-5, 12], retro: "Esa es f′. f″ es la pendiente de f′: negativa a la izquierda de 0." }] },
  { id: "g3", ilustrado: "pancarta", nombre: "Asistencia a un cabildo", tex: "f(x) = \\dfrac{6}{1 + x^2}", x: X3,
    f: (x) => 6 / (1 + x * x), yf: [-1, 7],
    fp: { f: (x) => (-12 * x) / (1 + x * x) ** 2, y: [-5, 5], tex: "f'(x) = \\dfrac{-12x}{(1 + x^2)^2}" },
    fpp: { f: (x) => (12 * (3 * x * x - 1)) / (1 + x * x) ** 3, y: [-14, 6], tex: "f''(x) = \\dfrac{12(3x^2 - 1)}{(1 + x^2)^3}" },
    opFp: [{ id: "a", bien: true, retro: "Eso: + a la izquierda (f sube), 0 en el pico, − a la derecha." },
      { id: "b", f: (x) => (12 * x) / (1 + x * x) ** 2, y: [-5, 5], retro: "Esa es + a la derecha; ahí f baja, así que f′ < 0." },
      { id: "c", f: (x) => 6 / (1 + x * x), y: [-1, 7], retro: "Esa es f, siempre positiva. Su pendiente sí cambia de signo." }],
    opFpp: [{ id: "a", bien: true, retro: "Eso: − cerca del pico (∩) y + en las colas (∪): dos inflexiones." },
      { id: "b", f: (x) => (-12 * (3 * x * x - 1)) / (1 + x * x) ** 3, y: [-6, 14], retro: "Con esa, el pico sería ∪. Cerca de 0, f es ∩: f″ < 0." },
      { id: "c", f: (x) => (-12 * x) / (1 + x * x) ** 2, y: [-5, 5], retro: "Esa es f′. f″ cambia de signo dos veces: en las inflexiones." }] },
];

const LETRAS = ["A", "B", "C"];
const signo = (v, eps = 1e-9) => (v > eps ? "+" : v < -eps ? "−" : "0");

export default function H03Empareja({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-opt-h03-empareja";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [fase, setFase] = useState("fp");
  const [orden, setOrden] = useState(() => barajar(["a", "b", "c"]));
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [xb, setXb] = useState(0);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_OT + CSS_H03;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "proyector", alto: 88 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "monton-hojas", alto: 76 }} alto={216} />}
        papel={PAPEL_T11}
        contexto="La impresora mezcló las gráficas de tres indicadores con las de sus derivadas. Teo necesita cada f con su f′ y su f″. Fórmulas de ejemplo."
        reto="Toca la gráfica de f′ y luego la de f″." />
    );
  }

  const ops = fase === "fp" ? it.opFp : it.opFpp;
  const buena = fase === "fp" ? it.fp : it.fpp;
  function tocar(o) {
    if (fase === "fin" || marcas[o.id]) return;
    if (o.bien) {
      setMarcas((m) => ({ ...m, [o.id]: "bien" })); setRetro({ estado: "bien", texto: o.retro });
      if (fase === "fp") { setTimeout(() => { setFase("fpp"); setMarcas({}); setOrden(barajar(["a", "b", "c"])); }, 1100); return; }
      setFase("fin"); setXb(Math.round((it.x[0] + 1) * 2) / 2);
      ronda.anotar(it.id, fallos === 0, "f′ y f″"); return;
    }
    setFallos((k) => k + 1); onFallo?.({ item: it.id, paso: fase, eleccion: o.id });
    setMarcas((m) => ({ ...m, [o.id]: "mal" })); setRetro({ estado: "mal", texto: o.retro });
  }
  function seguir() { setFase("fp"); setMarcas({}); setFallos(0); setRetro(null); setOrden(barajar(["a", "b", "c"])); ronda.seguir(); }

  const pisos = [
    { n: "f", f: it.f, y: it.yf, tex: it.tex, lee: (x) => `f(${nn(x, 1)}) = ${nn(it.f(x), 1)}` },
    { n: "f′", f: it.fp.f, y: it.fp.y, tex: it.fp.tex, lee: (x) => { const s = signo(Math.round(it.fp.f(x) * 100) / 100); return `f′ ${s === "+" ? "> 0: f sube ↗" : s === "−" ? "< 0: f baja ↘" : "= 0: f plana →"}`; } },
    { n: "f″", f: it.fpp.f, y: it.fpp.y, tex: it.fpp.tex, lee: (x) => { const s = signo(Math.round(it.fpp.f(x) * 100) / 100); return `f″ ${s === "+" ? "> 0: cóncava ∪" : s === "−" ? "< 0: cóncava ∩" : "= 0: posible inflexión"}`; } },
  ];
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ot-escena of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={54} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Indicador {ronda.paso + 1} de {ITEMS.length}: {it.nombre}</p>
          <div className="ot-dato"><Formula tex={it.tex} /></div>
        </div>
      </div>
      {fase !== "fin" ? (
        <>
          <Pizarra x={it.x} y={it.yf} marcas={1} marcasY={Math.max(1, Math.round((it.yf[1] - it.yf[0]) / 6))} alto={240} rotuloX="x" rotuloY="f"
            titulo={`Gráfica de f, ${it.nombre}.`} curvas={[{ f: it.f, color: "s", ancho: 4 }]} />
          <h2 className="of-consigna">{fase === "fp" ? "¿Cuál es la gráfica de f′?" : "Ahora, ¿cuál es la de f″?"}</h2>
          <div className="ot-minis" role="group" aria-label={fase === "fp" ? "Gráficas candidatas a f′" : "Gráficas candidatas a f″"}>
            {orden.map((k, i) => {
              const o = ops.find((p) => p.id === k);
              const g = o.bien ? buena : o;
              return <MiniGrafica key={fase + k} id={k} f={g.f} x={it.x} y={g.y} rotulo={LETRAS[i]} marca={marcas[k]} onTocar={() => tocar(o)}
                deshabilitado={!!marcas[k] || Object.values(marcas).includes("bien")} titulo={`Gráfica ${LETRAS[i]}`} alto={240} />;
            })}
          </div>
          {fase === "fpp" && <p className="h03-hecho of-cae">✓ f′: <Formula tex={it.fp.tex} /></p>}
        </>
      ) : (
        <div className="h03-pisos of-cae" data-barrido>
          <p className="eo-gato" style={{ margin: 0 }}><Gato tamano={46} animo="feliz" /><span className="of-texto" style={{ fontSize: 15 }}>Mueve la línea: los tres pisos se leen en el mismo x.</span></p>
          {pisos.map((p) => (
            <div key={p.n} className="h03-piso">
              <p className="h03-lee"><b>{p.n}</b> <span>{p.lee(xb)}</span></p>
              <Pizarra x={it.x} y={p.y} marcas={1} marcasY={Math.max(1, Math.round((p.y[1] - p.y[0]) / 4))} alto={130} rotuloX="x" rotuloY={p.n}
                titulo={`${p.n} en x = ${nn(xb, 1)}: ${p.lee(xb)}`} curvas={[{ f: p.f, color: p.n === "f" ? "s" : "p", ancho: 3.5 }]}
                segmentos={[{ x1: xb, y1: p.y[0], x2: xb, y2: p.y[1], color: "#F2C14E", ancho: 2, guion: true }]}
                puntos={[{ id: "b", x: xb, y: p.f(xb), color: "k" }]} />
            </div>
          ))}
          <Deslizador etiqueta="Línea en x" valor={xb} min={it.x[0]} max={it.x[1]} paso={0.25} onCambio={setXb} formato={(v) => nn(v)} />
        </div>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H03 = `
.h03-hecho { margin: 0; display: flex; gap: 8px; align-items: center; flex-wrap: wrap; font: 700 14px/1.3 Geist, sans-serif; color: #4FC2B2; }
.h03-pisos { display: grid; gap: 8px; padding: 10px; border-radius: 16px; border: 2px dashed #4FC2B2; background: #141a24; }
.h03-piso { display: grid; gap: 2px; }
.h03-lee { margin: 0; display: flex; gap: 8px; align-items: baseline; font: 600 14px/1.3 Geist, sans-serif; color: #C9CDD4; }
.h03-lee b { font: 800 16px/1 "Geist Mono", monospace; color: #F4F5F7; min-width: 24px; }
.h03-lee span { color: #F4F5F7; }
`;
