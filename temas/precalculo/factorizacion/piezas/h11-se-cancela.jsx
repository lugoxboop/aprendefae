/*
 * pc-fac-h11 · ¿SE PUEDE CANCELAR? (Gen) — F11, simplificar fracciones algebraicas. Difícil.
 *
 * Tocar lo cancelable: arriba y abajo, cada pedazo es una ficha. Se toca una de
 * arriba y una de abajo para cancelarlas. Solo se cancela lo que MULTIPLICA a
 * todo (un factor); si se intenta tachar un término (lo que suma), el gato con
 * gafas comprueba con x = 1 y muestra que el resultado cambia (E-f, plan F11).
 * Si la fracción no viene factorizada, «Factorizar» la parte en factores y
 * aparecen los que sí se cancelan.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Mascota from "../../../../src/components/Mascota.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_TALLER, Ilustrado, RetroTT } from "./comun/taller.jsx";

/* f = factor (multiplica a todo su lado), t = término (suma). k = clave para emparejar factores iguales. */
export const FRACCIONES = [
  { id: "k1", num: [{ t: "x", f: 0 }, { t: "+5", f: 0 }], den: [{ t: "x", f: 1, k: "x" }], resultado: null,
    trampa: "Con x = 1: la fracción da 6. Tachando las x daría 5.", mini: "La libreta dice: (x + 5)/x = 5." },
  { id: "k2", num: [{ t: "x", f: 1, k: "x" }, { t: "(x+3)", f: 1, k: "x+3" }], den: [{ t: "x", f: 1, k: "x" }, { t: "(x-1)", f: 1, k: "x-1" }], resultado: "\\dfrac{x+3}{x-1}",
    mini: "Esta ya viene factorizada arriba y abajo." },
  { id: "k3", num: [{ t: "x^2", f: 0 }, { t: "-16", f: 0 }], den: [{ t: "(x-4)", f: 1, k: "x-4" }],
    fact: { num: [{ t: "(x+4)", f: 1, k: "x+4" }, { t: "(x-4)", f: 1, k: "x-4" }] }, resultado: "x+4",
    trampa: "Con x = 1: la fracción da 5. Tachando así daría otra cosa.", mini: "Arriba hay una suma: ¿se ve algún factor?" },
  { id: "k4", num: [{ t: "2x", f: 0 }, { t: "+4", f: 0 }], den: [{ t: "(x+2)", f: 1, k: "x+2" }],
    fact: { num: [{ t: "2", f: 1, k: "2" }, { t: "(x+2)", f: 1, k: "x+2" }] }, resultado: "2",
    trampa: "Con x = 1: la fracción da 2. Tachando un término no da 2.", mini: "Arriba, dos términos con algo en común." },
  { id: "k5", num: [{ t: "x^2", f: 0 }, { t: "+5x", f: 0 }, { t: "+6", f: 0 }], den: [{ t: "x^2", f: 0 }, { t: "+2x", f: 0 }],
    fact: { num: [{ t: "(x+2)", f: 1, k: "x+2" }, { t: "(x+3)", f: 1, k: "x+3" }], den: [{ t: "x", f: 1, k: "x" }, { t: "(x+2)", f: 1, k: "x+2" }] }, resultado: "\\dfrac{x+3}{x}",
    trampa: "Con x = 1: la fracción da 4. Tachar x² arriba y abajo da otra cosa.", mini: "La última: hay que factorizar los dos pisos." },
];

