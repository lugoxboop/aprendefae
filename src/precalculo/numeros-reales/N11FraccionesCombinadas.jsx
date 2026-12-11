import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, TECLAS_FRAC } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import { FRACCION } from "./N9SumaFracciones.jsx";
import "./numeros-reales.css";

/*
 * N11 · Operaciones combinadas con fracciones   concepto: precalculo/fracciones-combinadas
 * id: pc-nre-a11-fracciones-combinadas
 * Plan: temas/precalculo/numeros-reales/plan.md (N11). Subtema: fracciones-combinadas.
 * Bases: N4 (jerarquía), N9 (suma de fracciones), N10 (producto y división).
 * Idea: con fracciones manda la misma jerarquía de siempre; una fracción de fracciones es una
 * división; y la raya divide TODO lo de arriba, así que en una suma no se tacha.
 * Lo que confunde (plan): aplicar la jerarquía a medias; simplificar sumandos («tachar» en una
 * suma, E-N9: (3 + 6)/3 = 1 + 6).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA (procedimiento largo), con autoexplicación en cada
 * paso clave. Antes, un PREDICE Y REVELA del error E-N9 con un reparto concreto (los kits de cada
 * sede), porque ese error no se cura con la regla sino viendo que da otro número.
 * Retirada: 1/2 + 2/3 · 9/4 completo → fracción de fracciones (3/4 − 1/2)/(5/8) con el último paso
 * tuyo → 5/6 − 1/3 · 3/4 con dos pasos tuyos → (2/3 + 1/6)/(5/4) solo.
 * Concreto (15 kits entre 5 sedes) → dibujo (las 5 sedes con sus kits) → símbolos (10/5 + 5/5).
 * Colores (plan §6): numerador cian (.t-lin), denominador ámbar (.t-cte); en el reparto, los dos
 * sumandos cian y violeta (como el segundo sumando de N9). La operación que toca se enmarca y se
 * mueve (posición, no color), como en N4.
 * Números distintos de los del Hacer h09 de Gen ((½ + ⅓) · 6/5, 2/3 − ¼ ÷ 3/8, (3 + 6)/3, (½)/(¾),
 * 1 − (½)² · 4/3) para no adelantar respuestas.
 * Respaldo: predecir y ver refutada la intuición (Kowalski y Taylor, 2009); efecto del ejemplo
 * resuelto y su retirada (Sweller y Cooper, 1985; Renkl y Atkinson, 2003); autoexplicación (Chi y
 * otros, 1994); los errores como material (Booth y otros, 2013).
 * Fidelidad: Gobran, Álgebra elemental (sílabo FIGO201I), operaciones combinadas con racionales y
 * fracciones complejas; Stewart, Precálculo §1.1 (propiedades de las fracciones: (A + B)/C = A/C + B/C).
 */

const T = (n, d) => `\\dfrac{\\htmlClass{t-lin}{${n}}}{\\htmlClass{t-cte}{${d}}}`;
const P = (a, b, c, d) => `\\dfrac{\\htmlClass{t-lin}{${a} \\cdot ${c}}}{\\htmlClass{t-cte}{${b} \\cdot ${d}}}`;
/* Fracción de fracciones: la raya grande, con las fracciones chicas arriba y abajo. */
const FF = (arriba, abajo) => `\\dfrac{\\;${arriba}\\;}{\\;${abajo}\\;}`;
const SUMA_KITS = `\\dfrac{\\htmlClass{t-lin}{10} + \\htmlClass{t-cuad}{5}}{\\htmlClass{t-cte}{5}}`;
const SOLO_NUMERO = "[+*/^()]|.-";

