/*
 * c1-int-h05 · ¿QUÉ PRÉSTAMO CONVIENE? (Gen) — I5 comparar opciones con la tasa efectiva. Medio, 25 FP.
 * La ÚNICA A-B-C-D del tema (1 de 5), con componente animado. Va al caso del día y a la sala.
 *
 * Ingenio: el país necesita 100 (miles de millones) prestados por un año. Cada banco atiende en su
 * ventanilla con una oferta (tasa nominal y frecuencia). El analista elige qué préstamo le cuesta
 * MENOS al país. Al responder, arranca LA CARRERA DE UN AÑO: una barra por préstamo crece mes a mes
 * con lo que se debe, y al final cada una muestra su tasa efectiva. Se ve que la nominal engaña:
 * la misma nominal con capitalización más seguida cuesta más (q1), y una nominal más baja puede
 * costar más (q2, q3).
 * Error del plan: E-I4 comparar solo la tasa nominal. Distractores con retro propia: «cuestan lo
 * mismo» (misma nominal) y «depende del monto» (la efectiva no depende de P).
 * Progresión: misma nominal (q1) → nominal más baja pero mensual (q2) → continua contra trimestral
 * (q3) → tres ofertas con diferencias de centésimas (q4).
 * Preguntas claras (orden 9-dic): rol → una situación con todos los datos → una sola pregunta.
 * Respaldo: contraste de casos (Schwartz y Bransford, 1998); la animación muestra el resultado
 * real después de comprometerse con una respuesta (predecir y ver).
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_IC, CSS_OF, CSS_PR, Elige, EscenaM, IlustradoM, PAPEL, Portada, Progreso, Teo, barajar, efectiva, monto, useRonda } from "./comun-hacer.jsx";

const CADA = { 1: "cada año", 2: "cada semestre", 4: "cada trimestre", 12: "cada mes", 365: "cada día", Infinity: "continua" };
const pct = (x) => `${(x * 100).toFixed(2).replace(".", ",")} %`;
const of = (letra, tasa, n) => ({ letra, tasa, n, ef: efectiva(tasa / 100, n) });

export const PREGUNTAS = [
  { id: "q1", ofertas: [of("A", 18, 12), of("B", 18, 1)], correcta: "B",
    caso: "Banco A: 18 % anual capitalizable cada mes. Banco B: 18 % anual capitalizable cada año.",
    retros: { A: "Misma nominal, pero A capitaliza 12 veces: efectiva 19,56 %, más cara.", B: "Bien: B capitaliza una vez; su efectiva es 18 %, la menor.", igual: "La nominal es igual; la efectiva no: A cobra 19,56 %.", monto: "La tasa efectiva no depende de cuánto se pida." } },
  { id: "q2", ofertas: [of("A", 10, 12), of("B", 10.3, 1)], correcta: "B",
    caso: "Banco A: 10 % anual capitalizable cada mes. Banco B: 10,3 % anual capitalizable cada año.",
    retros: { A: "La nominal de A es menor, pero su efectiva es 10,47 %: cuesta más.", B: "Bien: B cobra 10,3 % efectivo; A, 10,47 %.", igual: "No: A cobra 10,47 % efectivo y B, 10,3 %.", monto: "La tasa efectiva no depende de cuánto se pida." } },
  { id: "q3", ofertas: [of("A", 9, Infinity), of("B", 9.4, 4)], correcta: "A",
    caso: "Banco A: 9 % anual con capitalización continua. Banco B: 9,4 % anual capitalizable cada trimestre.",
    retros: { A: "Bien: A cobra e^0,09 − 1 ≈ 9,42 %; B, 9,74 %.", B: "B capitaliza 4 veces sobre 9,4 %: efectiva 9,74 %, más cara.", igual: "No: A cobra 9,42 % efectivo y B, 9,74 %.", monto: "La tasa efectiva no depende de cuánto se pida." } },
  { id: "q4", ofertas: [of("A", 8, 365), of("B", 8.2, 2), of("C", 8.3, 1)], correcta: "C",
    caso: "A: 8 % capitalizable cada día. B: 8,2 % cada semestre. C: 8,3 % cada año. Todas anuales.",
    retros: { A: "Diaria sobre 8 %: efectiva 8,33 %. C cobra 8,30 %.", B: "Semestral sobre 8,2 %: efectiva 8,37 %, la más cara.", C: "Bien: C cobra 8,30 % efectivo, la menor de las tres.", igual: "No: 8,33 %, 8,37 % y 8,30 % efectivos." } },
];

function opcionesDe(p) {
  const base = p.ofertas.map((o) => ({ id: o.letra, texto: `Préstamo ${o.letra}`, retro: p.retros[o.letra] }));
  const extra = [{ id: "igual", texto: "Cuestan lo mismo", retro: p.retros.igual }];
  if (p.ofertas.length === 2) extra.push({ id: "monto", texto: "Depende del monto", retro: p.retros.monto });
  return barajar([...base, ...extra]);
}

/* La carrera de un año: barras que crecen mes a mes con lo que se debe. */
function Carrera({ ofertas, correcta }) {
  const [mes, setMes] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setMes(12); return undefined; }
    let m = 0; const id = setInterval(() => { m += 1; setMes(m); if (m >= 12) clearInterval(id); }, 110);
    return () => clearInterval(id);
  }, []);
  const max = Math.max(...ofertas.map((o) => o.ef));
  return (
    <div className="ic-carrera of-cae" role="img" aria-label={`Tras un año: ${ofertas.map((o) => `${o.letra} ${pct(o.ef)}`).join(", ")}`}>
      <p className="of-rotulo">La carrera de un año · mes {mes} de 12</p>
      {ofertas.map((o) => {
        const interes = monto(100, o.tasa / 100, o.n, mes / 12) - 100;
        return (
          <div key={o.letra} className="ic-carril" data-gana={o.letra === correcta ? "1" : undefined}>
            <b>{o.letra}</b>
            <div className="ic-pista"><div style={{ width: `${Math.max(2, (interes / (max * 100)) * 100)}%` }} /></div>
            <span>{mes >= 12 ? pct(o.ef) : `+${interes.toFixed(1).replace(".", ",")}`}</span>
          </div>
        );
      })}
      {mes >= 12 && <p className="of-texto" style={{ fontSize: 14, margin: 0 }}>Barra más corta = el país paga menos intereses. {correcta === "igual" ? "" : `Gana ${correcta}.`}</p>}
    </div>
  );
}

