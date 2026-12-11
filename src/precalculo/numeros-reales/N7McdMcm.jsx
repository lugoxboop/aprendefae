import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import { TECLAS_PRIMOS } from "./N6FactoresPrimos.jsx";
import "./numeros-reales.css";

/*
 * N7 · M. C. D. y m. c. m.   concepto: precalculo/mcd-mcm   id: pc-nre-a07-mcd-mcm
 * Plan: temas/precalculo/numeros-reales/plan.md (N7). Subtema: divisibilidad. Bases: N6 (precalculo/factores-primos).
 * Lo que confunde: no saber cuál usar (E-N7) y tomar el exponente MAYOR para el M. C. D.
 * Formato (plan): SIM doble con PROBLEMA ANTES DE LA EXPLICACIÓN — el panel que se cubre con el
 * cuadro más grande (M. C. D.) y dos comités que vuelven a coincidir (m. c. m.) —, PREDICE Y REVELA
 * «¿cuál uso?», y EJEMPLO RESUELTO QUE SE RETIRA con factores primos: 18 y 24 completo → 20 y 30
 * con el M. C. D. tuyo → 28 y 42 solo.
 * Concreto (panel, comités) → dibujo (cuadros, línea de meses, torres de primos) → símbolos
 * (M. C. D.⁠(18, 24) = 2 · 3 = 6). Mismo color por término: el primer número en cian (.t-lin), el
 * segundo en ámbar (.t-cte), lo común en rosa (.t-fac, plan §6: «factor primo / divisor común»).
 * El porqué de la regla, a la vista en las torres: un divisor de 18 no puede tener más doses que 18
 * (menor exponente); un múltiplo de 24 tiene que llevar todos sus doses (mayor exponente).
 * Números distintos de los del Hacer h06 de Gen (24/36, 6/8, 45/60, 4/10, 18/30) para no adelantar
 * sus respuestas; misma historia de la oficina de cooperación y su cumbre (N5, N6, h05, h06).
 * Respaldo: problema antes de la explicación (Kapur, 2014); decidir el método como habilidad propia
 * (Rohrer y Taylor, 2007); efecto del ejemplo resuelto y su retirada (Sweller y Cooper, 1985; Renkl y
 * Atkinson, 2003); autoexplicación (Chi y otros, 1994); representaciones múltiples enlazadas
 * (Ainsworth, 2006). Fidelidad: Gobran, Álgebra elemental (sílabo FIGO201I), M. C. D. y m. c. m.
 */

/* ── Utilidades ────────────────────────────────────────────────────── */
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
export const mcd = (a, b) => gcd(a, b);
export const mcm = (a, b) => (a / gcd(a, b)) * b;
export function primos(n) {
  const f = new Map();
  for (let p = 2; n > 1; p++) while (n % p === 0) { f.set(p, (f.get(p) || 0) + 1); n /= p; }
  return f;
}
const suspendido = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/* Lista de números con los comunes en rosa (los símbolos, junto al dibujo). */
function Lista({ titulo, nums, comunes, rol, mas = false }) {
  const tex = nums.map((n) => (comunes.includes(n) ? `\\htmlClass{t-fac}{\\mathbf{${n}}}` : `${n}`)).join(",\\ ") + (mas ? ",\\ \\ldots" : "");
  return <p className="nr-cuenta nr-lista"><span className={`t-${rol}`}>{titulo}</span> <M t={tex} /></p>;
}

