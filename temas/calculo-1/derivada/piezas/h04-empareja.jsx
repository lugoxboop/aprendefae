/*
 * c1-der-h04 · EMPAREJA f CON f′ (Gen) — V5 la derivada como una función. Medio, 25 FP.
 *
 * Ingenio: en el tablero de Teo hay tres curvas y, aparte, tres gráficas de PENDIENTES (lo que
 * marcaría el velocímetro mes a mes). Se mezclaron. El analista toca una curva y luego la gráfica
 * de su pendiente. Al acertar, el par se marca con la misma figura (●, ▲ o ■) y el gato RECORRE
 * la curva con su regla (tangente rosa) mientras un punto rosa recorre, a la misma x, la gráfica
 * de f′: se ve que la ALTURA de f′ es la PENDIENTE de f (donde f sube, f′ > 0; en la cima, 0).
 * Error del plan (V5): creer que f′ «se parece» a f. El tablero 2 lo pone a prueba: la parábola
 * con cima (g2) tiene una recta como f′, y la única f′ con forma de parábola es la de la cúbica.
 * Retro propia para cada pareja equivocada (curva, f′), conectada con lo que se ve.
 * Progresión: tablero 1 con curvas de la campaña (cima, recta, fondo) → tablero 2 sin cuento
 * (cúbica con dos vueltas, parábola, constante).
 * Respaldo: emparejar representaciones (Ainsworth, 2006, aprendizaje con múltiples
 * representaciones); animación sincronizada que señala la relación (señalización, Mayer).
 * Fidelidad (Stewart §2.8): f′(x) es la pendiente de la tangente a f en x; las seis f′ son las
 * derivadas exactas de sus curvas. Cifras distintas de las de V5 (A y A′).
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Escena, Gato, Ilustrado, PAPEL, Plano, Portada, Progreso, RetroOF, Teo, B, barajar, dB, n, useRonda } from "./comun-hacer.jsx";

const FIG = ["●", "▲", "■"];

export const TABLEROS = [
  { id: "t1", ilustrado: "tablero-corcho", dato: "Tres curvas de la campaña, t en meses (cifras de ejemplo).",
    x: [0, 8], yf: [0, 60], yd: [-8, 12], marcasY: 10, marcasYd: 4,
    curvas: [
      { id: "B", nombre: "Aprobación B", f: B, d: dB, lectura: "sube, cima en t = 5, baja",
        mal: { G: "B no sube igual siempre: en la cima su pendiente es 0.", K: "Al revés: B primero sube (pendiente +) y luego baja (−)." } },
      { id: "G", nombre: "Gasto acumulado G", f: (t) => 10 + 3 * t, d: () => 3, lectura: "recta que sube",
        mal: { B: "Una recta tiene la misma pendiente en todo: su f′ es plana.", K: "La pendiente de una recta no cambia: busca una f′ plana." } },
      { id: "K", nombre: "Costo por votante K", f: (t) => (t - 3) ** 2 + 20, d: (t) => 2 * (t - 3), lectura: "baja, fondo en t = 3, sube",
        mal: { B: "K primero baja: su pendiente empieza negativa.", G: "K no cambia igual siempre: en el fondo su pendiente es 0." } },
    ] },
  { id: "t2", ilustrado: "tablero-magnetico", dato: "Ahora sin cuento: tres curvas del libro, en x.",
    x: [-2.5, 2.5], yf: [-6, 6], yd: [-6, 10], marcasY: 2, marcasYd: 2,
    curvas: [
      { id: "g1", nombre: "Curva g₁", f: (x) => x ** 3 - 3 * x, d: (x) => 3 * x * x - 3, lectura: "sube, baja y sube",
        mal: { g2: "g₁ da dos vueltas: su f′ vale 0 en dos puntos.", g3: "g₁ sí cambia: su pendiente no es 0 en todas partes." } },
      { id: "g2", nombre: "Curva g₂", f: (x) => 4 - x * x, d: (x) => -2 * x, lectura: "sube, cima en x = 0, baja",
        mal: { g1: "f′ no se parece a f: en la cima f′ vale 0 y pasa de + a −.", g3: "g₂ sube y baja: su pendiente no es siempre 0." } },
      { id: "g3", nombre: "Curva g₃", f: () => 2, d: () => 0, lectura: "plana",
        mal: { g1: "Una curva plana no cambia: su pendiente es 0 en todo.", g2: "Una curva plana no cambia: su pendiente es 0 en todo." } },
    ] },
];

/* Recorrido: p de 0 a 1 en 1,8 s cuando cambia la llave (sin animación si el usuario lo pide). */
function useRecorrido(llave) {
  const [p, setP] = useState(1);
  useEffect(() => {
    if (llave == null) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setP(0.7); return undefined; }
    let raf; const t0 = performance.now();
    const paso = (t) => { const q = Math.min(1, (t - t0) / 1800); setP(q); if (q < 1) raf = requestAnimationFrame(paso); };
    setP(0); raf = requestAnimationFrame(paso);
    return () => cancelAnimationFrame(raf);
  }, [llave]);
  return p;
}

