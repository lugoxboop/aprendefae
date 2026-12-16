import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Banda, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { Panda } from "../../../temas/precalculo/ecuaciones/piezas/comun/balanza.jsx";
import { LIN_P } from "../../../temas/precalculo/ecuaciones/piezas/comun/lineal.js";
import { BalanzaLados } from "./Q1Resolver.jsx";
import { CTE, FinTras, LIN, ex, suave, verAhora } from "./Q2Lineales.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q7 · Dividir entre x pierde soluciones   concepto: precalculo/perder-soluciones   id: pc-ec-a07-perder-soluciones
 * Plan: temas/precalculo/ecuaciones/plan.md (Q7). Subtema: cuadraticas (sesión 25).
 * Bases: Q6 = F10 del piloto (producto cero, precalculo/producto-cero) y factorizar (factor común).
 * Idea: dividir los dos lados entre x (o entre una expresión con x) solo vale si eso NO es 0. Si puede
 *   ser 0, el paso borra la solución que lo anula. Lo seguro: pasar todo a un lado, factorizar y usar
 *   el producto cero.
 * Lo que confunde (plan, E-Q5): x² = 3x → x = 3, y se pierde x = 0.
 * Formato (plan): PREDICE Y REVELA («¿cuántas soluciones?») → revela x = 0; pasa todo a un lado y factoriza.
 *   P1 predice y revela (ec7-q1): Teo dividió x² = 4x entre x y escribió x = 4. En la balanza del panda
 *      se tantea x: se nivela con 4 y TAMBIÉN con 0. El ÷ x era ÷ 0 justo con x = 0.
 *   P2 ejemplo completo x² = 7x: −7x rosa a los dos lados → x(x − 7) = 0 → producto cero → 0 y 7, con
 *      autoexplicación (ec7-q2: ¿por qué restar 7x y no dividir entre x?).
 *   P3 transferencia (ec7-q3, abierta): Teo divide (x − 1)(x + 4) = 3(x − 1) entre (x − 1) y obtiene
 *      x = −1. ¿Qué solución perdió? (1). El gato la comprueba en la original.
 *   P4 tú solo (ec7-q4, abierta, una lista): 4x² = 24x → 0 y 6. Camino + ficha.
 * Colores (plan §6): x² violeta, x cian, constante ámbar, la operación a los dos lados rosa.
 * Mascotas (plan §6, fieles): el panda de la balanza (P1) y el gato que comprueba (P1, P3). Teo es el
 *   pasante de la oficina de cooperación, como en Q1–Q5 y en los Hacer de Gen.
 * Números distintos de los Hacer de Gen (h05: x² = 3x, 2x² = 10x, x² = 16, (x − 2)(x − 3) = 6,
 *   x² + 2x = 8) y de F10.
 * Fidelidad (regla 10): la balanza muestra valores enteros de x en un tramo; la conclusión no sale de
 *   «probé muchos» sino del paso ÷ x (con x = 0 es ÷ 0) y del producto cero, que da TODAS las soluciones.
 * Respaldo: predice y revela para refutar una intuición (Tippett, 2010); ejemplo resuelto con
 *   autoexplicación (Chi y otros, 1994; Renkl y Atkinson, 2003); transferencia a un caso nuevo
 *   (x − 1 en vez de x) para que la regla no quede atada a la letra (Barnett y Ceci, 2002); de lo
 *   concreto a lo abstracto con el mismo color por término (Fyfe y otros, 2014).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 (ecuaciones cuadráticas, propiedad del
 *   producto cero); sílabo FIGO201I, sesión 25. Cifras inventadas.
 */

const CUAD = "#B9A4FF", CUAD_P = "#5B3FC4";
/* Pinta cada término: x² violeta, «4x» y «x» cian, números ámbar (el signo queda fuera del color). */
const pinta = (t, oscuro = false) => t.replace(/\d*x\^2|\d+\^2|\d*x|\d+/g, (m) => {
  const c = m.includes("x^") ? (oscuro ? CUAD_P : CUAD) : m.includes("x") ? (oscuro ? LIN_P : LIN) : (oscuro ? "#8a5f00" : CTE);
  return `\\color{${c}}{${m}}`;
});
const plato = (t) => pinta(t, true);
const sinMenos = (v) => String(v).replace(/-/g, "−");
const par = (v) => (v < 0 ? `(${v})` : `${v}`);
const inclinacion = (iz, de) => (iz === de ? 0 : Math.max(-1, Math.min(1, (iz - de) / 8)));
const O = "\\;\\text{o}\\;";

