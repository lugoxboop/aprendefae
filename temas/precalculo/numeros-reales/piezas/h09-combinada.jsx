/*
 * pc-num-h09 · LA OPERACIÓN DEL INFORME (Gen) — N11, operaciones combinadas con
 * fracciones. Difícil.
 *
 * Ingenio: ejemplos que se retiran (M4 de la skill; Renkl y Atkinson, 2003). Teo
 * deja resuelta la operación del informe en la hoja, y cada cuenta trae MENOS
 * pasos hechos: la 1 solo pide el último; la 2 y la 3, dos; la 4 y la 5, todo.
 * Cada hueco dice qué regla toca (autoexplicación: el analista lee «por qué» antes
 * de escribir el valor).
 * Errores del plan: aplicar la jerarquía a medias; E-N9 (3 + 6)/3 = 1 + 6
 * («tachar» en una suma); fracción de fracciones.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, Teo } from "./comun/oficina.jsx";

const H = "\\boxed{\\,?\\,}";
/* pasos: tex (con H donde va el hueco), res = valor del hueco, regla, hueco = true si lo escribe el analista. */
export const CUENTAS = [
  { id: "c1", tex: "\\left(\\tfrac12+\\tfrac13\\right)\\cdot\\tfrac65", pasos: [
    { tex: "=\\tfrac56\\cdot\\tfrac65", regla: "Paréntesis primero: ½ + ⅓ = 5/6." },
    { tex: `=${H}`, res: "1", hueco: true, regla: "Multiplica: arriba por arriba, abajo por abajo." }] },
  { id: "c2", tex: "\\tfrac23-\\tfrac14\\div\\tfrac38", pasos: [
    { tex: "=\\tfrac23-\\tfrac14\\cdot\\tfrac83", regla: "÷ va antes que −: por el recíproco." },
    { tex: `=\\tfrac23-${H}`, res: "2/3", hueco: true, regla: "Multiplica ¼ · 8/3 y simplifica.", tipicos: [{ resp: "3/32", retro: "Ese es ¼ · 3/8. La división ya se volvió · 8/3." }] },
    { tex: `=${H}`, res: "0", hueco: true, regla: "Ahora sí, la resta.", tipicos: [{ resp: "10/9", retro: "Restaste antes de dividir: ÷ tenía el turno." }] }] },
  { id: "c3", tex: "\\dfrac{3+6}{3}", pasos: [
    { tex: `=\\dfrac{${H}}{3}`, res: "9", hueco: true, regla: "La raya agrupa: primero la suma de arriba.", tipicos: [{ resp: "7", retro: "Tachaste el 3 dentro de una suma: no se puede." }] },
    { tex: `=${H}`, res: "3", hueco: true, regla: "Divide.", tipicos: [{ resp: "7", retro: "Tachar el 3 en una suma da 1 + 6: está mal." }] }] },
  { id: "c4", tex: "\\dfrac{\\tfrac12}{\\tfrac34}", pasos: [
    { tex: `=${H}`, res: "2/3", hueco: true, regla: "Fracción de fracciones: ½ ÷ ¾ = ½ · 4/3.", tipicos: [{ resp: "3/8", retro: "Multiplicaste ½ · ¾. Dividir es por el recíproco: ½ · 4/3." }, { resp: "3/2", retro: "Invertiste la de arriba. Se invierte la de abajo." }] }] },
  { id: "c5", tex: "1-\\left(\\tfrac12\\right)^2\\cdot\\tfrac43", pasos: [
    { tex: `=${H}`, res: "2/3", hueco: true, regla: "Potencia, luego ·, y la resta de último.", tipicos: [{ resp: "1", retro: "Restaste antes de multiplicar: (1 − ¼) · 4/3." }, { resp: "-1/3", retro: "Revisa (½)² = ¼, no ½." }] }] },
];

const CSS = `
.h09-hoja { position: relative; padding: 16px 14px 18px 40px; border-radius: 6px; background: #FBF8F0; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35);
  background-image: linear-gradient(90deg, transparent 30px, #E9A3A3 30px 32px, transparent 32px); }
.h09-linea { display: flex; align-items: center; min-height: 50px; padding: 6px 0; font-size: 1.15em; border-bottom: 1px solid #DCE5F0; }
.h09-linea[data-hueco="1"] .katex .boxed { border-color: #2747F5; border-style: dashed; color: #2747F5; }
.h09-linea[data-hecha="1"] { color: #1F7A6E; }
.h09-regla { display: grid; grid-template-columns: auto 1fr; gap: 8px; align-items: center; padding: 8px 12px; border-radius: 12px; background: rgba(111,134,255,.1); border: 1.5px solid #6F86FF; }
.h09-regla p { margin: 0; font: 600 15px/1.4 Geist, Inter, sans-serif; }
`;

