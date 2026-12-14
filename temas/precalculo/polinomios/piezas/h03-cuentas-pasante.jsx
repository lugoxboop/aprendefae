/*
 * pc-po-h03 · LAS CUENTAS DEL PASANTE (Gen) — P1, P2 y P3, encuentra el error (M2). Medio.
 *
 * Ingenio: el pasante multiplicó las fórmulas del evento en su libreta. El
 * analista decide si cada línea está bien o tiene error y, si la tiene,
 * escribe el lado derecho correcto. Después el gato COMPRUEBA CON x = 2: pone
 * el número en el producto original y en lo que escribió el pasante; si no
 * dan lo mismo, el error queda a la vista (y si dan lo mismo, se ve por qué
 * una línea «rara» sí estaba bien, e5). Errores del plan: E-P1, E-P2, E-P3.
 * Respaldo: ejemplos con errores + autoexplicación (Große y Renkl, 2007);
 * refutación con contraejemplo numérico.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Conejo, Ilustrado, Portada, Progreso, RetroOF } from "./comun/oficina.jsx";
import { BotonSeguir, Comprueba, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";
import { evaluar } from "./comun/algebra.js";

export const LINEAS = [
  { id: "e1", izq: "3x^2\\cdot 4x^3", izqT: "3x^2*4x^3", der: "12x^6", error: true, pedida: "12x^5",
    juicio: "Los exponentes se suman: x²·x³ tiene 5 factores x.", retro: "12x⁵: 3 · 4 = 12 y 2 + 3 = 5.",
    tipicos: [{ resp: "12x^6", retro: "Esa es la del pasante: 2 + 3, no 2 · 3." }, { resp: "7x^5", retro: "Los coeficientes se multiplican: 3 · 4 = 12." }] },
  { id: "e2", izq: "2x(x+3)", izqT: "2x(x+3)", der: "2x^2+3", error: true, pedida: "2x^2+6x",
    juicio: "El 2x se quedó sin llegar al 3: 2x · 3 = 6x.", retro: "2x² + 6x: el monomio va a cada término.",
    tipicos: [{ resp: "2x^2+3", retro: "Esa es la del pasante: falta 2x · 3." }, { resp: "2x^2+6", retro: "2x · 3 = 6x: la x se queda." }] },
  { id: "e3", izq: "(x+4)(x-1)", izqT: "(x+4)(x-1)", der: "x^2+3x-4", error: false,
    juicio: { bien: "Bien visto: −x + 4x = 3x y 4 · (−1) = −4.", mal: "Está bien: x² − x + 4x − 4 = x² + 3x − 4." } },
  { id: "e4", izq: "(x+2)(x+3)", izqT: "(x+2)(x+3)", der: "x^2+6", error: true, pedida: "x^2+5x+6",
    juicio: "Solo multiplicó primeros y últimos: faltan 3x y 2x.", retro: "x² + 5x + 6: cuatro productos, 3x + 2x = 5x.",
    tipicos: [{ resp: "x^2+6", retro: "Esa es la del pasante: faltan las casillas cruzadas." }, { resp: "x^2+6x+5", retro: "3x + 2x = 5x, y 2 · 3 = 6." }] },
  { id: "e5", izq: "(x+1)(x^2-x+2)", izqT: "(x+1)(x^2-x+2)", der: "x^3+x+2", error: false,
    juicio: { bien: "Bien visto: −x² + x² y 2x − x se juntan; parece corto, pero está completo.", mal: "Está bien: los seis productos se juntan en x³ + x + 2." } },
];

const CSS = `
.h03-libreta { position: relative; padding: 18px 12px 12px 32px; border-radius: 10px; background: #fffbe9; color: #121418; font-size: 21px; text-align: center; box-shadow: 0 10px 24px rgba(0,0,0,.35);
  background-image: radial-gradient(circle at 14px 50%, #151a26 5px, transparent 6px), repeating-linear-gradient(#fffbe9 0 33px, #dfe6f2 33px 34px); background-size: 28px 26px, auto; background-repeat: repeat-y, repeat; }
.h03-libreta .katex { color: #121418; }
.h03-linea { display: block; }
.h03-linea .katex-html { white-space: nowrap; }
.of[data-pieza] .ea-comprueba .katex-html { white-space: nowrap; }
@media (max-width: 359px) { .h03-libreta { font-size: 18px; padding-left: 28px; } }
.h03-sello { position: absolute; right: 6px; top: -12px; background: #fffbe9; padding: 2px 7px; border: 2.5px solid currentColor; border-radius: 6px; font: 800 12px/1.2 "Geist Mono", monospace; transform: rotate(-7deg); }
`;

export default function H03CuentasPasante({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(LINEAS.length, terminar);
  const id = pieza?.id ?? "pc-po-h03-cuentas-pasante";
  const [juicio, setJuicio] = useState(null);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Conejo tamano={150} style={{ flex: "none" }} />
            <Ilustrado id="libreta-anillada" alto={80} style={{ flex: "none", marginBottom: 24 }} />
            <Ilustrado id="sumadora" alto={70} style={{ flex: "none", marginBottom: 24 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="El pasante multiplicó las fórmulas del evento en su libreta. Algunas líneas tienen error; otras no. El gato comprueba con x = 2."
        reto="Revisa cada línea: ¿está bien o tiene error?" />
    );
  }

  const l = LINEAS[ronda.paso];
  const vIzq = evaluar(l.izqT, { x: 2 }), vDer = evaluar(l.der, { x: 2 });
  const coinciden = vIzq.n * vDer.d === vDer.n * vIzq.d;
  function juzgar(v) {
    if (juicio) return;
    setJuicio(v);
    const acierta = (v === "error") === l.error;
    if (!l.error) { setRetro({ estado: acierta ? "bien" : "mal", texto: l.juicio[acierta ? "bien" : "mal"] }); if (!acierta) onFallo?.({ item: l.id }); ronda.anotar(l.id, acierta, v); return; }
    if (!acierta) { onFallo?.({ item: l.id }); setRetro({ estado: "mal", texto: `Sí tiene error. ${l.juicio}` }); setJuicio("error-tarde"); return; }
    setRetro({ estado: "bien", texto: l.juicio });
  }
  function seguir() { setJuicio(null); setRetro(null); ronda.seguir(); }
  const pidiendo = l.error && (juicio === "error" || juicio === "error-tarde");

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={LINEAS.length} resultados={ronda.resultados} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
        <Conejo tamano={84} animo={juicio ? (l.error ? "triste" : "feliz") : "tranquila"} style={{ flex: "none" }} />
        <div className="h03-libreta" key={l.id} style={{ flex: 1, minWidth: 0 }}>
          <span className="h03-linea"><Formula tex={l.izq} /></span><span className="h03-linea"><Formula tex={`=${l.der}`} /></span>
          {juicio && <span className="h03-sello of-cae" style={{ color: l.error ? "#c2410c" : "#0f766e" }}>{l.error ? "✗ ERROR" : "✓ BIEN"}</span>}
        </div>
      </div>
      {juicio && (
        <Comprueba con="x = 2" coinciden={coinciden}
          filas={[{ tex: l.izq, valor: vIzq }, { tex: `${l.der}\\ (\\text{pasante})`, valor: vDer }]} />
      )}
      {!juicio && (
        <>
          <h2 className="of-consigna">¿Esta línea está bien o tiene error?</h2>
          <div className="of-dos">
            <button type="button" className="of-boton" data-juicio="bien" onClick={() => juzgar("bien")}>Está bien</button>
            <button type="button" className="of-boton" data-juicio="error" onClick={() => juzgar("error")}>Tiene error</button>
          </div>
        </>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {pidiendo && (
        <>
          <h2 className="of-consigna">Escribe el lado derecho correcto.</h2>
          <PreguntaExpresion key={"q" + l.id} pedida={l.pedida} tipicos={l.tipicos} retroBien={l.retro} teclas={["x", "²", "^", "+", "−", "⌫"]} etiqueta="Resultado correcto"
            onResuelta={({ ok, respuesta }) => ronda.anotar(l.id, ok && juicio === "error", respuesta)} onFallo={() => onFallo?.({ item: l.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
