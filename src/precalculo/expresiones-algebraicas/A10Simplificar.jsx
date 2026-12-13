import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Expresion from "../comun/Expresion.jsx";
import Mascota from "../../components/Mascota.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { pot } from "./A6Exponentes.jsx";
import { PrediccionAVista } from "./A8Cero.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A10 · Simplificar con varias leyes y dejar exponentes positivos
 *   concepto: precalculo/simplificar-exponentes   id: pc-ea-a10-simplificar-exponentes
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A10). Subtema: leyes-exponentes (sesión 8).
 * Bases: A6 (producto y cociente de igual base), A7 (potencia de una potencia y de un producto), A8
 *   (exponente negativo) → precalculo/leyes-exponentes y precalculo/exponente-cero-negativo.
 * Idea: simplificar es aplicar UNA ley por paso, mirando la forma que hay delante (un paréntesis elevado
 *   multiplica exponentes; dos potencias de igual base que se multiplican los suman; las que se dividen
 *   los restan), y terminar cuando cada base aparece una vez y todos los exponentes son positivos.
 * Lo que confunde (plan): aplicar las leyes en desorden (sumar donde se multiplica) y dejar y⁻².
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA con autoexplicación («¿qué ley se usó aquí?»).
 *   P1 predice y revela (problema antes): (x⁴)² · x⁻³ (x³, x⁵ o x¹¹). Revela los dos pasos con la ley de cada
 *      uno encendida en el tablero de leyes y la prueba con x = 2 (32 = 2⁵).
 *   P2 ejemplo completo: (3x²y⁻³)² · x⁻⁵ → 9x⁴y⁻⁶ · x⁻⁵ → 9x⁻¹y⁻⁶ → 9/(xy⁶). Autoexplicación en el paso 3
 *      («¿qué ley convierte…?») y antes del 4 («¿qué factores bajan?»: 1/(9xy⁶) es el error real).
 *   P3 falta el último paso: (x³)² ÷ x¹⁰ → x⁶ ÷ x¹⁰ → x⁻⁴ → el estudiante escribe 1/x⁴.
 *   P4 tú solo: (5x⁻²)² · x³ = 25/x escrito (revisor rechaza x⁻¹ y nombra los errores) + la ficha.
 * Colores (plan §6): base = cian, exponente = rosa, coeficiente = ámbar; el exponente de afuera de un
 *   paréntesis en violeta (como en A7) y la ley del paso se enciende con borde violeta en el tablero.
 * Mascota: Teo (P1), como en A6–A9. Sin metáfora: el tablero de leyes es la lista de Stewart.
 * Números distintos de los Hacer de Gen (h09 usa (x³y⁻²)² · x⁻¹, x³ · x⁻⁵, (2x²)³, x⁷y²/(x³y⁵),
 *   (x⁻²y)³ · x⁸) y de A6–A9. Las respuestas escritas usan solo x: el revisor común evalúa una variable.
 * Respaldo: problema antes de la explicación (Kapur, 2008); ejemplos resueltos que se retiran (Renkl y
 *   Atkinson, 2003); autoexplicación con menú de razones (Aleven y Koedinger, 2002); refutación del error
 *   real (Kowalski y Taylor, 2009); señalización de lo relevante (Mayer, 2009); movimiento continuo
 *   (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.2, «simplificación de expresiones con
 *   exponentes» y «eliminación de exponentes negativos»; sílabo FIGO201I, sesión 8.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const cte = (c) => `\\htmlClass{t-cte}{${c}}`;
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });

/* ── El tablero de leyes: las cinco de Stewart; la del paso se enciende (violeta) ── */
export const LEYES = [
  { k: "prod", nombre: "Producto de igual base", tex: "a^m a^n = a^{m+n}" },
  { k: "coc", nombre: "Cociente de igual base", tex: "\\dfrac{a^m}{a^n} = a^{m-n}" },
  { k: "pp", nombre: "Potencia de una potencia", tex: "(a^m)^n = a^{mn}" },
  { k: "pr", nombre: "Potencia de un producto", tex: "(ab)^n = a^n b^n" },
  { k: "neg", nombre: "Exponente negativo", tex: "a^{-n} = \\dfrac{1}{a^n}" },
];
export function TableroLeyes({ activa, usadas = [] }) {
  return (
    <ul className="ea10-tablero" aria-label="Las leyes de los exponentes">
      {LEYES.map((l) => (
        <li key={l.k} className="ea10-ley" data-activa={activa === l.k ? "1" : "0"} data-usada={usadas.includes(l.k) ? "1" : "0"}
          aria-current={activa === l.k ? "step" : undefined}>
          <span className="ea10-ley-nombre">{l.nombre}</span>
          <span className="ea10-ley-tex"><M t={l.tex} /></span>
        </li>
      ))}
    </ul>
  );
}

