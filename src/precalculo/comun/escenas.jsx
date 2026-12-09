import { texAHtml as _tex } from "./Formula.jsx";

/*
 * Escenas dibujadas del piloto (SVG, sin imágenes externas).
 *
 * <Baldosas>  — el modelo de área: baldosas x² (violeta), x (cian), 1 (ámbar),
 *              con los mismos colores que sus términos en la fórmula. Las
 *              piezas VIAJAN del montón a su sitio en el rectángulo (no aparecen).
 *              Fiel solo con términos positivos (plan §1): no dibuja negativos.
 * <Balanza>  — la igualdad: el brazo se inclina según la diferencia de los lados.
 */
const X = 66, U = 22, G = 2;

const tam = (t) => (t === "x" ? X : U);
const rolDe = (a, b) => (a === "x" && b === "x" ? "cuad" : a === "x" || b === "x" ? "lin" : "cte");

export function Baldosas({ filas, cols, armado = true, conMonton = !armado, rotuloArriba, rotuloIzq, rolLadoIzq, rolLadoArriba, marcar = [], ancho = 300, ocultar = [], titulo }) {
  const piezas = [];
  let y = 0;
  filas.forEach((f, r) => {
    let x = 0;
    cols.forEach((c, k) => {
      piezas.push({ id: `${r}-${k}`, rol: rolDe(f, c), w: tam(c), h: tam(f), x, y, r, k });
      x += tam(c) + G;
    });
    y += tam(f) + G;
  });
  const W = cols.reduce((s, c) => s + tam(c) + G, -G);
  const H = filas.reduce((s, f) => s + tam(f) + G, -G);
  /* El montón: por tipo, en filas debajo del rectángulo */
  const orden = { cuad: 0, lin: 1, cte: 2 };
  const enMonton = [...piezas].sort((a, b) => orden[a.rol] - orden[b.rol]);
  let mx = 0, my = H + 46, altoFila = 0;
  const limite = Math.max(W, 240);
  const monton = {};
  enMonton.forEach((p) => {
    const w = p.rol === "lin" ? X : p.w, h = p.rol === "lin" ? U : p.h; /* la tira en el montón, acostada */
    if (mx + w > limite) { mx = 0; my += altoFila + 6; altoFila = 0; }
    monton[p.id] = { x: mx, y: my, rot: p.rol === "lin" && p.w !== X };
    mx += w + 6; altoFila = Math.max(altoFila, h);
  });
  const alto = conMonton ? Math.max(H, my + altoFila) : H; /* con montón: el mismo alto armado o no, nada salta */
  const M = 34; /* margen para rótulos de lados */
  const ox = conMonton ? Math.max(0, (Math.max(W, limite) - W) / 2) : 0; /* el rectángulo armado, centrado */
  const vbW = (conMonton ? Math.max(W, limite) : W) + M + 8;
  const vbH = Math.max(H, alto) + M + 8;
  const lado = (lista, eje) => {
    let p = 0;
    return lista.map((t, i) => {
      const L = tam(t);
      const rol = (eje === "izq" ? rolLadoIzq : rolLadoArriba) || (t === "x" ? "lin" : "cte");
      const seg = eje === "arriba"
        ? <line key={i} className="lado" x1={p + 3} y1={-10} x2={p + L - 3} y2={-10} stroke={`var(--t-${rol})`} />
        : <line key={i} className="lado" x1={-10} y1={p + 3} x2={-10} y2={p + L - 3} stroke={`var(--t-${rol})`} />;
      p += L + G;
      return seg;
    });
  };
  return (
    <svg className="pc-bald" viewBox={`${-M} ${-M} ${vbW} ${vbH}`} width={Math.min(ancho, vbW * 1.25)} style={{ maxWidth: "100%", height: "auto", display: "block", margin: "0 auto" }} role="img" aria-label={titulo}>
      <g aria-hidden="true">
        <g transform={`translate(${ox} 0)`}>
        {armado && lado(cols, "arriba")}
        {armado && lado(filas, "izq")}
        {armado && rotuloArriba && <text x={W / 2} y={-18} textAnchor="middle" fill="var(--pc-ink)">{rotuloArriba}</text>}
        {armado && rotuloIzq && <text x={-18} y={H / 2} textAnchor="middle" dominantBaseline="middle" fill="var(--pc-ink)" transform={`rotate(-90 -18 ${H / 2})`}>{rotuloIzq}</text>}
        </g>
        {piezas.map((p, i) => {
          const m = monton[p.id];
          const enSitio = armado;
          const tx = enSitio ? p.x + ox : m.x, ty = enSitio ? p.y : m.y;
          const w = !enSitio && p.rol === "lin" ? X : p.w, h = !enSitio && p.rol === "lin" ? U : p.h;
          const oculta = ocultar.includes(p.rol) || ocultar.includes(p.id);
          return (
            <g key={p.id} className="pc-pieza" style={{ transform: `translate(${tx}px, ${ty}px)`, transitionDelay: `${i * 35}ms`, opacity: oculta ? 0 : 1 }}>
              <rect className={`b-${p.rol}`} width={w} height={h} rx="3" />
              {marcar.includes(p.rol) && <rect width={w} height={h} rx="3" fill="none" stroke="var(--pc-ink)" strokeWidth="2.5" />}
            </g>
          );
        })}
        {ocultar.length > 0 && armado && piezas.filter((p) => ocultar.includes(p.rol) || ocultar.includes(p.id)).map((p) => (
          <rect key={"h" + p.id} className="b-hueco" x={p.x + ox + 1} y={p.y + 1} width={p.w - 2} height={p.h - 2} rx="3" />
        ))}
      </g>
    </svg>
  );
}

