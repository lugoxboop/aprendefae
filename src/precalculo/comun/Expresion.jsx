import { useLayoutEffect, useRef, useState } from "react";
import { texAHtml } from "./Formula.jsx";

/*
 * EXPRESIÓN ANIMADA — el término se MUEVE, no cambia de golpe (regla 7, estilo Manim).
 *
 *   <Expresion partes={[{ k: "a", tex: "x^2", rol: "cuad" }, { k: "+1", op: "+" }, …]} lectura="…" />
 *
 * Cada parte tiene una clave estable `k`. Cuando `partes` cambia:
 *   - la parte que sigue (misma k) VIAJA de su sitio viejo al nuevo (FLIP con
 *     Element.animate, solo transform y opacity: ampliamente disponible);
 *   - la que nace con `desde: "k-vieja"` sale del sitio de esa parte vieja;
 *     sin `desde`, aparece con un fundido en su lugar;
 *   - la que se va deja un FANTASMA que se desvanece; con `hacia: "k-nueva"` en
 *     la parte vieja, el fantasma viaja hasta allá mientras se apaga
 *     (así los dos «3x» de 6x²+9x se juntan en el 3x de afuera).
 * Con movimiento reducido no hay viajes: fundido de 150 ms + halo de su color.
 */
const DUR = 600;
const CURVA = "cubic-bezier(.3,.9,.4,1)";

const reducido = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function Parte({ p, marcar }) {
  const cls = ["pc-tok", p.op ? "pc-op" : "", p.rol ? `t-${p.rol}` : "", p.tachar ? "pc-tachado" : ""].join(" ");
  if (p.br) return <span className="pc-tok pc-br" data-k={p.k} aria-hidden="true" />;
  if (p.op) return <span className={cls} data-k={p.k}>{p.op === "-" ? "−" : p.op}</span>;
  return <span className={cls} data-k={p.k} data-marca={marcar && p.marca ? "1" : undefined} dangerouslySetInnerHTML={{ __html: texAHtml(p.tex) }} />;
}

export default function Expresion({ partes, lectura, chica = false, marcar = true, sinCorte = false }) {
  const caja = useRef(null);
  const previo = useRef({ rects: new Map(), partes: [] });
  const [fantasmas, setFantasmas] = useState([]);

  useLayoutEffect(() => {
    const el = caja.current;
    if (!el) return;
    const base = el.getBoundingClientRect();
    const nodos = [...el.querySelectorAll(":scope > .pc-tok")];
    const ahora = new Map(nodos.map((n) => [n.dataset.k, n.getBoundingClientRect()]));
    const antes = previo.current.rects;
    const partesViejas = previo.current.partes;
    const hayAntes = antes.size > 0;
    const vb = previo.current.base || base;
    const red = reducido();

    if (hayAntes) {
      nodos.forEach((n, i) => {
        const k = n.dataset.k;
        const p = partes.find((q) => q.k === k) || {};
        const r1 = ahora.get(k);
        const origen = antes.get(k) || (p.desde ? antes.get(p.desde) : null);
        if (red) {
          if (!antes.has(k) || origen !== antes.get(k) || (antes.get(k) && (antes.get(k).left !== r1.left || antes.get(k).top !== r1.top))) {
            n.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 150 });
            n.classList.remove("pc-halo"); void n.offsetWidth; n.classList.add("pc-halo");
          }
          return;
        }
        if (origen) {
          /* Relativo a la caja: si la página se movió, el término solo viaja dentro de la expresión. */
          const dx = (origen.left - vb.left) - (r1.left - base.left), dy = (origen.top - vb.top) - (r1.top - base.top);
          if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
            n.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "translate(0,0)" }], { duration: DUR, easing: CURVA, delay: Math.min(i * 40, 240), fill: "backwards" });
          }
        } else {
          n.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: CURVA, delay: 260, fill: "backwards" });
        }
      });
      /* Fantasmas de lo que se fue */
      const idas = partesViejas.filter((q) => !ahora.has(q.k) && antes.has(q.k));
      if (idas.length) {
        const viejoBase = previo.current.base || base;
        setFantasmas(idas.map((q) => {
          const r0 = antes.get(q.k);
          const destino = q.hacia ? ahora.get(q.hacia) : null;
          return { p: q, x: r0.left - viejoBase.left, y: r0.top - viejoBase.top, dx: destino ? destino.left - r0.left + (viejoBase.left - base.left) : 0, dy: destino ? destino.top - r0.top + (viejoBase.top - base.top) : 0, id: q.k + Math.random() };
        }));
      } else setFantasmas([]);
    }
    previo.current = { rects: ahora, partes, base };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [partes]);

  useLayoutEffect(() => {
    const el = caja.current;
    if (!el || !fantasmas.length) return;
    const red = reducido();
    const vivos = [...el.querySelectorAll(":scope > .pc-fantasma")];
    let pendientes = vivos.length;
    vivos.forEach((n, i) => {
      const f = fantasmas[i];
      const anim = red
        ? n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: "forwards" })
        : n.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${f.dx}px, ${f.dy}px)`, opacity: 0 }], { duration: DUR, easing: CURVA, fill: "forwards" });
      anim.onfinish = () => { if (--pendientes === 0) setFantasmas([]); };
    });
  }, [fantasmas]);

  return (
    <div className={`pc-expr${chica ? " pc-chica" : ""}`} style={sinCorte ? { flexWrap: "nowrap" } : undefined} ref={caja} role="math" aria-label={lectura}>
      {partes.map((p) => <Parte key={p.k} p={p} marcar={marcar} />)}
      {fantasmas.map((f) => (
        <span key={f.id} className={`pc-tok pc-fantasma ${f.p.rol ? `t-${f.p.rol}` : ""}`} aria-hidden="true" style={{ left: f.x, top: f.y }}
          dangerouslySetInnerHTML={f.p.op ? undefined : { __html: texAHtml(f.p.tex) }}>{f.p.op ? (f.p.op === "-" ? "−" : f.p.op) : undefined}</span>
      ))}
    </div>
  );
}

/*
 * Atajo para escribir partes: e("x^2:cuad|+|5x:lin|+|6:cte", "pref")
 * Cada trozo «tex:rol#clave». Los operadores sueltos (+ − = ( ) ·) son op.
 * Si no se da #clave, la clave es prefijo + posición.
 */
export function e(cadena, pref = "p") {
  return cadena.split("|").map((t, i) => {
    let [cuerpo, k] = t.split("#");
    k = k || `${pref}${i}`;
    if (cuerpo === "BR") return { k: k.startsWith(pref) ? `${pref}br${i}` : k, br: true };
    if (["+", "-", "=", "·", "(", ")", "−"].includes(cuerpo)) return { k, op: cuerpo === "−" ? "-" : cuerpo };
    const [tex, rol] = cuerpo.split(":");
    return { k, tex, rol: rol || undefined };
  });
}
