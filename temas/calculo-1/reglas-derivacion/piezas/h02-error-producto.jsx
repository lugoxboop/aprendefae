/*
 * c1-reg-h02 · ENCUENTRA EL ERROR DEL PRODUCTO (Gen) — G3 regla del producto. Medio, 25 FP. (M2)
 *
 * Ingenio: el pasante (conejo) derivó tres fórmulas del tablero que son PRODUCTOS. En cada hoja
 * de su libreta hay UN renglón donde usó (fg)′ = f′g′, la regla que «se parece» pero no existe
 * (E-G1), o se quedó con una sola de las dos franjas. El analista toca el renglón malo y elige el
 * arreglo. Al final el gato lo REFUTA con números: mide la pendiente real en x = 1 (acercando
 * h, como en T8) y la pone al lado de lo que da la cuenta del pasante y de la buena. Junto a los
 * números, el rectángulo que crece (el porqué de G3) pinta las dos franjas: f′·g y f·g′.
 * Errores del plan: E-G1 (b1, b2) y quedarse con una franja (b3). Cada renglón bueno tocado
 * tiene su retro, y cada arreglo falso la suya.
 * Progresión: x²·eˣ con el error al final (b1) → x³(2x + 1), que se puede comprobar
 * distribuyendo (b2) → (x² + 1)(x² − 1), error en el renglón del medio (b3).
 * Respaldo: encontrar errores en ejemplos resueltos (Große y Renkl, 2007; M2 de la skill);
 * refutar con un contraejemplo numérico (Durkin y Rittle-Johnson, 2012); «linealidad ilusoria»
 * (Van Dooren et al., 2008), el porqué del plan para E-G1.
 * Fidelidad (Stewart §3.2): (fg)′ = f′g + fg′. El rectángulo es fiel con f, g > 0 (se dice).
 * Fórmulas distintas de las de G3 (x·x y el rectángulo de 4 por 3).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RD, Conejo, Elige, Escena, Gato, Ilustrado, PAPEL, Portada, Progreso, Renglones, RetroOF, barajar, n, useRonda } from "./comun-hacer.jsx";

const E = Math.exp;
const t = (v) => n(v).replace(",", "{,}");

export const HOJAS = [
  { id: "b1", tarea: "Visitas = publicaciones x² por alcance eˣ. Derivó así:", ftex: "x^{2}\\cdot e^{x}", mala: 2,
    renglones: [
      { tex: "f = x^{2},\\quad g = e^{x}", dice: "f = x al cuadrado, g = e a la x", por: "Bien: los dos factores que cambian con x." },
      { tex: "f' = 2x,\\quad g' = e^{x}", dice: "f prima = 2x, g prima = e a la x", por: "Bien: potencia y exponencial, cada una por su lado." },
      { tex: "(fg)' = 2x\\cdot e^{x}", dice: "(f por g) prima = 2x por e a la x" },
    ],
    arreglos: [
      { id: "a", texto: "= 2x·eˣ + x²·eˣ", retro: "Eso: f′g + fg′. Cada factor cambia mientras el otro se queda." },
      { id: "b", texto: "= 2x + eˣ", retro: "Eso suma las derivadas: sería la regla de la suma, no del producto." },
      { id: "c", texto: "= x²·eˣ", retro: "Solo es f·g′: falta la franja f′·g." },
    ], correcta: "a",
    f: (x) => x * x * E(x), fg: (x) => 2 * x * E(x), F: 1, G: E(1), dF: 2, dG: E(1) },
  { id: "b2", tarea: "El gasto en vallas sale de multiplicar x³ por (2x + 1). Derivó así:", ftex: "x^{3}(2x + 1)", mala: 1,
    renglones: [
      { tex: "f = x^{3},\\quad g = 2x + 1", dice: "f = x al cubo, g = 2x + 1", por: "Bien: esos son los dos factores." },
      { tex: "(fg)' = 3x^{2}\\cdot 2 = 6x^{2}", dice: "(f por g) prima = 3x al cuadrado por 2 = 6x al cuadrado" },
      { tex: "\\text{en } x = 1:\\ 6", dice: "en x = 1: 6", por: "Con su renglón 2, la cuenta sigue: el error viene de antes." },
    ],
    arreglos: [
      { id: "a", texto: "= 3x²(2x + 1) + x³·2", retro: "Eso: f′g + fg′. Distribuye 2x⁴ + x³ y deriva: da lo mismo." },
      { id: "b", texto: "= 3x² + 2", retro: "Eso suma las derivadas: no es la regla del producto." },
      { id: "c", texto: "= 3x²·2x", retro: "Sigue multiplicando derivadas y factores al azar: falta f′g + fg′." },
    ], correcta: "a",
    f: (x) => x ** 3 * (2 * x + 1), fg: (x) => 6 * x * x, F: 1, G: 3, dF: 3, dG: 2, nota: "x³(2x + 1) = 2x⁴ + x³ → 8x³ + 3x² → 11 en x = 1." },
  { id: "b3", tarea: "Horas totales = voluntarios (x² + 1) por horas de cada uno (x² − 1):", ftex: "(x^{2} + 1)(x^{2} - 1)", mala: 1,
    renglones: [
      { tex: "f' = 2x,\\quad g' = 2x", dice: "f prima = 2x, g prima = 2x", por: "Bien: las constantes ±1 derivan en 0." },
      { tex: "(fg)' = 2x(x^{2} - 1)", dice: "(f por g) prima = 2x por (x al cuadrado − 1)" },
      { tex: "= 2x^{3} - 2x", dice: "= 2x al cubo − 2x", por: "Distribuyó bien su renglón 2: el error está antes." },
    ],
    arreglos: [
      { id: "a", texto: "= 2x(x² − 1) + (x² + 1)·2x", retro: "Eso: las dos franjas. Simplifica y da 4x³." },
      { id: "b", texto: "= 2x·2x = 4x²", retro: "Eso es f′g′, la regla que no existe." },
      { id: "c", texto: "= (x² + 1)·2x", retro: "Esa es solo la otra franja, f·g′: faltan las dos juntas." },
    ], correcta: "a",
    f: (x) => (x * x + 1) * (x * x - 1), fg: (x) => 2 * x * (x * x - 1), F: 2, G: 0, dF: 2, dG: 2, nota: "(x² + 1)(x² − 1) = x⁴ − 1 → 4x³ → 4 en x = 1." },
];

/* Pendiente real en x = 1 acercando h (como en T8): el gato no usa la regla, mide. */
const real = (f) => (f(1.0001) - f(0.9999)) / 0.0002;

