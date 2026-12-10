/*
 * pc-ea-h03 · JUNTA LOS SEMEJANTES (Gen) — A4, términos semejantes. Fácil.
 *
 * Ingenio: Teo pegó dos fórmulas en una y quedó larga. Cada término es un
 * montón de FICHAS DE ÁLGEBRA (x² cuadrado violeta, x tira cian, 1 cuadrito
 * ámbar: el modelo exacto del plan §1). El analista toca un término y su
 * bandeja: las fichas caen y se apilan solo con las de su misma forma. Luego
 * escribe la fórmula corta. Ronda 2 con x y y (E-A3: 2x + 3y ≠ 5xy). Ronda 3:
 * el pasante dice 3x + 2x² = 5x³; el analista decide y el gato prueba con x = 2
 * (prueba de equivalencia, plan §1; E-A4).
 * Respaldo: manipulación concreta → simbólica (concreteness fading, Fyfe et al.
 * 2014) y refutación con un contraejemplo numérico.
 */
import { useMemo, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { COLOR, CSS_OF, Conejo, Ilustrado, Portada, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, Comprueba, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";

/* forma: "x2" | "x" | "1" | "y" ; n = cuántas fichas */
export const RONDAS = [
  { id: "s1", bandejas: ["x2", "x", "1"], terminos: [
      { id: "a", tex: "2x^2", forma: "x2", n: 2 }, { id: "b", tex: "3x", forma: "x", n: 3 }, { id: "c", tex: "1", forma: "1", n: 1 },
      { id: "d", tex: "x^2", forma: "x2", n: 1 }, { id: "e", tex: "2x", forma: "x", n: 2 }, { id: "f", tex: "4", forma: "1", n: 4 } ],
    pedida: "3x^2+5x+5", retro: "3x² + 5x + 5: se suman los coeficientes; la forma no cambia.",
    tipicos: [{ resp: "13x^2", retro: "Sumaste todo junto. Cada bandeja da su propio término." }, { resp: "3x^4+5x^2+5", retro: "Los exponentes no se suman: x² + 2x² siguen siendo x²." }] },
  { id: "s2", bandejas: ["x", "y"], terminos: [
      { id: "a", tex: "2x", forma: "x", n: 2 }, { id: "b", tex: "3y", forma: "y", n: 3 }, { id: "c", tex: "4x", forma: "x", n: 4 }, { id: "d", tex: "y", forma: "y", n: 1 } ],
    pedida: "6x+4y", retro: "6x + 4y. x y y no son semejantes: quedan dos términos.",
    tipicos: [{ resp: "10xy", retro: "x y y son fichas distintas: no se juntan en xy." }, { resp: "10x", retro: "Las y no se vuelven x: déjalas en su término." }] },
];
const FORMA = {
  x2: { nombre: "x²", tex: "x^2", color: COLOR.neg, w: 34, h: 34 },
  x: { nombre: "x", tex: "x", color: COLOR.pos, w: 34, h: 11 },
  1: { nombre: "1", tex: "1", color: COLOR.den, w: 11, h: 11 },
  y: { nombre: "y", tex: "y", color: COLOR.fac, w: 11, h: 34 },
};

const CSS = `
.h03-mesa { display: grid; gap: 8px; padding: 10px; border-radius: 16px; background: linear-gradient(#5b4433, #46352a); border: 1px solid #6b5140; box-shadow: inset 0 2px 0 rgba(255,255,255,.08); }
.h03-terminos { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; min-height: 50px; }
.h03-termino { min-width: 54px; min-height: 46px; padding: 4px 10px; border-radius: 10px; border: 2px solid #d9cfbd; background: #F6F1E7; color: #121418; font-size: 19px; cursor: pointer; touch-action: manipulation; }
.h03-termino .katex { color: #121418; }
.h03-termino[aria-pressed="true"] { border-color: #6F86FF; box-shadow: 0 0 0 3px rgba(111,134,255,.45); transform: translateY(-3px); }
.h03-bandejas { display: grid; gap: 6px; }
.h03-bandeja { position: relative; display: grid; grid-template-rows: auto 1fr; gap: 4px; min-height: 104px; padding: 6px; border-radius: 12px; border: 2px dashed rgba(246,241,231,.45); background: rgba(13,18,32,.35); cursor: pointer; touch-action: manipulation; color: #F4F5F7; font: inherit; }
.h03-bandeja header { display: flex; align-items: center; gap: 4px; justify-content: center; font: 700 14px/1 Geist, Inter, sans-serif; }
.h03-fichas { display: flex; flex-wrap: wrap; gap: 3px; align-content: flex-end; justify-content: center; }
.h03-ficha { display: block; border: 1.5px solid rgba(13,18,32,.7); border-radius: 2px; }
.h03-total { font: 700 15px/1 "Geist Mono", monospace; text-align: center; color: #F6F1E7; }
`;

function Fichas({ forma, n }) {
  const f = FORMA[forma];
  return Array.from({ length: n }, (_, k) => <span key={k} className="h03-ficha of-cae" style={{ width: f.w, height: f.h, background: f.color, animationDelay: `${k * 60}ms` }} />);
}

export default function H03Semejantes({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const total = RONDAS.length + 1;
  const ronda = useRonda(total, terminar);
  const id = pieza?.id ?? "pc-ea-h03-semejantes";
  const [sel, setSel] = useState(null);
  const [puestos, setPuestos] = useState({});
  const [errores, setErrores] = useState(0);
  const [retro, setRetro] = useState(null);
  const [voto, setVoto] = useState(null);
  const r = ronda.paso < RONDAS.length ? RONDAS[ronda.paso] : null;
  const orden = useMemo(() => (r ? barajar(r.terminos) : []), [r]);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="bandeja-madera" alto={70} style={{ flex: "none", marginBottom: 24 }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="bandeja-madera" alto={70} style={{ flex: "none", marginBottom: 24, transform: "scaleX(-1)" }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="Teo pegó dos fórmulas de costo en una y quedó larga. Cada término trae sus fichas: x² cuadrado, x tira, 1 cuadrito."
        reto="Junta los términos semejantes y escribe la fórmula corta." />
    );
  }

  const completos = r && Object.keys(puestos).length === r.terminos.length;
  function tocar(b) {
    if (!sel || completos) return;
    const t = r.terminos.find((x) => x.id === sel);
    if (t.forma === b) { setPuestos({ ...puestos, [t.id]: b }); setSel(null); setRetro(null); }
    else { setErrores((e) => e + 1); onFallo?.({ item: r.id }); setRetro({ estado: "mal", texto: `${FORMA[t.forma].nombre} y ${FORMA[b].nombre} tienen forma distinta: no son semejantes.` }); }
  }
  function votar(v) {
    if (voto) return;
    setVoto(v);
    ronda.anotar("s3", v === "no", v === "no" ? "no vale" : "sí vale");
    if (v === "si") onFallo?.({ item: "s3" });
  }
  function seguir() { setSel(null); setPuestos({}); setErrores(0); setRetro(null); ronda.seguir(); }
  const suma = (forma) => r.terminos.filter((t) => puestos[t.id] === forma).reduce((a, t) => a + t.n, 0);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={total} resultados={ronda.resultados} />
      {r ? (
        <>
          <div className="h03-mesa" data-escena>
            <div className="h03-terminos" role="group" aria-label="Términos sin agrupar">
              {orden.filter((t) => !puestos[t.id]).map((t) => (
                <button key={t.id} type="button" className="h03-termino of-cae" aria-pressed={sel === t.id} data-termino={t.id} onClick={() => setSel(t.id)}><Formula tex={t.tex} /></button>
              ))}
              {completos && <p className="of-texto" style={{ color: "#F6F1E7", fontSize: 14, alignSelf: "center" }}>Todo agrupado.</p>}
            </div>
            <div className="h03-bandejas" style={{ gridTemplateColumns: `repeat(${r.bandejas.length}, minmax(0,1fr))` }}>
              {r.bandejas.map((b) => (
                <button key={b} type="button" className="h03-bandeja" data-bandeja={b} onClick={() => tocar(b)} aria-label={`Bandeja de ${FORMA[b].nombre}`}>
                  <header><Ilustrado id="bandeja-madera" alto={18} /><span>{FORMA[b].nombre}</span></header>
                  <span className="h03-fichas">{r.terminos.filter((t) => puestos[t.id] === b).map((t) => <Fichas key={t.id} forma={b} n={t.n} />)}</span>
                  <span className="h03-total">{suma(b) ? <Formula tex={`${suma(b) === 1 && b !== "1" ? "" : suma(b)}${b === "1" ? "" : FORMA[b].tex}`} /> : "—"}</span>
                </button>
              ))}
            </div>
          </div>
          {!completos ? <h2 className="of-consigna">Toca un término y luego su bandeja.</h2> : (
            <>
              <h2 className="of-consigna">Escribe la fórmula corta.</h2>
              <PreguntaExpresion key={"q" + r.id} pedida={r.pedida} tipicos={r.tipicos} retroBien={r.retro}
                teclas={r.id === "s2" ? ["x", "y", "+", "²", "⌫"] : ["x", "²", "+", "−", "⌫"]} etiqueta="Fórmula corta"
                onResuelta={({ ok, respuesta }) => ronda.anotar(r.id, ok && errores === 0, respuesta)} onFallo={() => onFallo?.({ item: r.id })} />
            </>
          )}
          {!completos && <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>}
        </>
      ) : (
        <>
          <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "10px 10px 0" }}>
            <Conejo tamano={120} animo={voto ? (voto === "no" ? "triste" : "quieta") : "tranquila"} style={{ flex: "none" }} />
            <div className="ea-hoja" style={{ flex: 1, marginBottom: 12, fontSize: 20, textAlign: "center" }}>
              <p className="of-rotulo">Nota del pasante</p>
              <Formula tex="3x+2x^2=5x^3" />
            </div>
          </div>
          <p className="of-texto">El pasante juntó una tira y dos cuadrados en un solo término.</p>
          <h2 className="of-consigna">¿Vale lo que escribió el pasante?</h2>
          <div className="of-dos">
            <button type="button" className="of-boton" data-voto="si" disabled={!!voto} onClick={() => votar("si")}>Sí, vale</button>
            <button type="button" className="of-boton" data-voto="no" disabled={!!voto} onClick={() => votar("no")}>No vale</button>
          </div>
          {voto && (
            <>
              <Comprueba con="x = 2" coinciden={false} filas={[{ tex: "3(2)+2(2)^2", valor: 14 }, { tex: "5(2)^3", valor: 40 }]} />
              <RetroOF estado={voto === "no" ? "bien" : "mal"}>{voto === "no" ? "Bien: 3x y 2x² no son semejantes. Con x = 2 dan 14 y 40." : "Con x = 2 da 14 a un lado y 40 al otro: no vale."}</RetroOF>
            </>
          )}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