const CSS = `
.h11-escena { display: grid; grid-template-columns: 1fr; justify-items: center; gap: 6px; padding: 12px 8px; min-height: 250px; }
.h11-frac { display: grid; justify-items: center; gap: 8px; padding: 12px 14px; border-radius: 14px; background: #F4EBD6; color: #121418; box-shadow: 0 6px 16px rgba(0,0,0,.35); max-width: 100%; }
.h11-piso { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.h11-raya { width: 100%; height: 3px; border-radius: 2px; background: #121418; }
.h11-ficha { position: relative; min-width: 48px; min-height: 48px; padding: 6px 10px; border-radius: 10px; border: 2px solid rgba(18,20,24,.25); background: #FFFFFF; color: #121418; cursor: pointer; touch-action: manipulation; font: inherit; }
.h11-ficha[data-tipo="t"] { border-style: dashed; }
.h11-ficha[aria-pressed="true"] { border-color: #2747F5; box-shadow: 0 0 0 3px rgba(39,71,245,.25); }
.h11-ficha[data-tachada="1"] { opacity: .45; }
.h11-ficha[data-tachada="1"]::after { content: ""; position: absolute; left: 4px; right: 4px; top: 50%; height: 3px; background: #A3236F; transform: rotate(-18deg); border-radius: 2px; }
.h11-ficha:disabled { cursor: default; }
.h11-ficha:focus-visible { outline: 3px solid #2747F5; outline-offset: 2px; }
.h11-ficha .katex { white-space: nowrap; }
.h11-leyenda { display: flex; gap: 12px; justify-content: center; font-size: 13px; color: #B6BBC5; }
.h11-leyenda span::before { content: ""; display: inline-block; width: 14px; height: 10px; margin-right: 5px; border-radius: 3px; border: 2px solid #B6BBC5; vertical-align: -1px; }
.h11-leyenda span[data-t="t"]::before { border-style: dashed; }
.h11-gato { display: flex; align-items: center; gap: 8px; width: 100%; }
.h11-acciones { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h11-barra { display: flex; gap: 5px; } .h11-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h11-barra span[data-hecho="1"] { background: #4FC2B2; } .h11-barra span[data-hecho="0"] { background: #F28B6A; }
`;