const CSS_H05 = `
.ic-ventanillas { display: grid; grid-template-columns: repeat(auto-fit, minmax(92px, 1fr)); gap: 8px; }
.ic-ventanilla { display: grid; justify-items: center; gap: 2px; padding: 8px 6px 10px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 16px rgba(0,0,0,.4); text-align: center; }
.ic-ventanilla p { margin: 0; }
.ic-letra { font: 800 20px/1 "Geist Mono", monospace; }
.ic-tasa { font: 800 22px/1.1 "Geist Mono", monospace; color: #b0277a; }
.ic-tasa small { font: 600 12px/1 Geist, sans-serif; color: #565C66; }
.ic-frec2 { font: 600 12px/1.2 Geist, sans-serif; text-transform: uppercase; letter-spacing: .04em; color: #565C66; }
.ic-carrera { display: grid; gap: 8px; padding: 10px 12px; border-radius: 14px; background: #141a26; border: 1.5px solid #2c3a55; }
.ic-carrera p { margin: 0; }
.ic-carril { display: grid; grid-template-columns: 22px 1fr 82px; gap: 8px; align-items: center; }
.ic-carril b { font: 800 18px/1 "Geist Mono", monospace; color: #F4F5F7; }
.ic-carril span { font: 700 15px/1 "Geist Mono", monospace; text-align: right; color: #F4F5F7; }
.ic-pista { height: 18px; border-radius: 9px; background: #232a38; overflow: hidden; }
.ic-pista div { height: 100%; border-radius: 9px; background: #B9A4FF; transition: width 110ms linear; }
.ic-carril[data-gana="1"] .ic-pista div { background: repeating-linear-gradient(135deg, #4FC2B2 0 8px, #3aa596 8px 16px); }
.ic-carril[data-gana="1"] b::after { content: " ✓"; color: #4FC2B2; }
@media (prefers-reduced-motion: reduce) { .ic-pista div { transition: none; } }
`;

export default function H05QuePrestamo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-int-h05-que-prestamo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PREGUNTAS.length, terminar);
  const p = PREGUNTAS[ronda.paso];
  const [opciones, setOpciones] = useState(() => opcionesDe(PREGUNTAS[0]));
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_IC + CSS_H05;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<EscenaM izq={{ id: "ventanilla", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "fajo-pesos", alto: 62 }} alto={214} />}
        papel={PAPEL}
        contexto="El país necesita 100 (miles de millones) prestados por un año. Varios bancos ofrecen tasas distintas. Cifras de ejemplo."
        reto="Elige el préstamo que le cuesta menos al país." />
    );
  }

  function resuelta({ ok, eleccion }) { ronda.anotar(p.id, ok, eleccion); }
  function seguir() { const sig = PREGUNTAS[ronda.paso + 1]; if (sig) setOpciones(opcionesDe(sig)); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={PREGUNTAS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={p.id}>
        <Teo tamano={64} animo={listo ? "feliz" : "tranquila"} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Oferta {ronda.paso + 1} de {PREGUNTAS.length} · 100 por un año</p>
          <p className="eo-frase">{p.caso}</p>
        </div>
      </div>
      <div className="ic-ventanillas" aria-hidden="true">
        {p.ofertas.map((o) => (
          <div key={o.letra} className="ic-ventanilla">
            <IlustradoM id="ventanilla" alto={p.ofertas.length > 2 ? 50 : 64} />
            <p className="ic-letra">{o.letra}</p>
            <p className="ic-tasa">{String(o.tasa).replace(".", ",")} %<small> anual</small></p>
            <p className="ic-frec2">{o.n === Infinity ? "capitalización continua" : `capitaliza ${CADA[o.n]}`}</p>
          </div>
        ))}
      </div>
      {!listo && <h2 className="of-consigna">¿Qué préstamo le cuesta menos al país?</h2>}
      <Elige key={p.id + "e"} opciones={opciones} correcta={p.correcta} onResuelta={resuelta} onFallo={(o) => onFallo?.({ item: p.id, eleccion: o })} etiqueta="Préstamos" />
      {listo && <Carrera key={p.id + "c"} ofertas={p.ofertas} correcta={p.correcta} />}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
