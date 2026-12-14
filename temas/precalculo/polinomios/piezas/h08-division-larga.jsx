/*
 * pc-po-h08 · COMPLETA LA DIVISIÓN LARGA (Gen) — P9. Difícil.
 *
 * Ingenio: la división larga es la de números (1 573 ÷ 12) con letras:
 * DIVIDE, MULTIPLICA, RESTA, BAJA. La división se arma en la galera de P9
 * (dividendo | divisor, cociente debajo del divisor), con el dividendo en
 * columnas por grado (x³ | x² | x | número), y los huecos se llenan en orden. Ejemplo que se
 * retira (M4): en dl1 los dos primeros pasos los hace Teo (se ven aparecer),
 * el analista sigue; en dl2 el analista divide y resta (los productos salen
 * solos); en dl3 primero pone los 0 que faltan en x³ − 8 (E-P8) y escribe el
 * cociente entero; dl4 deja residuo 3 (no «salió mal»: P10 lo retoma).
 * La fila que se resta va dentro de −( ): el menos va a TODOS sus términos
 * (E-P9), y la retro lo dice cuando solo se cambió el primero.
 * Respaldo: comparar con el procedimiento de números que ya dominan
 * (Rittle-Johnson y Star, 2007); ejemplo resuelto que se retira (Renkl y
 * Atkinson, 2003); contigüidad espacial (Mayer).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";
import { COL_GRADO, texT, textoP } from "./comun/evento.jsx";

/* ─── la división hecha (coeficientes densos de mayor a menor grado) ─── */
const aTerminos = (dense) => { const g = dense.length - 1; return dense.map((c, k) => [c, g - k]).filter(([c]) => c !== 0); };
export function dividir(D, d) {
  let R = [...D]; const gD = D.length - 1, gd = d.length - 1;
  const q = [], filas = [];
  while (R.length - 1 >= gd && R.some((c) => c !== 0)) {
    const gR = R.length - 1;
    const c = R[0] / d[0], e = gR - gd;
    q.push([c, e]);
    const prod = new Array(R.length).fill(0);
    d.forEach((dc, k) => { prod[k] += c * dc; });
    filas.push({ tipo: "prod", t: aTerminos(prod) });
    R = R.map((v, k) => v - prod[k]).slice(1);
    while (R.length > 1 && R[0] === 0 && R.length - 1 >= gd) R = R.slice(1);
    filas.push({ tipo: "resta", t: aTerminos(R) });
    if (R.length - 1 < gd) break;
  }
  return { q, filas, grado: gD };
}

export const ITEMS = [
  { id: "dl1", titulo: "Reparto de las sillas", D: [1, 5, 6], d: [1, 2],
    pasos: [
      { t: "q:0", auto: true, nota: "Divide: x² ÷ x = x. Va debajo del divisor: es el cociente." },
      { t: "p:0", auto: true, nota: "Multiplica: x · (x + 2) = x² + 2x, debajo de su columna." },
      { t: "r:0", preg: "Resta: cambia el signo a los dos, suma y baja el 6.", tipicos: [{ resp: "7x+6", retro: "Cambia el signo a los dos: 5x − 2x = 3x." }, { resp: "3x", retro: "Baja el 6: queda 3x + 6." }] },
      { t: "q:1", preg: "Divide: 3x ÷ x. ¿Qué va en el cociente?", tipicos: [{ resp: "3x", retro: "3x ÷ x = 3: la x se cancela." }] },
      { t: "p:1", auto: true, nota: "Multiplica: 3 · (x + 2) = 3x + 6." },
      { t: "r:1", preg: "Resta. ¿Cuál es el residuo?", tipicos: [{ resp: "12", retro: "6 − 6 = 0: el signo cambia en los dos." }] },
    ] },
  { id: "dl2", titulo: "Reparto de los refrigerios", D: [2, 3, -5], d: [1, -1],
    pasos: [
      { t: "q:0", preg: "Divide: 2x² ÷ x. ¿Qué va en el cociente?", tipicos: [{ resp: "2x^2", retro: "x² ÷ x = x: queda 2x." }, { resp: "2", retro: "x² ÷ x = x: queda 2x, no 2." }] },
      { t: "p:0", auto: true, nota: "Multiplica: 2x · (x − 1) = 2x² − 2x." },
      { t: "r:0", preg: "Resta y baja el −5.", tipicos: [{ resp: "x-5", retro: "Cambia el signo a los dos: 3x − (−2x) = 5x." }, { resp: "5x+5", retro: "El −5 baja tal cual: 5x − 5." }] },
      { t: "q:1", preg: "Divide: 5x ÷ x.", tipicos: [{ resp: "5x", retro: "5x ÷ x = 5." }] },
      { t: "p:1", auto: true, nota: "Multiplica: 5 · (x − 1) = 5x − 5." },
      { t: "r:1", preg: "Resta. ¿Cuál es el residuo?", tipicos: [{ resp: "-10", retro: "−5 − (−5) = 0." }] },
    ] },
  { id: "dl3", titulo: "Las cajas de material", D: [1, 0, 0, -8], d: [1, -2], huecos: true,
    pasos: [
      { t: "q", preg: "Escribe el cociente completo.", tipicos: [{ resp: "x^2+4", retro: "Falta el término en x: 2x² ÷ x = 2x." }, { resp: "x^2-2x+4", retro: "Al restar, −(−2x²) = +2x²: el segundo término es +2x." }, { resp: "x^2+2x-4", retro: "4x ÷ x = 4, y es +4." }] },
    ] },
  { id: "dl4", titulo: "Las mesas del almuerzo", D: [1, 3, 5], d: [1, 1],
    pasos: [
      { t: "q", preg: "Escribe el cociente.", tipicos: [{ resp: "x+3", retro: "Tras restar x² + x quedan 2x: el segundo es +2." }, { resp: "x+4", retro: "3x − x = 2x, y 2x ÷ x = 2." }] },
      { t: "r:1", preg: "¿Cuál es el residuo?", tipicos: [{ resp: "0", retro: "5 − 2 = 3: aquí sí sobra." }, { resp: "7", retro: "Cambia el signo a los dos: 5 − 2 = 3." }] },
    ] },
];
ITEMS.forEach((it) => { it.div = dividir(it.D, it.d); });

