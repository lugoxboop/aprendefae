/*
 * pc-tr-h04 · ¿QUÉ RAZÓN ES? (Gen) — R3 razones y R4 ángulos notables. Fácil, 10 FP.
 * La ÚNICA A-B-C-D del tema (1 de 12), con el triángulo animado. Va al caso del día y a la sala.
 *
 * Ingenio: el carpintero ya rotuló el marco de la rampa (h03); ahora el arquitecto de la
 * sede pide las razones entre sus tablas. El coordinador elige el valor. Al acertar, los
 * DOS lados de la razón se engrosan con su color y la fracción se arma con esos mismos
 * colores (opuesto/hipotenusa…). En r4 el marco se DUPLICA al lado del original con el
 * mismo θ: los lados cambian, la razón no (plan R3, error E-R4). En r5 y r6 el marco es
 * medio cuadrado y medio triángulo equilátero: de ahí salen tan 45° = 1 y sen 30° = 1/2
 * (plan R4, exacto).
 * Opciones: la buena, la razón con el lado cambiado (E-R3), otra razón y la invertida.
 * Respaldo: práctica de recuperación con la figura a la vista (Roediger y Karpicke, 2006);
 * representaciones enlazadas color ↔ fracción (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Elige, Escena, Ilustrado, Lamina, Portada, Progreso, TH, Teo, Triangulo, barajar, useRonda } from "./comun/triangulos.jsx";

const O = (s) => `\\textcolor{${TH.op}}{${s}}`, A = (s) => `\\textcolor{${TH.ad}}{${s}}`, H = (s) => `\\textcolor{${TH.hip}}{${s}}`;
export const RAZONES = [
  { id: "r1", que: "Marco de la rampa: 3, 4 y 5 m", pide: "sen θ", alfa: 36.87, rot: { op: "3", ad: "4", hip: "5" }, lados: ["op", "hip"], correcta: "3/5",
    ops: { "3/5": "Opuesto sobre hipotenusa: 3/5.", "4/5": "4 es el adyacente: eso es cos θ.", "3/4": "Opuesto sobre adyacente es tan θ.", "5/3": "Al revés: la hipotenusa va abajo." },
    tex: `\\operatorname{sen}\\theta = \\frac{${O("\\text{op}")}}{${H("\\text{hip}")}} = \\frac{${O("3")}}{${H("5")}}` },
  { id: "r2", que: "El mismo marco, 3-4-5", pide: "cos θ", alfa: 36.87, rot: { op: "3", ad: "4", hip: "5" }, lados: ["ad", "hip"], correcta: "4/5",
    ops: { "4/5": "Adyacente sobre hipotenusa: 4/5.", "3/5": "3 es el opuesto: eso es sen θ.", "4/3": "Adyacente sobre opuesto no es una de las tres.", "5/4": "Al revés: la hipotenusa va abajo." },
    tex: `\\cos\\theta = \\frac{${A("\\text{ady}")}}{${H("\\text{hip}")}} = \\frac{${A("4")}}{${H("5")}}` },
  { id: "r3", que: "El mismo marco, 3-4-5", pide: "tan θ", alfa: 36.87, rot: { op: "3", ad: "4", hip: "5" }, lados: ["op", "ad"], correcta: "3/4",
    ops: { "3/4": "Opuesto sobre adyacente: 3/4.", "4/3": "Al revés: el opuesto va arriba.", "3/5": "Esa usa la hipotenusa: es sen θ.", "4/5": "Esa usa la hipotenusa: es cos θ." },
    tex: `\\tan\\theta = \\frac{${O("\\text{op}")}}{${A("\\text{ady}")}} = \\frac{${O("3")}}{${A("4")}}` },
  { id: "r4", que: "Rampa doble: 6-8-10, mismo θ", pide: "sen θ", alfa: 36.87, rot: { op: "6", ad: "8", hip: "10" }, doble: true, lados: ["op", "hip"], correcta: "3/5",
    ops: { "3/5": "6/10 = 3/5: los dos lados crecieron igual.", "6/5": "El seno no se duplica: 6/10 = 3/5.", "3/10": "Solo agrandaste la hipotenusa; el opuesto también creció.", "4/5": "8 es el adyacente: eso es cos θ." },
    tex: `\\operatorname{sen}\\theta = \\frac{${O("6")}}{${H("10")}} = \\frac{${O("3")}}{${H("5")}}` },
  { id: "r5", que: "Medio cuadrado: catetos de 1 m", pide: "tan 45°", alfa: 45, rot: { op: "1", ad: "1", hip: "√2" }, angulo: "45°", lados: ["op", "ad"], correcta: "1",
    ops: { "1": "Los dos catetos miden igual: 1/1 = 1.", "√2": "√2 es la diagonal, no la razón.", "1/√2": "1/√2 es sen 45°: usa la diagonal.", "2": "1/1 no es 2: los catetos son iguales." },
    tex: `\\tan 45^\\circ = \\frac{${O("1")}}{${A("1")}} = 1` },
  { id: "r6", que: "Medio equilátero de lado 2 m", pide: "sen 30°", alfa: 30, rot: { op: "1", ad: "√3", hip: "2" }, angulo: "30°", otro: "60°", lados: ["op", "hip"], correcta: "1/2",
    ops: { "1/2": "Opuesto 1 sobre hipotenusa 2: 1/2.", "√3/2": "√3 es el adyacente: eso es cos 30°.", "√3": "Eso es adyacente sobre opuesto.", "2": "Al revés: la hipotenusa va abajo." },
    tex: `\\operatorname{sen} 30^\\circ = \\frac{${O("1")}}{${H("2")}}` },
];

export default function H04QueRazon({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h04-que-razon";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(RAZONES.length, terminar);
  const [orden, setOrden] = useState(() => barajar(Object.keys(RAZONES[0].ops)));
  const css = CSS_EA + CSS_PR + CSS_GM + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mesa-dibujo", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "rampa-metalica", alto: 66 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="El marco de la rampa ya tiene sus tablas rotuladas. El arquitecto de la sede pide las razones entre ellas (medidas inventadas)."
        reto="Elige cuánto vale cada razón." />
    );
  }
  const r = RAZONES[ronda.paso];
  const hecho = ronda.resuelto;
  function seguir() { const s = RAZONES[ronda.paso + 1]; if (s) setOrden(barajar(Object.keys(s.ops))); ronda.seguir(); }
  const tri = (tam, rot) => <Triangulo alfa={r.alfa} en="A" tam={tam} rotulos={rot} rotuloAngulo={r.angulo ?? "θ"} rotuloOtro={r.otro} resalta={hecho ? r.lados : []} etiqueta={`Triángulo de lados ${rot.op}, ${rot.ad} y ${rot.hip}`} />;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={RAZONES.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={104} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="tr-ficha of-cae" key={r.id} data-escena>
          <p className="of-rotulo">Pedido {ronda.paso + 1} de {RAZONES.length}</p>
          <p>{r.que}</p>
        </div>
        <Ilustrado id="mesa-dibujo" alto={44} className="gm-escena-obj" style={{ flex: "none", marginBottom: 24, maxWidth: 58, height: "auto" }} />
      </Escena>
      <Lamina key={"l" + r.id} etiqueta={r.que} rotulo={hecho ? "Los dos lados de la razón" : "El marco, en metros"}>
        {r.doble ? (
          <div className="tr-lamina" style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", alignItems: "end", gap: 4 }}>
            <div><Triangulo alfa={r.alfa} en="A" tam={120} rotulos={{ op: "3", ad: "4", hip: "5" }} colores="neutro" etiqueta="El marco original 3, 4, 5" /></div>
            <div>{tri(200, r.rot)}</div>
          </div>
        ) : (
          <div className="tr-lamina" style={{ maxWidth: 290, margin: "0 auto" }}>{tri(220, r.rot)}</div>
        )}
        {hecho && <div className="tr-cuenta of-cae" style={{ fontSize: 19 }}><Formula tex={r.tex} /></div>}
      </Lamina>
      <h2 className="of-consigna">¿Cuánto vale {r.pide}?</h2>
      <div className="tr-elige">
        <Elige key={"e" + r.id} etiqueta={`El valor de ${r.pide}`} correcta={r.correcta} opciones={orden.map((k) => ({ id: k, texto: k, retro: r.ops[k] }))}
          onResuelta={({ ok, eleccion }) => ronda.anotar(r.id, ok, eleccion)} onFallo={() => onFallo?.({ item: r.id })} />
      </div>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
