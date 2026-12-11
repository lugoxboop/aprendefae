/*
 * CÁLCULO 1 · FUNCIONES · lo común de los Hacer de Gen (T3).
 *
 * Hilo (plan §1): LA ENCUESTA de una campaña al Senado. A cada semana de campaña (entrada,
 * cian) le corresponde una aprobación (salida, violeta), como en los Aprender de Noether
 * (A = 30 + 3t allí; aquí otras cifras, todas de ejemplo, y se dice). La misma campaña
 * propone un IMPUESTO POR TRAMOS (el de U6, inventado y dicho como tal). El estudiante es
 * ANALISTA DE DATOS DE LA CAMPAÑA. Teo (zorro) trae las encuestas; el conejo es el pasante
 * que se equivoca en su libreta; el gato comprueba con un número.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): personajes,
 * escena, ronda, campo de número y de conjunto, plano, pizarra, sumadora y libreta vienen de
 * Precálculo T9 (`temas/precalculo/funciones-lineales/piezas/comun/`), que usa el plano de
 * Cálculo 1 (`../../comun/graficos.jsx`). Aquí solo vive lo NUEVO, sin cuento dentro:
 *   <Cajones>      dos cajones grandes a los que se manda una tarjeta (clasificar); la
 *                  tarjeta vuela al cajón elegido. Ícono + texto: nunca solo color.
 *   <TablaFn>      tabla entrada → salida con filas resaltables (la entrada que se repite).
 *   cortesVert()   dónde corta una recta vertical a un conjunto de curvas (prueba U5).
 * Colores (plan-curso): entrada x / t cian; salida y / A violeta; regla ámbar; error coral.
 */
export * from "../../../precalculo/funciones-lineales/piezas/comun/rectas.jsx";

export const PAPEL = "analista de datos de la campaña";

export const v = (n) => (Number.isInteger(n) ? String(n) : String(Math.round(n * 100) / 100).replace(".", ",")).replace("-", "−");

/* Cajones: opciones [{ id, texto, icono }]; elegido: id del cajón al que ya voló la tarjeta. */
export function Cajones({ opciones, elegido = null, marca = null, onElegir, deshabilitado = false, etiqueta = "Cajones" }) {
  return (
    <div className="c1f-cajones" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.id} type="button" className="c1f-cajon" data-opcion={o.id} data-marca={elegido === o.id ? marca : undefined}
          disabled={deshabilitado} onClick={() => onElegir(o.id)}>
          <span className="c1f-cajon-icono" aria-hidden="true">{o.icono}</span>
          <span>{o.texto}</span>
        </button>
      ))}
    </div>
  );
}

/* Tabla de entrada → salida. filas: [[entrada, salida]]; resaltar: índices de fila. */
export function TablaFn({ rotX, rotY, filas, resaltar = [], titulo }) {
  return (
    <table className="c1f-tabla" aria-label={titulo}>
      <thead><tr><th className="c1f-x">{rotX}</th><th className="c1f-flecha" aria-hidden="true">→</th><th className="c1f-y">{rotY}</th></tr></thead>
      <tbody>
        {filas.map(([a, b], k) => (
          <tr key={k} data-resalta={resaltar.includes(k) ? "1" : undefined}>
            <td className="c1f-x">{a}</td><td className="c1f-flecha" aria-hidden="true">→</td><td className="c1f-y">{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* Cortes de x = x0 con curvas [{ f, desde, hasta }]: lista de y (sin repetidos). */
export function cortesVert(curvas, x0) {
  const ys = [];
  for (const c of curvas) {
    if ((c.desde ?? -Infinity) > x0 + 1e-9 || (c.hasta ?? Infinity) < x0 - 1e-9) continue;
    const y = c.f(x0);
    if (Number.isFinite(y) && !ys.some((w) => Math.abs(w - y) < 1e-6)) ys.push(y);
  }
  return ys;
}

export const CSS_C1F = `
.c1f-dato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 9px 12px; border-radius: 14px;
  background: linear-gradient(180deg, #1c2333, #161b27); border: 1.5px solid #34507a; }
.c1f-dato p { margin: 0; }
.c1f-frase { font-size: 15.5px; line-height: 1.4; color: #F4F5F7; }
.c1f-cajones { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.c1f-cajon { min-height: 76px; display: grid; justify-items: center; align-content: center; gap: 4px; padding: 10px 8px; border-radius: 16px;
  border: 2px dashed #5a6378; background: linear-gradient(180deg, #2a2f3a, #1d2129); color: #F4F5F7; font: 700 16px/1.25 Geist, Inter, sans-serif; cursor: pointer; overflow-wrap: anywhere; }
.c1f-cajon-icono { font-size: 24px; line-height: 1; }
.c1f-cajon[data-marca="bien"] { border: 2.5px solid #4FC2B2; background: #183530; }
.c1f-cajon[data-marca="mal"] { border: 2.5px solid #F28B6A; background: #3a2420; }
.c1f-cajon:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.c1f-cajon:disabled { cursor: default; }
.c1f-tarjeta { position: relative; padding: 10px; border-radius: 16px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 10px 22px rgba(0,0,0,.45);
  transition: transform 520ms cubic-bezier(.3,.9,.4,1), opacity 420ms; }
.c1f-tarjeta[data-va="izq"] { transform: translate(-6%, 18px) scale(.86) rotate(-2deg); }
.c1f-tarjeta[data-va="der"] { transform: translate(6%, 18px) scale(.86) rotate(2deg); }
.c1f-tarjeta .of-rotulo { color: #565C66; }
.c1f-tabla { border-collapse: collapse; margin: 6px auto 0; font: 700 18px/1.2 "Geist Mono", monospace; }
.c1f-tabla th, .c1f-tabla td { padding: 5px 12px; text-align: center; border-bottom: 1px solid #d9cfbd; }
.c1f-tabla th { font: 700 13px/1.2 Geist, Inter, sans-serif; }
.c1f-tarjeta .c1f-x { color: #0b7d93; } .c1f-tarjeta .c1f-y { color: #5b3fc4; } .c1f-flecha { color: #8a8170; }
.c1f-tabla tr[data-resalta="1"] td { background: repeating-linear-gradient(135deg, #ffd9cc 0 6px, #ffe9e1 6px 12px); }
.c1f-tabla tr[data-resalta="1"] td:first-child::after { content: " ◀"; color: #c2502c; font-size: 13px; }
.c1f-chip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 10px; font: 700 15px/1.3 "Geist Mono", monospace; border: 1.5px solid #3A3F49; color: #F4F5F7; background: #1B1E24; }
@media (prefers-reduced-motion: reduce) { .c1f-tarjeta { transition: none; } }
`;