/* ── P1 · El panel: el cuadro más grande (M. C. D.) ───────────────── */
const ANCHO = 24, ALTO = 18;
function Panel({ lado }) {
  const s = 11, x0 = 18, y0 = 22;
  const nx = Math.floor(ANCHO / lado), ny = Math.floor(ALTO / lado);
  const sx = ANCHO - nx * lado, sy = ALTO - ny * lado;
  const cuadros = [];
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) cuadros.push([i, j]);
  const W = x0 + ANCHO * s + 6, H = y0 + ALTO * s + 6;
  return (
    <svg className="nr-recta nr-panel" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={`Panel de 24 por 18 con cuadrados de lado ${lado}: ${sx || sy ? "sobra espacio" : "queda cubierto justo"}`}>
      <text x={x0 + (ANCHO * s) / 2} y={14} textAnchor="middle" className="nr-panel-rot t-cte">24 cm</text>
      <text x={8} y={y0 + (ALTO * s) / 2} textAnchor="middle" className="nr-panel-rot t-lin" transform={`rotate(-90 8 ${y0 + (ALTO * s) / 2})`}>18 cm</text>
      <rect x={x0} y={y0} width={ANCHO * s} height={ALTO * s} className="nr-panel-fondo" />
      {sx > 0 && <rect x={x0 + nx * lado * s} y={y0} width={sx * s} height={ALTO * s} className="nr-sobra" />}
      {sy > 0 && <rect x={x0} y={y0 + ny * lado * s} width={ANCHO * s} height={sy * s} className="nr-sobra" />}
      <g key={lado} className="nr-cuadros">
        {cuadros.map(([i, j]) => (
          <rect key={`${i}-${j}`} x={x0 + i * lado * s + 1} y={y0 + j * lado * s + 1} width={lado * s - 2} height={lado * s - 2} rx="2"
            className="nr-cuadro" style={{ animationDelay: `${Math.min((i + j) * 30, 300)}ms` }} />
        ))}
      </g>
    </svg>
  );
}

const cabe = (n, l) => (n % l === 0 ? <><strong>{n} ÷ {l} = {n / l}</strong> justo</> : <><strong>{n} ÷ {l} = {Math.floor(n / l)}</strong> <span className="nr-nocorta">y sobran {n % l} cm</span></>);

