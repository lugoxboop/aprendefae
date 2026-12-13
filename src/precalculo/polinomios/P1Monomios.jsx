import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Mascota from "../../components/Mascota.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { useViaje } from "../expresiones-algebraicas/A6Exponentes.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P1 · Multiplicación de monomios   concepto: precalculo/producto-monomios   id: pc-po-a01-producto-monomios
 * Plan: temas/precalculo/polinomios/plan.md (P1). Subtema: multiplicacion (sesión 10 del sílabo).
 * Bases: T2 A6 (producto de igual base: los exponentes cuentan factores) y T1 N14 (conmutativa y asociativa).
 * Idea: al multiplicar monomios, los coeficientes se MULTIPLICAN entre sí y las potencias de x de igual base
 *   SUMAN sus exponentes, porque todo es una sola multiplicación: los factores se reordenan y se cuentan.
 * Lo que confunde (plan): 3x² · 4x³ = 12x⁶ (multiplicar exponentes, E-P1) o 7x⁵ (sumar coeficientes).
 * Formato (plan): EJEMPLO RESUELTO CORTO que despliega los factores (como en A6) y se retira.
 *   P1 concreto (problema antes): el stand de Teo mide 3x por 2x; predice el área (6x², 5x², 6x) y el
 *      rectángulo se parte en 2 · 3 = 6 cuadrados x por x (fiel: lados positivos).
 *   P2 predice y revela de E-P1: 2x³ · 5x² (10x⁵, 7x⁵, 10x⁶). Los dos monomios se despliegan en factores,
 *      los números VIAJAN adelante, se multiplican (10) y las x se cuentan (5); prueba con x = 2.
 *   P3 ejemplo completo con signos: (−4x⁵)(3x) → (−4 · 3)(x⁵ · x) → −12x⁶, con autoexplicación del
 *      reordenar (conmutativa) y la x sola = x¹.
 *   P4 falta el último paso: (6x²)(−x⁴) → (6 · (−1))(x² · x⁴) → el estudiante escribe −6x⁶.
 *   P5 tú solo: (−2x³)(−7x⁴) = 14x⁷ escrito (revisor nombra E-P1, signos y sumar coeficientes) + ficha.
 * Concreto (el stand del evento) → dibujo (rectángulo partido; cadena de factores) → símbolos, con el mismo
 *   color por papel: coeficiente ámbar, x cian, exponente rosa (como A6), cuadrado x² violeta (plan §6).
 * Mascota: Teo organiza el evento de la oficina (P1, como en el plan y en los Hacer de Gen). En P2–P5, sin
 *   mascota: la cadena de factores ES la definición de potencia.
 * Números distintos de los Hacer de Gen (h01 usa 3x² · 4x³, (−2x) · 5x⁴, 2x(x + 3), 3x(x² + 2x + 4)).
 * Respaldo: concreto → dibujo → símbolo (Fyfe, McNeil y Borjas, 2014); problema antes de la explicación
 *   (Kapur, 2008); predecir y ver refutada la intuición (Kowalski y Taylor, 2009); ejemplos que se retiran
 *   (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002); movimiento continuo
 *   (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.2 (aᵐaⁿ = aᵐ⁺ⁿ) y §1.3 (multiplicación de
 *   expresiones algebraicas: propiedades conmutativa, asociativa y distributiva); sílabo FIGO201I, sesión 10.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const cte = (c) => `\\htmlClass{t-cte}{${c}}`;
const xs = (n) => (n === 1 ? "\\htmlClass{t-lin}{x}" : `\\htmlClass{t-lin}{x}^{\\htmlClass{t-fac}{${n}}}`);
const mono = (c, n) => `${cte(c)}${xs(n)}`;
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });

/* Avanza fases con pausas; arranca cuando `corre` pasa a true. */
function useFases(hasta, corre, pausa = 1400) {
  const [fase, setFase] = useState(0);
  useEffect(() => {
    if (!corre || fase >= hasta) return undefined;
    const tt = setTimeout(() => setFase((f) => f + 1), fase === 0 ? 300 : suave() ? pausa : 60);
    return () => clearTimeout(tt);
  }, [corre, fase, hasta, pausa]);
  return fase;
}

