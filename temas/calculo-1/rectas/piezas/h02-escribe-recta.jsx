/*
 * c1-rec-h02 · ESCRIBE LA RECTA DEL PRESUPUESTO (Gen) — R3 punto-pendiente y R4
 * pendiente-intersección, horizontales y verticales. Medio, 25 FP.
 *
 * Ingenio: Teo dicta, en una frase, cómo cambia el presupuesto de un programa (cifras de
 * ejemplo). Los datos aparecen como puntos ámbar en el plano. El analista ESCRIBE la
 * ecuación (cualquier forma equivalente: el revisor de rectas de Cálculo 1). Cada intento se
 * DIBUJA a guiones coral sobre los datos, y el gato prueba el dato en la ecuación escrita:
 * «con x = 2 tu recta da 15; el dato es 9». Así se ve dónde falla (la señal de E-R2 del plan:
 * reemplazar el punto). La buena queda en violeta y pasa por todos los puntos.
 * Errores del plan: E-R2 (signo dentro del paréntesis) en q2 y q3; cruzar m y b en q1; tomar
 * el valor de otro año como b en q2–q4; E-R1 en q4; vertical por horizontal (E-R4) en q5–q6;
 * x = 2023 en vez de x = 3 (R1) en q6.
 * Progresión: valor inicial + tasa → punto y tasa → punto y tasa que baja → dos puntos →
 * horizontal → vertical.
 * Respaldo: retroalimentación que muestra la consecuencia del error, no solo «mal» (Hattie y
 * Timperley, 2007); dos representaciones enlazadas, ecuación y gráfica (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1R, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Gato, Ilustrado, PAPEL, Pizarra, Portada, PreguntaRecta, Progreso, Teo, useRonda } from "./comun-hacer.jsx";

export const RECTAS = [
  { id: "q1", titulo: "Fondo de becas", frase: "En 2020 tenía 5 mil millones y crece 2 por año.", m: 2, b: 5, datos: [[0, 5]], prueba: [0, 5], y: [0, 18],
    tipicos: [{ m: 5, b: 2, retro: "Cruzaste: 2 es lo que crece (m); 5, el inicio (b)." }, { m: 2, b: 0, retro: "Falta el inicio: en x = 0 vale 5, b = 5." }],
    bien: "y = 2x + 5: arranca en 5 y sube 2 por año." },
  { id: "q2", titulo: "Bibliotecas", frase: "En 2022 tenía 9 mil millones y crece 3 por año.", m: 3, b: 3, datos: [[2, 9]], prueba: [2, 9], y: [0, 24],
    tipicos: [{ m: 3, b: 15, retro: "Signos: con x = 2 debe dar 9. Va (x − 2)." }, { m: 3, b: 9, retro: "9 es el valor en x = 2, no en x = 0." }, { m: 9, retro: "9 es un valor, no la tasa: m = 3." }],
    bien: "y − 9 = 3(x − 2), o sea y = 3x + 3." },
  { id: "q3", titulo: "Subsidio de transporte", frase: "En 2021 tenía 10 mil millones y baja 2 por año.", m: -2, b: 12, datos: [[1, 10]], prueba: [1, 10], y: [0, 14],
    tipicos: [{ m: 2, retro: "Baja: la pendiente es negativa, −2." }, { m: -2, b: 10, retro: "10 es el valor en x = 1, no en x = 0." }, { m: -2, b: 8, retro: "Signos: con x = 1 debe dar 10. Va (x − 1)." }],
    bien: "y − 10 = −2(x − 1), o sea y = −2x + 12." },
  { id: "q4", titulo: "Museos", frase: "En 2021 tenía 7 mil millones; en 2024, 13.", m: 2, b: 5, datos: [[1, 7], [4, 13]], prueba: [4, 13], y: [0, 16],
    tipicos: [{ m: 0.5, retro: "Al revés: m = Δy/Δx = 6/3 = 2." }, { m: 6, retro: "6 es Δy; falta dividir entre Δx = 3." }, { m: 2, b: 7, retro: "7 es en x = 1. Usa un punto: y − 7 = 2(x − 1)." }],
    bien: "m = 6/3 = 2 y pasa por (1, 7): y = 2x + 5." },
  { id: "q5", titulo: "Archivo nacional", frase: "Presupuesto congelado: 8 mil millones todos los años.", m: 0, b: 8, datos: [[0, 8], [3, 8], [5, 8]], prueba: [3, 8], y: [0, 12],
    tipicos: [{ vertical: 8, retro: "x = 8 es vertical: sería un solo año, el 2028." }, { m: 8, retro: "No crece: la pendiente es 0, no 8." }],
    bien: "No cambia: m = 0. La recta es y = 8, horizontal." },
  { id: "q6", titulo: "El año de la reforma", frase: "Teo traza la línea del año 2023, de abajo arriba, en todo el plano.", vertical: 3, datos: [[3, 2], [3, 9]], prueba: null, y: [0, 12],
    tipicos: [{ m: 0, b: 3, retro: "y = 3 es horizontal. La línea del año va de pie." }, { vertical: 2023, retro: "x cuenta años desde 2020: 2023 es x = 3." }],
    bien: "Todos sus puntos tienen x = 3: la recta es x = 3, vertical." },
];

const CSS = `
.h02r-gato { display: grid; grid-template-columns: auto 1fr; gap: 8px; align-items: center; margin: 6px 0 0; padding: 6px 10px; border-radius: 12px; background: #1B1E24; border: 1.5px dashed #3A3F49; }
.h02r-gato[data-ok="1"] { border-style: solid; border-color: #4FC2B2; }
.h02r-gato[data-ok="0"] { border-color: #F28B6A; }
.h02r-gato p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;

const n = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace("-", "−");

export default function H02EscribeRecta({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-rec-h02-escribe-recta";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(RECTAS.length, terminar);
  const r = RECTAS[ronda.paso];
  const [intento, setIntento] = useState(undefined);
  const [fallos, setFallos] = useState(0);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1R + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "calendario-pared", alto: 88 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "bolsa-dinero", alto: 84 }} alto={214} />}
        papel={PAPEL}
        contexto="Teo dicta cómo cambia el presupuesto de cada programa (cifras de ejemplo). x son años desde 2020; y, miles de millones."
        reto="Escribe la ecuación de cada recta." />
    );
  }

  function seguir() { setIntento(undefined); setFallos(0); ronda.seguir(); }
  const correcta = r.vertical != null ? { vertical: r.vertical, color: "s", ancho: 3.5 } : { m: r.m, b: r.b, color: "s", ancho: 3.5 };
  const rectas = ronda.resuelto ? [correcta] : intento ? [{ m: intento.m, b: intento.b, color: "#F28B6A", guion: true, ancho: 3 }] : [];
  const da = intento && r.prueba ? intento.m * r.prueba[0] + intento.b : null;
  const gatoOk = da != null && Math.abs(da - r.prueba[1]) < 1e-7;

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={RECTAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "calendario-pared", alto: 66, abajo: 24 }} alto={128} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Programa {ronda.paso + 1} · {r.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Presupuesto (cifras de ejemplo).</p>
        </div>
      </Escena>
      <div className="c1r-dato of-cae" key={r.id}>
        <Ilustrado id="libro-contable" alto={50} />
        <p className="c1r-frase">{r.frase}</p>
      </div>
      <Pizarra x={[0, 6]} y={r.y} alto={260} rotuloX="x años" rotuloY="y" marcasY={r.y[1] > 14 ? 2 : 1}
        titulo={`Datos: ${r.datos.map(([a, b]) => `(${a}, ${b})`).join(", ")}${ronda.resuelto ? "; la recta correcta pasa por todos" : intento ? "; tu intento dibujado a guiones" : ""}`}
        puntos={r.datos.map(([a, b], k) => ({ id: "d" + k, x: a, y: b, color: "k", etiqueta: `(${a}, ${b})` }))}
        rectas={rectas}
        leyenda={[{ texto: "datos", color: "#F2C14E" }, ronda.resuelto ? { texto: "la recta", color: "#B9A4FF" } : { texto: "tu intento", color: "#F28B6A", guion: true }]} />
      {intento && r.prueba && !ronda.resuelto && (
        <div className="h02r-gato of-cae" data-ok={gatoOk ? "1" : "0"} data-gato key={`${intento.m}-${intento.b}`}>
          <Gato tamano={54} animo={gatoOk ? "feliz" : "quieta"} />
          <p>Con x = {r.prueba[0]} tu recta da {n(da)}; el dato es {r.prueba[1]}. {gatoOk ? "✓" : "✗"}</p>
        </div>
      )}
      {ronda.resuelto && (
        <div className="h02r-gato of-cae" data-ok="1" data-gato>
          <Gato tamano={54} animo="feliz" />
          <p>{r.vertical != null ? "Cualquier punto con x = 3 está en la recta. ✓" : <>Pasa por {r.datos.map(([a, b]) => `(${a}, ${b})`).join(" y ")}. ✓</>}</p>
        </div>
      )}
      <h2 className="of-consigna">Escribe la ecuación de esta recta.</h2>
      <PreguntaRecta key={"q" + r.id} m={r.m ?? null} b={r.b ?? null} vertical={r.vertical ?? null} tipicos={r.tipicos} retroBien={r.bien}
        mostrar={r.vertical != null ? `x = ${r.vertical}` : r.m === 0 ? `y = ${r.b}` : `y = ${r.m}x + ${r.b}`.replace("+ -", "- ")}
        onIntento={(i) => setIntento(i)}
        onResuelta={({ ok, respuesta }) => ronda.anotar(r.id, ok && fallos === 0, respuesta)}
        onFallo={() => { setFallos((f) => f + 1); onFallo?.({ item: r.id }); }} />
      {ronda.resuelto && <p className="of-texto" style={{ textAlign: "center", fontSize: 19 }} aria-hidden="true"><Formula tex={r.vertical != null ? `x = ${r.vertical}` : `y = ${r.m === 0 ? "" : r.m === 1 ? "x" : `${r.m}x`}${r.m === 0 ? r.b : r.b ? ` ${r.b > 0 ? "+" : "-"} ${Math.abs(r.b)}` : ""}`} /></p>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
