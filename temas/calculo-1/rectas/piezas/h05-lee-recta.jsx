/*
 * c1-rec-h05 · LEE LA RECTA (Gen) — R6 la recta como modelo. Fácil, 10 FP.
 * La ÚNICA A-B-C-D del tema (1 de 5), con la recta animada. Caso del día y sala.
 *
 * Ingenio: el despacho del ministro pide «en palabras» qué dicen los números de cada
 * modelo. La pizarra muestra la recta del modelo; el analista elige qué significa el número
 * resaltado. Al acertar, la pizarra LO MUESTRA: si era la pendiente, aparece el escalón de
 * una unidad (1 año → +5 mil millones, con sus unidades); si era b, se enciende el punto
 * (0, b) en el eje vertical; si era una predicción, el punto del año pedido sube por la recta.
 * Errores del plan: leer b como «el final» (e2); perder las unidades de m (e4); confundir
 * t con el año (e3); tasa como porcentaje (e1); el signo de m como valor inicial (e5).
 * Progresión: qué es m → qué es b → usar el modelo → unidades de m → m negativa.
 * Puente a T8 (plan R6): la retro de e1 dice que esa tasa será la derivada.
 * Respaldo: pedir el significado en contexto (Sherin, 2001, sobre leer ecuaciones como
 * historias); revelar en la gráfica lo elegido (Mayer, señalización).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1R, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Ilustrado, PAPEL, Pizarra, Portada, Progreso, Teo, barajar, useRonda } from "./comun-hacer.jsx";

/* revela: "m" (escalón de 1 unidad desde x0), "b" (punto en x = 0) o "valor" (punto en x0). */
export const MODELOS = [
  { id: "e1", titulo: "Presupuesto de cultura", tex: "P = \\colorbox{#3a2a3a}{$\\color{#F592CF}{5}$}\\,t + 60", frase: "P en miles de millones; t, años desde 2020.", pregunta: "¿Qué dice el 5?",
    m: 5, b: 60, x: [0, 8], y: [0, 110], marcasY: 10, revela: "m", x0: 2, uX: "año", uY: "mil millones", rx: "t", ry: "P",
    opciones: [
      { id: "ok", texto: "Crece 5 mil millones por año.", retro: "Exacto: 5 mil millones por año. En cálculo, esa tasa será la derivada." },
      { id: "anio", texto: "Es el presupuesto en 2025.", retro: "En 2025 (t = 5) vale 85. El 5 se suma cada año." },
      { id: "pct", texto: "Crece 5 % por año.", retro: "Una recta suma lo mismo cada año, no un porcentaje." },
      { id: "ini", texto: "El presupuesto empieza en 5.", retro: "El inicio es 60, el número que va sin t." }] },
  { id: "e2", titulo: "Presupuesto de cultura", tex: "P = 5t + \\colorbox{#3a3320}{$\\color{#F2C14E}{60}$}", frase: "P en miles de millones; t, años desde 2020.", pregunta: "¿Qué dice el 60?",
    m: 5, b: 60, x: [0, 8], y: [0, 110], marcasY: 10, revela: "b", rx: "t", ry: "P",
    opciones: [
      { id: "ok", texto: "El presupuesto en 2020, cuando t = 0.", retro: "Exacto: el valor inicial, donde la recta corta el eje P." },
      { id: "fin", texto: "El presupuesto al final del periodo.", retro: "b es el valor cuando t = 0: el inicio, no el final." },
      { id: "crece", texto: "Lo que crece en total.", retro: "Lo que crece por año es 5; 60 es de dónde parte." },
      { id: "anio", texto: "El presupuesto en 2060.", retro: "t cuenta años desde 2020; 60 es un valor de P." }] },
  { id: "e3", titulo: "Presupuesto de cultura", tex: "P = 5t + 60", frase: "P en miles de millones; t, años desde 2020.", pregunta: "¿Cuánto será en 2026?",
    m: 5, b: 60, x: [0, 8], y: [0, 110], marcasY: 10, revela: "valor", x0: 6, rx: "t", ry: "P",
    opciones: [
      { id: "ok", texto: "90 mil millones", retro: "2026 es t = 6: 5 · 6 + 60 = 90." },
      { id: "sin", texto: "30 mil millones", retro: "5 · 6 = 30 es lo que creció; falta sumar los 60." },
      { id: "anio", texto: "10 190 mil millones", retro: "t no es el año: 2026 es t = 6." },
      { id: "uno", texto: "65 mil millones", retro: "Eso es 2021 (t = 1). 2026 es t = 6." }] },
  { id: "e4", titulo: "Imprimir cartillas", tex: "C = \\colorbox{#3a2a3a}{$\\color{#F592CF}{2}$}\\,q + 500", frase: "C en miles de pesos; q, número de cartillas.", pregunta: "¿En qué unidades está el 2?",
    m: 2, b: 500, x: [0, 400], y: [0, 1400], marcas: 50, marcasY: 200, revela: "m", x0: 100, paso: 100, uX: "cartilla", uY: "miles de pesos", rx: "q", ry: "C", margenIzq: 40,
    opciones: [
      { id: "ok", texto: "Miles de pesos por cartilla", retro: "Exacto: m = ΔC/Δq, miles de pesos sobre cartillas." },
      { id: "reves", texto: "Cartillas por mil pesos", retro: "Al revés: ΔC va arriba, Δq abajo." },
      { id: "pesos", texto: "Miles de pesos", retro: "Falta el «por cartilla»: m es una tasa." },
      { id: "cart", texto: "Cartillas", retro: "2 no cuenta cartillas: es lo que cuesta cada una." }] },
  { id: "e5", titulo: "Becarios del programa", tex: "B = \\colorbox{#3a2a3a}{$\\color{#F592CF}{-150}$}\\,t + 2400", frase: "B, becarios; t, años desde 2020.", pregunta: "¿Qué dice el −150?",
    m: -150, b: 2400, x: [0, 16], y: [0, 2600], marcas: 2, marcasY: 400, revela: "m", x0: 4, uX: "año", uY: "becarios", rx: "t", ry: "B", margenIzq: 40,
    opciones: [
      { id: "ok", texto: "Hay 150 becarios menos cada año.", retro: "Exacto: m negativa, la recta baja 150 por año." },
      { id: "ini", texto: "Empieza con −150 becarios.", retro: "El inicio es 2400; el −150 acompaña a t." },
      { id: "total", texto: "Se pierden 150 becarios en total.", retro: "Son 150 cada año, no en total." },
      { id: "pct", texto: "Baja 150 % por año.", retro: "Una recta resta lo mismo cada año, no un porcentaje." }] },
];

