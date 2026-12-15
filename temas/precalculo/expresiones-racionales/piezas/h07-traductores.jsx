/*
 * pc-fr-h07 · LOS DOS TRADUCTORES (Gen) — R7, sumar y restar con distinto denominador. Difícil.
 *
 * Ingenio: el problema antes de la explicación (plan R7). La traductora A
 * termina el documento en x horas: en una hora avanza 1/x. El traductor B, en
 * x + 2 horas: 1/(x + 2). Juntos, en una hora, 1/x + 1/(x + 2). Un control de
 * x (2 a 8 horas) mueve dos barras de avance sobre el documento (modelo exacto,
 * a mano) y, cuando el analista ya escribió su fórmula, una tercera barra «tu
 * fórmula»: si la suma está bien, coincide para TODO x; si está mal (E-R5:
 * 2/(2x + 2)), se ve que no alcanza. Ejemplo que se retira: t1 trae m. c. d.
 * y amplificación hechos; t2 solo el m. c. d.; t3 y t4 nada. t4 resta (cuánto
 * más avanza uno que otro).
 * Respaldo: problema antes de la explicación (productive failure, Kapur, 2016;
 * plan R7); ejemplo que se retira (Renkl y Atkinson, 2003); comprobar en
 * vivo para muchos valores (equivalencia «para todo x», B2).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import Mascota from "../../../../src/components/Mascota.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_RA, PreguntaFraccion, valorR } from "./comun/racional.jsx";
import { verNumero } from "./comun/numeros.js";

export const ITEMS = [
  { id: "t1", titulo: "El discurso de apertura", op: "+", a: "x", b: "x+2", horasB: "x\u00a0+\u00a02",
    pasos: ["\\text{común: }x(x+2)", "\\dfrac{x+2}{x(x+2)}+\\dfrac{x}{x(x+2)}"],
    pedida: { num: "2x+2", den: "x(x+2)" }, bien: "(2x + 2)/(x(x + 2)): arriba x + 2 + x.",
    tipicos: [{ num: "2", den: "2x+2", retro: "Abajo no se suma: con x = 2, ½ + ¼ no es 2/6." }, { num: "2", den: "x(x+2)", retro: "Arriba van los amplificados: (x + 2) + x, no 1 + 1." }] },
  { id: "t2", titulo: "Las actas del primer día", op: "+", a: "x", b: "2x", horasB: "2x (el doble)",
    pasos: ["\\text{común: }2x"],
    pedida: { num: "3", den: "2x" }, bien: "3/(2x): 1/x = 2/(2x), y 2 + 1 = 3.",
    tipicos: [{ num: "2", den: "3x", retro: "Abajo no se suma: el común es 2x, no 3x." }, { num: "2", den: "2x", retro: "1/x se amplifica a 2/(2x): arriba también se multiplica." }] },
  { id: "t3", titulo: "El anexo técnico", op: "+", a: "x", b: "x^2", horasB: "x²",
    pasos: [],
    pedida: { num: "x+1", den: "x^2" }, bien: "(x + 1)/x²: el común es x², no x³.",
    tipicos: [{ num: "2", den: "x+x^2", retro: "Abajo no se suma: el común de x y x² es x²." }] },
  { id: "t4", titulo: "¿Cuánto le saca Ana a Beto?", op: "-", a: "x-1", b: "x+1", horasA: "x\u00a0−\u00a01", horasB: "x\u00a0+\u00a01",
    pasos: [],
    pedida: { num: "2", den: "(x-1)(x+1)" }, bien: "2/((x − 1)(x + 1)): (x + 1) − (x − 1) = 2.",
    tipicos: [{ num: "0", den: "1", retro: "No da 0: −(x − 1) = −x + 1, y queda 2." }, { num: "2x", den: "(x-1)(x+1)", retro: "La x se va: x + 1 − x + 1 = 2." }] },
];

const CSS = `
.h07-sim { display: grid; gap: 8px; padding: 12px 10px; border-radius: 14px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35); }
.h07-sim .katex { color: #121418; }
.h07-cab { display: flex; align-items: center; justify-content: space-between; gap: 8px; font: 700 14px/1.2 Geist, sans-serif; }
.h07-cab output { font: 700 17px/1 "Geist Mono", monospace; }
.h07-sim input[type=range] { width: 100%; height: 44px; accent-color: #6F86FF; }
.h07-barra { display: grid; grid-template-columns: 74px 1fr 52px; align-items: center; gap: 6px; font: 600 13px/1.2 Geist, sans-serif; }
.h07-pista { position: relative; height: 26px; border-radius: 6px; background: repeating-linear-gradient(90deg, #fff 0 9px, #ece6d9 9px 10px); border: 1.5px solid #b9ae98; overflow: hidden; }
.h07-relleno { position: absolute; top: 0; bottom: 0; left: 0; transition: width 280ms ease; }
.h07-val { text-align: right; font: 700 13px/1 "Geist Mono", monospace; }
.h07-pasos { display: grid; gap: 4px; padding: 8px; border-radius: 10px; background: rgba(111,134,255,.1); border-left: 3px solid #6F86FF; font-size: 17px; overflow-x: auto; }
.h07-ok { font: 700 13px/1.3 Geist, sans-serif; text-align: center; }
@media (prefers-reduced-motion: reduce) { .h07-relleno { transition: none; } }
`;

function Barra({ rot, v, color, patron }) {
  const pct = v ? Math.max(0, Math.min(1, v.n / v.d)) * 100 : 0;
  return (
    <div className="h07-barra">
      <span>{rot}</span>
      <div className="h07-pista" role="img" aria-label={`${rot}: ${v ? verNumero(v) : "—"} del documento`}>
        <div className="h07-relleno" style={{ width: `${pct}%`, background: patron ?? color }} />
      </div>
      <span className="h07-val">{v ? verNumero(v) : "—"}</span>
    </div>
  );
}

export default function H07Traductores({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-fr-h07-traductores";
  const [x, setX] = useState(4);
  const [tuya, setTuya] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_RA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Mascota especie="panda" tamano={140} titulo="Ana, la traductora" style={{ flex: "none" }} />
            <Ilustrado id="maquina-escribir" alto={80} style={{ flex: "none", marginBottom: 22 }} />
            <Mascota especie="conejo" tamano={140} titulo="Beto, el traductor" style={{ flex: "none" }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Ana y Beto traducen un documento de la cumbre. Si uno tarda x horas solo, en una hora avanza 1/x. Teo paga por hora de los dos juntos."
        reto="Escribe en una sola fracción cuánto avanzan en una hora." />
    );
  }

  const it = ITEMS[ronda.paso];
  const resta = it.op === "-";
  const vA = valorR("1", it.a, x), vB = valorR("1", it.b, x);
  const vJ = valorR(`(${it.b})${resta ? "-" : "+"}(${it.a})`, `(${it.a})(${it.b})`, x);
  const vT = tuya ? valorR(tuya.num, tuya.den, x) : null;
  const coincide = vT && vJ && vT.n === vJ.n && vT.d === vJ.d;
  const cuenta = `\\dfrac{1}{\\color{#9a6b00}{${it.a}}}${resta ? "-" : "+"}\\dfrac{1}{\\color{#9a6b00}{${it.b}}}`;
  function seguir() { setTuya(null); setX(4); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_RA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 8px 0" }}>
        <Mascota especie="panda" tamano={84} titulo="Ana, la traductora" animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 10, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Ana tarda {it.horasA ?? "x"} horas; Beto tarda {it.horasB}.</p>
        </div>
        <Mascota especie="conejo" tamano={84} titulo="Beto, el traductor" animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
      </div>
      <div className="h07-sim of-cae" key={it.id} data-escena>
        <div style={{ textAlign: "center", fontSize: 20 }}><Formula tex={`${resta ? "\\text{Ana}-\\text{Beto}" : "\\text{Ana}+\\text{Beto}"}=${cuenta}`} /></div>
        <label className="h07-cab" htmlFor="h07-x"><span>Prueba otro x (horas)</span><output>x = {x}</output></label>
        <input id="h07-x" type="range" min={2} max={8} step={1} value={x} onChange={(e) => setX(+e.target.value)} data-x />
        <Barra rot="Ana, 1 hora" v={vA} color="#4FC9E0" />
        <Barra rot="Beto, 1 hora" v={vB} color="#B9A4FF" patron="repeating-linear-gradient(135deg, #B9A4FF 0 6px, #9d86f0 6px 9px)" />
        <Barra rot={resta ? "Ana − Beto" : "Juntos"} v={vJ} color="#F2C14E" />
        {vT !== null && tuya && <Barra rot="Tu fórmula" v={vT} color={coincide ? "#4FC2B2" : "#F28B6A"} />}
        {tuya && <p className="h07-ok" style={{ color: coincide ? "#1d6f64" : "#9c3a22" }}>{coincide ? `✓ Con x = ${x} tu fórmula da lo mismo. Mueve x.` : `✗ Con x = ${x} tu fórmula no da lo mismo.`}</p>}
      </div>
      {it.pasos.length > 0 && !ronda.resuelto && (
        <div className="h07-pasos" aria-label="Pasos que Teo ya hizo">
          <p className="of-rotulo" style={{ color: "#C9D2FF" }}>Teo ya hizo esto</p>
          {it.pasos.map((p, k) => <Formula key={k} tex={p} />)}
        </div>
      )}
      {!ronda.resuelto && <h2 className="of-consigna">{resta ? "¿Cuánto más avanza Ana que Beto en una hora?" : "¿Cuánto avanzan juntos en una hora?"}</h2>}
      <PreguntaFraccion key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta="Avance en una hora"
        nota="Una sola fracción, simplificada. Abajo puedes dejarlo factorizado."
        onIntento={(t) => setTuya(t)}
        onResuelta={({ ok, respuesta, vio }) => { if (vio) setTuya({ num: it.pedida.num, den: it.pedida.den }); ronda.anotar(it.id, ok, respuesta); }}
        onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
