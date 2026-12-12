/*
 * CÁLCULO 1 · LA DERIVADA · lo común de los Hacer de Gen (T8).
 *
 * Hilo (plan §1 y los Aprender V1–V6 de Noether): EL VELOCÍMETRO DE LA CAMPAÑA. La velocidad
 * media de un viaje es una secante; lo que marca el velocímetro ahora es la tangente. El
 * estudiante sigue siendo el ANALISTA DE DATOS DE LA CAMPAÑA (T3 a T7). Teo (zorro) trae los
 * encargos; el conejo es el pasante que hace cuentas y se equivoca; el gato comprueba con la
 * regla (la tangente) y con el velocímetro (la pendiente, en vivo).
 * Cifras de ejemplo, y se dice: la aprobación de esta encuesta es B(t) = 30 + 10t − t² (% , t en
 * meses), con la cima en t = 5. Es OTRA encuesta que la de los Aprender, A(t) = 40 + 8t − t²,
 * para que los Hacer sean recuperación y no copia.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): personajes, escena,
 * ronda, campos, botones, pizarra, plano, PreguntaFuncion y PreguntaAprox vienen de T5
 * (`../../exponenciales-logaritmos/piezas/comun-hacer.jsx`). Aquí solo vive lo NUEVO, sin
 * cuento dentro (el contexto entra por props), reutilizable por T9 reglas de derivación y T10
 * razones de cambio:
 *   tangenteSeg(f, m, a, …)  el tramo de recta tangente (o secante) para la pizarra.
 *   <Velocimetro>            la aguja marca la razón de cambio con su número y «sube / baja / quieta»
 *                            (indicador en vivo: se dibuja a mano, va sobre la tarjeta ilustrada).
 *   <PreguntaTasa>           un número CON su unidad (fichas de unidad): E-V1 y «perder unidades».
 * Colores (plan-curso): curva violeta (salida), tangente rosa (pendiente), secante gris; error
 * coral. Nunca solo color: la tangente va continua y la secante a guiones, con rótulo.
 */
import { useRef, useState } from "react";
import { Acciones, RetroOF, leerDecimal } from "../../exponenciales-logaritmos/piezas/comun-hacer.jsx";

export * from "../../exponenciales-logaritmos/piezas/comun-hacer.jsx";

/* La encuesta de los Hacer (cifras de ejemplo). */
export const B = (t) => 30 + 10 * t - t * t;
export const dB = (t) => 10 - 2 * t;

/* número a texto con coma decimal y menos tipográfico */
export const n = (v, k = 2) => (Number.isInteger(v) ? String(v) : String(Math.round(v * 10 ** k) / 10 ** k).replace(".", ",")).replace("-", "−");

/* Tramo de recta de pendiente m que pasa por (a, f(a)), de a − medio a a + medio. */
export function tangenteSeg(f, m, a, { medio = 2, color = "p", ancho = 3.5, guion = false, rotulo = null, dx = 0, dy = -10 } = {}) {
  const y = f(a);
  return { x1: a - medio, y1: y - m * medio, x2: a + medio, y2: y + m * medio, color, ancho, guion, rotulo, dx, dy };
}

/*
 * <Velocimetro valor={4} min={-10} max={10} unidad="puntos por mes" />
 * La aguja gira de min (izquierda) a max (derecha); el 0 queda arriba. valor null = aguja quieta
 * en 0 y «?» en el número. Texto y flecha dicen si sube, baja o está quieta (no solo color).
 */
export function Velocimetro({ valor = null, min = -10, max = 10, unidad = "", rotulo = "Velocímetro de la aprobación", tamano = 150 }) {
  const v = valor == null ? 0 : Math.max(min, Math.min(max, valor));
  const ang = ((v - min) / (max - min)) * 180 - 90; /* −90 izq., 0 arriba, 90 der. */
  const marcas = [min, min / 2, 0, max / 2, max];
  const estado = valor == null ? null : valor > 0 ? ["▲", "sube", "#4FC2B2"] : valor < 0 ? ["▼", "baja", "#F592CF"] : ["■", "quieta", "#F2C14E"];
  return (
    <figure className="dv-velo" aria-label={`${rotulo}: ${valor == null ? "sin lectura" : `${n(valor)} ${unidad}`}`} data-velocimetro>
      <svg viewBox="0 0 160 96" width={tamano} height={tamano * 0.6} aria-hidden="true">
        <path d="M14 86 A66 66 0 0 1 146 86" fill="none" stroke="#2a3142" strokeWidth="14" strokeLinecap="round" />
        <path d="M14 86 A66 66 0 0 1 80 20" fill="none" stroke="#F592CF55" strokeWidth="6" />
        <path d="M80 20 A66 66 0 0 1 146 86" fill="none" stroke="#4FC2B255" strokeWidth="6" />
        {marcas.map((m) => {
          const a = (((m - min) / (max - min)) * 180 - 180) * (Math.PI / 180);
          const x1 = 80 + 58 * Math.cos(a); const y1 = 86 + 58 * Math.sin(a);
          const x2 = 80 + 70 * Math.cos(a); const y2 = 86 + 70 * Math.sin(a);
          return <line key={m} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8E94A0" strokeWidth="2" />;
        })}
        <text x="10" y="96" fontSize="11" fill="#8E94A0">{n(min)}</text>
        <text x="80" y="12" fontSize="11" fill="#8E94A0" textAnchor="middle">0</text>
        <text x="150" y="96" fontSize="11" fill="#8E94A0" textAnchor="end">{n(max)}</text>
        <g className="dv-aguja" style={{ transform: `rotate(${ang}deg)`, transformOrigin: "80px 86px" }}>
          <line x1="80" y1="86" x2="80" y2="26" stroke="#F4F5F7" strokeWidth="4" strokeLinecap="round" />
        </g>
        <circle cx="80" cy="86" r="7" fill="#F2C14E" stroke="#0F1218" strokeWidth="2" />
      </svg>
      <figcaption>
        <b className="dv-velo-num">{valor == null ? "?" : n(valor)}</b>
        <span className="dv-velo-uni">{unidad}</span>
        {estado && <span className="dv-velo-est" style={{ color: estado[2] }}><span aria-hidden="true">{estado[0]}</span> {estado[1]}</span>}
      </figcaption>
    </figure>
  );
}