/* Leyenda de baldosas: forma + color + nombre (el color nunca va solo) */
export function LeyendaBaldosas() {
  const it = [["cuad", X, X, "x²"], ["lin", X, U, "x"], ["cte", U, U, "1"]];
  return (
    <div style={{ display: "flex", gap: 14, justifyContent: "center", alignItems: "center", flexWrap: "wrap", fontSize: 14, color: "var(--pc-ink2)" }} aria-hidden="true">
      {it.map(([r, w, h, n]) => (
        <span key={r} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <svg width={w * 0.4} height={h * 0.4} viewBox={`0 0 ${w} ${h}`}><rect width={w} height={h} rx="3" fill={`var(--t-${r})`} /></svg>
          <span className={`t-${r}`} style={{ fontFamily: "KaTeX_Math, serif", fontStyle: n === "1" ? "normal" : "italic", fontSize: 17 }}>{n}</span>
        </span>
      ))}
    </div>
  );
}

/* La balanza. izq/der: valores numéricos; los platos cuelgan siempre derechos. */
export function Balanza({ izq, der, etqIzq, etqDer, bloquesIzq, bloquesDer, titulo }) {
  const dif = der - izq;
  const ang = Math.max(-14, Math.min(14, dif * 4));
  const rad = (ang * Math.PI) / 180;
  const T = "transform 600ms cubic-bezier(.3,.9,.4,1)";
  const plato = (lado) => ({ x: lado * 100 * Math.cos(rad), y: lado * 100 * Math.sin(rad) });
  const pi = plato(-1), pd = plato(1);
  const bloques = (n) => Array.from({ length: Math.max(0, Math.min(n, 12)) }, (_, i) => (
    <rect key={i} x={-29 + (i % 4) * 15} y={-16 - Math.floor(i / 4) * 15} width="13" height="13" rx="2" fill="var(--t-cte)" />
  ));
  const Plato = ({ p, bl, etq }) => (
    <g style={{ transform: `translate(${p.x}px, ${p.y}px)`, transition: T }}>
      <path d="M-38 0 h76 l-8 10 h-60 z" fill="var(--pc-s2)" stroke="var(--pc-ink2)" />
      {bl != null && bloques(bl)}
      <text x="0" y="32" textAnchor="middle" fill="var(--pc-ink)" fontSize="17" fontFamily="var(--pc-mono)">{etq}</text>
    </g>
  );
  return (
    <svg viewBox="-150 -80 300 135" width="100%" style={{ maxWidth: 320 }} role="img" aria-label={titulo || (dif === 0 ? "La balanza está nivelada" : dif > 0 ? "La balanza se inclina a la derecha" : "La balanza se inclina a la izquierda")}>
      <polygon points="-14,46 14,46 0,0" fill="var(--pc-ink3)" />
      <g style={{ transform: `rotate(${ang}deg)`, transition: T }}>
        <rect x="-110" y="-3" width="220" height="6" rx="3" fill="var(--pc-ink2)" />
      </g>
      <Plato p={pi} bl={bloquesIzq} etq={etqIzq} />
      <Plato p={pd} bl={bloquesDer} etq={etqDer} />
    </svg>
  );
}

