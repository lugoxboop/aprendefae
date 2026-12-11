/*
 * pc-fl-h10 · LA PERPENDICULAR POR EL PUNTO (Gen) — L11 recta paralela o perpendicular por
 * un punto. Difícil, 50 FP.
 *
 * Ingenio: en el plano de la sede hay un muro (recta cian) y una puerta (punto ámbar). El
 * coordinador traza la ruta que sale de la puerta paralela o perpendicular al muro. Dos
 * pasos, como el ejemplo que se retira de L11: (1) la pendiente nueva, (2) la ecuación por
 * la puerta (cualquier forma). Cada intento se dibuja a guiones coral; la buena queda en
 * violeta, con la marca de ángulo recto cuando es perpendicular.
 * Errores del plan: usar la pendiente original para la perpendicular (q2), usar el punto
 * (o la b) de la otra recta (q1, q2), −m o 1/m sola (q2, q3), el caso horizontal → vertical
 * (q4).
 * Progresión: paralela → perpendicular con entero → perpendicular desde la forma general
 * → perpendicular a una horizontal (vertical, sin pendiente).
 * Respaldo: ejemplo que se retira (Renkl y Atkinson, 2003): el paso de la pendiente va
 * aparte en q1–q3 y desaparece en q4; autoexplicación en ese paso (plan L11).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Pizarra, Portada, PreguntaNumero, PreguntaRecta, Progreso, RetroOF, Teo, useRonda } from "./comun/rectas.jsx";

export const RUTAS = [
  { id: "q1", tipo: "paralela", muro: { m: 3, b: -2 }, tMuro: "y = 3x - 2", P: [1, 4], m: 3, b: 1, mostrar: "y = 3x + 1",
    tiposM: [{ resp: "-1/3", retro: "Eso sería perpendicular. Paralela: la misma pendiente." }, { resp: "-3", retro: "Paralela no cambia el signo: m = 3." }],
    tiposR: [{ m: 3, b: -2, retro: "Esa es el muro mismo: la ruta debe pasar por (1, 4)." }],
    bienM: "Paralela: misma pendiente, m = 3.", bien: "4 = 3(1) + b, b = 1: y = 3x + 1." },
  { id: "q2", tipo: "perpendicular", muro: { m: 2, b: 1 }, tMuro: "y = 2x + 1", P: [4, 1], m: -0.5, mTexto: "-1/2", b: 3, mostrar: "y = -x/2 + 3",
    tiposM: [{ resp: "-2", retro: "−m no basta: la recíproca de 2 es ½, con signo opuesto." }, { resp: "1/2", retro: "Recíproca sí; falta cambiar el signo: −½." }, { resp: "2", retro: "Esa es la del muro: la perpendicular es −½." }],
    tiposR: [{ m: 2, retro: "Usaste la pendiente del muro: la perpendicular es −½." }, { m: -0.5, b: 1, retro: "Ese b es del muro. Calcula b con (4, 1)." }],
    bienM: "2 · (−½) = −1: m = −½.", bien: "1 = −½(4) + b, b = 3: y = −½x + 3." },
  { id: "q3", tipo: "perpendicular", muro: { m: 1.5, b: -3 }, tMuro: "3x - 2y = 6", P: [3, -1], m: -2 / 3, mTexto: "-2/3", b: 1, mostrar: "y = -2x/3 + 1",
    tiposM: [{ resp: "-3/2", retro: "Solo cambiaste el signo. Despeja: m del muro es 3/2." }, { resp: "2/3", retro: "Recíproca sí; falta el signo opuesto: −2/3." }, { resp: "3", retro: "Despeja y: −2y = −3x + 6, y = 3/2 x − 3." }],
    tiposR: [{ m: -2 / 3, b: -3, retro: "Ese b es del muro. Calcula b con (3, −1)." }, { m: 1.5, retro: "Esa es la pendiente del muro, no la perpendicular." }],
    bienM: "Muro: y = 3/2 x − 3. Perpendicular: −2/3.", bien: "−1 = −⅔(3) + b, b = 1: y = −⅔x + 1." },
  { id: "q4", tipo: "perpendicular", muro: { m: 0, b: 4 }, tMuro: "y = 4", P: [2, -3], vertical: 2, mostrar: "x = 2", sinPaso: true,
    tiposR: [{ m: 0, b: -3, retro: "y = −3 es paralela al muro. La perpendicular es vertical." }],
    bien: "El muro es horizontal: la ruta es vertical por x = 2." },
];

const CSS = `
.h10-ped { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 10px; border-radius: 10px; background: #F6F1E7; color: #1c2a5c; font: 600 15px/1.4 Geist, Inter, sans-serif; }
.h10-ped .katex { color: #1c2a5c; font-size: 1.1em; }
.h10-tag { padding: 2px 8px; border-radius: 6px; background: #1c2a5c; color: #F6F1E7; font: 700 12px/1.3 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .05em; }
`;

const fmt = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace("-", "−");

export default function H10Perpendicular({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h10-perpendicular";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(RUTAS.length, terminar);
  const r = RUTAS[ronda.paso];
  const [paso, setPaso] = useState(0); // 0 pendiente · 1 ecuación
  const [limpio, setLimpio] = useState(true);
  const [suya, setSuya] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "plano-planta", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "puerta-oficina", alto: 96 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="En el plano de la sede, cada ruta sale de una puerta, paralela o perpendicular a un muro. Primero la pendiente; luego la recta por la puerta."
        reto="Traza la ruta que pide Teo." />
    );
  }
  const enPaso = r.sinPaso ? 1 : paso;
  function seguir() { setPaso(0); setLimpio(true); setSuya(null); ronda.seguir(); }
  const rectas = [
    { ...r.muro, color: "e", ancho: 3.5 },
    ...(suya && !suya.ok && !ronda.resuelto ? [{ m: suya.m, b: suya.b, color: "#F28B6A", guion: true, ancho: 2.5 }] : []),
    ...(ronda.resuelto ? [r.vertical != null ? { vertical: r.vertical, color: "s", guion: true } : { m: r.m, b: r.b, color: "s", guion: true }] : []),
  ];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={RUTAS.length} resultados={ronda.resultados} />
      <div className="h10-ped of-cae" key={r.id} data-escena>
        <span className="h10-tag">{r.tipo}</span>
        <span>al muro <Formula tex={r.tMuro} /> por la puerta <Formula tex={`(${r.P[0]}, ${r.P[1]})`} /></span>
      </div>
      <div style={{ marginTop: 8 }}>
        <Pizarra x={[-5, 6]} y={[-5, 6]} igual titulo={`Muro ${r.tMuro} y puerta en (${r.P.join(", ")})`} rectas={rectas}
          puntos={[{ id: "P", x: r.P[0], y: r.P[1], color: "k", etiqueta: "puerta", dx: 10, dy: 16 }]}
          leyenda={[{ texto: "muro", color: "#4FC9E0" }, ...(ronda.resuelto ? [{ texto: "la ruta", color: "#B9A4FF", guion: true }] : suya && !suya.ok ? [{ texto: "tu ruta", color: "#F28B6A", guion: true }] : [])]} />
      </div>
      {!ronda.resuelto && enPaso === 0 && (
        <>
          <h2 className="of-consigna">¿Qué pendiente tiene la ruta?</h2>
          <PreguntaNumero key={"m" + r.id} pedida={r.mTexto ?? r.m} tipicos={r.tiposM} retroBien={r.bienM} etiqueta="Pendiente de la ruta"
            onResuelta={({ ok }) => { if (!ok) setLimpio(false); setTimeout(() => setPaso(1), 700); }} onFallo={() => { setLimpio(false); onFallo?.({ item: r.id }); }} />
        </>
      )}
      {!ronda.resuelto && enPaso === 1 && (
        <>
          {!r.sinPaso && <RetroOF estado="bien">{`${r.bienM} Ahora la recta por (${fmt(r.P[0])}, ${fmt(r.P[1])}).`}</RetroOF>}
          <h2 className="of-consigna">Escribe la ecuación de la ruta.</h2>
          <PreguntaRecta key={"r" + r.id} m={r.m ?? null} b={r.b ?? null} vertical={r.vertical ?? null} tipicos={r.tiposR} retroBien={r.bien} mostrar={r.mostrar} onIntento={setSuya}
            onResuelta={({ ok, respuesta }) => ronda.anotar(r.id, ok && limpio, respuesta)} onFallo={() => onFallo?.({ item: r.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{r.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