/* Las 5 sedes: cada una recibe 2 kits de salud (cian) y 1 de agua (violeta). Los kits caen por turnos. */
export function Sedes({ sedes = 5, a = 2, b = 1 }) {
  const W = 300, H = 150, x0 = 8, gap = 8, cw = (W - 2 * x0 - gap * (sedes - 1)) / sedes, k = 26;
  const cajas = [];
  for (let s = 0; s < sedes; s++) for (let j = 0; j < a + b; j++) {
    cajas.push({ x: x0 + s * (cw + gap) + (cw - k) / 2, y: 18 + (a + b - 1 - j) * (k + 6), p: j < a ? "1" : "2", idx: j * sedes + s });
  }
  return (
    <svg className="nr-recta nr-tira nr-sedes" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={`${sedes} sedes; cada una recibe ${a} kits de salud y ${b} de agua: ${a + b} kits por sede.`}>
      {Array.from({ length: sedes }, (_, s) => (
        <g key={s}>
          <rect x={x0 + s * (cw + gap)} y={8} width={cw} height={H - 34} rx={6} className="nr-sede" />
          <text x={x0 + s * (cw + gap) + cw / 2} y={H - 8} textAnchor="middle" className="nr-sede-rot">Sede {s + 1}</text>
        </g>
      ))}
      {cajas.map((q) => (
        <rect key={q.idx} x={q.x} y={q.y} width={k} height={k} rx={4} className="nr-celda" data-pintada={q.p}
          style={{ animationDelay: `${q.idx * 90}ms` }} />
      ))}
    </svg>
  );
}

/* ── P1 · ¿Se puede tachar? (predice y revela de E-N9) ────────────────── */
function P1Tachar({ listo }) {
  const q1 = Q("n11-q1"), q2 = Q("n11-q2");
  const [predijo, setPredijo] = useState(false);
  const [entendio, setEntendio] = useState(false);
  useEffect(() => { if (entendio) listo(); }, [entendio]); // eslint-disable-line react-hooks/exhaustive-deps
  /* Al predecir, la pregunta y su banda suben al tope: la devolución (también la de un error) queda a la
     vista y el reparto aparece debajo. Si fuera al revés, el porqué del error se iría por arriba. */
  const pred = useRef(null);
  useEffect(() => {
    if (!predijo) return undefined;
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => pred.current?.scrollIntoView({ block: "start", behavior: suave ? "smooth" : "auto" }), 80);
    return () => clearTimeout(t);
  }, [predijo]);
  return (
    <>
      <Enunciado q={q1}>
        <div className="pc-pizarra pc-datos"><div className="pc-expr"><M t={`${SUMA_KITS} \\;\\overset{?}{=}\\; 11`} /></div></div>
      </Enunciado>
      <div ref={pred} className="nr-pred-tope"><Prediccion q={q1} onElegir={() => setPredijo(true)} /></div>
      {predijo && (
        <div className="nr-banda nr-cierre">
          <div className="pc-pizarra nr-escena nr-barras">
            <p className="nr-barra-rot">
              <span><span className="nr-leyenda-1" aria-hidden="true" />Salud, <span className="t-lin">10</span></span>
              <span><span className="nr-leyenda-2" aria-hidden="true" />Agua, <span className="t-cuad">5</span></span>
            </p>
            <Sedes />
            <div className="pc-expr"><M t={`${SUMA_KITS} = ${T(10, 5)} + \\dfrac{\\htmlClass{t-cuad}{5}}{\\htmlClass{t-cte}{5}}`} /></div>
            <div className="pc-expr"><M t={`= 2 + 1 = 3`} /></div>
          </div>
          <Banda tipo="bien">Cada sede recibe 2 de salud y 1 de agua: 3 kits, no 11. La raya reparte todo lo de arriba; al tachar, Sofía repartió solo los de agua.</Banda>
          <Autoexplicacion q={q2} onBien={() => setEntendio(true)} />
        </div>
      )}
    </>
  );
}

/* ── P2 · Sin dibujo: (12 + 8)/4 ───────────────────────────────────────── */
const CINCO = {
  respuesta: "5", pideFactorizada: false, sinOperar: SOLO_NUMERO, mensajeSinOperar: "Es el mismo número, pero aún quedan operaciones: escribe un solo número.",
  errores: [
    { expresion: "14", codigo: "E-N9", mensaje: "Tachaste: dividiste solo el 8. La raya divide todo lo de arriba: 12/4 + 8/4." },
    { expresion: "11", codigo: "E-N9", mensaje: "Tachaste: dividiste solo el 12. La raya divide todo lo de arriba: 12/4 + 8/4." },
  ],
  alAcertar: "Bien: 12/4 + 8/4 = 3 + 2 = 5. O primero arriba: 20/4 = 5. Da lo mismo.",
  mensajes: { error: "No da. Divide cada sumando entre 4, o suma arriba primero y luego divide.", ilegible: "Escribe solo el número, así: 7." },
};

function P2Solo({ listo }) {
  return <EntradaMate q={Q("n11-q3")} ejercicio={CINCO} teclas={false} etiqueta="Tu respuesta" placeholder="Ej.: 7" onBien={listo} />;
}

