/*
 * PROSPECTIVA · T7 JUEGO DE ACTORES (MACTOR) · lo común de los Hacer de Gen.
 *
 * Va en su propio archivo (no en hacer.jsx) para que el paquete de T7 no dependa del PR de T6:
 * importa lo genérico de hacer.jsx tal como está en main y agrega solo lo de actores.
 *   ACTORES               los seis actores de Altomira (inventados; papeles reales del sector).
 *   <Postura v>           +1 / 0 / −1 con forma Y color: +1 violeta en círculo, −1 rosa en cuadrado,
 *                         0 gris con raya. Nunca solo color (plan T7 §6).
 *   <MatrizPosiciones>    Actores × Objetivos (filas = actores, columnas = objetivos).
 *   convergencias / divergencias(m, i, j)   cuántos objetivos comparten / enfrentan dos actores.
 *   <Grafo>               gráfico de convergencias o divergencias: actores en círculo, una línea por
 *                         par, más gruesa cuanto más objetivos (y con su número escrito).
 *   <PlanoActores>        el plano de Godet para ACTORES: dependencia en abscisas, influencia en
 *                         ordenadas; cuatro zonas: dominantes, de enlace, autónomos, dominados.
 * Fidelidad (plan T7 §1): la postura es frente a un OBJETIVO, no simpatía entre personas; el poder
 * solo multiplica el peso de la postura (fase 6), no decide quién «gana».
 * Imágenes: objetos del catálogo ilustrado de Gemini ya revisados (los retratos de actores del plan §6
 * aún no existen; anotado en la orden). Matriz, líneas y plano llevan datos exactos: van con código.
 */
import { Img, TONO } from "./hacer.jsx";

export const ACTORES = {
  caf: { nombre: "Caficultores asociados", corto: "Caficultores", img: "rama-cafeto" },
  ger: { nombre: "Gerencia de la cooperativa", corto: "Gerencia", img: "edificio-oficinas" },
  com: { nombre: "Comprador internacional", corto: "Comprador", img: "portacontenedores" },
  tos: { nombre: "Tostadora nacional", corto: "Tostadora", img: "tostadora" },
  gob: { nombre: "Gobierno local", corto: "Gobierno", img: "m:edificio-gobierno" },
  amb: { nombre: "Asociación ambiental", corto: "Ambiental", img: "edificio-ambiental" },
};

export const AC = "#B9A4FF"; // acuerdo, +1 (violeta)
export const DES = "#F592CF"; // desacuerdo, −1 (rosa)
export const NEU = "#8A909C"; // neutral, 0 (gris tinta)
export const INF_A = "#4FC9E0"; // influencia (cian, como en T6)
export const PER = "#F2C14E"; // actores (ámbar)

export const textoPostura = (v) => (v === 1 ? "+1" : v === -1 ? "−1" : v === 0 ? "0" : "?");
export const leePostura = (v) => (v === 1 ? "de acuerdo" : v === -1 ? "en desacuerdo" : v === 0 ? "neutral" : "sin poner");

export function Postura({ v, tam = 30, marca = null }) {
  const forma = v === 1 ? "ja-pos--mas" : v === -1 ? "ja-pos--menos" : v === 0 ? "ja-pos--cero" : "ja-pos--vacia";
  return <span className={`ja-pos ${forma}`} data-marca={marca} style={{ width: tam, height: tam }} aria-label={leePostura(v)}>{textoPostura(v)}</span>;
}

/* Convergencias: objetivos donde los dos tienen la MISMA postura y no es 0. Divergencias: posturas opuestas. */
export const convergencias = (m, i, j) => m[i].reduce((s, v, k) => s + (v !== 0 && v === m[j][k] ? 1 : 0), 0);
export const divergencias = (m, i, j) => m[i].reduce((s, v, k) => s + (v !== 0 && v === -m[j][k] ? 1 : 0), 0);

/*
 * MATRIZ DE POSICIONES. actores: ids · objetivos: [{ id, corto }] · m: filas de posturas (null = vacía).
 * resalta: índice de fila activa · marcas: { "i-k": "bien"|"mal" }.
 */
