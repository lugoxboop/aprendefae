/*
 * pc-pr-h09 · ¿PUNTOS O POR CIENTO? (Gen) — P10 cambio porcentual y puntos porcentuales.
 * Medio. La ÚNICA pieza del tema con A-B-C-D como mecánica (1 de 12), y animada.
 *
 * Ingenio: la delegación lee los informes de la cumbre (desempleo, inflación, inscritos;
 * cifras inventadas). Dos barras, antes y ahora, crecen en vivo. El coordinador elige
 * cómo se dice bien el cambio. Al responder, entre las barras aparece la llave de la
 * DIFERENCIA (en puntos) y la cuenta del cambio RELATIVO (diferencia ÷ anterior), así se
 * VE que «2 puntos» y «20 %» son dos medidas del mismo salto. Cada distractor es un
 * error del plan con su retro: decir «subió 2 %» (E-P8), dividir entre el valor nuevo,
 * confundir el nivel con el cambio. Opciones al azar en cada intento.
 * Respaldo: contraejemplos (plan P10); visual que muestra la relación (Mayer, 2009).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Hoja, PAPEL, Portada, Progreso, Teo, barajar, useRonda } from "./comun/delegacion.jsx";

export const ITEMS = [
  { id: "a1", titulo: "El desempleo del país sede", objeto: "pantalla-proyeccion", antes: 10, ahora: 12, unidad: "%", caso: "El desempleo del país sede pasó de 10 % a 12 % en un año.",
    pregunta: "¿Cómo lo dice bien el informe?", correcta: "o1",
    opciones: [
      { id: "o1", texto: "Subió 2 puntos porcentuales.", retro: "12 − 10 = 2 puntos porcentuales." },
      { id: "o2", texto: "Subió 2 %.", retro: "Un 2 % de 10 es 0,2: llegaría a 10,2 %, no a 12 %." },
      { id: "o3", texto: "Subió 12 %.", retro: "12 % es el nivel nuevo, no el cambio." },
      { id: "o4", texto: "Subió 20 puntos porcentuales.", retro: "20 es el cambio porcentual; en puntos son 2." }] },
  { id: "a2", titulo: "El mismo desempleo", objeto: "pantalla-proyeccion", antes: 10, ahora: 12, unidad: "%", caso: "El mismo informe: el desempleo pasó de 10 % a 12 %.",
    pregunta: "¿En qué porcentaje subió el desempleo?", correcta: "o1",
    opciones: [
      { id: "o1", texto: "20 %", retro: "(12 − 10) ÷ 10 = 0,2 = 20 %." },
      { id: "o2", texto: "2 %", retro: "2 son los puntos; el cambio porcentual es 2 ÷ 10." },
      { id: "o3", texto: "16,7 %", retro: "Dividiste entre el valor nuevo; se divide entre el anterior." },
      { id: "o4", texto: "12 %", retro: "12 % es el nivel nuevo, no el cambio." }] },
  { id: "a3", titulo: "La inflación", objeto: "termometro-pared", antes: 5, ahora: 4, unidad: "%", caso: "La inflación del país sede bajó de 5 % a 4 %.",
    pregunta: "¿Qué frase del informe es correcta?", correcta: "o1",
    opciones: [
      { id: "o1", texto: "Bajó 1 punto porcentual: un 20 %.", retro: "5 − 4 = 1 punto; 1 ÷ 5 = 20 %." },
      { id: "o2", texto: "Bajó 1 %.", retro: "Bajó 1 punto; en por ciento bajó 20 %." },
      { id: "o3", texto: "Bajó 1 punto porcentual: un 25 %.", retro: "Dividiste entre 4, el nuevo; es 1 ÷ 5 = 20 %." },
      { id: "o4", texto: "Bajó 20 puntos porcentuales.", retro: "20 es el cambio porcentual; en puntos es 1." }] },
  { id: "a4", titulo: "Inscritos a la cumbre", objeto: "fajo-formularios", antes: 40, ahora: 50, unidad: " delegados", caso: "Los delegados inscritos pasaron de 40 a 50.",
    pregunta: "¿Cuál fue el cambio porcentual?", correcta: "o1",
    opciones: [
      { id: "o1", texto: "+25 %", retro: "(50 − 40) ÷ 40 = 0,25 = 25 %." },
      { id: "o2", texto: "+20 %", retro: "Dividiste entre 50, el nuevo; se divide entre 40." },
      { id: "o3", texto: "+10 %", retro: "10 son delegados, no por ciento: falta dividir entre 40." },
      { id: "o4", texto: "+125 %", retro: "50 es el 125 % de 40; el cambio es 25 %." }] },
];

const coma = (v) => String(Math.round(v * 10) / 10).replace(".", ",");

function Barras({ it, ver }) {
  const W = 340, H = 190, base = 160, maxV = Math.max(it.antes, it.ahora) * 1.25;
  const h = (v) => (v / maxV) * (base - 14);
  const xa = 70, xb = 200, bw = 70;
  const dif = it.ahora - it.antes, rel = (dif / it.antes) * 100;
  const yA = base - h(it.antes), yB = base - h(it.ahora);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Antes ${it.antes}${it.unidad}, ahora ${it.ahora}${it.unidad}`} style={{ display: "block", width: "100%", height: "auto" }}>
      <line x1="20" y1={base} x2={W - 10} y2={base} stroke="#565C66" strokeWidth="2" />
      <rect className="h09-barra" x={xa} y={yA} width={bw} height={h(it.antes)} rx="5" fill={PAPEL.a} />
      <rect className="h09-barra" x={xb} y={yB} width={bw} height={h(it.ahora)} rx="5" fill={PAPEL.b} />
      <rect x={xb} y={yB} width={bw} height={h(it.ahora)} rx="5" fill="url(#h09-r)" />
      <defs><pattern id="h09-r" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="9" fill="rgba(13,18,32,.25)" /></pattern></defs>
      <text x={xa + bw / 2} y={yA - 6} textAnchor="middle" fill="#0b7d93" style={{ font: "800 15px Geist Mono, monospace" }}>{it.antes}{it.unidad === "%" ? " %" : ""}</text>
      <text x={xb + bw / 2} y={yB - 6} textAnchor="middle" fill="#6b4fd8" style={{ font: "800 15px Geist Mono, monospace" }}>{it.ahora}{it.unidad === "%" ? " %" : ""}</text>
      <text x={xa + bw / 2} y={base + 18} textAnchor="middle" fill="#565C66" style={{ font: "600 12px Geist, sans-serif" }}>antes</text>
      <text x={xb + bw / 2} y={base + 18} textAnchor="middle" fill="#565C66" style={{ font: "600 12px Geist, sans-serif" }}>ahora</text>
      {ver && (
        <g className="of-cae">
          <line x1={xa + bw} y1={yA} x2={xb + bw + 12} y2={yA} stroke="#121418" strokeDasharray="4 3" />
          <path d={`M${xb + bw + 14} ${yA} v${yB - yA}`} stroke="#9a6b00" strokeWidth="3" />
          <text x={xb + bw + 18} y={(yA + yB) / 2 + 4} fill="#7a5600" style={{ font: "800 12px Geist Mono, monospace" }}>{dif > 0 ? "+" : "−"}{Math.abs(dif)}{it.unidad === "%" ? " pt" : ""}</text>
          <text x={W / 2} y={22} textAnchor="middle" fill="#7a5600" style={{ font: "800 13px Geist Mono, monospace" }}>{`${Math.abs(dif)} ÷ ${it.antes} = ${coma(Math.abs(rel))} %`}</text>
        </g>
      )}
    </svg>
  );
}

export default function H09PuntosOPorciento({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-pr-h09-puntos-o-porciento";
  const [ops] = useState(() => ITEMS.map((it) => barajar(it.opciones)));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "pantalla-proyeccion", alto: 96 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "fajo-formularios", alto: 72 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="La delegación lee los informes de la cumbre. Un cambio se mide en puntos porcentuales (la resta) o como cambio porcentual (la resta ÷ el anterior)."
        reto="Elige cómo se dice bien cada cambio." />
    );
  }

  const it = ITEMS[ronda.paso];
  const r = ronda.resuelto;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{`@keyframes h09-sube { from { transform: scaleY(0); } to { transform: scaleY(1); } } .h09-barra { transform-box: fill-box; transform-origin: bottom; animation: h09-sube 700ms cubic-bezier(.3,.9,.4,1) both; } @media (prefers-reduced-motion: reduce) { .h09-barra { animation: none; } }`}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena izq={{ id: it.objeto, alto: 80, abajo: 24 }} mascota={<Teo tamano={104} animo={r ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={126} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Informe con cifras inventadas.</p>
        </div>
      </Escena>
      <p className="of-caso" key={"c" + it.id}>{it.caso}</p>
      <Hoja rotulo="El informe" key={"h" + it.id}>
        <Barras it={it} ver={r} />
        {r && <div style={{ textAlign: "center", fontSize: 18 }} className="of-cae"><Formula tex={`\\text{cambio \\%} = \\frac{${it.ahora} - ${it.antes}}{${it.antes}}\\cdot 100`} /></div>}
      </Hoja>
      {!r && <h2 className="of-consigna">{it.pregunta}</h2>}
      <Elige key={"e" + it.id} opciones={ops[ronda.paso]} correcta={it.correcta} etiqueta={it.pregunta}
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
