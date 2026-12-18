/*
 * PROPORCIONES · LA DELEGACIÓN A LA CUMBRE — lo común de los Hacer de Gen (T7).
 *
 * Hilo de historia (plan.md §1): la oficina prepara la delegación que viaja a una
 * cumbre. Teo (zorro con gorra) trae los problemas; el conejo es el pasante que se
 * equivoca en su libreta; el gato con gafas comprueba con números. El estudiante es
 * el COORDINADOR DE LOGÍSTICA de la delegación. Cifras inventadas, y se dice; el IVA
 * de 19 % de Colombia es real.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): los
 * personajes, el campo de número, la ronda y la hoja se IMPORTAN del común de T6
 * (`../../../ecuaciones/piezas/comun/`, PR #908) hasta que Erwin los suba a la casa
 * común de matemáticas. Aquí solo vive lo NUEVO de este tema, y separado del cuento
 * (el contexto entra por props):
 *   <BarraCintas>    el diagrama de cintas (tape diagram): cintas IGUALES por grupo.
 *   <TablaRazones>   la tabla de razones: la misma operación (rosa) en las dos columnas.
 *   <AreaFija>       el rectángulo de área fija x · y = k (proporcionalidad inversa).
 *   <Elige>          un grupo de botones grandes con retro propia por opción.
 *   <Escena>         la escena con piso, la mascota y los objetos ilustrados.
 * Colores por papel (plan §6): primera magnitud cian, segunda violeta (con rayas:
 * nunca solo color), constante ámbar, operación rosa con borde punteado.
 */
import { useState } from "react";
import { COLOR, Ilustrado, RetroOF } from "../../../ecuaciones/piezas/comun/oficina.jsx";

export { COLOR, CSS_OF, Conejo, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, RetroOF, Teo, barajar } from "../../../ecuaciones/piezas/comun/oficina.jsx";
export { BotonSeguir, CSS_EA, Hoja, useRonda } from "../../../ecuaciones/piezas/comun/presupuesto.jsx";
export { texNumero, verNumero } from "../../../ecuaciones/piezas/comun/numeros.js";

export const PAPEL = { a: COLOR.pos, b: COLOR.neg, k: "#F2C14E", op: "#F592CF" };
const RAYAS = "repeating-linear-gradient(135deg, rgba(13,18,32,.28) 0 4px, transparent 4px 9px)";

export const CSS_PR = `
.pr-cintas { display: grid; gap: 6px; }
.pr-fila { display: flex; gap: 4px; align-items: stretch; }
.pr-cinta { flex: 1 1 0; min-width: 0; height: 42px; border-radius: 7px; border: 2px solid #D7DAE0; display: grid; place-items: center;
  font: 700 14px/1 "Geist Mono", ui-monospace, monospace; color: #0d1220; transition: background-color 260ms, transform 260ms; }
.pr-cinta[data-papel="vacia"] { background-color: #1B1E24; color: #B6BBC5; border-style: dashed; }
.pr-cinta[data-marcada="1"] { transform: translateY(-3px); box-shadow: 0 0 0 3px #F4F5F7; }
.pr-llave { display: flex; gap: 4px; font: 600 12.5px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.pr-llave span { text-align: center; border-top: 2px solid; padding-top: 3px; }
.pr-tabla { border-collapse: separate; border-spacing: 0; width: 100%; font: 700 19px/1.1 "Geist Mono", ui-monospace, monospace; }
.pr-tabla th { font: 600 12.5px/1.25 Geist, Inter, sans-serif; color: #565C66; padding: 4px 6px 6px; text-align: center; }
.pr-tabla td { text-align: center; padding: 8px 4px; border-top: 1px solid #d9cfbd; }
.pr-tabla td.pr-a { color: #0b7d93; } .pr-tabla td.pr-b { color: #6b4fd8; }
.pr-tabla td.pr-op { width: 66px; padding: 0; border: 0; }
@media (max-width: 359px) { .pr-tabla td.pr-op { width: 50px; } .pr-op { font-size: 12.5px; padding: 2px 4px; } .pr-tabla th { padding-inline: 2px; } }
.pr-op { display: inline-block; transform: translateY(-50%); padding: 3px 6px; border-radius: 8px; border: 2px dashed #b3277f; background: #FDE3F3; color: #7d1356; font: 700 14px/1.1 "Geist Mono", monospace; white-space: nowrap; }
.pr-op[data-roto="1"] { border-color: #b0402a; background: #FCE3DB; color: #8a2a17; text-decoration: line-through; }
.pr-hueco { display: inline-grid; place-items: center; min-width: 56px; height: 34px; padding: 0 6px; border-radius: 8px; border: 2px dashed #6F86FF; color: #3b4fd0; background: rgba(111,134,255,.1); }
.pr-elige { display: grid; gap: 8px; }
.pr-elige button { min-height: 52px; text-align: left; padding: 10px 14px; }
.pr-elige button[data-marca="bien"] { border-color: ${COLOR.bien}; background: rgba(79,194,178,.14); }
.pr-elige button[data-marca="mal"] { border-color: ${COLOR.mal}; background: rgba(242,139,106,.12); }
.pr-elige button[data-marca="bien"]::before { content: "✓ "; color: ${COLOR.bien}; font-weight: 800; }
.pr-elige button[data-marca="mal"]::before { content: "✗ "; color: ${COLOR.mal}; font-weight: 800; }
.pr-area svg { display: block; width: 100%; height: auto; }
.pr-flecha { font: 800 22px/1 Geist, Inter, sans-serif; }
`;

