/*
 * pc-po-h06 · DESARROLLA SIN LA TABLA (Gen) — P6 y P7. Medio.
 *
 * Ingenio: microdesafíos encadenados. Antes de calcular, el analista dice QUÉ
 * FORMA tiene el producto (cuadrado de un binomio, suma por diferencia, cubo de
 * un binomio o ninguno) y luego escribe el desarrollo con el atajo. Cuando la
 * forma es el cubo (x + 2)³, el cubo SE DESARMA en sus 8 bloques (1 de x³, 3
 * de x²·2, 3 de x·2², 1 de 2³), exacto porque los lados son positivos; con
 * (x − 1)³ no hay bloques (no hay volumen negativo) y se ven los coeficientes
 * 1, 3, 3, 1 con signos alternos (plan P6, fidelidad).
 * Respaldo: reconocer la estructura antes de operar (P7, comparar formas,
 * Rittle-Johnson y Star, 2007); práctica de recuperación.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { COLOR, CSS_OF, Ilustrado, Portada, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";
import { COL_GRADO } from "./comun/evento.jsx";

const FORMAS = [
  { id: "cuad", txt: "Cuadrado de un binomio" },
  { id: "spd", txt: "Suma por diferencia" },
  { id: "cubo", txt: "Cubo de un binomio" },
  { id: "nada", txt: "Ninguno: se multiplica" },
];
export const ITEMS = [
  { id: "d1", tex: "(x-5)^2", forma: "cuad", titulo: "El piso del stand de café", pedida: "x^2-10x+25", retro: "x² − 10x + 25: a² − 2ab + b².",
    retroForma: { spd: "Suma por diferencia necesita un + y un −. Aquí es (x − 5) dos veces.", cubo: "El exponente es 2, no 3.", nada: "Sí tiene molde: es (x − 5) al cuadrado." },
    tipicos: [{ resp: "x^2-25", retro: "Eso es suma por diferencia. Aquí falta −2 · x · 5 = −10x." }, { resp: "x^2+25", retro: "Falta el término del medio −10x." }, { resp: "x^2-10x-25", retro: "(−5)² = +25." }] },
  { id: "d2", tex: "(3x+2)(3x-2)", forma: "spd", titulo: "El marco de la pancarta", pedida: "9x^2-4", retro: "9x² − 4: (3x)² − 2². Los 6x se cancelan.",
    retroForma: { cuad: "Los dos paréntesis no son iguales: uno suma, otro resta.", cubo: "Son dos factores, no tres.", nada: "Sí tiene molde: mismos términos, uno con + y otro con −." },
    tipicos: [{ resp: "9x^2+4", retro: "2 · (−2) = −4: la resta de cuadrados." }, { resp: "3x^2-4", retro: "(3x)² = 9x²: el 3 también se eleva." }, { resp: "9x^2-12x-4", retro: "6x − 6x = 0: no queda término en x." }] },
  { id: "d3", tex: "(x+2)(x+5)", forma: "nada", titulo: "El tapete de la tarima", pedida: "x^2+7x+10", retro: "x² + 7x + 10: aquí no hay molde, se multiplica.",
    retroForma: { cuad: "Para ser cuadrado, los dos paréntesis tendrían que ser iguales.", spd: "Para suma por diferencia: mismos números, distinto signo.", cubo: "Hay dos factores distintos, no un cubo." },
    tipicos: [{ resp: "x^2+10", retro: "Faltan las casillas cruzadas: 5x + 2x = 7x." }, { resp: "x^2+7x+7", retro: "2 · 5 = 10, no 2 + 5." }] },
  { id: "d4", tex: "(x+2)^3", forma: "cubo", titulo: "Las cajas de material", pedida: "x^3+6x^2+12x+8", retro: "x³ + 6x² + 12x + 8: 1 + 3 + 3 + 1 bloques.", bloques: true,
    retroForma: { cuad: "El exponente es 3: es un cubo, no un cuadrado.", spd: "No hay un + y un −: es (x + 2) tres veces.", nada: "Sí tiene molde: (x + 2) al cubo." },
    tipicos: [{ resp: "x^3+8", retro: "Faltan 6 bloques: 3·x²·2 y 3·x·2²." }, { resp: "x^3+6x+8", retro: "Faltan bloques: 3 · x² · 2 = 6x² y 3 · x · 4 = 12x." }, { resp: "x^3+2x^2+4x+8", retro: "Cada tipo de bloque mediano aparece 3 veces: 6x² y 12x." }] },
  { id: "d5", tex: "(x-1)^3", forma: "cubo", titulo: "El ajuste de las cajas", pedida: "x^3-3x^2+3x-1", retro: "x³ − 3x² + 3x − 1: 1, 3, 3, 1 con signos alternos.", signos: true,
    retroForma: { cuad: "El exponente es 3: es un cubo.", spd: "Es (x − 1) tres veces, no suma por diferencia.", nada: "Sí tiene molde: (x − 1) al cubo." },
    tipicos: [{ resp: "x^3-1", retro: "Faltan −3x² y +3x: el cubo no reparte." }, { resp: "x^3-3x^2-3x-1", retro: "Los signos alternan: −, +, −. (−1)² = +1." }, { resp: "x^3+3x^2+3x+1", retro: "Ese es (x + 1)³: con − los signos alternan." }] },
];

const CSS = `
.h06-hoja { padding: 14px 10px; border-radius: 14px; background: #F6F1E7; color: #121418; font-size: 26px; text-align: center; box-shadow: 0 10px 24px rgba(0,0,0,.35); }
.h06-hoja .katex { color: #121418; }
.h06-formas { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h06-forma { min-height: 52px; padding: 8px; border-radius: 12px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; font: 600 14.5px/1.25 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.h06-forma[data-estado="bien"] { border-color: ${COLOR.bien}; background: rgba(79,194,178,.14); }
.h06-forma[data-estado="mal"] { border-color: ${COLOR.mal}; text-decoration: line-through; opacity: .7; }
.h06-forma:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h06-bloques { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: 6px; padding: 10px 6px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; align-items: end; text-align: center; }
.h06-bloques svg { display: block; margin: 0 auto; overflow: visible; }
.h06-bl { display: grid; gap: 4px; justify-items: center; animation: h06-sale 520ms cubic-bezier(.3,.9,.4,1) both; }
@keyframes h06-sale { from { transform: translateY(-18px) scale(.7); opacity: 0; } to { transform: none; opacity: 1; } }
.h06-bl b { font: 700 13px/1.2 "Geist Mono", monospace; }
.h06-coef { display: flex; justify-content: center; gap: 8px; padding: 12px 8px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; font-size: 18px; flex-wrap: wrap; }
@media (prefers-reduced-motion: reduce) { .h06-bl { animation: none; } }
`;

/* Caja isométrica de w × d × h (px), color por grado. */
function Caja({ w, d, h, color, x = 0, y = 0 }) {
  const k = 0.5;
  const dx = d * 0.87 * k, dy = d * k;
  const top = `M${x},${y} l${w},0 l${dx},${-dy} l${-w},0 z`;
  const front = `M${x},${y} l${w},0 l0,${h} l${-w},0 z`;
  const side = `M${x + w},${y} l${dx},${-dy} l0,${h} l${-dx},${dy} z`;
  return (
    <g stroke="#0d1220" strokeWidth="1.2">
      <path d={front} fill={color} /><path d={top} fill={color} opacity=".75" /><path d={side} fill={color} opacity=".55" />
    </g>
  );
}
const X = 40, B = 16; // x se dibuja de 30 px y el 2 de 12 px (solo para el dibujo; x > 2)
const BLOQUES = [
  { n: 1, dims: [X, X, X], txt: "x³", grado: 3 },
  { n: 3, dims: [X, X, B], txt: "3 · 2x² = 6x²", grado: 2 },
  { n: 3, dims: [X, B, B], txt: "3 · 4x = 12x", grado: 1 },
  { n: 1, dims: [B, B, B], txt: "2³ = 8", grado: 0 },
];
function Bloques({ rotulos }) {
  return (
    <div className="h06-bloques" data-escena role="img" aria-label="El cubo de lado x + 2 desarmado: 1 bloque x³, 3 bloques x²·2, 3 bloques x·2², 1 bloque 2³">
      {BLOQUES.map((b, i) => {
        const [w, d, h] = b.dims;
        const alto = 62, ancho = 70;
        return (
          <div key={i} className="h06-bl" style={{ animationDelay: `${i * 180}ms` }}>
            <svg width={ancho} height={alto + 14} viewBox={`0 ${-14} ${ancho} ${alto + 14}`} aria-hidden="true">
              {Array.from({ length: b.n }, (_, k) => <Caja key={k} w={w} d={d} h={h} color={COL_GRADO(b.grado)} x={4 + k * 5} y={alto - h - k * 5} />)}
            </svg>
            <b style={{ color: COL_GRADO(b.grado) }}>{b.n} ×</b>
            <span style={{ font: "600 11.5px/1.25 Geist Mono, monospace", color: "#D7DAE0", minHeight: 30 }}>{rotulos ? b.txt : ["x·x·x", "x·x·2", "x·2·2", "2·2·2"][i]}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function H06Desarrolla({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-po-h06-desarrolla";
  const [elegidas, setElegidas] = useState({}); // formaId -> "bien"|"mal"
  const [retro, setRetro] = useState(null);
  const fallo = useState(false);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="cajas-madera" alto={96} style={{ flex: "none", marginBottom: 20 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="bloque-madera" alto={60} style={{ flex: "none", marginBottom: 24 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="Teo pide áreas y volúmenes de stands y cajas del evento. Con un producto notable se calcula rápido, sin la tabla."
        reto="Di qué forma tiene y escribe el desarrollo." />
    );
  }

  const it = ITEMS[ronda.paso];
  const formaOk = elegidas[it.forma] === "bien";
  function elegir(f) {
    if (formaOk || elegidas[f]) return;
    if (f === it.forma) { setElegidas((e) => ({ ...e, [f]: "bien" })); setRetro({ estado: "bien", texto: `Sí: ${FORMAS.find((x) => x.id === f).txt.toLowerCase()}.` }); return; }
    fallo[1](true); onFallo?.({ item: it.id });
    setElegidas((e) => ({ ...e, [f]: "mal" })); setRetro({ estado: "mal", texto: it.retroForma[f] });
  }
  function seguir() { setElegidas({}); setRetro(null); fallo[1](false); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{formaOk ? "Ahora el molde, sin tabla." : "Primero, ¿qué forma tiene?"}</p>
        </div>
      </div>
      <div className="h06-hoja" key={it.id}><Formula tex={it.tex} /></div>
      {!formaOk && (
        <>
          <h2 className="of-consigna">¿Qué forma tiene este producto?</h2>
          <div className="h06-formas" role="group" aria-label="Formas">
            {FORMAS.map((f) => <button key={f.id} type="button" className="h06-forma" data-forma={f.id} data-estado={elegidas[f.id]} onClick={() => elegir(f.id)}>{f.txt}</button>)}
          </div>
        </>
      )}
      <RetroOF estado={retro?.estado}>{!formaOk ? retro?.texto : null}</RetroOF>
      {formaOk && it.bloques && <Bloques rotulos={ronda.resuelto} />}
      {ronda.resuelto && it.signos && (
        <div className="h06-coef of-cae" data-escena aria-label="Coeficientes 1, 3, 3, 1 con signos alternos">
          <span style={{ color: COL_GRADO(3) }}>+1·x³</span><span style={{ color: COL_GRADO(2) }}>−3·x²</span><span style={{ color: COL_GRADO(1) }}>+3·x</span><span style={{ color: COL_GRADO(0) }}>−1</span>
          <span className="of-texto--2" style={{ flexBasis: "100%", textAlign: "center", fontSize: 13 }}>Con signo menos no hay bloques (no hay volumen negativo): el signo alterna.</span>
        </div>
      )}
      {formaOk && (
        <>
          <h2 className="of-consigna">Escribe el desarrollo, ya reducido.</h2>
          <PreguntaExpresion key={"q" + it.id} pedida={it.pedida} mostrar={it.pedida} tipicos={it.tipicos} retroBien={it.retro}
            teclas={["x", "²", "^", "+", "−", "⌫"]} etiqueta="Desarrollo"
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok && !fallo[0], respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
