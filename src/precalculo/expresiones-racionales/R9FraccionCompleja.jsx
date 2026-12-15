import { useEffect, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { EntradaFraccion, PrediccionVista, revisarFraccion } from "./R3Multiplicar.jsx";
import { Division, Pasos } from "./R4Dividir.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "../polinomios/polinomios.css";
import "./expresiones-racionales.css";

/*
 * R9 · Fracciones complejas   concepto: precalculo/fraccion-compleja   id: pc-fr-a09-fraccion-compleja
 * Plan: temas/precalculo/expresiones-racionales/plan.md (R9). Subtema: multiplicacion-division (sesión 23).
 * Bases: R4 (dividir: se voltea la que divide) y R7 (común denominador: arriba y abajo por lo mismo).
 * Idea: una fracción compleja es una DIVISIÓN escrita en pisos: la raya gruesa es un ÷. Se simplifica de
 *   dos maneras que dan lo mismo: (1) juntar cada piso en una sola fracción y dividir (voltear el de
 *   abajo), o (2) multiplicar los dos pisos por el común de los denominadores pequeños (es multiplicar
 *   por 1, como en R7).
 * Lo que confunde (plan): perderse en los niveles (leer la raya gruesa como un producto) y cancelar entre
 *   pisos distintos (antes de voltear, dos denominadores pequeños no están «arriba y abajo»).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA con los dos métodos lado a lado; el estudiante elige:
 *   P1 predice y revela: 3/4 de hora en turnos de 1/2 hora; Teo escribe (3/4)/(1/2) y multiplica los
 *      pisos (3/8). ¿Cuánto vale? → la raya gruesa se vuelve ÷, el piso de abajo se voltea (Division de
 *      R4) y la barra muestra un turno y medio: 3/2.
 *   P2 método 1 completo (7 pasos) en pantalla partida con x = 3: (1 + 2/x)/(1 − 4/x²) → x/(x − 2);
 *      autoexplicación fr9-q2 al voltear: ¿por qué la x de abajo se simplifica con la x² de arriba?
 *   P3 método 2 completo sobre el MISMO ejercicio (4 pasos, con x = 3: todo por 9); autoexplicación
 *      fr9-q3: ¿por qué sigue valiendo lo mismo? Cierra: los dos métodos dan lo mismo.
 *   P4 falta el final: (x/2 − 2/x)/(x − 2); el estudiante ELIGE el método, lo ve hasta un paso del final
 *      y escribe (x + 2)/(2x).
 *   P5 tú solo: (1 − 3/x)/(x − 9/x) = 1/(x + 3), con el método que quiera, + ficha.
 * Colores (plan §6): numerador cian, denominador ámbar, el piso de abajo (la que divide) violeta como en
 *   R4, rosa = lo que se multiplica a los dos pisos o se cancela. Coral solo para el error del estudiante.
 * Palabras: «piso de arriba», «piso de abajo» y «raya gruesa», las mismas del Hacer h09 de Gen.
 * Mascota: Teo, el zorro que organiza la cumbre, solo en P1 (plan §6: en fracciones complejas, sin
 *   mascota en el álgebra).
 * Números distintos del Hacer h09 de Gen ((1 + 1/x)/(1 − 1/x), (1/x − 1/2)/(x − 2), (x − 4/x)/(1 + 2/x),
 *   (1/x + 1/(x + 1))/(1/(x(x + 1)))) y de R1–R8.
 * Respaldo: predice y revela contra una lectura falsa (refutación: Kapur, 2008); comparar dos métodos
 *   correctos lado a lado y elegir (Rittle-Johnson y Star, 2007; Star y Rittle-Johnson, 2008); pantalla
 *   partida con números (Richland, Zur y Holyoak, 2007); ejemplos que se retiran (Renkl y Atkinson, 2003);
 *   autoexplicación con menú (Aleven y Koedinger, 2002).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.4 («Fracciones compuestas»: «combinar los
 *   términos del numerador en una sola fracción y lo mismo con el denominador; luego invertir y
 *   multiplicar», o «multiplicar numerador y denominador por el MCD de todas las fracciones»). Sílabo
 *   FIGO201I, sesión 23. Cifras de la cumbre inventadas.
 */

const num = (s) => `\\htmlClass{t-lin}{${s}}`;
const den = (s) => `\\htmlClass{t-cte}{${s}}`;
const vio = (s) => `\\htmlClass{t-cuad}{${s}}`;
const fac = (s) => `\\htmlClass{t-fac}{${s}}`;
const fr = (a, b) => `\\dfrac{${num(a)}}{${den(b)}}`;
const tac = (s) => `\\htmlClass{t-fac}{\\cancel{${s}}}`;
/* La fracción compleja: piso de arriba cian, piso de abajo violeta (la que divide, como en R4). */
/* La raya gruesa: \\genfrac con 1.6 pt de grosor, en estilo display (KaTeX), para que se distinga de las
   rayas pequeñas. */
const G = (a, b) => `\\genfrac{}{}{1.6pt}{0}{${a}}{${b}}`;
const compleja = (arriba, abajo) => G(num(arriba), vio(abajo));

function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/* ── P1 · ¿Qué hace la raya gruesa? (predice y revela) ─────────────────── */
/* Barra de una hora = 288 (de x = 16 a 304): 3/4 de hora = 216; un turno de 1/2 hora = 144. En 3/4 cabe
   un turno entero y medio turno (72): 3/2. Medidas exactas (fidelidad, regla 10). */
const HORA = 288;
const X0 = 16;
function Turnos() {
  const t = HORA / 2;
  return (
    <svg className="fr4-barra" viewBox="0 0 320 136" role="img"
      aria-label="Barra de una hora. Los tres cuartos de hora alcanzan para un turno de media hora entero y medio turno más: un turno y medio.">
      <text x={X0} y="20" className="fr4-svg-rot">3/4 de hora</text>
      <text x={X0 + HORA} y="20" textAnchor="end" className="fr4-svg-rot fr4-svg-tenue">1 hora</text>
      <rect x={X0} y="30" width={HORA} height="48" rx="6" className="fr4-svg-hora" />
      <rect x={X0} y="30" width={(3 * HORA) / 4} height="48" rx="6" className="fr4-svg-tres" />
      <g className="fr4-charla" style={{ animationDelay: "0ms" }}>
        <rect x={X0 + 3} y="35" width={t - 6} height="38" rx="4" />
        <text x={X0 + t / 2} y="61" textAnchor="middle">1 turno</text>
      </g>
      <g className="fr4-charla-fantasma" style={{ animationDelay: "520ms" }}>
        <rect x={X0 + t + 3} y="35" width={t - 6} height="38" rx="4" />
      </g>
      <g className="fr4-charla" style={{ animationDelay: "900ms" }}>
        <rect x={X0 + t + 3} y="35" width={t / 2 - 3} height="38" rx="4" />
        <text x={X0 + t + t / 4} y="61" textAnchor="middle">½</text>
      </g>
      <text x={X0 + (3 * HORA) / 8} y="104" textAnchor="middle" className="fr4-svg-rot fr4-svg-cuenta">cabe 1 turno y medio</text>
      <text x="160" y="128" textAnchor="middle" className="fr4-svg-chica">cada turno: 1/2 hora</text>
    </svg>
  );
}

function P1Raya({ listo }) {
  const q = Q("fr9-q1");
  const [op, setOp] = useState(null);
  const [volteo, setVolteo] = useState(false);
  useEffect(() => {
    if (!op) return undefined;
    const t = setTimeout(() => setVolteo(true), 2600);
    return () => clearTimeout(t);
  }, [op]);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza la cumbre de la oficina" />
        <p className="pc-globo">Quedan 3/4 de hora y cada turno de preguntas dura 1/2 hora. Lo anoté como una fracción dentro de otra.</p>
      </div>
      <div className="pc-pizarra fr3-teo">
        <span className="pc-rotulo">Lo que anota Teo</span>
        <p className="fr3-linea"><M t={`${compleja("\\dfrac{3}{4}", "\\dfrac{1}{2}")} = \\dfrac{3}{4} \\cdot \\dfrac{1}{2} = \\dfrac{3}{8}`} /></p>
        <p className="fr-leyenda-in fr3-ley"><span className="t-lin">piso de arriba</span> · <span className="t-cuad">piso de abajo</span></p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(e) => setOp((v) => v || e)} />
      {op && (
        <AlaVistaTras ms={1500}>
          <div className="pc-pizarra fr4-revela">
            <span className="pc-rotulo">La raya gruesa es un ÷</span>
            <Division primera={num("\\dfrac{3}{4}")} arriba="1" abajo="2" volteada={volteo}
              lectura={volteo ? "tres cuartos por dos sobre uno" : "tres cuartos dividido entre un medio"} />
            {volteo && <p className="fr3-linea fr3-chica"><M t={`= \\dfrac{3 \\cdot 2}{4 \\cdot 1} = \\dfrac{6}{4} = \\dfrac{3}{2}`} /></p>}
            <Turnos />
          </div>
          {volteo && (
            <AlaVistaTras ms={1800}>
              <p className="pc-porque">{pegar("La raya gruesa divide el piso de arriba entre el de abajo: es dividir, y se voltea el de abajo. Teo multiplicó los pisos: 3/8 de turno no alcanza ni para uno.")}</p>
              <FinTras ms={1600} listo={listo} />
            </AlaVistaTras>
          )}
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Método 1: juntar cada piso y dividir (pantalla partida, x = 3) ─── */
const EJ = compleja("1 + \\dfrac{2}{x}", "1 - \\dfrac{4}{x^2}");
const EJ_N = compleja("1 + \\dfrac{2}{3}", "1 - \\dfrac{4}{9}");
const NUM_P2 = [
  EJ_N,
  `${num("1 + \\dfrac{2}{3}")} = \\dfrac{3 + 2}{3} = ${fr("5", "3")}`,
  `${vio("1 - \\dfrac{4}{9}")} = ${vio("\\dfrac{9 - 4}{9} = \\dfrac{5}{9}")}`,
  `${fr("5", "3")} \\div ${vio("\\dfrac{5}{9}")}`,
  `${fr("5", "3")} \\cdot ${vio("\\dfrac{9}{5}")}`,
  `${fr("5", "3")} \\cdot ${vio("\\dfrac{9}{5}")}`,
  `\\dfrac{${tac("5")} \\cdot 9}{3 \\cdot ${tac("5")}} = \\dfrac{9}{3} = 3`,
];
const PASOS_P2 = [
  { titulo: "Lo que piden", tex: EJ,
    porque: "Una fracción en cada piso. Método 1: se junta cada piso en una sola fracción y después se divide." },
  { titulo: "Juntar el piso de arriba", tex: `${num("1 + \\dfrac{2}{x}")} = \\dfrac{x + 2}{x} = ${fr("x + 2", "x")}`,
    porque: "1 = x/x: con el mismo denominador, se suma arriba, como en igual denominador." },
  { titulo: "Juntar el piso de abajo", tex: `${vio("1 - \\dfrac{4}{x^2}")} = ${vio("\\dfrac{x^2 - 4}{x^2}")}`,
    porque: "1 = x²/x². Queda x² − 4 arriba y x² abajo." },
  { titulo: "La raya gruesa divide", div: { primera: fr("x + 2", "x"), arriba: "x^2 - 4", abajo: "x^2", volteada: false, lectura: "x más 2 sobre x, dividido entre x cuadrado menos 4 sobre x cuadrado" },
    porque: "Ya son dos fracciones, una en cada piso. La raya gruesa es un ÷ entre ellas." },
  { titulo: "Voltear el piso de abajo", div: { primera: fr("x + 2", "x"), arriba: "x^2 - 4", abajo: "x^2", volteada: true, lectura: "x más 2 sobre x, por x cuadrado sobre x cuadrado menos 4" },
    porque: "Dividir es multiplicar por el recíproco: se voltea el de abajo, nunca el de arriba.",
    pregunta: "fr9-q2" },
  { titulo: "Factorizar", tex: `${fr("x + 2", "x")} \\cdot \\dfrac{${vio("x^2")}}{${vio("(x - 2)(x + 2)")}}`,
    porque: "x² − 4 = (x − 2)(x + 2). Ahora se ve qué factor está arriba y abajo, como en multiplicar." },
  { titulo: "Cancelar",
    vista: (
      <div className="fr7-falta">
        <p className="fr3-linea fr3-chica"><M t={`\\dfrac{${tac("(x + 2)")}}{${tac("x")}} \\cdot \\dfrac{${tac("x")}\\,${vio("x")}}{${vio("(x - 2)")}${tac("(x + 2)")}}`} /></p>
        <p className="fr3-linea"><M t={`= ${fr("x", "x - 2")}`} /></p>
      </div>
    ),
    porque: "Se van (x + 2) y una x. Con x = 3 da 3, como con números. Prohibidos: x = 0, 2 y −2." },
];

function P2Metodo1({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Método 1 · juntar cada piso y dividir</span>
        <p className="fr3-linea fr3-chica"><M t={EJ_N} /> <span className="fr7-de">(es lo de abajo con x = 3)</span></p>
        <p className="fr3-linea"><M t={EJ} /></p>
        <p className="fr-leyenda-in fr3-ley"><span className="t-lin">piso de arriba</span> · <span className="t-cuad">piso de abajo</span> · <span className="t-cte">denominador</span> · <span className="t-fac nr-sin-corte">lo que se cancela</span></p>
      </div>
      <Pasos pasos={PASOS_P2} numeros={NUM_P2} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Método 1: una sola fracción en <strong>cada piso</strong>, la raya gruesa como <strong>÷</strong>, voltear el de abajo y simplificar.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Método 2: los dos pisos por el común (el mismo ejercicio, x = 3) ─ */
const NUM_P3 = [
  <p className="fr3-linea fr3-chica fr9-peq" key="n1">Pequeños: <M t={`${den("3")},\\ ${den("9")}`} /> → común <M t={fac("9")} /></p>,
  G(`${num("\\left(1 + \\dfrac{2}{3}\\right)")} \\cdot ${fac("9")}`, `${vio("\\left(1 - \\dfrac{4}{9}\\right)")} \\cdot ${fac("9")}`),
  `\\dfrac{${num("9 + 6")}}{${vio("9 - 4")}}`,
  `\\dfrac{${num("15")}}{${vio("5")}} = 3`,
];
const PASOS_P3 = [
  { titulo: "El común de los pisos pequeños",
    vista: (
      <div className="fr7-falta">
        <p className="fr3-linea fr3-chica"><M t={EJ} /></p>
        <p className="fr3-linea fr3-chica fr9-peq">Pequeños: <M t={`${den("x")},\\ ${den("x^2")}`} /> → común <M t={fac("x^2")} /></p>
      </div>
    ),
    porque: "Método 2: se miran los denominadores de las fracciones pequeñas, x y x². Su mínimo común denominador es x²." },
  { titulo: "Los dos pisos por x²",
    tex: G(`${num("\\left(1 + \\dfrac{2}{x}\\right)")} \\cdot ${fac("x^2")}`, `${vio("\\left(1 - \\dfrac{4}{x^2}\\right)")} \\cdot ${fac("x^2")}`),
    porque: "El piso de arriba va por x² y el de abajo, también por x².",
    pregunta: "fr9-q3" },
  { titulo: "Repartir",
    tex: `\\dfrac{${num("x^2 + 2x")}}{${vio("x^2 - 4")}}`,
    porque: "Arriba: x² · 1 + x² · 2/x = x² + 2x. Abajo: x² · 1 − x² · 4/x² = x² − 4. Ya no quedan fracciones pequeñas." },
  { titulo: "Factorizar y cancelar",
    tex: `\\dfrac{${num("x")}${tac("(x + 2)")}}{${vio("(x - 2)")}${tac("(x + 2)")}} = ${fr("x", "x - 2")}`,
    porque: "x² + 2x = x(x + 2) y x² − 4 = (x − 2)(x + 2). Se va (x + 2): da x/(x − 2), lo mismo que el método 1." },
];
function P3Metodo2({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Método 2 · los dos pisos por el común</span>
        <p className="fr3-linea"><M t={EJ} /></p>
        <p className="fr-leyenda-in fr3-ley"><span className="t-lin">piso de arriba</span> · <span className="t-cuad">piso de abajo</span> · <span className="t-fac nr-sin-corte">el común y lo que se cancela</span></p>
      </div>
      <Pasos pasos={PASOS_P3} numeros={NUM_P3} onFin={() => setFin(true)} />
      {fin && (
        <AlaVista>
          <div className="pc-pizarra fr9-dos">
            <span className="pc-rotulo">Los dos métodos</span>
            <p className="fr3-linea fr3-chica"><span className="fr4-quien">1</span> <M t={`\\dfrac{x + 2}{x} \\cdot \\dfrac{x^2}{x^2 - 4} = ${fr("x", "x - 2")}`} /></p>
            <p className="fr3-linea fr3-chica"><span className="fr4-quien">2</span> <M t={`\\dfrac{x^2 + 2x}{x^2 - 4} = ${fr("x", "x - 2")}`} /></p>
          </div>
          <p className="pc-porque">Dan lo mismo porque ningún paso cambia el valor. Con muchas fracciones pequeñas, el método 2 suele ser más corto.</p>
          <FinTras ms={1400} listo={listo} />
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · Te falta el final: eliges el método ─────────────────────────── */
const EJ4 = compleja("\\dfrac{x}{2} - \\dfrac{2}{x}", "x - 2");
const METODOS_P4 = {
  m1: {
    nombre: "Método 1 · juntar y dividir",
    pasos: [
      { titulo: "Juntar el piso de arriba", tex: `${num("\\dfrac{x}{2} - \\dfrac{2}{x}")} = ${fr("x^2 - 4", "2x")}`,
        porque: "El común de 2 y x es 2x: x · x − 2 · 2 arriba. El piso de abajo, x − 2, ya es una sola pieza." },
      { titulo: "Dividir: voltear el de abajo", tex: `${fr("x^2 - 4", "2x")} \\cdot ${vio("\\dfrac{1}{x - 2}")}`,
        porque: "x − 2 es (x − 2)/1: volteado queda 1/(x − 2). El final te toca." },
    ],
  },
  m2: {
    nombre: "Método 2 · los dos pisos por el común",
    pasos: [
      { titulo: "Los dos pisos por 2x", tex: G(`${num("\\left(\\dfrac{x}{2} - \\dfrac{2}{x}\\right)")} \\cdot ${fac("2x")}`, `${vio("(x - 2)")} \\cdot ${fac("2x")}`),
        porque: "Pisos pequeños: 2 y x. Su común es 2x: va arriba y abajo." },
      { titulo: "Repartir", tex: `\\dfrac{${num("x^2 - 4")}}{${vio("2x(x - 2)")}}`,
        porque: "Arriba: 2x · x/2 − 2x · 2/x = x² − 4. Abajo queda 2x(x − 2). El final te toca." },
    ],
  },
};
const REV_P4 = {
  bien: { num: "x+2", den: "2x" },
  tipicos: [
    { num: "x-2", den: "2x", texto: "x² − 4 = (x − 2)(x + 2). Se va (x − 2), que también está abajo: arriba queda x + 2." },
    { num: "x+2", den: "x", texto: "El 2 de 2x se queda abajo: arriba no hay un 2 para cancelarlo." },
    { num: "x+2", den: "2", texto: "La x de 2x se queda abajo: arriba no hay una x sola para cancelarla." },
  ],
  mensajes: {
    bien: "Eso: x² − 4 = (x − 2)(x + 2) y se va (x − 2). Queda (x + 2)/(2x).",
    casi: "Da lo mismo, pero se simplifica: factoriza x² − 4 y mira qué factor está arriba y abajo.",
    otro: "No da lo mismo. Factoriza x² − 4 = (x − 2)(x + 2) y cancela el factor que también está abajo.",
  },
};
function P4Falta({ listo }) {
  const [met, setMet] = useState(null);
  const [pasos, setPasos] = useState(false);
  const [bien, setBien] = useState(false);
  const m = met && METODOS_P4[met];
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo · te falta el final</span>
        <p className="fr3-linea"><M t={EJ4} /></p>
      </div>
      {!met && (
        <div className="fr9-elegir" role="group" aria-label="Elige el método">
          <p className="pc-porque">Elige con qué método seguir. Los dos llegan al mismo resultado.</p>
          <button type="button" className="pc-boton pc-boton-2" onClick={() => setMet("m1")}>{METODOS_P4.m1.nombre}</button>
          <button type="button" className="pc-boton pc-boton-2" onClick={() => setMet("m2")}>{METODOS_P4.m2.nombre}</button>
        </div>
      )}
      {m && (
        <>
          <p className="fr9-elegido">{m.nombre}</p>
          <Pasos key={met} pasos={m.pasos} onFin={() => setPasos(true)} />
        </>
      )}
      {pasos && (
        <AlaVista>
          <EntradaFraccion q={Q("fr9-q4")} idBase="fr9-p4" revisar={(v) => revisarFraccion(v, REV_P4)} onBien={() => setBien(true)} />
        </AlaVista>
      )}
      {bien && (
        <AlaVistaTras ms={1600}>
          <p className="pc-porque">{pegar(met === "m1"
            ? "Con el otro método también queda (x² − 4)/(2x(x − 2)) antes del final. Prohibidos: x = 0 y x = 2."
            : "Con el otro método también queda (x² − 4)/(2x) · 1/(x − 2) antes del final. Prohibidos: x = 0 y x = 2.")}</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P5 · Tú solo (el método que quieras) ─────────────────────────────── */
const EJ5 = compleja("1 - \\dfrac{3}{x}", "x - \\dfrac{9}{x}");
const REV_P5 = {
  bien: { num: "1", den: "x+3" },
  tipicos: [
    { num: "-2", den: "x-9", texto: "Las fracciones pequeñas no se tachan entre pisos. Multiplica los dos pisos por x, o junta cada piso y divide." },
    { num: "1", den: "x-3", texto: "x² − 9 = (x − 3)(x + 3). Se va (x − 3): abajo queda x + 3." },
    { num: "x-3", den: "x^2-9", texto: "Ese es el paso de antes del final: factoriza x² − 9 y cancela el factor repetido." },
  ],
  mensajes: {
    bien: "Eso: los dos pisos por x dan (x − 3)/(x² − 9) = (x − 3)/((x − 3)(x + 3)). Queda 1/(x + 3).",
    casi: "Da lo mismo, pero se simplifica: factoriza lo de abajo y mira qué factor está arriba y abajo.",
    otro: "No da lo mismo. Prueba el método 2: los dos pisos por x. Luego factoriza x² − 9 y cancela.",
  },
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Tú solo · el método que quieras</span>
        <p className="fr3-linea"><M t={EJ5} /></p>
      </div>
      <EntradaFraccion q={Q("fr9-q5")} idBase="fr9-p5" revisar={(v) => revisarFraccion(v, REV_P5)} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra fr3-lado">
            <span className="pc-rotulo">Los dos pisos por x</span>
            <p className="fr3-linea fr3-chica"><M t={`${G(`${num("\\left(1 - \\dfrac{3}{x}\\right)")} \\cdot ${fac("x")}`, `${vio("\\left(x - \\dfrac{9}{x}\\right)")} \\cdot ${fac("x")}`)} = \\dfrac{${num("x - 3")}}{${vio("x^2 - 9")}}`} /></p>
            <p className="fr3-linea fr3-chica"><M t={`= \\dfrac{${tac("(x - 3)")}}{${tac("(x - 3)")}${vio("(x + 3)")}} = \\dfrac{1}{${vio("x + 3")}}`} /></p>
            <p className="fr-dominio fr3-chica"><M t="x \neq 0,\ 3,\ -3" /></p>
          </div>
          <Ficha titulo="Fracción compleja" boton="Ver la ficha: fracción compleja"
            definicion={<>Una <strong>fracción compleja</strong> (Stewart la llama <em>fracción compuesta</em>) tiene fracciones en el piso de arriba, en el de abajo o en los dos. La raya gruesa es una división. Se simplifica de dos maneras que dan lo mismo:
              <strong> 1.</strong> se junta cada piso en una sola fracción y se divide (se voltea el piso de abajo);
              <strong> 2.</strong> se multiplican los dos pisos por el <strong>mínimo común denominador</strong> de las fracciones pequeñas (es multiplicar por 1).
              <span className="nr-sin-corte po6-def-f"><M t={`\\genfrac{}{}{1.6pt}{0}{\\dfrac{A}{B}}{\\dfrac{C}{D}} = \\dfrac{A}{B} \\cdot \\dfrac{D}{C} = \\dfrac{AD}{BC}`} /></span>
              Los valores prohibidos son los que anulan cualquier denominador, también los de las fracciones pequeñas.</>}
            ejemplos={[
              { tex: "\\genfrac{}{}{1.6pt}{0}{\\dfrac{1}{x}}{\\dfrac{3}{x^2}} = \\dfrac{1}{x} \\cdot \\dfrac{x^2}{3} = \\dfrac{x}{3}", nota: "Se voltea el piso de abajo. x ≠ 0." },
              { tex: "\\genfrac{}{}{1.6pt}{0}{2 + \\dfrac{1}{x}}{\\dfrac{1}{x}} = \\dfrac{2x + 1}{1} = 2x + 1", nota: "Los dos pisos por x. x ≠ 0." },
            ]}
            contraejemplos={[
              { tex: "\\genfrac{}{}{1.6pt}{0}{\\dfrac{2}{3}}{\\dfrac{4}{5}} \\neq \\dfrac{2}{3} \\cdot \\dfrac{4}{5}", nota: "La raya gruesa divide: es 2/3 · 5/4 = 10/12 = 5/6." },
              { tex: "\\genfrac{}{}{1.6pt}{0}{\\dfrac{x}{2}}{4} \\neq \\genfrac{}{}{1.6pt}{0}{x}{\\dfrac{2}{4}}", nota: "Cambiar la raya gruesa cambia el valor: x/8 frente a 2x." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const R9 = {
  id: "pc-fr-a09-fraccion-compleja",
  etiqueta: "precalculo/fraccion-compleja",
  titulo: "Fracciones complejas",
  pantallas: [
    { C: P1Raya, titulo: "La raya gruesa" },
    { C: P2Metodo1, titulo: "Método 1: juntar y dividir" },
    { C: P3Metodo2, titulo: "Método 2: por el común" },
    { C: P4Falta, titulo: "Te falta el final" },
    { C: P5Solo, titulo: "Ahora simplificas tú" },
  ],
};

export default function R9FraccionCompleja(props) {
  return <Aprender rotulo="Fracciones algebraicas · R9" titulo={R9.titulo} etiqueta={R9.etiqueta} pantallas={R9.pantallas} {...props} />;
}
