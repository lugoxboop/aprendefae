/*
 * pc-pr-h07 · LAS TRES PREGUNTAS DEL PORCENTAJE (Gen) — P8: p % = p/100; el p % de A,
 * qué % es B de A, B es el p % de cuánto. Fácil.
 *
 * Ingenio: el presupuesto de la delegación en una BARRA DE 100 (10 cintas de 10 %). Arriba,
 * la escala en %; abajo, la cantidad. Las tres preguntas son la MISMA proporción
 * p/100 = B/A; solo cambia dónde está el «?» (en la barra y en la fórmula, igual). Al
 * acertar, la barra se llena hasta p % y el «?» se vuelve número. Progresión: q1 el p %
 * de A (IVA real de 19 %); q2 qué % es; q3 B es el p % de cuánto (E-confundir la base);
 * q4 otra vez la base, con dinero; q5 el p % de A con decimal.
 * Respaldo: barra de cintas de 100 (Ng y Lee, 2009); una sola relación para tres
 * preguntas (plan P8; reduce carga, Sweller, 1988).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Escena, Hoja, PAPEL, Portada, PreguntaNumero, Progreso, Teo, useRonda } from "./comun/delegacion.jsx";

export const ITEMS = [
  { id: "q1", falta: "B", titulo: "El IVA del hotel", objeto: "factura", p: 19, B: 38, A: 200, unidad: "mil pesos",
    caso: "La noche de hotel vale 200 mil pesos antes de IVA. El IVA en Colombia es 19 %.",
    pregunta: "¿Cuánto es el IVA, en miles de pesos?",
    tipicos: [{ resp: "3800", retro: "Falta dividir entre 100: 19 % es 19/100." }, { resp: "219", retro: "Ese es el total con IVA; piden solo el IVA." }],
    bien: "19/100 · 200 = 38 mil pesos." },
  { id: "q2", falta: "p", titulo: "Delegados que hablan francés", objeto: "credencial", p: 25, B: 45, A: 180, unidad: "delegados",
    caso: "De los 180 delegados, 45 hablan francés.",
    pregunta: "¿Qué porcentaje de los delegados habla francés?",
    tipicos: [{ resp: "4", retro: "Al revés: la parte va arriba, 45 ÷ 180." }, { resp: "0,25", retro: "Esa es la fracción; en porcentaje se multiplica por 100." }, { resp: "1/4", retro: "Esa es la fracción; en porcentaje se multiplica por 100." }],
    bien: "45 ÷ 180 = 0,25, es decir 25 %." },
  { id: "q3", falta: "A", titulo: "Delegados con visa", objeto: "pantalla-salidas", p: 15, B: 30, A: 200, unidad: "delegados",
    caso: "30 delegados ya tienen visa. Son el 15 % de toda la delegación.",
    pregunta: "¿Cuántos delegados hay en total?",
    tipicos: [{ resp: "4,5", retro: "Ese es el 15 % de 30. Aquí 30 es la parte: el 15 % del todo." }, { resp: "9/2", retro: "Ese es el 15 % de 30. Aquí 30 es la parte: el 15 % del todo." }, { resp: "45", retro: "Sumaste 15; el 15 % del todo vale 30." }],
    bien: "Si 15 % son 30, 1 % son 2 y 100 % son 200." },
  { id: "q4", falta: "A", titulo: "El anticipo del viático", objeto: "bolsa-dinero", p: 30, B: 54, A: 180, unidad: "dólares",
    caso: "Cada delegado recibió 54 dólares de anticipo: el 30 % de su viático.",
    pregunta: "¿De cuántos dólares es el viático completo?",
    tipicos: [{ resp: "16,2", retro: "Ese es el 30 % de 54. Aquí 54 es la parte: el 30 %." }, { resp: "81/5", retro: "Ese es el 30 % de 54. Aquí 54 es la parte: el 30 %." }, { resp: "84", retro: "Sumaste 30; el 30 % vale 54." }],
    bien: "54 ÷ 0,30 = 180 dólares." },
  { id: "q5", falta: "B", titulo: "La propina del restaurante", objeto: "comandera", p: 12.5, B: 8, A: 64, unidad: "dólares",
    caso: "La cena de la delegación costó 64 dólares. La propina es el 12,5 %.",
    pregunta: "¿Cuántos dólares es la propina?",
    tipicos: [{ resp: "800", retro: "Falta dividir entre 100: 12,5 % es 0,125." }, { resp: "512/5", retro: "Al revés: 12,5 × 64 ÷ 100." }],
    bien: "0,125 · 64 = 8 dólares." },
];

const coma = (v) => String(v).replace(".", ",");

function BarraCien({ it, lleno }) {
  const W = 340, x0 = 14, x1 = W - 14, ancho = x1 - x0;
  const X = (pct) => x0 + (pct / 100) * ancho;
  const pFill = lleno ? it.p : it.falta === "p" ? 0 : it.p;
  const ver = (k) => (lleno || it.falta !== k ? null : "?");
  return (
    <svg viewBox={`0 0 ${W} 132`} role="img" aria-label={`Barra de 100: ${ver("p") ?? coma(it.p)} % es ${ver("B") ?? it.B} de ${ver("A") ?? it.A} ${it.unidad}`} style={{ display: "block", width: "100%", height: "auto" }}>
      {[0, 50, 100].map((v) => (
        <text key={"t" + v} x={X(v)} y="16" textAnchor={v === 0 ? "start" : v === 100 ? "end" : "middle"} fill="#565C66" style={{ font: "600 16px Geist Mono, monospace" }}>{v}{v === 100 ? "\u00a0%" : ""}</text>
      ))}
      <rect x={x0} y="26" width={ancho} height="44" rx="6" fill="#fffaf0" stroke="#0b7d93" strokeWidth="2.5" />
      <rect x={x0} y="26" width={(pFill / 100) * ancho} height="44" rx="6" fill={PAPEL.b} style={{ transition: "width 700ms cubic-bezier(.3,.9,.4,1)" }} />
      <rect x={x0} y="26" width={(pFill / 100) * ancho} height="44" rx="6" fill="url(#h07-rayas)" style={{ transition: "width 700ms cubic-bezier(.3,.9,.4,1)" }} />
      <defs><pattern id="h07-rayas" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="9" fill="rgba(13,18,32,.25)" /></pattern></defs>
      {Array.from({ length: 9 }, (_, k) => <line key={"l" + k} x1={X((k + 1) * 10)} y1="26" x2={X((k + 1) * 10)} y2="70" stroke="#0b7d93" strokeOpacity=".45" strokeWidth="1.2" />)}
      {/* la parte B, bajo el borde del relleno */}
      <line x1={x0} y1="80" x2={X(it.falta === "p" && !lleno ? 50 : it.p)} y2="80" stroke="#6b4fd8" strokeWidth="2.5" strokeDasharray={it.falta === "p" && !lleno ? "2 6" : undefined} style={{ transition: "all 700ms" }} />
      <text x={Math.max((x0 + X(it.falta === "p" && !lleno ? 50 : it.p)) / 2, x0 + 2 + (`parte: ${ver("B") ?? it.B}`.length * 9.6) / 2)} y="97" textAnchor="middle" fill="#6b4fd8" style={{ font: "700 16px Geist Mono, monospace" }}>parte: {ver("B") ?? it.B}</text>
      <line x1={x0} y1="108" x2={x1} y2="108" stroke="#0b7d93" strokeWidth="2.5" />
      <text x={(x0 + x1) / 2} y="126" textAnchor="middle" fill="#0b7d93" style={{ font: "700 16px Geist Mono, monospace" }}>todo (100 %): {ver("A") ?? it.A}</text>
      {(lleno || it.falta !== "p") && <text x={Math.max(X(it.p) - 4, x0 + 64)} y="54" textAnchor="end" fill="#0d1220" style={{ font: "800 16px Geist Mono, monospace" }}>{coma(it.p)} %</text>}
      {!lleno && it.falta === "p" && <text x={X(50)} y="54" textAnchor="middle" fill="#6b4fd8" style={{ font: "800 16px Geist Mono, monospace" }}>? %</text>}
    </svg>
  );
}

