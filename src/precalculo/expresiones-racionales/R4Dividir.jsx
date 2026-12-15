import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { texAHtml } from "../comun/Formula.jsx";
import { Autoexplicacion, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { EntradaFraccion, FraccionPasos, PrediccionVista, revisarFraccion } from "./R3Multiplicar.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "../polinomios/polinomios.css";
import "./expresiones-racionales.css";

/*
 * R4 · Dividir fracciones algebraicas   concepto: precalculo/division-racional   id: pc-fr-a04-dividir
 * Plan: temas/precalculo/expresiones-racionales/plan.md (R4). Subtema: multiplicacion-division (sesión 23).
 * Bases: R3 (multiplicar: factorizar todo y cancelar factores) y T1 N10 (dividir fracciones: «¿cuántas
 *   veces cabe?», el recíproco de la que divide).
 * Idea: dividir es multiplicar por el RECÍPROCO DEL DIVISOR (se voltea la segunda, nunca la primera);
 *   después todo es R3. Lo único nuevo en los valores prohibidos: también el que hace 0 al divisor.
 * Lo que confunde (plan, E-R3): voltear la primera fracción, o las dos.
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA, con el porqué («¿cuántas veces cabe?», como N10) y
 *   autoexplicación, en pantalla partida con la versión numérica:
 *   P1 predice y revela (E-R3): 3/4 de hora para charlas de 1/8; Teo voltea la primera, Sofía la
 *      segunda. ¿Qué cuenta da cuántas caben? → las charlas caen una tras otra en la barra: 6.
 *   P2 ejemplo completo en pantalla partida (5/6 ÷ 10/9 junto a la algebraica). La que divide va en
 *      violeta y SE VOLTEA moviéndose (su numerador baja y su denominador sube, regla 7). Autoexplicación
 *      (fr4-q2) en lo único nuevo: por qué x = 2 también queda prohibido.
 *   P3 ejemplo al que le falta el final: llega volteado y factorizado; el estudiante escribe lo que queda.
 *   P4 tú solo: todo el procedimiento, con E-R3 detectado por el revisor + ficha (Stewart §1.4).
 * Colores (plan §6): numerador cian, denominador ámbar, factor que se cancela rosa; la fracción que
 *   divide, violeta (4.º color del tema, solo en R4: deja ver adónde va cada piso al voltearla).
 *   Coral solo para el error del estudiante.
 * Mascota: Teo, el zorro que organiza la cumbre (P1). P2–P4 sin mascota (álgebra pura).
 * Números distintos de los Hacer de Gen (h04: (x+1)/x ÷ (x+1)/x², (x²−9)/(2x) ÷ (x+3)/(4x),
 *   6/(x−2) ÷ 3/(x²−4), x/(x+4) ÷ x²/(x+4)) y de R3.
 * Respaldo: predice y revela contra una intuición falsa (refutación: Kapur, 2008); comparación con el caso
 *   numérico en pantalla partida (Richland, Zur y Holyoak, 2007; Rittle-Johnson y Star, 2007); ejemplos
 *   que se retiran (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002);
 *   señalización con color (Mayer, 2009).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.4 («Multiplicación y división de
 *   expresiones racionales»: «para dividir, invertimos el divisor y multiplicamos»); sílabo FIGO201I,
 *   sesión 23. Cifras de la cumbre inventadas.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const num = (s) => `\\htmlClass{t-lin}{${s}}`;
const den = (s) => `\\htmlClass{t-cte}{${s}}`;
const vio = (s) => `\\htmlClass{t-cuad}{${s}}`;
const fac = (s) => `\\htmlClass{t-fac}{${s}}`;
const fr = (a, b) => `\\dfrac{${num(a)}}{${den(b)}}`;
const frV = (a, b) => `\\dfrac{${vio(a)}}{${vio(b)}}`;
const tac = (s) => `\\htmlClass{t-fac}{\\cancel{${s}}}`;

function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/*
 * Division: «primera ÷ la que divide», con la que divide en violeta. Con `volteada`, el ÷ pasa a · y la
 * que divide SE VOLTEA: su numerador baja y su denominador sube (transform, regla 7; Baseline). Con
 * movimiento reducido el cambio es inmediato. Exportado para R9 (fracciones complejas).
 */
export function Division({ primera, arriba, abajo, volteada, lectura }) {
  const sup = useRef(null);
  const inf = useRef(null);
  const [d, setD] = useState(0);
  useLayoutEffect(() => {
    if (sup.current && inf.current) setD(inf.current.offsetTop - sup.current.offsetTop);
  }, [arriba, abajo]);
  const mov = volteada ? d : 0;
  return (
    <div className="fr4-div" role="group" aria-label={lectura}>
      <span className="fr4-primera" dangerouslySetInnerHTML={{ __html: texAHtml(primera) }} />
      <span className="fr4-op" key={volteada ? "por" : "div"} aria-hidden="true">{volteada ? "·" : "÷"}</span>
      <span className="fr4-divisor" data-volteada={volteada ? "1" : undefined}>
        <span ref={sup} className="fr4-piso t-cuad" style={{ transform: `translateY(${mov}px)` }} dangerouslySetInnerHTML={{ __html: texAHtml(arriba) }} />
        <span className="fr4-raya" />
        <span ref={inf} className="fr4-piso t-cuad" style={{ transform: `translateY(${-mov}px)` }} dangerouslySetInnerHTML={{ __html: texAHtml(abajo) }} />
      </span>
    </div>
  );
}

/* Una parte de FraccionPasos: papel n (cian), d (ámbar), v (violeta: viene de la que divide), f (rosa). */
const pt = (k, tex, papel, extra = {}) => ({ k, tex, rol: { n: "lin", d: "cte", v: "cuad", f: "fac" }[papel], ...extra });
const sale = (k, tex, hacia) => pt(k, tex, "f", { tachar: true, hacia });
const por = (k) => ({ k, op: "·" });

/* ── P1 · ¿Cuál se voltea? (predice y revela, E-R3) ───────────────────────── */
const SEG = 37.5; /* 1/8 de hora en la barra de 300 */
function Charlas() {
  return (
    <svg className="fr4-barra" viewBox="0 0 320 132" role="img" aria-label="Barra de una hora partida en octavos. En los primeros tres cuartos caben 6 charlas de un octavo; en la hora entera cabrían 8.">
      <text x="10" y="20" className="fr4-svg-rot">3/4 de hora</text>
      <text x="310" y="20" textAnchor="end" className="fr4-svg-rot fr4-svg-tenue">1 hora</text>
      <rect x="10" y="30" width="300" height="48" rx="6" className="fr4-svg-hora" />
      <rect x="10" y="30" width="225" height="48" rx="6" className="fr4-svg-tres" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} className={i < 6 ? "fr4-charla" : "fr4-charla-fantasma"} style={{ animationDelay: `${i * 380}ms` }}>
          <rect x={10 + i * SEG + 3} y="35" width={SEG - 6} height="38" rx="4" />
          <text x={10 + i * SEG + SEG / 2} y="61" textAnchor="middle">{i + 1}</text>
        </g>
      ))}
      <text x="122" y="104" textAnchor="middle" className="fr4-svg-rot fr4-svg-cuenta">caben 6 charlas</text>
      <text x="272" y="104" textAnchor="middle" className="fr4-svg-rot fr4-svg-tenue">en 1 hora: 8</text>
      <text x="160" y="126" textAnchor="middle" className="fr4-svg-chica">cada charla: 1/8 de hora</text>
    </svg>
  );
}
function P1Cual({ listo }) {
  const q = Q("fr4-q1");
  const [op, setOp] = useState(null);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza la cumbre de la oficina" />
        <p className="pc-globo">Quedan 3/4 de hora y cada charla dura 1/8. ¿Cuántas caben?</p>
      </div>
      <div className="pc-pizarra fr3-teo">
        <span className="pc-rotulo">Las dos cuentas</span>
        <p className="fr3-linea fr3-chica"><span className="fr4-quien">Teo</span> <M t={`\\dfrac{4}{3} \\cdot \\dfrac{1}{8}`} /></p>
        <p className="fr3-linea fr3-chica"><span className="fr4-quien">Sofía</span> <M t={`\\dfrac{3}{4} \\cdot \\dfrac{8}{1}`} /></p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      {op && (
        <AlaVistaTras ms={1500}>
          <div className="pc-pizarra fr4-revela">
            <span className="pc-rotulo">Las charlas, una tras otra</span>
            <Charlas />
            <p className="fr3-linea fr3-chica"><span className="fr4-quien">Sofía</span> <M t={`\\dfrac{3}{4} \\cdot \\dfrac{8}{1} = \\dfrac{24}{4} = 6`} /></p>
            <p className="fr3-linea fr3-chica"><span className="fr4-quien">Teo</span> <M t={`\\dfrac{4}{3} \\cdot \\dfrac{1}{8} = \\dfrac{4}{24} = \\dfrac{1}{6}`} /></p>
          </div>
          <p className="pc-porque">{pegar("En 1 hora caben 8 charlas: eso dice el 8/1. En 3/4 de hora caben 3/4 de esas 8. Por eso se voltea la que divide, la segunda; la primera no se toca.")}</p>
          <FinTras ms={1800} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── Pasos: un paso a la vez; con `pregunta`, el botón espera la autoexplicación ──
 * Cada paso pinta una vista propia (`vista`, R6), una Division (`div`), una línea TeX (`tex`) o una
 * FraccionPasos (numP/denP). `numeros[i]` puede ser TeX o un nodo (R6: la misma tabla con números).
 * Exportado para R5–R9. */
export function Pasos({ pasos, numeros, onFin }) {
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(false);
  const boton = useRef(null);
  const p = pasos[i];
  const espera = Boolean(p.pregunta) && !ok;
  const ultimo = i === pasos.length - 1;
  useEffect(() => {
    if (espera) return undefined;
    const t = setTimeout(() => boton.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), i === 0 ? 400 : 900);
    return () => clearTimeout(t);
  }, [i, espera]);
  const preg = useRef(null);
  useEffect(() => {
    if (!p.pregunta) return undefined;
    const t = setTimeout(() => preg.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), 900);
    return () => clearTimeout(t);
  }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  const avanzar = () => {
    if (ultimo) { onFin?.(); return; }
    setOk(false);
    setI(i + 1);
  };
  return (
    <div className="fr3-pasos">
      <div className="pc-pizarra fr3-partida">
        {numeros && (
          <div className="fr3-lado fr3-lado-num">
            <span className="pc-rotulo">Con números</span>
            {typeof numeros[i] === "string"
              ? <p className="fr3-linea fr3-chica" aria-live="polite"><M t={numeros[i]} /></p>
              : numeros[i]}
          </div>
        )}
        <div className="fr3-lado">
          <span className="pc-rotulo"><span className="fr3-paso-n">{i + 1}</span> {p.titulo}</span>
          {p.vista
            ? p.vista
            : p.div
            ? <Division {...p.div} />
            : p.tex
            ? <p className="fr3-linea"><M t={p.tex} /></p>
            : <FraccionPasos numP={p.numP} denP={p.denP} resto={p.resto} lecturaNum={p.ln} lecturaDen={p.ld} />}
        </div>
      </div>
      <p className="pc-porque" key={`p${i}`}>{pegar(p.porque)}</p>
      {p.pregunta && (
        <div ref={preg} style={{ scrollMarginBottom: 96, scrollMarginTop: 12 }}>
          <Autoexplicacion key={`q${i}`} q={Q(p.pregunta)} datos={false} onBien={() => setTimeout(() => setOk(true), 1200)} />
        </div>
      )}
      <button ref={boton} type="button" className="pc-boton pc-a-la-vista" style={{ flex: "0 0 auto", scrollMarginBottom: 96 }} hidden={espera || (ultimo && !onFin)} onClick={avanzar}>
        {ultimo ? "Listo" : "Siguiente paso"}
      </button>
    </div>
  );
}

/* ── P2 · Ejemplo completo en pantalla partida ──────────────────────────── */
const DIV_P2 = { primera: fr("x^2 - 4", "x^2 + 3x"), arriba: "x - 2", abajo: "x + 3" };
const NUM_P2 = [
  `\\dfrac{5}{6} \\div ${frV("10", "9")}`,
  `\\dfrac{5}{6} \\cdot ${frV("9", "10")}`,
  `\\dfrac{5 \\cdot ${vio("9")}}{6 \\cdot ${vio("10")}}`,
  `\\dfrac{5 \\cdot ${vio("3 \\cdot 3")}}{2 \\cdot 3 \\cdot ${vio("2 \\cdot 5")}}`,
  `\\dfrac{${tac("5")} \\cdot ${tac("3")} \\cdot 3}{2 \\cdot ${tac("3")} \\cdot 2 \\cdot ${tac("5")}}`,
  `\\dfrac{3}{2 \\cdot 2} = \\dfrac{3}{4}`,
  `\\dfrac{3}{4}`,
];
const QUEDA_P2 = { numP: [pt("a2", "x + 2", "n")], denP: [pt("c1", "x", "d")], ln: "x más 2", ld: "x" };
const PASOS_P2 = [
  { titulo: "Lo que piden", div: { ...DIV_P2, lectura: "x al cuadrado menos 4 sobre x al cuadrado más 3 x, dividido entre x menos 2 sobre x más 3" },
    porque: "Dividir es preguntar cuántas veces cabe la segunda en la primera, como con las charlas. La segunda, en violeta, es la que divide." },
  { titulo: "Voltear la que divide", div: { ...DIV_P2, volteada: true, lectura: "x al cuadrado menos 4 sobre x al cuadrado más 3 x, por x más 3 sobre x menos 2" },
    porque: "Se multiplica por su recíproco: (x − 2) baja y (x + 3) sube. La primera no se toca." },
  { titulo: "Una sola raya",
    numP: [pt("A", "(x^2 - 4)", "n"), por("o1"), pt("B", "(x + 3)", "v")],
    denP: [pt("C", "(x^2 + 3x)", "d"), por("o2"), pt("D", "(x - 2)", "v")],
    ln: "x al cuadrado menos 4, por x más 3", ld: "x al cuadrado más 3 x, por x menos 2",
    porque: "Desde aquí es multiplicar: numerador por numerador y denominador por denominador, sin desarrollar." },
  { titulo: "Factorizar todo",
    numP: [pt("a1", "(x - 2)", "n", { desde: "A" }), pt("a2", "(x + 2)", "n", { desde: "A" }), pt("B", "(x + 3)", "v")],
    denP: [pt("c1", "x", "d", { desde: "C" }), pt("c2", "(x + 3)", "d", { desde: "C" }), pt("D", "(x - 2)", "v")],
    ln: "x menos 2, por x más 2, por x más 3", ld: "x, por x más 3, por x menos 2",
    porque: "x² − 4 es diferencia de cuadrados; x² + 3x tiene factor común x. Es lo que hacen los primos con los números." },
  { titulo: "Cancelar los factores comunes",
    numP: [sale("a1", "(x - 2)", "a2"), pt("a2", "(x + 2)", "n"), sale("B", "(x + 3)", "a2")],
    denP: [pt("c1", "x", "d"), sale("c2", "(x + 3)", "c1"), sale("D", "(x - 2)", "c1")],
    ln: "x menos 2 tachado, por x más 2, por x más 3 tachado", ld: "x, por x más 3 tachado, por x menos 2 tachado",
    porque: "(x − 2) y (x + 3) están arriba y abajo: cada pareja da 1." },
  { titulo: "Lo que queda", ...QUEDA_P2,
    porque: "Queda (x + 2)/x. Falta revisar qué valores de x quedan prohibidos.",
    pregunta: "fr4-q2" },
  { titulo: "Los valores prohibidos", ...QUEDA_P2, resto: "\\quad x \\neq 0,\\ -3,\\ 2",
    porque: "x ≠ 0 y −3 por los denominadores; x ≠ 2 por la que divide. Se anotan aunque esos factores ya se cancelaron." },
];

function P2Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo resuelto · los dos lados a la vez</span>
        <p className="fr3-linea fr3-chica"><M t={`\\dfrac{5}{6} \\div ${frV("10", "9")}`} /></p>
        <p className="fr3-linea"><M t={`${fr("x^2 - 4", "x^2 + 3x")} \\div ${frV("x - 2", "x + 3")}`} /></p>
        <p className="fr-leyenda-in fr3-ley"><span className="t-lin">numerador</span> · <span className="t-cte">denominador</span> · <span className="t-cuad nr-sin-corte">la que divide</span> · <span className="t-fac nr-sin-corte">factor común</span></p>
      </div>
      <Pasos pasos={PASOS_P2} numeros={NUM_P2} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Dividir fue <strong>un paso más</strong> que multiplicar: voltear la que divide. Lo demás es igual: factorizar, cancelar factores y multiplicar lo que queda.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Ejemplo al que le falta el final ─────────────────────────────── */
const DIV_P3 = { primera: fr("x^2 + 5x", "x - 4"), arriba: "x^2 - 25", abajo: "x - 4" };
const PASOS_P3 = [
  { titulo: "Lo que piden", div: { ...DIV_P3, volteada: false, lectura: "x al cuadrado más 5 x sobre x menos 4, dividido entre x al cuadrado menos 25 sobre x menos 4" },
    porque: "La segunda, en violeta, es la que divide: es la que se voltea." },
  { titulo: "Voltear la que divide", div: { ...DIV_P3, volteada: true, lectura: "x al cuadrado más 5 x sobre x menos 4, por x menos 4 sobre x al cuadrado menos 25" },
    porque: "(x² − 25) baja y (x − 4) sube. La primera queda igual." },
  { titulo: "Una sola raya y factorizar",
    numP: [pt("a1", "x", "n"), pt("a2", "(x + 5)", "n"), pt("B", "(x - 4)", "v")],
    denP: [pt("C", "(x - 4)", "d"), pt("d1", "(x - 5)", "v"), pt("d2", "(x + 5)", "v")],
    ln: "x, por x más 5, por x menos 4", ld: "x menos 4, por x menos 5, por x más 5",
    porque: "x² + 5x = x(x + 5), por factor común; x² − 25 = (x − 5)(x + 5), diferencia de cuadrados." },
];
const FIN_P3 = [
  { numP: [pt("a1", "x", "n"), sale("a2", "(x + 5)", "a1"), sale("B", "(x - 4)", "a1")],
    denP: [sale("C", "(x - 4)", "d1"), pt("d1", "(x - 5)", "v"), sale("d2", "(x + 5)", "d1")] },
  { numP: [pt("a1", "x", "n")], denP: [pt("d1", "x - 5", "d")], resto: "\\quad x \\neq 4,\\ 5,\\ -5" },
];
const REV_P3 = {
  bien: { num: "x", den: "x-5" },
  tipicos: [
    { num: "x", den: "x+5", texto: "(x + 5) está arriba y abajo: se cancela. Abajo queda el otro factor de x² − 25, (x − 5)." },
    { num: "1", den: "x-5", texto: "La x de arriba no tiene pareja abajo: se queda en el numerador." },
    { num: "x-5", den: "x", texto: "Quedó volteada: la x viene del numerador y va arriba; (x − 5) va abajo." },
  ],
  mensajes: { bien: "Eso: se cancelan (x + 5) y (x − 4); queda x/(x − 5)." },
};
function P3Falta({ listo }) {
  const [listoPasos, setListoPasos] = useState(false);
  const [bien, setBien] = useState(false);
  const [fase, setFase] = useState(-1);
  const final = useRef(null);
  useEffect(() => {
    if (!bien) return undefined;
    const t0 = setTimeout(() => final.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), suave() ? 1400 : 30);
    const t1 = setTimeout(() => setFase(0), suave() ? 2200 : 60);
    const t2 = setTimeout(() => setFase(1), suave() ? 3600 : 90);
    return () => { clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
  }, [bien]);
  const f = fase >= 0 ? FIN_P3[fase] : PASOS_P3[2];
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo · te falta el final</span>
        <p className="fr3-linea"><M t={`${fr("x^2 + 5x", "x - 4")} \\div ${frV("x^2 - 25", "x - 4")}`} /></p>
      </div>
      {!listoPasos && <Pasos pasos={PASOS_P3} onFin={() => setListoPasos(true)} />}
      {listoPasos && (
        <>
          <div className="pc-pizarra fr3-lado" ref={final} style={{ scrollMarginTop: 12 }}>
            <span className="pc-rotulo">{fase < 0 ? "Ya volteado y factorizado" : fase === 0 ? "Se cancelan" : "Lo que queda"}</span>
            <FraccionPasos numP={f.numP} denP={f.denP} resto={f.resto} lecturaNum={fase === 1 ? "x" : "x, por x más 5, por x menos 4"} lecturaDen={fase === 1 ? "x menos 5" : "x menos 4, por x menos 5, por x más 5"} />
          </div>
          <AlaVista>
            <EntradaFraccion q={Q("fr4-q3")} idBase="fr4-p3" revisar={(v) => revisarFraccion(v, REV_P3)} onBien={() => setBien(true)} />
          </AlaVista>
        </>
      )}
      {fase === 1 && (
        <AlaVistaTras ms={1200}>
          <p className="pc-porque">{pegar("x ≠ 4 por los denominadores. x ≠ 5 y x ≠ −5 porque ahí x² − 25 vale 0: la que divide valdría 0, y entre 0 no se divide.")}</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo ─────────────────────────────────────────────────────── */
const REV_P4 = {
  bien: { num: "4", den: "x+7" },
  tipicos: [
    { num: "x+7", den: "4", texto: "Quedó volteada: volteaste la primera. Se voltea la que divide, la segunda: (x − 7)/(x + 3)." },
    { num: "4(x+3)^2", den: "(x-7)^2(x+7)", texto: "Multiplicaste sin voltear. Dividir es multiplicar por el recíproco de la segunda: (x − 7)/(x + 3)." },
    { num: "4", den: "x-7", texto: "(x − 7) está arriba y abajo y se cancela: abajo queda (x + 7)." },
    { num: "1", den: "x+7", texto: "4x + 12 = 4(x + 3): (x + 3) se va, pero el 4 se queda arriba." },
  ],
  mensajes: { bien: "Eso: al voltear y factorizar, (x + 3) y (x − 7) quedan arriba y abajo, y se van. Queda 4/(x + 7)." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Tú solo · divide</span>
        <p className="fr3-linea"><M t={`${fr("4x + 12", "x^2 - 49")} \\div ${frV("x + 3", "x - 7")}`} /></p>
      </div>
      <EntradaFraccion q={Q("fr4-q4")} idBase="fr4-p4" revisar={(v) => revisarFraccion(v, REV_P4)} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra fr3-lado">
            <span className="pc-rotulo">Volteada y con los factores a la vista</span>
            <p className="fr3-linea fr3-chica"><M t={`\\dfrac{${num("4")}${tac("(x + 3)")}${tac("(x - 7)")}}{${tac("(x - 7)")}${den("(x + 7)")}${tac("(x + 3)")}} = ${fr("4", "x + 7")}`} /></p>
            <p className="fr-dominio fr3-chica"><M t="x \neq 7,\ -7,\ -3" /></p>
          </div>
          <Ficha titulo="Dividir fracciones algebraicas" boton="Ver la ficha: dividir"
            definicion={<>Para dividir expresiones racionales se multiplica por el <strong>recíproco del divisor</strong>:
              <span className="nr-sin-corte po6-def-f"><M t={`\\dfrac{A}{B} \\div \\dfrac{C}{D} = \\dfrac{A}{B} \\cdot \\dfrac{D}{C}`} /></span>
              Luego se factoriza todo y se cancelan los factores comunes. Quedan prohibidos los valores que anulan B, D <strong>y C</strong>.</>}
            ejemplos={[
              { tex: "\\dfrac{x}{3} \\div \\dfrac{x}{6} = \\dfrac{x}{3} \\cdot \\dfrac{6}{x} = 2", nota: "x ≠ 0: con x = 0 la que divide vale 0." },
              { tex: "\\dfrac{x+1}{x} \\div \\dfrac{2}{x} = \\dfrac{x+1}{2}", nota: "La x de abajo se cancela al voltear 2/x. x ≠ 0." },
            ]}
            contraejemplos={[
              { tex: "\\dfrac{x}{3} \\div \\dfrac{x}{6} \\neq \\dfrac{3}{x} \\cdot \\dfrac{x}{6}", nota: "Volteó la primera: daría 1/2, y la respuesta es 2." },
              { tex: "\\dfrac{x}{5} \\div \\dfrac{2}{x} \\neq \\dfrac{x}{5} \\cdot \\dfrac{2}{x}", nota: "Falta voltear: es x/5 · x/2 = x²/10." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const R4 = {
  id: "pc-fr-a04-dividir",
  etiqueta: "precalculo/division-racional",
  titulo: "Dividir fracciones algebraicas",
  pantallas: [
    { C: P1Cual, titulo: "¿Cuál se voltea?" },
    { C: P2Ejemplo, titulo: "Con números y con polinomios" },
    { C: P3Falta, titulo: "Te falta el final" },
    { C: P4Solo, titulo: "Ahora divides tú" },
  ],
};

export default function R4Dividir(props) {
  return <Aprender rotulo="Fracciones algebraicas · R4" titulo={R4.titulo} etiqueta={R4.etiqueta} pantallas={R4.pantallas} {...props} />;
}