function pedidaDe(it, t) {
  const { q, filas } = it.div;
  if (t === "q") return textoP(q);
  const [k, n] = t.split(":"); const i = Number(n);
  if (k === "q") return textoP([q[i]]);
  const fila = filas[k === "p" ? 2 * i : 2 * i + 1];
  return fila.t.length ? textoP(fila.t) : "0";
}

const CSS = `
.h08-div { overflow-x: auto; padding: 12px 8px 10px; border-radius: 14px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35); }
.h08-div .katex { color: #121418; }
.h08-rej { display: grid; align-items: center; row-gap: 2px; min-width: max-content; margin: 0 auto; font-size: 17px; }
.h08-c { display: flex; align-items: center; justify-content: center; min-height: 34px; padding: 0 3px; }
.h08-etq { justify-content: flex-end; font: 700 12px/1.1 "Geist Mono", monospace; color: #565C66; padding-right: 6px; white-space: nowrap; }
.h08-divisor { justify-content: flex-start; border-left: 2.5px solid #121418; border-bottom: 2.5px solid #121418; padding: 0 6px 0 8px; color: #b3277f; white-space: nowrap; }
.h08-cociente { justify-content: flex-start; align-self: start; gap: 2px; border-left: 2.5px solid #121418; padding: 0 6px 0 8px; color: #1f7f99; font-weight: 700; white-space: nowrap; }
.h08-cociente .katex { color: #1f7f99; }
.h08-divisor .katex { color: #b3277f; }
@media (max-width: 420px) { .h08-rej { font-size: 15.5px; --h08-col: 31px; } .h08-c { padding: 0 2px; } .h08-divisor, .h08-cociente { padding: 0 3px 0 6px; } }
@media (max-width: 350px) { .h08-div { padding: 10px 4px 8px; } .h08-rej { font-size: 14px; --h08-col: 28px; } .h08-c { padding: 0 1px; } .h08-etq { font-size: 12px; padding-right: 3px; } .h08-divisor, .h08-cociente { padding: 0 2px 0 5px; } }
.h08-prod { background: rgba(245,146,207,.16); border-radius: 6px; }
.h08-raya { border-top: 2px solid #121418; }
.h08-hueco { display: inline-grid; place-items: center; min-width: 34px; height: 28px; border-radius: 7px; border: 2px dashed #6F86FF; color: #3b4fd0; font: 700 15px/1 "Geist Mono", monospace; background: rgba(111,134,255,.1); }
.h08-hueco[data-actual="1"] { border-style: solid; box-shadow: 0 0 0 3px rgba(111,134,255,.3); }
.h08-cab { font: 700 12px/1 "Geist Mono", monospace; letter-spacing: 0; color: #565C66; border-bottom: 3px solid; min-height: 20px; }
.h08-pasos { display: flex; gap: 6px; justify-content: center; flex-wrap: wrap; }
.h08-pasos span { padding: 3px 8px; border-radius: 999px; border: 1.5px solid #3A3F49; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h08-pasos span[data-on="1"] { border-color: #6F86FF; color: #F4F5F7; background: rgba(111,134,255,.18); }
.h08-cero { cursor: pointer; }
`;
const ETAPA = { q: "Divide", p: "Multiplica", r: "Resta y baja" };