function P1Panel({ listo }) {
  const q = Q("n7-q1");
  const [predijo, setPredijo] = useState(0);
  const [lado, setLado] = useState(1);
  const [probados, setProbados] = useState(() => new Set([1]));
  const sirve = (l) => ANCHO % l === 0 && ALTO % l === 0;
  const sirven = [...probados].filter(sirve).sort((a, b) => a - b);
  const hecho = probados.has(6) && [...probados].some((l) => !sirve(l));
  useEffect(() => { if (hecho) listo(); }, [hecho]); // eslint-disable-line react-hooks/exhaustive-deps
  const cambiar = (l) => { setLado(l); setProbados((p) => new Set(p).add(l)); };
  /* El control y «Sirven» quedan bajo la barra fija: al predecir y al cambiar el lado, se traen a la vista. */
  const sirvenRef = useRef(null);
  useEffect(() => {
    if (!predijo) return undefined;
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => sirvenRef.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" }), 450);
    return () => clearTimeout(t);
  }, [predijo, lado]);
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setPredijo((n) => n + 1)} />
      {predijo > 0 && <div className="nr-cierre">
        <div className="pc-pizarra nr-escena" aria-live="polite">
          <Panel lado={lado} />
          <p className="nr-cuenta">A lo ancho: {cabe(ANCHO, lado)}</p>
          <p className="nr-cuenta">A lo alto: {cabe(ALTO, lado)}</p>
        </div>
        <Stepper etiqueta="Lado del cuadrado" nombre="el lado del cuadrado" valor={lado} min={1} max={9} onCambio={cambiar} formato={(v) => `${v} cm`} />
        <p ref={sirvenRef} className="pc-texto-2 pc-dato nr-hojas">Sirven: <strong className="t-fac">{sirven.join(", ")}</strong></p>
      </div>}
      {hecho && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <Lista titulo="Divisores de 18:" rol="lin" nums={[1, 2, 3, 6, 9, 18]} comunes={[1, 2, 3, 6]} />
            <Lista titulo="Divisores de 24:" rol="cte" nums={[1, 2, 3, 4, 6, 8, 12, 24]} comunes={[1, 2, 3, 6]} />
          </div>
          <Banda tipo="bien">Sirven 1, 2, 3 y 6: los divisores comunes de 18 y 24. El mayor, 6, es el máximo común divisor: M. C. D.⁠(18, 24) = 6.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Los comités: la primera vez que coinciden (m. c. m.) ─────── */
const CA = 4, CB = 6, MESES = 24;
function Linea({ mes }) {
  const x = (m) => 22 + m * 11.2, yA = 44, yB = 102;
  const meses = Array.from({ length: MESES + 1 }, (_, m) => m);
  return (
    <svg className="nr-recta nr-linea" viewBox="0 0 300 142" role="img"
      aria-label={`Meses 0 a ${mes}. Comité A en ${meses.filter((m) => m && m <= mes && m % CA === 0).join(", ") || "ninguno"}; comité B en ${meses.filter((m) => m && m <= mes && m % CB === 0).join(", ") || "ninguno"}`}>
      <text x="2" y="13" className="nr-panel-rot t-lin">Comité A · cada 4</text>
      <text x="2" y="140" className="nr-panel-rot t-cte">Comité B · cada 6</text>
      {meses.filter((m) => m && m % CA === 0 && m % CB === 0).map((m) => (
        <line key={"c" + m} x1={x(m)} x2={x(m)} y1={yA} y2={yB} className="nr-coincide" data-ver={m <= mes ? "1" : "0"} />
      ))}
      <line x1={x(0)} x2={x(MESES)} y1={(yA + yB) / 2} y2={(yA + yB) / 2} className="nr-marca" />
      {meses.map((m) => <line key={"t" + m} x1={x(m)} x2={x(m)} y1={(yA + yB) / 2 - 3} y2={(yA + yB) / 2 + 3} className="nr-marca" />)}
      <text x={x(mes)} y={(yA + yB) / 2 - 7} className="nr-mes" textAnchor="middle">▼</text>
      {meses.filter((m) => m % CA === 0).map((m) => (
        <g key={"a" + m} className="nr-reunion" data-ver={m <= mes ? "1" : "0"}>
          <circle cx={x(m)} cy={yA} r="6" className="nr-lin" />
          <text x={x(m)} y={yA - 10} textAnchor="middle" className="nr-num">{m}</text>
        </g>
      ))}
      {meses.filter((m) => m % CB === 0).map((m) => (
        <g key={"b" + m} className="nr-reunion" data-ver={m <= mes ? "1" : "0"}>
          <circle cx={x(m)} cy={yB} r="6" className="nr-cte" />
          <text x={x(m)} y={yB + 20} textAnchor="middle" className="nr-num">{m}</text>
        </g>
      ))}
    </svg>
  );
}

function P2Comites({ listo }) {
  const q = Q("n7-q2");
  const [predijo, setPredijo] = useState(false);
  const [mes, setMes] = useState(0);
  const [corriendo, setCorriendo] = useState(false);
  const fin = mes >= MESES;
  useEffect(() => {
    if (!corriendo) return undefined;
    if (suspendido()) { setMes(MESES); setCorriendo(false); return undefined; }
    if (mes >= MESES) { setCorriendo(false); return undefined; }
    const t = setTimeout(() => setMes((m) => m + 1), 210);
    return () => clearTimeout(t);
  }, [corriendo, mes]);
  useEffect(() => { if (fin) listo(); }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setPredijo(true)} />
      {predijo && <AlaVista>
        <div className="pc-pizarra nr-escena" aria-live="polite">
          <Linea mes={mes} />
          <p className="nr-cuenta">Mes <strong>{mes}</strong>{mes > 0 && mes % CA === 0 && mes % CB === 0 ? <> · <strong className="t-fac">coinciden</strong></> : null}</p>
        </div>
        {!fin && <button type="button" className="pc-boton pc-boton-chico" disabled={corriendo} onClick={() => { setMes(0); setCorriendo(true); }}>Pasar los meses</button>}
      </AlaVista>}
      {fin && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <Lista titulo="Múltiplos de 4:" rol="lin" nums={[4, 8, 12, 16, 20, 24]} comunes={[12, 24]} mas />
            <Lista titulo="Múltiplos de 6:" rol="cte" nums={[6, 12, 18, 24]} comunes={[12, 24]} mas />
          </div>
          <Banda tipo="bien">Coinciden en 12 y en 24: los múltiplos comunes de 4 y 6. El menor, 12, es el mínimo común múltiplo: m. c. m.⁠(4, 6) = 12.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · ¿Cuál uso? (predice y revela el error E-N7) ──────────────── */
function P3CualUso({ listo }) {
  const q3 = Q("n7-q3"), q4 = Q("n7-q4");
  const [uno, setUno] = useState(false);
  const [dos, setDos] = useState(false);
  useEffect(() => { if (uno && dos) listo(); }, [uno, dos]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q3} />
      <Prediccion q={q3} onElegir={() => setUno(true)} />
      {uno && (
        <AlaVista>
          <Enunciado q={q4} />
          <Prediccion q={q4} onElegir={() => setDos(true)} />
        </AlaVista>
      )}
      {uno && dos && (
        <AlaVista>
          <div className="nr-clave">
            <div><strong className="t-fac">M. C. D.</strong><span>Partir en partes iguales, lo más grandes posible. Nunca pasa del menor número.</span></div>
            <div><strong className="t-fac">m. c. m.</strong><span>Dos ciclos que vuelven a coincidir. Nunca baja del mayor número.</span></div>
          </div>
        </AlaVista>
      )}
    </>
  );
}

/* ── Torres de primos: el porqué de «menor» y «mayor» exponente ────── */
/* Cada primo, una columna con dos torres: la del primer número (cian) y la del segundo (ámbar).
   M. C. D.: se enciende en rosa lo que las dos torres tienen (hasta la más baja).
   m. c. m.: se enciende, en tinta, la torre más alta de cada primo (lo justo para contener a las dos). */
export function Torres({ a, b, modo = null }) {
  const fa = primos(a), fb = primos(b);
  const ps = [...new Set([...fa.keys(), ...fb.keys()])].sort((x, y) => x - y);
  const alto = Math.max(...ps.map((p) => Math.max(fa.get(p) || 0, fb.get(p) || 0)));
  const S = 26, G = 4, col = 300 / ps.length, arriba = 20, base = arriba + alto * (S + G);
  const H = base + 44;
  const sup = (e) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[e];
  const elegido = (p) => {
    const ea = fa.get(p) || 0, eb = fb.get(p) || 0;
    return modo === "mcd" ? Math.min(ea, eb) : modo === "mcm" ? Math.max(ea, eb) : null;
  };
  const resultado = modo && ps.map((p) => [p, elegido(p)]).filter(([, e]) => e > 0);
  const leer = (p, e) => (e === 0 ? `ningún ${p}` : e === 1 ? `un ${p}` : `${p} a la ${e}`);
  return (
    <figure className="nr-torres-fig">
      <svg className="nr-recta nr-torres" viewBox={`0 0 300 ${H}`} role="img"
        aria-label={`Primos de ${a} y de ${b}: ${ps.map((p) => `${a} tiene ${leer(p, fa.get(p) || 0)}, ${b} tiene ${leer(p, fb.get(p) || 0)}`).join("; ")}`}>
        <text x="4" y="12" className="nr-panel-rot t-lin">■ {a}</text>
        <text x="60" y="12" className="nr-panel-rot t-cte">■ {b}</text>
        {ps.map((p, k) => {
          const cx = col * k + col / 2;
          const e = elegido(p);
          const torre = (n, x, rol) => Array.from({ length: alto }, (_, lv) => {
            const hay = lv < n;
            const ea = fa.get(p) || 0, eb = fb.get(p) || 0;
            /* m. c. m.: una sola torre por primo, la más alta (si empatan, la del primer número). */
            const mayor = rol === "lin" ? ea >= eb : eb > ea;
            const enc = hay && e != null && lv < e && (modo === "mcd" || mayor);
            return (
              <g key={rol + lv} className="nr-ladrillo" data-hay={hay ? "1" : "0"} data-rol={rol} data-enc={enc ? modo : "0"}
                style={{ transitionDelay: `${lv * 120}ms` }}>
                <rect x={x} y={base - (lv + 1) * (S + G)} width={S} height={S} rx="4" />
                <text x={x + S / 2} y={base - (lv + 1) * (S + G) + S / 2 + 5} textAnchor="middle">{p}</text>
              </g>
            );
          });
          const ea = fa.get(p) || 0, eb = fb.get(p) || 0;
          return (
            <g key={p}>
              {torre(ea, cx - S - 2, "lin")}
              {torre(eb, cx + 2, "cte")}
              <line x1={cx - S - 8} x2={cx + S + 8} y1={base + 1} y2={base + 1} className="nr-marca" />
              <text x={cx - S / 2 - 2} y={base + 18} textAnchor="middle" className="nr-num">{ea ? `${p}${ea > 1 ? sup(ea) : ""}` : "—"}</text>
              <text x={cx + S / 2 + 2} y={base + 18} textAnchor="middle" className="nr-num">{eb ? `${p}${eb > 1 ? sup(eb) : ""}` : "—"}</text>
              <text x={cx} y={base + 38} textAnchor="middle" className="nr-elegido" data-cero={e === 0 ? "1" : undefined} data-modo={modo || undefined} data-ver={e != null ? "1" : "0"}>
                {e ? `${p}${e > 1 ? sup(e) : ""}` : "no va"}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="nr-cuenta" aria-live="polite">
        {modo === "mcd" && <>Lo que tienen los dos: {resultado.map(([p, e]) => `${p}${e > 1 ? sup(e) : ""}`).join(" · ")} = <strong className="t-fac">{mcd(a, b)}</strong></>}
        {modo === "mcm" && <>Lo justo para contener a los dos: {resultado.map(([p, e]) => `${p}${e > 1 ? sup(e) : ""}`).join(" · ")} = <strong>{mcm(a, b)}</strong></>}
        {!modo && "Cada columna, un primo; cada ladrillo, una vez que aparece."}
      </figcaption>
    </figure>
  );
}

/* Partes de una expresión (claves estables: los términos viajan, no cambian de golpe). */
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });
const br = (k) => ({ k, br: true });

/* ── P4 · El ejemplo completo: 18 y 24 con factores primos ─────────── */
const PASOS_18_24 = [
  { modo: null, lectura: "18 igual a 2 por 3 al cuadrado; 24 igual a 2 al cubo por 3",
    partes: [t("a", "18", { rol: "lin" }), op("e1", "="), t("a2", "2"), op("x1", "·"), t("a3", "3^{2}"), br("r1"), t("b", "24", { rol: "cte" }), op("e2", "="), t("b2", "2^{3}"), op("x2", "·"), t("b3", "3")],
    porque: "Primero, cada número en factores primos, como en N6. Abajo, cada primo es una columna de ladrillos." },
  { modo: "mcd", lectura: "M. C. D. de 18 y 24 igual a 2 por 3 igual a 6",
    partes: [t("D", "\\text{M. C. D.}", { rol: "fac" }), op("e3", "="), t("d2", "2", { rol: "fac", desde: "a2" }), op("x3", "·"), t("d3", "3", { rol: "fac", desde: "b3" }), op("e4", "="), t("dv", "6", { rol: "fac" })],
    porque: "M. C. D.: los primos comunes, cada uno con su menor exponente. Del 2, 18 tiene uno y 24 tres: va uno. Del 3: va uno.",
    pregunta: Q("n7-q5") },
  { modo: "mcm", lectura: "m. c. m. de 18 y 24 igual a 2 al cubo por 3 al cuadrado igual a 72",
    partes: [t("m", "\\text{m. c. m.}"), op("e5", "="), t("m2", "2^{3}", { rol: "cte" }), op("x4", "·"), t("m3", "3^{2}", { rol: "lin" }), br("r2"), op("e6", "="), t("mv", "72")],
    porque: "m. c. m.: todos los primos que aparecen, cada uno con su mayor exponente. 2³ · 3² = 8 · 9 = 72: ahí caben enteros el 18 y el 24." },
];

function P4Ejemplo({ listo }) {
  const [i, setI] = useState(0);
  return (
    <>
      <p className="pc-contexto">Ejemplo resuelto: M. C. D. y m. c. m. de 18 y 24 con factores primos.</p>
      <div className="pc-pizarra nr-escena"><Torres a={18} b={24} modo={PASOS_18_24[i].modo} /></div>
      <PasoAPaso pasos={PASOS_18_24} onPaso={setI} onFin={listo} />
    </>
  );
}

/* ── P5 · Te falta un paso: 20 y 30, el M. C. D. lo escribes tú ────── */
const RESPUESTA_NUM = (respuesta, errores, alAcertar) => ({ respuesta, pideFactorizada: false, errores, alAcertar });
const PASOS_20_30 = [
  { modo: null, lectura: "20 igual a 2 al cuadrado por 5; 30 igual a 2 por 3 por 5",
    partes: [t("a", "20", { rol: "lin" }), op("e1", "="), t("a2", "2^{2}"), op("x1", "·"), t("a5", "5"), br("r1"), t("b", "30", { rol: "cte" }), op("e2", "="), t("b2", "2"), op("x2", "·"), t("b3", "3"), op("x3", "·"), t("b5", "5")],
    porque: "Los dos números ya están en factores primos. El paso que sigue te toca." },
  { modo: "mcd", lectura: "M. C. D. de 20 y 30 igual a 2 por 5 igual a 10",
    partes: [t("D", "\\text{M. C. D.}", { rol: "fac" }), op("e3", "="), t("d2", "2", { rol: "fac", desde: "b2" }), op("x4", "·"), t("d5", "5", { rol: "fac", desde: "a5" }), op("e4", "="), t("dv", "10", { rol: "fac" })],
    hueco: { q: Q("n7-q6"), teclas: TECLAS_PRIMOS, ejercicio: RESPUESTA_NUM("10", [
      { expresion: "60", codigo: "E-N7", mensaje: "60 es el m. c. m.: es mayor que 20, así que no puede dividirlo. El M. C. D. lleva solo lo común." },
      { expresion: "20", codigo: "E-N7b", mensaje: "Tomaste 2², el exponente mayor. 30 tiene un solo 2: el M. C. D. lleva el menor, 2¹." },
      { expresion: "5", mensaje: "Falta el 2: también es común (20 y 30 son pares)." },
      { expresion: "2", mensaje: "Falta el 5: también es común (los dos terminan en 0)." },
      { expresion: "600", mensaje: "20 · 30 es un múltiplo común, no un divisor. El M. C. D. lleva solo los primos comunes." },
    ], "Bien: 2 y 5 son comunes, cada uno con exponente 1. M. C. D. = 10.") },
    porque: "Comunes: el 2 y el 5. Del 2, el menor exponente es 1 (30 tiene uno solo). El 3 no va: 20 no lo tiene." },
  { modo: "mcm", lectura: "m. c. m. de 20 y 30 igual a 2 al cuadrado por 3 por 5 igual a 60",
    partes: [t("m", "\\text{m. c. m.}"), op("e5", "="), t("m2", "2^{2}", { rol: "lin" }), op("x5", "·"), t("m3", "3", { rol: "cte" }), op("x6", "·"), t("m5", "5", { rol: "lin" }), br("r2"), op("e6", "="), t("mv", "60")],
    porque: "m. c. m.: todos los primos, con el mayor exponente: 2² · 3 · 5 = 60. Ahora sí entra el 3." },
];

function P5UnPaso({ listo }) {
  const [e, setE] = useState({ i: 0, hueco: false });
  const modo = (e.hueco ? PASOS_20_30[e.i - 1] : PASOS_20_30[e.i]).modo;
  return (
    <>
      <div className="pc-pizarra nr-escena"><Torres a={20} b={30} modo={modo} /></div>
      <PasoAPaso pasos={PASOS_20_30} onEstado={setE} onFin={listo} />
    </>
  );
}

/* ── P6 · Ahora tú solo: 28 y 42 ───────────────────────────────────── */
const SOLO_MCD = RESPUESTA_NUM("14", [
  { expresion: "84", codigo: "E-N7", mensaje: "84 es el m. c. m.: es mayor que 28, así que no puede dividirlo." },
  { expresion: "28", codigo: "E-N7b", mensaje: "Tomaste 2², el exponente mayor. 42 = 2 · 3 · 7 tiene un solo 2: va el menor." },
  { expresion: "7", mensaje: "Falta el 2: 28 y 42 son pares, así que el 2 también es común." },
  { expresion: "2", mensaje: "Falta el 7: 28 = 4 · 7 y 42 = 6 · 7." },
  { expresion: "1176", mensaje: "28 · 42 es un múltiplo común, no un divisor. El M. C. D. lleva solo los primos comunes." },
], "Bien: 28 = 2² · 7 y 42 = 2 · 3 · 7. Comunes: 2 y 7, con el menor exponente. M. C. D. = 14.");
const SOLO_MCM = RESPUESTA_NUM("84", [
  { expresion: "14", codigo: "E-N7", mensaje: "14 es el M. C. D.: es menor que 28, así que no es múltiplo de 28." },
  { expresion: "1176", mensaje: "28 · 42 sí es múltiplo de los dos, pero no el menor: el 7 y un 2 quedaron repetidos." },
  { expresion: "42", mensaje: "42 no es múltiplo de 28: falta un 2. Va 2², el exponente mayor." },
  { expresion: "168", mensaje: "Sobra un 2: con 2² ya cabe el 28. El m. c. m. lleva el mayor exponente, no la suma." },
], "Bien: 2² · 3 · 7 = 84. Es 3 veces 28 y 2 veces 42.");

function P6Solo({ listo }) {
  const q7 = Q("n7-q7"), q8 = Q("n7-q8");
  const [d, setD] = useState(false);
  const [m, setM] = useState(false);
  return (
    <>
      <EntradaMate q={q7} ejercicio={SOLO_MCD} teclas={TECLAS_PRIMOS} etiqueta="Tu respuesta" placeholder="Ej.: 2 · 3" onBien={() => setD(true)} />
      {d && (
        <AlaVista>
          <EntradaMate q={q8} ejercicio={SOLO_MCM} teclas={TECLAS_PRIMOS} etiqueta="Tu respuesta" placeholder="Ej.: 2² · 3" onBien={() => { setM(true); listo(); }} />
        </AlaVista>
      )}
      {m && (
        <AlaVista>
          <div className="pc-pizarra nr-escena"><Torres a={28} b={42} modo="mcm" /></div>
          <Ficha titulo="M. C. D. y m. c. m."
            definicion={<>M. C. D.⁠(a, b): el mayor divisor común de a y de b.<br />m. c. m.⁠(a, b): el menor múltiplo positivo común de a y de b.<br />Con factores primos, el M. C. D. toma los primos comunes con su menor exponente; el m. c. m., todos con su mayor exponente.</>}
            ejemplos={[
              { tex: "\\text{M. C. D.}(\\htmlClass{t-lin}{18}, \\htmlClass{t-cte}{24}) = \\htmlClass{t-fac}{6}", nota: "Cuadrados de 6 cm cubren justo el panel de 18 × 24." },
              { tex: "\\text{m. c. m.}(\\htmlClass{t-lin}{4}, \\htmlClass{t-cte}{6}) = 12", nota: "Los comités vuelven a coincidir a los 12 meses." },
              { tex: "\\text{M. C. D.}(\\htmlClass{t-lin}{7}, \\htmlClass{t-cte}{10}) = \\htmlClass{t-fac}{1}", nota: "Sin primos comunes, solo el 1 divide a los dos." },
            ]}
            contraejemplos={[
              { tex: "\\text{M. C. D.}(18, 24) = 72", nota: "72 es el m. c. m.: mayor que 18, no puede dividirlo." },
              { tex: "\\text{m. c. m.}(4, 6) = 24", nota: "24 es común, pero 12 llega antes." },
              { tex: "\\text{M. C. D.}(20, 30) = 2^2 \\cdot 5", nota: "30 tiene un solo 2: va el menor exponente." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N7 = {
  id: "pc-nre-a07-mcd-mcm",
  etiqueta: "precalculo/mcd-mcm",
  titulo: "M. C. D. y m. c. m.",
  pantallas: [
    { C: P1Panel, titulo: "El cuadro más grande" },
    { C: P2Comites, titulo: "¿Cuándo vuelven a coincidir?" },
    { C: P3CualUso, titulo: "¿Cuál uso?" },
    { C: P4Ejemplo, titulo: "Con factores primos, paso a paso" },
    { C: P5UnPaso, titulo: "Te falta un paso" },
    { C: P6Solo, titulo: "Ahora tú solo" },
  ],
};

export default function N7McdMcm(props) {
  return <Aprender rotulo="Números reales · N7" titulo={N7.titulo} etiqueta={N7.etiqueta} pantallas={N7.pantallas} {...props} />;
}
