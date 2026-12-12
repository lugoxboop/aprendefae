import { useCallback, useRef } from "react";

/*
 * Gráficos de Cálculo 1 en SVG (Noether): recta numérica y plano cartesiano,
 * con puntos que se arrastran (Pointer Events, Baseline ampliamente
 * disponible) y también se mueven con las flechas del teclado.
 * Versión mínima del graficador común que se pidió a la Célula A.
 * Colores por papel: entrada cian, salida violeta, pendiente rosa, constante ámbar.
 */

const COLOR = { e: "var(--t-lin)", s: "var(--t-cuad)", p: "var(--t-fac)", k: "var(--t-cte)", ink: "var(--c1-ink)", ok: "var(--c1-ok)", tenue: "var(--c1-ink3)" };
export const colorDe = (c) => COLOR[c] ?? c;

const fmt = (v) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 10) / 10).replace(".", ",")).replace("-", "−");

/* Arrastre: convierte la posición del puntero a coordenadas del viewBox. */
function useArrastre(svgRef, onMover) {
  const activo = useRef(false);
  const aSvg = (ev) => {
    const svg = svgRef.current;
    const pt = svg.createSVGPoint();
    pt.x = ev.clientX; pt.y = ev.clientY;
    return pt.matrixTransform(svg.getScreenCTM().inverse());
  };
  return useCallback((id) => ({
    onPointerDown: (ev) => { activo.current = id; ev.currentTarget.setPointerCapture?.(ev.pointerId); onMover(id, aSvg(ev)); },
    onPointerMove: (ev) => { if (activo.current === id) onMover(id, aSvg(ev)); },
    onPointerUp: () => { activo.current = false; },
    onPointerCancel: () => { activo.current = false; },
  }), [onMover]); // eslint-disable-line react-hooks/exhaustive-deps
}

/* ── Recta numérica ───────────────────────────────────────────────── */
/*
 * <Recta min max marcas tramos puntos arrastrables onMover />
 *   tramos:  [{ a, b, ac, bc, color, sigue }]   (a/b pueden ser ±Infinity: flecha;
 *            sigue: el tramo continúa fuera de la vista, sin punto final)
 *   puntos:  [{ id, x, color, lleno, etiqueta, arriba }]
 *   arrastrables: ids de puntos que se arrastran; paso: redondeo
 */