/* El rectángulo que crece (G3), con f y g en x = 1: área f·g y sus dos franjas nuevas. Fiel con f, g > 0. */
function Rectangulo({ F, G, dF, dG }) {
  if (!(F > 0 && G > 0)) return <p className="h02-sinrect">Aquí g(1) = 0: el rectángulo no se dibuja, pero la regla vale igual.</p>;
  const k = 72 / Math.max(F, G); const w = F * k; const h = G * k; const ex = dF * k * 0.2; const ey = dG * k * 0.2; const x0 = 8; const y0 = 8;
  return (
    <svg viewBox={`0 0 ${x0 + w + ex + 70} ${y0 + h + ey + 26}`} className="h02-rect" role="img" aria-label="Rectángulo de lados f y g: al crecer x, aparecen dos franjas, f′·g a la derecha y f·g′ abajo">
      <rect x={x0} y={y0} width={w} height={h} fill="#B9A4FF33" stroke="#B9A4FF" strokeWidth="2" />
      <text x={x0 + w / 2} y={y0 + h / 2 + 5} textAnchor="middle" fill="#F4F5F7" fontSize="14" fontWeight="700">f·g</text>
      <rect x={x0 + w} y={y0} width={ex} height={h} fill="#4FC9E055" stroke="#4FC9E0" strokeWidth="2" />
      <text x={x0 + w + ex + 4} y={y0 + h / 2 + 4} fill="#4FC9E0" fontSize="12" fontWeight="700">f′·g</text>
      <rect x={x0} y={y0 + h} width={w} height={ey} fill="#F2C14E55" stroke="#F2C14E" strokeWidth="2" strokeDasharray="5 3" />
      <text x={x0 + w / 2} y={y0 + h + ey + 16} textAnchor="middle" fill="#F2C14E" fontSize="12" fontWeight="700">f·g′</text>
      <rect x={x0 + w} y={y0 + h} width={ex} height={ey} fill="none" stroke="#565C66" strokeDasharray="2 2" />
      <title>{`En x = 1: f = ${n(F)}, g = ${n(G)}, f′ = ${n(dF)}, g′ = ${n(dG)}`}</title>
    </svg>
  );
}

