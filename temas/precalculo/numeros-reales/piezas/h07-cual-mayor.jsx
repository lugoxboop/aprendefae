/*
 * pc-num-h07 · ¿QUÉ PROYECTO RECIBE MÁS? (Gen) — N8, números racionales. Fácil.
 *
 * Ingenio: el fondo de la oficina (la bolsa) se reparte en fracciones. Parte 1,
 * predice y revela: el analista apuesta qué proyecto recibe más (o «lo mismo») y
 * las dos barras del mismo tamaño se llenan, con los dos puntos en la recta de
 * 0 a 1. Parte 2, simulador: mueve el numerador del proyecto B hasta que reciba
 * lo mismo que A (fracciones equivalentes); la barra cambia en vivo.
 * Errores del plan: 1/4 > 1/3 «porque 4 > 3»; 0,333… no es una fracción.
 * Colores del plan §6: numerador cian, denominador ámbar, y siempre escritos.
 * Respaldo: predecir antes de ver = refutación de la intuición falsa (Kowalski y
 * Taylor, 2009); manipular y ver en vivo (Mayer, contigüidad).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BarraFraccion, CSS_OF, COLOR, Gato, Ilustrado, Portada, Progreso, RetroOF, Teo } from "./comun/oficina.jsx";

/* a, b = [num, den] (o texto decimal en «dec»). resp: "a" | "b" | "igual". */
export const COMPARA = [
  { id: "f1", a: [1, 4], b: [1, 3], resp: "b", retro: { a: "Más partes no es más grande: cuartos son menores que tercios.", b: "Sí: el fondo en 3 partes da partes más grandes que en 4.", igual: "No: 1/3 ≈ 0,33 y 1/4 = 0,25." } },
  { id: "f2", a: [3, 4], b: [2, 3], resp: "a", retro: { a: "Sí: 3/4 = 9/12 y 2/3 = 8/12.", b: "Pásalas a doceavos: 3/4 = 9/12 y 2/3 = 8/12.", igual: "Casi, pero no: 9/12 contra 8/12." } },
  { id: "f3", a: [3, 6], b: [1, 2], resp: "igual", retro: { a: "Simplifica 3/6 por 3: da 1/2. Reciben lo mismo.", b: "Simplifica 3/6 por 3: da 1/2. Reciben lo mismo.", igual: "Exacto: 3/6 = 1/2. Son fracciones equivalentes." } },
  { id: "f4", a: [1, 3], b: null, dec: "0,333…", resp: "igual", retro: { a: "0,333… con los 3 sin fin es exactamente 1/3.", b: "0,333… con los 3 sin fin es exactamente 1/3.", igual: "Sí: 1/3 = 0,333…, un decimal periódico es una fracción." } },
  { id: "f5", a: [5, 8], b: [3, 5], resp: "a", retro: { a: "Sí: 5/8 = 25/40 y 3/5 = 24/40.", b: "Pásalas a cuarentavos: 5/8 = 25/40 y 3/5 = 24/40.", igual: "Muy cerca, pero no: 25/40 contra 24/40." } },
];
/* Ajustar: B tiene den fijo; el analista mueve el numerador hasta igualar a A. */
export const AJUSTA = [
  { id: "e1", a: [1, 2], den: 8, res: 4, cierre: "1/2 = 4/8: multiplicar arriba y abajo por 4 no cambia el reparto." },
  { id: "e2", a: [2, 3], den: 12, res: 8, cierre: "2/3 = 8/12: arriba y abajo por 4." },
];
const valor = ([n, d]) => n / d;

const CSS = `
.h07-fondo { padding: 12px 10px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; display: grid; gap: 12px; }
.h07-fila { display: grid; gap: 4px; }
.h07-cab { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.h07-cab .fae-formula .katex { font-size: 1.9em; }
.h07-ops { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h07-ops .of-boton:last-child { grid-column: 1 / -1; }
.h07-recta svg { display: block; width: 100%; height: auto; }
.h07-desl { display: grid; grid-template-columns: auto 1fr auto; gap: 10px; align-items: center; }
.h07-desl input { width: 100%; height: 44px; accent-color: #4FC9E0; }
`;

