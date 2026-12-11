/*
 * pc-de-h08 · LA TABLA DE SIGNOS (Gen) — D8 cuadráticas por factores y D9 x² < 9. Medio, 25 FP.
 *
 * Ingenio: la desigualdad llega ya pasada a un lado y factorizada. Paso 1: el coordinador
 * llena la tabla de signos tocando cada casilla (? → + → −): primero cada factor, luego el
 * producto. Si una casilla falla, se marca y el gato dice qué número probar en esa
 * columna. Paso 2: con los signos del producto debajo de la recta, toca los tramos (y los
 * puntos de corte, si van) que cumplen. Al final, la solución en intervalo.
 * Porqué (plan D8): un producto solo cambia de signo donde un factor vale 0; entre dos
 * puntos de corte el signo no cambia, así que basta un número de prueba por columna.
 * Errores del plan: E-D9 (quedarse con x > 2 y x > 3), E-D10 (x² < 9 como x < ±3, t4),
 * factor con −x (t5).
 * Progresión: < 0 simple → ≥ 0 con puntos → factorizar primero → x² < 9 → factor 2 − x.
 * Respaldo: representación tabular que hace visible la regla de los signos (Ainsworth, 2006);
 * autoexplicación con el número de prueba (Chi et al., 1994).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Escena, Gato, Hoja, Portada, Progreso, RectaTocable, RetroOF, TablaSignos, mismoConjunto, leer, selAConjunto, selVacia, texIntervalo, useRonda } from "./comun/intervalos.jsx";

const S = (v) => (v > 0 ? "+" : "−");
/* factores: [{ tex, f }] · op: "<" | "≤" | ">" | "≥" (contra 0) */
export const CASOS = [
  { id: "t1", titulo: "Ganancia por taller", tex: "(x-2)(x-5) < 0", pasos: [], cortes: [2, 5], factores: [{ tex: "x-2", f: (x) => x - 2 }, { tex: "x-5", f: (x) => x - 5 }], op: "<", pedida: "(2,5)",
    tramosMal: { "(-∞,2)∪(5,∞)": "Esos son los tramos +. Se pide < 0: los −." } },
  { id: "t2", titulo: "Sillas por fila", tex: "(x+1)(x-3) \\ge 0", pasos: [], cortes: [-1, 3], factores: [{ tex: "x+1", f: (x) => x + 1 }, { tex: "x-3", f: (x) => x - 3 }], op: "≥", pedida: "(-∞,-1]∪[3,∞)",
    tramosMal: { "(-∞,-1)∪(3,∞)": "Los tramos van bien. ≥ 0 incluye donde vale 0: los puntos.", "[3,∞)": "Falta el otro tramo +: también a la izquierda de −1 (E-D9)." } },
  { id: "t3", titulo: "Cupos del hotel", tex: "x^2 - x - 6 > 0", pasos: ["x^2 - x - 6 = (x+2)(x-3)"], cortes: [-2, 3], factores: [{ tex: "x+2", f: (x) => x + 2 }, { tex: "x-3", f: (x) => x - 3 }], op: ">", pedida: "(-∞,-2)∪(3,∞)",
    tramosMal: { "(3,∞)": "x > 3 no es todo: a la izquierda de −2 también es +." } },
  { id: "t4", titulo: "El cuadrado del retraso", tex: "x^2 < 9", pasos: ["x^2 - 9 < 0", "(x+3)(x-3) < 0"], cortes: [-3, 3], factores: [{ tex: "x+3", f: (x) => x + 3 }, { tex: "x-3", f: (x) => x - 3 }], op: "<", pedida: "(-3,3)",
    tramosMal: { "(-∞,3)": "x < 3 incluye −5, y (−5)² = 25 no es menor que 9.", "(-∞,-3)∪(3,∞)": "Esos son los tramos +: x² > 9. Aquí x² < 9." } },
  { id: "t5", titulo: "Reparto de mesas", tex: "(2-x)(x+4) \\le 0", pasos: [], cortes: [-4, 2], factores: [{ tex: "x+4", f: (x) => x + 4 }, { tex: "2-x", f: (x) => 2 - x }], op: "≤", pedida: "(-∞,-4]∪[2,∞)",
    tramosMal: { "[-4,2]": "Ese tramo es +: 2 − x es positivo cuando x < 2." } },
];
const prueba = (cortes, k) => (k === 0 ? cortes[0] - 1 : k === cortes.length ? cortes[k - 1] + 1 : Math.round((cortes[k - 1] + cortes[k]) / 2 * 2) / 2);
const signos = (c) => {
  const cols = c.cortes.length + 1;
  const filas = c.factores.map((fa) => ({ tex: fa.tex, signos: Array.from({ length: cols }, (_, k) => S(fa.f(prueba(c.cortes, k)))) }));
  filas.push({ tex: c.factores.map((fa) => `(${fa.tex})`).join(""), signos: Array.from({ length: cols }, (_, k) => S(c.factores.reduce((p, fa) => p * fa.f(prueba(c.cortes, k)), 1))) });
  return filas;
};
const CICLO = { undefined: "+", "+": "−", "−": "+" };

const CSS = `
.h08-hoja { font-size: 22px; text-align: center; display: grid; gap: 2px; }
.h08-paso { font-size: 17px; color: #565C66; }
.h08-tabla { padding: 8px 6px; }
`;

