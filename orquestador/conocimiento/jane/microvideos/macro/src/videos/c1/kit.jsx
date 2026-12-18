/*
 * Kit de Cálculo 1 (FIGRI): gráficas que se dibujan, secantes que giran, tablas, recta de signos,
 * pasos de un ejemplo resuelto y engranajes. Todo vive DENTRO de una pizarra oscura de la escena
 * (sistema visual: superficies oscuras, KaTeX, colores fijos por papel).
 *
 * Colores por papel en Cálculo 1 (los mismos en los 17 videos):
 *   función / curva      COL.lin   (cian)
 *   variable de entrada  COL.cuad  (violeta)
 *   salida / resultado   COL.cte   (ámbar)
 *   secante / tangente   COL.fac   (rosa)      ← la derivada siempre es rosa
 *   asíntota / límite    COL.tinta2 punteado
 *   error                COL.error (coral), siempre con ✗ y texto
 */
import { TINTA, MANGO } from "../../comun/base.jsx";
import { clamp01, lerp, rampa, sale, suave, rebote, pulso } from "../../comun/tiempo.js";
import { COL, SUP, K, Tex } from "../pc/mate.jsx";

export { COL, SUP, K, Tex };
export const ROL = { f: COL.lin, x: COL.cuad, y: COL.cte, d: COL.fac, asi: COL.tinta2, mal: COL.error, bien: COL.bien };
export const col = (rol, tex) => `\\textcolor{${ROL[rol] || rol}}{${tex}}`;

/* Panel oscuro sin cuerdas (para tablas y gráficas apoyadas en la escena) */
export function Panel({ x, y, w, h, p = 1, children, marco = SUP.borde, radio = 28, sombra = true }) {
  if (p <= 0) return null;
  const e = rebote(Math.min(1, p));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `scale(${e})`, transformOrigin: "50% 100%", opacity: Math.min(1, p * 3) }}>
      <div style={{ position: "absolute", inset: 0, background: SUP.tarjeta, border: `6px solid ${marco}`, borderRadius: radio,
        boxShadow: sombra ? "0 20px 0 rgba(30,18,10,.30), 0 30px 46px rgba(30,18,10,.35)" : "none", overflow: "hidden" }} />
      <div style={{ position: "absolute", inset: 0 }}>{children}</div>
    </div>
  );
}

/* ── Gráfica ─────────────────────────────────────────────────────────────── */
export function escala(dom, ran, w, h, m = { l: 90, r: 40, t: 40, b: 80 }) {
  const X = (x) => m.l + ((x - dom[0]) / (dom[1] - dom[0])) * (w - m.l - m.r);
  const Y = (y) => h - m.b - ((y - ran[0]) / (ran[1] - ran[0])) * (h - m.t - m.b);
  return { X, Y, m };
}
/*
 * Gráfica en un recuadro de w × h (coordenadas del padre en x, y).
 * curvas  [{ f, p, color, de, a, grosor, huecos:[x], n }]    p = fracción dibujada (de izquierda a derecha)
 * rectas  [{ x1, y1, x2, y2, p, color, grosor, guion, larga }] en datos; larga = prolonga hasta los bordes
 * puntos  [{ x, y, p, color, r, hueco, pulso }]
 * asint   [{ v: valor, eje: "v" | "h", p, color }]
 * zonas   [{ a, b, p, color }] franjas verticales de x = a a x = b
 * marcas  [{ x, y, tex, p, color, dx, dy, tam }] textos KaTeX en coordenadas de datos
 * ticks   { x: [[valor, tex]], y: [[valor, tex]] }; ejes { x: tex, y: tex }
 */