export function Recta({ min, max, marcas = 1, rotulos, tramos = [], puntos = [], arrastrables = [], paso = 1, onMover, alto: altoPedido, titulo = "Recta numérica", clasePunto }) {
  const abajo = puntos.some((p) => p.arriba === false && p.etiqueta);
  const alto = altoPedido ?? (abajo ? 92 : 74);
  const W = 320; const M = 18; const Y = 40;
  const svgRef = useRef(null);
  const X = (v) => M + ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * (W - 2 * M);
  const V = (px) => min + ((px - M) / (W - 2 * M)) * (max - min);
  const redondear = (v) => Math.max(min, Math.min(max, Math.round(v / paso) * paso));
  const mover = useCallback((id, pt) => onMover?.(id, redondear(V(pt.x))), [onMover, min, max, paso]); // eslint-disable-line react-hooks/exhaustive-deps
  const asas = useArrastre(svgRef, mover);
  const ticks = [];
  for (let v = Math.ceil(min / marcas) * marcas; v <= max + 1e-9; v += marcas) ticks.push(Math.round(v * 1000) / 1000);
  const rot = rotulos ?? ticks.filter((_, k) => ticks.length <= 11 || k % Math.ceil(ticks.length / 11) === 0);
  return (
    <svg ref={svgRef} className="c1-svg" viewBox={`0 0 ${W} ${alto}`} role="img" aria-label={titulo}>
      <line className="eje" x1={M - 10} y1={Y} x2={W - M + 10} y2={Y} />
      <path d={`M${W - M + 12} ${Y} l-8 -5 v10 z`} fill="var(--c1-ink3)" />
      <path d={`M${M - 12} ${Y} l8 -5 v10 z`} fill="var(--c1-ink3)" />
      {ticks.map((v) => <line key={v} className="marca" x1={X(v)} x2={X(v)} y1={Y - 5} y2={Y + 5} />)}
      {rot.filter((v) => !puntos.some((p) => p.arriba === false && p.etiqueta && Math.abs(p.x - v) < 1e-9)).map((v) => <text key={"r" + v} x={X(v)} y={Y + 25} textAnchor="middle" fontSize="14">{fmt(v)}</text>)}
      {tramos.map((t, k) => {
        const fin = t.b === Infinity || t.sigue; const x1 = t.a === -Infinity ? M - 8 : X(t.a); const x2 = fin ? W - M + 8 : X(t.b);
        return (
          <g key={"t" + k} className="c1-entra">
            <line className="tramo" x1={x1} x2={x2} y1={Y} y2={Y} stroke={colorDe(t.color ?? "e")} />
            {t.a !== -Infinity && <circle cx={X(t.a)} cy={Y} r="7" fill={t.ac ? colorDe(t.color ?? "e") : "var(--c1-s1)"} stroke={colorDe(t.color ?? "e")} strokeWidth="3" />}
            {!fin && <circle cx={X(t.b)} cy={Y} r="7" fill={t.bc ? colorDe(t.color ?? "e") : "var(--c1-s1)"} stroke={colorDe(t.color ?? "e")} strokeWidth="3" />}
          </g>
        );
      })}
      {puntos.map((p) => {
        const arr = arrastrables.includes(p.id);
        const c = colorDe(p.color ?? "e");
        return (
          <g key={p.id} className={`${arr ? "asa" : ""} ${clasePunto ?? ""}`} style={{ transform: `translateX(${X(p.x)}px)` }}
            {...(arr ? { ...asas(p.id), tabIndex: 0, role: "slider", "aria-label": p.nombre ?? p.etiqueta ?? "punto", "aria-valuenow": p.x, "aria-valuemin": min, "aria-valuemax": max,
              onKeyDown: (ev) => { const d = ev.key === "ArrowRight" || ev.key === "ArrowUp" ? paso : ev.key === "ArrowLeft" || ev.key === "ArrowDown" ? -paso : 0; if (d) { ev.preventDefault(); onMover?.(p.id, redondear(p.x + d)); } } } : {})}>
            {arr && <circle className="asa-aro" cx="0" cy={Y} r="22" />}
            {arr && <circle className="asa-foco" cx="0" cy={Y} r="12" fill="none" stroke="transparent" />}
            <circle cx="0" cy={Y} r={arr ? 9 : 7} fill={p.lleno === false ? "var(--c1-s1)" : c} stroke={c} strokeWidth="3" />
            {p.etiqueta && <text x="0" y={p.arriba === false ? Y + 44 : Y - 17} textAnchor="middle" fontSize="15" fontWeight="600" style={{ fill: c }}>{p.etiqueta}</text>}
          </g>
        );
      })}
    </svg>
  );
}

/* ── Plano cartesiano ─────────────────────────────────────────────── */
/*
 * <Plano x=[min,max] y=[min,max] paso puntos rectas segmentos onMover>
 *   puntos:    [{ id, x, y, color, etiqueta }]   arrastrables: ids
 *   rectas:    [{ m, b, color, ancho, vertical }]  (y = m x + b, o x = vertical)
 *   segmentos: [{ x1, y1, x2, y2, color, guion, rotulo }]
 *   curvas:    [{ f, color, desde, hasta, guion, huecos: [x…] }]  (se corta donde f no es finita o salta)
 * Ejes: x en cian (entrada), y en violeta (salida). Rótulos de ejes opcionales.
 *   igual: misma escala en x y en y (obligatoria donde importan ángulos o distancias).
 */
