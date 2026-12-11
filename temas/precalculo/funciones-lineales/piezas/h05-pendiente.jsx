/*
 * pc-fl-h05 · CALCULA LA PENDIENTE (Gen) — L5 pendiente. Medio, 25 FP.
 *
 * Ingenio: en la pizarra está la recta de una tarifa de la delegación con dos puntos. El
 * triángulo de subida (violeta, vertical) y avance (cian, horizontal) se dibuja entre
 * ellos y la fracción subida/avance se escribe al lado, en vivo. En las rectas con puntos
 * que se arrastran, el coordinador puede mover los puntos por la recta: el triángulo
 * crece o se achica, la fracción cambia (4/2, 6/3…) pero la pendiente NO (plan L5). Luego
 * escribe m.
 * Errores del plan: E-L5 (avance sobre subida) en s3; E-L6 (restar en distinto orden
 * arriba y abajo) en s2; «la pendiente depende de los puntos» en s1 y s3 (se ve que no).
 * Progresión: entera positiva → negativa con dos puntos dados → fraccionaria → negativa
 * fraccionaria → horizontal (m = 0, L8).
 * Respaldo: simulación de una relación entre variables (plan L5; Stump, 2001, sobre la
 * pendiente como razón); triángulo y número con el mismo color (Mayer, señalización).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Pizarra, Portada, PreguntaNumero, Progreso, RetroOF, Teo, useRonda } from "./comun/rectas.jsx";

export const RECTAS = [
  { id: "s1", titulo: "Tarifa del taxi", m: 2, b: -1, A: -1, B: 1, paso: 1, mueve: true, pedida: 2,
    nota: "Mueve los puntos por la recta: mira la fracción.", tipicos: [{ resp: "1/2", retro: "Al revés: es subida sobre avance, 2/1." }, { resp: "-1", retro: "Ese es el corte con el eje y, no la pendiente." }],
    bien: "Sube 2 por cada 1 que avanza: m = 2." },
  { id: "s2", titulo: "Inventario de folletos", m: -1, b: 7, A: 2, B: 6, vista: [-1, 8], paso: 1, mueve: false, pedida: -1,
    nota: "Los puntos son (2, 5) y (6, 1).", tipicos: [{ resp: "1", retro: "Arriba 5 − 1 y abajo 6 − 2: el orden cambió. Baja: m < 0." }, { resp: "-4", retro: "Falta dividir entre el avance: −4/4." }],
    bien: "(1 − 5)/(6 − 2) = −4/4 = −1: baja 1 por cada 1." },
  { id: "s3", titulo: "Cambio de pesos a dólares", m: 2 / 3, b: -1, A: -3, B: 3, paso: 3, mueve: true, pedida: "2/3",
    nota: "Mueve los puntos: el triángulo cambia, la pendiente no.", tipicos: [{ resp: "3/2", retro: "Al revés: subida (2) sobre avance (3)." }, { resp: "2", retro: "Sube 2, pero en 3 de avance: 2/3." }],
    bien: "Sube 2 por cada 3: m = 2/3, con cualquier par de puntos." },
  { id: "s4", titulo: "Saldo del fondo de viaje", m: -1 / 2, b: 1, A: -4, B: 2, paso: 2, mueve: true, pedida: "-1/2",
    nota: "Mueve los puntos por la recta.", tipicos: [{ resp: "1/2", retro: "La recta baja: la subida es negativa, m < 0." }, { resp: "-2", retro: "Al revés: subida −1 sobre avance 2." }],
    bien: "Baja 1 por cada 2: m = −1/2." },
  { id: "s5", titulo: "Cuota fija del salón", m: 0, b: 3, A: -3, B: 2, paso: 1, mueve: true, pedida: 0,
    nota: "Mueve los puntos: ¿cuánto sube?", tipicos: [{ resp: "3", retro: "3 es la altura; la subida entre dos puntos es 0." }],
    bien: "Subida 0: 0/avance = 0. Horizontal, pendiente 0." },
];

const CSS = `
.h05-frac { display: flex; justify-content: center; align-items: center; gap: 10px; flex-wrap: wrap; font-size: 21px; padding: 2px 4px 6px; }
.h05-nota { margin: 2px 8px 6px; font: 600 13.5px/1.35 Geist, Inter, sans-serif; color: #B6BBC5; text-align: center; }
`;

const fmt = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace("-", "−");
const texN = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", "{,}"));
const texP = (v) => (v < 0 ? `(${texN(v)})` : texN(v));

export default function H05Pendiente({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h05-pendiente";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(RECTAS.length, terminar);
  const r = RECTAS[ronda.paso];
  const [xs, setXs] = useState({ A: RECTAS[0].A, B: RECTAS[0].B });

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "papel-milimetrado", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "escalera", alto: 92 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La pendiente es cuánto sube y por cada 1 que avanza x: m = subida / avance, entre dos puntos de la recta."
        reto="Calcula la pendiente de cada recta." />
    );
  }
  const y = (x) => Math.round((r.m * x + r.b) * 1000) / 1000;
  const [x1, x2] = [Math.min(xs.A, xs.B), Math.max(xs.A, xs.B)];
  const sub = y(x2) - y(x1); const av = x2 - x1;
  const [v0, v1] = r.vista ?? [-6, 6];
  function mover(cual, p) {
    const [a0, a1] = r.vista ?? [-6, 6];
    const x = Math.max(a0, Math.min(a1, Math.round(p.x / r.paso) * r.paso));
    const otro = cual === "A" ? xs.B : xs.A;
    if (x === otro || y(x) < a0 || y(x) > a1) return;
    setXs((s) => ({ ...s, [cual]: x }));
  }
  function seguir() { const n = RECTAS[ronda.paso + 1]; if (n) setXs({ A: n.A, B: n.B }); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={RECTAS.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Recta {ronda.paso + 1} · {r.titulo} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
      <div className="of-cae" key={r.id}>
        <Pizarra x={[v0, v1]} y={[v0, v1]} igual marcas={1} titulo={`Recta con pendiente; puntos en x = ${x1} y x = ${x2}`}
          rectas={[{ m: r.m, b: r.b, color: "s", ancho: 3 }]}
          segmentos={[
            { x1, y1: y(x1), x2, y2: y(x1), color: "e", rotulo: `avance ${fmt(av)}`, dy: y(x2) > y(x1) ? 16 : -8 },
            ...(sub !== 0 ? [{ x1: x2, y1: y(x1), x2, y2: y(x2), color: "s", guion: true, rotulo: `subida ${fmt(sub)}`, dx: x2 > v1 - 4 ? -44 : 44, dy: 4 }] : []),
          ]}
          puntos={["A", "B"].map((k) => ({ id: k, x: xs[k], y: y(xs[k]), color: "p", etiqueta: `(${fmt(xs[k])}, ${fmt(y(xs[k]))})`, dx: xs[k] === x1 ? -58 : 10, dy: xs[k] === x1 ? -10 : -12 }))}
          arrastrables={r.mueve && !ronda.resuelto ? ["A", "B"] : []} onMover={mover}>
          <div className="h05-frac" aria-live="polite">
            <Formula tex={`m = \\dfrac{\\textcolor{#B9A4FF}{${texN(y(x2))} - ${texP(y(x1))}}}{\\textcolor{#4FC9E0}{${x2} - ${texP(x1)}}} = \\dfrac{\\textcolor{#B9A4FF}{${texN(sub)}}}{\\textcolor{#4FC9E0}{${av}}}`} />
          </div>
          <p className="h05-nota">{r.nota}</p>
        </Pizarra>
      </div>
      {!ronda.resuelto && (
        <>
          <h2 className="of-consigna">¿Cuál es la pendiente m?</h2>
          <PreguntaNumero key={r.id} pedida={r.pedida} tipicos={r.tipicos} retroBien={r.bien} etiqueta="La pendiente m"
            onResuelta={({ ok, respuesta }) => ronda.anotar(r.id, ok, respuesta)} onFallo={() => onFallo?.({ item: r.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{r.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
