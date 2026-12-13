/*
 * pc-ea-h07 · LA LIBRETA DE EXPONENTES (Gen) — A6, A7 y A8, encuentra el error (M2). Medio.
 *
 * Ingenio: el pasante simplificó potencias en su libreta. El analista decide
 * si cada línea está bien o tiene error y, si la tiene, escribe la correcta.
 * Después la línea SE DESPLIEGA en factores (el SIM «cuenta los factores» del
 * Aprender A6): x²·x³ se abre en x·x · x·x·x y se cuentan 5. Así la regla
 * llega con su porqué y el error se ve (E-A6, E-A7, E-A8). En la división dos
 * factores de arriba se tachan con dos de abajo.
 * Plan §6: en las leyes, la escena es el despliegue (sin mascota dentro); el
 * conejo y el gato quedan en la cabecera.
 * Respaldo: ejemplos con errores (Große y Renkl, 2007) + regla con su porqué.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { COLOR, CSS_OF, Conejo, Gato, Ilustrado, Portada, Progreso, RetroOF } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";

/* grupos: listas de factores (texto) que se multiplican; abajo: divisor (para ÷). */
export const LINEAS = [
  { id: "l1", tex: "x^2\\cdot x^3=x^6", error: true, pedida: "x^5", grupos: [["x", "x"], ["x", "x", "x"]], cuenta: "5 factores x → x⁵",
    retroJuicio: { bien: "Despliega: x·x por x·x·x. ¿Son seis factores?", mal: "" }, retro: "x⁵: se suman los exponentes, 2 + 3, porque se cuentan factores.",
    tipicos: [{ resp: "x^6", retro: "Los exponentes no se multiplican: cuenta los factores x." }] },
  { id: "l2", tex: "2^3\\cdot 2^4=4^7", error: true, pedida: "2^7", grupos: [["2", "2", "2"], ["2", "2", "2", "2"]], cuenta: "7 factores 2 → 2⁷",
    retroJuicio: { bien: "4⁷ multiplica cuatros. Aquí solo hay doses: la base no cambia.", mal: "" }, retro: "2⁷: la base se queda en 2; se suman los exponentes.",
    tipicos: [{ resp: "4^7", retro: "La base no se multiplica: siguen siendo factores 2." }, { resp: "2^12", retro: "3 + 4, no 3·4: se cuentan los factores." }] },
  { id: "l3", tex: "x^5\\cdot x=x^6", error: false, grupos: [["x", "x", "x", "x", "x"], ["x"]], cuenta: "6 factores x → x⁶",
    retroJuicio: { bien: "Bien visto: x es x¹, y 5 + 1 = 6.", mal: "Está bien: x es x¹; cuenta 5 + 1 factores." } },
  { id: "l4", tex: "(x^2)^3=x^5", error: true, pedida: "x^6", grupos: [["x", "x"], ["x", "x"], ["x", "x"]], cuenta: "3 grupos de 2 → x⁶",
    retroJuicio: { bien: "(x²)³ son tres copias de x². ¿Cuántas x hay?", mal: "" }, retro: "x⁶: potencia de una potencia, 2·3 factores.",
    tipicos: [{ resp: "x^5", retro: "Son tres grupos de x², no x² por x³: 2·3." }, { resp: "x^8", retro: "2·3 = 6: cuenta tres grupos de dos." }] },
  { id: "l5", tex: "(2x)^3=2x^3", error: true, pedida: "8x^3", grupos: [["2", "x"], ["2", "x"], ["2", "x"]], cuenta: "2·2·2 y x·x·x → 8x³",
    retroJuicio: { bien: "El cubo es de todo el paréntesis: el 2 también se repite.", mal: "" }, retro: "8x³: el 2 también sale tres veces, 2³ = 8.",
    tipicos: [{ resp: "2x^3", retro: "El 2 está dentro del paréntesis: también va al cubo." }, { resp: "6x^3", retro: "2³ es 2·2·2 = 8, no 2·3." }] },
  { id: "l6", tex: "x^6\\div x^2=x^3", error: true, pedida: "x^4", grupos: [["x", "x", "x", "x", "x", "x"]], abajo: ["x", "x"], cuenta: "6 − 2 = 4 factores quedan → x⁴",
    retroJuicio: { bien: "Al dividir se tachan factores: no se divide el exponente.", mal: "" }, retro: "x⁴: se restan los exponentes, 6 − 2.",
    tipicos: [{ resp: "x^3", retro: "6 ÷ 2 no: se tachan 2 factores de 6, quedan 4." }] },
];