export function MatrizPosiciones({ actores, objetivos, m, resalta = null, marcas = {}, etiqueta = "Matriz de posiciones" }) {
  return (
    <div className="ja-matriz-caja">
      <table className="ja-matriz" aria-label={etiqueta}>
        <thead>
          <tr><th scope="col"><span className="ja-esquina">Actor \ Objetivo</span></th>{objetivos.map((o) => <th key={o.id} scope="col">{o.corto}</th>)}</tr>
        </thead>
        <tbody>
          {actores.map((a, i) => (
            <tr key={a} data-activa={resalta === i ? "1" : undefined}>
              <th scope="row"><span><Img id={ACTORES[a].img} alto={18} style={{ flex: "none" }} /><span>{ACTORES[a].corto}</span></span></th>
              {objetivos.map((o, k) => <td key={o.id}><Postura v={m[i]?.[k] ?? null} tam={28} marca={marcas[`${i}-${k}`]} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/*
 * GRAFO de convergencias o divergencias. actores: ids · pares: [{ a, b, valor }] (valor 0 no se dibuja)
 * tipo: "conv" (violeta, continua) | "div" (rosa, discontinua) · elegidos: ids tocados · onTocar(id).
 * El número de cada línea va escrito en su mitad: el grosor no es lo único que lo dice.
 */
export function Grafo({ actores, pares, tipo = "conv", elegidos = [], marcaPar = null, onTocar = null, deshabilitado = false, alto = 236, max = 3 }) {
  const W = 300, H = alto, cx = W / 2, cy = H / 2, rx = 108, ry = H / 2 - 34;
  const pos = Object.fromEntries(actores.map((a, i) => {
    const t = -Math.PI / 2 + (i * 2 * Math.PI) / actores.length;
    return [a, { x: cx + rx * Math.cos(t), y: cy + ry * Math.sin(t) }];
  }));
  const color = tipo === "conv" ? AC : DES;
  return (
    <div className="ja-grafo" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Gráfico de ${tipo === "conv" ? "convergencias" : "divergencias"}: ${pares.filter((p) => p.valor > 0).map((p) => `${ACTORES[p.a].corto} y ${ACTORES[p.b].corto}, ${p.valor}`).join("; ") || "sin líneas"}`}>
        {pares.filter((p) => p.valor > 0).map((p) => {
          const A = pos[p.a], B = pos[p.b];
          const centro = Math.hypot((A.x + B.x) / 2 - cx, (A.y + B.y) / 2 - cy) < 14; // dos líneas que se cruzan en el centro: el número se corre
          const f = p.en ?? (centro ? 0.36 : 0.5); const mx = A.x + (B.x - A.x) * f, my = A.y + (B.y - A.y) * f;
          const g = 1.5 + (5.5 * Math.min(p.valor, max)) / max;
          const marcado = marcaPar && ((marcaPar.a === p.a && marcaPar.b === p.b) || (marcaPar.a === p.b && marcaPar.b === p.a));
          return (
            <g key={`${p.a}-${p.b}`} className="ja-linea" style={{ opacity: marcaPar && !marcado ? 0.35 : 1 }}>
              <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={color} strokeWidth={g} strokeLinecap="round" strokeDasharray={tipo === "div" ? "7 5" : undefined} />
              <circle cx={mx} cy={my} r="10" fill="#14171D" stroke={color} strokeWidth="1.5" />
              <text x={mx} y={my + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#F4F5F7" fontFamily="Geist Mono, monospace">{Number.isInteger(p.valor) ? p.valor : p.valor.toFixed(1).replace(".", ",")}</text>
            </g>
          );
        })}
      </svg>
      {actores.map((a) => (
        <button key={a} type="button" className="ja-nodo" data-actor={a} data-elegido={elegidos.includes(a) ? "1" : undefined}
          disabled={deshabilitado || !onTocar} onClick={() => onTocar?.(a)}
          style={{ left: `${(pos[a].x / W) * 100}%`, top: `${(pos[a].y / H) * 100}%` }} aria-pressed={elegidos.includes(a)}>
          <Img id={ACTORES[a].img} alto={30} />
          <span>{ACTORES[a].corto}</span>
        </button>
      ))}
    </div>
  );
}

/* Las cuatro zonas del plano de ACTORES (Godet, ficha 7, fase 5). No son las de variables (T6). */
export const ZONAS_ACTORES = {
  dominantes: { nombre: "Dominantes", sub: "mucha influencia, poca dependencia", fila: 0, col: 0 },
  enlace: { nombre: "De enlace", sub: "mucha influencia, mucha dependencia", fila: 0, col: 1 },
  autonomos: { nombre: "Autónomos", sub: "poca influencia, poca dependencia", fila: 1, col: 0 },
  dominados: { nombre: "Dominados", sub: "poca influencia, mucha dependencia", fila: 1, col: 1 },
};
export const zonaActor = ({ inf, dep }, corte = 6) => (inf > corte ? (dep > corte ? "enlace" : "dominantes") : (dep > corte ? "dominados" : "autonomos"));

/*
 * PLANO DE ACTORES. puntos: [{ id, inf, dep, ok }] · max 12, corte 6 (el promedio) · marcas: { zona: "bien"|"mal"|"error" }
 * revela: con nombres o con «?» · nombres: { zona: "texto" } para sobrescribir un rótulo (el del pasante).
 */
export function PlanoActores({ puntos = [], max = 13, corte = 6, marcas = {}, onTocar = null, deshabilitado = false, revela = true, nombres = {}, resalta = null }) {
  // Los nombres de zona van FUERA del área (arriba las de mucha influencia, abajo las de poca):
  // así ningún actor queda encima de un rótulo. El área sigue tocable por cuadrante.
  const rotulo = (z) => {
    const d = ZONAS_ACTORES[z];
    return (
      <span key={z} className="ja-rotulo" data-zona-rotulo={z} data-marca={marcas[z]} style={{ gridColumn: d.col + 1 }}>
        <b>{revela ? (nombres[z] ?? d.nombre) : "?"}</b>
        {revela && !nombres[z] && <small>{d.sub}</small>}
      </span>
    );
  };
  const cols = { gridTemplateColumns: `${(corte / max) * 100}% 1fr` };
  return (
    <div className="ja-plano">
      <span className="ja-eje-y" style={{ color: INF_A }}>Influencia ↑</span>
      <div className="ja-rotulos" style={cols}>{["dominantes", "enlace"].map(rotulo)}</div>
      <div className="ja-plano-area" style={{ ...cols, gridTemplateRows: `1fr ${(corte / max) * 100}%` }}>
        {Object.entries(ZONAS_ACTORES).map(([z, d]) => (
          <button key={z} type="button" className="ja-zona" data-zona={z} data-marca={marcas[z]} disabled={deshabilitado || !onTocar}
            aria-label={revela ? (nombres[z] ?? d.nombre) : `Zona ${d.fila === 0 ? "de arriba" : "de abajo"} a la ${d.col === 0 ? "izquierda" : "derecha"}`}
            style={{ gridRow: d.fila + 1, gridColumn: d.col + 1 }} onClick={() => onTocar?.(z)} />
        ))}
        {puntos.map((p) => (
          <span key={p.id} className="ja-punto" data-ok={p.ok === false ? "0" : "1"} data-resalta={resalta === p.id ? "1" : undefined}
            style={{ left: `${(p.dep / max) * 100}%`, bottom: `${(p.inf / max) * 100}%` }}>
            <Img id={ACTORES[p.id].img} alto={20} />
            <em>{ACTORES[p.id].corto}</em>
          </span>
        ))}
      </div>
      <div className="ja-rotulos ja-rotulos--abajo" style={cols}>{["autonomos", "dominados"].map(rotulo)}</div>
      <span className="ja-eje-x">Dependencia →</span>
    </div>
  );
}

export const CSS_JA = `
.ja-pos { display: inline-grid; place-items: center; font: 700 13px/1 "Geist Mono", monospace; border: 2px solid; box-sizing: border-box; }
.ja-pos--mas { border-radius: 50%; border-color: ${AC}; color: #1A1530; background: ${AC}; }
.ja-pos--menos { border-radius: 4px; border-color: ${DES}; color: #33102A; background: ${DES}; }
.ja-pos--cero { border-radius: 8px; border-color: ${NEU}; color: #F4F5F7; background: #2A2E36; border-style: dashed; }
.ja-pos--vacia { border-radius: 8px; border-color: #3A3F49; color: #6B7280; background: transparent; border-style: dotted; }
.ja-pos[data-marca="mal"] { outline: 3px solid ${TONO.mal}; outline-offset: 2px; }
.ja-pos[data-marca="bien"] { outline: 3px solid ${TONO.bien}; outline-offset: 2px; }
.ja-matriz-caja { background: #F6F1E7; border-radius: 14px; padding: 8px 6px; overflow-x: auto; }
.ja-matriz { width: 100%; table-layout: fixed; border-collapse: collapse; color: #1B1E24; font: 600 12px/1.2 Geist, Inter, sans-serif; }
.ja-matriz th, .ja-matriz td { padding: 4px 3px; text-align: center; border-bottom: 1px solid #DCD3C2; }
.ja-matriz thead th { hyphens: auto; font: 700 11px/1.15 Geist, Inter, sans-serif; color: #5A4A2A; vertical-align: bottom; }
.ja-matriz thead th:first-child { width: 36%; }
.ja-matriz tbody th { text-align: left; font: 700 11.5px/1.15 Geist, Inter, sans-serif; }
.ja-matriz tbody th > span { display: flex; flex-direction: column; align-items: flex-start; gap: 1px; }
.ja-matriz tr[data-activa="1"] { background: #F2C14E55; }
.ja-esquina { font: 600 10px/1.1 Geist, Inter, sans-serif; color: #7A6A4A; }
.ja-grafo { position: relative; width: 100%; background: radial-gradient(circle at 50% 50%, #1E2230 0%, #14171D 75%); border-radius: 16px; border: 1px solid #2E3340; }
.ja-grafo svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.ja-linea line { transition: stroke-width .6s ease; }
.ja-nodo { position: absolute; transform: translate(-50%, -50%); display: grid; justify-items: center; gap: 2px; min-width: 64px; min-height: 44px; padding: 4px 5px; border-radius: 12px; border: 2px solid ${PER}; background: #1B1E24; color: #F4F5F7; font: 700 11px/1.1 Geist, Inter, sans-serif; cursor: pointer; }
.ja-nodo:disabled { cursor: default; opacity: 1; }
.ja-nodo[data-elegido="1"] { background: ${PER}; color: #1B1E24; box-shadow: 0 0 0 3px #F2C14E55; }
.ja-plano { display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto 1fr auto auto; gap: 4px; }
.ja-rotulos { grid-column: 2; display: grid; gap: 4px; }
.ja-rotulo { display: grid; justify-items: center; text-align: center; padding: 3px 2px; border-radius: 8px; color: #F4F5F7; font: 700 14px/1.15 Geist, Inter, sans-serif; }
.ja-rotulo small { font: 600 10.5px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.ja-rotulo[data-marca="bien"] { background: #3CCB8F33; outline: 2px solid ${TONO.bien}; }
.ja-rotulo[data-marca="mal"] { background: #FF6B5A26; outline: 2px solid ${TONO.mal}; }
.ja-rotulo[data-marca="error"] { background: #FF6B5A26; outline: 2px dashed ${TONO.mal}; }
.ja-rotulo[data-marca="error"] b { text-decoration: line-through; text-decoration-color: ${TONO.mal}; }
.ja-eje-y { grid-row: 1 / 4; writing-mode: vertical-rl; transform: rotate(180deg); font: 700 12px/1 Geist, Inter, sans-serif; text-align: center; }
.ja-eje-x { grid-column: 2; grid-row: 4; text-align: right; font: 700 12px/1 Geist, Inter, sans-serif; color: #B6BBC5; }
.ja-plano-area { grid-column: 2; position: relative; display: grid; grid-template-columns: var(--corte) 1fr; grid-template-rows: 1fr var(--corte); aspect-ratio: 1 / 0.9; border-left: 2px solid ${INF_A}; border-bottom: 2px solid #B6BBC5; background: #F6F1E7; border-radius: 0 12px 0 0; overflow: visible; }
.ja-zona { position: relative; display: grid; align-content: start; justify-items: center; gap: 2px; padding: 6px 4px; border: 1px dashed #BFB39B; background: transparent; color: #3A2E14; font: 700 14px/1.15 Geist, Inter, sans-serif; text-align: center; cursor: pointer; min-height: 44px; }
.ja-zona small { font: 600 10.5px/1.2 Geist, Inter, sans-serif; color: #6A5A3A; }
.ja-zona:disabled { cursor: default; }
.ja-zona[data-marca="bien"] { background: #3CCB8F33; outline: 3px solid ${TONO.bien}; outline-offset: -3px; }
.ja-zona[data-marca="mal"] { background: #FF6B5A26; outline: 3px solid ${TONO.mal}; outline-offset: -3px; }
.ja-zona[data-marca="error"] { background: #FF6B5A26; outline: 3px dashed ${TONO.mal}; outline-offset: -3px; }
.ja-zona[data-marca="error"] b { text-decoration: line-through; text-decoration-color: ${TONO.mal}; }
.ja-punto { position: absolute; transform: translate(-50%, 50%); display: grid; justify-items: center; pointer-events: none; animation: ja-cae .6s cubic-bezier(.2,.9,.3,1.2) both; }
.ja-punto img { background: #fff; border-radius: 50%; border: 2px solid ${PER}; padding: 2px; }
.ja-punto[data-ok="0"] img { border-color: #8A909C; border-style: dashed; }
.ja-punto em { font: 700 10px/1 Geist, Inter, sans-serif; font-style: normal; color: #1B1E24; background: #FFFFFFD9; padding: 1px 3px; border-radius: 4px; margin-top: 1px; white-space: nowrap; }
.ja-punto[data-resalta="1"] img { box-shadow: 0 0 0 4px #F2C14E88; }
@keyframes ja-cae { from { opacity: 0; transform: translate(-50%, 0) scale(.6); } to { opacity: 1; transform: translate(-50%, 50%) scale(1); } }
@media (prefers-reduced-motion: reduce) { .ja-punto { animation: none; } .ja-linea line { transition: none; } }
`;