export default function H11SeCancela({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [factorizada, setFactorizada] = useState(false);
  const [sel, setSel] = useState(null); // { lado, idx }
  const [tachadas, setTachadas] = useState({ num: [], den: [] });
  const [retro, setRetro] = useState(null);
  const [gato, setGato] = useState(null);
  const [listo, setListo] = useState(false);
  const [resultados, setResultados] = useState([]);
  const limpio = useRef(true);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const fr = FRACCIONES[i];
  const id = pieza?.id ?? "pc-fac-h11-se-cancela";
  const num = factorizada && fr.fact?.num ? fr.fact.num : fr.num;
  const den = factorizada && fr.fact?.den ? fr.fact.den : fr.den;

  /* ¿Quedan factores iguales sin cancelar? */
  const pendientes = () => {
    const kn = num.filter((p, j) => p.f && !tachadas.num.includes(j)).map((p) => p.k);
    const kd = den.filter((p, j) => p.f && !tachadas.den.includes(j)).map((p) => p.k);
    return kn.some((k) => kd.includes(k));
  };
  const hayTerminos = num.some((p) => !p.f) || den.some((p) => !p.f);

  function tocar(lado, idx) {
    if (listo) return;
    const pz = (lado === "num" ? num : den)[idx];
    if (tachadas[lado].includes(idx)) return;
    if (!sel || sel.lado === lado) { setSel({ lado, idx }); setRetro(null); return; }
    const a = sel.lado === "num" ? num[sel.idx] : den[sel.idx];
    const b = pz;
    setSel(null);
    if (!a.f || !b.f) {
      limpio.current = false;
      setGato(fr.trampa ?? "Con x = 1 la fracción cambiaría: eso no se cancela.");
      setRetro({ estado: "mal", texto: "Eso es un término: suma, no multiplica a todo. No se cancela." });
      return;
    }
    if (a.k !== b.k) { limpio.current = false; setRetro({ estado: "mal", texto: "Solo se cancelan factores iguales arriba y abajo." }); return; }
    const t = { num: [...tachadas.num], den: [...tachadas.den] };
    t[sel.lado].push(sel.idx); t[lado].push(idx);
    setTachadas(t); setGato(null);
    setRetro({ estado: "bien", texto: "Factor común arriba y abajo: se cancela, porque multiplica a todo." });
  }

  function factorizar() {
    if (!fr.fact) { limpio.current = false; setRetro({ estado: "mal", texto: "Aquí no hay nada que factorizar más: x + 5 no tiene factor común." }); return; }
    setFactorizada(true); setSel(null); setTachadas({ num: [], den: [] }); setGato(null);
    setRetro({ estado: "bien", texto: "Factorizada: ahora cada ficha multiplica a todo su lado." });
  }

  function cerrar() {
    if (pendientes() || (fr.fact && !factorizada)) {
      limpio.current = false;
      setRetro({ estado: "mal", texto: fr.fact && !factorizada ? "Arriba y abajo esconden un factor común. Factoriza primero." : "Aún queda un factor igual arriba y abajo." });
      return;
    }
    const ok = limpio.current;
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: fr.id, ok, respuesta: fr.resultado ?? "no se cancela", orden: i + 1 });
    if (!ok) onFallo?.({ item: fr.id });
    setListo(true);
    setRetro({ estado: "bien", texto: fr.resultado ? "Simplificada. Lo que queda ya no comparte factores." : "Bien: aquí no se cancela nada. (x + 5)/x se queda así." });
  }

  function seguir() {
    if (i + 1 < FRACCIONES.length) { setI(i + 1); setFactorizada(false); setSel(null); setTachadas({ num: [], den: [] }); setRetro(null); setGato(null); setListo(false); limpio.current = true; return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / FRACCIONES.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6, padding: "10px 6px 8px" }}>
          <Mascota especie="gato" puestos={["gafas"]} tamano={180} animo="tranquila" titulo="El gato con gafas, que comprueba con números" style={{ flex: "none" }} />
          <div style={{ display: "grid", justifyItems: "center", gap: 6, flex: "none", paddingBottom: 6 }}>
            <Ilustrado id="libreta-anillada" alto={80} />
            <Ilustrado id="calculadora" alto={62} />
          </div>
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">El aprendiz simplifica fracciones tachando arriba y abajo. El gato con gafas comprueba cada tachón con x\u00a0=\u00a01.</p>
        <h2 className="tt-consigna">Cancela solo lo que se puede cancelar.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  const Ficha = ({ lado, p, j }) => (
    <button type="button" className="h11-ficha tt-cae" data-tipo={p.f ? "f" : "t"} data-ficha={`${lado}-${j}`} data-tachada={tachadas[lado].includes(j) ? "1" : undefined}
      aria-pressed={sel?.lado === lado && sel.idx === j} disabled={listo || tachadas[lado].includes(j)} onClick={() => tocar(lado, j)}
      aria-label={`${lado === "num" ? "Arriba" : "Abajo"}: ${p.t} (${p.f ? "factor" : "término"})`}>
      <Formula tex={p.t} />
    </button>
  );

  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h11-barra" aria-label={`Fracción ${i + 1} de ${FRACCIONES.length}`}>
        {FRACCIONES.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="tt-pizarra h11-escena" data-escena>
        <div className="h11-frac" key={`${i}-${factorizada}`}>
          <div className="h11-piso">{num.map((p, j) => <Ficha key={j} lado="num" p={p} j={j} />)}</div>
          <div className="h11-raya" aria-hidden="true" />
          <div className="h11-piso">{den.map((p, j) => <Ficha key={j} lado="den" p={p} j={j} />)}</div>
        </div>
        <div className="h11-leyenda" aria-hidden="true"><span data-t="f">factor (multiplica)</span><span data-t="t">término (suma)</span></div>
        {listo && fr.resultado && <p style={{ margin: 0 }}>Queda: <Formula tex={fr.resultado} /></p>}
        <div className="h11-gato">
          <Mascota especie="gato" puestos={["gafas"]} tamano={96} animo={gato ? "triste" : listo ? "feliz" : "tranquila"} style={{ flex: "none" }} />
          <p className="tt-texto" style={{ fontSize: 15 }}>{gato ?? (listo ? "Comprobado con x = 1: da lo mismo." : "Toca una ficha de arriba y una de abajo.")}</p>
        </div>
      </div>
      <p className="tt-texto--2" style={{ margin: 0, fontSize: 15 }}>{fr.mini}</p>
      {!listo && <h2 className="tt-consigna">Toca arriba y abajo lo que se cancela.</h2>}
      {!listo && (
        <div className="h11-acciones">
          <button type="button" className="tt-boton" onClick={factorizar} disabled={factorizada || !hayTerminos} data-factorizar>Factorizar primero</button>
          <button type="button" className="tt-boton" onClick={cerrar} data-cerrar>{tachadas.num.length ? "Ya está simple" : "No se cancela nada"}</button>
        </div>
      )}
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      <BarraAccion>
        {listo ? <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < FRACCIONES.length ? "Siguiente fracción" : "Terminar"}</button> : <span />}
      </BarraAccion>
    </div>
  );
}