/* ─── La escena: piso, mascota protagonista y objetos ilustrados (paso 6) ─── */
export function Escena({ izq = null, mascota, der = null, alto = 200, children = null, style = null }) {
  return (
    <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 2, padding: "10px 6px 0", minHeight: alto, ...style }}>
      {izq && <Ilustrado id={izq.id} alto={izq.alto ?? 84} style={{ flex: "none", marginBottom: izq.abajo ?? 22, maxWidth: 112, height: "auto" }} />}
      {mascota}
      {der && <Ilustrado id={der.id} alto={der.alto ?? 84} style={{ flex: "none", marginBottom: der.abajo ?? 22, maxWidth: 112, height: "auto" }} />}
      {children}
    </div>
  );
}

/*
 * Diagrama de cintas. grupos: [{ n, papel: "a"|"b"|"vacia", rotulo, valor }]
 * Todas las cintas miden lo mismo (eso es lo que lo hace fiel a la razón).
 * valor: lo que vale UNA cinta (se escribe dentro) · marcadas: índices globales resaltados.
 * onTocar(i): si se pasa, cada cinta es un botón.
 */
export function BarraCintas({ grupos, etiqueta, marcadas = [], onTocar = null, total = null }) {
  let i = 0;
  const celdas = [];
  for (const g of grupos) for (let k = 0; k < g.n; k++) celdas.push({ ...g, i: i++ });
  const n = celdas.length || 1;
  return (
    <div className="pr-cintas" role="img" aria-label={etiqueta}>
      <div className="pr-fila">
        {celdas.map((c) => {
          const fondo = c.papel === "a" ? PAPEL.a : c.papel === "b" ? PAPEL.b : null;
          const props = { className: "pr-cinta of-cae", "data-papel": c.papel, "data-marcada": marcadas.includes(c.i) ? "1" : undefined, "data-cinta": c.i,
            style: { backgroundColor: fondo ?? undefined, backgroundImage: c.papel === "b" ? RAYAS : "none", animationDelay: `${c.i * 40}ms` } };
          const dentro = c.valor ?? (c.papel === "vacia" ? "" : c.letra ?? "");
          return onTocar
            ? <button key={c.i} type="button" {...props} onClick={() => onTocar(c.i)} aria-label={`Cinta ${c.i + 1}`} style={{ ...props.style, cursor: "pointer", padding: 0 }}>{dentro}</button>
            : <span key={c.i} {...props}>{dentro}</span>;
        })}
      </div>
      <div className="pr-llave" aria-hidden="true">
        {grupos.filter((g) => g.n > 0 && g.rotulo).map((g, k) => (
          <span key={k} style={{ flex: `${g.n} 1 0`, borderColor: g.papel === "a" ? PAPEL.a : g.papel === "b" ? PAPEL.b : "#565C66", color: g.papel === "a" ? PAPEL.a : g.papel === "b" ? PAPEL.b : "#B6BBC5" }}>{g.rotulo}</span>
        ))}
      </div>
      {total && <div className="pr-llave" aria-hidden="true"><span style={{ flex: 1, borderColor: "#D7DAE0", color: "#F4F5F7" }}>{total}</span></div>}
    </div>
  );
}

/*
 * Tabla de razones (sobre papel: va dentro de <Hoja>). filas: [{ a, b }] — un valor
 * null se pinta como hueco «?». ops: [{ texto, roto }] entre fila k y k+1: la MISMA
 * operación se escribe a los dos lados (eso es la proporcionalidad directa).
 */
export function TablaRazones({ colA, colB, filas, ops = [], etiqueta }) {
  return (
    <table className="pr-tabla" aria-label={etiqueta}>
      <thead><tr><th aria-hidden="true" /><th>{colA}</th><th>{colB}</th><th aria-hidden="true" /></tr></thead>
      <tbody>
        {filas.map((f, k) => (
          <FilaRazon key={k} f={f} op={k > 0 ? ops[k - 1] : null} />
        ))}
      </tbody>
    </table>
  );
}
function FilaRazon({ f, op }) {
  const celda = (v) => (v === null || v === undefined ? <span className="pr-hueco">?</span> : v);
  const chip = op && <span className="pr-op of-cae" data-roto={op.roto ? "1" : undefined}>{op.texto}</span>;
  return (
    <tr>
      <td className="pr-op">{chip}</td>
      <td className="pr-a">{celda(f.a)}</td>
      <td className="pr-b">{celda(f.b)}</td>
      <td className="pr-op">{chip}</td>
    </tr>
  );
}

