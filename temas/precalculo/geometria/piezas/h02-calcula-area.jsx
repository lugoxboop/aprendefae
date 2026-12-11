/*
 * pc-ge-h02 · CALCULA EL ÁREA (Gen) — G2 paralelogramo · G3 círculo. Medio, 25 FP.
 *
 * Ingenio: Teo trae los planos del salón y de sus muebles; el coordinador calcula cuánta
 * alfombra o cinta se compra y toca la unidad. Va de menos a más: rectángulo →
 * paralelogramo (la altura, no el lado) → otro paralelogramo → círculo con radio →
 * círculo con diámetro → el borde del círculo (longitud, en m). Al acertar un
 * paralelogramo, el triángulo de la izquierda SE DESLIZA a la derecha y queda el
 * rectángulo b × h (plan G2, exacto); si escribe «base por lado», el lado inclinado se
 * marca. En los círculos el disco se pinta (área) o la cinta recorre el borde (longitud).
 * Errores del plan: multiplicar los dos lados (a2, a3: E-G1); usar el diámetro como radio
 * (a5: E-G2); confundir 2πr con πr² (a4, a6: E-G3); sumar lados (a1); unidades (todas).
 * Respaldo: M1 respuesta abierta con revisor por error típico (skill); la figura que se
 * transforma enlazada con la cuenta (Ainsworth, 2006); dificultad progresiva.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, Escena, FiguraCirc, FiguraPara, FiguraRect, Ilustrado, Lamina, Portada, PreguntaMedida, Progreso, RetroOF, Teo, useRonda } from "./comun/medidas.jsx";

const PI = Math.PI;
const L = (s) => `\\textcolor{#0b7d93}{${s}}`; const Hh = (s) => `\\textcolor{#b3277f}{${s}}`; const K = (s) => `\\textcolor{#9a6b00}{${s}}`;
export const PASOS = [
  { id: "a1", obj: "plano-planta", que: "Salón principal: 8 m por 5 m", fig: { tipo: "rect", b: 8, h: 5 }, pregunta: "¿Cuánta alfombra cubre el salón?",
    pedida: 40, unidad: "m²", tipicos: [{ valor: 26, retro: "26 es el borde, 2(8 + 5). El área es 8 · 5." }, { valor: 13, retro: "Sumaste los lados. Área = base · altura." }],
    cuenta: `A = ${L("8")} \\cdot ${Hh("5")} = ${K("40\\ \\text{m}^2")}`, bien: "8 · 5 = 40 cuadritos de 1 m²." },
  { id: "a2", obj: "plano-planta", que: "Salón de prensa: un paralelogramo", fig: { tipo: "para", b: 10, h: 4, lado: 6 }, pregunta: "¿Cuánta alfombra cubre este salón?",
    pedida: 40, unidad: "m²", tipicos: [{ valor: 60, retro: "Base por lado inclinado. Se usa la altura, 4 m.", marca: true }, { valor: 20, retro: "Eso sería un triángulo. El paralelogramo es b · h." }],
    cuenta: `A = ${L("b")} \\cdot ${Hh("h")} = ${L("10")} \\cdot ${Hh("4")} = ${K("40\\ \\text{m}^2")}`, bien: "El triángulo pasa al otro lado: queda un rectángulo 10 × 4." },
  { id: "a3", obj: "tarima-armando", que: "Tarima de los oradores: otro paralelogramo", fig: { tipo: "para", b: 7, h: 3, lado: 5 }, pregunta: "¿Cuánta alfombra cubre la tarima?",
    pedida: 21, unidad: "m²", tipicos: [{ valor: 35, retro: "7 · 5 usa el lado inclinado. La altura es 3 m.", marca: true }, { valor: 15, retro: "5 es el lado inclinado y 3 la altura: b es 7." }],
    cuenta: `A = ${L("7")} \\cdot ${Hh("3")} = ${K("21\\ \\text{m}^2")}`, bien: "Base 7 por altura perpendicular 3: 21 m²." },
  { id: "a4", obj: "mesa-redonda", que: "Mesa redonda: radio de 1,5 m", fig: { tipo: "circ", r: 1.5, medida: "r", pinta: "area" }, pregunta: "¿Cuánto mantel cubre la mesa?",
    pedida: 2.25 * PI, coefPi: 2.25, unidad: "m²", tipicos: [{ valor: 3 * PI, retro: "3π es 2πr, el borde. El área es πr²." }, { valor: 9 * PI, retro: "Elevaste el diámetro, 3. El radio es 1,5." }, { valor: 1.5 * 1.5, retro: "Falta π: A = π · r²." }],
    cuenta: `A = ${K("\\pi")} ${L("r")}^2 = ${K("\\pi")} \\cdot ${L("1{,}5")}^2 = ${K("2{,}25\\pi \\approx 7{,}07\\ \\text{m}^2")}`, bien: "π · 1,5² = 2,25π ≈ 7,07 m²." },
  { id: "a5", obj: "patio-cuadricula", que: "Alfombra redonda del vestíbulo: diámetro de 4 m", fig: { tipo: "circ", r: 2, medida: "d", pinta: "area" }, pregunta: "¿Cuánto mide el área de la alfombra?",
    pedida: 4 * PI, coefPi: 4, unidad: "m²", tipicos: [{ valor: 16 * PI, retro: "Usaste el diámetro. El radio es 4/2 = 2." }, { valor: 8 * PI, retro: "Eso es 2πr con r = 4. El área es πr², r = 2." }],
    pistas: { unidad: "El número está bien. Es área: va en m²." },
    cuenta: `r = \\tfrac{4}{2} = ${L("2")} \\quad A = ${K("\\pi")} \\cdot ${L("2")}^2 = ${K("4\\pi \\approx 12{,}57\\ \\text{m}^2")}`, bien: "r = 2; π · 2² = 4π ≈ 12,57 m²." },
  { id: "a6", obj: "cinta-metrica", que: "Cinta dorada para el borde de la mesa de radio 1,5 m", fig: { tipo: "circ", r: 1.5, medida: "r", pinta: "borde" }, pregunta: "¿Cuántos metros de cinta se compran?",
    pedida: 3 * PI, coefPi: 3, unidad: "m", tipicos: [{ valor: 2.25 * PI, retro: "Eso es πr², el área. El borde es 2πr." }, { valor: 1.5 * PI, retro: "Falta el 2: C = 2πr." }],
    pistas: { unidad: "El número está bien. Es un borde: va en metros, m." },
    cuenta: `C = 2${K("\\pi")} ${L("r")} = 2${K("\\pi")} \\cdot ${L("1{,}5")} = ${K("3\\pi \\approx 9{,}42\\ \\text{m}")}`, bien: "2π · 1,5 = 3π ≈ 9,42 m de cinta." },
];

const CSS = `
.h02g-plano { flex: 1; min-width: 0; margin-bottom: 16px; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h02g-plano p { margin: 0; font: 700 15.5px/1.35 Geist, Inter, sans-serif; }
.h02g-plano .of-rotulo { color: #565C66; font-weight: 600; margin-bottom: 2px; }
.h02g-cuenta { margin: 6px 0 0; text-align: center; font-size: 16px; overflow-x: auto; overflow-y: hidden; padding: 2px 0; }
`;

function Figura({ f, hecho, marca }) {
  if (f.tipo === "rect") return <FiguraRect b={f.b} h={f.h} cuadritos={hecho} />;
  if (f.tipo === "para") return <FiguraPara b={f.b} h={f.h} lado={f.lado} desliza={hecho} marcaLado={marca} />;
  return <FiguraCirc r={f.r} medida={f.medida} area={hecho && f.pinta === "area"} borde={hecho && f.pinta === "borde"} />;
}

export default function H02CalculaArea({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-ge-h02-calcula-area";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const [marca, setMarca] = useState(false);
  const css = CSS_EA + CSS_PR + CSS_GM + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "plano-planta", alto: 76 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mesa-redonda", alto: 70 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="El salón de la cumbre y sus muebles necesitan alfombra, mantel y cinta. Teo trae los planos con las medidas (cifras inventadas)."
        reto="Calcula cada medida y toca su unidad." />
    );
  }
  const p = PASOS[ronda.paso];
  const hecho = ronda.resuelto;
  function seguir() { setMarca(false); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={116} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="h02g-plano of-cae" key={p.id} data-escena>
          <p className="of-rotulo">Plano {ronda.paso + 1} de {PASOS.length}</p>
          <p>{p.que}</p>
        </div>
        <Ilustrado id={p.obj} alto={60} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22, maxWidth: 80, height: "auto" }} key={"o" + p.id} />
      </Escena>
      <Lamina key={"l" + p.id} etiqueta={p.que} rotulo={hecho ? (p.fig.tipo === "para" ? "El triángulo pasa al otro lado" : "La cuenta") : "El plano"}>
        <Figura f={p.fig} hecho={hecho} marca={marca} />
        {hecho && <div className="h02g-cuenta of-cae"><Formula tex={p.cuenta} /></div>}
      </Lamina>
      <h2 className="of-consigna">{p.pregunta}</h2>
      {!hecho && (
        <PreguntaMedida key={p.id} pedida={p.pedida} coefPi={p.coefPi ?? null} unidad={p.unidad} unidades={["m", "m²", "m³"]} tipicos={p.tipicos} pistas={p.pistas} retroBien={p.bien} etiqueta={p.pregunta}
          onIntento={({ valor }) => setMarca(Boolean(p.tipicos.find((t) => t.marca && Math.abs(t.valor - valor) < 0.05)))}
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {hecho && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
