/*
 * pc-fac-h08 · MÉTODO AC, DE LA MANO A SOLO (Gen) — F7, trinomio ax² + bx + c. Difícil.
 *
 * Ejemplos que se retiran (Renkl y Atkinson; M4 de la skill). Cuatro etiquetas:
 *   1) 2x²+7x+3 — el ejemplo de Jane y Noether, completo salvo el resultado, con
 *      una autoexplicación («¿por qué 1 y 6?»);
 *   2) 3x²+10x+8 — faltan el par y el resultado;
 *   3) 2x²+5x−3 — faltan a·c, el par y el resultado;
 *   4) 6x²+x−2 — solo, sin pasos.
 * Los pasos usan las mismas palabras del video de Jane: «multiplicamos a·c»,
 * «partimos 7x en x + 6x», «agrupamos», «comprobar». El par se busca con las
 * ruedas de h07. Detecta E-F7: factores que dan x² y no ax² («¿dónde quedó el 2?»).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_TALLER, Expr, Ilustrado, Piso, RetroTT, Teo } from "./comun/taller.jsx";
import EntradaMate from "./comun/entrada.jsx";
import { revisar, poliDe } from "./comun/revisor.js";

const num = (n) => (n < 0 ? `−${-n}` : `${n}`);
const sg = (n) => (n < 0 ? `-${-n}` : `+${n}`);
const cx = (n) => (n === 1 ? "+x" : n === -1 ? "-x" : `${sg(n)}x`);

/* m, n: el par (m + n = b, m·n = a·c); g1/g2: cómo queda agrupado; huecos: qué completa el estudiante. */
export const RONDAS = [
  { id: "a1", a: 2, b: 7, c: 3, m: 1, n: 6, g1: "x(2x+1)", g2: "+3(2x+1)", final: "(2x+1)(x+3)", piso: { arriba: [2, 1], izq: [1, 3] }, huecos: ["final"], porque: true,
    mini: "Teo te muestra el método completo. Tú pones el resultado." },
  { id: "a2", a: 3, b: 10, c: 8, m: 4, n: 6, g1: "x(3x+4)", g2: "+2(3x+4)", final: "(3x+4)(x+2)", piso: { arriba: [3, 4], izq: [1, 2] }, huecos: ["par", "final"],
    mini: "Ahora te deja dos pasos: el par y el resultado." },
  { id: "a3", a: 2, b: 5, c: -3, m: -1, n: 6, g1: "x(2x-1)", g2: "+3(2x-1)", final: "(2x-1)(x+3)", huecos: ["ac", "par", "final"],
    mini: "Tres pasos tuyos. Ojo: c es negativo." },
  { id: "a4", a: 6, b: 1, c: -2, m: -3, n: 4, g1: "3x(2x-1)", g2: "+2(2x-1)", final: "(2x-1)(3x+2)", huecos: ["solo"],
    mini: "La última, tú solo: sin pasos a la vista." },
];
const xs = (n) => (n === 1 ? "x" : n === -1 ? "−x" : `${num(n)}x`);
const texEtq = (r) => `${r.a}x^2${cx(r.b)}${sg(r.c)}`;

const CSS = `
.h08-plano { position: relative; border-radius: 14px; overflow: hidden; background: #1B1E24; border: 1px solid #3A3F49; }
.h08-cab { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px 6px; }
.h08-etq { padding: 6px 12px; border-radius: 10px; background: #F4EBD6; color: #121418; }
.h08-etq .tt-t-cuad { color: #5B3FC4; } .h08-etq .tt-t-lin { color: #0B6E80; } .h08-etq .tt-t-cte { color: #8A5A00; }
.h08-pasos { list-style: none; margin: 0; padding: 4px 10px 12px; display: grid; gap: 8px; }
.h08-paso { display: grid; grid-template-columns: 28px 1fr; gap: 8px; align-items: start; padding: 8px; border-radius: 10px; background: #262A32; }
.h08-paso > b { width: 26px; height: 26px; display: grid; place-items: center; border-radius: 8px; background: #121418; font: 700 13px/1 "Geist Mono", monospace; color: #B6BBC5; }
.h08-paso[data-hueco="1"] { background: rgba(111,134,255,.12); outline: 2px dashed #6F86FF; outline-offset: -2px; }
.h08-paso[data-hecho="1"] > b { background: #4FC2B2; color: #0d1220; }
.h08-paso p { margin: 0 0 2px; font-size: 14px; color: #B6BBC5; }
.h08-paso .katex { white-space: nowrap; }
.h08-rojo { color: #F592CF; }
.h08-ruedas { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h08-rueda { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; gap: 4px; }
.h08-rueda button { height: 44px; border-radius: 10px; border: 1.5px solid #3A3F49; background: #1B1E24; color: #F4F5F7; font: 700 20px/1 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; }
.h08-rueda output { text-align: center; font: 700 22px/1 "Geist Mono", monospace; color: #F2C14E; }
.h08-medidor { display: flex; justify-content: space-between; gap: 8px; font-size: 14px; color: #B6BBC5; margin-top: 4px; }
.h08-medidor b[data-ok="1"] { color: #4FC2B2; }
.h08-porque { display: grid; gap: 6px; }
.h08-barra { display: flex; gap: 5px; } .h08-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h08-barra span[data-hecho="1"] { background: #4FC2B2; } .h08-barra span[data-hecho="0"] { background: #F28B6A; }
`;