export function Grafica({ x, y, w, h, dom, ran, p = 1, curvas = [], rectas = [], puntos = [], asint = [], zonas = [], marcas = [], ticks = {}, ejes = {}, margen, fondo = true, cero = true }) {
  if (p <= 0) return null;
  const { X, Y, m } = escala(dom, ran, w, h, margen);
  const pe = sale(rampa(p, 0, 0.6));
  const recorta = (x1, y1, x2, y2) => {
    // prolonga la recta hasta los bordes del dominio
    const s = (y2 - y1) / (x2 - x1 || 1e-9);
    return [dom[0], y1 + s * (dom[0] - x1), dom[1], y1 + s * (dom[1] - x1)];
  };
  const camino = (c) => {
    const n = c.n || 220, a = c.de ?? dom[0], b = c.a ?? dom[1];
    const hu = c.huecos || [];
    let d = "", pluma = false;
    for (let i = 0; i <= n; i++) {
      const xv = a + ((b - a) * i) / n;
      const yv = c.f(xv);
      const fuera = !isFinite(yv) || yv < ran[0] - (ran[1] - ran[0]) || yv > ran[1] + (ran[1] - ran[0]) || hu.some((q) => Math.abs(q - xv) < 1e-9);
      if (fuera) { pluma = false; continue; }
      d += `${pluma ? "L" : "M"} ${X(xv).toFixed(1)} ${Y(yv).toFixed(1)} `;
      pluma = true;
    }
    return d;
  };
  const ancho0 = X(0), alto0 = Y(0);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, opacity: Math.min(1, p * 3) }}>
      {fondo && <div style={{ position: "absolute", inset: 0, background: SUP.tarjeta, border: `6px solid ${SUP.borde}`, borderRadius: 28, boxShadow: "0 18px 0 rgba(30,18,10,.3), 0 26px 40px rgba(30,18,10,.32)",
        backgroundImage: "linear-gradient(rgba(244,245,247,.06) 2px, transparent 2px), linear-gradient(90deg, rgba(244,245,247,.06) 2px, transparent 2px)", backgroundSize: "48px 48px" }} />}
      <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <defs><clipPath id={`marco-${x}-${y}`}><rect x={m.l - 4} y={m.t - 10} width={w - m.l - m.r + 8} height={h - m.t - m.b + 14} /></clipPath></defs>
        {zonas.map((z, k) => z.p > 0 && (
          <rect key={"z" + k} x={X(Math.max(z.a, dom[0]))} y={m.t} width={Math.max(0, X(Math.min(z.b, dom[1])) - X(Math.max(z.a, dom[0])))} height={h - m.t - m.b} fill={z.color || COL.bien} opacity={0.22 * clamp01(z.p)} />
        ))}
        {/* ejes */}
        {cero && dom[0] <= 0 && dom[1] >= 0 && <line x1={ancho0} y1={m.t - 10} x2={ancho0} y2={m.t - 10 + (h - m.t - m.b + 10) * pe} stroke={COL.tinta2} strokeWidth={4} />}
        {cero && ran[0] <= 0 && ran[1] >= 0 && <line x1={m.l} y1={alto0} x2={m.l + (w - m.l - m.r) * pe} y2={alto0} stroke={COL.tinta2} strokeWidth={4} />}
        {!(cero && dom[0] <= 0 && dom[1] >= 0) && <line x1={m.l} y1={m.t - 10} x2={m.l} y2={m.t - 10 + (h - m.t - m.b + 10) * pe} stroke={COL.tinta2} strokeWidth={4} />}
        {!(cero && ran[0] <= 0 && ran[1] >= 0) && <line x1={m.l} y1={h - m.b} x2={m.l + (w - m.l - m.r) * pe} y2={h - m.b} stroke={COL.tinta2} strokeWidth={4} />}
        {(ticks.x || []).map(([v], k) => <line key={"tx" + k} x1={X(v)} y1={(cero && ran[0] <= 0 ? alto0 : h - m.b) - 10} x2={X(v)} y2={(cero && ran[0] <= 0 ? alto0 : h - m.b) + 10} stroke={COL.tinta2} strokeWidth={4} opacity={pe} />)}
        {(ticks.y || []).map(([v], k) => <line key={"ty" + k} x1={(cero && dom[0] <= 0 ? ancho0 : m.l) - 10} y1={Y(v)} x2={(cero && dom[0] <= 0 ? ancho0 : m.l) + 10} y2={Y(v)} stroke={COL.tinta2} strokeWidth={4} opacity={pe} />)}
        <g clipPath={`url(#marco-${x}-${y})`}>
          {asint.map((a, k) => a.p > 0 && (a.eje === "v"
            ? <line key={"a" + k} x1={X(a.v)} y1={m.t} x2={X(a.v)} y2={m.t + (h - m.t - m.b) * sale(clamp01(a.p))} stroke={a.color || COL.tinta2} strokeWidth={6} strokeDasharray="18 14" />
            : <line key={"a" + k} x1={m.l} y1={Y(a.v)} x2={m.l + (w - m.l - m.r) * sale(clamp01(a.p))} y2={Y(a.v)} stroke={a.color || COL.tinta2} strokeWidth={6} strokeDasharray="18 14" />))}
          {curvas.map((c, k) => (c.p ?? 1) > 0 && (
            <path key={"c" + k} d={camino(c)} fill="none" stroke={c.color || ROL.f} strokeWidth={c.grosor || 10} strokeLinecap="round" strokeLinejoin="round"
              pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp01(c.p ?? 1)} style={{ filter: c.brillo ? `drop-shadow(0 0 ${14 * c.brillo}px ${c.color || ROL.f})` : "none" }} />
          ))}
          {rectas.map((r, k) => {
            if ((r.p ?? 1) <= 0) return null;
            const [a, b, c2, d] = r.larga ? recorta(r.x1, r.y1, r.x2, r.y2) : [r.x1, r.y1, r.x2, r.y2];
            const q = sale(clamp01(r.p ?? 1));
            const mx = (a + c2) / 2, my = (b + d) / 2;
            return <line key={"r" + k} x1={X(lerp(mx, a, q))} y1={Y(lerp(my, b, q))} x2={X(lerp(mx, c2, q))} y2={Y(lerp(my, d, q))} stroke={r.color || ROL.d} strokeWidth={r.grosor || 8} strokeLinecap="round" strokeDasharray={r.guion ? "16 12" : "none"} />;
          })}
        </g>
        {puntos.map((pt, k) => {
          const q = clamp01(pt.p ?? 1);
          if (q <= 0) return null;
          const r = (pt.r || 16) * rebote(q) * (1 + 0.25 * (pt.pulso || 0));
          return <circle key={"p" + k} cx={X(pt.x)} cy={Y(pt.y)} r={r} fill={pt.hueco ? SUP.tarjeta : pt.color || ROL.y} stroke={pt.hueco ? pt.color || ROL.f : TINTA} strokeWidth={pt.hueco ? 7 : 5} />;
        })}
      </svg>
      {(ticks.x || []).map(([v, tex], k) => tex && <div key={"lx" + k} style={{ position: "absolute", left: X(v), top: (cero && ran[0] <= 0 ? alto0 : h - m.b) + 14, transform: "translateX(-50%)", fontSize: 40, color: COL.tinta2, opacity: pe, whiteSpace: "nowrap" }}><span dangerouslySetInnerHTML={{ __html: K(tex) }} /></div>)}
      {(ticks.y || []).map(([v, tex], k) => tex && <div key={"ly" + k} style={{ position: "absolute", left: (cero && dom[0] <= 0 ? ancho0 : m.l) - 16, top: Y(v), transform: "translate(-100%, -50%)", fontSize: 40, color: COL.tinta2, opacity: pe, whiteSpace: "nowrap" }}><span dangerouslySetInnerHTML={{ __html: K(tex) }} /></div>)}
      {ejes.x && <div style={{ position: "absolute", right: m.r - 6, top: (cero && ran[0] <= 0 ? alto0 : h - m.b) - 58, fontSize: 44, color: COL.cuad, opacity: pe }}><span dangerouslySetInnerHTML={{ __html: K(ejes.x) }} /></div>}
      {ejes.y && <div style={{ position: "absolute", left: (cero && dom[0] <= 0 ? ancho0 : m.l) + 16, top: m.t - 34, fontSize: 44, color: COL.cte, opacity: pe }}><span dangerouslySetInnerHTML={{ __html: K(ejes.y) }} /></div>}
      {marcas.map((mk, k) => (mk.p ?? 1) > 0 && <Tex key={"m" + k} x={X(mk.x) + (mk.dx || 0)} y={Y(mk.y) + (mk.dy || 0)} tex={mk.tex} tam={mk.tam || 48} p={mk.p ?? 1} color={mk.color || COL.tinta} halo={mk.halo} />)}
    </div>
  );
}

