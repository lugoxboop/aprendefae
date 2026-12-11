/*
 * pc-ge-h07 · ¿CUÁNTOS LITROS CABEN? (Gen) — G8 problemas con unidades. Difícil, 50 FP.
 *
 * Ingenio: para la cumbre se prepara café en el tanque de la cocina y se reparte en
 * frascos. Seis microdesafíos encadenados sobre los MISMOS recipientes: el volumen del
 * tanque en m³, pasarlo a litros, el volumen del frasco en cm³, pasarlo a litros, cuántos
 * frascos LLENOS salen del tanque y, al final, despejar qué altura necesita un frasco más
 * angosto para guardar 1 L. Ejemplo que se retira (plan G8): el factor unitario aparece
 * completo en l2, con un hueco en l4 y ya no aparece en l5–l6. En la lámina, el tanque se
 * llena de cubitos de 1 m³ con su contador de litros, y el frasco se llena de café.
 * Errores del plan: E-G7 2 m³ = 200 L (l2); no convertir cm³ a L (l4); redondear hacia
 * arriba frascos que no se llenan (l5); usar 2πr en la base o no dividir entre π (l6).
 * Respaldo: ejemplo resuelto que se retira (Renkl y Atkinson, 2003); factores unitarios
 * de T7 P12; despejar de una fórmula de T6 Q5.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, Caja3D, Cilindro, Escena, Ilustrado, Lamina, Portada, PreguntaMedida, PreguntaNumero, Progreso, RetroOF, Teo, useRonda } from "./comun/medidas.jsx";

const PI = Math.PI;
const K = (s) => `\\textcolor{#9a6b00}{${s}}`; const L = (s) => `\\textcolor{#0b7d93}{${s}}`; const Hh = (s) => `\\textcolor{#b3277f}{${s}}`;
const VOL = ["m³", "L", "cm³"];
export const PASOS = [
  { id: "l1", rec: "tanque", que: "Tanque de café de la cocina: 2 m × 1 m × 1 m", pregunta: "¿Cuál es el volumen del tanque?",
    tipo: "medida", pedida: 2, unidad: "m³", unidades: VOL, tipicos: [{ valor: 4, retro: "Sumaste 2 + 1 + 1. Se multiplica: 2 · 1 · 1." }, { valor: 10, retro: "10 m² es lo que forra el tanque, no lo que cabe." }],
    cuenta: `V = ${L("2")} \\cdot ${L("1")} \\cdot ${Hh("1")} = ${K("2\\ \\text{m}^3")}`, bien: "2 · 1 · 1 = 2 m³: dos cubitos de 1 m de lado." },
  { id: "l2", rec: "tanque", litros: true, que: "Dato: 1 m³ = 1.000 L", guia: "2\\ \\text{m}^3 \\cdot \\dfrac{1\\,000\\ \\text{L}}{1\\ \\text{m}^3} = \\ ?", pregunta: "¿Cuántos litros caben en el tanque?",
    tipo: "medida", pedida: 2000, unidad: "L", unidades: VOL, tipicos: [{ valor: 200, retro: "1 m³ son 1.000 L, no 100: 2 · 1.000." }, { valor: 2, retro: "Ese es el volumen en m³. Pásalo a litros: × 1.000." }, { valor: 20, retro: "1 m³ = 1.000 L: 2 · 1.000 = 2.000." }],
    pistas: { unidad: "El número está bien. Se piden litros: L." },
    cuenta: `2\\ \\text{m}^3 \\cdot \\dfrac{1\\,000\\ \\text{L}}{1\\ \\text{m}^3} = ${K("2\\,000\\ \\text{L}")}`, bien: "Cada cubito de 1 m³ guarda 1.000 L: 2.000 L." },
  { id: "l3", rec: "frasco", que: "Frasco de café: r = 10 cm, h = 20 cm", pregunta: "¿Cuál es el volumen del frasco?",
    tipo: "medida", pedida: 2000 * PI, coefPi: 2000, unidad: "cm³", unidades: VOL, tipicos: [{ valor: 400 * PI, retro: "2πrh es la etiqueta. El volumen es πr²h." }, { valor: 8000 * PI, retro: "Elevaste el diámetro. r = 10." }, { valor: 200 * PI, retro: "Falta elevar el radio: π · 10² · 20." }],
    pistas: { unidad: "El número está bien. Con cm, el volumen va en cm³." },
    cuenta: `V = ${K("\\pi")} \\cdot ${L("10")}^2 \\cdot ${Hh("20")} = ${K("2\\,000\\pi \\approx 6\\,283{,}19\\ \\text{cm}^3")}`, bien: "π · 100 · 20 = 2.000π ≈ 6.283,19 cm³." },
  { id: "l4", rec: "frasco", llenar: true, que: "Dato: 1 L = 1.000 cm³", guia: "6\\,283{,}19\\ \\text{cm}^3 \\cdot \\dfrac{1\\ \\text{L}}{\\boxed{\\ ?\\ }\\ \\text{cm}^3}", pregunta: "¿Cuántos litros caben en el frasco?",
    tipo: "medida", pedida: 2 * PI, coefPi: 2, unidad: "L", unidades: VOL, tipicos: [{ valor: 2000 * PI, retro: "Esos son cm³. Divide entre 1.000 para tener litros." }, { valor: 0.2 * PI, retro: "1 L = 1.000 cm³, no 10.000: divide entre 1.000." }],
    pistas: { unidad: "El número está bien. Se piden litros: L." },
    cuenta: `\\dfrac{2\\,000\\pi}{1\\,000} = ${K("2\\pi \\approx 6{,}28\\ \\text{L}")}`, bien: "6.283,19 ÷ 1.000 ≈ 6,28 L por frasco." },
  { id: "l5", rec: "reparto", que: "El tanque lleno (2.000 L) se reparte en frascos de 6,28 L", pregunta: "¿Cuántos frascos quedan completamente llenos?",
    tipo: "numero", pedida: 318, tipicos: [{ resp: "319", retro: "2.000 ÷ 6,28 ≈ 318,3: el frasco 319 no se llena." }, { resp: "1000", retro: "Cada frasco guarda 6,28 L, no 2 L." }, { resp: "12560", retro: "Se reparte: divide 2.000 entre 6,28." }],
    cuenta: `\\dfrac{2\\,000}{2\\pi} \\approx 318{,}3 \\ \\Rightarrow\\ ${K("318\\ \\text{frascos llenos}")}`, bien: "318 llenos; el 319 queda a un tercio." },
  { id: "l6", rec: "despeje", que: "Frasco angosto: r = 5 cm. Debe guardar justo 1 L (1.000 cm³)", pregunta: "¿Qué altura necesita el frasco?",
    tipo: "medida", pedida: 40 / PI, unidad: "cm", unidades: ["cm", "cm²", "cm³"], tipicos: [{ valor: 40, retro: "Falta dividir entre π: h = 1.000 ÷ (25π)." }, { valor: 20 / PI, retro: "Usaste 2πr = 10π. La base es πr² = 25π." }, { valor: 1000 / (100 * PI), retro: "Elevaste el diámetro: r = 5, r² = 25." }],
    pistas: { unidad: "El número está bien. Una altura es longitud: cm." },
    cuenta: `1\\,000 = ${K("\\pi")} \\cdot ${L("5")}^2 \\cdot ${Hh("h")} \\Rightarrow ${Hh("h")} = \\dfrac{1\\,000}{25\\pi} ${K("\\approx 12{,}73\\ \\text{cm}")}`, bien: "h = 1.000 ÷ (25π) ≈ 12,73 cm." },
];

const CSS = `
.h07g-ficha { flex: 1; min-width: 0; margin-bottom: 16px; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h07g-ficha p { margin: 0; font: 700 15.5px/1.35 Geist, Inter, sans-serif; }
.h07g-ficha .of-rotulo { color: #565C66; font-weight: 600; margin-bottom: 2px; }
.h07g-cuenta { margin: 6px 0 0; text-align: center; font-size: 15.5px; overflow-x: auto; overflow-y: hidden; padding: 2px 0; }
.h07g-guia { margin: 0; padding: 8px 10px; border-radius: 10px; border: 2px dashed #6F86FF; background: rgba(111,134,255,.1); text-align: center; font-size: 17px; overflow-x: auto; overflow-y: hidden; }
.h07g-guia .of-rotulo { margin-bottom: 4px; }
.h07g-litros { display: grid; grid-template-columns: auto 1fr; gap: 8px; align-items: center; margin: 4px 6px 0; font: 700 14px/1.2 "Geist Mono", monospace; color: #1c2a5c; }
.h07g-barra { height: 14px; border-radius: 7px; background: #e3e0d6; overflow: hidden; border: 1px solid #c9c2b0; }
.h07g-barra i { display: block; height: 100%; background: #B9A4FF; transition: width 1200ms cubic-bezier(.3,.8,.4,1); }
.h07g-fila { display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 4px; padding: 6px 2px 2px; }
.h07g-fila img { animation: gm-aparece 300ms both; }
.h07g-mas { align-self: center; font: 700 14px/1.2 "Geist Mono", monospace; color: #1c2a5c; padding: 0 4px; }
`;

function Visual({ p, hecho }) {
  if (p.rec === "tanque") {
    return (
      <>
        <Caja3D key={p.id + (hecho ? "-ok" : "")} l={2} a={1} h={1} capas={hecho || p.litros ? 1 : 0} unidad="m" alto={170} />
        {p.litros && (
          <div className="h07g-litros" aria-hidden="true">
            <span>{hecho ? "2.000 L" : "? L"}</span>
            <div className="h07g-barra"><i style={{ width: hecho ? "100%" : "0%" }} /></div>
          </div>
        )}
      </>
    );
  }
  if (p.rec === "frasco") return <Cilindro key={p.id} r={10} h={20} unidad="cm" llenar={p.llenar && hecho ? 0.92 : 0} capas={p.llenar && hecho ? 8 : 0} />;
  if (p.rec === "reparto") {
    return (
      <div className="h07g-fila" key={p.id + (hecho ? "-ok" : "")}>
        <Ilustrado id="tanque-beneficio" alto={70} />
        <span className="h07g-mas">→</span>
        {Array.from({ length: hecho ? 12 : 3 }, (_, k) => <Ilustrado key={k} id="frasco-etiqueta" alto={36} style={{ animationDelay: `${k * 60}ms` }} />)}
        <span className="h07g-mas">{hecho ? "… 318 llenos + 1 a medias" : "…"}</span>
      </div>
    );
  }
  return <Cilindro key={p.id} r={5} h={40 / PI} unidad="cm" rotuloH={hecho ? "h ≈ 12,73 cm" : "h = ?"} llenar={hecho ? 1 : 0} capas={hecho ? 6 : 0} />;
}

export default function H07CuantosLitros({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-ge-h07-cuantos-litros";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const css = CSS_EA + CSS_PR + CSS_GM + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tanque-beneficio", alto: 78 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "frasco-etiqueta", alto: 84 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Para la cumbre se prepara café en el tanque de la cocina y se reparte en frascos. Hay que saber cuántos litros hay en cada uno."
        reto="Calcula los litros, paso a paso, con su unidad." />
    );
  }
  const p = PASOS[ronda.paso];
  const hecho = ronda.resuelto;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start" }}>
        <div className="h07g-ficha of-cae" key={p.id} data-escena>
          <p className="of-rotulo">Paso {ronda.paso + 1} de {PASOS.length} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
          <p>{p.que}</p>
        </div>
      </Escena>
      <Lamina etiqueta={p.que} rotulo={hecho ? "La cuenta" : p.rec === "tanque" ? "Cada cubito mide 1 m de lado" : p.rec === "reparto" ? "El reparto" : "El frasco"}>
        <Visual p={p} hecho={hecho} />
        {hecho && <div className="h07g-cuenta of-cae"><Formula tex={p.cuenta} /></div>}
      </Lamina>
      {p.guia && !hecho && <div className="h07g-guia"><p className="of-rotulo">Factor unitario</p><Formula tex={p.guia} /></div>}
      <h2 className="of-consigna">{p.pregunta}</h2>
      {!hecho && p.tipo === "medida" && (
        <PreguntaMedida key={p.id} pedida={p.pedida} coefPi={p.coefPi ?? null} unidad={p.unidad} unidades={p.unidades} tipicos={p.tipicos} pistas={p.pistas} retroBien={p.bien} etiqueta={p.pregunta}
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {!hecho && p.tipo === "numero" && (
        <PreguntaNumero key={p.id} pedida={p.pedida} tipicos={p.tipicos} retroBien={p.bien} conFraccion={false} etiqueta={p.pregunta}
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {hecho && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