export default function H09Combinada({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [hechos, setHechos] = useState([]);
  const [okCuenta, setOkCuenta] = useState(true);
  const [listo, setListo] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h09-combinada";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={165} style={{ flex: "none" }} />
            <Ilustrado id="carpeta-argollas" alto={92} style={{ flex: "none", marginBottom: 18 }} />
          </div>
        }
        papel="analista de la oficina de cooperación"
        contexto="El informe trae cinco operaciones con fracciones. Teo resolvió parte de cada una; cada vez deja menos pasos hechos."
        reto="Completa los pasos que faltan." />
    );
  }

  const c = CUENTAS[i];
  const huecos = c.pasos.map((p, k) => (p.hueco ? k : null)).filter((k) => k !== null);
  const actual = huecos.find((k) => !hechos.includes(k));
  const pasoActual = actual !== undefined ? c.pasos[actual] : null;
  const visibles = c.pasos.filter((p, k) => !p.hueco || hechos.includes(k) || k === actual);

  function resolver({ ok, respuesta }) {
    const okT = okCuenta && ok;
    const nuevos = [...hechos, actual];
    setHechos(nuevos);
    if (nuevos.length < huecos.length) { setOkCuenta(okT); return; }
    setResultados((r) => [...r, okT]);
    detalle.current.push({ item: c.id, ok: okT, respuesta, orden: i + 1 });
    setListo(true);
  }
  function seguir() {
    if (i + 1 < CUENTAS.length) { setI(i + 1); setHechos([]); setOkCuenta(true); setListo(false); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / CUENTAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }
  const conValor = (p, k) => (p.hueco && hechos.includes(k) ? p.tex.replace(H, `\\mathbf{${p.res.includes("/") ? `\\tfrac{${p.res.split("/")[0]}}{${p.res.split("/")[1]}}` : p.res}}`) : p.tex);
  const hechosTeo = c.pasos.filter((p) => !p.hueco).length;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={CUENTAS.length} resultados={resultados} etiqueta={`Operación ${i + 1} de ${CUENTAS.length}`} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
        <Teo tamano={92} animo={listo ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <p className="of-texto of-texto--2" style={{ paddingBottom: 8 }}>
          {hechosTeo ? `Teo dejó ${hechosTeo} ${hechosTeo === 1 ? "paso hecho" : "pasos hechos"}. El resto es tuyo.` : huecos.length > 1 ? "Teo solo marcó los pasos; todos los valores son tuyos." : "Esta la haces solo, de principio a fin."}
        </p>
      </div>
      <div className="h09-hoja" data-escena key={c.id} role="group" aria-label="La hoja del informe">
        <div className="h09-linea"><Formula tex={c.tex} /></div>
        {visibles.map((p) => {
          const k = c.pasos.indexOf(p);
          return <div key={k} className="h09-linea of-cae" data-hueco={k === actual ? "1" : undefined} data-hecha={p.hueco && hechos.includes(k) ? "1" : undefined}><Formula tex={conValor(p, k)} /></div>;
        })}
      </div>
      {pasoActual && (
        <>
          <div className="h09-regla of-cae" key={`r${i}-${actual}`}><span className="of-rotulo" style={{ color: "#C9D2FF" }}>Regla</span><p>{pasoActual.regla}</p></div>
          <h2 className="of-consigna">¿Qué valor va en el recuadro?</h2>
          <PreguntaNumero key={`q${i}-${actual}`} pedida={pasoActual.res} simplificada tipicos={pasoActual.tipicos ?? []} retroBien="Correcto." etiqueta="Valor del recuadro"
            retroDistinto="Sigue la regla de arriba, paso a paso." onResuelta={resolver} onFallo={() => onFallo?.({ item: c.id })} />
        </>
      )}
      {listo && (
        <>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Gato tamano={80} animo="feliz" style={{ flex: "none" }} />
            <p className="of-texto of-texto--2">Resultado: {c.pasos[c.pasos.length - 1].res}. Jerarquía completa, sin tachar en sumas.</p>
          </div>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{i + 1 < CUENTAS.length ? "Siguiente operación" : "Terminar"}</button></BarraAccion>
        </>
      )}
    </div>
  );
}