export default function H07TresPreguntas({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-pr-h07-tres-preguntas";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "factura", alto: 86 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "bolsa-dinero", alto: 84 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="Teo lleva el presupuesto en porcentajes. Un porcentaje es una razón con denominador 100: el 19 % de algo es 19 de cada 100."
        reto="Encuentra el dato que falta en la barra de 100." />
    );
  }

  const it = ITEMS[ronda.paso];
  const r = ronda.resuelto;
  const q = (k, v) => (it.falta === k && !r ? "\\color{#6b4fd8}{?}" : v);
  const pedida = it.falta === "p" ? it.p : it.falta === "B" ? it.B : it.A;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena izq={{ id: it.objeto, alto: 74, abajo: 24 }} mascota={<Teo tamano={104} animo={r ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={126} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>{it.id === "q1" ? "IVA real; precio inventado." : "Cifras inventadas."}</p>
        </div>
      </Escena>
      <p className="of-caso" key={it.id}>{it.caso}</p>
      <Hoja rotulo="La barra de 100">
        <BarraCien it={it} lleno={r} />
        <div style={{ textAlign: "center", fontSize: 21, marginTop: 4 }}>
          <Formula tex={`\\frac{${q("p", coma(it.p).replace(",", "{,}"))}}{100} = \\frac{${q("B", it.B)}}{${q("A", it.A)}}`} />
        </div>
      </Hoja>
      {!r && <h2 className="of-consigna">{it.pregunta}</h2>}
      <PreguntaNumero key={"n" + it.id} pedida={pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.pregunta}
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      {it.falta === "p" && !r && <p className="of-texto--2" style={{ margin: 0 }}>Escribe solo el número (sin %).</p>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
