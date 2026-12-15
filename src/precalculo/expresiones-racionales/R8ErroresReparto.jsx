import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Autoexplicacion, Enunciado, Ficha, M, Q, Stepper, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { EntradaFraccion, PrediccionVista, revisarFraccion } from "./R3Multiplicar.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "../polinomios/polinomios.css";
import "./expresiones-racionales.css";

/*
 * R8 · Errores de reparto   concepto: precalculo/errores-racionales
 *   id: pc-fr-a08-errores-reparto
 * Plan: temas/precalculo/expresiones-racionales/plan.md (R8). Subtema: suma-resta (sesión 22).
 * Bases: R7 (sumar con distinto denominador) y T1 N9 (sumar fracciones con números).
 * Idea: en una fracción, la suma de ARRIBA se reparte ((a + b)/c = a/c + b/c: es igual denominador al revés);
 *   la de ABAJO no: 1/x + 1/y ≠ 1/(x + y) (E-R6) y a/(b + c) ≠ a/b + a/c (E-R7).
 * Lo que confunde (plan): repartir el denominador como si fuera la distributiva.
 * Formato (plan): PREDICE Y REVELA con números; luego el «¿igual o distinto?» de Gen (h08).
 *   P1 predice (E-R6): Teo usa el atajo 1/x + 1/y = 1/(x + y); con x = 3, y = 6, ¿cuánto vale 1/x + 1/y?
 *      (1/9 el atajo, 1/2, 2/9 = E-R5, 1/18) → barras a escala: el atajo da 1/9, menos que 1/3 sola.
 *   P2 simulador: x y y de 1 a 9; las dos barras y las dos cuentas en vivo; la tarea es buscar una pareja
 *      donde den lo mismo (no existe). Tras tres parejas, autoexplicación fr8-q2 (¿por qué nunca?) con los
 *      dos errores reales de quien prueba poco (con x = y sí sirve; con números grandes se igualan).
 *   P3 predice (E-R7 frente al reparto bueno): Teo reparte 12/(x + 2) = 12/x + 12/2 y Sofía
 *      (x + 2)/12 = x/12 + 2/12; ¿quién reparte bien? → con x = 4, el de Teo da 2 contra 9 y el de Sofía
 *      1/2 contra 1/2; la regla: arriba se reparte, abajo no.
 *   P4 tú solo: 1/x + 1/5 como una sola fracción = (x + 5)/(5x); el revisor nombra E-R6 y E-R5. Ficha.
 * Colores (plan §6): numerador cian, denominador ámbar. Las barras son las de R7 (el mismo «avance» relleno
 *   y rayado); el atajo de Teo va en tinta punteada (no es un error del estudiante). Coral solo para el
 *   error del estudiante.
 * Mascota: Teo, el zorro que organiza la cumbre (P1; es quien trae los «atajos», como en h08 de Gen).
 * Números distintos del Hacer h08 de Gen (x = 2, y = 3 y x = y = 1; 6/(x + y), (x + y)/5, (x + 3)/3) y de
 *   R1–R7 (el contraejemplo 1/x + 1/3 de la ficha de R7).
 * Respaldo: predice y revela con conflicto cognitivo (refutación: Durkin y Rittle-Johnson, 2012; Vosniadou,
 *   1994, cambio conceptual); un contraejemplo basta para tumbar una igualdad; simulación para explorar
 *   (de Jong y van Joolingen, 1998) con tarea concreta; autoexplicación con menú (Aleven y Koedinger, 2002).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.4 («Evitar errores comunes»: (a + b)/c =
 *   a/c + b/c sí; a/(b + c) ≠ a/b + a/c y 1/a + 1/b ≠ 1/(a + b)); sílabo FIGO201I, sesión 22.
 */

const num = (s) => `\\htmlClass{t-lin}{${s}}`;
const den = (s) => `\\htmlClass{t-cte}{${s}}`;
const fr = (a, b) => `\\dfrac{${num(a)}}{${den(b)}}`;
const mcd = (a, b) => (b ? mcd(b, a % b) : a);
const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;

function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* Fracción reducida [n, d] de n/d. */
const reducir = (n, d) => { const g = mcd(n, d); return [n / g, d / g]; };
const frTex = ([n, d]) => (d === 1 ? num(String(n)) : fr(String(n), String(d)));

/*
 * Barras a escala (mismas clases que R7): la de la suma va en dos tramos (1/x relleno, 1/y rayado) y la del
 * atajo, en tinta punteada. La guía marca dónde termina 1/x sola, para comparar. `escala` = px por unidad.
 */