/*
 * Stand: rectángulo de lados 3x (ancho) y 2x (alto), a escala.
 *   0 el rectángulo con sus lados «3x» y «2x»
 *   1 cada lado se parte en tramos x
 *   2 aparecen los cuadrados x por x, uno a uno, con su número
 *   3 debajo baja «= 6x²»
 */
export function Stand({ ancho = 3, alto = 2, fase, titulo }) {
  const u = 62; const m = 30;
  const W = ancho * u; const H = alto * u;
  const celdas = [];
  for (let f = 0; f < alto; f += 1) for (let c = 0; c < ancho; c += 1) celdas.push({ f, c, n: f * ancho + c + 1 });
  return (
    <div className="po1-stand" role="img" aria-label={titulo}>
      <svg viewBox={`0 0 ${W + m + 8} ${H + m + 8}`} className="po1-svg" aria-hidden="true">
        <g transform={`translate(${m}, ${m})`}>
          <rect x="0" y="0" width={W} height={H} className="po1-borde" />
          {fase >= 2 && celdas.map(({ f, c, n }) => (
            <g key={n} className="po1-celda" style={{ animationDelay: `${(n - 1) * 260}ms` }}>
              <rect x={c * u + 2} y={f * u + 2} width={u - 4} height={u - 4} rx="6" />
              <text x={c * u + u / 2} y={f * u + u / 2 + 2} className="po1-x2">x²</text>
              <text x={c * u + 9} y={f * u + 16} className="po1-num">{n}</text>
            </g>
          ))}
          {fase >= 1 && Array.from({ length: ancho }, (_, c) => (
            <g key={`a${c}`} className="po1-tramo" style={{ animationDelay: `${c * 140}ms` }}>
              {c > 0 && <line x1={c * u} y1="-8" x2={c * u} y2="0" className="po1-marca" />}
              <text x={c * u + u / 2} y="-9" className="po1-tx">x</text>
            </g>
          ))}
          {fase >= 1 && Array.from({ length: alto }, (_, f) => (
            <g key={`h${f}`} className="po1-tramo" style={{ animationDelay: `${(ancho + f) * 140}ms` }}>
              {f > 0 && <line x1="-8" y1={f * u} x2="0" y2={f * u} className="po1-marca" />}
              <text x="-12" y={f * u + u / 2 + 6} className="po1-tx">x</text>
            </g>
          ))}
        </g>
      </svg>
      {fase === 0 && (
        <>
          <span className="po1-lado po1-lado-arriba"><M t={mono(ancho, 1)} /></span>
          <span className="po1-lado po1-lado-izq"><M t={mono(alto, 1)} /></span>
        </>
      )}
      {fase >= 3 && (
        <p className="po1-res" aria-live="polite">
          <M t={`= ${cte(alto * ancho)}\\htmlClass{t-cuad}{x^2}`} />
          <small>{alto} · {ancho} = {alto * ancho} cuadrados de x por x</small>
        </p>
      )}
    </div>
  );
}