const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });

/* ── P3 · Ejemplo completo: 1/2 + 2/3 · 9/4 ───────────────────────────── */
const PASOS_1_2 = [
  { lectura: "1 medio más 2 tercios por 9 cuartos",
    partes: [t("a", T(1, 2)), op("s", "+"), t("g", `${T(2, 3)} \\cdot ${T(9, 4)}`, { marca: 1, hacia: "p" })],
    porque: "Hay una suma y una multiplicación. Se enmarca la que va primero.",
    pregunta: Q("n11-q4") },
  { lectura: "1 medio más 2 por 9 sobre 3 por 4, igual a 18 doceavos",
    partes: [t("a", T(1, 2)), op("s", "+"), t("p", `${P(2, 3, 9, 4)} = ${T(18, 12)}`, { marca: 1, desde: "g", hacia: "q" })],
    porque: "Arriba por arriba (2 · 9 = 18) y abajo por abajo (3 · 4 = 12)." },
  { lectura: "1 medio más 3 medios",
    partes: [t("q", `${T(1, 2)} + ${T(3, 2)}`, { marca: 1, desde: "p", hacia: "r" })],
    porque: "18/12 entre 6 es 3/2. Ahora sí la suma: mismo denominador, se suman los numeradores." },
  { lectura: "4 medios igual a 2",
    partes: [t("r", T(4, 2), { desde: "q" }), op("e", "="), t("f", "2")],
    porque: "1 + 3 = 4 medios, que son 2 enteros. Sumando primero habría dado 21/8: otro número." },
];

function P3Ejemplo({ listo }) {
  return (
    <div className="nr-n9-pasos">
      <p className="pc-contexto">Ejemplo resuelto: 1/2 + 2/3 · 9/4. En cada paso se enmarca la operación que toca.</p>
      <PasoAPaso pasos={PASOS_1_2} onFin={listo} />
    </div>
  );
}

/* ── P4 · Fracción de fracciones, con un paso tuyo: (3/4 − 1/2)/(5/8) ── */
const FRAC = (respuesta, errores, alAcertar, error) => ({
  ...FRACCION(respuesta, errores, alAcertar),
  mensajes: { error, ilegible: "Escribe la fracción con la raya, así: 5/7." },
});

const PASOS_FF = [
  { lectura: "3 cuartos menos 1 medio, todo sobre 5 octavos",
    partes: [t("g", FF(`${T(3, 4)} - ${T(1, 2)}`, T(5, 8)), { marca: 1, hacia: "p" })],
    porque: "Una fracción de fracciones es una división: la raya grande divide todo lo de arriba entre todo lo de abajo.",
    pregunta: Q("n11-q5") },
  { lectura: "abre paréntesis 3 cuartos menos 1 medio cierra paréntesis, dividido entre 5 octavos",
    partes: [t("p", `\\left(${T(3, 4)} - ${T(1, 2)}\\right)`, { marca: 1, desde: "g", hacia: "d" }), op("m", "÷"), t("c", T(5, 8))],
    porque: "Primero el paréntesis: 1/2 son 2/4, y 3/4 − 2/4 = 1/4." },
  { lectura: "1 cuarto dividido entre 5 octavos",
    partes: [t("c", `${T(1, 4)} \\div ${T(5, 8)}`, { marca: 1, desde: "p", hacia: "c2" })],
    porque: "Ahora la división: se multiplica por el recíproco de la que divide." },
  { lectura: "1 cuarto por 8 quintos",
    partes: [t("c2", `${T(1, 4)} \\cdot ${T(8, 5)}`, { marca: 1, desde: "c", hacia: "p2" })],
    porque: "Se invierte solo 5/8, la que divide. El paso que sigue te toca." },
  { lectura: "1 por 8 sobre 4 por 5, igual a 2 quintos",
    partes: [t("p2", P(1, 4, 8, 5), { marca: 1, desde: "c2" }), op("e", "="), t("r", T(8, 20)), op("e2", "="), t("s", T(2, 5))],
    hueco: { q: Q("n11-q6"), teclas: TECLAS_FRAC, fraccion: true, placeholder: "Ej.: 5/7", ejercicio: FRAC("2/5", [
      { expresion: "5/32", mensaje: "Multiplicaste 1/4 · 5/8, sin invertir. Ya está escrito con 8/5: 1 · 8 arriba y 4 · 5 abajo." },
      { expresion: "5/2", mensaje: "Invertiste la primera: 4 · 5/8. Se invierte solo la que divide: 1/4 · 8/5." },
      { expresion: "9/9", mensaje: "Sumaste arriba y abajo. Multiplica: 1 · 8 arriba y 4 · 5 abajo." },
    ], "Bien: 1 · 8 = 8 y 4 · 5 = 20; 8/20 entre 4 da 2/5.", "No da. Arriba por arriba y abajo por abajo, y simplifica.") },
    porque: "8/20, simplificada entre 4, es 2/5." },
];

