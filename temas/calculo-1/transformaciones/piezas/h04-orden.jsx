/*
 * c1-tra-h04 · EL ORDEN DE LOS PASOS (Gen) — X6 combinar transformaciones. Medio, 25 FP.
 *
 * Ingenio (ordenar en el proceso + predecir y revelar): cada modelo regional de la campaña
 * sale de √x con varios pasos. El analista TOCA las tarjetas de pasos en el orden en que se
 * aplican y pulsa «Aplicar»: la curva se transforma paso a paso sobre la pizarra (estilo del
 * Aprender X6), con la pedida a guiones ámbar como meta. Si el orden está mal, la curva
 * termina en OTRO lugar (coral) y se ve por qué: bajar antes de multiplicar también
 * multiplica la bajada. Se acepta todo orden que dé la misma curva (correr la entrada y
 * mover la salida no chocan), así la regla no es «de memoria» sino «lo que da la curva».
 * En o3 y o4 hay una tarjeta trampa con el error E-X1 (el lado equivocado).
 * Errores del plan: aplicar en cualquier orden (o1, o2, o4); E-X1 como tarjeta trampa.
 * Progresión: 2 pasos → 2 pasos con espejo → 3 pasos + trampa → 4 pasos + trampa.
 * Respaldo: secuenciar un proceso con retroalimentación por consecuencia (aprendizaje por
 * descubrimiento guiado, Mayer 2004); animación paso a paso, segmentada (Mayer).
 * Cifras distintas de las del Aprender X6 (2√(x − 1) + 3 y −√(x + 2)).
 */
import { useEffect, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, CSS_TR, Escena, PAPEL, Pizarra, Portada, Progreso, RetroOF, Teo, barajar, igualesFn, raiz, transformar, useRonda } from "./comun-hacer.jsx";

export const MODELOS = [
  { id: "o1", titulo: "Modelo de la región Caribe", tex: "y = 3\\sqrt{x} - 2", x: [-1, 6], y: [-6, 6],
    pasos: [{ id: "c3", texto: "× 3 en vertical", p: { tipo: "c", v: 3 } }, { id: "k-2", texto: "2 abajo", p: { tipo: "k", v: -2 } }],
    mal: "Bajaste antes de multiplicar: el × 3 también triplicó la bajada (−6).",
    bien: "Primero × 3 y luego − 2: lo que se suma afuera va al final." },
  { id: "o2", titulo: "Modelo del rechazo en Antioquia", tex: "y = -\\sqrt{x} + 1", x: [-1, 6], y: [-3, 3],
    pasos: [{ id: "neg", texto: "espejo en el eje x", p: { tipo: "neg" } }, { id: "k1", texto: "1 arriba", p: { tipo: "k", v: 1 } }],
    mal: "Subiste antes del espejo: el espejo volteó también la subida (−1).",
    bien: "Primero el espejo y luego + 1: así arranca en (0, 1)." },
  { id: "o3", titulo: "Modelo de la región Pacífico", tex: "y = 2\\sqrt{x + 3} - 1", x: [-4, 4], y: [-2, 6],
    pasos: [{ id: "h-3", texto: "3 a la izquierda", p: { tipo: "h", v: -3 } }, { id: "c2", texto: "× 2 en vertical", p: { tipo: "c", v: 2 } }, { id: "k-1", texto: "1 abajo", p: { tipo: "k", v: -1 } }],
    trampa: { id: "h3", texto: "3 a la derecha", retro: "x + 3 recibe 0 en x = −3: va a la izquierda." },
    mal: "El − 1 quedó antes del × 2: se duplicó la bajada.",
    bien: "Adentro primero (3 a la izquierda), luego × 2 y al final − 1." },
  { id: "o4", titulo: "Modelo de la región Andina", tex: "y = -2\\sqrt{x - 1} + 4", x: [-1, 6], y: [-4, 5],
    pasos: [{ id: "h1", texto: "1 a la derecha", p: { tipo: "h", v: 1 } }, { id: "c2", texto: "× 2 en vertical", p: { tipo: "c", v: 2 } }, { id: "neg", texto: "espejo en el eje x", p: { tipo: "neg" } }, { id: "k4", texto: "4 arriba", p: { tipo: "k", v: 4 } }],
    trampa: { id: "h-1", texto: "1 a la izquierda", retro: "x − 1 recibe 0 en x = 1: va a la derecha." },
    mal: "El + 4 se aplicó antes de un paso de afuera: lo multiplicó o lo volteó.",
    bien: "1 a la derecha, × 2 y espejo (en cualquier orden entre sí), y al final + 4." },
];

const PAUSA = 900;