const CSS = `
.h07-libreta { position: relative; padding: 18px 14px 12px 34px; border-radius: 10px; background: #fffbe9; color: #121418; font-size: 24px; text-align: center; box-shadow: 0 10px 24px rgba(0,0,0,.35);
  background-image: radial-gradient(circle at 14px 50%, #151a26 5px, transparent 6px), repeating-linear-gradient(#fffbe9 0 33px, #dfe6f2 33px 34px); background-size: 28px 26px, auto; background-repeat: repeat-y, repeat; }
.h07-libreta .katex { color: #121418; }
.h07-libreta .katex-html { white-space: nowrap; }
@media (max-width: 359px) { .h07-libreta { font-size: 20px; padding-left: 30px; } }
.h07-sello { position: absolute; right: 6px; top: -12px; background: #fffbe9; padding: 2px 7px; border: 2.5px solid currentColor; border-radius: 6px; font: 800 12px/1.2 "Geist Mono", monospace; transform: rotate(-7deg); }
.h07-despliegue { display: grid; gap: 8px; padding: 12px 10px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; }
.h07-grupos { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; align-items: center; }
.h07-grupo { display: flex; gap: 3px; padding: 4px; border-radius: 10px; border: 1.5px dashed #F592CF; }
.h07-f { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 8px; background: rgba(79,201,224,.16); border: 1.5px solid #4FC9E0; color: #F4F5F7; font: 700 16px/1 "Geist Mono", monospace; }
.h07-f[data-num="1"] { background: rgba(242,193,78,.16); border-color: #F2C14E; }
.h07-f[data-tachado="1"] { opacity: .5; background-image: linear-gradient(135deg, transparent 45%, #F28B6A 45% 55%, transparent 55%); }
.h07-cuenta { text-align: center; font: 700 15px/1.3 "Geist Mono", monospace; color: #F592CF; }
`;

function Factor({ f, k, tachado }) {
  return <span className="h07-f of-cae" data-num={/\d/.test(f) ? "1" : "0"} data-tachado={tachado ? "1" : "0"} style={{ animationDelay: `${k * 70}ms` }}>{f}</span>;
}

export default function H07LibretaExponentes({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(LINEAS.length, terminar);
  const id = pieza?.id ?? "pc-ea-h07-libreta-exponentes";
  const [juicio, setJuicio] = useState(null); // "bien" | "error"
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Conejo tamano={100} style={{ flex: "none" }} />
            <Ilustrado id="bitacora" alto={64} style={{ flex: "none", marginBottom: 22 }} />
            <Gato tamano={88} style={{ flex: "none" }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="Para el informe de crecimiento del fondo, el pasante simplificó potencias en su libreta. Algunas líneas tienen error; otras no."
        reto="Revisa cada línea: ¿está bien o tiene error?" />
    );
  }

  const l = LINEAS[ronda.paso];
  const abierto = ronda.resuelto || (juicio === "error" && l.error);
  function juzgar(v) {
    if (juicio) return;
    setJuicio(v);
    const acierta = (v === "error") === l.error;
    if (!l.error) { setRetro({ estado: acierta ? "bien" : "mal", texto: l.retroJuicio[acierta ? "bien" : "mal"] }); if (!acierta) onFallo?.({ item: l.id }); ronda.anotar(l.id, acierta, v); return; }
    if (!acierta) { onFallo?.({ item: l.id }); setRetro({ estado: "mal", texto: `Sí tiene error. ${l.retroJuicio.bien}` }); setJuicio("error-tarde"); return; }
    setRetro({ estado: "bien", texto: l.retroJuicio.bien });
  }
  function seguir() { setJuicio(null); setRetro(null); ronda.seguir(); }
  const pidiendo = l.error && (juicio === "error" || juicio === "error-tarde");

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={LINEAS.length} resultados={ronda.resultados} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
        <Conejo tamano={84} animo={juicio ? (l.error ? "triste" : "feliz") : "tranquila"} style={{ flex: "none" }} />
        <div className="h07-libreta" key={l.id} style={{ flex: 1 }}>
          <Formula tex={l.tex} />
          {juicio && <span className="h07-sello of-cae" style={{ color: l.error ? "#c2410c" : "#0f766e" }}>{l.error ? "✗ ERROR" : "✓ BIEN"}</span>}
        </div>
      </div>
      {(abierto || (juicio && !l.error)) && (
        <div className="h07-despliegue" data-escena aria-label={`Despliegue en factores: ${l.cuenta}`}>
          <p className="of-rotulo" style={{ textAlign: "center" }}>Desplegado en factores</p>
          <div className="h07-grupos">
            {l.grupos.map((g, i) => (
              <span key={i} style={{ display: "contents" }}>
                {i > 0 && <span style={{ color: "#B6BBC5", fontSize: 18 }}>·</span>}
                <span className="h07-grupo">{g.map((f, k) => <Factor key={k} f={f} k={i * 4 + k} tachado={l.abajo && k < l.abajo.length} />)}</span>
              </span>
            ))}
          </div>
          {l.abajo && (
            <>
              <div style={{ height: 2, background: "#D7DAE0", margin: "0 20%" }} />
              <div className="h07-grupos"><span className="h07-grupo">{l.abajo.map((f, k) => <Factor key={k} f={f} k={k + 6} tachado />)}</span></div>
            </>
          )}
          <p className="h07-cuenta">{ronda.resuelto || !l.error ? l.cuenta : "Cuenta los factores."}</p>
        </div>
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
          <h2 className="of-consigna">Escribe la línea correcta (lado derecho).</h2>
          <PreguntaExpresion key={"q" + l.id} pedida={l.pedida} tipicos={l.tipicos} retroBien={l.retro} teclas={["x", "^", "²", "⌫"]} etiqueta="Resultado correcto"
            onResuelta={({ ok, respuesta }) => ronda.anotar(l.id, ok && juicio === "error", respuesta)} onFallo={() => onFallo?.({ item: l.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
