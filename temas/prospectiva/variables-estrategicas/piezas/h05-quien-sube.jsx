/*
 * pro-ve-h05 · ¿QUIÉN SUBE? (Gen) — VE5, con E-VE5. Difícil, 50 FP. La única con A-B-C-D (1 de 7).
 *
 * Ingenio: el taller ya tiene su clasificación DIRECTA (la calidad, primera). El MICMAC cuenta
 * además los caminos de dos pasos. El analista apuesta qué variable SUBE; la animación recorre los
 * caminos uno a uno (formación → calidad → prima, formación → calidad → ingreso, calidad → prima →
 * ingreso) y las tarjetas del ranking se reordenan solas: la formación pasa del 2.º al 1.er puesto.
 * Luego el taller agrega una flecha y el analista cuenta caminos él solo. Cierre con el caso real de
 * Godet (estudio nuclear francés): el MICMAC reordena lo que dijo el grupo, no lo corrige.
 * Gancho visual: el diagrama de flechas que se enciende camino por camino y el ranking que se reordena.
 * Progresión: predecir → contar caminos con una flecha nueva → leer el caso real.
 * Respaldo: predecir y revelar donde la intuición falla (Kapur, 2014); contigüidad de Mayer (el camino
 * se enciende junto al número que suma).
 * Fidelidad: plan T6 VE5 y decisión 3 (la potencia de la matriz como CONTEO DE CAMINOS, sin álgebra).
 * Matriz binaria (1 = hay influencia directa), como la del MICMAC original. Caso nuclear: Godet (2000),
 * ficha 6 — «problemas de ubicación de las centrales» del puesto 32 al 10.
 * Palabras: contexto 28, reto 8; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH7, DEP, EligeImagen, Escena, Gato, Gerente, INF, Img, PAPEL_PF, Portada, PreguntaNumero, Progreso, VARIABLES, barajar, useRonda } from "../../comun/hacer.jsx";

const POS = { for: [14, 50], cal: [47, 50], pri: [84, 16], ing: [84, 84] };
const FLECHAS = [["for", "cal"], ["cal", "pri"], ["cal", "ing"], ["pri", "ing"]];
const NUEVA = ["ing", "for"];
const CAMINOS = [["for", "cal", "pri"], ["for", "cal", "ing"], ["cal", "pri", "ing"]];
const DIRECTA = { cal: 2, for: 1, pri: 1, ing: 0 };
const INDIRECTA = { for: 2, cal: 1, pri: 0, ing: 0 };
const ORDEN_D = ["cal", "for", "pri", "ing"], ORDEN_I = ["for", "cal", "pri", "ing"];

const PREDICE = {
  id: "sube", correcta: "for",
  opciones: ["for", "cal", "pri", "ing"].map((v) => ({ id: v, texto: VARIABLES[v].nombre, img: VARIABLES[v].img, alto: 38,
    retro: { for: "Sí: la formación mueve a la calidad, y la calidad mueve a dos más.", cal: "Ya era primera; con lo indirecto baja: solo tiene un camino de dos pasos.",
      pri: "La prima solo mueve al ingreso, y el ingreso no mueve a nadie.", ing: "El ingreso no influye en ninguna: no tiene caminos." }[v] })),
};
const NUCLEAR = {
  id: "nuclear", correcta: "reordena",
  opciones: [
    { id: "reordena", texto: "Reordenó lo que el grupo respondió", img: "tablero-corcho", alto: 36, retro: "Sí: usa las mismas respuestas del grupo y cuenta los caminos." },
    { id: "corrige", texto: "Corrigió las respuestas del grupo", img: "sello-goma", alto: 36, retro: "No cambia ninguna casilla: solo cuenta los caminos indirectos." },
    { id: "datos", texto: "Trajo datos nuevos de fuera", img: "archivador-cajones", alto: 36, retro: "No agrega información: sale de la misma matriz del grupo." },
  ],
};

function Diagrama({ encendido = -1, conNueva = false }) {
  const c = encendido >= 0 ? CAMINOS[encendido] : null;
  const usa = (a, b) => c && ((c[0] === a && c[1] === b) || (c[1] === a && c[2] === b));
  const P = (v) => [POS[v][0], POS[v][1] * 0.6];
  const linea = ([a, b], nueva = false) => {
    const [x1, y1] = P(a), [x2, y2] = P(b);
    const on = usa(a, b);
    const col = nueva ? "#F2C14E" : on ? INF : "#C9CED8";
    const mk = `url(#h05-p${nueva ? "n" : on ? "on" : ""})`;
    if (nueva) {
      /* La flecha nueva rodea por debajo de la calidad: no parece que entre en ella. */
      return <path key={a + b} d={`M${x1 - 6} ${y1 + 4} Q 47 74 ${x2 + 2} ${y2 + 8}`} fill="none" stroke={col} strokeWidth="1.4" strokeDasharray="3 2" markerEnd={mk} />;
    }
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), r0 = 10, r1 = 11.5;
    return <line key={a + b} x1={x1 + (dx / L) * r0} y1={y1 + (dy / L) * r0} x2={x2 - (dx / L) * r1} y2={y2 - (dy / L) * r1} stroke={col} strokeWidth={on ? 2.2 : 1.3} markerEnd={mk} className={on ? "h05-on" : undefined} />;
  };
  return (
    <div className="h05-diagrama" role="img" aria-label={`Flechas: formación a calidad, calidad a prima, calidad a ingreso, prima a ingreso${conNueva ? ", y la nueva: ingreso a formación" : ""}.`}>
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          {[["", "#C9CED8"], ["on", INF], ["n", "#F2C14E"]].map(([k, col]) => (
            <marker key={k} id={`h05-p${k}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill={col} /></marker>
          ))}
        </defs>
        {FLECHAS.map((f) => linea(f))}
        {conNueva && linea(NUEVA, true)}
      </svg>
      {Object.entries(POS).map(([v, [x, y]]) => (
        <span key={v} className="h05-nodo" data-en={c?.includes(v) ? "1" : undefined} style={{ left: `${x}%`, top: `${y}%` }}>
          <Img id={VARIABLES[v].img} alto={34} /><b>{VARIABLES[v].corto}</b>
        </span>
      ))}
    </div>
  );
}

function Ranking({ indirecta }) {
  const orden = indirecta ? ORDEN_I : ORDEN_D;
  const pts = indirecta ? INDIRECTA : DIRECTA;
  return (
    <div className="h05-ranking" aria-label={`Ranking ${indirecta ? "con lo indirecto" : "directo"}: ${orden.map((v, i) => `${i + 1}. ${VARIABLES[v].corto} ${pts[v]}`).join(", ")}`}>
      <p className="h05-rank-t" style={{ color: indirecta ? DEP : INF }}>{indirecta ? "Con caminos de dos pasos" : "Clasificación directa"}</p>
      <div className="h05-rank-lista">
        {Object.keys(POS).map((v) => (
          <span key={v} className="h05-rank-fila" data-sube={indirecta && v === "for" ? "1" : undefined} style={{ transform: `translateY(${orden.indexOf(v) * 40}px)` }}>
            <b className="h05-puesto">{orden.indexOf(v) + 1}.º</b><Img id={VARIABLES[v].img} alto={24} /><span>{VARIABLES[v].corto}</span><b className="h05-pts">{pts[v]}</b>
            {indirecta && v === "for" && <i aria-hidden="true">▲</i>}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function H05QuienSube({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ve-h05-quien-sube";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(3, terminar);
  const [opc, setOpc] = useState({ p: PREDICE.opciones, n: NUCLEAR.opciones });
  const [fase, setFase] = useState(-1);
  useEffect(() => {
    if (ronda.paso !== 0 || !ronda.resuelto) return;
    const t = [0, 1, 2].map((k) => setTimeout(() => setFase(k), 400 + k * 1300));
    t.push(setTimeout(() => setFase(3), 400 + 3 * 1300));
    return () => t.forEach(clearTimeout);
  }, [ronda.paso, ronda.resuelto]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOpc({ p: barajar(PREDICE.opciones), n: barajar(NUCLEAR.opciones) }); setEmpezado(true); }}
        escena={<Escena izq={{ id: "ficha-domino", alto: 62 }} mascota={<Gerente tamano={158} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-corcho", alto: 76 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="En la clasificación directa del taller, la calidad va primera. El MICMAC cuenta también los caminos de dos pasos: A mueve a B, que mueve a C."
        reto="Predice qué variable sube al contar lo indirecto." />
    );
  }
  const p = ronda.paso;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH7 + CSS_H05}</style>
      <Progreso total={3} resultados={ronda.resultados} />
      {p < 2 && (
        <div className="ph-escena h05-escena">
          <div className="h05-quien"><Gato tamano={52} animo={ronda.resuelto ? "feliz" : "quieta"} /><p>{p === 0 ? "Matriz de juguete: 1 = hay influencia directa." : "El taller agrega una flecha: el ingreso paga cursos de catación."}</p></div>
          <p className="h05-camino" aria-live="polite">{p === 0 && fase >= 0 && fase < 3 ? `Camino ${fase + 1} de 3: ${CAMINOS[fase].map((v) => VARIABLES[v].corto).join(" → ")}` : "\u00A0"}</p>
          <Diagrama encendido={p === 0 && fase >= 0 && fase < 3 ? fase : -1} conNueva={p === 1} />
          {p === 0 && <Ranking indirecta={fase >= 3} />}
        </div>
      )}
      {p === 0 && <>
        <h2 className="of-consigna">¿Qué variable sube al contar lo indirecto?</h2>
        <EligeImagen opciones={opc.p} correcta={PREDICE.correcta} columnas={2} etiqueta="Variables"
          onFallo={(x) => onFallo?.({ item: PREDICE.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(PREDICE.id, ok, eleccion)} />
        {fase >= 3 && <p className="h05-nota of-cae">La formación tenía 1 flecha, pero llega a dos variables por la calidad.</p>}
      </>}
      {p === 1 && <>
        <h2 className="of-consigna">¿Cuántos caminos de dos pasos salen ahora de la prima?</h2>
        <PreguntaNumero key="prima" pedida={1} conFraccion={false} etiqueta="Caminos de dos pasos desde la prima"
          tipicos={[{ resp: "0", retro: "Ahora el ingreso sí mueve a alguien: sigue la flecha nueva." }, { resp: "2", retro: "Desde la prima sale una flecha; luego sigue una del ingreso." }]}
          retroDistinto="Sigue las flechas: prima → ingreso → … ¿y desde ahí?" retroBien="Uno: prima → ingreso → formación. La flecha nueva abrió el camino."
          onFallo={() => onFallo?.({ item: "prima" })} onResuelta={({ ok, respuesta }) => ronda.anotar("prima", ok, respuesta)} />
      </>}
      {p === 2 && <>
        <div className="ph-escena h05-nuclear of-cae">
          <Img id="torre-cable" alto={86} />
          <p><small>Godet · estudio nuclear francés, 1972</small>«Problemas de ubicación de las centrales» pasó del <b>puesto 32</b> al <b>puesto 10</b> al contar lo indirecto.</p>
        </div>
        <h2 className="of-consigna">¿Qué hizo el MICMAC con esa variable?</h2>
        <EligeImagen opciones={opc.n} correcta={NUCLEAR.correcta} columnas={1} etiqueta="Qué hizo el MICMAC"
          onFallo={(x) => onFallo?.({ item: NUCLEAR.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(NUCLEAR.id, ok, eleccion)} />
        {ronda.resuelto && <div className="h05-cierre of-cae"><Gato tamano={58} animo="feliz" /><p>Y anticipó con casi diez años los conflictos por la ubicación de las centrales.</p></div>}
      </>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H05 = `
.h05-escena { padding: 10px 8px; display: grid; gap: 8px; }
.h05-quien { display: flex; align-items: center; gap: 8px; }
.h05-quien p { margin: 0; font: 600 13.5px/1.35 Geist, Inter, sans-serif; }
.h05-diagrama { position: relative; width: 100%; aspect-ratio: 100 / 60; }
.h05-diagrama svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.h05-diagrama { margin-bottom: 14px; }
.h05-nodo { position: absolute; transform: translate(-50%, -50%); display: grid; justify-items: center; gap: 1px; padding: 3px 5px; border-radius: 10px; background: #F6EFD9; color: #1c1a16; box-shadow: 0 3px 0 rgba(0,0,0,.3);
  font: 700 11.5px/1.1 Geist, Inter, sans-serif; transition: box-shadow 300ms; }
.h05-nodo[data-en] { box-shadow: 0 0 0 3px ${INF}, 0 3px 0 rgba(0,0,0,.3); }
.h05-on { animation: h05-on 900ms ease-out both; }
@keyframes h05-on { from { stroke-dashoffset: 40; stroke-dasharray: 40; } to { stroke-dashoffset: 0; stroke-dasharray: 40; } }
.h05-camino { margin: 0; min-height: 1.3em; text-align: center; color: ${INF}; font: 700 12.5px/1.3 "Geist Mono", monospace; }
.h05-ranking { display: grid; gap: 4px; }
.h05-rank-t { margin: 0; font: 700 12px/1.2 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .05em; }
.h05-rank-lista { position: relative; height: 160px; }
.h05-rank-fila { position: absolute; left: 0; right: 0; top: 0; height: 36px; display: grid; grid-template-columns: 32px auto 1fr auto 14px; align-items: center; gap: 6px; padding: 0 8px; border-radius: 10px;
  background: #1B1E24; border: 1px solid #3A3F49; font: 600 14px/1 Geist, Inter, sans-serif; transition: transform 900ms cubic-bezier(.5,0,.3,1); }
.h05-rank-fila[data-sube] { border: 2px solid #F2C14E; }
.h05-rank-fila i { color: #F2C14E; font-style: normal; }
.h05-puesto { font: 700 13px "Geist Mono", monospace; color: #B6BBC5; }
.h05-pts { font: 800 15px "Geist Mono", monospace; }
.h05-nota { margin: 0; padding: 8px 10px; border-radius: 10px; background: rgba(242,193,78,.10); border: 1px solid #F2C14E; font: 600 14px/1.35 Geist, Inter, sans-serif; }
.h05-nuclear { display: flex; gap: 10px; align-items: center; padding: 12px; }
.h05-nuclear p { margin: 0; font: 500 15px/1.4 Geist, Inter, sans-serif; }
.h05-nuclear small { display: block; margin-bottom: 3px; font: 600 11.5px/1.2 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .05em; color: #B6BBC5; }
.h05-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h05-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; }
.of[data-pieza^="pro-ve-h05"] .ph-cajones .ph-cajon { grid-template-columns: auto 1fr; grid-template-rows: auto; justify-items: start; align-items: center; text-align: left; gap: 8px; padding: 8px 8px; min-height: 0; }
@media (prefers-reduced-motion: reduce) { .h05-on { animation: none; } .h05-rank-fila { transition: none; } }
`;