const Frac = ({ f }) => <Formula tex={`\\frac{\\color{#4FC9E0}{${f[0]}}}{\\color{#F2C14E}{${f[1]}}}`} />;

function RectaUnidad({ puntos }) {
  const X = (v) => 14 + v * 312;
  return (
    <div className="h07-recta" role="img" aria-label={`Recta de 0 a 1 con ${puntos.map((p) => p.rot).join(" y ")}`}>
      <svg viewBox="0 0 340 62" aria-hidden="true">
        <line x1="10" y1="30" x2="330" y2="30" stroke="#D7DAE0" strokeWidth="2" />
        {[0, 0.25, 0.5, 0.75, 1].map((v) => <g key={v}><line x1={X(v)} y1={v % 1 === 0 ? 22 : 25} x2={X(v)} y2={v % 1 === 0 ? 38 : 35} stroke="#D7DAE0" strokeWidth="1.5" />{v % 1 === 0 && <text x={X(v)} y="54" textAnchor="middle" fill="#F4F5F7" style={{ font: "700 12px Geist Mono, monospace" }}>{v}</text>}</g>)}
        {puntos.map((p, k) => (
          <g key={p.rot + k} className="of-cae">
            <circle cx={X(p.v)} cy="30" r="6" fill={k ? "#F4F5F7" : "#0d1220"} stroke="#F4F5F7" strokeWidth="2.5" />
            <text x={X(p.v)} y={k ? 14 : 14} dy={k ? 0 : 0} textAnchor="middle" fill="#F4F5F7" style={{ font: "700 11px Geist, sans-serif" }} transform={k ? `translate(0,40)` : undefined}>{p.rot}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function H07CualMayor({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [paso, setPaso] = useState(0);
  const [elegida, setElegida] = useState(null);
  const [num, setNum] = useState(1);
  const [intentos, setIntentos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [listo, setListo] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h07-cual-mayor";
  const total = COMPARA.length + AJUSTA.length;

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={160} style={{ flex: "none" }} />
            <Ilustrado id="bolsa-dinero" alto={104} style={{ flex: "none", marginBottom: 16, marginLeft: -10 }} />
          </div>
        }
        papel="analista de la oficina de cooperación"
        contexto="El fondo de la oficina se reparte en fracciones entre dos proyectos: Agua y Salud. La junta quiere saber cuál recibe más."
        reto="Apuesta qué proyecto recibe más del fondo." />
    );
  }

  const enCompara = paso < COMPARA.length;
  const c = enCompara ? COMPARA[paso] : null;
  const e = enCompara ? null : AJUSTA[paso - COMPARA.length];

  function anotar(ok, item, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item, ok, respuesta, orden: detalle.current.length + 1 });
  }
  function apostar(op) {
    if (listo) return;
    setElegida(op); setListo(true);
    const ok = op === c.resp;
    if (!ok) onFallo?.({ item: c.id });
    anotar(ok, c.id, op);
    setRetro({ estado: ok ? "bien" : "mal", texto: c.retro[op] });
  }
  function fijar() {
    if (listo) return;
    if (num === e.res) {
      setListo(true); anotar(intentos === 0, e.id, `${num}/${e.den}`);
      setRetro({ estado: "bien", texto: e.cierre });
      return;
    }
    setIntentos((x) => x + 1); onFallo?.({ item: e.id });
    setRetro({ estado: "mal", texto: num / e.den > valor(e.a) ? `${num}/${e.den} es más que ${e.a[0]}/${e.a[1]}: la barra de Salud se pasa.` : `${num}/${e.den} es menos que ${e.a[0]}/${e.a[1]}: a Salud le falta.` });
  }
  function seguir() {
    if (paso + 1 < total) { setPaso(paso + 1); setElegida(null); setRetro(null); setListo(false); setNum(1); setIntentos(0); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / total) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  const A = enCompara ? c.a : e.a;
  const B = enCompara ? (c.b ?? c.a) : [num, e.den];
  const mostrarB = enCompara ? listo : true;
  const rotB = enCompara && c.dec ? <b style={{ font: "800 22px Geist Mono, monospace" }}>{c.dec}</b> : <Frac f={B} />;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={total} resultados={resultados} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 4 }}>
        <Teo tamano={92} animo={listo && retro?.estado === "bien" ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <Ilustrado id="bolsa-dinero" alto={58} style={{ flex: "none", marginBottom: 8 }} />
        <p className="of-texto of-texto--2" style={{ paddingBottom: 8 }}>{enCompara ? "El mismo fondo, dos repartos." : "Ajusta el reparto de Salud para que reciba lo mismo que Agua."}</p>
      </div>
      <div className="h07-fondo" data-escena>
        <div className="h07-fila">
          <div className="h07-cab"><span className="of-rotulo">Agua recibe</span><Frac f={A} /></div>
          <BarraFraccion n={listo || !enCompara ? A[0] : 0} d={A[1]} etiqueta={`Agua: ${A[0]} de ${A[1]} partes`} />
        </div>
        <div className="h07-fila">
          <div className="h07-cab"><span className="of-rotulo">Salud recibe</span>{rotB}</div>
          {enCompara && c.dec
            ? <div style={{ height: 34, borderRadius: 6, border: "2px solid #D7DAE0", background: "#1B1E24", overflow: "hidden" }} role="img" aria-label="Salud: 0,333… del fondo">
                <div style={{ height: "100%", width: listo ? `${100 / 3}%` : 0, background: COLOR.num, transition: "width 600ms", backgroundImage: "repeating-linear-gradient(135deg, rgba(13,18,32,.18) 0 4px, transparent 4px 9px)" }} /></div>
            : <BarraFraccion n={mostrarB ? B[0] : 0} d={B[1]} etiqueta={`Salud: ${B[0]} de ${B[1]} partes`} />}
        </div>
        {(listo || !enCompara) && <RectaUnidad puntos={[{ v: valor(A), rot: "Agua" }, { v: B[0] / B[1], rot: "Salud" }]} />}
      </div>
      {enCompara ? (
        <>
          <h2 className="of-consigna">¿Qué proyecto recibe más?</h2>
          <div className="h07-ops" role="group" aria-label="Tu apuesta">
            {[["a", "Agua"], ["b", "Salud"], ["igual", "Reciben lo mismo"]].map(([k, rot]) => (
              <button key={k} type="button" className="of-boton" data-op={k} disabled={listo && elegida !== k} onClick={() => apostar(k)}
                style={listo && elegida === k ? { borderColor: k === c.resp ? COLOR.bien : COLOR.mal } : null}>{listo && elegida === k ? (k === c.resp ? "✓ " : "✗ ") : ""}{rot}</button>
            ))}
          </div>
        </>
      ) : (
        <>
          <h2 className="of-consigna">Mueve el numerador de Salud hasta igualar.</h2>
          <label className="h07-desl">
            <span className="of-rotulo">Numerador</span>
            <input type="range" min="1" max={e.den} value={num} disabled={listo} onChange={(ev) => { setNum(Number(ev.target.value)); setRetro(null); }} data-num aria-label="Numerador de Salud" />
            <b className="of-pos" style={{ font: "800 22px Geist Mono, monospace", minWidth: 28, textAlign: "right" }}>{num}</b>
          </label>
        </>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {listo && (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Gato tamano={80} animo="feliz" style={{ flex: "none" }} />
          <p className="of-texto of-texto--2">Barras del mismo tamaño: se compara cuánto se pinta, no cuántas partes hay.</p>
        </div>
      )}
      <BarraAccion>
        {listo ? <button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{paso + 1 < total ? "Siguiente" : "Terminar"}</button>
          : !enCompara ? <button type="button" className="of-boton of-boton--primario" onClick={fijar} data-fijar>Fijar reparto</button> : <span />}
      </BarraAccion>
    </div>
  );
}