export default function H02ErrorProducto({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-reg-h02-error-producto";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(HOJAS.length, terminar);
  const h = HOJAS[ronda.paso];
  const [marcas, setMarcas] = useState({});
  const [hallado, setHallado] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [arreglos, setArreglos] = useState(() => barajar(HOJAS[0].arreglos));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_RD + CSS_H02;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libreta-anillada", alto: 92 }} mascota={<Conejo tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 84 }} alto={214} />}
        papel={PAPEL}
        contexto="El pasante derivó tres fórmulas del tablero que son productos. En cada hoja usó una regla que no existe. Fórmulas de ejemplo."
        reto="Toca el renglón con el error y arréglalo." />
    );
  }

  const listo = ronda.resuelto;
  function tocar(k) {
    if (hallado || listo) return;
    if (k === h.mala) { setMarcas((m) => ({ ...m, [k]: "mal" })); setHallado(true); setRetro(null); return; }
    setFallos((f) => f + 1); onFallo?.({ item: h.id, paso: "renglon" });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: `${h.renglones[k].por} Busca otro renglón.` });
  }
  function arreglado({ ok }) { ronda.anotar(h.id, ok && fallos === 0, "arreglo"); }
  function seguir() {
    const sig = HOJAS[ronda.paso + 1];
    setMarcas({}); setHallado(false); setFallos(0); setRetro(null);
    if (sig) setArreglos(barajar(sig.arreglos));
    ronda.seguir();
  }
  const r = real(h.f); const p = h.fg(1);

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={HOJAS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={h.id}>
        <Conejo tamano={64} animo={listo ? "feliz" : "quieta"} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Hoja {ronda.paso + 1} de {HOJAS.length}</p>
          <p className="eo-frase">{h.tarea}</p>
        </div>
      </div>
      <div className="rd-modelo"><Formula tex={`\\dfrac{d}{dx}\\Big[${h.ftex}\\Big]`} /></div>
      <Renglones renglones={h.renglones} marcas={marcas} onTocar={tocar} deshabilitado={hallado || listo} />
      {!hallado && <h2 className="of-consigna">Toca el renglón con el error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {hallado && (
        <>
          {!listo && <h2 className="of-consigna">¿Cómo queda bien ese renglón?</h2>}
          <Elige key={h.id + "e"} opciones={arreglos} correcta={h.correcta} onResuelta={arreglado} onFallo={() => onFallo?.({ item: h.id, paso: "arreglo" })} etiqueta="Arreglos" />
        </>
      )}
      {listo && (
        <div className="eo-gato h02-gato of-cae" data-gato>
          <Gato tamano={70} animo="feliz" />
          <div style={{ minWidth: 0 }}>
            <p className="of-rotulo" style={{ marginBottom: 4, display: "flex", gap: 6, alignItems: "center" }}><Ilustrado id="regla-madera" alto={20} /> El gato mide en x = 1</p>
            <p className="of-texto h02-fila"><span>Pendiente real</span> <b><Formula tex={t(r)} /></b></p>
            <p className="of-texto h02-fila"><span>Cuenta del pasante</span> <b className="h02-mal"><Formula tex={t(p)} /> ✗</b></p>
            {h.nota && <p className="h02-nota">{h.nota}</p>}
            <Rectangulo F={h.F} G={h.G} dF={h.dF} dG={h.dG} />
            <p className="h02-nota">Al crecer x, el área f·g gana dos franjas: f′·g y f·g′. Nunca f′·g′.</p>
          </div>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H02 = `
.h02-gato { grid-template-columns: auto 1fr; align-items: start; }
.h02-fila { display: flex; justify-content: space-between; gap: 8px; align-items: baseline; margin: 0; font-size: 15px; }
.h02-fila b { color: #4FC2B2; font-size: 18px; }
.h02-fila .h02-mal { color: #F28B6A; }
.h02-nota { margin: 4px 0 0; font: 600 13.5px/1.35 Geist, sans-serif; color: #C9CDD4; }
.h02-rect { display: block; width: 100%; max-width: 200px; max-height: 150px; margin: 6px auto 0; height: auto; }
.h02-sinrect { margin: 6px 0 0; font: 600 13.5px/1.35 Geist, sans-serif; color: #C9CDD4; }
`;
