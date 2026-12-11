/*
 * c1-fun-h06 · LEE LA GRÁFICA (Gen) — U8 crecientes y decrecientes, U7 simetría. Medio, 25 FP.
 * La ÚNICA A-B-C-D del tema (1 de 7), con la gráfica animada. Caso del día y sala.
 *
 * Ingenio: el comité de la campaña lee las gráficas de la encuesta y pide la lectura en una
 * frase. Al acertar, la gráfica LO MUESTRA: en e1–e2 un punto recorre la curva y el
 * intervalo de semanas (en el eje de entrada, cian) se pinta con su flecha ↗ o ↘; en e3 el
 * eje vertical se vuelve espejo y el reflejo cae justo encima (par); en e4 la curva gira
 * 180° alrededor del origen y el giro NO coincide (ni par ni impar).
 * Errores del plan: dar el intervalo en y (e1, opción «(30, 48)»); «crece porque está arriba
 * del eje» (e2); E-U5 «x³ + 1 es impar» (e4); simetría respecto al eje equivocado (e3).
 * Progresión: crece → decrece → reconocer par en una gráfica → probar impar con números.
 * Respaldo: la animación revela lo elegido sobre la misma gráfica (Mayer, contigüidad y
 * señalización); e4 obliga a comprobar con f(−1) y −f(1), no por la forma (plan U7).
 */
import { useEffect, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1F, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, PAPEL, Pizarra, Portada, Progreso, Teo, barajar, useRonda } from "./comun-hacer.jsx";

const A = (t) => 30 + 6 * t - 0.5 * t * t;
const G = (t) => 50 - t * t;
const F = (x) => x * x * x + 1;
export const LECTURAS = [
  { id: "e1", titulo: "La aprobación de la campaña", tex: "A(t)", frase: "A: aprobación en %; t: semanas de campaña, de 0 a 10.", pregunta: "¿En qué intervalo de t crece A?",
    plano: { x: [0, 10], y: [20, 60], marcasY: 10, rotuloX: "t", rotuloY: "A" }, f: A, desde: 0, hasta: 10, revela: { tipo: "intervalo", a: 0, b: 6, flecha: "↗ crece en (0, 6)" },
    opciones: [
      { id: "ok", texto: "(0, 6)", retro: "Exacto: de la semana 0 a la 6 sube. El intervalo va en t." },
      { id: "y", texto: "(30, 48)", retro: "Esos son valores de A. El intervalo se da en semanas, t." },
      { id: "baja", texto: "(6, 10)", retro: "Ahí baja: de la semana 6 a la 10 decrece." },
      { id: "todo", texto: "(0, 10)", retro: "Después de la semana 6 la curva baja." }] },
  { id: "e2", titulo: "La aprobación de la campaña", tex: "A(t)", frase: "La misma gráfica. Ahora mira de la semana 6 en adelante.", pregunta: "¿En qué intervalo de t decrece A?",
    plano: { x: [0, 10], y: [20, 60], marcasY: 10, rotuloX: "t", rotuloY: "A" }, f: A, desde: 0, hasta: 10, revela: { tipo: "intervalo", a: 6, b: 10, flecha: "↘ decrece en (6, 10)" },
    opciones: [
      { id: "ok", texto: "(6, 10)", retro: "Exacto: desde la semana 6 la aprobación baja." },
      { id: "nunca", texto: "En ninguno", retro: "Está arriba del eje, pero desde t = 6 baja." },
      { id: "sube", texto: "(0, 6)", retro: "Ahí sube: de 30 % a 48 %." },
      { id: "ocho", texto: "(8, 10)", retro: "Ya bajaba desde la semana 6, no desde la 8." }] },
  { id: "e3", titulo: "Antes y después del debate", tex: "g(t) = 50 - t^2", frase: "t: semanas desde el debate (t = −2 es dos semanas antes).", pregunta: "¿Qué simetría tiene la gráfica de g?",
    plano: { x: [-4, 4], y: [30, 55], marcasY: 5, rotuloX: "t", rotuloY: "g" }, f: G, desde: -4, hasta: 4, revela: { tipo: "espejo" },
    opciones: [
      { id: "ok", texto: "Par: g(−t) = g(t)", retro: "Exacto: el eje vertical es un espejo. g(−2) = g(2) = 46." },
      { id: "impar", texto: "Impar: g(−t) = −g(t)", retro: "Impar sería girar 180°. Esta se refleja en el eje vertical." },
      { id: "ninguna", texto: "Ninguna simetría", retro: "Mira t = −2 y t = 2: los dos dan 46." },
      { id: "eje-t", texto: "Espejo en el eje t", retro: "El espejo es el eje vertical: lo de la izquierda copia lo de la derecha." }] },
  { id: "e4", titulo: "El modelo del pasante", tex: "f(x) = x^3 + 1", frase: "El pasante dice que es impar porque tiene x³.", pregunta: "¿Qué simetría tiene f?",
    plano: { x: [-2, 2], y: [-6, 8], marcasY: 2, rotuloX: "x", rotuloY: "y" }, f: F, desde: -2, hasta: 2, revela: { tipo: "giro" },
    opciones: [
      { id: "ok", texto: "Ninguna: f(−1) ≠ ±f(1)", retro: "Exacto: f(−1) = 0, f(1) = 2 y −f(1) = −2." },
      { id: "impar", texto: "Impar, por el x³", retro: "El +1 lo rompe: f(−1) = 0, no −f(1) = −2." },
      { id: "par", texto: "Par: f(−x) = f(x)", retro: "f(−1) = 0 y f(1) = 2: no son iguales." },
      { id: "origen", texto: "Impar: pasa por el origen", retro: "No pasa por el origen: f(0) = 1." }] },
];