function Tarjeta({ tipo, rot, sub, figura, marca, activa, onTocar, deshabilitado, children }) {
  return (
    <button type="button" className="h04-tarjeta" data-tipo={tipo} data-marca={marca} data-activa={activa ? "1" : undefined}
      disabled={deshabilitado} onClick={onTocar} aria-pressed={activa} aria-label={`${rot}${sub ? `: ${sub}` : ""}${figura ? `, pareja ${figura}` : ""}`}>
      <span className="h04-rot"><span>{rot}</span>{figura && <b className="h04-fig" aria-hidden="true">{figura}</b>}</span>
      <span className="c1 dg-lienzo h04-lienzo">{children}</span>
    </button>
  );
}

export default function H04Empareja({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-der-h04-empareja";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TABLEROS.length, terminar);
  const tb = TABLEROS[ronda.paso];
  const [ordenD, setOrdenD] = useState(() => barajar(TABLEROS[0].curvas.map((c) => c.id)));
  const [sel, setSel] = useState(null);
  const [pares, setPares] = useState({}); /* idCurva -> número de figura */
  const [malas, setMalas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [ultimo, setUltimo] = useState(null);
  const p = useRecorrido(ultimo);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_H04;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-corcho", alto: 96 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "chinche", alto: 54 }} alto={216} />}
        papel={PAPEL}
        contexto="En el tablero había tres curvas y, al lado, la gráfica de la pendiente de cada una: lo que marca el velocímetro en cada punto. Se mezclaron."
        reto="Une cada curva con la gráfica de su pendiente." />
    );
  }

  const listo = ronda.resuelto;
  const hechos = Object.keys(pares).length;
  function tocarCurva(c) { if (pares[c.id] != null || listo) return; setSel(c.id); setRetro(null); setMalas({}); }
  function tocarDer(did) {
    if (listo || pares[did] != null) return;
    if (!sel) { setRetro({ estado: "mal", texto: "Primero toca una curva de la izquierda." }); return; }
    const c = tb.curvas.find((x) => x.id === sel);
    if (did === sel) {
      const nuevos = { ...pares, [sel]: hechos };
      setPares(nuevos); setSel(null); setUltimo(sel + ronda.paso);
      setRetro({ estado: "bien", texto: `${c.nombre}: ${c.lectura}. La altura de f′ es su pendiente.` });
      if (Object.keys(nuevos).length === tb.curvas.length) setTimeout(() => ronda.anotar(tb.id, fallos === 0, `${fallos} fallos`), 1900);
      return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: tb.id, curva: sel, eligio: did });
    setMalas((m) => ({ ...m, [did]: Date.now() }));
    setRetro({ estado: "mal", texto: c.mal[did] });
  }
  function seguir() {
    const sig = TABLEROS[ronda.paso + 1];
    if (sig) setOrdenD(barajar(sig.curvas.map((c) => c.id)));
    setPares({}); setSel(null); setMalas({}); setFallos(0); setRetro(null); setUltimo(null);
    ronda.seguir();
  }

  const recorre = ultimo ? tb.curvas.find((c) => c.id + ronda.paso === ultimo) : null;
  const xr = recorre ? tb.x[0] + 0.04 * (tb.x[1] - tb.x[0]) + p * 0.92 * (tb.x[1] - tb.x[0]) : null;
  const plano = (c, tipo) => {
    const esD = tipo === "d";
    const f = esD ? c.d : c.f;
    const activo = recorre && recorre.id === c.id;
    const medio = (tb.x[1] - tb.x[0]) / 7;
    return (
      <Plano x={tb.x} y={esD ? tb.yd : tb.yf} marcas={tb.x[1] - tb.x[0] > 6 ? 2 : 1} marcasY={esD ? tb.marcasYd : tb.marcasY} alto={150}
        rotuloX="" rotuloY="" titulo={esD ? `Gráfica de pendientes de ${c.nombre}` : `${c.nombre}: ${c.lectura}`}
        curvas={[{ f, color: esD ? "p" : "s", ancho: 4 }]}
        segmentos={activo && !esD ? [{ x1: xr - medio, y1: c.f(xr) - c.d(xr) * medio, x2: xr + medio, y2: c.f(xr) + c.d(xr) * medio, color: "p", ancho: 4 }] : []}
        puntos={activo ? [{ id: "r", x: xr, y: esD ? c.d(xr) : c.f(xr), color: esD ? "p" : "k" }] : []} />
    );
  };
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={TABLEROS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={tb.id}>
        <Ilustrado id={tb.ilustrado} alto={52} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Tablero {ronda.paso + 1} de {TABLEROS.length} · {hechos} de 3 unidas</p>
          <p className="eo-frase">{tb.dato}</p>
        </div>
      </div>
      {!listo && <h2 className="of-consigna">{sel ? "Ahora toca la gráfica de su pendiente." : "Toca una curva; luego, su pendiente."}</h2>}
      <div className="h04-tablero" role="group" aria-label="Curvas y gráficas de pendientes">
        <p className="h04-cab">Curvas f</p><p className="h04-cab">Pendientes f′</p>
        {tb.curvas.map((c, k) => {
          const dd = tb.curvas.find((x) => x.id === ordenD[k]);
          return [
            <Tarjeta key={c.id} tipo="f" rot={c.nombre} figura={pares[c.id] != null ? FIG[pares[c.id]] : null} marca={pares[c.id] != null ? "bien" : undefined}
              activa={sel === c.id} deshabilitado={listo || pares[c.id] != null} onTocar={() => tocarCurva(c)}>{plano(c, "f")}</Tarjeta>,
            <Tarjeta key={"d" + dd.id} tipo="d" rot={`Pendientes ${k + 1}`} figura={pares[dd.id] != null ? FIG[pares[dd.id]] : null}
              marca={pares[dd.id] != null ? "bien" : malas[dd.id] ? "mal" : undefined} deshabilitado={listo || pares[dd.id] != null}
              onTocar={() => tocarDer(dd.id)}>{plano(dd, "d")}</Tarjeta>,
          ];
        })}
      </div>
      {recorre && (
        <div className="eo-gato of-cae" data-gato key={ultimo}>
          <Gato tamano={60} animo="feliz" />
          <p className="of-texto" style={{ margin: 0, fontSize: 15 }}>
            La regla recorre {recorre.nombre}; el punto rosa marca su pendiente: <b>{xr != null ? n(recorre.d(xr), 1) : ""}</b>.
          </p>
        </div>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H04 = `
.h04-tablero { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 10px; border-radius: 16px;
  background: linear-gradient(180deg, #8a6a43, #6f5233); box-shadow: inset 0 0 0 4px #5a4128, 0 10px 22px rgba(0,0,0,.45); }
.h04-cab { margin: 0; text-align: center; font: 800 13px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #FBF7EE; }
.h04-tarjeta { display: grid; gap: 2px; padding: 4px 4px 2px; min-width: 0; border-radius: 12px; border: 2.5px solid #3A3F49; background: #141925;
  color: #F4F5F7; cursor: pointer; touch-action: manipulation; text-align: left; box-shadow: 0 4px 0 #0b0e15; }
.h04-tarjeta:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h04-tarjeta[data-activa="1"] { border-color: #6F86FF; box-shadow: 0 0 0 3px #6F86FF66, 0 4px 0 #0b0e15; transform: translateY(-2px); }
.h04-tarjeta[data-marca="bien"] { border-color: #4FC2B2; cursor: default; }
.h04-tarjeta[data-marca="mal"] { border-color: #F28B6A; animation: h04-no 380ms ease; }
.h04-tarjeta:disabled { cursor: default; }
.h04-rot { display: flex; justify-content: space-between; align-items: center; gap: 4px; padding: 0 4px; font: 700 12.5px/1.25 Geist, sans-serif; }
.h04-fig { font-size: 17px; color: #4FC2B2; }
.h04-lienzo { display: block; border-radius: 8px; overflow: hidden; }
.h04-lienzo svg { display: block; width: 100%; height: auto; }
@keyframes h04-no { 0%, 100% { transform: none; } 30% { transform: translateX(-4px); } 70% { transform: translateX(4px); } }
@media (prefers-reduced-motion: reduce) { .h04-tarjeta[data-marca="mal"] { animation: none; } .h04-tarjeta[data-activa="1"] { transform: none; } }
`;
