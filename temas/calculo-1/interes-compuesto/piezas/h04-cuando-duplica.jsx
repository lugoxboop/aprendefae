/*
 * c1-int-h04 · ¿CUÁNDO SE DUPLICA? (Gen) — I4 despejar el tiempo con logaritmos. Difícil, 50 FP. (M1)
 *
 * Ingenio: la pizarra muestra la deuda AÑO A AÑO como barras (una por cada 31 de diciembre) y
 * la META a guiones (el doble, el triple…). El analista escribe el tiempo t. Su número se PRUEBA
 * en el modelo: aparece una guía en su t y la frase «en t = 8,7 la deuda es 290 de 300»: el
 * estudiante ve si se quedó corto o se pasó, sin que se le diga la respuesta. Al acertar, la
 * guía se pone violeta, toca la meta justo en la curva del modelo, y la barra de ese año se
 * enciende: «la meta llega en el año 10» (cuando ya se superó el doble).
 * Errores del plan: E-I3 t = ln 2 / r sin el ln(1 + r/n) (c1, c4), contar periodos en vez de años
 * (c2: semestres), duplicar cuando se pedía triplicar (c3), no aislar antes de ln (c4).
 * Ejemplo que se retira (M4): c1 trae los dos pasos (divide entre P, aplica ln), c2 solo sus
 * nombres, c3 y c4 nada.
 * Progresión: anual duplicar → semestral duplicar → continua triplicar → anual de 200 a 500.
 * Hilo: la deuda pública (plan §1), mismo papel; Teo pregunta «¿cuándo?».
 * Respaldo: desvanecimiento de ejemplos resueltos (Renkl y Atkinson, 2003); comprobar la
 * respuesta en otra representación (el modelo evaluado en su t): autoexplicación con
 * retroalimentación (Chi et al., 1989).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_IC, CSS_OF, CSS_PR, EscenaM, Ilustrado, OTRO, PAPEL, Pizarra, Portada, PreguntaAprox, Progreso, Teo, d, leerDecimal, monto, useRonda } from "./comun-hacer.jsx";

const u = (v) => v.toFixed(1).replace(".", ",");

export const CASOS = [
  { id: "c1", P: 150, meta: 300, tasa: 8, n: 1, pide: "¿En cuántos años se duplica?", tex: "300 = 150\\,(1{,}08)^{t}", x: 14, y: [0, 500], marcasY: 100,
    guia: ["\\text{1. divide entre 150}", "\\text{2. aplica } \\ln"],
    tipicos: [{ valor: Math.log(2) / 0.08, retro: "Usaste ln 2 / 0,08. Falta ln(1,08): t = ln 2 / ln 1,08." }, { valor: 2 / 0.08, retro: "Sin logaritmos no baja el exponente. Aplica ln a los dos lados." }, { valor: Math.log(300) / Math.log(1.08), tol: 0.5, retro: "Aísla primero: 300/150 = 2; luego ln." }] },
  { id: "c2", P: 80, meta: 160, tasa: 10, n: 2, pide: "¿En cuántos años se duplica?", tex: "160 = 80\\left(1 + \\tfrac{0{,}10}{2}\\right)^{2t}", x: 10, y: [0, 240], marcasY: 40,
    guia: ["\\text{aísla}", "\\ln", "\\text{divide}"],
    tipicos: [{ valor: Math.log(2) / Math.log(1.05), retro: "Esos son semestres. El exponente es 2t: divide entre 2." }, { valor: Math.log(2) / 0.1, retro: "Falta ln(1,05): t = ln 2 / (2 · ln 1,05)." }, { valor: Math.log(2) / Math.log(1.1), retro: "Capitaliza cada semestre: la base es 1,05 y el exponente 2t." }] },
  { id: "c3", P: 60, meta: 180, tasa: 5, n: Infinity, pide: "¿En cuántos años se triplica?", tex: "180 = 60\\,e^{0{,}05t}", x: 30, y: [0, 300], marcasY: 60,
    guia: null,
    tipicos: [{ valor: Math.log(2) / 0.05, retro: "Ese es el tiempo de duplicación. Aquí se triplica: ln 3." }, { valor: 3 / 0.05, retro: "Bajaste el exponente sin ln. Es t = ln 3 / 0,05." }, { valor: Math.log(3) / 5, retro: "Usaste r = 5. El 5 % es 0,05." }] },
  { id: "c4", P: 200, meta: 500, tasa: 7, n: 1, pide: "¿En cuántos años llega a 500?", tex: "500 = 200\\,(1{,}07)^{t}", x: 18, y: [0, 800], marcasY: 200,
    guia: null,
    tipicos: [{ valor: Math.log(2.5) / 0.07, retro: "Usaste ln 2,5 / 0,07. Falta ln(1,07) abajo." }, { valor: Math.log(500) / Math.log(1.07), tol: 0.5, retro: "Aísla primero: 500/200 = 2,5; luego ln." }, { valor: 2.5 / 0.07, retro: "Sin ln no baja el exponente: t = ln 2,5 / ln 1,07." }] },
].map((c) => {
  const r = c.tasa / 100;
  const f = (t) => monto(c.P, r, c.n, t);
  const k = c.meta / c.P;
  const t = c.n === Infinity ? Math.log(k) / r : Math.log(k) / (c.n * Math.log(1 + r / c.n));
  return { ...c, r, f, t, bien: `t ≈ ${u(t)} años: ahí la deuda toca ${c.meta}. En el año ${Math.ceil(t)} ya la pasó.` };
});

export default function H04CuandoDuplica({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-int-h04-cuando-duplica";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const c = CASOS[ronda.paso];
  const [intento, setIntento] = useState(null);
  const [probado, setProbado] = useState(null);
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_IC;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<EscenaM izq={{ id: "edificio-gobierno", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "pila-monedas", alto: 96 }} alto={214} />}
        papel={PAPEL}
        contexto="Hacienda quiere saber en cuánto tiempo cada deuda llega a su meta: el doble, el triple. Cifras de ejemplo."
        reto="Escribe en cuántos años la deuda llega a la meta." />
    );
  }

  const años = Array.from({ length: c.x + 1 }, (_, a) => a);
  const tLlega = Math.ceil(c.t - 1e-9);
  const ve = listo ? c.t : probado;
  const dentro = ve != null && ve >= 0 && ve <= c.x;
  function resuelta({ ok, respuesta }) { ronda.anotar(c.id, ok, respuesta); }
  function fallo() { setProbado(intento); onFallo?.({ item: c.id }); }
  function seguir() { setIntento(null); setProbado(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={c.id}>
        <div style={{ display: "grid", justifyItems: "center" }}><Teo tamano={64} animo={listo ? "feliz" : "tranquila"} /><Ilustrado id="calendario-pared" alto={30} /></div>
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Deuda {ronda.paso + 1} de {CASOS.length} · miles de millones</p>
          <p className="eo-frase">Debe <b style={{ color: "#F2C14E" }}>{c.P}</b> al <b style={{ color: "#F592CF" }}>{c.tasa} %</b> anual, capitalización {c.n === 1 ? "anual" : c.n === 2 ? "semestral" : "continua"}. Meta: <b>{c.meta}</b>.</p>
        </div>
      </div>
      <Pizarra x={[0, c.x]} y={c.y} marcas={c.x > 20 ? 5 : 2} marcasY={c.marcasY} alto={230} margenIzq={38} rotuloX="" rotuloY=""
        titulo={`La deuda año a año y la meta de ${c.meta}${listo ? `; la toca en t ≈ ${d(c.t, 1)}` : ""}`}
        curvas={[{ f: c.f, color: "s", ancho: 2, desde: 0, hasta: c.x, opacidad: 0.55 }]}
        rectas={[{ m: 0, b: c.meta, color: "k", guion: true }]}
        segmentos={[
          ...años.map((a) => ({ x1: a, y1: 0, x2: a, y2: Math.min(c.f(a), c.y[1]), color: listo && a === tLlega ? "ok" : listo && a > c.t ? "tenue" : "e", ancho: c.x > 20 ? 4 : 7 })),
          ...(dentro ? [{ x1: ve, y1: 0, x2: ve, y2: Math.min(c.f(ve), c.y[1]), color: listo ? "s" : "#F28B6A", guion: true, ancho: 2.5 }] : []),
        ]}
        puntos={dentro ? [{ id: "v", x: ve, y: Math.min(c.f(ve), c.y[1]), color: listo ? "s" : "#F28B6A", etiqueta: listo ? `t ≈ ${u(c.t)}` : `t = ${u(ve)}`, dx: ve > c.x * 0.6 ? -70 : 8, dy: -12 }] : []}
        leyenda={[{ texto: "deuda cada año", color: "#4FC9E0" }, { texto: `meta: ${c.meta}`, color: "#F2C14E", guion: true }]} />
      {probado != null && !listo && (
        <p className="of-texto" style={{ fontSize: 15, textAlign: "center", margin: 0 }} data-prueba>
          En t = {d(probado, 1)} la deuda es <b>{probado >= 0 && probado < 500 ? d(c.f(probado), 1) : "—"}</b>, no {c.meta}: {c.f(probado) < c.meta ? "te quedaste corto." : "te pasaste."}
        </p>
      )}
      <div className="eo-formula"><Formula tex={c.tex} /><small>{c.pide}</small></div>
      {c.guia && !listo && (
        <div className="ea-hoja" style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }} aria-label="Pasos de ayuda">
          {c.guia.map((g) => <span key={g} style={{ fontSize: 17 }}><Formula tex={g} /></span>)}
        </div>
      )}
      {!listo && <h2 className="of-consigna">Escribe t en años, con una cifra decimal.</h2>}
      <div onChange={(e) => { const v = leerDecimal(e.target.value); setIntento(Number.isFinite(v) ? v : null); }}>
        <PreguntaAprox key={c.id + "q"} pedida={c.t} tol={0.06} mostrar={u(c.t)} tipicos={[...c.tipicos, OTRO("Ese no es. Aísla la potencia, aplica ln y despeja t.")]} retroBien={c.bien}
          onResuelta={resuelta} onFallo={fallo} sufijo="años" etiqueta="Tiempo t en años" />
      </div>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