/* ── P1 · El stand de Teo (concreto, problema antes) ─────────────────── */
function P1Stand({ listo }) {
  const q = Q("po1-q1");
  const [op1, setOp] = useState(null);
  const pizarra = useRef(null);
  const fase = useFases(3, Boolean(op1), 1600);
  /* Primero se lee la devolución; luego sube la pizarra y corre el dibujo. */
  useEffect(() => {
    if (!op1) return undefined;
    const tt = setTimeout(() => pizarra.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? 1500 : 30);
    return () => clearTimeout(tt);
  }, [op1]);
  useEffect(() => {
    if (!fase || fase >= 3) return undefined;
    const tt = setTimeout(() => pizarra.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 80);
    return () => clearTimeout(tt);
  }, [fase]);
  const fin = fase >= 3;
  useEffect(() => { if (fin) { const tt = setTimeout(listo, 1800); return () => clearTimeout(tt); } return undefined; }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps
  const rotulo = ["El stand: 3x de ancho y 2x de fondo", "Cada lado se parte en tramos de x metros", "Cada cuadrado mide x por x: x²", "El área del stand"][fase];
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza el evento de la oficina" />
        <p className="pc-globo">Aún no lo vimos: predice.</p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={[`${cte(6)}\\htmlClass{t-cuad}{x^2}`, `${cte(5)}\\htmlClass{t-cuad}{x^2}`, `${cte(6)}\\htmlClass{t-lin}{x}`, `${cte(5)}\\htmlClass{t-lin}{x}`]} onElegir={(o) => setOp((e) => e || o)} />
      <div className="pc-pizarra po1-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{rotulo}</span>
        <Stand fase={op1 ? Math.max(fase, 0) : 0} titulo={fin ? "El stand de 3x por 2x se parte en 6 cuadrados x²: área 6x²" : "Stand rectangular de 3x de ancho por 2x de fondo"} />
      </div>
      {fin && (
        <AlaVistaTras>
          <p className="pc-porque">Los números dicen <strong>cuántos tramos</strong>: 2 · 3 = 6 cuadrados. Las x dicen <strong>de qué tamaño</strong>: x · x = x². Por eso <span className="nr-sin-corte"><M t={`(${mono(3, 1)})(${mono(2, 1)}) = ${cte(6)}\\htmlClass{t-cuad}{x^2}`} /></span>.</p>
        </AlaVistaTras>
      )}
    </>
  );
}

/*
 * Producto de dos monomios desplegado en factores.
 *   0 los monomios          2x³ · 5x²
 *   1 desplegados           2 · x · x · x · 5 · x · x (cada monomio con su corchete)
 *   2 reordenados           los números viajan adelante: 2 · 5 · x · x · x · x · x
 *   3 multiplicados         10 · x x x x x, cada x con su número rosa
 *   4 plegado               baja «= 10x⁵»
 */
export function Producto({ a, b, fase, titulo }) {
  const caja = useRef(null);
  useViaje(caja, Math.min(fase, 3));
  const grupos = [a, b];
  const total = a.n + b.n;
  if (fase === 0) {
    return (
      <div className="ea6-cadena po1-cadena" ref={caja} role="img" aria-label={titulo}>
        <p className="ea6-fila">
          {grupos.map((g, i) => (
            <span key={i} className="ea6-par">
              {i > 0 && <span className="ea6-op" data-k={`o${i}`}>·</span>}
              <span className="ea6-pot" data-k={`g${i}`}><M t={mono(g.c, g.n)} /></span>
            </span>
          ))}
        </p>
      </div>
    );
  }
  let cuenta = 0;
  const x = (i, j, primero) => {
    cuenta += 1;
    return (
      <span key={`x${i}-${j}`} className="ea6-factor" data-k={`x${i}-${j}`} data-desde={`g${i}`}>
        {!primero && <span className="ea6-punto" aria-hidden="true">·</span>}
        <span className="ea6-base"><M t="\htmlClass{t-lin}{x}" /></span>
        {fase >= 3 && <small className="ea6-n t-fac" style={{ animationDelay: `${(cuenta - 1) * 140}ms` }}>{cuenta}</small>}
      </span>
    );
  };
  const coef = (i, primero) => (
    <span key={`c${i}`} className="ea6-factor po1-coef" data-k={`c${i}`} data-desde={`g${i}`}>
      {!primero && <span className="ea6-punto" aria-hidden="true">·</span>}
      <span className="ea6-base"><M t={cte(grupos[i].c)} /></span>
    </span>
  );
  const prod = a.c * b.c;
  let filas;
  if (fase === 1) {
    filas = grupos.map((g, i) => (
      <span key={i} className="ea6-grupo">
        <span className="ea6-grupo-fila">{coef(i, i === 0)}{Array.from({ length: g.n }, (_, j) => x(i, j, false))}</span>
        <span className="ea6-corchete po1-corchete" aria-hidden="true"><M t={mono(g.c, g.n)} /></span>
      </span>
    ));
  } else if (fase === 2) {
    filas = [coef(0, true), coef(1, false), ...grupos.flatMap((g, i) => Array.from({ length: g.n }, (_, j) => x(i, j, false)))];
  } else {
    filas = [
      <span key="p" className="ea6-factor po1-coef po1-prod" data-k="p" data-desde="c0"><span className="ea6-base"><M t={cte(prod < 0 ? `-${-prod}` : prod)} /></span></span>,
      ...grupos.flatMap((g, i) => Array.from({ length: g.n }, (_, j) => x(i, j, false))),
    ];
  }
  return (
    <div className="ea6-cadena po1-cadena" ref={caja} role="img" aria-label={titulo}>
      <p className="ea6-fila ea6-factores">{filas}</p>
      {fase === 2 && <small className="po1-nota">Los números adelante, las x atrás</small>}
      {fase >= 4 && (
        <p className="ea6-res" aria-live="polite">
          <M t={`= ${mono(prod, total)}`} />
          <small>{a.c} · {b.c} = {prod} y {a.n} + {b.n} = {total} factores x</small>
        </p>
      )}
    </div>
  );
}