export default function H04Orden({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-tra-h04-orden";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(MODELOS.length, terminar);
  const m = MODELOS[ronda.paso];
  const [cartas] = useState(() => MODELOS.map((x) => barajar([...x.pasos, ...(x.trampa ? [x.trampa] : [])])));
  const [elegidos, setElegidos] = useState([]);
  const [etapa, setEtapa] = useState(-1); // -1 ordenando; 0..n aplicando; n terminado
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [malas, setMalas] = useState({});
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_TR;

  const pedida = transformar(raiz, m.pasos.map((s) => s.p));
  const pasosElegidos = elegidos.map((k) => m.pasos.find((s) => s.id === k));
  const n = m.pasos.length;

  useEffect(() => {
    if (etapa < 0 || etapa >= n) return undefined;
    const rapido = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setEtapa((e) => e + 1), rapido ? 60 : PAUSA);
    return () => clearTimeout(t);
  }, [etapa, n]);

  useEffect(() => {
    if (etapa !== n || ronda.resuelto) return;
    const final = transformar(raiz, pasosElegidos.map((s) => s.p));
    if (igualesFn(final, pedida)) { setRetro({ estado: "bien", texto: m.bien }); ronda.anotar(m.id, fallos === 0, elegidos.join(">")); return; }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: m.id });
    setRetro({ estado: "mal", texto: m.mal });
    if (f >= 2) setTimeout(() => { setElegidos(m.pasos.map((s) => s.id)); setEtapa(0); }, 1600);
  }, [etapa]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mapa-plegable", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-corcho", alto: 92 }} alto={214} />}
        papel={PAPEL}
        contexto="Cada región tiene su modelo de aprobación, armado desde √x con varios pasos (cifras de ejemplo). El orden de los pasos cambia la curva."
        reto="Ordena los pasos y mira dónde termina la curva." />
    );
  }

  const listo = ronda.resuelto;
  const aplicando = etapa >= 0;
  const hasta = Math.max(0, Math.min(etapa, n));
  const actual = transformar(raiz, pasosElegidos.slice(0, hasta).map((s) => s.p));
  const previa = hasta > 0 ? transformar(raiz, pasosElegidos.slice(0, hasta - 1).map((s) => s.p)) : null;
  const terminoMal = etapa === n && !listo;
  const curvas = [
    { f: pedida, color: "#F2C14E", guion: true, ancho: 2.5 },
    ...(previa && etapa < n ? [{ f: previa, color: "tenue", guion: true, ancho: 2 }] : []),
    { f: aplicando ? actual : raiz, color: terminoMal ? "#F28B6A" : aplicando ? "s" : "tenue", ancho: aplicando ? 3.5 : 2.5, guion: !aplicando },
  ];
  function tocar(c) {
    if (aplicando || listo) return;
    if (c.retro) { setMalas((s) => ({ ...s, [c.id]: true })); setFallos((f) => f + 1); onFallo?.({ item: m.id }); setRetro({ estado: "mal", texto: c.retro }); return; }
    setRetro(null);
    setElegidos((e) => (e.includes(c.id) ? e.filter((k) => k !== c.id) : [...e, c.id]));
  }
  function reiniciar() { setElegidos([]); setEtapa(-1); setRetro(null); }
  function seguir() { setElegidos([]); setEtapa(-1); setFallos(0); setRetro(null); setMalas({}); ronda.seguir(); }
  const paso = pasosElegidos[hasta - 1];

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={MODELOS.length} resultados={ronda.resultados} />
      <div className="tr-dato of-cae" key={m.id}>
        <Teo tamano={64} animo={listo ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Región {ronda.paso + 1} · {m.titulo}</p>
          <p className="tr-frase" style={{ fontSize: 20 }}><Formula tex={m.tex} /></p>
        </div>
      </div>
      <Pizarra x={m.x} y={m.y} alto={250} rotuloX="x" rotuloY="y" titulo={`La pedida a guiones ámbar; ${aplicando ? `paso ${hasta} de ${n} aplicado` : "√x, todavía sin pasos"}`}
        curvas={curvas}
        leyenda={[{ texto: "la pedida", color: "#F2C14E", guion: true }, { texto: aplicando ? (terminoMal ? "tu orden" : "aplicando") : "√x", color: terminoMal ? "#F28B6A" : aplicando ? "#B9A4FF" : "#8E94A0", guion: !aplicando }]}>
        {aplicando && <p className="h06f-dice of-cae" key={hasta} style={{ textAlign: "center", margin: "2px 0", font: '700 15px/1.3 "Geist Mono", monospace', color: "#B9A4FF" }} data-etapa={hasta}>{hasta === 0 ? "√x" : `paso ${hasta}: ${paso?.texto}`}</p>}
      </Pizarra>
      {!listo && !aplicando && <h2 className="of-consigna">Toca los pasos en el orden en que se aplican.</h2>}
      <div className="tr-pasos" role="group" aria-label="Tarjetas de pasos">
        {cartas[ronda.paso].map((c) => {
          const k = elegidos.indexOf(c.id);
          return (
            <button key={c.id} type="button" className="tr-paso" data-carta={c.id} data-lugar={k >= 0 ? k + 1 : undefined} data-activo={aplicando && k >= 0 && k < hasta ? "1" : undefined}
              data-mal={malas[c.id] ? "1" : undefined} disabled={aplicando || listo || malas[c.id]} onClick={() => tocar(c)}
              aria-label={`${c.texto}${k >= 0 ? `, paso ${k + 1}` : ""}`}>
              <span className="tr-num">{k >= 0 ? k + 1 : malas[c.id] ? "✗" : "·"}</span><span>{c.texto}</span>
            </button>
          );
        })}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {!listo && !aplicando && (
        <BarraAccion>
          <button type="button" className="of-boton of-boton--primario" disabled={elegidos.length < n} onClick={() => { setRetro(null); setEtapa(0); }} data-aplicar>
            {elegidos.length < n ? `Elige ${n - elegidos.length} paso${n - elegidos.length > 1 ? "s" : ""} más` : "Aplicar los pasos"}
          </button>
        </BarraAccion>
      )}
      {terminoMal && fallos < 2 && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={reiniciar} data-reordenar>Ordenar de nuevo</button></BarraAccion>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