export default function H08TablaSignos({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-de-h08-tabla-signos";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const c = CASOS[ronda.paso];
  const filas = signos(c);
  const [vals, setVals] = useState({});
  const [malas, setMalas] = useState({});
  const [fase, setFase] = useState("tabla");
  const [sel, setSel] = useState(() => selVacia(CASOS[0].cortes));
  const [limpio, setLimpio] = useState(true);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-corcho", alto: 92 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 74 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Unas cuentas de la cumbre dan desigualdades con x². Un producto solo cambia de signo donde un factor vale 0: basta probar un número por tramo."
        reto="Llena la tabla de signos y toca los tramos que cumplen." />
    );
  }

  function tocarCelda(i, k) {
    setRetro(null);
    setMalas((m) => { const n = { ...m }; delete n[`${i}-${k}`]; return n; });
    setVals((v) => ({ ...v, [i]: { ...(v[i] ?? {}), [k]: CICLO[v[i]?.[k]] } }));
  }
  function comprobarTabla() {
    const m = {};
    let primera = null;
    filas.forEach((f, i) => f.signos.forEach((sg, k) => { if (vals[i]?.[k] !== sg) { m[`${i}-${k}`] = true; if (!primera) primera = { i, k }; } }));
    if (!primera) { setMalas({}); setFase("recta"); setRetro({ estado: "bien", texto: "Tabla lista. Ahora elige en la recta lo que pide el signo." }); return; }
    setMalas(m); setLimpio(false); onFallo?.({ item: c.id });
    const x = prueba(c.cortes, primera.k);
    const vacia = vals[primera.i]?.[primera.k] === undefined;
    setRetro({ estado: "mal", texto: vacia ? "Faltan casillas por llenar (las marcadas)." : primera.i === filas.length - 1 ? "El producto: menos por menos da +; más por menos da −." : `Prueba x = ${String(x).replace(".", ",")} en ${c.factores[primera.i].tex}: ¿da positivo o negativo?` });
  }
  function tocarRecta({ tipo, k }) {
    setRetro(null);
    setSel((s) => tipo === "tramo" ? { ...s, tramos: s.tramos.map((v, i) => (i === k ? !v : v)) } : { ...s, puntos: s.puntos.map((v, i) => (i === k ? !v : v)) });
  }
  function comprobarRecta() {
    const dada = selAConjunto(c.cortes, sel), meta = leer(c.pedida).partes;
    if (mismoConjunto(dada, meta)) { setRetro({ estado: "bien", texto: `Solución: ${texIntervaloTxt(meta)}.` }); ronda.anotar(c.id, limpio, texIntervaloTxt(dada)); return; }
    setLimpio(false); onFallo?.({ item: c.id });
    const clave = Object.keys(c.tramosMal).find((t) => mismoConjunto(leer(t).partes, dada));
    const pideMenos = c.op === "<" || c.op === "≤", conIgual = c.op === "≤" || c.op === "≥";
    setRetro({ estado: "mal", texto: clave ? c.tramosMal[clave] : `Busca los tramos ${pideMenos ? "−" : "+"}${conIgual ? ", y los puntos de corte (ahí vale 0)" : "; los puntos no (ahí vale 0)"}.` });
  }
  function seguir() {
    const sig = CASOS[ronda.paso + 1];
    if (sig) setSel(selVacia(sig.cortes));
    setVals({}); setMalas({}); setFase("tabla"); setLimpio(true); setRetro(null); ronda.seguir();
  }
  const editable = fase === "tabla" ? filas.map((_, i) => i) : [];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Gato tamano={96} animo={ronda.resuelto ? "feliz" : "quieta"} style={{ flex: "none" }} />} der={{ id: "tablero-corcho", alto: 64, abajo: 24 }} alto={118} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1 }}><p className="of-rotulo">Cuenta {ronda.paso + 1} · {c.titulo}</p><p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>{fase === "tabla" ? "Paso 1: la tabla de signos." : "Paso 2: la recta."}</p></div>
      </Escena>
      <Hoja key={c.id}>
        <div className="h08-hoja"><Formula tex={c.tex} />{c.pasos.map((p) => <span key={p} className="h08-paso"><Formula tex={p} /></span>)}</div>
      </Hoja>
      <div className="dg-pizarra h08-tabla" data-escena>
        <TablaSignos cortes={c.cortes} filas={filas} valores={vals} editable={editable} onTocar={tocarCelda} malas={malas} deshabilitado={fase !== "tabla"} />
      </div>
      {fase === "tabla" && <h2 className="of-consigna">Toca cada casilla: + o −.</h2>}
      {fase === "recta" && (
        <div className="dg-pizarra of-cae">
          <RectaTocable cortes={c.cortes} sel={sel} onTocar={tocarRecta} deshabilitado={ronda.resuelto} debajo={filas[filas.length - 1].signos}
            titulo={`Recta de ${c.tex.replace(/\\/g, "")}: toca los tramos y puntos que cumplen`} />
          {ronda.resuelto && <p style={{ textAlign: "center", fontSize: 21, margin: "4px 0 2px" }}><Formula tex={texIntervalo(leer(c.pedida).partes)} /></p>}
        </div>
      )}
      {fase === "recta" && !ronda.resuelto && <h2 className="of-consigna">¿Qué tramos cumplen <Formula tex={`${c.op === "≤" ? "\\le" : c.op === "≥" ? "\\ge" : c.op}\\ 0`} />?</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {fase === "tabla" && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobarTabla} data-comprobar-tabla>Comprobar la tabla</button></BarraAccion>}
      {fase === "recta" && !ronda.resuelto && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobarRecta} data-comprobar-recta>Comprobar los tramos</button></BarraAccion>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
const texIntervaloTxt = (partes) => partes.map((p) => `${p.ac ? "[" : "("}${p.a === -Infinity ? "−∞" : String(p.a).replace("-", "−")}, ${p.b === Infinity ? "∞" : String(p.b).replace("-", "−")}${p.bc ? "]" : ")"}`).join(" ∪ ") || "∅";
