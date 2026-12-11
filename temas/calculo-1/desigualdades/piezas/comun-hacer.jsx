/*
 * CÁLCULO 1 · DESIGUALDADES · lo común de los Hacer de Gen.
 *
 * Hilo (plan §1, umbral electoral): unas elecciones de Concejo inventadas. El estudiante es
 * ANALISTA DEL OBSERVATORIO ELECTORAL. Teo (zorro) trae reglas y datos; el conejo es el
 * pasante del escrutinio; el gato prueba con un número. Cifras de ejemplo, y se dice.
 *
 * Lo común NO se copia: todo lo de conjuntos (campo con teclas y revisor, recta armable,
 * recta tocable, tabla de signos, libreta) viene de Precálculo T8
 * (`temas/precalculo/desigualdades/piezas/comun/intervalos.jsx`), que a su vez corrige con
 * `temas/calculo-1/comun/revisar.js`. Aquí solo vive lo NUEVO, sin cuento dentro:
 *   <Escrutinio>   casos de prueba sobre la recta: ✓ dentro del conjunto, ✗ fuera.
 * Lo que comunica el color también va por forma o texto (✓ / ✗, lleno / hueco).
 */
import { Recta } from "../../comun/graficos.jsx";

export * from "../../../precalculo/desigualdades/piezas/comun/intervalos.jsx";
import { num } from "../../../precalculo/desigualdades/piezas/comun/intervalos.jsx";

export const PAPEL = "analista del observatorio electoral";

export const CSS_C1H = `
.c1h-casos { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin: 4px 0 2px; }
.c1h-caso { display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 999px; font: 600 14px/1.2 Geist, Inter, sans-serif; border: 1.5px solid #3A3F49; color: #B6BBC5; }
.c1h-caso[data-dentro="1"] { border-color: #F2C14E; color: #F4F5F7; background: rgba(242,193,78,.12); }
.c1h-caso b { font: 800 15px/1 "Geist Mono", monospace; }
.c1h-caso[data-dentro="1"] b { color: #4FC2B2; }
.c1h-caso[data-dentro="0"] b { color: #F28B6A; }
.c1h-caso { animation: c1h-cae .45s cubic-bezier(.3,.9,.4,1) both; }
@keyframes c1h-cae { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .c1h-caso { animation: none; } }
`;

export const dentro = (partes, x) => partes.some((p) => (x > p.a || (x === p.a && p.ac)) && (x < p.b || (x === p.b && p.bc)));

/*
 * Escrutinio: el conjunto pintado en la recta y unos casos de prueba encima.
 * casos: [{ x, rot }] · cada caso entra (✓, punto ámbar lleno) o no (✗, punto gris hueco).
 */
export function Escrutinio({ min, max, marcas = 1, partes, casos, unidad = "" }) {
  const puntos = casos.map((c, k) => ({ id: "c" + k, x: c.x, color: dentro(partes, c.x) ? "k" : "#8E94A0", lleno: dentro(partes, c.x) }));
  return (
    <div>
      <div className="c1 dg-lienzo">
        <Recta min={min} max={max} marcas={marcas} tramos={partes.map((p) => ({ ...p, color: "e", sigue: p.b > max }))} puntos={puntos} alto={100}
          titulo={`Escrutinio: ${casos.map((c) => `${c.rot} ${dentro(partes, c.x) ? "entra" : "no entra"}`).join("; ")}`} />
      </div>
      <div className="c1h-casos" aria-hidden="true">
        {casos.map((c, k) => (
          <span key={k} className="c1h-caso" data-dentro={dentro(partes, c.x) ? "1" : "0"} style={{ animationDelay: `${k * 120}ms` }}>
            <b>{dentro(partes, c.x) ? "✓" : "✗"}</b>{c.rot ?? `${num(c.x)}${unidad}`}
          </span>
        ))}
      </div>
    </div>
  );
}