/* ── P2 · 2x³ · 5x² (predice y revela de E-P1) ───────────────────────── */
const P2_PRUEBA = [
  { tex: mono(10, 5), v: 320 },
  { tex: mono(7, 5), v: 224 },
  { tex: mono(10, 6), v: 640 },
  { tex: mono(7, 6), v: 448 },
];
const ROTULO_P2 = ["Los dos monomios", "Cada monomio se despliega en sus factores", "Todo es multiplicación: los números viajan adelante", "2 · 5 = 10; se cuentan las x", "Se vuelve a plegar en un monomio"];
function P2Despliega({ listo }) {
  const q = Q("po1-q2");
  const [op2, setOp] = useState(null);
  const pizarra = useRef(null);
  const [corre, setCorre] = useState(false);
  const fase = useFases(4, corre, 1500);
  useEffect(() => {
    if (!op2) return undefined;
    const t1 = setTimeout(() => pizarra.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? 1600 : 30);
    const t2 = setTimeout(() => setCorre(true), suave() ? 2300 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [op2]);
  useEffect(() => {
    if (!fase || fase >= 4) return undefined;
    const tt = setTimeout(() => pizarra.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 80);
    return () => clearTimeout(tt);
  }, [fase]);
  const fin = fase >= 4;
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={[mono(7, 5), mono(10, 5), mono(10, 6), mono(7, 6)]} onElegir={(o) => setOp((e) => e || o)} />
      <div className="pc-pizarra ea6-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{ROTULO_P2[fase]}</span>
        <Producto a={{ c: 2, n: 3 }} b={{ c: 5, n: 2 }} fase={fase} titulo={fin ? "2x³ · 5x² = 10x⁵" : "2x³ · 5x² desplegado en factores"} />
      </div>
      {fin && (
        <AlaVistaTras>
          <div className="pc-pizarra ea-prueba ea6-prueba">
            <span className="pc-rotulo">Prueba con <span className="ea-simb"><M t="x = 2" /></span></span>
            <div className="ea-prueba-fila" data-base="1"><span><M t={`${mono(2, 3)} \\cdot ${mono(5, 2)}`} /></span><strong><M t="16 \cdot 20" /></strong><small>320</small></div>
            {P2_PRUEBA.map((fl) => (
              <div key={fl.tex} className="ea-prueba-fila" data-igual={fl.v === 320 ? "1" : "0"}>
                <span><M t={fl.tex} /></span><strong>{fl.v}</strong>
                <small>{fl.v === 320 ? "coincide" : "✗ distinto"}</small>
              </div>
            ))}
          </div>
          <p className="pc-porque">Los coeficientes <strong>se multiplican</strong>: 2 · 5 = 10. Las x se cuentan, como en A6: 3 + 2 = 5. Ni se suman los números ni se multiplican los exponentes.</p>
          <FinTras ms={1600} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}
/* Trae el cierre a la vista cuando el último paso de la animación ya terminó (verificador, 1.ª ronda:
   el desplazamiento de la pizarra cortaba el de AlaVista y el porqué quedaba bajo la barra fija). */
function AlaVistaTras({ children, ms = 700 }) {
  const ref = useRef(null);
  useEffect(() => {
    const tt = setTimeout(() => ref.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), suave() ? ms : 40);
    return () => clearTimeout(tt);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <div ref={ref} className="nr-banda nr-cierre" style={{ scrollMarginBottom: 96 }}>{children}</div>;
}
function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ── P3 · Ejemplo completo con signos: (−4x⁵)(3x) ────────────────────── */
const PASOS_P3 = [
  { lectura: "menos 4 x a la 5, por 3 x",
    partes: [t("pa", `(${mono("-4", 5)})`), t("pb", `(${mono(3, 1)})`)],
    porque: "Dos monomios: cada uno es un coeficiente por una potencia de x." },
  { lectura: "menos 4 por 3, por x a la 5 por x",
    partes: [t("c", `(${cte("-4")} \\cdot ${cte(3)})`, { desde: "pa" }), t("x", `(${xs(5)} \\cdot ${xs(1)})`, { desde: "pb" })],
    porque: "Los números se juntan por un lado y las x por otro.",
    pregunta: Q("po1-q3") },
  { lectura: "menos 12 x a la 6",
    partes: [t("r", mono("-12", 6), { desde: "c" })],
    porque: "−4 · 3 = −12: signos distintos dan negativo. Y x⁵ · x = x⁵ · x¹ = x⁶: la x sola trae un factor." },
];
function P3Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto: multiplicar dos monomios con signo.</p>
      <PasoAPaso pasos={PASOS_P3} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Siempre los mismos dos pasos: <strong>reordenar</strong> (números con números, x con x) y <strong>operar</strong> cada grupo: multiplicar los coeficientes con su signo y sumar los exponentes.</p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P4 · Falta el último paso: (6x²)(−x⁴) ───────────────────────────── */
const TECLAS_MONO = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const P4_RES = {
  respuesta: "-6x^6", pideFactorizada: false,
  sinOperar: "\\*|x.*x|\\(",
  mensajeSinOperar: "Es el mismo producto, pero aún queda algo por operar. Déjalo como un número por una sola potencia de x.",
  alAcertar: "Eso: 6 · (−1) = −6 y x² · x⁴ = x⁶, porque 2 + 4 = 6.",
  errores: [
    { expresion: "-6x^8", codigo: "E-P1", mensaje: "Se multiplicaron los exponentes, 2 · 4. Las x se cuentan: 2 factores más 4 factores son 6." },
    { expresion: "6x^6", codigo: "E-P1s", mensaje: "Falta el signo: el coeficiente de −x⁴ es −1, y 6 · (−1) = −6." },
    { expresion: "5x^6", codigo: "E-P1c", mensaje: "Se sumaron los coeficientes, 6 + (−1). Los coeficientes se multiplican: 6 · (−1) = −6." },
    { expresion: "-6x^2", codigo: "E-P1d", mensaje: "Te quedaste con x²: x² · x⁴ junta 2 + 4 factores, x⁶." },
  ],
};
const PASOS_P4 = [
  { lectura: "6 x al cuadrado, por menos x a la 4",
    partes: [t("pa", `(${mono(6, 2)})`), t("pb", `(-${xs(4)})`)],
    porque: "Ojo con −x⁴: su coeficiente no se ve, pero es −1. El último paso te toca." },
  { lectura: "6 por menos 1, por x al cuadrado por x a la 4",
    partes: [t("c", `(${cte(6)} \\cdot (${cte("-1")}))`, { desde: "pa" }), t("x", `(${xs(2)} \\cdot ${xs(4)})`, { desde: "pb" })],
    porque: "Se reordena: números con números, x con x. −x⁴ es −1 · x⁴." },
  { lectura: "menos 6 x a la 6",
    partes: [t("r", mono("-6", 6), { desde: "c" })],
    hueco: { q: Q("po1-q4"), teclas: TECLAS_MONO, placeholder: "Escribe aquí", ejercicio: P4_RES },
    porque: "6 · (−1) = −6 y x² · x⁴ = x⁶." },
];
function P4UnPaso({ listo }) {
  return (
    <div className="nr-n9-pasos po1-pasos">
      <p className="pc-contexto">Ejemplo resuelto con un paso que te toca a ti.</p>
      <PasoAPaso pasos={PASOS_P4} onFin={listo} />
    </div>
  );
}

/* ── P5 · Tú solo: (−2x³)(−7x⁴) + la ficha ───────────────────────────── */
const P5_RES = {
  respuesta: "14x^7", pideFactorizada: false,
  sinOperar: "\\*|x.*x|\\(",
  mensajeSinOperar: "Es el mismo producto, pero aún queda algo por operar. Déjalo como un número por una sola potencia de x.",
  alAcertar: "Eso: (−2) · (−7) = 14, con signos iguales positivo, y x³ · x⁴ = x⁷, porque 3 + 4 = 7.",
  errores: [
    { expresion: "14x^12", codigo: "E-P1", mensaje: "Se multiplicaron los exponentes, 3 · 4. Las x se cuentan: 3 factores más 4 factores son 7." },
    { expresion: "-14x^7", codigo: "E-P1s", mensaje: "Revisa el signo: dos negativos multiplicados dan positivo. (−2) · (−7) = 14." },
    { expresion: "-9x^7", codigo: "E-P1c", mensaje: "Se sumaron los coeficientes, −2 + (−7). Los coeficientes se multiplican: (−2) · (−7) = 14." },
    { expresion: "14x^3", codigo: "E-P1d", mensaje: "x³ · x⁴ no es x³: se cuentan 3 + 4 = 7 factores x." },
  ],
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · producto de monomios</span>
        <p className="ea-linea ea-grande"><M t={`(${mono("-2", 3)})(${mono("-7", 4)})`} /></p>
      </div>
      <EntradaMate q={Q("po1-q5")} datos={false} etiqueta="Un solo monomio" placeholder="Escribe aquí" teclas={TECLAS_MONO} ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Multiplicación de monomios" boton="Ver la ficha: multiplicación de monomios"
            definicion={<>Para multiplicar monomios se <strong>multiplican los coeficientes</strong> (con su signo) y se <strong>suman los exponentes</strong> de las potencias de igual base: <span className="nr-sin-corte"><M t="(a x^m)(b x^n) = ab\, x^{m+n}" /></span>. Funciona porque todo es una sola multiplicación: los factores se pueden reordenar.</>}
            ejemplos={[
              { tex: "(3x)(4x) = 12x^2", nota: "3 · 4 = 12 y x · x = x²." },
              { tex: "(-5x^2)(2x^3) = -10x^5", nota: "Signos distintos: negativo; 2 + 3 = 5." },
              { tex: "(x^4)(-3x) = -3x^5", nota: "x⁴ tiene coeficiente 1 y x es x¹." },
            ]}
            contraejemplos={[
              { tex: "(2x^4)(3x^2)", nota: "No da 6x⁸: los exponentes se suman, no se multiplican." },
              { tex: "(2x^4)(3x^2)", nota: "No da 5x⁶: los coeficientes se multiplican, no se suman." },
              { tex: "3x^2 + 4x^3", nota: "Es una suma, no un producto: no se junta en un monomio." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const P1 = {
  id: "pc-po-a01-producto-monomios",
  etiqueta: "precalculo/producto-monomios",
  titulo: "Multiplicación de monomios",
  pantallas: [
    { C: P1Stand, titulo: "¿Cuánta área tiene el stand?" },
    { C: P2Despliega, titulo: "Números con números" },
    { C: P3Ejemplo, titulo: "Un ejemplo con signos" },
    { C: P4UnPaso, titulo: "El último paso te toca" },
    { C: P5Solo, titulo: "Ahora multiplicas tú" },
  ],
};

export default function P1Monomios(props) {
  return <Aprender rotulo="Operaciones con polinomios · P1" titulo={P1.titulo} etiqueta={P1.etiqueta} pantallas={P1.pantallas} {...props} />;
}