const CSS = `
.h05r-modelo { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 5px 0 #d9d0bf; }
.h05r-modelo p { margin: 0; }
.h05r-modelo .katex { color: #1c2a5c; font-size: 1.3em; }
.h05r-modelo .h05r-frase { font: 600 13.5px/1.35 Geist, Inter, sans-serif; color: #565C66; margin-top: 4px; }
.h05r-dice { text-align: center; margin: 4px 0 2px; font: 700 15px/1.3 "Geist Mono", monospace; color: #F592CF; }
.h05r-dice[data-k="b"], .h05r-dice[data-k="valor"] { color: #F2C14E; }
`;

const fmt = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ").replace("-", "−");

export default function H05LeeRecta({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-rec-h05-lee-recta";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(MODELOS.length, terminar);
  const e = MODELOS[ronda.paso];
  const [ops] = useState(() => MODELOS.map((x) => barajar(x.opciones)));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1R + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "edificio-oficinas", alto: 110 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "memorando-clip", alto: 80 }} alto={214} />}
        papel={PAPEL}
        contexto="El despacho del ministro recibe modelos lineales (cifras de ejemplo) y pide, en palabras, qué dice cada número."
        reto="Elige qué significa el número resaltado." />
    );
  }

  const rev = ronda.resuelto;
  const f = (x) => e.m * x + e.b;
  const paso = e.paso ?? 1;
  const segmentos = rev && e.revela === "m"
    ? [{ x1: e.x0, y1: f(e.x0), x2: e.x0 + paso, y2: f(e.x0), color: "e", ancho: 4 }, { x1: e.x0 + paso, y1: f(e.x0), x2: e.x0 + paso, y2: f(e.x0 + paso), color: "p", ancho: 4, guion: true }]
    : rev && e.revela === "valor" ? [{ x1: e.x0, y1: 0, x2: e.x0, y2: f(e.x0), color: "k", ancho: 2.5, guion: true }] : [];
  const puntos = rev && e.revela === "b" ? [{ id: "b", x: 0, y: e.b, color: "k", etiqueta: `(0, ${fmt(e.b)})`, dx: 10, dy: -12 }]
    : rev && e.revela === "valor" ? [{ id: "v", x: e.x0, y: f(e.x0), color: "k", etiqueta: `(${e.x0}, ${fmt(f(e.x0))})`, dx: -70, dy: -12 }] : [];
  const dice = e.revela === "m"
    ? `+${fmt(paso)} ${e.uX}${paso > 1 ? "s" : ""} → ${e.m * paso > 0 ? "+" : ""}${fmt(e.m * paso)} ${e.uY}`
    : e.revela === "b" ? `t = 0 (2020) → P = ${fmt(e.b)}` : `t = ${e.x0} (2026) → P = ${fmt(f(e.x0))}`;

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={MODELOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={96} animo={rev ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "edificio-oficinas", alto: 80, abajo: 20 }} alto={122} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Modelo {ronda.paso + 1} · {e.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Cifras de ejemplo.</p>
        </div>
      </Escena>
      <div className="h05r-modelo of-cae" key={e.id}>
        <Ilustrado id="memorando-clip" alto={46} />
        <div>
          <p><Formula tex={e.tex} /></p>
          <p className="h05r-frase">{e.frase}</p>
        </div>
      </div>
      <Pizarra x={e.x} y={e.y} alto={250} marcas={e.marcas ?? 1} marcasY={e.marcasY} rotuloX={e.rx} rotuloY={e.ry} margenIzq={e.margenIzq}
        titulo={`Recta del modelo ${e.ry} = ${fmt(e.m)}${e.rx} + ${fmt(e.b)}${rev ? `; ${dice}` : ""}`}
        rectas={[{ m: e.m, b: e.b, color: "s", ancho: 3 }]} segmentos={segmentos} puntos={puntos}>
        {rev && <p className="h05r-dice of-cae" data-k={e.revela} data-revela>{dice}</p>}
      </Pizarra>
      <h2 className="of-consigna">{e.pregunta}</h2>
      <Elige key={"e" + e.id} etiqueta={e.pregunta} opciones={ops[ronda.paso]} correcta="ok"
        onResuelta={({ ok, eleccion }) => ronda.anotar(e.id, ok, eleccion)} onFallo={() => onFallo?.({ item: e.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
