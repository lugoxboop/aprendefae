/*
 * c1-rec-h03 · ¿PARALELAS, PERPENDICULARES O NINGUNA? (Gen) — R5. Medio, 25 FP.
 *
 * Ingenio: Teo arma el tablero de tendencias del ministerio y le llegan pares de rectas,
 * solo con sus ecuaciones, en una pila de tarjetas. El analista DESLIZA la tarjeta de arriba
 * a uno de tres cajones del archivador (‖ paralelas a la izquierda, ✕ ninguna abajo,
 * ⊥ perpendiculares a la derecha), o toca el cajón. Al acertar, el plano (misma escala en los
 * dos ejes) dibuja las dos rectas: si son perpendiculares aparece la marca de ángulo recto, y
 * la tarjeta cae al cajón, que lleva la cuenta. Al fallar, la tarjeta vuelve a la pila con su
 * retro propia y se puede probar otra vez (cuenta como fallo).
 * Errores del plan: E-R3 (−m tomada por perpendicular) en c3; «solo el recíproco» en c5;
 * «paralelas exige la misma b» en c1; forma no despejada en c4; vertical y horizontal en c6.
 * Progresión: misma m → producto −1 con enteros → −m → despejar primero → recíproca sin
 * signo → vertical y horizontal → fracciones.
 * Distinto de Precálculo h09 (predecir y revelar con el giro): aquí es clasificar con
 * movimiento, y la cuenta de cada cajón queda a la vista.
 * Respaldo: clasificar ejemplos mezclados obliga a discriminar la regla (práctica
 * entremezclada, Rohrer y Taylor, 2007); revelar en la gráfica (Mayer, multimedia).
 */
