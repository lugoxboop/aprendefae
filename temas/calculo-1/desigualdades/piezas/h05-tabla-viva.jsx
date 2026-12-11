/*
 * c1-des-h05 · LA TABLA DE SIGNOS VIVA (Gen) — D5 desigualdad polinomial. Medio, 25 FP.
 *
 * Ingenio: las proyecciones de votos del observatorio dan desigualdades con polinomios
 * (cifras de ejemplo). El analista tiene una SONDA: un deslizador que lleva x por la recta;
 * la columna de la tabla donde está x se ilumina y cada factor dice su valor y su signo.
 * Paso 1: llena la tabla tocando + / −. Paso 2 (revela): aparece la gráfica del polinomio;
 * los tramos por encima del eje (cian, línea llena) y por debajo (violeta, guiones)
 * coinciden con la fila del producto, y el punto de la sonda sube y baja cruzando en las
 * raíces. Paso 3: escribe el conjunto solución.
 * Idea del plan (D5): factorizar, puntos críticos, tabla de signos; el signo solo cambia
 * en las raíces. Errores: E-D2 (x² < 9 → x < 3) en t2; «dividir» entre x (t4).
 * Distinto de Precálculo h08 (allí se tocan los tramos): aquí hay sonda, tres factores y
 * la curva que confirma (el VID de Jane del plan, en interactivo).
 * Progresión: 2 factores → x² < 9 → 3 factores → x² > 5x → x³ − 4x.
 * Respaldo: múltiples representaciones ligadas, tabla ↔ gráfica (Ainsworth, 2006);
 * predecir antes de ver la gráfica (Butterfield y Metcalfe, 2001).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { Deslizador } from "../../comun/base.jsx";
import { BotonSeguir, CSS_C1H, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Escena, Gato, Hoja, PAPEL, Plano, Portada, PreguntaConjunto, Progreso, RetroOF, TablaSignos, num, useRonda } from "./comun-hacer.jsx";

const S = (v) => (v > 0 ? "+" : "−");
export const CASOS = [
  { id: "t1", titulo: "Ventaja del candidato A", tex: "(x+1)(x-3) < 0", pasos: [], cortes: [-1, 3], factores: [{ tex: "x+1", f: (x) => x + 1 }, { tex: "x-3", f: (x) => x - 3 }], op: "<",
    pedida: "(-1,3)", rx: [-3, 5], ry: [-5, 6], tipicos: [{ resp: "(-∞,-1)∪(3,∞)", retro: "Esos son los tramos +. Se pide < 0: el tramo −." }, { resp: "[-1,3]", retro: "< 0 estricto: en −1 y 3 vale 0, no entran." }] },
  { id: "t2", titulo: "El cuadrado del error", tex: "x^2 < 9", pasos: ["x^2 - 9 < 0", "(x+3)(x-3) < 0"], cortes: [-3, 3], factores: [{ tex: "x+3", f: (x) => x + 3 }, { tex: "x-3", f: (x) => x - 3 }], op: "<",
    pedida: "(-3,3)", rx: [-5, 5], ry: [-10, 8], tipicos: [{ resp: "(-∞,3)", retro: "x < 3 incluye −5, y (−5)² = 25 no es menor que 9 (E-D2)." }, { resp: "(-∞,-3)∪(3,∞)", retro: "Esos dan x² > 9. Aquí se pide menor." }] },
  { id: "t3", titulo: "Tres encuestadoras", tex: "x(x-2)(x+3) \\ge 0", pasos: [], cortes: [-3, 0, 2], factores: [{ tex: "x+3", f: (x) => x + 3 }, { tex: "x", f: (x) => x }, { tex: "x-2", f: (x) => x - 2 }], op: "≥",
    pedida: "[-3,0]∪[2,∞)", rx: [-4, 3], ry: [-8, 10], tipicos: [{ resp: "(-3,0)∪(2,∞)", retro: "≥ 0 incluye donde vale 0: −3, 0 y 2 van con corchete." }, { resp: "[2,∞)", retro: "Falta un tramo +: entre −3 y 0 también es positivo." }] },
  { id: "t4", titulo: "Votos contra gasto", tex: "x^2 > 5x", pasos: ["x^2 - 5x > 0", "x(x-5) > 0"], cortes: [0, 5], factores: [{ tex: "x", f: (x) => x }, { tex: "x-5", f: (x) => x - 5 }], op: ">",
    pedida: "(-∞,0)∪(5,∞)", rx: [-2, 7], ry: [-8, 10], tipicos: [{ resp: "(5,∞)", retro: "Dividir entre x pierde el tramo x < 0: no sabes su signo." }, { resp: "(0,5)", retro: "Ese es el tramo −. Se pide > 0." }] },
  { id: "t5", titulo: "Curva de participación", tex: "x^3 - 4x > 0", pasos: ["x(x^2 - 4) > 0", "x(x+2)(x-2) > 0"], cortes: [-2, 0, 2], factores: [{ tex: "x+2", f: (x) => x + 2 }, { tex: "x", f: (x) => x }, { tex: "x-2", f: (x) => x - 2 }], op: ">",
    pedida: "(-2,0)∪(2,∞)", rx: [-3, 3], ry: [-6, 6], tipicos: [{ resp: "(2,∞)", retro: "Falta un tramo +: entre −2 y 0 el producto también es +." }, { resp: "(-∞,-2)∪(0,2)", retro: "Esos son los tramos −. Se pide > 0." }] },
];
const prueba = (cortes, k) => (k === 0 ? cortes[0] - 1 : k === cortes.length ? cortes[k - 1] + 1 : (cortes[k - 1] + cortes[k]) / 2);
const prod = (c, x) => c.factores.reduce((p, fa) => p * fa.f(x), 1);
const filasDe = (c) => {
  const cols = c.cortes.length + 1;
  const filas = c.factores.map((fa) => ({ tex: fa.tex, signos: Array.from({ length: cols }, (_, k) => S(fa.f(prueba(c.cortes, k)))) }));
  filas.push({ tex: c.factores.map((fa) => (fa.tex === "x" ? "x" : `(${fa.tex})`)).join(""), signos: Array.from({ length: cols }, (_, k) => S(prod(c, prueba(c.cortes, k)))) });
  return filas;
};
const columnaDe = (cortes, x) => cortes.filter((c) => x > c).length;
const CICLO = { undefined: "+", "+": "−", "−": "+" };

const CSS = `
.h05-hoja { font-size: 22px; text-align: center; display: grid; gap: 2px; }
.h05-paso { font-size: 16px; color: #565C66; }
.h05-sonda { display: flex; flex-wrap: wrap; gap: 5px; justify-content: center; margin: 4px 0; }
.h05-sonda span { padding: 3px 8px; border-radius: 999px; border: 1.5px solid #3A3F49; font: 600 13.5px/1.3 "Geist Mono", monospace; color: #F4F5F7; }
.h05-sonda span[data-s="+"] { border-color: #4FC9E0; }
.h05-sonda span[data-s="−"] { border-color: #B9A4FF; border-style: dashed; }
.h05-sonda span[data-s="0"] { border-color: #F2C14E; }
.h05 .dg-signos { font-size: 14px; }
.h05 .dg-signos th { font-size: 11.5px; }
`;

export default function H05TablaViva({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-des-h05-tabla-viva";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const c = CASOS[ronda.paso];
  const filas = filasDe(c);
  const [x, setX] = useState(CASOS[0].rx[0] + 0.5);
  const [vals, setVals] = useState({});
  const [malas, setMalas] = useState({});
  const [fase, setFase] = useState("tabla");
  const [limpio, setLimpio] = useState(true);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_C1H + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "rotafolio", alto: 96 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 74 }} alto={214} />}
        papel={PAPEL}
        contexto="Las proyecciones de votos dan desigualdades con polinomios (cifras de ejemplo). El signo de un producto solo cambia donde un factor vale 0."
        reto="Con la sonda, llena la tabla de signos y escribe la solución." />
    );
  }

  const col = columnaDe(c.cortes, x);
  function tocarCelda(i, k) {
    setRetro(null);
    setMalas((m) => { const n = { ...m }; delete n[`${i}-${k}`]; return n; });
    setVals((v) => ({ ...v, [i]: { ...(v[i] ?? {}), [k]: CICLO[v[i]?.[k]] } }));
  }
  function comprobarTabla() {
    const m = {}; let primera = null;
    filas.forEach((f, i) => f.signos.forEach((sg, k) => { if (vals[i]?.[k] !== sg) { m[`${i}-${k}`] = true; if (!primera) primera = { i, k }; } }));
    if (!primera) { setMalas({}); setFase("curva"); setRetro({ estado: "bien", texto: "Tabla lista. Mira la curva: sube y baja justo en los cortes." }); return; }
    setMalas(m); setLimpio(false); onFallo?.({ item: c.id });
    const vacia = vals[primera.i]?.[primera.k] === undefined;
    const xp = prueba(c.cortes, primera.k);
    setRetro({ estado: "mal", texto: vacia ? "Faltan casillas (las marcadas)." : primera.i === filas.length - 1 ? "Producto: cuenta los −. Par da +, impar da −." : `Lleva la sonda a x = ${num(xp)}: ¿${c.factores[primera.i].tex} es + o −?` });
  }
  function seguir() {
    const sig = CASOS[ronda.paso + 1];
    if (sig) setX(sig.rx[0] + 0.5);
    setVals({}); setMalas({}); setFase("tabla"); setLimpio(true); setRetro(null); ronda.seguir();
  }
  const tramos = [c.rx[0], ...c.cortes, c.rx[1]].slice(0, -1).map((a, k, arr) => {
    const b = k + 1 < arr.length ? arr[k + 1] : c.rx[1];
    const pos = prod(c, (a + b) / 2) > 0;
    return { f: (t) => prod(c, t), desde: a, hasta: b, color: pos ? "e" : "s", guion: !pos };
  });
  const v = prod(c, x);

  return (
    <div className="of h05" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_C1H}{CSS}{`.h05 .dg-signos tr > *:nth-child(${col + 2}) { box-shadow: inset 0 0 0 2px #F2C14E; border-radius: 9px; }`}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Gato tamano={92} animo={ronda.resuelto ? "feliz" : "quieta"} style={{ flex: "none" }} />} der={{ id: "rotafolio", alto: 60, abajo: 24 }} alto={116} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1, minWidth: 0 }}><p className="of-rotulo">Proyección {ronda.paso + 1} · {c.titulo}</p><p className="of-texto" style={{ fontSize: 14, marginTop: 4 }}>{fase === "tabla" ? "Paso 1: la tabla, con la sonda." : fase === "curva" ? "Paso 2: la curva lo confirma." : "Listo."}</p></div>
      </Escena>
      <Hoja key={c.id}><div className="h05-hoja"><Formula tex={c.tex} />{c.pasos.map((p) => <span key={p} className="h05-paso"><Formula tex={p} /></span>)}</div></Hoja>
      <div className="dg-pizarra" data-escena>
        <div className="c1"><Deslizador etiqueta="Sonda" valor={x} min={c.rx[0]} max={c.rx[1]} paso={0.5} onCambio={setX} formato={(t) => `x = ${num(t)}`} color="#F2C14E" /></div>
        <div className="h05-sonda" aria-live="polite">
          {c.factores.map((fa) => { const y = fa.f(x); return <span key={fa.tex} data-s={y === 0 ? "0" : S(y)}>{fa.tex.replace("-", "−")} = {num(y)}</span>; })}
        </div>
        {fase !== "tabla" && (
          <div className="c1 dg-lienzo of-cae">
            <Plano x={c.rx} y={c.ry} marcas={1} marcasY={2} alto={200} curvas={tramos} puntos={[{ id: "s", x, y: Math.max(c.ry[0], Math.min(c.ry[1], v)), color: "k" }]}
              titulo={`Gráfica de ${c.tex.replace(/\\/g, "")}: llena sobre el eje, a guiones debajo`} />
          </div>
        )}
        <TablaSignos cortes={c.cortes} filas={filas} valores={vals} editable={fase === "tabla" ? filas.map((_, i) => i) : []} onTocar={tocarCelda} malas={malas} deshabilitado={fase !== "tabla"} />
      </div>
      {fase === "tabla" && <h2 className="of-consigna">Toca cada casilla: + o −.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {fase === "tabla" && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobarTabla} data-comprobar-tabla>Comprobar la tabla</button></BarraAccion>}
      {fase === "curva" && !ronda.resuelto && (
        <>
          <h2 className="of-consigna">Escribe el conjunto solución.</h2>
          <PreguntaConjunto key={"q" + c.id} pedida={c.pedida} tipicos={c.tipicos}
            retroBien={c.op === "≥" || c.op === "≤" ? "Los tramos que piden, y los cortes porque ahí vale 0." : "Los tramos que piden, sin los cortes: ahí vale 0."}
            onFallo={() => { setLimpio(false); onFallo?.({ item: c.id }); }}
            onResuelta={({ ok, respuesta }) => ronda.anotar(c.id, ok && limpio, respuesta)} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