export function Plano({ x: [x0, x1], y: [y0, y1], marcas = 1, marcasY, cadaY, puntos = [], arrastrables = [], rectas = [], segmentos = [], curvas = [], onMover, rotuloX = "x", rotuloY = "y", alto = 300, igual = false, titulo = "Plano cartesiano", hijos, rotulosCada, margenIzq }) {
  const W = 320; const M = 22;
  /* margenIzq: más espacio a la izquierda cuando los rótulos del eje y tienen 3 o 4 cifras (no usar con igual). */
  const MI = margenIzq ?? M;
  /* igual: la misma escala en los dos ejes (sin ella, dos perpendiculares no se ven perpendiculares). */
  const H = igual ? Math.round(2 * M + ((W - 2 * M) * (y1 - y0)) / (x1 - x0)) : alto;
  const svgRef = useRef(null);
  const X = (v) => MI + ((v - x0) / (x1 - x0)) * (W - MI - M);
  const Y = (v) => H - M - ((v - y0) / (y1 - y0)) * (H - 2 * M);
  const VX = (px) => x0 + ((px - MI) / (W - MI - M)) * (x1 - x0);
  const VY = (py) => y0 + ((H - M - py) / (H - 2 * M)) * (y1 - y0);
  const cl = (v, a, b) => Math.max(a, Math.min(b, Math.round(v)));
  const mover = useCallback((id, pt) => onMover?.(id, { x: cl(VX(pt.x), x0, x1), y: cl(VY(pt.y), y0, y1) }), [onMover, x0, x1, y0, y1]); // eslint-disable-line react-hooks/exhaustive-deps
  const asas = useArrastre(svgRef, mover);
  const rx = []; for (let v = Math.ceil(x0); v <= x1; v += marcas) rx.push(v);
  const my = marcasY ?? marcas; const ry = []; for (let v = Math.ceil(y0 / my) * my; v <= y1; v += my) ry.push(v);
  const cada = rotulosCada ?? Math.max(1, Math.ceil(rx.length / 8));
  const ejeX = Math.min(Math.max(0, y0), y1); const ejeY = Math.min(Math.max(0, x0), x1);
  const trazo = (c) => {
    const a = c.desde ?? x0; const b = c.hasta ?? x1; const n = 240;
    let d = ""; let antes = null;
    for (let k = 0; k <= n; k++) {
      const xv = a + ((b - a) * k) / n; const yv = c.f(xv);
      const ok = Number.isFinite(yv) && Math.abs(yv - y0) < 50 * (y1 - y0) && Math.abs(yv - y1) < 50 * (y1 - y0);
      const salto = antes != null && ok && Math.abs(yv - antes) > 2 * (y1 - y0);
      d += ok ? `${d && !salto && antes != null ? "L" : "M"}${X(xv).toFixed(1)} ${Y(yv).toFixed(1)}` : "";
      antes = ok ? yv : null;
    }
    return d;
  };
  const recta = (r) => {
    if (r.vertical != null) return [X(r.vertical), Y(y0), X(r.vertical), Y(y1)];
    return [X(x0), Y(r.m * x0 + r.b), X(x1), Y(r.m * x1 + r.b)];
  };
  return (
    <svg ref={svgRef} className="c1-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={titulo}>
      <defs><clipPath id="c1-marco"><rect x={MI} y={M} width={W - MI - M} height={H - 2 * M} /></clipPath></defs>
      {rx.map((v) => <line key={"gx" + v} className="rejilla" x1={X(v)} x2={X(v)} y1={M} y2={H - M} />)}
      {ry.map((v) => <line key={"gy" + v} className="rejilla" y1={Y(v)} y2={Y(v)} x1={M} x2={W - M} />)}
      <line className="eje-x" x1={M} x2={W - M + 6} y1={Y(ejeX)} y2={Y(ejeX)} />
      <line className="eje-y" x1={X(ejeY)} x2={X(ejeY)} y1={H - M} y2={M - 6} />
      <text x={W - M + 4} y={Y(ejeX) - 8} textAnchor="end" fontSize="15" fontStyle="italic" style={{ fill: "var(--t-lin)" }}>{rotuloX}</text>
      <text x={X(ejeY) + 8} y={M + 6} fontSize="15" fontStyle="italic" style={{ fill: "var(--t-cuad)" }}>{rotuloY}</text>
      {rx.filter((v, k) => v !== ejeY && k % cada === 0).map((v) => <text key={"lx" + v} x={X(v)} y={Y(ejeX) + 16} textAnchor="middle" fontSize="13">{fmt(v)}</text>)}
      {ry.filter((v, k) => v !== ejeX && k % (cadaY ?? Math.max(1, Math.ceil(ry.length / 8))) === 0).map((v) => <text key={"ly" + v} x={X(ejeY) - 5} y={Y(v) + 4} textAnchor="end" fontSize="13">{fmt(v)}</text>)}
      <g clipPath="url(#c1-marco)">
        {rectas.map((r, k) => { const [a, b, c, d] = recta(r); return <line key={"r" + k} x1={a} y1={b} x2={c} y2={d} stroke={colorDe(r.color ?? "s")} strokeWidth={r.ancho ?? 3} strokeDasharray={r.guion ? "6 6" : undefined} strokeLinecap="round" style={{ transition: "all 300ms var(--c1-ease)" }} />; })}
        {segmentos.map((s, k) => (
          <g key={"s" + k}>
            <line x1={X(s.x1)} y1={Y(s.y1)} x2={X(s.x2)} y2={Y(s.y2)} stroke={colorDe(s.color ?? "ink")} strokeWidth={s.ancho ?? 3} strokeDasharray={s.guion ? "5 5" : undefined} strokeLinecap="round" />
            {s.rotulo && <text x={(X(s.x1) + X(s.x2)) / 2 + (s.dx ?? 0)} y={(Y(s.y1) + Y(s.y2)) / 2 + (s.dy ?? 0)} textAnchor="middle" fontSize="14" fontWeight="600" style={{ fill: colorDe(s.color ?? "ink"), paintOrder: "stroke", stroke: "var(--c1-s1)", strokeWidth: 4 }}>{s.rotulo}</text>}
          </g>
        ))}
        {curvas.map((c, k) => <path key={"c" + k} d={trazo(c)} fill="none" stroke={colorDe(c.color ?? "s")} strokeWidth={c.ancho ?? 3} strokeDasharray={c.guion ? "6 6" : undefined} strokeLinecap="round" strokeLinejoin="round" opacity={c.opacidad ?? 1} />)}
        {curvas.flatMap((c, k) => (c.huecos ?? []).map((h) => <circle key={`h${k}-${h}`} cx={X(h)} cy={Y(c.f(h + 1e-9))} r="5" fill="var(--c1-s1)" stroke={colorDe(c.color ?? "s")} strokeWidth="2.5" />))}
        {hijos?.({ X, Y })}
      </g>
      {puntos.map((p) => {
        const arr = arrastrables.includes(p.id);
        const c = colorDe(p.color ?? "ink");
        return (
          <g key={p.id} className={arr ? "asa" : ""}
            {...(arr ? { ...asas(p.id), tabIndex: 0, role: "group", "aria-label": `${p.nombre ?? p.etiqueta ?? "punto"} en (${p.x}, ${p.y}); muévelo con las flechas`,
              onKeyDown: (ev) => { const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[ev.key]; if (d) { ev.preventDefault(); onMover?.(p.id, { x: Math.max(x0, Math.min(x1, p.x + d[0])), y: Math.max(y0, Math.min(y1, p.y + d[1])) }); } } } : {})}>
            {arr && <circle className="asa-aro" cx={X(p.x)} cy={Y(p.y)} r="22" />}
            {arr && <circle className="asa-foco" cx={X(p.x)} cy={Y(p.y)} r="13" fill="none" stroke="transparent" />}
            <circle cx={X(p.x)} cy={Y(p.y)} r={arr ? 9 : 6} fill={c} stroke="var(--c1-s1)" strokeWidth="2" />
            {p.etiqueta && <text x={Math.min(W - M - String(p.etiqueta).length * 8, Math.max(MI + 2, X(p.x) + (p.dx ?? 12)))} y={Y(p.y) + (p.dy ?? -12)} fontSize="14" fontWeight="600" style={{ fill: c, paintOrder: "stroke", stroke: "var(--c1-s1)", strokeWidth: 4 }}>{p.etiqueta}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export { fmt };