/* ── P1 · (x⁴)² · x⁻³ (predice y revela, problema antes) ─────────────── */
const P1_FASES = [
  { partes: [t("p", `(${pot("x", 4)})^{\\htmlClass{t-cuad}{2}}`), op("m", "·"), t("n", pot("x", "-3"))], ley: null,
    rotulo: "Lo que Teo simplifica", lectura: "x a la 4, todo al cuadrado, por x a la menos 3" },
  { partes: [t("p8", pot("x", 8), { desde: "p" }), op("m", "·"), t("n", pot("x", "-3"))], ley: "pp",
    rotulo: "Paréntesis: 4 · 2 = 8", lectura: "x a la 8 por x a la menos 3" },
  { partes: [t("r", pot("x", 5), { desde: "p8" })], ley: "prod",
    rotulo: "Igual base: 8 + (−3) = 5", lectura: "x a la 5" },
];
const P1_PRUEBA = [
  { tex: `(${pot(2, 4)})^2 \\cdot ${pot(2, "-3")}`, v: "32", nota: "la original: 256 ÷ 8" },
  { tex: pot(2, 3), v: "8" },
  { tex: pot(2, 5), v: "32", bien: true },
  { tex: pot(2, 11), v: "2\\,048" },
];
function P1Orden({ listo }) {
  const q = Q("ea10-q1");
  const [elegida, setElegida] = useState(null);
  const [fase, setFase] = useState(0);
  const [prueba, setPrueba] = useState(false);
  const pizarra = useRef(null);
  /* Primero se lee la devolución; luego la pizarra sube a la vista y SOLO entonces corre la 1.ª ley
     (verificador, 1.ª ronda: el primer paso ocurría fuera de pantalla). */
  useEffect(() => {
    if (!elegida) return undefined;
    const t1 = setTimeout(() => pizarra.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), suave() ? 1700 : 40);
    const t2 = setTimeout(() => setFase(1), suave() ? 2500 : 80);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [elegida]);
  useEffect(() => {
    if (fase === 1) { const tt = setTimeout(() => setFase(2), suave() ? 2000 : 40); return () => clearTimeout(tt); }
    if (fase === 2) { const tt = setTimeout(() => setPrueba(true), suave() ? 1900 : 40); return () => clearTimeout(tt); }
    return undefined;
  }, [fase]);
  useEffect(() => { if (prueba) { const tt = setTimeout(listo, 1400); return () => clearTimeout(tt); } return undefined; }, [prueba]); // eslint-disable-line react-hooks/exhaustive-deps
  const f = P1_FASES[fase];
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">Dos leyes en la misma cuenta. Predice.</p>
      </div>
      <div className="pc-pizarra ea6-pizarra ea10-pizarra" ref={pizarra} aria-live="polite">
        <span className="pc-rotulo ea10-rotulo">{f.rotulo}</span>
        <div className="ea10-expr"><Expresion partes={f.partes} lectura={f.lectura} /></div>
        {elegida && <TableroLeyes activa={f.ley} usadas={P1_FASES.slice(1, fase + 1).map((g) => g.ley)} />}
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={[pot("x", 3), pot("x", 5), pot("x", 11)]} onElegir={(o) => setElegida((e) => e || o)} />
      {prueba && (
        <AlaVista>
          <div className="pc-pizarra ea10-prueba">
            <span className="pc-rotulo">Prueba con x = 2</span>
            {P1_PRUEBA.map((r) => (
              <p key={r.tex} className="ea10-fila-prueba" data-bien={r.bien ? "1" : "0"}>
                <span className="ea10-sin-corte"><M t={r.tex} /></span><span>=</span><span><M t={cte(r.v)} /></span>{r.nota && <small>{r.nota}</small>}
              </p>
            ))}
          </div>
          <p className="pc-porque">Cada paso usa <strong>una sola ley</strong>, la que pide la forma: un paréntesis elevado <strong>multiplica</strong> los exponentes; dos potencias de igual base que se multiplican los <strong>suman</strong>.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo: (3x²y⁻³)² · x⁻⁵ ──────────────────────────── */
const y = (n) => `\\htmlClass{t-lin}{y}^{\\htmlClass{t-fac}{${n}}}`;
const PASOS_P2 = [
  { lectura: "3 x al cuadrado y a la menos 3, todo al cuadrado, por x a la menos 5",
    partes: [t("par", `(${cte(3)}${pot("x", 2)}${y("-3")})^{\\htmlClass{t-cuad}{2}}`), op("m", "·"), t("x5", pot("x", "-5"))],
    porque: "Hay un paréntesis elevado, dos potencias de x y exponentes negativos. Se usa una ley por paso." },
  { lectura: "9 x a la 4, y a la menos 6, por x a la menos 5",
    partes: [t("c", cte(9), { desde: "par" }), t("x4", pot("x", 4), { desde: "par" }), t("y6", y("-6"), { desde: "par" }), op("m", "·"), t("x5", pot("x", "-5"))],
    porque: "Potencia de un producto: el 2 de afuera eleva cada factor. 3² = 9, (x²)² = x⁴ y (y⁻³)² = y⁻⁶." },
  { lectura: "9 x a la menos 1, y a la menos 6",
    partes: [t("c", cte(9)), t("x1", pot("x", "-1"), { desde: "x4" }), t("y6", y("-6"))],
    porque: "La y es otra base: se queda igual.",
    pregunta: Q("ea10-q2") },
  { lectura: "9 x a la menos 1, y a la menos 6",
    partes: [t("c", cte(9)), t("x1", pot("x", "-1")), t("y6", y("-6"))],
    porque: "Cada base aparece una vez. Falta dejar los exponentes positivos.",
    pregunta: Q("ea10-q3") },
  { lectura: "9 sobre x por y a la 6",
    partes: [t("f", `\\dfrac{${cte(9)}}{\\htmlClass{t-lin}{x}\\,${y(6)}}`, { desde: "c" })],
    porque: "Exponente negativo: x⁻¹ = 1/x y y⁻⁶ = 1/y⁶ bajan con exponente positivo. El 9 (9¹) se queda arriba." },
];
function P2Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos ea10-pasos">
      <p className="pc-contexto">Ejemplo resuelto: simplificar y dejar todos los exponentes positivos (x y y distintos de 0).</p>
      <PasoAPaso pasos={PASOS_P2} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">Simplificada: <strong>cada base una vez</strong> y <strong>todos los exponentes positivos</strong>. Solo bajan los factores con exponente negativo.</p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P3 · Falta el último paso: (x³)² ÷ x¹⁰ ──────────────────────────── */
const TECLAS_EXP = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "/", l: "a/b", a: "Raya de fracción" }, { v: "−", l: "−" },
  { v: "(", l: "(" }, { v: ")", l: ")" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const P3_RES = {
  respuesta: "1/x^4", pideFactorizada: false,
  sinOperar: "\\^\\(?-|x.*x|\\*",
  mensajeSinOperar: "Es la misma expresión, pero queda un exponente negativo o más de una x. Escríbela como 1/algo, con exponente positivo.",
  alAcertar: "Eso: x⁻⁴ = 1/x⁴. Una sola x y el exponente positivo.",
  errores: [
    { expresion: "-x^4", codigo: "E-A9", mensaje: "El exponente negativo no vuelve negativo el resultado: manda la potencia abajo. x⁻⁴ = 1/x⁴." },
    { expresion: "x^4", codigo: "E-A10a", mensaje: "Cambiaste el signo del exponente, pero la potencia se queda arriba. El exponente negativo la manda abajo: 1/x⁴." },
    { expresion: "-1/x^4", codigo: "E-A9d", mensaje: "El x⁴ abajo va bien, pero sin signo menos: x⁻⁴ es positivo con cualquier x." },
    { expresion: "1/x^-4", codigo: "E-A10b", mensaje: "Bajó, pero con el exponente negativo todavía. Al bajar, el exponente queda positivo: 1/x⁴." },
  ],
};
const PASOS_P3 = [
  { lectura: "x a la 3, todo al cuadrado, dividido entre x a la 10",
    partes: [t("p", `(${pot("x", 3)})^{\\htmlClass{t-cuad}{2}}`), op("d", "÷"), t("d10", pot("x", 10))],
    porque: "Un paréntesis elevado y una división de igual base. El último paso te toca." },
  { lectura: "x a la 6 dividido entre x a la 10",
    partes: [t("x6", pot("x", 6), { desde: "p" }), op("d", "÷"), t("d10", pot("x", 10))],
    porque: "Potencia de una potencia: (x³)² = x⁶, porque 3 · 2 = 6. Los exponentes se multiplican." },
  { lectura: "x a la menos 4",
    partes: [t("x4", pot("x", "-4"), { desde: "x6" })],
    porque: "Cociente de igual base: x⁶ ÷ x¹⁰ = x⁻⁴, porque 6 − 10 = −4. Aún queda un exponente negativo." },
  { lectura: "1 sobre x a la 4",
    partes: [t("f", `\\dfrac{${cte(1)}}{${pot("x", 4)}}`, { desde: "x4" })],
    hueco: { q: Q("ea10-q4"), teclas: TECLAS_EXP, placeholder: "Usa / y ^", ejercicio: P3_RES },
    porque: "Exponente negativo: x⁻⁴ = 1/x⁴. Ahora sí: una sola x y exponente positivo." },
];
function P3UnPaso({ listo }) {
  return (
    <div className="nr-n9-pasos ea10-pasos">
      <p className="pc-contexto">Ejemplo resuelto con un paso que te toca a ti (x distinto de 0).</p>
      <PasoAPaso pasos={PASOS_P3} onFin={listo} />
    </div>
  );
}

/* ── P4 · Tú solo: (5x⁻²)² · x³ + la ficha ──────────────────────────── */
const P4_RES = {
  respuesta: "25/x", pideFactorizada: false,
  sinOperar: "\\^\\(?-|x.*x|\\*|\\(",
  mensajeSinOperar: "Es la misma expresión, pero aún queda un exponente negativo, un paréntesis o más de una x. Déjala como un número sobre una potencia de\u00A0x.",
  alAcertar: "Eso: (5x⁻²)² = 25x⁻⁴; x⁻⁴ · x³ = x⁻¹; y 25x⁻¹ = 25/x. El 25 se queda arriba.",
  errores: [
    { expresion: "1/(25x)", codigo: "E-A10c", mensaje: "Solo baja el factor con exponente negativo, x⁻¹. El 25 tiene exponente positivo: se queda arriba." },
    { expresion: "x/25", codigo: "E-A10c", mensaje: "Si quisiste escribir 1/(25x): el 25 no baja, porque su exponente es positivo. Solo x⁻¹ pasa abajo." },
    { expresion: "5/x", codigo: "E-A8", mensaje: "El cuadrado de afuera también eleva al 5: 5² = 25." },
    { expresion: "10/x", codigo: "E-A8b", mensaje: "5² es 5 · 5 = 25, no 5 · 2." },
    { expresion: "25x", codigo: "E-A9", mensaje: "x⁻¹ no es x: el exponente negativo manda la x abajo. 25x⁻¹ = 25/x." },
    { expresion: "25x^3", codigo: "E-A7", mensaje: "En el paréntesis elevado se multiplica: (x⁻²)² = x⁻⁴, no x⁰. Luego −4 + 3 = −1." },
    { expresion: "25/x^7", codigo: "E-A6", mensaje: "x⁻⁴ · x³: los exponentes se suman con su signo, −4 + 3 = −1, no −7." },
  ],
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra ea10-p4">
        <span className="pc-rotulo">Tú solo · simplifica</span>
        <p className="ea-linea ea-grande"><M t={`(${cte(5)}${pot("x", "-2")})^{\\htmlClass{t-cuad}{2}} \\cdot ${pot("x", 3)}`} /></p>
      </div>
      <EntradaMate q={Q("ea10-q5")} datos={false} etiqueta="Tu respuesta" placeholder="Usa / y ^" teclas={TECLAS_EXP} ejercicio={P4_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Simplificar expresiones con exponentes" boton="Ver la ficha: simplificar expresiones con exponentes"
            definicion={<>Una expresión con exponentes está <strong>simplificada</strong> cuando <strong>cada base aparece una sola vez</strong> y <strong>todos los exponentes son positivos</strong>. Se llega con <strong>una ley por paso</strong>: producto y cociente de igual base, potencia de una potencia, potencia de un producto y exponente negativo <span className="nr-sin-corte">(<M t="a^{-n} = \dfrac{1}{a^n}" />)</span>. Las bases, distintas de 0.</>}
            ejemplos={[
              { tex: "x^5 \\cdot x^{-7} = x^{-2} = \\dfrac{1}{x^2}", nota: "Se suman: 5 + (−7) = −2; luego baja." },
              { tex: "(2x^{-1})^3 = 8x^{-3} = \\dfrac{8}{x^3}", nota: "El 8 se queda arriba; solo baja la x." },
              { tex: "\\dfrac{x^{-3}}{y^{-2}} = \\dfrac{y^2}{x^3}", nota: "Cada factor con exponente negativo cambia de piso." },
            ]}
            contraejemplos={[
              { tex: "6x^{-1}", nota: "Es 6/x, no 1/(6x): el 6 no tiene exponente negativo." },
              { tex: "(x^2)^3", nota: "Es x⁶, no x⁵: el paréntesis elevado multiplica." },
              { tex: "x^3y^{-2}", nota: "Aún no está simplificada: queda y⁻². Es x³/y²." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A10 = {
  id: "pc-ea-a10-simplificar-exponentes",
  etiqueta: "precalculo/simplificar-exponentes",
  titulo: "Simplificar con varias leyes",
  pantallas: [
    { C: P1Orden, titulo: "Dos leyes en una cuenta" },
    { C: P2Ejemplo, titulo: "Una ley por paso" },
    { C: P3UnPaso, titulo: "El último paso es tuyo" },
    { C: P4Solo, titulo: "Ahora simplificas tú" },
  ],
};

export default function A10Simplificar(props) {
  return <Aprender rotulo="Expresiones algebraicas · A10" titulo={A10.titulo} etiqueta={A10.etiqueta} pantallas={A10.pantallas} {...props} />;
}