function P4UnPaso({ listo }) {
  return (
    <div className="nr-n9-pasos">
      <p className="pc-contexto">Ejemplo resuelto, con un paso que te toca a ti: una fracción de fracciones.</p>
      <PasoAPaso pasos={PASOS_FF} onFin={listo} />
    </div>
  );
}

/* ── P5 · Te faltan dos pasos: 5/6 − 1/3 · 3/4 ─────────────────────────── */
const PASOS_5_6 = [
  { lectura: "5 sextos menos 1 tercio por 3 cuartos",
    partes: [t("a", T(5, 6)), op("m", "−"), t("g", `${T(1, 3)} \\cdot ${T(3, 4)}`, { marca: 1, hacia: "p" })],
    porque: "Primero la multiplicación; la resta espera. Los dos pasos que siguen te tocan." },
  { lectura: "5 sextos menos 1 cuarto",
    partes: [t("p", `${T(5, 6)} - ${T(1, 4)}`, { marca: 1, desde: "g", hacia: "a2" })],
    hueco: { q: Q("n11-q7"), teclas: TECLAS_FRAC, fraccion: true, placeholder: "Ej.: 5/7", ejercicio: FRAC("1/4", [
      { expresion: "4/7", mensaje: "Sumaste arriba y abajo. Multiplica: 1 · 3 arriba y 3 · 4 abajo." },
      { expresion: "4/9", mensaje: "Multiplicaste en cruz: 1 · 4 y 3 · 3. Es arriba por arriba y abajo por abajo." },
    ], "Bien: 1 · 3 = 3 y 3 · 4 = 12; 3/12 entre 3 da 1/4.", "No da. Arriba por arriba y abajo por abajo, y simplifica.") },
    porque: "3/12 entre 3 es 1/4. Ahora la resta, que pide el mismo denominador: m. c. m.⁠(6, 4) = 12." },
  { lectura: "10 doceavos menos 3 doceavos",
    partes: [t("a2", `${T(10, 12)} - ${T(3, 12)}`, { marca: 1, desde: "p", hacia: "r" })],
    porque: "5/6 = 10/12 y 1/4 = 3/12: el mismo valor, en partes del mismo tamaño." },
  { lectura: "7 doceavos",
    partes: [t("r", T(7, 12), { desde: "a2" })],
    hueco: { q: Q("n11-q8"), teclas: TECLAS_FRAC, fraccion: true, placeholder: "Ej.: 5/7", ejercicio: FRAC("7/12", [
      { expresion: "3/8", mensaje: "Restaste antes de multiplicar: (5/6 − 1/3) · 3/4. Ya está hecha la multiplicación: resta 10/12 − 3/12." },
      { expresion: "13/12", mensaje: "Sumaste. Es una resta: 10 − 3 arriba, y abajo queda 12." },
    ], "Bien: 10 − 3 = 7, y abajo queda 12: 7/12.", "No da. Resta solo los numeradores: 10/12 − 3/12.") },
    porque: "7 y 12 no tienen divisores en común: 7/12 ya está simplificada." },
];

function P5DosPasos({ listo }) {
  return (
    <div className="nr-n9-pasos">
      <p className="pc-contexto">Ejemplo resuelto, con dos pasos que te tocan a ti: 5/6 − 1/3 · 3/4.</p>
      <PasoAPaso pasos={PASOS_5_6} onFin={listo} />
    </div>
  );
}