function BarrasSuma({ x, y, escala, rotulos = true, id = "fr8" }) {
  const X0 = 16, alto = 56;
  const ax = escala / x, ay = escala / y, at = escala / (x + y);
  const filas = [
    { k: "suma", rot: "1/x + 1/y", val: ((r) => (r[1] === 1 ? String(r[0]) : r.join("/")))(reducir(x + y, x * y)) },
    { k: "teo", rot: "Atajo de Teo", val: `1/${x + y}` },
  ];
  const H = filas.length * alto + 8;
  return (
    <svg className="fr7-barras" viewBox={`0 0 320 ${H}`} role="img"
      aria-label={`Con x igual a ${x} y y igual a ${y}: la suma 1/x + 1/y da ${reducir(x + y, x * y).join(" sobre ")}; el atajo de Teo da 1 sobre ${x + y}, menos que 1/x sola.`}>
      <defs>
        <pattern id={`${id}-rayas`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" className="fr7-svg-beto-fondo" />
          <line x1="0" y1="0" x2="0" y2="7" className="fr7-svg-raya" />
        </pattern>
      </defs>
      {filas.map((fi, i) => {
        const yy = i * alto + 26;
        return (
          <g key={fi.k} className="fr7-fila-svg" style={{ animationDelay: `${i * 420}ms` }}>
            {rotulos && <text x={X0} y={yy - 7} className="fr7-svg-rot">{fi.k === "teo" ? fi.rot : "La suma"}</text>}
            <text x={X0 + 288} y={yy - 7} textAnchor="end" className="fr7-svg-val">{fi.val}</text>
            <rect x={X0} y={yy} width={288} height="20" rx="4" className="fr7-svg-doc" />
            {fi.k === "suma" && (
              <>
                <rect x={X0} y={yy} width={Math.min(ax, 288)} height="20" rx="4" className="fr7-svg-ana" />
                <rect x={X0 + ax} y={yy} width={Math.max(0, Math.min(ay, 288 - ax))} height="20" rx="4" fill={`url(#${id}-rayas)`} className="fr7-svg-beto" />
              </>
            )}
            {fi.k === "teo" && <rect x={X0} y={yy} width={at} height="20" rx="4" className="fr7-svg-teo" />}
          </g>
        );
      })}
      <line x1={X0 + ax} x2={X0 + ax} y1={alto + 22} y2={alto + 50} className="fr7-svg-guia" />
    </svg>
  );
}

function LeyendaBarras() {
  return (
    <p className="fr-leyenda fr8-ley">
      <span className="fr8-ley-x" aria-hidden="true" /> 1/x · <span className="fr8-ley-y" aria-hidden="true" /> 1/y · <span className="fr8-ley-teo" aria-hidden="true" /> atajo · <span className="fr8-ley-guia" aria-hidden="true" /> fin de 1/x
    </p>
  );
}

/* ── P1 · El atajo de Teo (predice y revela, E-R6) ──────────────────────── */
function P1Atajo({ listo }) {
  const q = Q("fr8-q1");
  const [op, setOp] = useState(null);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza la cumbre de la oficina" />
        <p className="pc-globo">En la cumbre oí un atajo para sumar fracciones. ¡Ahorra un montón de cuentas!</p>
      </div>
      <div className="pc-pizarra fr3-teo">
        <span className="pc-rotulo">El atajo de Teo</span>
        <p className="fr3-linea"><M t={`${fr("1", "x")} + ${fr("1", "y")} = ${fr("1", "x + y")}`} /></p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(e) => setOp((v) => v || e)} />
      {op && (
        <AlaVistaTras ms={1500}>
          <div className="pc-pizarra fr4-revela">
            <span className="pc-rotulo">La prueba</span>
            <BarrasSuma x={3} y={6} escala={288} id="fr8-p1" />
            <LeyendaBarras />
            <p className="fr3-linea fr3-chica"><M t={`${fr("1", "3")} + ${fr("1", "6")} = ${fr("2", "6")} + ${fr("1", "6")} = ${fr("1", "2")}`} /></p>
            <p className="fr3-linea fr3-chica"><span className="fr4-quien">Teo</span> <M t={`${fr("1", "3 + 6")} = ${fr("1", "9")}`} /></p>
          </div>
          <AlaVistaTras ms={2400}>
            <p className="pc-porque">{pegar("El atajo da 1/9: menos que 1/3 sola. Sumarle 1/6 a algo no puede achicarlo. El atajo de Teo falla.")}</p>
            <FinTras ms={1600} listo={listo} />
          </AlaVistaTras>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Simulador: ¿hay alguna pareja donde sí dé? ─────────────────────── */
const META = 3;
function P2Busca({ listo }) {
  const [x, setX] = useState(2);
  const [y, setY] = useState(5);
  const [probadas, setProbadas] = useState([]);
  const [bien, setBien] = useState(false);
  const anotar = (a, b) => setProbadas((p) => (p.includes(`${a},${b}`) ? p : [...p, `${a},${b}`]));
  const moverX = (v) => { setX(v); anotar(v, y); };
  const moverY = (v) => { setY(v); anotar(x, v); };
  const listas = probadas.length >= META;
  const suma = reducir(x + y, x * y);
  return (
    <>
      <div className="pc-pizarra fr8-sim">
        <span className="pc-rotulo">Simulador</span>
        <p className="fr-tarea">{pegar("Busca una pareja con la que 1/x + 1/y y el atajo 1/(x + y) den lo mismo. Prueba al menos tres. Se responde con los botones.")}</p>
        <div className="fr8-cuentas" aria-live="polite">
          <p className="fr3-linea fr3-chica"><M t={`${fr("1", String(x))} + ${fr("1", String(y))} = ${frTex(suma)}`} /></p>
          <p className="fr3-linea fr3-chica"><span className="fr4-quien">Teo</span> <M t={`${fr("1", `${x} + ${y}`)} = ${fr("1", String(x + y))}`} /></p>
          <p className="fr8-veredicto"><span aria-hidden="true">≠</span> No dan lo mismo</p>
        </div>
        <div className="fr8-controles">
          <Stepper etiqueta="Valor de x" nombre="x" valor={x} min={1} max={9} onCambio={moverX} />
          <Stepper etiqueta="Valor de y" nombre="y" valor={y} min={1} max={9} onCambio={moverY} />
        </div>
        <BarrasSuma x={x} y={y} escala={144} id="fr8-p2" />
        <LeyendaBarras />
        <p className="fr8-contador">Parejas probadas: {Math.min(probadas.length, META)} de {META}</p>
      </div>
      {listas && (
        <AlaVista bloque="start">
          <Autoexplicacion q={Q("fr8-q2")} onBien={() => setBien(true)} />
        </AlaVista>
      )}
      {bien && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque">{pegar("Por eso un atajo se tumba con un solo par que falle. Para sumar 1/x + 1/y se usa el común xy: (y + x)/(xy). Con 3 y 6, 9/18 = 1/2.")}</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · ¿Quién reparte bien? (E-R7 frente al reparto de arriba) ───────── */
function P3Reparto({ listo }) {
  const q = Q("fr8-q3");
  const [op, setOp] = useState(null);
  return (
    <>
      <div className="pc-pizarra fr3-teo">
        <span className="pc-rotulo">Dos repartos</span>
        <p className="fr3-linea fr3-chica"><span className="fr4-quien">Teo</span> <M t={`${fr("12", "x + 2")} = ${fr("12", "x")} + ${fr("12", "2")}`} /></p>
        <p className="fr3-linea fr3-chica"><span className="fr4-quien">Sofía</span> <M t={`${fr("x + 2", "12")} = ${fr("x", "12")} + ${fr("2", "12")}`} /></p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(e) => setOp((v) => v || e)} />
      {op && (
        <AlaVistaTras ms={1500}>
          <div className="pc-pizarra fr4-revela">
            <span className="pc-rotulo">La prueba</span>
            <div className="fr8-caso">
              <span className="fr4-quien">Teo</span>
              <p className="fr3-linea fr3-chica"><M t={`${fr("12", "4 + 2")} = 2`} /></p>
              <p className="fr3-linea fr3-chica"><M t={`${fr("12", "4")} + ${fr("12", "2")} = 3 + 6 = 9`} /></p>
              <p className="fr8-marca" data-tipo="no"><span aria-hidden="true">≠</span> 2 y 9: distinto</p>
            </div>
            <div className="fr8-caso">
              <span className="fr4-quien">Sofía</span>
              <p className="fr3-linea fr3-chica"><M t={`${fr("4 + 2", "12")} = ${fr("6", "12")}`} /></p>
              <p className="fr3-linea fr3-chica"><M t={`${fr("4", "12")} + ${fr("2", "12")} = ${fr("6", "12")}`} /></p>
              <p className="fr8-marca" data-tipo="si"><span aria-hidden="true">=</span> 6/12 y 6/12: igual</p>
            </div>
          </div>
          <AlaVistaTras ms={2400}>
            <div className="pc-pizarra fr8-regla">
              <span className="pc-rotulo">La suma de arriba se reparte</span>
              <p className="fr3-linea fr3-chica"><M t={`\\dfrac{${num("a + b")}}{${den("c")}} = ${fr("a", "c")} + ${fr("b", "c")}`} /></p>
              <span className="pc-rotulo">La suma de abajo, nunca</span>
              <p className="fr3-linea fr3-chica"><M t={`${fr("a", "b + c")} \\neq ${fr("a", "b")} + ${fr("a", "c")}`} /></p>
            </div>
            <p className="pc-porque">{pegar("Lo de Sofía es igual denominador al revés: x/12 + 2/12 = (x + 2)/12. Abajo no hay regla así: 12 repartido entre 6 no es 12 entre 4 más 12 entre 2.")}</p>
            <FinTras ms={1600} listo={listo} />
          </AlaVistaTras>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo: 1/x + 1/5 como una sola fracción ──────────────────────── */
const REV_P4 = {
  bien: { num: "x+5", den: "5x" },
  tipicos: [
    { num: "1", den: "x+5", texto: "Ese es el atajo de Teo. Con x = 5: 1/5 + 1/5 = 2/5, y el atajo da 1/10. El común es 5x." },
    { num: "2", den: "x+5", texto: "Sumaste arriba con arriba y abajo con abajo. El común es 5x: a 1/x le falta 5 y a 1/5 le falta x." },
    { num: "2", den: "5x", texto: "Abajo va 5x, bien. Arriba, cada 1 va por lo que le falta a su fracción: 5 y x. Queda 5 + x." },
    { num: "1", den: "5x", texto: "Abajo va 5x, bien. Arriba se suman los dos numeradores ya completados: 5 + x." },
  ],
  mensajes: {
    bien: "Eso: común 5x; 1/x pasa a 5/(5x) y 1/5 a x/(5x). Arriba queda x + 5.",
    otro: "No da lo mismo. El común es 5x: completa cada fracción arriba y abajo y suma arriba.",
  },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!bien) return undefined;
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 900);
    return () => clearTimeout(t);
  }, [bien]);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Tú solo · una sola fracción</span>
        <p className="fr3-linea"><M t={`${fr("1", "x")} + ${fr("1", "5")}`} /></p>
      </div>
      <EntradaFraccion q={Q("fr8-q4")} idBase="fr8-p4" revisar={(v) => revisarFraccion(v, REV_P4)} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <div ref={ref} style={{ scrollMarginBottom: 96 }}>
          <div className="pc-pizarra fr3-lado">
            <span className="pc-rotulo">Con el común, sin atajo</span>
            <p className="fr3-linea fr3-chica"><M t={`${fr("1", "x")} + ${fr("1", "5")} = ${fr("5", "5x")} + ${fr("x", "5x")} = ${fr("x + 5", "5x")}`} /></p>
            <p className="fr-dominio fr3-chica"><M t="x \neq 0" /></p>
          </div>
          <Ficha titulo="Qué se reparte y qué no" boton="Ver la ficha: errores de reparto"
            definicion={<>En una fracción, la suma de <strong>arriba</strong> se reparte: es sumar con igual denominador al revés.
              <span className="nr-sin-corte po6-def-f"><M t={`\\dfrac{a + b}{c} = \\dfrac{a}{c} + \\dfrac{b}{c}`} /></span>
              La suma de <strong>abajo</strong> no se reparte, y dos fracciones no se suman juntando sus denominadores:
              <span className="nr-sin-corte po6-def-f"><M t={`\\dfrac{a}{b + c} \\neq \\dfrac{a}{b} + \\dfrac{a}{c}`} /></span>
              <span className="nr-sin-corte po6-def-f"><M t={`\\dfrac{1}{x} + \\dfrac{1}{y} \\neq \\dfrac{1}{x + y}`} /></span>
              Para sumar se usa el denominador común: 1/x + 1/y = (y + x)/(xy). Un solo número que no cumpla basta para tumbar una igualdad.</>}
            ejemplos={[
              { tex: "\\dfrac{x + 6}{3} = \\dfrac{x}{3} + 2", nota: "La suma está arriba: se reparte, y 6/3 = 2." },
              { tex: "\\dfrac{1}{x} + \\dfrac{1}{2x} = \\dfrac{3}{2x}", nota: "Común 2x: 2/(2x) + 1/(2x). x ≠ 0." },
            ]}
            contraejemplos={[
              { tex: "\\dfrac{10}{x + 5} \\neq \\dfrac{10}{x} + 2", nota: "La suma está abajo. Con x = 5: 10/10 = 1, y 10/5 + 2 = 4." },
              { tex: "\\dfrac{1}{x} + \\dfrac{1}{x} \\neq \\dfrac{1}{2x}", nota: "Son 2/x. Con x = 1: 1 + 1 = 2, no 1/2." },
            ]} />
        </div>
      )}
    </>
  );
}

export const R8 = {
  id: "pc-fr-a08-errores-reparto",
  etiqueta: "precalculo/errores-racionales",
  titulo: "Errores de reparto",
  pantallas: [
    { C: P1Atajo, titulo: "El atajo de Teo" },
    { C: P2Busca, titulo: "¿Hay alguna pareja?" },
    { C: P3Reparto, titulo: "Dos repartos" },
    { C: P4Solo, titulo: "Ahora sumas tú" },
  ],
};

export default function R8ErroresReparto(props) {
  return <Aprender rotulo="Fracciones algebraicas · R8" titulo={R8.titulo} etiqueta={R8.etiqueta} pantallas={R8.pantallas} {...props} />;
}
