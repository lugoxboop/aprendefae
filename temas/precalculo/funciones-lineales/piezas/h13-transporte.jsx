/*
 * pc-fl-h13 · ¿DESDE CUÁNTOS DELEGADOS CONVIENE EL OTRO TRANSPORTE? (Gen) — L15 plantear un
 * sistema desde un problema. Difícil, 50 FP.
 *
 * Ingenio: el problema que el plan pone como ejemplo de L15, en cinco microdesafíos con el
 * mismo contexto. Dos proveedores (tranvía y furgón, ilustrados) cobran cargo fijo + valor
 * por delegado. El coordinador plantea las dos funciones, iguala, da el punto de cruce como
 * par (x, y) y decide desde cuántos delegados conviene el tranvía. La pizarra va armando
 * las dos rectas de costo; el cruce queda en ámbar y, al final, el tramo donde el tranvía
 * es más barato se rotula.
 * Errores del plan: una sola ecuación con dos incógnitas (t1, t2 van por separado);
 * mezclar unidades (todo en miles de pesos, dicho); dar solo x del cruce (t4, E-L12);
 * responder con el número sin significado (t5 pide la decisión en palabras).
 * Respaldo: problema contextualizado y traducción verbal-simbólica explícita (Koedinger y
 * Nathan, 2004); microdesafíos sobre un solo contexto (carga cognitiva).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Ilustrado, Pizarra, Portada, PreguntaExpresion, PreguntaNumero, PreguntaPar, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun/rectas.jsx";

const A = (x) => 15 * x + 200; // tranvía
const B = (x) => 25 * x + 80;  // furgón

export const PASOS = [
  { id: "t1", tipo: "expresion", pregunta: "Escribe T(x), el costo del tranvía con x delegados.", pedida: "15x+200", mostrar: "15x + 200",
    tipicos: [{ resp: "200x+15", retro: "Al revés: 15 por delegado va con x; 200 es fijo." }, { resp: "15x", retro: "Falta el cargo fijo de 200." }], bien: "T(x) = 15x + 200." },
  { id: "t2", tipo: "expresion", pregunta: "Escribe F(x), el costo del furgón con x delegados.", pedida: "25x+80", mostrar: "25x + 80",
    tipicos: [{ resp: "80x+25", retro: "Al revés: 25 por delegado va con x; 80 es fijo." }, { resp: "25x", retro: "Falta el cargo fijo de 80." }], bien: "F(x) = 25x + 80." },
  { id: "t3", tipo: "numero", pregunta: "¿Con cuántos delegados cuestan lo mismo?", pedida: 12,
    tipicos: [{ resp: "7", retro: "15x + 200 = 25x + 80 → 120 = 10x: x = 12." }, { resp: "-12", retro: "Revisa signos: 200 − 80 = 25x − 15x, 120 = 10x." }], bien: "15x + 200 = 25x + 80 → 120 = 10x → x = 12." },
  { id: "t4", tipo: "par", pregunta: "¿En qué punto (x, y) se cruzan las rectas?", x: 12, y: 380,
    tipicos: [{ x: 12, y: 12, retro: "y es el costo: T(12) = 15 · 12 + 200 = 380." }], bien: "T(12) = F(12) = 380: el cruce es (12, 380)." },
  { id: "t5", tipo: "elige", pregunta: "¿Cuándo conviene el tranvía?", correcta: "mas",
    opciones: [
      { id: "mas", texto: "Con más de 12 delegados", retro: "Eso: pasado el cruce, el tranvía sube 15 por delegado y el furgón 25." },
      { id: "menos", texto: "Con menos de 12 delegados", retro: "Con 1 delegado: tranvía 215, furgón 105. Ahí conviene el furgón." },
      { id: "siempre", texto: "Siempre, porque cobra menos por delegado", retro: "Su cargo fijo es mayor: con pocos delegados pierde." },
      { id: "nunca", texto: "Nunca, porque su cargo fijo es mayor", retro: "Con 20: tranvía 500, furgón 580. Con muchos, gana el tranvía." },
    ], bien: "Desde 13 delegados conviene el tranvía; hasta 11, el furgón." },
];

const CSS = `
.h13-provs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h13-prov { display: grid; justify-items: center; gap: 2px; padding: 8px 6px 10px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; border-top: 6px solid; text-align: center; }
.h13-prov[data-r="2"] { border-top-style: dashed; }
.h13-prov b { font: 800 14px/1.2 Geist, Inter, sans-serif; }
.h13-prov span { font: 600 13px/1.35 Geist, Inter, sans-serif; color: #2a2f38; }
.h13-ec { text-align: center; font-size: 17px; padding: 0 4px 6px; display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; }
.h13-elige .pr-elige button { font-size: 15px; }
`;

export default function H13Transporte({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h13-transporte";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const p = PASOS[ronda.paso];
  const [ops] = useState(() => barajar(PASOS[4].opciones));
  const hecho = (k) => ronda.paso > k || (ronda.paso === k && ronda.resuelto);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tranvia", alto: 64 }} mascota={<Teo tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "camion-cafe", alto: 72 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="Dos proveedores llevan a los delegados a la cumbre. El tranvía cobra 200 fijos y 15 por delegado; el furgón, 80 fijos y 25 por delegado."
        reto="Decide desde cuántos delegados conviene el tranvía." />
    );
  }
  const anotar = ({ ok, respuesta, eleccion }) => ronda.anotar(p.id, ok, respuesta ?? eleccion);
  const rectas = [...(hecho(0) ? [{ m: 15, b: 200, color: "e" }] : []), ...(hecho(1) ? [{ m: 25, b: 80, color: "s", guion: true }] : [])];
  const puntos = hecho(2) ? [{ id: "c", x: 12, y: 380, color: "k", etiqueta: hecho(3) ? "(12, 380)" : "x = 12", dx: -84, dy: -12 }] : [];
  const segmentos = [
    ...(hecho(2) ? [{ x1: 12, y1: 0, x2: 12, y2: 380, color: "k", guion: true }] : []),
    ...(hecho(4) ? [{ x1: 13, y1: 160, x2: 20, y2: 160, color: "e", ancho: 6, rotulo: "tranvía", dy: -12 }] : []),
  ];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <div className="h13-provs" data-escena>
        <div className="h13-prov" data-r="1" style={{ borderColor: "#4FC9E0" }}><Ilustrado id="tranvia" alto={44} /><b>Tranvía</b><span>200 fijos + 15 por delegado</span></div>
        <div className="h13-prov" data-r="2" style={{ borderColor: "#B9A4FF" }}><Ilustrado id="camion-cafe" alto={44} /><b>Furgón</b><span>80 fijos + 25 por delegado</span></div>
      </div>
      <p className="of-texto" style={{ fontSize: 13.5, margin: "4px 2px" }}>Valores en miles de pesos, inventados.</p>
      <Pizarra x={[0, 20]} y={[0, 600]} marcas={2} marcasY={100} margenIzq={36} alto={220} rotuloX="x delegados" rotuloY="costo"
        titulo="Costo de los dos transportes" rectas={rectas} puntos={puntos} segmentos={segmentos}
        leyenda={hecho(0) ? [{ texto: "tranvía", color: "#4FC9E0" }, ...(hecho(1) ? [{ texto: "furgón", color: "#B9A4FF", guion: true }] : [])] : null}>
        {hecho(0) && <div className="h13-ec"><Formula tex="T(x) = 15x + 200" />{hecho(1) && <Formula tex="F(x) = 25x + 80" />}</div>}
      </Pizarra>
      <p className="of-rotulo" style={{ margin: "8px 2px 0" }}>Paso {ronda.paso + 1} de {PASOS.length}</p>
      <h2 className="of-consigna" key={"h" + p.id}>{p.pregunta}</h2>
      {p.tipo === "expresion" && !ronda.resuelto && (
        <PreguntaExpresion key={p.id} pedida={p.pedida} mostrar={p.mostrar} teclas={["x", "+", "−", "·", "(", ")", "⌫"]} tipicos={p.tipicos} retroBien={p.bien} etiqueta={p.pregunta}
          onResuelta={anotar} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {p.tipo === "numero" && !ronda.resuelto && (
        <PreguntaNumero key={p.id} pedida={p.pedida} tipicos={p.tipicos} retroBien={p.bien} conFraccion={false} etiqueta={p.pregunta}
          onResuelta={anotar} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {p.tipo === "par" && !ronda.resuelto && (
        <PreguntaPar key={p.id} x={p.x} y={p.y} tipicos={p.tipicos} retroBien={p.bien} onResuelta={anotar} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {p.tipo === "elige" && (
        <div className="h13-elige"><Elige key={p.id} etiqueta={p.pregunta} correcta={p.correcta} opciones={ops} onResuelta={anotar} onFallo={() => onFallo?.({ item: p.id })} /></div>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
