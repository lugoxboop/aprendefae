/*
 * pc-ea-h04 · SUMA Y RESTA LOS PRESUPUESTOS (Gen) — A5. Medio.
 *
 * Ingenio: las fórmulas se escriben en COLUMNAS ALINEADAS por término (el
 * formato del Aprender A5; no hay «fichas negativas», plan §1). Sumar: cada
 * columna se suma sola. Restar: el signo menos SE MUEVE a cada término de la
 * fila de abajo (cada signo se voltea, uno por uno). Ejemplo que se retira
 * (M4): en r2 el analista toca «Repartir el menos» y lo ve; en r3 y r4 lo hace
 * él y la animación solo confirma. Revisor por equivalencia y forma (sin
 * paréntesis, reducido).
 * Respaldo: efecto del ejemplo resuelto con retirada gradual (Renkl y
 * Atkinson, 2003); alineación espacial (contigüidad, Mayer).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { COLOR, CSS_OF, Ilustrado, Portada, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";

/* filas: coeficientes por columna. cols: [tex de la parte literal, clase de color] */
export const ITEMS = [
  { id: "r1", op: "+", titulo: "Una misión: viáticos + transporte", cols: [["d", "pos"], ["p", "neg"], ["", "den"]],
    a: { nombre: "Viáticos", c: [9, 12, 30] }, b: { nombre: "Transporte", c: [7, 5, 18] }, guia: false,
    pregunta: "¿Cuál es la fórmula del costo total?", pedida: "16d+17p+48", teclas: ["d", "p", "+", "−", "⌫"],
    retro: "Columna por columna: 16d + 17p + 48.", tipicos: [{ resp: "16d+17p", retro: "Falta la columna de los fijos: 30 + 18." }, { resp: "33dp+48", retro: "d y p no son semejantes: cada columna va aparte." }] },
  { id: "r2", op: "−", titulo: "Dos proveedores cotizan la misma misión", cols: [["d", "pos"], ["p", "neg"], ["", "den"]],
    a: { nombre: "Proveedor A", c: [9, 12, 30] }, b: { nombre: "Proveedor B", c: [7, 5, 18] }, guia: true,
    pregunta: "¿Cuánto más cobra A que B?", pedida: "2d+7p+12", teclas: ["d", "p", "+", "−", "⌫"],
    retro: "A − B = 2d + 7p + 12: el menos llegó a los tres términos.", tipicos: [{ resp: "2d+17p+48", retro: "Solo restaste el primer término: el menos va a 5p y a 18." }, { resp: "2d+7p+48", retro: "El 18 también se resta: 30 − 18." }] },
  { id: "r3", op: "−", titulo: "La hoja de cálculo de Teo", cols: [["x^2", "neg"], ["x", "pos"], ["", "den"]],
    a: { nombre: "Fórmula A", c: [4, -3, 5] }, b: { nombre: "Fórmula B", c: [1, 2, -7] }, guia: false,
    pregunta: "Escribe A − B, ya reducida.", pedida: "3x^2-5x+12", teclas: ["x", "²", "+", "−", "⌫"],
    retro: "3x² − 5x + 12: −2x se suma a −3x y −(−7) es +7.", tipicos: [{ resp: "3x^2-x-2", retro: "Solo cambiaste el primer signo: el menos va a cada término." }, { resp: "3x^2-5x-2", retro: "El −7 también cambia: −(−7) = +7." }, { resp: "3x^2-x+12", retro: "−3x − 2x = −5x: el 2x también cambia de signo." }] },
  { id: "r4", op: "−", titulo: "La hoja de cálculo de Teo", cols: [["x^2", "neg"], ["x", "pos"], ["", "den"]],
    a: { nombre: "Fórmula A", c: [2, 1, -6] }, b: { nombre: "Fórmula B", c: [-1, 4, -6] }, guia: false,
    pregunta: "Escribe A − B, ya reducida.", pedida: "3x^2-3x", teclas: ["x", "²", "+", "−", "⌫"],
    retro: "3x² − 3x: −(−x²) suma y los −6 se cancelan.", tipicos: [{ resp: "3x^2+5x-12", retro: "Solo cambiaste el primer signo: 4x y −6 también cambian." }, { resp: "3x^2-3x-12", retro: "−6 − (−6) = 0: las constantes se cancelan." }, { resp: "x^2-3x", retro: "2x² − (−x²) = 2x² + x² = 3x²." }] },
];