export default function H08MetodoAC({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const r = RONDAS[i];
  const pendientes = r.huecos;
  const [k, setK] = useState(0); // índice del hueco en curso
  const [texto, setTexto] = useState("");
  const [p, setP] = useState(1);
  const [q, setQ] = useState(1);
  const [porque, setPorque] = useState(null);
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [listo, setListo] = useState(false);
  const [resultados, setResultados] = useState([]);
  const limpio = useRef(true);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-fac-h08-metodo-ac";
  const actual = listo ? null : pendientes[k];
  const hecho = (h) => !pendientes.includes(h) || pendientes.indexOf(h) < k || listo;
  const ac = r.a * r.c;

  function anotar(ok, respuesta) {
    setResultados((v) => [...v, ok]);
    detalle.current.push({ item: r.id, ok, respuesta, orden: i + 1 });
    if (!ok) onFallo?.({ item: r.id });
  }
  const avanzar = (msg) => { setRetro({ estado: "bien", texto: msg }); setTexto(""); setFallos(0); setK((v) => v + 1); };
  const fallar = (msg) => { limpio.current = false; setFallos((f) => f + 1); setRetro({ estado: "mal", texto: msg }); };

  function comprobar() {
    if (actual === "ac") {
      const v = poliDe(texto);
      if (!v) return setRetro({ estado: "mal", texto: "Escribe un número: a por c." });
      const n = v[0] ?? 0;
      if (n === ac) return avanzar(`a·c = ${r.a}·(${num(r.c)}) = ${num(ac)}.`);
      return fallar(n === r.a + r.c ? "Eso es a + c. El método multiplica: a·c." : n === -ac ? "Revisa el signo: c es negativo." : `a = ${r.a} y c = ${num(r.c)}. Multiplícalos.`);
    }
    if (actual === "par") {
      if (p * q === ac && p + q === r.b) return avanzar(`${num(p)} y ${num(q)}: multiplican ${num(ac)} y suman ${num(r.b)}. Partimos ${r.b === 1 ? "" : num(r.b)}x en ${xs(p)} ${q < 0 ? "−" : "+"} ${xs(Math.abs(q))}.`);
      if (p + q === r.b && p * q === r.c) return fallar(`Ese par multiplica c. Aquí se busca producto a·c = ${num(ac)}.`);
      return fallar(`Multiplican ${num(p * q)} y suman ${num(p + q)}. Busca ${num(ac)} y ${num(r.b)}.`);
    }
    /* final o solo */
    const res = revisar(texto, { pedida: texEtq(r), forma: "producto" });
    if (res.motivo === "vacio" || res.motivo === "ilegible") return setRetro({ estado: "mal", texto: res.motivo === "vacio" ? "Escribe tu respuesta en el campo." : "No logro leerlo. Revisa paréntesis y signos." });
    if (res.ok) { anotar(limpio.current && fallos === 0, texto); setListo(true); setRetro({ estado: "bien", texto: `Comprobar: ${r.final} da ${texEtq(r)}. Bien hecho.`.replace(/\^2/g, "²").replace(/-/g, "−") }); return; }
    const pv = poliDe(texto);
    if (pv && (pv[2] ?? 0) !== r.a && (pv[2] ?? 0) !== 0) return fallar(`Tus factores dan ${pv[2] === 1 ? "" : pv[2]}x², no ${r.a}x². ¿Dónde quedó el ${r.a}?`);
    fallar(res.motivo === "suma" ? "Aún es una suma. Saca el paréntesis repetido al frente." : "Multiplica tus factores: no da la etiqueta. Revisa los signos.");
  }

  function verRespuesta() {
    if (actual === "ac") { setTexto(""); setFallos(0); setRetro({ estado: "bien", texto: `a·c = ${num(ac)}.` }); setK((v) => v + 1); return; }
    if (actual === "par") { setP(r.m); setQ(r.n); setFallos(0); setRetro({ estado: "bien", texto: `El par: ${num(r.m)} y ${num(r.n)}.` }); setK((v) => v + 1); return; }
    anotar(false, "vio la respuesta"); setListo(true); setRetro({ estado: "bien", texto: `La respuesta: ${r.final}.`.replace(/-/g, "−") });
  }

  function seguir() {
    if (i + 1 < RONDAS.length) { setI(i + 1); setK(0); setTexto(""); setP(1); setQ(1); setPorque(null); setRetro(null); setFallos(0); setListo(false); limpio.current = true; return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / RONDAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena" style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 0, padding: "10px 6px 8px" }}>
          <Teo tamano={180} animo="tranquila" style={{ flex: "none" }} />
          <Ilustrado id="mesa-dibujo" alto={120} style={{ flex: "none", marginBottom: 8 }} />
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">Llegan etiquetas con un número delante de x². Teo usa el método ac: multiplica a·c, parte bx en dos y agrupa.</p>
        <h2 className="tt-consigna">Completa los pasos que faltan del método ac.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  const parMostrado = hecho("par") ? [r.m, r.n] : null;
  const solo = pendientes[0] === "solo";
  const necesitaPorque = r.porque && porque !== "ok";
  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h08-barra" aria-label={`Etiqueta ${i + 1} de ${RONDAS.length}`}>
        {RONDAS.map((x, j) => <span key={x.id} data-hecho={j < resultados.length ? (resultados[j] ? "1" : "0") : undefined} />)}
      </div>
      <div className="h08-plano" data-escena>
        <div className="h08-cab">
          <div className="h08-etq"><Expr partes={[[`${r.a}x^2`, "cuad"], [r.b < 0 ? "-" : "+"], [`${Math.abs(r.b) === 1 ? "" : Math.abs(r.b)}x`, "lin"], [r.c < 0 ? "-" : "+"], [`${Math.abs(r.c)}`, "cte"]]} etiqueta={texEtq(r)} /></div>
        </div>
        {!solo && (
          <ol className="h08-pasos">
            <li className="h08-paso" data-hueco={actual === "ac" ? "1" : undefined} data-hecho={hecho("ac") ? "1" : undefined}>
              <b>1</b><div><p>Multiplicamos a·c</p>{hecho("ac") ? <Formula tex={`${r.a}\\cdot${r.c < 0 ? `(${r.c})` : r.c}=${ac}`} /> : <Formula tex={`${r.a}\\cdot${r.c < 0 ? `(${r.c})` : r.c}=\\,?`} />}</div>
            </li>
            <li className="h08-paso" data-hueco={actual === "par" ? "1" : undefined} data-hecho={hecho("par") ? "1" : undefined}>
              <b>2</b><div><p>Par: multiplica {hecho("ac") ? num(ac) : "a·c"} y suma {num(r.b)}</p>{parMostrado ? <Formula tex={`${parMostrado[0]}\\ \\text{y}\\ ${parMostrado[1]}`} /> : <Formula tex="?\ \text{y}\ ?" />}</div>
            </li>
            <li className="h08-paso" data-hecho={hecho("par") ? "1" : undefined}>
              <b>3</b><div><p>Partimos {r.b === 1 ? "" : num(r.b)}x y agrupamos</p>
                {parMostrado ? <><Formula tex={`${r.a}x^2\\textcolor{#4FC9E0}{${cx(r.m)}${cx(r.n)}}${sg(r.c)}`} /><br /><Formula tex={`${r.g1}${r.g2}`} /></> : <Formula tex="\dots" />}</div>
            </li>
            <li className="h08-paso" data-hueco={actual === "final" ? "1" : undefined} data-hecho={listo ? "1" : undefined}>
              <b>4</b><div><p>El paréntesis repetido va al frente</p>{listo ? <Formula tex={r.final} /> : <Formula tex="?" />}</div>
            </li>
          </ol>
        )}
        {listo && r.piso && <div style={{ padding: "0 10px 12px" }}><Piso arriba={r.piso.arriba} izquierda={r.piso.izq} rotuloArriba={r.final.match(/\(([^)]+)\)/)[1].replace("+", " + ")} rotuloIzq={r.final.match(/\)\(([^)]+)\)/)[1].replace("+", " + ")} anchoMax={260} etiqueta={`Piso ${r.final}`} /></div>}
        {solo && !listo && <div style={{ display: "grid", justifyItems: "center", padding: "6px 10px 14px" }}><Teo tamano={120} animo="tranquila" /><p className="tt-rotulo">Sin pasos a la vista</p></div>}
        {solo && listo && <div style={{ display: "flex", justifyContent: "center" }}><Teo tamano={110} animo="feliz" /></div>}
        {solo && listo && <ol className="h08-pasos"><li className="h08-paso" data-hecho="1"><b>✓</b><div><p>a·c = −12 · par −3 y 4</p><Formula tex={`${r.g1}${r.g2}`} /><br /><Formula tex={`=${r.final}`} /></div></li></ol>}
      </div>
      <p className="tt-texto--2" style={{ margin: 0, fontSize: 15 }}>{r.mini}</p>

      {r.porque && actual === "final" && porque !== "ok" ? (
        <div className="h08-porque">
          <h2 className="tt-consigna">Antes: ¿por qué 1 y 6?</h2>
          <button type="button" className="tt-boton" data-porque="ok" onClick={() => { setPorque("ok"); setRetro({ estado: "bien", texto: "Eso: multiplican a·c = 6 y suman b = 7." }); }}>Multiplican 6 (a·c) y suman 7 (b)</button>
          <button type="button" className="tt-boton" data-porque="mal" disabled={porque === "mal"} onClick={() => { setPorque("mal"); setRetro({ estado: "mal", texto: "Al revés: 1 + 6 = 7 es b y 1·6 = 6 es a·c." }); }}>Suman 6 y multiplican 7</button>
        </div>
      ) : actual === "par" ? (
        <>
          <h2 className="tt-consigna">Busca el par: producto {num(ac)}, suma {num(r.b)}.</h2>
          <div className="h08-ruedas">
            {[["p", p, setP], ["q", q, setQ]].map(([nom, v, set]) => (
              <div key={nom} className="h08-rueda">
                <button type="button" aria-label={`Bajar ${nom}`} data-menos={nom} onClick={() => { let n = v - 1; if (n === 0) n = -1; set(Math.max(-12, n)); setRetro(null); }}>−</button>
                <output aria-live="polite" aria-label={`${nom} vale ${v}`}>{num(v)}</output>
                <button type="button" aria-label={`Subir ${nom}`} data-mas={nom} onClick={() => { let n = v + 1; if (n === 0) n = 1; set(Math.min(12, n)); setRetro(null); }}>+</button>
              </div>
            ))}
          </div>
          <div className="h08-medidor"><span>Producto <b data-ok={p * q === ac ? "1" : "0"}>{num(p * q)}</b></span><span>Suma <b data-ok={p + q === r.b ? "1" : "0"}>{num(p + q)}</b></span></div>
        </>
      ) : actual ? (
        <>
          <h2 className="tt-consigna">{actual === "ac" ? "Escribe cuánto da a·c." : solo ? "Factoriza la etiqueta con el método ac." : "Escribe la forma factorizada."}</h2>
          <EntradaMate valor={texto} onCambio={setTexto} onEnviar={comprobar} estado={retro?.estado} etiqueta={actual === "ac" ? "a por c" : "La forma factorizada"} />
        </>
      ) : null}
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      <BarraAccion>
        {listo ? <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < RONDAS.length ? "Siguiente etiqueta" : "Terminar"}</button>
          : necesitaPorque && actual === "final" ? <span />
          : fallos >= 2 ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <button type="button" className="tt-boton" onClick={verRespuesta} data-ver>Ver respuesta</button>
              <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>
            </div>
          ) : <button type="button" className="tt-boton tt-boton--primario" onClick={comprobar} data-comprobar>Comprobar</button>}
      </BarraAccion>
    </div>
  );
}