export default function H08DivisionLarga({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-po-h08-division-larga";
  const [paso, setPaso] = useState(0);
  const [ceros, setCeros] = useState(() => new Set());
  const [fallo, setFallo] = useState(false);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="estiba-sillas" alto={92} style={{ flex: "none", marginBottom: 20 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="libro-contable" alto={70} style={{ flex: "none", marginBottom: 24 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="Teo reparte el material del evento entre mesas y grupos. Las cantidades son polinomios, y se dividen como con números: divide, multiplica, resta, baja."
        reto="Completa los huecos de la división larga." />
    );
  }

  const it = ITEMS[ronda.paso];
  const { q, filas, grado } = it.div;
  const faltanCeros = it.huecos && ceros.size < 2;
  const hechos = new Set(it.pasos.slice(0, paso).map((p) => p.t));
  const actual = it.pasos[paso];
  const visible = (t) => {
    if (ronda.resuelto) return true;
    if (actual?.auto && actual.t === t) return true;
    const enPasos = it.pasos.some((p) => p.t === t || (p.t === "q" && t.startsWith("q:")));
    if (!enPasos) {
      // filas que no son paso: en dl3/dl4 aparecen cuando el cociente está hecho
      const porQ = it.pasos.some((p) => p.t === "q");
      return porQ ? hechos.has("q") : true;
    }
    if (t.startsWith("q:") && it.pasos.some((p) => p.t === "q")) return hechos.has("q");
    return hechos.has(t);
  };
  const col = (e) => 2 + (grado - e); // columna de la rejilla para el grado e
  const COLS = grado + 2;
  const G = COLS + 1; // columna de la galera: divisor arriba, cociente debajo
  function celdas(terms, clave, extra = "", inicio = true) {
    const v = visible(clave);
    const esActual = actual && (actual.t === clave || (actual.t === "q" && clave.startsWith("q:")));
    if (!v) {
      const g0 = terms[0]?.[1] ?? 0, g1 = terms[terms.length - 1]?.[1] ?? 0;
      return [<span key={clave} className={`h08-c ${extra}`} style={{ gridColumn: `${col(g0)} / ${col(g1) + 1}` }}><span className="h08-hueco" data-actual={esActual ? "1" : "0"} data-hueco={clave}>?</span></span>];
    }
    if (!terms.length) return [<span key={clave} className={`h08-c ${extra} of-cae`} style={{ gridColumn: `${col(0)}` }}><Formula tex="0" /></span>];
    return terms.map((t, k) => (
      <span key={clave + k} className={`h08-c ${extra} of-cae`} style={{ gridColumn: `${col(t[1])}` }}>
        <Formula tex={texT(t, k === 0 && inicio)} />
      </span>
    ));
  }
  function resuelto(ok) {
    const ok1 = ok && !fallo;
    if (paso + 1 >= it.pasos.length) { ronda.anotar(it.id, ok1, "división completa"); setPaso(paso + 1); return; }
    setPaso(paso + 1);
    if (!ok) setFallo(true);
  }
  function avanzarAuto() { setPaso(paso + 1); if (paso + 1 >= it.pasos.length) ronda.anotar(it.id, !fallo, "división completa"); }
  function seguir() { setPaso(0); setCeros(new Set()); setFallo(false); ronda.seguir(); }
  const etapa = actual ? ETAPA[actual.t[0]] : null;
  const dividendo = it.huecos
    ? [[1, 3], ...(ceros.has(2) ? [[0, 2]] : [null]), ...(ceros.has(1) ? [[0, 1]] : [null]), [-8, 0]]
    : aTerminos(it.D);
  const divisorTex = textoP(aTerminos(it.d)).replace(/\^(\d)/g, "^$1");

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>Como 1 573 ÷ 12, pero con letras.</p>
        </div>
      </div>
      <div className="h08-pasos" aria-hidden="true">{["Divide", "Multiplica", "Resta y baja"].map((e) => <span key={e} data-on={etapa === e ? "1" : "0"}>{e}</span>)}</div>
      <div className="h08-div" key={it.id} data-escena role="img" aria-label={`División larga de ${textoP(aTerminos(it.D))} entre ${divisorTex}`}>
        <div className="h08-rej" style={{ gridTemplateColumns: `auto repeat(${COLS - 1}, minmax(var(--h08-col, 34px), auto)) auto` }}>
          <span className="h08-c h08-etq" style={{ gridColumn: 1 }} />
          {Array.from({ length: grado + 1 }, (_, k) => { const e = grado - k; return <span key={"cab" + e} className="h08-c h08-cab" style={{ gridColumn: col(e), borderColor: COL_GRADO(e) }}>{e === 0 ? "NÚM." : e === 1 ? "x" : `x${"²³"[e - 2]}`}</span>; })}
          <span className="h08-c h08-etq" style={{ gridColumn: 1 }} />
          {dividendo.map((t, k) => {
            const e = grado - k;
            if (t === null) {
              return <span key={"d" + k} className="h08-c h08-divid" style={{ gridColumn: col(e) }}>
                <button type="button" className="h08-hueco h08-cero" data-cero={e} onClick={() => setCeros((c) => new Set(c).add(e))} aria-label={`Poner 0 en la columna de ${e === 2 ? "x al cuadrado" : "x"}`}>+0?</button>
              </span>;
            }
            return <span key={"d" + k} className="h08-c h08-divid" style={{ gridColumn: col(e) }}><Formula tex={texT(t, k === 0)} /></span>;
          })}
          <span className="h08-c h08-divisor" style={{ gridColumn: G, gridRow: 2 }}><Formula tex={divisorTex} /></span>
          <span className="h08-c h08-cociente" style={{ gridColumn: G, gridRow: 3 }} aria-label="cociente">
            {!q.length ? null : it.pasos.some((p) => p.t === "q") && !visible("q:0")
              ? <span className="h08-hueco" data-actual={actual?.t === "q" ? "1" : "0"} data-hueco="q:0">?</span>
              : (() => {
                const n = q.findIndex((_, k) => !visible(`q:${k}`));
                const vistos = n < 0 ? q : q.slice(0, n);
                return <>
                  {vistos.length > 0 && <span key={vistos.length} className="of-cae"><Formula tex={textoP(vistos)} /></span>}
                  {q.slice(vistos.length).map((_, j) => { const k = vistos.length + j; return <span key={"h" + k} className="h08-hueco" data-actual={actual?.t === `q:${k}` ? "1" : "0"} data-hueco={`q:${k}`}>?</span>; })}
                </>;
              })()}
          </span>
          {!faltanCeros && filas.map((f, i) => {
            const clave = `${f.tipo === "prod" ? "p" : "r"}:${Math.floor(i / 2)}`;
            return (
              <div key={clave} style={{ display: "contents" }}>
                <span className={`h08-c h08-etq${f.tipo === "resta" ? " h08-raya" : ""}`} style={{ gridColumn: 1 }}>{f.tipo === "prod" ? "−(  )" : i === filas.length - 1 ? "residuo" : "queda"}</span>
                {celdas(f.t, clave, f.tipo === "prod" ? "h08-prod" : "h08-raya")}
              </div>
            );
          })}
        </div>
      </div>
      {faltanCeros ? (
        <>
          <h2 className="of-consigna">Faltan x² y x: toca cada hueco para poner su 0.</h2>
          <p className="of-caso">Como en 1 005: el 0 guarda el lugar para que las columnas no se corran.</p>
        </>
      ) : actual ? (
        actual.auto ? (
          <>
            <p className="of-caso" data-nota>Teo: {actual.nota}</p>
            <button type="button" className="of-boton of-boton--primario" data-auto onClick={avanzarAuto}>{it.pasos[paso + 1]?.auto ? "Ver el siguiente paso" : "Entendido, sigo yo"}</button>
          </>
        ) : (
          <>
            <h2 className="of-consigna">{actual.preg}</h2>
            <PreguntaExpresion key={`q${it.id}${paso}`} pedida={pedidaDe(it, actual.t)} mostrar={pedidaDe(it, actual.t)} tipicos={actual.tipicos ?? []}
              opciones={pedidaDe(it, actual.t) === "0" ? { reducida: false } : {}} retroBien="Ese es." teclas={["x", "²", "^", "+", "−", "⌫"]} etiqueta="Lo que va en el hueco"
              onResuelta={({ ok }) => resuelto(ok)} onFallo={() => { setFallo(true); onFallo?.({ item: it.id }); }} />
          </>
        )
      ) : null}
      {ronda.resuelto && (
        <p className="of-caso of-cae">{q.length && it.div.filas[it.div.filas.length - 1].t.length ? "Sobra un residuo de menor grado que el divisor: la división está completa." : "Residuo 0: el divisor cabe exacto."}</p>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