/* ── P6 · Ahora tú solo: (2/3 + 1/6)/(5/4) ─────────────────────────────── */
const DOS_TERCIOS = FRAC("2/3", [
  { expresion: "25/24", mensaje: "Multiplicaste 5/6 · 5/4. La raya grande es una división: 5/6 ÷ 5/4 = 5/6 · 4/5." },
  { expresion: "3/2", mensaje: "Invertiste la de arriba. Se invierte solo la de abajo, la que divide: 5/6 · 4/5." },
  { expresion: "4/15", mensaje: "Sumaste 2/3 + 1/6 arriba con arriba y abajo con abajo (3/9). Pasa a sextos: 4/6 + 1/6 = 5/6." },
], "Bien: arriba 4/6 + 1/6 = 5/6; 5/6 · 4/5 = 20/30, y entre 10, 2/3.",
"No da. Primero la suma de arriba (en sextos), luego divide entre 5/4 con el recíproco, y simplifica.");

function P6Solo({ listo }) {
  const q9 = Q("n11-q9"), q10 = Q("n11-q10");
  const [s, setS] = useState(false);
  const [vio, setVio] = useState(false);
  useEffect(() => { if (vio) listo(); }, [vio]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <EntradaMate q={q9} ejercicio={DOS_TERCIOS} teclas={TECLAS_FRAC} fraccion etiqueta="Tu respuesta" placeholder="Ej.: 5/7" onBien={() => setS(true)} />
      {s && (
        <AlaVista>
          <div className="pc-pizarra pc-datos"><div className="pc-expr"><M t={`${FF(`${T(2, 3)} + ${T(1, 6)}`, T(5, 4))} = ${T(5, 6)} \\cdot ${T(4, 5)} = ${T(2, 3)}`} /></div></div>
          <Enunciado q={q10} datos={false} />
          <Prediccion q={q10} onElegir={(o) => { if (o.bien) setVio(true); }} />
        </AlaVista>
      )}
      {vio && (
        <AlaVista>
          <Ficha titulo="Operaciones combinadas con fracciones"
            definicion={<>Con fracciones manda la misma jerarquía: paréntesis, potencias, multiplicación y división, y al final suma y resta. Una fracción de fracciones es una división:<span className="nr-ficha-formula"><M t={`${FF(T("a", "b"), T("c", "d"))} = ${T("a", "b")} \\div ${T("c", "d")}`} /></span> La raya divide todo lo de arriba (con <span className="nr-sin-corte"><M t={"c \\neq 0"} /></span>):<span className="nr-ficha-formula"><M t={`\\dfrac{\\htmlClass{t-lin}{a + b}}{\\htmlClass{t-cte}{c}} = ${T("a", "c")} + ${T("b", "c")}`} /></span></>}
            ejemplos={[
              { tex: `\\dfrac{\\htmlClass{t-lin}{10} + \\htmlClass{t-cuad}{5}}{\\htmlClass{t-cte}{5}} = 2 + 1 = 3`, nota: "Se reparte todo lo de arriba." },
              { tex: `${T(1, 2)} + ${T(2, 3)} \\cdot ${T(9, 4)} = ${T(1, 2)} + ${T(3, 2)} = 2`, nota: "Primero la multiplicación." },
              { tex: `${FF(T(1, 4), T(5, 8))} = ${T(1, 4)} \\cdot ${T(8, 5)} = ${T(2, 5)}`, nota: "La raya grande divide." },
            ]}
            contraejemplos={[
              { tex: `\\dfrac{\\htmlClass{t-lin}{12 + 8}}{\\htmlClass{t-cte}{4}} = 12 + 2`, nota: "Falso: se tachó en una suma; es 3 + 2 = 5." },
              { tex: `${T(3, 4)} + ${T(1, 4)} \\cdot 2 = 1 \\cdot 2`, nota: "Falso: se sumó primero; es 3/4 + 1/2 = 5/4." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N11 = {
  id: "pc-nre-a11-fracciones-combinadas",
  etiqueta: "precalculo/fracciones-combinadas",
  titulo: "Operaciones combinadas con fracciones",
  pantallas: [
    { C: P1Tachar, titulo: "¿Se puede tachar?" },
    { C: P2Solo, titulo: "Reparte todo lo de arriba" },
    { C: P3Ejemplo, titulo: "La jerarquía, con fracciones" },
    { C: P4UnPaso, titulo: "Fracción de fracciones" },
    { C: P5DosPasos, titulo: "Dos pasos son tuyos" },
    { C: P6Solo, titulo: "Ahora tú solo" },
  ],
};

export default function N11FraccionesCombinadas(props) {
  return <Aprender rotulo="Números reales · N11" titulo={N11.titulo} etiqueta={N11.etiqueta} pantallas={N11.pantallas} {...props} />;
}