/*
 * Rectángulo de área fija: x · y = k. Se dibuja con cuadritos de 1 × 1 (k pequeños)
 * para que se VEA que el área no cambia aunque cambien los lados.
 */
export function AreaFija({ antes = null, x, y, maxX = 24, maxY = 12, rotX, rotY, etiqueta }) {
  const W = 340, H = 190, m = 30;
  const ux = (W - m - 8) / maxX, uy = (H - m - 8) / maxY;
  const ancho = x * ux, alto = y * uy;
  const celdas = [];
  if (x <= 30 && x * y <= 400 && Number.isInteger(x) && Number.isInteger(y)) for (let i = 0; i < x; i++) for (let j = 0; j < y; j++) celdas.push([i, j]);
  return (
    <div className="pr-area" role="img" aria-label={etiqueta}>
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
        <rect x={m} y={H - m - alto} width={ancho} height={alto} rx="3" fill={PAPEL.k} opacity=".9" style={{ transition: "all 520ms cubic-bezier(.3,.9,.4,1)" }} />
        {celdas.map(([i, j]) => <rect key={`${i}-${j}`} x={m + i * ux} y={H - m - (j + 1) * uy} width={ux} height={uy} fill="none" stroke="#0d1220" strokeOpacity=".35" strokeWidth="1" />)}
        {antes && <rect x={m} y={H - m - antes[1] * uy} width={antes[0] * ux} height={antes[1] * uy} fill="none" stroke="#121418" strokeWidth="2" strokeDasharray="5 4" />}
        {antes && <text x={m + antes[0] * ux - 4} y={H - m - antes[1] * uy - 5} textAnchor="end" fill="#121418" style={{ font: "700 16px Geist Mono, monospace" }}>antes</text>}
        <line x1={m} y1={H - m} x2={W - 4} y2={H - m} stroke={PAPEL.a} strokeWidth="3" />
        <line x1={m} y1={H - m} x2={m} y2={4} stroke={PAPEL.b} strokeWidth="3" strokeDasharray="6 4" />
        <text x={m + ancho / 2} y={H - 8} textAnchor="middle" fill={PAPEL.a} style={{ font: "700 16px Geist Mono, monospace" }}>{rotX}</text>
        <text x={m - 8} y={H - m - alto / 2} textAnchor="end" dominantBaseline="middle" fill={PAPEL.b} style={{ font: "700 16px Geist Mono, monospace" }} transform={`rotate(-90 ${m - 12} ${H - m - alto / 2})`}>{rotY}</text>
      </svg>
    </div>
  );
}

/*
 * Botones grandes para decidir. opciones: [{ id, texto, retro }] · correcta: id.
 * onResuelta({ ok, eleccion }) al acertar (ok = al primer intento) o tras 2 fallos.
 */
export function Elige({ opciones, correcta, onResuelta, onFallo, etiqueta, retroBien = null, deshabilitado = false }) {
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const [fallos, setFallos] = useState(0);
  function tocar(o) {
    if (hecha || deshabilitado || fallos >= 2) return; // tras 2 fallos se está revelando: un toque más resolvería dos veces
    if (o.id === correcta) {
      setMarcas((m) => ({ ...m, [o.id]: "bien" })); setHecha(true); setRetro({ estado: "bien", texto: o.retro ?? retroBien ?? "Correcto." });
      onResuelta?.({ ok: fallos === 0, eleccion: o.id }); return;
    }
    const f = fallos + 1; setFallos(f); onFallo?.(o.id);
    setMarcas((m) => ({ ...m, [o.id]: "mal" })); setRetro({ estado: "mal", texto: o.retro });
    if (f >= 2) {
      const c = opciones.find((x) => x.id === correcta);
      setTimeout(() => { setMarcas((m) => ({ ...m, [correcta]: "bien" })); setHecha(true); setRetro({ estado: "bien", texto: `Era «${c.texto}». ${c.retro ?? ""}`.trim() }); onResuelta?.({ ok: false, eleccion: o.id }); }, 1100);
    }
  }
  return (
    <div className="pr-elige" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.id} type="button" className="of-boton" data-opcion={o.id} data-marca={marcas[o.id]} disabled={hecha || deshabilitado || fallos >= 2} onClick={() => tocar(o)}>{o.texto}</button>
      ))}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
    </div>
  );
}
