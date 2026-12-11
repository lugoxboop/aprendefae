/*
 * pc-fc-h01 · ¿LINEAL O CUADRÁTICA? (Gen) — C1 qué es una función cuadrática. Fácil, 10 FP.
 *
 * Ingenio: la oficina anota cinco cifras de la venta de memorias en su libro de registro.
 * Por cada tabla, el coordinador (1) la CLASIFICA en una de dos bandejas —«sube siempre lo
 * mismo» (lineal) o «lo que sube cambia» (cuadrática)— y (2) PREDICE el siguiente valor.
 * Al acertar se revelan, bajo la tabla, las primeras diferencias (cian) y, si cambian, las
 * segundas (violeta, constantes); y en la pizarra los puntos quedan sobre una recta o una
 * parábola. La última tabla trae su regla con a = 0 (E-C1): parece cuadrática y no lo es.
 * Errores del plan: creer que crece como la lineal (t2, t3); a = 0 «es cuadrática» (t5).
 * Respaldo: problema antes de la explicación (Kapur, 2014); tabla + gráfica enlazadas con
 * el mismo color (Ainsworth, 2006); predecir antes de ver (predice y revela).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Ilustrado, Pizarra, Portada, PreguntaNumero, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun/parabolas.jsx";

const LIN = "lineal"; const CUA = "cuadratica";
export const TABLAS = [
  { id: "t1", que: "Memorias vendidas en total, al cierre de cada día x", ys: [10, 13, 16, 19, 22], tipo: LIN, sigue: 25, y: [0, 30], my: 5,
    retro: { [LIN]: "Sube 3 cada día, siempre igual: lineal.", [CUA]: "Las restas son 3, 3, 3, 3: no cambian. Es lineal." },
    tipicos: [{ resp: "24", retro: "Sube 3 cada día: 22 + 3." }], bien: "22 + 3 = 25: el ritmo es constante." },
  { id: "t2", que: "Ingreso del puesto (cientos de miles) en la hora x de la feria", ys: [0, 9, 16, 21, 24], tipo: CUA, sigue: 25, y: [0, 30], my: 5,
    retro: { [CUA]: "Sube 9, 7, 5, 3: cada vez 2 menos. Cuadrática.", [LIN]: "Sube 9, luego 7, luego 5: no sube igual. Cuadrática." },
    tipicos: [{ resp: "27", retro: "Lo que sube baja de 2 en 2: tras 3 viene 1." }, { resp: "24", retro: "Todavía sube: 3 − 2 = 1, así que 24 + 1." }], bien: "Las subidas van 9, 7, 5, 3, 1: 24 + 1 = 25." },
  { id: "t3", que: "Papel (m²) para un afiche de lado x, con 1 m² de marco", ys: [1, 2, 5, 10, 17], tipo: CUA, sigue: 26, y: [0, 30], my: 5,
    retro: { [CUA]: "Sube 1, 3, 5, 7: cada vez 2 más. Cuadrática.", [LIN]: "Sube 1, 3, 5, 7: no sube igual. Cuadrática." },
    tipicos: [{ resp: "24", retro: "Si sube 7 otra vez, sería lineal. Tras 7 viene 9." }], bien: "Las subidas van 1, 3, 5, 7, 9: 17 + 9 = 26." },
  { id: "t4", que: "Memorias que quedan en bodega al final del día x", ys: [20, 17, 14, 11, 8], tipo: LIN, sigue: 5, y: [0, 25], my: 5,
    retro: { [LIN]: "Baja 3 cada día, siempre igual: lineal.", [CUA]: "Las restas son −3, −3, −3, −3: no cambian. Lineal." },
    tipicos: [{ resp: "11", retro: "Baja, no sube: 8 − 3." }], bien: "8 − 3 = 5: baja a ritmo constante." },
  { id: "t5", que: "El pasante dice que esta regla es cuadrática:", regla: "f(x) = 0x^2 + 3x + 1", ys: [1, 4, 7, 10, 13], tipo: LIN, sigue: 16, y: [0, 20], my: 5,
    retro: { [LIN]: "Exacto: con a = 0 desaparece x²; queda 3x + 1.", [CUA]: "a = 0 borra el x²: queda 3x + 1, lineal (E-C1)." },
    tipicos: [{ resp: "14", retro: "Sube 3 cada vez: 13 + 3." }], bien: "f(5) = 3 · 5 + 1 = 16: a = 0, no es cuadrática." },
];
const BANDEJAS = [
  { id: LIN, texto: "Lineal: sube siempre lo mismo" },
  { id: CUA, texto: "Cuadrática: lo que sube cambia" },
];

const CSS = `
.h01-libro { position: relative; padding: 10px 10px 8px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h01-libro .katex { color: #1c2a5c; }
.h01-que { margin: 0 0 6px; padding-right: 62px; font: 600 14.5px/1.35 Geist, Inter, sans-serif; }
.h01-tabla { display: grid; grid-template-columns: 30px repeat(12, minmax(0, 1fr)); row-gap: 4px; align-items: center; font: 700 16px/1 "Geist Mono", monospace; }
.h01-tabla .h01-rot { font: 700 13px/1 "Geist Mono", monospace; color: #565C66; }
.h01-tabla .h01-c { grid-column: span 2; text-align: center; padding: 7px 0; border-radius: 7px; }
.h01-tabla .h01-x { color: #1a6f83; background: rgba(79,201,224,.16); margin: 0 2px; }
.h01-tabla .h01-y { color: #4b2fa6; background: rgba(185,164,255,.22); margin: 0 2px; }
.h01-tabla .h01-y[data-falta="1"] { background: transparent; border: 2px dashed #8E94A0; color: #565C66; }
.h01-tabla .h01-d { grid-column: span 2; text-align: center; font-size: 13.5px; padding: 3px 0; animation: h01-sale 420ms cubic-bezier(.3,.9,.4,1) both; }
.h01-tabla .h01-d1 { color: #0f6b80; }
.h01-tabla .h01-d2 { color: #5a3fc4; }
.h01-tabla .h01-hueco { grid-column: span 1; }
@keyframes h01-sale { from { opacity: 0; transform: translateY(-6px); } }
.h01-sello { display: table; margin: 8px 0 0 auto; padding: 3px 7px; border-radius: 6px; font: 800 11.5px/1.2 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .05em; border: 2px solid; transform: rotate(4deg); animation: h01-sale 380ms both; }
.h01-bandejas .pr-elige { grid-template-columns: 1fr 1fr; }
.h01-bandejas .pr-elige button { font-size: 15px; min-height: 64px; }
.h01-bandejas .pr-elige > [role="status"] { grid-column: 1 / -1; }
@media (prefers-reduced-motion: reduce) { .h01-tabla .h01-d, .h01-sello { animation: none; } }
`;

const firma = (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");

function Libro({ t, revelado }) {
  const ys = revelado ? [...t.ys, t.sigue] : t.ys;
  const d1 = ys.slice(1).map((v, k) => v - ys[k]);
  const d2 = d1.slice(1).map((v, k) => v - d1[k]);
  const fila = (vals, clase, desde) => [<span key={"h" + clase} className="h01-hueco" style={{ gridColumn: `span ${desde}` }} />, ...vals.map((v, k) => <span key={clase + k} className={`h01-d ${clase}`} style={{ animationDelay: `${k * 90}ms` }}>{firma(v)}</span>)];
  return (
    <div className="h01-libro of-cae" key={t.id} data-escena>
      <Ilustrado id="libro-registro" alto={44} style={{ position: "absolute", right: 8, top: -14, transform: "rotate(6deg)" }} />
      <p className="h01-que">{t.que}{t.regla && <> <Formula tex={t.regla} /></>}</p>
      <div className="h01-tabla" role="table" aria-label={`Tabla: x de 0 a 5; valores ${t.ys.join(", ")} y el siguiente ${revelado ? t.sigue : "por predecir"}`}>
        <span className="h01-rot">x</span>
        {[0, 1, 2, 3, 4, 5].map((x) => <span key={"x" + x} className="h01-c h01-x">{x}</span>)}
        <span className="h01-rot">y</span>
        {[0, 1, 2, 3, 4, 5].map((k) => <span key={"y" + k} className="h01-c h01-y" data-falta={k === 5 && !revelado ? "1" : undefined}>{k < 5 ? t.ys[k] : revelado ? t.sigue : "?"}</span>)}
        {revelado && <><span className="h01-rot" style={{ color: "#0f6b80" }}>Δ</span>{fila(d1, "h01-d1", 1)}<span className="h01-hueco" /></>}
        {revelado && t.tipo === CUA && <><span className="h01-rot" style={{ color: "#5a3fc4" }}>Δ²</span>{fila(d2, "h01-d2", 2)}<span className="h01-hueco" style={{ gridColumn: "span 2" }} /></>}
      </div>
      {revelado && (
        <span className="h01-sello" style={{ color: t.tipo === CUA ? "#5a3fc4" : "#0f6b80", borderColor: "currentColor", background: "#F6F1E7" }}>
          {t.tipo === CUA ? "cuadrática · Δ² fija" : "lineal · Δ fija"}
        </span>
      )}
    </div>
  );
}

export default function H01LinealOCuadratica({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fc-h01-lineal-o-cuadratica";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TABLAS.length, terminar);
  const t = TABLAS[ronda.paso];
  const [fase, setFase] = useState("clasificar");
  const [limpio, setLimpio] = useState(true);
  const [orden, setOrden] = useState(() => barajar(BANDEJAS));
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_FC + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libro-registro", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "bandeja-madera", alto: 70 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La oficina anota en su libro cifras de la venta de memorias. En unas tablas el valor sube siempre lo mismo; en otras, lo que sube cambia."
        reto="Clasifica cada tabla y predice el siguiente valor." />
    );
  }
  function seguir() { setFase("clasificar"); setLimpio(true); setOrden(barajar(BANDEJAS)); ronda.seguir(); }
  const revelado = ronda.resuelto;
  const f = (x) => (t.tipo === LIN ? t.ys[0] + (t.ys[1] - t.ys[0]) * x : t.ys[0] + (t.ys[1] - t.ys[0]) * x + ((t.ys[2] - 2 * t.ys[1] + t.ys[0]) / 2) * x * (x - 1));
  const puntos = (revelado ? [...t.ys, t.sigue] : t.ys).map((v, x) => ({ id: "p" + x, x, y: v, color: x === 5 ? "k" : "s", etiqueta: x === 5 ? String(v) : undefined, dx: 8, dy: -10 }));

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={TABLAS.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 10px" }}>Tabla {ronda.paso + 1} de {TABLAS.length} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
      <Libro t={t} revelado={revelado} />
      <div style={{ marginTop: 8 }}>
        <Pizarra x={[0, 6]} y={t.y} marcas={1} marcasY={t.my} alto={170} titulo={`Puntos de la tabla${revelado ? (t.tipo === CUA ? ": quedan sobre una parábola" : ": quedan sobre una recta") : ""}`}
          puntos={puntos} curvas={revelado ? [{ f, color: t.tipo === CUA ? "s" : "e", desde: -0.2, hasta: 5.6, guion: t.tipo === LIN }] : []} />
      </div>
      {fase === "clasificar" && (
        <>
          <h2 className="of-consigna">¿En qué bandeja va esta tabla?</h2>
          <div className="h01-bandejas">
            <Elige key={"b" + t.id} etiqueta="La bandeja" correcta={t.tipo} onFallo={() => { setLimpio(false); onFallo?.({ item: t.id }); }}
              onResuelta={() => setTimeout(() => setFase("predecir"), 650)}
              opciones={orden.map((b) => ({ id: b.id, texto: b.texto, retro: t.retro[b.id] }))} />
          </div>
        </>
      )}
      {fase === "predecir" && !ronda.resuelto && (
        <>
          <RetroOF estado="bien">{t.retro[t.tipo]}</RetroOF>
          <h2 className="of-consigna">¿Qué valor sigue en x = 5?</h2>
          <PreguntaNumero key={"q" + t.id} pedida={t.sigue} tipicos={t.tipicos} retroBien={t.bien} conFraccion={false} etiqueta="El valor en x = 5"
            onResuelta={({ ok, respuesta }) => ronda.anotar(t.id, ok && limpio, respuesta)} onFallo={() => onFallo?.({ item: t.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{t.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