const CSS = `
.h06f-modelo { display: grid; grid-template-columns: 1fr; gap: 2px; padding: 9px 12px; border-radius: 14px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 5px 0 #d9d0bf; }
.h06f-modelo p { margin: 0; }
.h06f-modelo .katex { color: #1c2a5c; font-size: 1.25em; }
.h06f-frase { font: 600 14px/1.35 Geist, Inter, sans-serif; color: #565C66; }
.h06f-dice { text-align: center; margin: 4px 0 2px; font: 700 15px/1.3 "Geist Mono", monospace; color: #4FC9E0; }
`;

function useRecorrido(activo, a, b) {
  const [x, setX] = useState(a);
  useEffect(() => {
    if (!activo) { setX(a); return undefined; }
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setX(b); return undefined; }
    let raf; const t0 = performance.now();
    const paso = (ahora) => { const k = Math.min(1, (ahora - t0) / 1400); setX(a + (b - a) * k); if (k < 1) raf = requestAnimationFrame(paso); };
    raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [activo, a, b]);
  return x;
}

export default function H06LeeGrafica({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-fun-h06-lee-grafica";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(LECTURAS.length, terminar);
  const e = LECTURAS[ronda.paso];
  const [ops] = useState(() => LECTURAS.map((x) => barajar(x.opciones)));
  const rev = ronda.resuelto;
  const r = e.revela;
  const xr = useRecorrido(rev && r.tipo === "intervalo", r.a ?? 0, r.b ?? 0);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1F + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "pantalla-proyeccion", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "espejo-pie", alto: 104 }} alto={214} />}
        papel={PAPEL}
        contexto="El comité de la campaña mira las gráficas de la encuesta (cifras de ejemplo) y pide la lectura en una frase."
        reto="Elige la lectura correcta de cada gráfica." />
    );
  }

  const curva = { f: e.f, desde: e.desde, hasta: e.hasta, color: "s", ancho: 3 };
  let curvas = [curva], rectas = [], segmentos = [], puntos = [], dice = null, leyenda = null;
  if (rev && r.tipo === "intervalo") {
    segmentos = [{ x1: r.a, y1: e.plano.y[0] + 0.6, x2: xr, y2: e.plano.y[0] + 0.6, color: "e", ancho: 7 }];
    puntos = [{ id: "p", x: xr, y: e.f(xr), color: "#F2C14E" }];
    dice = r.flecha;
  }
  if (rev && r.tipo === "espejo") {
    curvas = [curva, { f: (t) => e.f(-t), desde: e.desde, hasta: e.hasta, color: "#F2C14E", ancho: 2, guion: true }];
    rectas = [{ vertical: 0, color: "#F2C14E", ancho: 3 }];
    puntos = [{ id: "a", x: -2, y: 46, color: "s", etiqueta: "(−2, 46)", dx: -62, dy: 22 }, { id: "b", x: 2, y: 46, color: "s", etiqueta: "(2, 46)", dx: 4, dy: 22 }];
    dice = "espejo en el eje vertical: el reflejo coincide";
    leyenda = [{ texto: "g", color: "#B9A4FF" }, { texto: "reflejo", color: "#F2C14E", guion: true }];
  }
  if (rev && r.tipo === "giro") {
    curvas = [curva, { f: (x) => -e.f(-x), desde: e.desde, hasta: e.hasta, color: "#F592CF", ancho: 2.5, guion: true }];
    puntos = [{ id: "a", x: -1, y: 0, color: "s", etiqueta: "f(−1) = 0", dx: -84, dy: -10 }, { id: "b", x: 1, y: 2, color: "s", etiqueta: "f(1) = 2", dx: 8, dy: 4 }];
    dice = "girada 180°: no coincide";
    leyenda = [{ texto: "f", color: "#B9A4FF" }, { texto: "f girada 180°", color: "#F592CF", guion: true }];
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={LECTURAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={92} animo={rev ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "pantalla-proyeccion", alto: 70, abajo: 22 }} alto={112} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Gráfica {ronda.paso + 1} · {e.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Cifras de ejemplo.</p>
        </div>
      </Escena>
      <div className="h06f-modelo of-cae" key={e.id}>
        <p><Formula tex={e.tex} /></p>
        <p className="h06f-frase">{e.frase}</p>
      </div>
      <Pizarra {...e.plano} alto={240} titulo={`Gráfica de ${e.tex}${dice ? `; ${dice}` : ""}`}
        curvas={curvas} rectas={rectas} segmentos={segmentos} puntos={puntos} leyenda={leyenda}>
        {dice && <p className="h06f-dice of-cae" data-revela>{dice}</p>}
      </Pizarra>
      <h2 className="of-consigna">{e.pregunta}</h2>
      <Elige key={"e" + e.id} etiqueta={e.pregunta} opciones={ops[ronda.paso]} correcta="ok"
        onResuelta={({ ok, eleccion }) => ronda.anotar(e.id, ok, eleccion)} onFallo={() => onFallo?.({ item: e.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