/* ── Tabla de valores (filas que entran una a una) ─────────────────────── */
export function Tabla({ x, y, cols, filas, anchos, p = 1, pf = () => 1, resalta = -1, alto = 92, tam = 46, colorCol = [] }) {
  if (p <= 0) return null;
  const W = anchos.reduce((a, b) => a + b, 0);
  return (
    <Panel x={x} y={y} w={W + 24} h={alto * (filas.length + 1) + 24} p={p}>
      <div style={{ position: "absolute", left: 12, top: 12 }}>
        <div style={{ display: "flex", height: alto, alignItems: "center", borderBottom: `4px solid ${SUP.borde}` }}>
          {cols.map((c, k) => <div key={k} style={{ width: anchos[k], textAlign: "center", fontSize: tam, color: colorCol[k] || COL.tinta2 }}><span dangerouslySetInnerHTML={{ __html: K(c) }} /></div>)}
        </div>
        {filas.map((f, i) => {
          const q = clamp01(pf(i));
          if (q <= 0) return <div key={i} style={{ height: alto }} />;
          const r = resalta === i;
          return (
            <div key={i} style={{ display: "flex", height: alto, alignItems: "center", opacity: Math.min(1, q * 2), transform: `translateX(${(1 - sale(q)) * 60}px)`,
              background: r ? "rgba(242,193,78,.16)" : "transparent", borderRadius: 14 }}>
              {f.map((c, k) => <div key={k} style={{ width: anchos[k], textAlign: "center", fontSize: tam, color: colorCol[k] || COL.tinta }}><span dangerouslySetInnerHTML={{ __html: K(String(c)) }} /></div>)}
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

/* ── Recta numérica con zonas y signos (desigualdades) ─────────────────── */
export function RectaSignos({ x, y, w, a, b, p = 1, marcas = [], zonas = [], abiertas = true }) {
  if (p <= 0) return null;
  const X = (v) => 30 + ((v - a) / (b - a)) * (w - 60);
  const e = sale(Math.min(1, p));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: 200 }}>
      <svg width={w} height={200} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {zonas.map((z, k) => (z.p ?? 0) > 0 && <rect key={k} x={X(z.a)} y={58} width={X(z.b) - X(z.a)} height={44} rx={10} fill={z.color} opacity={0.85 * clamp01(z.p)} />)}
        <line x1={30} y1={80} x2={30 + (w - 60) * e} y2={80} stroke={COL.tinta} strokeWidth={8} strokeLinecap="round" />
        <polygon points={`${w - 30},80 ${w - 54},66 ${w - 54},94`} fill={COL.tinta} opacity={e} />
        {marcas.map((m, k) => (m.p ?? 1) > 0 && (
          <g key={k} opacity={Math.min(1, (m.p ?? 1) * 3)}>
            <circle cx={X(m.v)} cy={80} r={18 * rebote(clamp01(m.p ?? 1))} fill={abiertas ? SUP.tarjeta : COL.cte} stroke={COL.cte} strokeWidth={7} />
          </g>
        ))}
      </svg>
      {marcas.map((m, k) => (m.p ?? 1) > 0 && <Tex key={"t" + k} x={X(m.v)} y={150} tex={m.tex} tam={52} p={m.p ?? 1} color={COL.cte} />)}
      {zonas.map((z, k) => (z.ps ?? 0) > 0 && <Tex key={"s" + k} x={(X(z.a) + X(z.b)) / 2} y={20} tex={z.signo} tam={60} p={z.ps} color={z.colorSigno || COL.tinta} />)}
    </div>
  );
}

/*
 * ── Pasos de un ejemplo resuelto ──
 * pasos = [{ t0, tex, nota?, color? }]. El paso vigente entra grande (rebote) y los anteriores suben
 * y se atenúan; así siempre se ve de dónde viene cada línea (nada de borrar la pizarra de golpe).
 * brillo(i, t) → 0..1 para iluminar un paso. maxVis = cuántos pasos caben a la vez.
 */
export function Pasos({ t, pasos, x, y, w, alto = 120, tam = 64, maxVis = 4, brillo, sale_ = 1e9, tachado = () => 0 }) {
  const vis = pasos.map((ps, i) => ({ ...ps, i })).filter((ps) => t >= ps.t0 - 0.05);
  if (!vis.length || t > sale_ + 0.5) return null;
  const ult = vis.length - 1;
  const opSal = 1 - rampa(t, sale_, 0.4);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: alto * maxVis }}>
      {vis.map((ps, j) => {
        const desdeUlt = ult - j;
        if (desdeUlt >= maxVis) return null;
        const entra = rampa(t, ps.t0, 0.45);
        /* cada paso nuevo empuja una fila hacia arriba a los anteriores */
        const sUlt = sale(rampa(t, vis[ult].t0, 0.45));
        const subida = desdeUlt === 1 ? sUlt : 1;
        const fila = desdeUlt === 0 ? maxVis - 1 : maxVis - 1 - (desdeUlt - 1) - sUlt;
        const yy = (fila + 0.5) * alto + (1 - sale(entra)) * 70;
        const viejo = desdeUlt > 0 ? 0.55 + 0.45 * (1 - subida) : 1;
        const b = brillo ? brillo(ps.i, t) : 0;
        const ta = tachado(ps.i, t);
        return (
          <div key={ps.i} style={{ position: "absolute", left: w / 2, top: yy, transform: `translate(-50%, -50%) scale(${(desdeUlt === 0 ? rebote(entra) : 0.86 + 0.14 * (1 - subida)) * (1 + 0.05 * b)})`, opacity: Math.min(1, entra * 3) * viejo * opSal,
            fontSize: ps.tam || tam, whiteSpace: "nowrap", color: ps.color || COL.tinta, textShadow: b ? `0 0 ${20 * b}px ${MANGO}` : "none" }}>
            <span dangerouslySetInnerHTML={{ __html: K(ps.tex) }} />
            {ps.nota && <span style={{ fontFamily: "Sora", fontWeight: 700, fontSize: 34, color: COL.tinta2, marginLeft: 22 }}>{ps.nota}</span>}
            {ta > 0 && <div style={{ position: "absolute", left: -10, top: "50%", height: 10, width: `calc(${100 * ta}% + 20px)`, background: COL.error, borderRadius: 6, transform: "rotate(-4deg)" }} />}
          </div>
        );
      })}
    </div>
  );
}

