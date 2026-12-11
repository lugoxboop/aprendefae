/*
 * pc-ge-h04 · ¿CUÁNTAS CAJAS CABEN? (Gen) — G4 prismas · G5 cilindro. Medio, 25 FP.
 *
 * Ingenio: las memorias de la cumbre se empacan en cajitas cúbicas de 10 cm. Microdesafíos
 * encadenados sobre los mismos recipientes: (1) cuántas cajitas caben en la PRIMERA capa
 * de la caja de envío (área de la base, que se pinta violeta); (2) cuántas en total (las
 * capas caen una sobre otra: base × altura); (3) el volumen de la bodega en m³. Después el
 * frasco de café: (4) cuánto café cabe (los círculos se apilan y el frasco se llena), (5)
 * cuánto papel lleva la etiqueta (se DESENROLLA en un rectángulo 2πr × h) y (6) el área
 * total con las dos tapas.
 * Errores del plan: sumar dimensiones (c1, c2, c3); confundir volumen con área de
 * superficie (c2, c3); usar 2πr en el volumen (c4: E-G4); olvidar las tapas (c6: E-G5).
 * Respaldo: microdesafíos encadenados en un mismo contexto (carga cognitiva, Sweller);
 * contar antes de la fórmula: la base apilada tantas veces como la altura (plan §1).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, Caja3D, Cilindro, Escena, Ilustrado, Lamina, Portada, PreguntaMedida, PreguntaNumero, Progreso, RetroOF, Teo, useRonda } from "./comun/medidas.jsx";

const PI = Math.PI;
const L = (s) => `\\textcolor{#0b7d93}{${s}}`; const Hh = (s) => `\\textcolor{#b3277f}{${s}}`; const K = (s) => `\\textcolor{#9a6b00}{${s}}`; const A = (s) => `\\textcolor{#6b4fd8}{${s}}`;
const CM = ["cm", "cm²", "cm³"]; const MM = ["m", "m²", "m³"];
export const PASOS = [
  { id: "c1", rec: "caja", obj: "caja-paquete", que: "Caja de envío: cabe 4 × 3 × 2 cajitas", fig: { l: 4, a: 3, h: 2 }, pregunta: "¿Cuántas cajitas caben en la primera capa?",
    tipo: "numero", pedida: 12, tipicos: [{ resp: "7", retro: "4 + 3 cuenta el borde. La capa es 4 filas de 3." }, { resp: "9", retro: "Sumaste las tres medidas. La capa es 4 · 3." }, { resp: "24", retro: "Esa es la caja entera. Solo la primera capa." }],
    cuenta: `${A("\\text{base}")} = ${L("4")} \\cdot ${L("3")} = ${K("12")}`, bien: "4 filas de 3: 12 cajitas cubren la base." },
  { id: "c2", rec: "caja", obj: "caja-paquete", que: "Caja de envío: cabe 4 × 3 × 2 cajitas", fig: { l: 4, a: 3, h: 2 }, pregunta: "¿Cuántas cajitas caben en total?",
    tipo: "numero", pedida: 24, tipicos: [{ resp: "12", retro: "Esa es una capa. Caben 2 capas." }, { resp: "9", retro: "Sumar 4 + 3 + 2 no cuenta cubitos." }, { resp: "52", retro: "52 es lo que forra la caja por fuera, no lo que cabe." }],
    cuenta: `V = ${A("\\text{base}")} \\cdot ${Hh("h")} = ${A("12")} \\cdot ${Hh("2")} = ${K("24")}`, bien: "12 por capa, 2 capas: 24 cajitas." },
  { id: "c3", rec: "caja", obj: "estiba-cajas", que: "Bodega de la cumbre: 5 m × 4 m × 3 m", fig: { l: 5, a: 4, h: 3, unidad: "m" }, pregunta: "¿Cuál es el volumen de la bodega?",
    tipo: "medida", pedida: 60, unidad: "m³", unidades: MM, tipicos: [{ valor: 12, retro: "Sumar 5 + 4 + 3 no da volumen. Es l · a · h." }, { valor: 20, retro: "20 es la base. Falta apilarla 3 m: × 3." }, { valor: 94, retro: "94 m² son las paredes, piso y techo. Se pide lo que cabe." }],
    pistas: { unidad: "El número está bien. Volumen: cubitos, m³." },
    cuenta: `V = ${L("5")} \\cdot ${L("4")} \\cdot ${Hh("3")} = ${K("60\\ \\text{m}^3")}`, bien: "Base 5 · 4 = 20, por 3 de alto: 60 m³." },
  { id: "c4", rec: "frasco", obj: "frasco-etiqueta", que: "Frasco de café: r = 5 cm, h = 10 cm", fig: { r: 5, h: 10 }, pregunta: "¿Cuánto café cabe en el frasco?",
    tipo: "medida", pedida: 250 * PI, coefPi: 250, unidad: "cm³", unidades: CM, tipicos: [{ valor: 100 * PI, retro: "Usaste 2πr: eso es la etiqueta. El volumen es πr²h." }, { valor: 50 * PI, retro: "Falta elevar el radio: π · 5² · 10." }, { valor: 1000 * PI, retro: "Elevaste el diámetro. El radio es 5." }],
    pistas: { unidad: "El número está bien. Lo que cabe va en cm³." },
    cuenta: `V = ${K("\\pi")} ${L("r")}^2 ${Hh("h")} = ${K("\\pi")} \\cdot ${L("5")}^2 \\cdot ${Hh("10")} = ${K("250\\pi \\approx 785{,}4\\ \\text{cm}^3")}`, bien: "Círculo de 25π apilado 10 veces: 250π ≈ 785,4 cm³." },
  { id: "c5", rec: "frasco", obj: "frasco-etiqueta", que: "La etiqueta rodea todo el frasco, de arriba abajo", fig: { r: 5, h: 10 }, pregunta: "¿Cuánto papel lleva la etiqueta?",
    tipo: "medida", pedida: 100 * PI, coefPi: 100, unidad: "cm²", unidades: CM, tipicos: [{ valor: 250 * PI, retro: "Ese es el café que cabe. La etiqueta es 2πr · h." }, { valor: 25 * PI, retro: "Esa es una tapa, πr². La etiqueta es el costado." }, { valor: 50 * PI, retro: "Falta el 2: la base del rectángulo es 2πr." }],
    pistas: { unidad: "El número está bien. Papel que cubre: cm²." },
    cuenta: `A_{lat} = 2${K("\\pi")} ${L("r")} \\cdot ${Hh("h")} = 2${K("\\pi")} \\cdot ${L("5")} \\cdot ${Hh("10")} = ${K("100\\pi \\approx 314{,}16\\ \\text{cm}^2")}`, bien: "Desenrollada es un rectángulo 10π × 10: 100π cm²." },
  { id: "c6", rec: "frasco", obj: "frasco-etiqueta", que: "Para regalo, se forra el frasco entero: costado y dos tapas", fig: { r: 5, h: 10 }, pregunta: "¿Cuánto papel forra el frasco completo?",
    tipo: "medida", pedida: 150 * PI, coefPi: 150, unidad: "cm²", unidades: CM, tipicos: [{ valor: 100 * PI, retro: "Ese es solo el costado. Faltan las dos tapas." }, { valor: 125 * PI, retro: "Falta una tapa: son dos, arriba y abajo." }, { valor: 350 * PI, retro: "Sumaste el volumen. Solo áreas: costado y tapas." }],
    pistas: { unidad: "El número está bien. Es área: cm²." },
    cuenta: `A = ${A("100\\pi")} + 2 \\cdot ${A("25\\pi")} = ${K("150\\pi \\approx 471{,}24\\ \\text{cm}^2")}`, bien: "Costado 100π más dos tapas de 25π: 150π cm²." },
];

const CSS = `
.h04g-ficha { flex: 1; min-width: 0; margin-bottom: 16px; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h04g-ficha p { margin: 0; font: 700 15.5px/1.35 Geist, Inter, sans-serif; }
.h04g-ficha .of-rotulo { color: #565C66; font-weight: 600; margin-bottom: 2px; }
.h04g-cuenta { margin: 6px 0 0; text-align: center; font-size: 15.5px; overflow-x: auto; overflow-y: hidden; padding: 2px 0; }
`;

function Figura({ p, hecho }) {
  const f = p.fig;
  if (p.rec === "caja") {
    const capas = p.id === "c1" ? (hecho ? 1 : 0) : hecho ? f.h : p.id === "c2" ? 1 : 0;
    return <Caja3D key={p.id + (hecho ? "-ok" : "")} l={f.l} a={f.a} h={f.h} capas={capas} soloBase={p.id === "c1"} unidad={f.unidad ?? ""} />;
  }
  return <Cilindro r={f.r} h={f.h} unidad="cm" llenar={p.id === "c4" && hecho ? 1 : 0} capas={p.id === "c4" && hecho ? 10 : 0} conEtiqueta={p.id !== "c4"} desenrolla={(p.id === "c5" && hecho) || p.id === "c6"} />;
}

export default function H04CuantasCajas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-ge-h04-cuantas-cajas";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const css = CSS_EA + CSS_PR + CSS_GM + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "caja-paquete", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "frasco-etiqueta", alto: 84 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Las memorias de la cumbre se empacan en cajitas cúbicas de 10 cm. Hay que llenar la caja de envío, la bodega y los frascos de café."
        reto="Calcula cuánto cabe en cada recipiente." />
    );
  }
  const p = PASOS[ronda.paso];
  const hecho = ronda.resuelto;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={116} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="h04g-ficha of-cae" key={p.id} data-escena>
          <p className="of-rotulo">Paso {ronda.paso + 1} de {PASOS.length} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
          <p>{p.que}</p>
        </div>
        <Ilustrado id={p.obj} alto={62} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22, maxWidth: 80, height: "auto" }} key={"o" + p.obj} />
      </Escena>
      <Lamina etiqueta={p.que} rotulo={hecho ? "La cuenta" : p.rec === "caja" ? "Cada cubito es una cajita" : "El frasco"}>
        <Figura p={p} hecho={hecho} />
        {hecho && <div className="h04g-cuenta of-cae"><Formula tex={p.cuenta} /></div>}
      </Lamina>
      <h2 className="of-consigna">{p.pregunta}</h2>
      {!hecho && p.tipo === "numero" && (
        <PreguntaNumero key={p.id} pedida={p.pedida} tipicos={p.tipicos} retroBien={p.bien} conFraccion={false} etiqueta={p.pregunta}
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {!hecho && p.tipo === "medida" && (
        <PreguntaMedida key={p.id} pedida={p.pedida} coefPi={p.coefPi ?? null} unidad={p.unidad} unidades={p.unidades} tipicos={p.tipicos} pistas={p.pistas} retroBien={p.bien} etiqueta={p.pregunta}
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {hecho && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