import { useRef, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { Angulo, BotonSeguir, CSS_C1R, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, PAPEL, Pizarra, Portada, Progreso, RetroOF, Teo, useRonda } from "./comun-hacer.jsx";

export const CAJONES = [
  { id: "par", nombre: "Paralelas", signo: "‖" },
  { id: "nin", nombre: "Ninguna", signo: "✕" },
  { id: "perp", nombre: "Perpendiculares", signo: "⊥" },
];

export const PARES = [
  { id: "c1", t1: "y = 2x + 1", t2: "y = 2x - 3", r1: { m: 2, b: 1 }, r2: { m: 2, b: -3 }, es: "par",
    retro: { par: "Misma pendiente, 2: paralelas, aunque b cambie.", perp: "2 · 2 = 4, no −1: no son perpendiculares.", nin: "Tienen la misma pendiente, 2: eso es paralelas." } },
  { id: "c2", t1: "y = 2x", t2: "y = -\\tfrac{1}{2}x + 3", r1: { m: 2, b: 0 }, r2: { m: -0.5, b: 3 }, es: "perp",
    retro: { par: "Las pendientes son distintas: 2 y −1/2.", perp: "2 · (−1/2) = −1: perpendiculares.", nin: "Multiplica las pendientes: 2 · (−1/2) = −1." } },
  { id: "c3", t1: "y = 2x + 1", t2: "y = -2x + 1", r1: { m: 2, b: 1 }, r2: { m: -2, b: 1 }, es: "nin",
    retro: { par: "2 y −2 no son iguales: no son paralelas.", perp: "2 · (−2) = −4, no −1. La recíproca opuesta es −1/2.", nin: "2 · (−2) = −4: ni iguales ni producto −1." } },
  { id: "c4", t1: "y = 3x - 1", t2: "2y = 6x + 4", r1: { m: 3, b: -1 }, r2: { m: 3, b: 2 }, es: "par",
    retro: { par: "Despejada, la segunda es y = 3x + 2: misma pendiente.", perp: "Despeja la segunda: y = 3x + 2. Pendiente 3, no −1/3.", nin: "Despeja: 2y = 6x + 4 da y = 3x + 2, pendiente 3." } },
  { id: "c5", t1: "y = \\tfrac{1}{2}x + 2", t2: "y = 2x - 1", r1: { m: 0.5, b: 2 }, r2: { m: 2, b: -1 }, es: "nin",
    retro: { par: "1/2 y 2 son pendientes distintas.", perp: "1/2 · 2 = 1, no −1: recíproca, pero sin cambiar el signo.", nin: "1/2 · 2 = 1: el producto tendría que ser −1." } },
  { id: "c6", t1: "x = 2", t2: "y = -1", r1: { vertical: 2 }, r2: { m: 0, b: -1 }, es: "perp",
    retro: { par: "Una va de pie y la otra acostada: se cruzan.", perp: "Vertical y horizontal se cruzan en ángulo recto.", nin: "Vertical con horizontal sí son perpendiculares, aunque x = 2 no tenga m." } },
  { id: "c7", t1: "y = -\\tfrac{2}{3}x + 1", t2: "y = \\tfrac{3}{2}x - 2", r1: { m: -2 / 3, b: 1 }, r2: { m: 1.5, b: -2 }, es: "perp",
    retro: { par: "−2/3 y 3/2 son pendientes distintas.", perp: "(−2/3) · (3/2) = −1: perpendiculares.", nin: "Multiplica: (−2/3) · (3/2) = −1." } },
];

const CSS = `
.h03r-mesa { position: relative; display: grid; justify-items: center; padding: 6px 0 2px; min-height: 118px; }
.h03r-carta { position: relative; z-index: 2; width: min(100%, 280px); padding: 12px 12px 10px; border-radius: 14px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 6px 0 #d9d0bf, 0 10px 18px rgba(0,0,0,.45);
  touch-action: none; cursor: grab; user-select: none; transition: transform 320ms cubic-bezier(.3,.9,.4,1), opacity 320ms; display: grid; gap: 4px; }
.h03r-carta .katex { color: #1c2a5c; font-size: 1.12em; }
.h03r-carta .of-rotulo { color: #565C66; }
.h03r-carta[data-arrastrando="1"] { transition: none; cursor: grabbing; }
.h03r-carta[data-va="par"] { transform: translate(-120px, 120px) scale(.4) rotate(-10deg); opacity: 0; }
.h03r-carta[data-va="nin"] { transform: translate(0, 140px) scale(.4); opacity: 0; }
.h03r-carta[data-va="perp"] { transform: translate(120px, 120px) scale(.4) rotate(10deg); opacity: 0; }
.h03r-fila { display: flex; gap: 10px; align-items: center; }
.h03r-fila i { flex: none; width: 22px; height: 0; border-top: 4px solid #c74f98; }
.h03r-fila i[data-guion="1"] { border-top: 4px dashed #1c2a5c; }
.h03r-pila { position: absolute; top: 14px; width: min(92%, 264px); height: 92px; border-radius: 14px; background: #e7dfcf; transform: rotate(2deg); box-shadow: 0 4px 10px rgba(0,0,0,.4); }
.h03r-cajones { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .85fr) minmax(0, 1.3fr); gap: 6px; }
.h03r-cajon { position: relative; min-height: 76px; border-radius: 12px; border: 2px solid #5b4630; background: linear-gradient(180deg, #7a5a3a, #5b4630); color: #F6F1E7;
  display: grid; place-items: center; gap: 2px; padding: 6px 4px 8px; cursor: pointer; touch-action: manipulation; font: 700 13px/1.15 Geist, Inter, sans-serif; text-align: center; overflow-wrap: anywhere; }
.h03r-cajon b { font: 800 24px/1 "Geist Mono", monospace; color: #F2C14E; }
.h03r-cajon::after { content: ""; position: absolute; left: 30%; right: 30%; bottom: 6px; height: 4px; border-radius: 2px; background: #c9a56b; }
.h03r-cajon[data-mal="1"] { border-color: #F28B6A; box-shadow: 0 0 0 2px rgba(242,139,106,.5); }
.h03r-cajon[data-bien="1"] { border-color: #4FC2B2; box-shadow: 0 0 0 2px rgba(79,194,178,.5); }
.h03r-cajon:disabled { cursor: default; }
.h03r-cuenta { position: absolute; top: -8px; right: -4px; min-width: 22px; height: 22px; padding: 0 5px; border-radius: 11px; background: #F2C14E; color: #1c2a5c; font: 800 13px/22px "Geist Mono", monospace; }
.h03r-pista { margin: 2px 0 0; text-align: center; font: 600 12.5px/1.3 "Geist Mono", monospace; color: #8E94A0; }
@media (prefers-reduced-motion: reduce) { .h03r-carta { transition: opacity 150ms; } }
`;

export default function H03Clasifica({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-rec-h03-clasifica";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PARES.length, terminar);
  const p = PARES[ronda.paso];
  const [cuenta, setCuenta] = useState({ par: 0, nin: 0, perp: 0 });
  const [mal, setMal] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [arr, setArr] = useState(null);
  const origen = useRef(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1R + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-magnetico", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "archivador-cajones", alto: 96 }} alto={214} />}
        papel={PAPEL}
        contexto="Teo arma el tablero de tendencias del ministerio. Le llegan pares de rectas, solo con su ecuación, y quiere saber cómo se cruzan."
        reto="Desliza cada par a su cajón." />
    );
  }

  function elegir(c) {
    if (ronda.resuelto) return;
    setArr(null);
    if (c === p.es) {
      setMal(null); setRetro({ estado: "bien", texto: p.retro[c] });
      setCuenta((k) => ({ ...k, [c]: k[c] + 1 }));
      ronda.anotar(p.id, fallos === 0, c); return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: p.id, eleccion: c });
    setMal(c); setRetro({ estado: "mal", texto: p.retro[c] });
  }
  function seguir() { setMal(null); setFallos(0); setRetro(null); ronda.seguir(); }

  const abajo = (e) => { if (ronda.resuelto) return; origen.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture?.(e.pointerId); setArr({ dx: 0, dy: 0 }); };
  const mueve = (e) => { if (!origen.current) return; setArr({ dx: e.clientX - origen.current.x, dy: Math.max(0, e.clientY - origen.current.y) }); };
  const suelta = () => {
    if (!origen.current) return; origen.current = null;
    const a = arr ?? { dx: 0, dy: 0 };
    if (a.dx < -70) elegir("par"); else if (a.dx > 70) elegir("perp"); else if (a.dy > 60) elegir("nin"); else setArr(null);
  };

  const dib = (r, color, guion) => (r.vertical != null ? { vertical: r.vertical, color, guion, ancho: 3.5 } : { m: r.m, b: r.b, color, guion, ancho: 3.5 });

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={PARES.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "archivador-cajones", alto: 66, abajo: 24 }} alto={122} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Par {ronda.paso + 1} de {PARES.length}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Tablero de tendencias.</p>
        </div>
      </Escena>
      {ronda.resuelto
        ? (
          <Pizarra x={[-5, 5]} y={[-5, 5]} igual titulo={`Las dos rectas: ${p.es === "par" ? "paralelas, no se cruzan" : p.es === "perp" ? "perpendiculares, ángulo recto en el cruce" : "se cruzan sin ángulo recto"}`}
            rectas={[dib(p.r1, "p", false), dib(p.r2, "#F4F5F7", true)]}
            hijos={p.es === "perp" ? ({ X, Y }) => <Angulo r1={p.r1} r2={p.r2} X={X} Y={Y} lado={0.7} /> : undefined}
            leyenda={[{ texto: "recta 1", color: "#F592CF" }, { texto: "recta 2", color: "#F4F5F7", guion: true }]} />
        )
        : (
          <div className="h03r-mesa" data-escena>
            {ronda.paso + 1 < PARES.length && <div className="h03r-pila" aria-hidden="true" />}
            <div className={`h03r-carta ${mal ? "of-sacude" : "of-cae"}`} key={p.id + (mal ?? "")} data-carta data-arrastrando={arr ? "1" : undefined}
              style={arr ? { transform: `translate(${arr.dx}px, ${arr.dy}px) rotate(${arr.dx / 20}deg)` } : undefined}
              onPointerDown={abajo} onPointerMove={mueve} onPointerUp={suelta} onPointerCancel={() => { origen.current = null; setArr(null); }}>
              <p className="of-rotulo" style={{ margin: 0 }}>Par {ronda.paso + 1}</p>
              <div className="h03r-fila"><i aria-hidden="true" /><Formula tex={p.t1} /></div>
              <div className="h03r-fila"><i data-guion="1" aria-hidden="true" /><Formula tex={p.t2} /></div>
            </div>
          </div>
        )}
      {!ronda.resuelto && <h2 className="of-consigna">¿Cómo son estas dos rectas? Desliza o toca.</h2>}
      <div className="h03r-cajones" role="group" aria-label="Cajones">
        {CAJONES.map((c) => (
          <button key={c.id} type="button" className="h03r-cajon" data-cajon={c.id} disabled={ronda.resuelto}
            data-mal={mal === c.id ? "1" : undefined} data-bien={ronda.resuelto && p.es === c.id ? "1" : undefined} onClick={() => elegir(c.id)}>
            <b aria-hidden="true">{c.signo}</b>{c.nombre}
            {cuenta[c.id] > 0 && <span className="h03r-cuenta" aria-label={`${cuenta[c.id]} pares`}>{cuenta[c.id]}</span>}
          </button>
        ))}
      </div>
      {!ronda.resuelto && <p className="h03r-pista" aria-hidden="true">← ‖ paralelas · ✕ abajo · ⊥ perpendiculares →</p>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