/* ── Engranaje (regla de la cadena): dientes que giran a la velocidad indicada ── */
export function Engranaje({ x, y, r, dientes = 12, giro = 0, color = MANGO, p = 1, centro }) {
  if (p <= 0) return null;
  const pts = [];
  for (let k = 0; k < dientes * 2; k++) {
    const ang = (Math.PI * k) / dientes;
    const rr = k % 2 ? r : r * 1.18;
    const a0 = ang - Math.PI / dientes / 2, a1 = ang + Math.PI / dientes / 2;
    pts.push(`${(rr * Math.cos(a0)).toFixed(1)},${(rr * Math.sin(a0)).toFixed(1)}`, `${(rr * Math.cos(a1)).toFixed(1)},${(rr * Math.sin(a1)).toFixed(1)}`);
  }
  const e = rebote(Math.min(1, p));
  return (
    <div style={{ position: "absolute", left: x - r * 1.3, top: y - r * 1.3, width: r * 2.6, height: r * 2.6, transform: `scale(${e})`, opacity: Math.min(1, p * 3) }}>
      <svg width={r * 2.6} height={r * 2.6} viewBox={`${-r * 1.3} ${-r * 1.3} ${r * 2.6} ${r * 2.6}`} style={{ overflow: "visible" }}>
        <g transform="translate(10 16)" opacity={0.25}><polygon points={pts.join(" ")} fill="#1E120A" /></g>
        <g transform={`rotate(${giro})`}>
          <polygon points={pts.join(" ")} fill={color} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
          <circle r={r * 0.55} fill="rgba(255,255,255,.18)" stroke={TINTA} strokeWidth={6} />
          <circle r={r * 0.16} fill={TINTA} />
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-6} y={-r * 0.5} width={12} height={r * 0.28} fill={TINTA} transform={`rotate(${k * 90})`} />)}
        </g>
      </svg>
      {centro && <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", fontSize: r * 0.36, color: TINTA, fontWeight: 800, whiteSpace: "nowrap" }}><span dangerouslySetInnerHTML={{ __html: K(centro) }} /></div>}
    </div>
  );
}

/* ── Tarjeta-objeto del mundo (documento, carpeta, cédula…) con canto y sombra ── */
export function Papel({ x, y, w, h, p = 1, giro = 0, alza = 0, color = "#F6F1E7", children, sello }) {
  if (p <= 0) return null;
  return (<>
    <div style={{ position: "absolute", left: x + 12 + alza * 0.2, top: y + 16 + alza * 0.5, width: w, height: h, borderRadius: 14, background: `rgba(30,18,10,${0.28 * (1 - Math.min(0.6, alza / 300))})`, filter: `blur(${4 + alza / 25}px)`, transform: `rotate(${giro}deg)` }} />
    <div style={{ position: "absolute", left: x, top: y - alza, width: w, height: h, borderRadius: 14, background: color, border: `6px solid ${TINTA}`, transform: `rotate(${giro}deg) scale(${rebote(Math.min(1, p))})`, opacity: Math.min(1, p * 3),
      boxShadow: "inset 0 -10px 0 rgba(0,0,0,.08)", overflow: "hidden" }}>
      {children}
    </div>
    {sello}
  </>);
}

export { clamp01, lerp, rampa, sale, suave, rebote, pulso };