/*
 * <TablaProductos> — la abstracción honesta del piso de baldosas cuando hay
 * signos negativos (plan §1): la misma cuadrícula, sin áreas. Cada celda es el
 * producto de su fila por su columna, con el color de su papel.
 *   lados: { arriba: [{tex, rol}], izq: [{tex, rol}] }, celdas: [[{tex, rol}]]
 */
export function TablaProductos({ arriba, izq, celdas, titulo, ocultas = [] }) {
  const c = (t, extra = {}) => <span dangerouslySetInnerHTML={{ __html: _tex(t) }} {...extra} />;
  return (
    <table className="pc-tabla" aria-label={titulo}>
      <thead><tr><th aria-hidden="true">×</th>{arriba.map((a, i) => <th key={i} scope="col" className={a.rol ? `t-${a.rol}` : ""}>{c(a.tex)}</th>)}</tr></thead>
      <tbody>
        {izq.map((f, r) => (
          <tr key={r}>
            <th scope="row" className={f.rol ? `t-${f.rol}` : ""}>{c(f.tex)}</th>
            {celdas[r].map((x, k) => (
              <td key={k} className={x.rol ? `t-${x.rol}` : ""} data-oculta={ocultas.includes(`${r}-${k}`) ? "1" : undefined}>{c(x.tex)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/*
 * <CuadradoMenos> — prueba geométrica de a² − b² = (a + b)(a − b), con x > 3.
 * fase 0: el cuadrado x² · fase 1: se quita la esquina 3×3 · fase 2: la franja
 * de abajo se corta y GIRA hasta el costado (se mueve, no aparece).
 */
export function CuadradoMenos({ fase }) {
  const A = 150, B = 50; /* x y 3 en unidades de dibujo */
  const T = "transform 900ms cubic-bezier(.3,.9,.4,1)";
  return (
    <svg viewBox="-34 -34 250 222" width="100%" style={{ maxWidth: 300, display: "block", margin: "0 auto" }} role="img"
      aria-label={fase === 0 ? "Un cuadrado de lado x" : fase === 1 ? "El cuadrado sin la esquina de 3 por 3" : "La franja de abajo, girada al costado: un rectángulo de x más 3 por x menos 3"}>
      <g className="pc-bald">
        {/* parte de arriba: x por (x − 3) */}
        <rect x="0" y="0" width={A} height={A - B} rx="3" fill="var(--t-cuad)" />
        {/* franja que se mueve: (x − 3) por 3 */}
        <g style={{ transform: fase >= 2 ? `translate(${A + B}px, 0px) rotate(90deg)` : `translate(0px, ${A - B}px)`, transition: T }}>
          <rect x="0" y="0" width={A - B} height={B} rx="3" fill="var(--t-cuad)" stroke="var(--pc-ink)" strokeWidth="2" />
        </g>
        {/* la esquina 3×3 */}
        <rect x={A - B} y={A - B} width={B} height={B} rx="3" fill={fase === 0 ? "var(--t-cte)" : "none"} stroke={fase === 0 ? "none" : "var(--pc-ink3)"} strokeDasharray="4 4" style={{ opacity: fase >= 2 ? 0 : 1, transition: "opacity 400ms" }} />
        {fase === 1 && <text x={A - B / 2} y={A - B / 2 + 6} textAnchor="middle" fill="var(--pc-ink2)" style={{ fontStyle: "normal" }}>−9</text>}
        {/* rótulos */}
        {fase < 2 && <><text x={A / 2} y={-14} textAnchor="middle" fill="var(--pc-ink)">x</text><text x={-16} y={A / 2} textAnchor="middle" fill="var(--pc-ink)">x</text></>}
        {fase >= 2 && <><text x={(A + B) / 2} y={-14} textAnchor="middle" fill="var(--pc-ink)">x + 3</text><text x={-16} y={(A - B) / 2} textAnchor="middle" fill="var(--pc-ink)" transform={`rotate(-90 -16 ${(A - B) / 2})`}>x − 3</text></>}
      </g>
    </svg>
  );
}
