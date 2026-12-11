/*
 * pc-ge-h08 · PROBLEMA TIPO SABER PRO (Gen) — G9 elegir la fórmula. Difícil, 50 FP.
 *
 * Ingenio: cinco encargos mezclados (práctica intercalada) del último día antes de la
 * cumbre. En cada uno el coordinador primero ELIGE la magnitud (borde, lo que cubre o lo
 * que cabe; con su unidad) y después ESCRIBE la medida con su unidad. Elegir antes de
 * calcular es la decisión que el plan quiere entrenar (G9: la pregunta dice la unidad) y es
 * la que falla en los problemas de Saber Pro: aplicar la fórmula de la magnitud equivocada.
 * Figuras distintas en cada encargo: círculo con diámetro, paralelogramo, caja
 * de envío (prisma con decimales), globo (esfera) y barril (cilindro con litros).
 * Errores del plan: diámetro por radio (q1), lado por altura (q2), sumar dimensiones (q3),
 * volumen por superficie (q4), no convertir a litros o usar 2πrh (q5).
 * Respaldo: práctica intercalada (Rohrer y Taylor, 2007); elegir la estrategia antes de
 * ejecutarla (diagrama de decisión del plan G9).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, Cilindro, Elige, Escena, FiguraCirc, FiguraPara, Lamina, Objeto, Portada, PreguntaMedida, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun/medidas.jsx";

const PI = Math.PI;
const K = (s) => `\\textcolor{#9a6b00}{${s}}`;
const MAG = [
  { id: "per", texto: "El borde (perímetro)" },
  { id: "area", texto: "Lo que cubre (área)" },
  { id: "vol", texto: "Lo que cabe (volumen)" },
];
const UM = ["m", "m²", "m³", "L"]; const UC = ["cm", "cm²", "cm³", "L"];
export const PROBLEMAS = [
  { id: "q1", obj: "mesa-redonda", que: "Cinta de luces para el borde de la mesa redonda de 3 m de diámetro.", vis: "circ", mag: "per",
    retroMag: { per: "Va por el borde: perímetro, en m.", area: "La cinta no cubre la mesa; la rodea.", vol: "Una cinta no se llena: es un borde." },
    pregunta: "¿Cuántos metros de cinta se compran?", pedida: 3 * PI, coefPi: 3, unidad: "m", unidades: UM,
    tipicos: [{ valor: 6 * PI, retro: "Usaste el diámetro como radio. r = 1,5." }, { valor: 2.25 * PI, retro: "Eso es el área, πr². El borde es 2πr." }],
    cuenta: `C = 2\\pi \\cdot 1{,}5 = ${K("3\\pi \\approx 9{,}42\\ \\text{m}")}`, bien: "C = 2π · 1,5 = 3π ≈ 9,42 m (o π · d)." },
  { id: "q2", obj: "plano-planta", que: "Alfombra para el salón de prensa: paralelogramo de base 12 m, lado 8 m y altura 6 m.", vis: "para", mag: "area",
    retroMag: { area: "Cubre el piso: área, en m².", per: "La alfombra cubre todo el piso, no el borde.", vol: "Una alfombra se compra por superficie, no por volumen." },
    pregunta: "¿Cuántos m² de alfombra se compran?", pedida: 72, unidad: "m²", unidades: UM,
    tipicos: [{ valor: 96, retro: "12 · 8 usa el lado. La altura es 6." }, { valor: 40, retro: "40 m es el borde, 2(12 + 8)." }, { valor: 36, retro: "Eso sería un triángulo; el paralelogramo es b · h." }],
    cuenta: `A = 12 \\cdot 6 = ${K("72\\ \\text{m}^2")}`, bien: "Base por altura perpendicular: 12 · 6 = 72 m²." },
  { id: "q3", obj: "caja-paquete", que: "Bolitas de relleno para llenar la caja grande de envío: 2 m de largo, 0,5 m de ancho y 0,4 m de alto.", vis: "caja", mag: "vol",
    retroMag: { vol: "Se llena: volumen, en m³.", area: "El relleno no forra la caja: la llena.", per: "El borde no dice cuánto relleno cabe." },
    pregunta: "¿Cuántos m³ de relleno caben en la caja?", pedida: 0.4, unidad: "m³", unidades: UM,
    tipicos: [{ valor: 2.9, retro: "Sumaste las medidas. Se multiplican: 2 · 0,5 · 0,4." }, { valor: 1, retro: "1 m² es la base. Falta por 0,4 de alto." }, { valor: 400, retro: "400 L es lo mismo, pero se piden m³: 0,4.", unidad: "L" }],
    cuenta: `V = 2 \\cdot 0{,}5 \\cdot 0{,}4 = ${K("0{,}4\\ \\text{m}^3")}`, bien: "2 · 0,5 · 0,4 = 0,4 m³ (400 L)." },
  { id: "q4", obj: "globo", que: "Papel brillante para forrar el globo terráqueo de regalo, de radio 15 cm.", vis: "globo", mag: "area",
    retroMag: { area: "Forrar es cubrir la superficie: área, en cm².", vol: "Se pide el papel de afuera, no lo de adentro.", per: "Forrar cubre toda la esfera, no una vuelta." },
    pregunta: "¿Cuánto papel forra el globo?", pedida: 900 * PI, coefPi: 900, unidad: "cm²", unidades: UC,
    tipicos: [{ valor: 4500 * PI, retro: "4/3 πr³ es el volumen. El papel es 4πr²." }, { valor: 225 * PI, retro: "πr² es un círculo; la esfera es 4πr²." }, { valor: 30 * PI, retro: "2πr es una vuelta. El papel es 4πr²." }],
    cuenta: `A = 4\\pi \\cdot 15^2 = ${K("900\\pi \\approx 2\\,827{,}43\\ \\text{cm}^2")}`, bien: "4π · 225 = 900π ≈ 2.827,43 cm²." },
  { id: "q5", obj: "barril-grifo", que: "Barril de agua para la cocina: radio 0,3 m y altura 1 m. Dato: 1 m³ = 1.000 L.", vis: "barril", mag: "vol",
    retroMag: { vol: "Lo que guarda: volumen. Luego, a litros.", area: "El agua no forra el barril: lo llena.", per: "El borde no dice cuánta agua cabe." },
    pregunta: "¿Cuántos litros de agua caben?", pedida: 90 * PI, coefPi: 90, unidad: "L", unidades: UM,
    tipicos: [{ valor: 0.09 * PI, retro: "Eso es en m³. Por 1.000 para litros." }, { valor: 600 * PI, retro: "Usaste 2πrh: el costado. El volumen es πr²h." }, { valor: 9 * PI, retro: "1 m³ son 1.000 L, no 100." }],
    pistas: { unidad: "El número está bien en litros: elige L." },
    cuenta: `V = \\pi \\cdot 0{,}3^2 \\cdot 1 = 0{,}09\\pi\\ \\text{m}^3 = ${K("90\\pi \\approx 282{,}74\\ \\text{L}")}`, bien: "0,09π m³ · 1.000 = 90π ≈ 282,74 L." },
];

const CSS = `
.h08g-ficha { flex: 1; min-width: 0; margin-bottom: 16px; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h08g-ficha p { margin: 0; font: 700 15px/1.35 Geist, Inter, sans-serif; }
.h08g-ficha .of-rotulo { color: #565C66; font-weight: 600; margin-bottom: 2px; }
.h08g-cuenta { margin: 6px 0 0; text-align: center; font-size: 15.5px; overflow-x: auto; overflow-y: hidden; padding: 2px 0; }
.h08g-objeto { display: grid; place-items: center; min-height: 150px; padding: 6px; }
.h08g-dim { display: block; text-align: center; margin-top: 2px; font: 700 14px/1.3 "Geist Mono", monospace; color: #0b7d93; }
.h08g-mag .pr-elige button { min-height: 50px; }
.h08g-paso { margin: 0; font: 600 12px/1.3 "Geist Mono", monospace; letter-spacing: .08em; text-transform: uppercase; color: #B6BBC5; }
`;

function Visual({ p }) {
  if (p.vis === "circ") return <FiguraCirc r={1.5} medida="d" />;
  if (p.vis === "para") return <FiguraPara b={12} h={6} lado={8} />;
  if (p.vis === "barril") return <Cilindro r={0.3} h={1} unidad="m" />;
  const id = p.vis === "globo" ? "globo" : "caja-paquete";
  return (
    <div className="h08g-objeto">
      <Objeto id={id} alto={130} />
      <span className="h08g-dim">{p.vis === "globo" ? "radio r = 15 cm" : "2 m × 0,5 m × 0,4 m"}</span>
    </div>
  );
}

export default function H08SaberPro({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-ge-h08-saber-pro";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PROBLEMAS.length, terminar);
  const [fase, setFase] = useState("elegir");
  const [limpio, setLimpio] = useState(true);
  const [mags, setMags] = useState(() => barajar(MAG));
  const css = CSS_EA + CSS_PR + CSS_GM + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "barril-grifo", alto: 70 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} alto={214}><Objeto id="globo" alto={92} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22 }} /></Escena>}
        papel="coordinador de logística de la delegación"
        contexto="Último día antes de la cumbre: llegan cinco encargos distintos. En cada uno, primero se decide qué se mide y luego se calcula."
        reto="Elige qué se mide y calcula con su unidad." />
    );
  }
  const p = PROBLEMAS[ronda.paso];
  const hecho = ronda.resuelto;
  function seguir() { setFase("elegir"); setLimpio(true); setMags(barajar(MAG)); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PROBLEMAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={118} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="h08g-ficha of-cae" key={p.id} data-escena>
          <p className="of-rotulo">Encargo {ronda.paso + 1} de {PROBLEMAS.length} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
          <p>{p.que}</p>
        </div>
        {p.vis !== "caja" && p.vis !== "globo" && <Objeto id={p.obj} alto={56} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22, maxWidth: 70, height: "auto" }} />}
      </Escena>
      <Lamina key={"l" + p.id} etiqueta={p.que} rotulo={hecho ? "La cuenta" : "El encargo"}>
        <Visual p={p} />
        {hecho && <div className="h08g-cuenta of-cae"><Formula tex={p.cuenta} /></div>}
      </Lamina>
      {fase === "elegir" && (
        <>
          <p className="h08g-paso">Paso 1 de 2</p>
          <h2 className="of-consigna">¿Qué se mide en este encargo?</h2>
          <div className="h08g-mag">
            <Elige key={"m" + p.id} etiqueta="La magnitud" correcta={p.mag} opciones={mags.map((m) => ({ ...m, retro: p.retroMag[m.id] }))}
              onFallo={() => { setLimpio(false); onFallo?.({ item: p.id }); }} onResuelta={() => setTimeout(() => setFase("calcular"), 700)} />
          </div>
        </>
      )}
      {fase === "calcular" && (
        <>
          {!hecho && <RetroOF estado="bien">{p.retroMag[p.mag]}</RetroOF>}
          <p className="h08g-paso">Paso 2 de 2</p>
          <h2 className="of-consigna">{p.pregunta}</h2>
          {!hecho && (
            <PreguntaMedida key={p.id} pedida={p.pedida} coefPi={p.coefPi ?? null} unidad={p.unidad} unidades={p.unidades} tipicos={p.tipicos} pistas={p.pistas} retroBien={p.bien} etiqueta={p.pregunta}
              onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok && limpio, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
          )}
          {hecho && <RetroOF estado="bien">{p.bien}</RetroOF>}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