/*
 * Banda de distancia (D7–D8): |x − a| comparado con r. El centro a (ámbar), dos flechas de
 * largo r hacia cada lado y, al revelar, la franja: CERCA de a (un pedazo, < o ≤) o LEJOS
 * de a (dos pedazos, > o ≥). Lleno = incluye el borde, hueco = no. Exacto: se dibuja a mano.
 */
export function BandaDistancia({ min, max, a, r, lejos = false, incluye = true, revelar = false, marcas = 1, rotulos, unidad = "" }) {
  const W = 320, M = 16, Y = 54, H = 104;
  const X = (v) => M + ((Math.max(min, Math.min(max, v)) - min) / (max - min)) * (W - 2 * M);
  const ticks = []; for (let v = Math.ceil(min / marcas) * marcas; v <= max + 1e-9; v += marcas) ticks.push(Math.round(v * 1000) / 1000);
  const rot = revelar ? (rotulos ?? [a - r, a, a + r]) : [a];
  const cian = "#4FC9E0", amb = "#F2C14E";
  const borde = (v) => <circle cx={X(v)} cy={Y} r="7" fill={incluye ? cian : "#151a26"} stroke={cian} strokeWidth="3" />;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ display: "block", width: "100%", height: "auto" }} role="img"
      aria-label={`Recta: centro ${num(a)}, distancia ${num(r)} a cada lado${revelar ? (lejos ? `; solución lejos del centro, dos pedazos` : `; solución cerca del centro, de ${num(a - r)} a ${num(a + r)}`) : ""}`}>
      <defs><marker id="c1h-fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill={amb} /></marker></defs>
      <line x1={M - 8} x2={W - M + 8} y1={Y} y2={Y} stroke="#8E94A0" strokeWidth="1.6" />
      {ticks.map((v) => <line key={v} x1={X(v)} x2={X(v)} y1={Y - 4} y2={Y + 4} stroke="#8E94A0" strokeWidth="1" />)}
      {revelar && (
        <g className="of-cae">
          {lejos
            ? (<><line x1={M - 8} x2={X(a - r)} y1={Y} y2={Y} stroke={cian} strokeWidth="7" strokeLinecap="round" /><line x1={X(a + r)} x2={W - M + 8} y1={Y} y2={Y} stroke={cian} strokeWidth="7" strokeLinecap="round" /></>)
            : <line x1={X(a - r)} x2={X(a + r)} y1={Y} y2={Y} stroke={cian} strokeWidth="7" strokeLinecap="round" />}
          {borde(a - r)}{borde(a + r)}
        </g>
      )}
      <line x1={X(a)} x2={X(a - r) + 3} y1={Y - 22} y2={Y - 22} stroke={amb} strokeWidth="2.2" markerEnd="url(#c1h-fl)" />
      <line x1={X(a)} x2={X(a + r) - 3} y1={Y - 22} y2={Y - 22} stroke={amb} strokeWidth="2.2" markerEnd="url(#c1h-fl)" />
      <text x={(X(a) + X(a - r)) / 2} y={Y - 28} textAnchor="middle" fill={amb} style={{ font: "700 13px Geist Mono, monospace" }}>{num(r)}</text>
      <text x={(X(a) + X(a + r)) / 2} y={Y - 28} textAnchor="middle" fill={amb} style={{ font: "700 13px Geist Mono, monospace" }}>{num(r)}</text>
      <rect x={X(a) - 6} y={Y - 6} width="12" height="12" rx="2" fill={amb} transform={`rotate(45 ${X(a)} ${Y})`} />
      {rot.map((v) => <text key={"r" + v} x={X(v)} y={Y + 24} textAnchor="middle" fill={v === a ? amb : "#B6BBC5"} style={{ font: `${v === a ? 700 : 500} 13px Geist Mono, monospace` }}>{num(v)}{v === a ? unidad : ""}</text>)}
    </svg>
  );
}