const COLORES = { pos: COLOR.pos, neg: COLOR.neg, den: COLOR.den };
const termTex = (c, lit, primero) => {
  if (c === 0) return "0";
  const s = c < 0 ? "-" : primero ? "" : "+";
  const n = Math.abs(c);
  return `${s}${lit && n === 1 ? "" : n}${lit}`;
};
const CSS = `
.h04-tabla { display: grid; grid-template-columns: 78px repeat(3, minmax(0,1fr)); gap: 0; padding: 8px 8px 10px; border-radius: 12px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35); font-size: 19px; }
.h04-tabla .katex { color: #121418; }
.h04-tabla > span { display: flex; align-items: center; justify-content: center; min-height: 42px; border-bottom: 1px solid #dfe6f2; }
.h04-tabla > .h04-nom { justify-content: flex-start; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #565C66; padding-right: 4px; }
.h04-cab { font: 700 12px/1 "Geist Mono", monospace; letter-spacing: .06em; border-bottom: 3px solid !important; min-height: 26px !important; }
.h04-raya { grid-column: 1 / -1; height: 0; border-top: 2.5px solid #121418; margin: 2px 0; min-height: 0 !important; border-bottom: none !important; }
.h04-flip { display: inline-flex !important; flex-direction: column; line-height: 1.05; animation: h04-flip 520ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes h04-flip { 0% { transform: rotateX(0); } 50% { transform: rotateX(90deg); } 100% { transform: rotateX(0); } }
.h04-tachado { text-decoration: line-through; text-decoration-color: #c2410c; opacity: .55; font-size: 12px; }
@media (prefers-reduced-motion: reduce) { .h04-flip { animation: none; } }
`;

export default function H04RestaPresupuestos({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-ea-h04-resta-presupuestos";
  const [repartido, setRepartido] = useState(false);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="fajo-formularios" alto={84} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="sumadora" alto={84} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="Llegan cotizaciones en fórmulas (cientos de miles, cifras inventadas). Para compararlas, se escriben en columnas: cada término bajo su semejante."
        reto="Suma o resta las fórmulas, columna por columna." />
    );
  }

  const it = ITEMS[ronda.paso];
  const resta = it.op === "−";
  const volteado = resta && (repartido || ronda.resuelto);
  const verB = volteado ? it.b.c.map((c) => -c) : it.b.c;
  const listo = !it.guia || repartido;
  function seguir() { setRepartido(false); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Teo tamano={110} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{resta ? "Resta: lo de abajo cambia de signo." : "Suma: columna por columna."}</p>
        </div>
      </div>
      <div className="h04-tabla" key={it.id} role="table" aria-label={`${it.a.nombre} ${it.op} ${it.b.nombre}, en columnas`}>
        <span className="h04-nom" />
        {it.cols.map(([lit, c]) => <span key={lit || "1"} className="h04-cab" style={{ color: "#121418", borderColor: COLORES[c] }}>{lit ? <Formula tex={lit} /> : "FIJO"}</span>)}
        <span className="h04-nom">{it.a.nombre}</span>
        {it.a.c.map((c, k) => <span key={k}><Formula tex={termTex(c, it.cols[k][0], k === 0)} /></span>)}
        <span className="h04-nom"><b style={{ fontSize: 20, color: "#121418", marginRight: 4 }}>{volteado ? "+" : it.op}</b>{it.b.nombre}</span>
        {verB.map((c, k) => (
          <span key={k + String(volteado)} className={volteado ? "h04-flip" : undefined} style={{ animationDelay: `${k * 180}ms` }}>
            {volteado && <span className="h04-tachado" aria-hidden="true"><Formula tex={termTex(it.b.c[k], it.cols[k][0], false)} /></span>}
            <Formula tex={termTex(c, it.cols[k][0], k === 0 && !volteado)} />
          </span>
        ))}
        <span className="h04-raya" />
        <span className="h04-nom">{resta ? "A − B" : "Total"}</span>
        {it.a.c.map((c, k) => <span key={k}>{ronda.resuelto ? <span className="of-cae"><Formula tex={termTex(c + (resta ? -it.b.c[k] : it.b.c[k]), it.cols[k][0], k === 0)} /></span> : <span className="ea-hueco" style={{ minWidth: 34, height: 28 }}>?</span>}</span>)}
      </div>
      {!listo ? (
        <>
          <h2 className="of-consigna">Primero: el menos de afuera cambia cada signo de abajo.</h2>
          <button type="button" className="of-boton of-boton--primario" data-repartir onClick={() => setRepartido(true)}>Cambiar los signos</button>
        </>
      ) : (
        <>
          {it.guia && <p className="of-caso">Cada término de abajo cambió de signo. Ahora es una suma, columna por columna.</p>}
          <h2 className="of-consigna">{it.pregunta}</h2>
          <PreguntaExpresion key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.retro} teclas={it.teclas} etiqueta="Fórmula resultado"
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