/* ── P1 · ¿Cuántas soluciones? (predice y revela) ─────────────────────── */
function P1Cuantas({ listo }) {
  const q = Q("ec7-q1");
  const [op, setOp] = useState(null);
  const [x, setX] = useState(1);
  const [probados, setProbados] = useState([1]);
  const piz = useRef(null);
  const res = useRef(null);
  const iz = x * x, de = 4 * x;
  const mover = (v) => { setX(v); setProbados((p) => (p.includes(v) ? p : [...p, v])); };
  const nivelan = probados.filter((v) => v * v === 4 * v).sort((a, b) => a - b);
  const listos = nivelan.length === 2;
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  useEffect(() => { if (listos) { const t = verAhora(res.current, "nearest", 200); return () => clearTimeout(t); } return undefined; }, [listos]);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      {op && (
        <div className="pc-pizarra ec-sim" ref={piz} style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
          <div className="pc-fila-mascota">
            <Panda tamano={64} />
            <p className="pc-globo">En mi balanza: <span className="ec-sin-corte"><M t={pinta("x^2 = 4x")} /></span>. Busca <strong>todos</strong> los x que la nivelan.</p>
          </div>
          <BalanzaLados izq={plato("x^2")} der={plato("4x")} inclina={inclinacion(iz, de)} nivel={iz === de}
            etiqueta={`Con x = ${sinMenos(x)}: la izquierda vale ${sinMenos(iz)} y la derecha ${sinMenos(de)}. ${iz === de ? "Nivelada." : "Inclinada."}`} />
          <div className="ec-cuenta" aria-live="polite">
            <p><span className="ec-lado">Izquierda</span><span className="ec-sin-corte"><M t={`${pinta(par(x))}^2 = ${pinta(String(iz))}`} /></span></p>
            <p><span className="ec-lado">Derecha</span><span className="ec-sin-corte"><M t={pinta(`4 \\cdot ${par(x)} = ${de}`)} /></span></p>
          </div>
          <Stepper etiqueta="Valor de x" nombre="x" valor={x} min={-2} max={6} onCambio={mover} formato={sinMenos} />
          <p className="ec-probados">Nivelan: {nivelan.length ? nivelan.map(sinMenos).join(" y ") : "ninguno todavía"}{!listos && probados.length >= 5 && " · hay más de uno: prueba los que faltan"}</p>
        </div>
      )}
      <div ref={res} style={{ scrollMarginBottom: 96 }}>
        {listos && (
          <div className="pc-pizarra ec-lista">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Nivelan dos: x = 4 (16 contra 16) y x = 0 (0 contra 0). La hoja de Teo:</p>
            </div>
            <ol>
              <li><span className="ec-sin-corte"><M t={pinta("x^2 = 4x")} /></span></li>
              <li><span className="ec-sin-corte"><M t={pinta("x = 4")} /></span><span className="ec-op-chica"><M t="\div\, x" /> a los dos</span></li>
            </ol>
          </div>
        )}
      </div>
      {listos && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque">Teo dividió entre x. Con <strong>x = 0</strong> eso es dividir entre 0, que no se puede: ese paso <strong>borró</strong> la solución x = 0. Dividir entre x solo vale si x ≠ 0.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo: todo a un lado, factor común, producto cero ── */
const P2_PASOS = [
  { partes: ex("x^2:cuad#a|=#eq|7x:lin#c", "s0"), lectura: "x al cuadrado igual a 7x",
    porque: "Hay x en los dos lados. No se divide entre x: podría valer 0. Se pasa todo a un lado." },
  { partes: ex("x^2:cuad#a|−#o1|7x:fac#l7|=#eq|7x:lin#c|−#o2|7x:fac#r7", "s1", { desde: { l7: "c" }, hacia: { c: "z", r7: "z" } }),
    lectura: "x al cuadrado menos 7x igual a 7x menos 7x", porque: "Se resta 7x a los dos lados (en rosa). A la derecha, 7x − 7x = 0.",
    pregunta: Q("ec7-q2") },
  { partes: ex("x^2:cuad#a|−#o1|7x:lin#l7|=#eq|0:cte#z", "s2"), lectura: "x al cuadrado menos 7x igual a 0",
    porque: "Un lado vale 0. Ahora se saca x de factor común." },
  { partes: ex("x:lin#f|(#p1|x:lin#a|−#o1|7:cte#l7|)#p2|=#eq|0:cte#z", "s3", { desde: { f: "a" } }), lectura: "x por, x menos 7, igual a 0",
    porque: "x² − 7x = x(x − 7): la x sale de los dos términos (factor común)." },
  { partes: ex(`x:lin#f|=#eq0|0:cte#z0|${O}#o|x:lin#a|−#o1|7:cte#l7|=#eq|0:cte#z`, "s4"), lectura: "x igual a 0, o x menos 7 igual a 0",
    porque: "Producto cero: si x · (x − 7) = 0, uno de los dos factores es 0." },
  { partes: ex(`x:lin#f|=#eq0|0:cte#z0|${O}#o|x:lin#a|=#eq|7:cte#l7`, "s5"), lectura: "x igual a 0, o x igual a 7",
    porque: "Dos soluciones. Comprobación: con 0, 0² = 0 y 7 · 0 = 0; con 7, 7² = 49 y 7 · 7 = 49." },
];
function P2Completo({ listo }) {
  return (
    <>
      <p className="pc-contexto">Un ejemplo completo, <strong>sin dividir entre x</strong>. Mira cómo se mueve cada término.</p>
      <div className="ec-pasos-largos"><PasoAPaso pasos={P2_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P3 · ¿Qué solución perdió Teo? (transferencia: ÷ (x − 1)) ─────────── */
const P3_RES = {
  respuesta: "1", pideFactorizada: false,
  alAcertar: "Eso: con x = 1, x − 1 vale 0. Dividir entre x − 1 era dividir entre 0.",
  errores: [
    { expresion: "-1", codigo: "E-Q5", mensaje: "Esa es la que Teo sí encontró. Busca la que borró el paso ÷ (x − 1): ¿con qué x vale 0 ese factor?" },
    { expresion: "-4", codigo: "E-Q5b", mensaje: "Con x = −4 la izquierda da 0, pero la derecha 3 · (−5) = −15: no cumple." },
    { expresion: "0", codigo: "E-Q5c", mensaje: "Con x = 0 la izquierda da −4 y la derecha −3: no cumple. Aquí no se dividió entre x, sino entre x − 1." },
  ],
  mensajes: { error: "Ese valor no cumple la original. Busca el x con el que x − 1 vale 0." },
};
function P3Perdida({ listo }) {
  const [bien, setBien] = useState(false);
  const gato = useRef(null);
  useEffect(() => { if (bien) { const t = verAhora(gato.current, "nearest", 300); return () => clearTimeout(t); } return undefined; }, [bien]);
  return (
    <>
      <div className="pc-pizarra ec-lista">
        <span className="pc-rotulo">La hoja de Teo</span>
        <ol>
          <li><span className="ec-sin-corte"><M t={pinta("(x - 1)(x + 4) = 3(x - 1)")} /></span></li>
          <li><span className="ec-sin-corte"><M t={pinta("x + 4 = 3")} /></span><span className="ec-op-chica"><M t="\div\,(x - 1)" /> a los dos</span></li>
          <li><span className="ec-sin-corte"><M t={pinta("x = -1")} /></span><span className="ec-op-chica"><M t="-\,4" /> a los dos</span></li>
        </ol>
      </div>
      <EntradaMate q={Q("ec7-q3")} etiqueta="Tu respuesta" teclas={[{ v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }]} placeholder="Un número" ejercicio={P3_RES} onBien={() => setBien(true)} />
      <div ref={gato} style={{ scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra ec-lista">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Con x = 1 en la original:</p>
            </div>
            <div className="ec-cuenta ec-cuenta-larga">
              <p><span className="ec-lado">Izquierda</span><span className="ec-sin-corte"><M t={pinta("(1 - 1)(1 + 4) = 0")} /></span></p>
              <p><span className="ec-lado">Derecha</span><span className="ec-sin-corte"><M t={pinta("3(1 - 1) = 0")} /></span></p>
            </div>
            <p className="ec-nota">Los dos lados valen 0: <strong>x = 1 cumple</strong>.</p>
          </div>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque">No solo pasa con x. Dividir entre <strong>cualquier expresión que pueda valer 0</strong> borra la solución que la anula. Lo seguro: todo a un lado y factorizar: <span className="ec-sin-corte"><M t={pinta("(x - 1)(x + 1) = 0")} /></span>.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo (todas las soluciones) + ficha ──────────────────────── */
export const leerLista = (s) => {
  const partes = String(s).replace(/−/g, "-").split(/[,;]|\by\b/).map((t) => t.replace(/x\s*=/gi, "").trim()).filter(Boolean);
  const nums = partes.map((t) => (/^-?\d+([.,]\d+)?$/.test(t) ? Number(t.replace(",", ".")) : NaN));
  return nums.some(Number.isNaN) ? null : nums;
};
const cumpleP4 = (v) => 4 * v * v === 24 * v;
const P4_RES = {
  respuesta: "0, 6", pideFactorizada: false,
  alAcertar: "Eso: 4x(x − 6) = 0, así que x = 0 o x = 6.",
  revisor: (escrito) => {
    const l = leerLista(escrito);
    if (!l || !l.length) return { estado: "ilegible", mensaje: "No alcanzo a leerlas. Escribe los números separados por una coma, por ejemplo 2, 5." };
    const malo = l.find((v) => !cumpleP4(v));
    if (malo !== undefined) return { estado: "error", mensaje: `Con x = ${sinMenos(malo)} no cumple: la izquierda da ${sinMenos(4 * malo * malo)} y la derecha ${sinMenos(24 * malo)}.` };
    const hay = new Set(l);
    if (hay.has(0) && hay.has(6)) return { estado: "bien" };
    if (!hay.has(0)) return { estado: "error", mensaje: "x = 6 cumple, pero falta una: x = 0 también (4 · 0² = 0 y 24 · 0 = 0). Dividir entre x la borra." };
    return { estado: "error", mensaje: "x = 0 cumple, pero falta otra. Saca 4x de factor común: 4x(x − 6) = 0." };
  },
};
const P4_LINEAS = [
  ["4x^2 = 24x", null], ["4x^2 - 24x = 0", "-\\,24x"], ["4x(x - 6) = 0", null, "factor común"], ["x = 0|x = 6", null, "producto cero"],
];
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Tu ecuación</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={pinta("4x^2 = 24x")} /></span></p>
      </div>
      <EntradaMate q={Q("ec7-q4")} etiqueta="Tus soluciones" teclas={[{ v: ", ", l: ",", a: "Coma" }, { v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }]} placeholder="Por ejemplo 2, 5" ejercicio={P4_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino, sin dividir entre x</span>
            <ol>
              {P4_LINEAS.map(([t, op, neutra]) => (
                <li key={t}><span className="ec-sin-corte"><M t={t.split("|").map((u) => pinta(u)).join(O)} /></span>{op && <span className="ec-op-chica"><M t={op} /> a los dos</span>}{neutra && <span className="ec-op-neutra">{neutra}</span>}</li>
              ))}
            </ol>
            <p className="ec-nota">Dividir entre 4 sí se podía (4 nunca vale 0); entre x, no.</p>
          </div>
          <Ficha titulo="Dividir entre una expresión con x" boton="Ver la ficha: no dividir entre x"
            definicion={<>Dividir los dos lados entre una expresión con x solo es válido si esa expresión <strong>no vale 0</strong>. Si puede valer 0, se pierde la solución que la anula.
              <span className="ec-tres">
                <span>Lo seguro: todo a un lado, factorizar y usar el <strong>producto cero</strong>:</span>
                <span className="ec-sin-corte"><M t="AB = 0 \iff A = 0\;\text{o}\;B = 0" /></span>
              </span></>}
            ejemplos={[
              { tex: pinta("x^2 = 7x"), nota: "x(x − 7) = 0: x = 0 o x = 7." },
              { tex: pinta("(x - 1)(x + 4) = 3(x - 1)"), nota: "(x − 1)(x + 1) = 0: x = 1 o x = −1." },
              { tex: pinta("4x^2 = 24x"), nota: "Entre 4 sí se divide (4 ≠ 0): x² = 6x." },
            ]}
            contraejemplos={[
              { tex: `${pinta("x^2 = 4x")} \\to ${pinta("x = 4")}`, nota: "Mal: ÷ x borró x = 0." },
              { tex: `${pinta("x(x - 7) = 0")} \\to ${pinta("x = 7")}`, nota: "Mal: el factor x también puede valer 0." },
              { tex: `${pinta("x^2 = x")} \\to ${pinta("x = 1")}`, nota: "Mal: falta x = 0 (0² = 0 · 0)." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q7 = {
  id: "pc-ec-a07-perder-soluciones",
  etiqueta: "precalculo/perder-soluciones",
  titulo: "Dividir entre x pierde soluciones",
  pantallas: [
    { C: P1Cuantas, titulo: "¿Cuántas soluciones?" },
    { C: P2Completo, titulo: "Todo a un lado y factorizar" },
    { C: P3Perdida, titulo: "¿Qué solución perdió Teo?" },
    { C: P4Solo, titulo: "Tú solo" },
  ],
};

export default function Q7PerderSoluciones(props) {
  return <Aprender rotulo="Ecuaciones · Q7" titulo={Q7.titulo} etiqueta={Q7.etiqueta} pantallas={Q7.pantallas} {...props} />;
}