/*
 * Un número con su unidad (fichas). unidades: [{ id, texto }]; unidad: la correcta.
 * tipicos: [{ valor, retro }] por número; malasUnidades: { id: retro } por ficha.
 * onResuelta({ ok, respuesta, vio }) una sola vez (ok = al primer intento).
 */
export function PreguntaTasa({ pedida, tol = 0.01, mostrar, unidades, unidad, tipicos = [], malasUnidades = {}, retroBien, retroOtro = "Ese no es. Resta las salidas en orden y divide entre los meses.", onResuelta, onFallo, prefijo = null, etiqueta = "Tu respuesta" }) {
  const [texto, setTexto] = useState("");
  const [uni, setUni] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function fallar(t) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: t }); }
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe el número." }); return; }
    const v = leerDecimal(texto);
    if (!Number.isFinite(v)) { setRetro({ estado: "mal", texto: "Escribe solo el número, con coma decimal." }); return; }
    if (!uni) { setRetro({ estado: "mal", texto: "Falta la unidad: toca una ficha." }); return; }
    if (Math.abs(v - pedida) > tol) { const t = tipicos.find((tp) => Math.abs(v - tp.valor) <= (tp.tol ?? tol)); fallar(t?.retro ?? retroOtro); return; }
    if (uni !== unidad) { fallar(malasUnidades[uni] ?? "El número está bien; la unidad no."); return; }
    setHecha(true); setRetro({ estado: "bien", texto: retroBien }); onResuelta?.({ ok: fallos === 0, respuesta: `${texto} ${uni}`, vio: false });
  }
  function ver() {
    setHecha(true); setTexto(mostrar); setUni(unidad);
    setRetro({ estado: "bien", texto: `La respuesta: ${mostrar} ${unidades.find((u) => u.id === unidad)?.texto}. ${retroBien}` });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  return (
    <div className="of-entrada">
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {prefijo && <span className="eo-prefijo">{prefijo}</span>}
        <input ref={ref} className="of-campo" value={texto} disabled={hecha} data-estado={retro?.estado} aria-label={etiqueta} data-entrada
          inputMode="decimal" autoComplete="off" autoCorrect="off" spellCheck={false} enterKeyHint="done" style={{ flex: 1, minWidth: 0 }}
          onChange={(e) => setTexto(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") comprobar(); }} />
      </div>
      <div className="dv-unidades" role="radiogroup" aria-label="Unidad">
        {unidades.map((u) => (
          <button key={u.id} type="button" role="radio" aria-checked={uni === u.id} className="dv-unidad" data-unidad={u.id} data-activa={uni === u.id ? "1" : undefined}
            disabled={hecha} onClick={() => setUni(u.id)}>{u.texto}</button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}

export const CSS_DER = `
.dv-velo { margin: 0; display: grid; justify-items: center; gap: 2px; padding: 6px 8px 8px; border-radius: 16px;
  background: radial-gradient(120% 90% at 50% 100%, #222a3b, #141925); border: 2px solid #3a4560; box-shadow: inset 0 -4px 0 #0b0e15, 0 8px 18px rgba(0,0,0,.4); }
.dv-velo figcaption { display: flex; flex-wrap: wrap; gap: 4px 8px; align-items: baseline; justify-content: center; text-align: center; }
.dv-velo-num { font: 800 24px/1 "Geist Mono", monospace; color: #F4F5F7; }
.dv-velo-uni { font: 600 13px/1.2 Geist, sans-serif; color: #C9CDD4; }
.dv-velo-est { width: 100%; font: 800 14px/1.2 Geist, sans-serif; }
.dv-aguja { transition: transform 900ms cubic-bezier(.3,1.4,.5,1); }
.dv-unidades { display: flex; flex-wrap: wrap; gap: 6px; }
.dv-unidad { min-height: 44px; padding: 6px 12px; border-radius: 999px; border: 2px solid #3A3F49; background: #1d2129; color: #F4F5F7;
  font: 700 15px/1.2 Geist, sans-serif; cursor: pointer; touch-action: manipulation; }
.dv-unidad[data-activa="1"] { border-color: #6F86FF; background: #26305a; box-shadow: 0 0 0 3px #6F86FF44; }
.dv-unidad[data-activa="1"]::before { content: "✓ "; }
.dv-unidad:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.dv-fila { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; }
@media (max-width: 360px) { .dv-fila { grid-template-columns: 1fr; justify-items: center; } }
@media (prefers-reduced-motion: reduce) { .dv-aguja { transition: none; } }
`;
