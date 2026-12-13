import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Expresion from "../comun/Expresion.jsx";
import Mascota from "../../components/Mascota.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q, Stepper, TECLAS_FRAC } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { pot } from "./A6Exponentes.jsx";
import { PrediccionAVista } from "./A8Cero.jsx";
import { TableroLeyes } from "./A10Simplificar.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A11 · Exponentes fraccionarios y radicales
 *   concepto: precalculo/exponentes-fraccionarios   id: pc-ea-a11-exponentes-fraccionarios
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A11). Subtema: leyes-exponentes (sesión 8).
 * Bases: A6 (producto de igual base), A7 (potencia de una potencia), T1 N3 (potencias y raíces)
 *   → precalculo/leyes-exponentes y precalculo/potencias-y-raices.
 * Idea: a^(1/n) es la raíz n-ésima de a, y no a/n. El porqué sale de las leyes que ya se vieron: n copias
 *   de a^(1/n) suman exponente 1 (A6), así que su producto es a; y a^(m/n) = (a^(1/n))^m por la potencia de
 *   una potencia (A7).
 * Lo que confunde (plan, E-A11): leer el exponente ½ como «dividir entre 2» (x^(1/2) = x/2; 8^(2/3) = 16/3).
 * Formato (plan): FICHA con el porqué; se arma con un predice y revela (problema antes), un simulador de
 *   copias, un ejemplo resuelto que se retira y un «tú solo» escrito, y cierra con la ficha.
 *   P1 predice y revela de E-A11: 100^(1/2) (50, 10 o 10 000). Dos copias de 100^(1/2) se juntan con la ley
 *      del producto (tablero de A10 encendido) en 100^1; el cuadrado de área 100 tiene lado 10.
 *   P2 simulador: 64^(1/n) con n = 2 o 3; n copias del número que pruebas; los exponentes 1/n suman 1.
 *      Tarea: con n = 3, el número que da 64. Luego 81^(1/4) a mano (fuera del simulador, se dice).
 *   P3 ejemplo completo: 27^(2/3) → (27^(1/3))² → 3² → 9, con autoexplicación de la ley (A7) y del valor de
 *      27^(1/3) ANTES del paso que lo muestra (el error real 27 ÷ 3 = 9 como distractor).
 *   P4 el final es tuyo: 16^(3/4) → (16^(1/4))³ → el estudiante escribe 8 (raíz y potencia en una cuenta).
 *   P5 tú solo: √x · ∛x = x^? (escribe el exponente, 5/6) + la ficha.
 * Colores (plan §6): base = cian, exponente = rosa, valor = ámbar; el exponente de afuera de un paréntesis
 *   en violeta (como en A7 y A10). Las copias del simulador, en violeta (cuentan como el n de A7).
 * Mascota: Teo (P1), como en A6–A10. Sin metáfora: el cuadrado de área 100 es la definición de raíz.
 * Números distintos de los Hacer de Gen (h06 y h10 usan 9^(1/2) y 8^(2/3)) y de A1–A10.
 * Respaldo: problema antes de la explicación (Kapur, 2008); refutación del error real (Kowalski y Taylor,
 *   2009); ejemplos resueltos que se retiran (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y
 *   Koedinger, 2002); concreto → dibujo → símbolo con el mismo color (Fyfe y otros, 2014; Mayer, 2009).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.2, «exponentes racionales» y «radicales»
 *   (a^(1/n) = ⁿ√a; a^(m/n) = (ⁿ√a)^m; con n par, a ≥ 0); sílabo FIGO201I, sesión 8.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const cte = (c) => `\\htmlClass{t-cte}{${c}}`;
const fr = (a, b) => `${a}/${b}`; /* en el exponente, con raya: \frac arriba mide ~7 px a 320 */
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });

/* ── P1 · 100^(1/2) (predice y revela, problema antes) ─────────────── */
const MEDIO = fr(1, 2);
const P1_FASES = [
  { partes: [t("a", pot(100, MEDIO))], ley: null, rotulo: "En el informe", lectura: "100 elevado a un medio" },
  { partes: [t("a", pot(100, MEDIO)), op("m", "·"), t("b", pot(100, MEDIO), { desde: "a" })], ley: null,
    rotulo: "Dos copias del mismo número", lectura: "100 a la un medio por 100 a la un medio" },
  { partes: [t("s", pot(100, `${MEDIO} + ${MEDIO}`), { desde: "a" })], ley: "prod",
    rotulo: "Igual base: se suman los exponentes", lectura: "100 elevado a un medio más un medio" },
  { partes: [t("u", pot(100, 1), { desde: "s" }), op("i", "="), t("v", cte(100))], ley: "prod",
    rotulo: "Un medio más un medio: 1", lectura: "100 elevado a 1, igual a 100" },
];
const P1_PRUEBA = [
  { tex: "50 \\cdot 50", v: "2\\,500" },
  { tex: "10 \\cdot 10", v: "100", bien: true },
  { tex: "10\\,000 \\cdot 10\\,000", v: "100\\,000\\,000" },
];
/* El cuadrado de área 100: 10 × 10 cuadritos que aparecen fila a fila; el lado es 100^(1/2). */
function CuadradoArea({ visible }) {
  const c = 13;
  return (
    <figure className="ea11-cuadrado" data-visible={visible ? "1" : "0"}>
      <svg viewBox="-40 -4 176 178" role="img" aria-label="Cuadrado de 10 por 10 cuadritos: área 100, lado 10">
        {Array.from({ length: 100 }, (_, i) => (
          <rect key={i} className="ea11-celda" x={(i % 10) * c} y={Math.floor(i / 10) * c} width={c - 1.5} height={c - 1.5} rx="2"
            style={{ animationDelay: `${Math.floor(i / 10) * 70}ms` }} />
        ))}
        <line className="ea11-lado" x1="-8" y1="0" x2="-8" y2={10 * c - 1.5} />
        <line className="ea11-lado" x1="0" y1={10 * c + 6} x2={10 * c - 1.5} y2={10 * c + 6} />
        <text className="ea11-lado-num" x="-14" y={5 * c + 4} textAnchor="end">10</text>
        <text className="ea11-lado-num" x={5 * c} y={10 * c + 26} textAnchor="middle">10</text>
      </svg>
      <figcaption>Área <M t={cte(100)} /> · lado <M t={`${pot(100, MEDIO)} = ${cte(10)}`} /></figcaption>
    </figure>
  );
}
function P1Medio({ listo }) {
  const q = Q("ea11-q1");
  const [elegida, setElegida] = useState(null);
  const [fase, setFase] = useState(0);
  const [dibujo, setDibujo] = useState(false);
  const pizarra = useRef(null);
  /* Primero se lee la devolución; luego la pizarra sube y SOLO entonces corre la animación (lección de A10). */
  useEffect(() => {
    if (!elegida) return undefined;
    const t1 = setTimeout(() => pizarra.current?.scrollIntoView({ block: "start", behavior: suave() ? "smooth" : "auto" }), suave() ? 1700 : 40);
    const t2 = setTimeout(() => setFase(1), suave() ? 2500 : 80);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [elegida]);
  useEffect(() => {
    if (fase >= 1 && fase < 3) { const tt = setTimeout(() => setFase(fase + 1), suave() ? 1900 : 40); return () => clearTimeout(tt); }
    if (fase === 3) { const tt = setTimeout(() => setDibujo(true), suave() ? 1800 : 40); return () => clearTimeout(tt); }
    return undefined;
  }, [fase]);
  useEffect(() => { if (dibujo) { const tt = setTimeout(listo, 1600); return () => clearTimeout(tt); } return undefined; }, [dibujo]); // eslint-disable-line react-hooks/exhaustive-deps
  const f = P1_FASES[fase];
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">Un exponente que es una fracción. Predice.</p>
      </div>
      <div className="pc-pizarra ea6-pizarra ea10-pizarra" ref={pizarra} aria-live="polite">
        <span className="pc-rotulo ea10-rotulo">{f.rotulo}</span>
        <div className="ea10-expr ea11-expr"><Expresion partes={f.partes} lectura={f.lectura} /></div>
        {fase >= 2 && <TableroLeyes activa={f.ley} usadas={["prod"]} />}
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={[cte(50), cte(10), cte("10\\,000")]} onElegir={(o) => setElegida((e) => e || o)} />
      {dibujo && (
        <AlaVista>
          <CuadradoArea visible />
          <div className="pc-pizarra ea10-prueba">
            <span className="pc-rotulo">¿Qué número por sí mismo da 100?</span>
            {P1_PRUEBA.map((r) => (
              <p key={r.tex} className="ea10-fila-prueba" data-bien={r.bien ? "1" : "0"}>
                <span className="ea10-sin-corte"><M t={r.tex} /></span><span>=</span><span><M t={cte(r.v)} /></span>
              </p>
            ))}
          </div>
          <p className="pc-porque">Dos copias de <span className="nr-sin-corte"><M t={pot(100, MEDIO)} /></span> dan 100. Ese número es la <strong>raíz cuadrada</strong>: <span className="nr-sin-corte"><M t={`${pot(100, MEDIO)} = \\sqrt{100} = ${cte(10)}`} /></span>. El exponente ½ <strong>no divide entre 2</strong>.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Simulador: 64^(1/n) con n copias ────────────────────────── */
const N_TEX = { 2: "\\sqrt{64}", 3: "\\sqrt[3]{64}" };
function P2Copias({ listo }) {
  const [n, setN] = useState(2);
  const [c, setC] = useState(5);
  const [armo, setArmo] = useState(false);
  const [bien, setBien] = useState(false);
  const valor = c ** n;
  const da = valor === 64;
  useEffect(() => { if (n === 3 && c === 4) setArmo(true); }, [n, c]);
  const copias = Array.from({ length: n }, () => cte(c)).join(" \\cdot ");
  const sumaExp = Array.from({ length: n }, () => `\\htmlClass{t-fac}{${fr(1, n)}}`).join(" + ");
  return (
    <>
      <p className="pc-texto">El denominador del exponente dice <strong>cuántas copias</strong> hay que multiplicar para volver a 64. Prueba números.</p>
      <div className="pc-pizarra ea6-pizarra ea11-sim" aria-live="polite">
        <span className="pc-rotulo">Lo que buscas</span>
        <p className="ea-linea ea11-buscas"><M t={pot(64, fr(1, n))} /></p>
        <p className="ea-linea ea11-copias"><span className="ea11-n">{n} copias</span><M t={`${copias} = ${cte(valor)}`} /></p>
        <p className="ea-linea ea11-suma"><M t={`${sumaExp} = \\htmlClass{t-fac}{1}`} /></p>
        <p className="ea11-veredicto" data-da={da ? "1" : "0"}>
          {da ? <>Da 64: <M t={`${pot(64, fr(1, n))} = ${N_TEX[n]} = ${cte(c)}`} /></> : valor < 64 ? `Da ${valor}: no llega a 64` : `Da ${valor.toLocaleString("es-CO")}: se pasa de 64`}
        </p>
      </div>
      {!armo && <p className="pc-texto-2">Tarea: pon el denominador en 3 y busca el número que da 64.</p>}
      <div className="ea6-controles">
        <Stepper nombre="el denominador" etiqueta={<>Denominador <M t="n" /></>} valor={n} min={2} max={3} onCambio={setN} />
        <Stepper nombre="el número que pruebas" etiqueta={<>Número que pruebas</>} valor={c} min={1} max={9} onCambio={setC} />
      </div>
      {armo && (
        <AlaVista bloque="end">
          <p className="pc-porque">Con 3 copias: <span className="nr-sin-corte"><M t={`4 \\cdot 4 \\cdot 4 = 64`} /></span>. Por eso <span className="nr-sin-corte"><M t={`${pot(64, fr(1, 3))} = \\sqrt[3]{64}`} /></span>: el denominador <M t="n" /> es el <strong>índice de la raíz</strong>.</p>
          <EntradaMate q={Q("ea11-q2")} datos={false} etiqueta="Tu respuesta" placeholder="Un número" teclas={false} ejercicio={P2_RES} onBien={() => { setBien(true); listo(); }} />
          {bien && <p className="pc-texto-2">Cuatro copias de 3: <span style={{ whiteSpace: "nowrap" }}><M t="3 \cdot 3 \cdot 3 \cdot 3 = 81" />.</span></p>}
        </AlaVista>
      )}
    </>
  );
}
const P2_RES = {
  respuesta: "3", pideFactorizada: false,
  alAcertar: "Eso: 3 · 3 · 3 · 3 = 81, así que 81 elevado a ¼ es la raíz cuarta de 81: 3.",
  errores: [
    { expresion: "81/4", codigo: "E-A11", mensaje: "Así se dividió 81 entre 4. El exponente ¼ no divide: pide el número que, en 4 copias, da 81." },
    { expresion: "9", codigo: "E-A11b", mensaje: "9 · 9 = 81 son 2 copias: eso es la raíz cuadrada. Con ¼ son 4 copias." },
    { expresion: "27", codigo: "E-A11b", mensaje: "27 · 3 = 81, pero hacen falta 4 copias iguales del mismo número." },
  ],
};

/* ── P3 · Ejemplo completo: 27^(2/3) ──────────────────────────────── */
const fuera = (base, inner, m) => `(${pot(base, inner)})^{\\htmlClass{t-cuad}{${m}}}`;
const PASOS_P3 = [
  { lectura: "27 elevado a dos tercios",
    partes: [t("a", pot(27, fr(2, 3)))],
    porque: "El denominador 3 pide la raíz cúbica; el numerador 2, elevar al cuadrado." },
  { lectura: "27 a la un tercio, todo al cuadrado",
    partes: [t("p", fuera(27, fr(1, 3), 2), { desde: "a" })],
    porque: "El exponente 2/3 se reparte: una parte queda adentro y otra afuera del paréntesis.",
    pregunta: Q("ea11-q3") },
  { lectura: "raíz cúbica de 27, todo al cuadrado",
    partes: [t("q", `(\\sqrt[\\htmlClass{t-fac}{3}]{\\htmlClass{t-lin}{27}})^{\\htmlClass{t-cuad}{2}}`, { desde: "p" })],
    porque: "Lo de adentro, 27 elevado a 1/3, es la raíz cúbica de 27.",
    pregunta: Q("ea11-q4") },
  { lectura: "3 al cuadrado",
    partes: [t("r", `${cte(3)}^{\\htmlClass{t-cuad}{2}}`, { desde: "q" })],
    porque: "∛27 = 3, porque 3 · 3 · 3 = 27." },
  { lectura: "9",
    partes: [t("v", cte(9), { desde: "r" })],
    porque: "3² = 3 · 3 = 9. Así, 27 elevado a 2/3 da 9, y no 27 · 2/3 = 18." },
];
function P3Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <div className="nr-n9-pasos ea10-pasos ea11-pasos">
      <p className="pc-contexto">Ejemplo resuelto: un exponente con numerador distinto de 1.</p>
      <PasoAPaso pasos={PASOS_P3} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">El denominador es la <strong>raíz</strong>; el numerador, la <strong>potencia</strong>: <span className="nr-sin-corte"><M t={`a^{\\htmlClass{t-fac}{m/n}} = (\\sqrt[n]{a})^{\\htmlClass{t-cuad}{m}}`} /></span>.</p>
        </AlaVista>
      )}
    </div>
  );
}

/* ── P4 · Faltan dos pasos: 16^(3/4) ──────────────────────────────── */
const P4_RES = {
  respuesta: "8", pideFactorizada: false,
  alAcertar: "Eso: la raíz cuarta de 16 es 2 (2 · 2 · 2 · 2 = 16), y 2³ = 8.",
  errores: [
    { expresion: "12", codigo: "E-A11", mensaje: "Así se hizo 16 · 3/4. El exponente no multiplica a la base: el 4 de abajo pide la raíz cuarta." },
    { expresion: "64", codigo: "E-A11b", mensaje: "Sacaste la raíz cuadrada (4) y luego el cubo. El denominador es 4: raíz cuarta, ∜16 = 2." },
    { expresion: "6", codigo: "E-A8b", mensaje: "∜16 = 2 va bien, pero 2³ es 2 · 2 · 2 = 8, no 2 · 3." },
    { expresion: "2", codigo: "E-A11c", mensaje: "Esa es la raíz cuarta de 16. Falta el numerador: elevar ese 2 al cubo." },
    { expresion: "4096", codigo: "E-A11d", mensaje: "Elevaste 16 al cubo y olvidaste la raíz cuarta. Primero ∜16 = 2; luego 2³." },
  ],
};
const PASOS_P4 = [
  { lectura: "16 elevado a tres cuartos",
    partes: [t("a", pot(16, fr(3, 4)))],
    porque: "Denominador 4: raíz cuarta. Numerador 3: al cubo." },
  { lectura: "16 a la un cuarto, todo al cubo",
    partes: [t("p", fuera(16, fr(1, 4), 3), { desde: "a" })],
    porque: "Potencia de una potencia: (1/4) · 3 = 3/4." },
  { lectura: "8",
    partes: [t("v", cte(8), { desde: "p" })],
    hueco: { q: Q("ea11-q5"), teclas: false, placeholder: "Un número", ejercicio: P4_RES },
    porque: "∜16 = 2, porque 2 · 2 · 2 · 2 = 16; y 2³ = 8." },
];
function P4DosPasos({ listo }) {
  return (
    <div className="nr-n9-pasos ea10-pasos ea11-pasos">
      <p className="pc-contexto">Ejemplo resuelto: el final te toca a ti (la raíz y luego la potencia).</p>
      <PasoAPaso pasos={PASOS_P4} onFin={listo} />
    </div>
  );
}

/* ── P5 · Tú solo: √x · ∛x + la ficha ─────────────────────────────────
   Se escribe solo el exponente, como fracción: la vista previa común no pinta x^(5/6) (se pide a Erwin),
   y así lo que se evalúa es la idea (pasar a exponentes y sumarlos), no la sintaxis del paréntesis. */
const P5_RES = {
  respuesta: "5/6", pideFactorizada: false,
  sinOperar: "\\+",
  mensajeSinOperar: "Es el mismo número, pero falta hacer la suma: deja una sola fracción.",
  alAcertar: "Eso: √x es x elevado a 1/2, y ∛x, a 1/3. Igual base: se suman, 3/6 + 2/6 = 5/6.",
  errores: [
    { expresion: "1/6", codigo: "E-A6", mensaje: "Multiplicaste los exponentes. Al multiplicar potencias de igual base se suman: 1/2 + 1/3." },
    { expresion: "2/5", codigo: "E-N9", mensaje: "Sumaste arriba con arriba y abajo con abajo. Las fracciones se suman con denominador común: 3/6 + 2/6." },
    { expresion: "1/5", codigo: "E-A11e", mensaje: "√ y ∛ no se juntan en una raíz quinta. Pasa cada raíz a exponente (1/2 y 1/3) y súmalos." },
    { expresion: "2/6", codigo: "E-N9", mensaje: "El denominador común 6 va bien; arriba, 1/2 = 3/6 y 1/3 = 2/6: 3 + 2 = 5." },
    { expresion: "5", codigo: "E-A11f", mensaje: "Ese es el exponente de un número entero. El exponente es una fracción: 1/2 + 1/3." },
  ],
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra ea10-p4">
        <span className="pc-rotulo">Tú solo · una sola potencia</span>
        <p className="ea-linea ea-grande ea11-p5"><M t={`\\sqrt{\\htmlClass{t-lin}{x}} \\cdot \\sqrt[3]{\\htmlClass{t-lin}{x}} = \\htmlClass{t-lin}{x}^{\\htmlClass{t-fac}{\\boxed{?}}}`} /></p>
      </div>
      <EntradaMate q={Q("ea11-q6")} datos={false} etiqueta="El exponente" placeholder="a/b" teclas={TECLAS_FRAC} fraccion ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Exponentes fraccionarios y radicales" boton="Ver la ficha: exponentes fraccionarios"
            definicion={<>Para un entero <M t="n \ge 2" />, <span className="nr-sin-corte"><M t="a^{1/n} = \sqrt[n]{a}" /></span>: el número que, multiplicado <M t="n" /> veces por sí mismo, da <M t="a" />. Y <span className="nr-sin-corte"><M t="a^{m/n} = (\sqrt[n]{a})^m" /></span>. Con <M t="n" /> par, <M t="a \ge 0" />. Las leyes de los exponentes siguen valiendo.</>}
            ejemplos={[
              { tex: "49^{1/2} = \\sqrt{49} = 7", nota: "Porque 7 · 7 = 49." },
              { tex: "125^{2/3} = 5^2 = 25", nota: "Raíz cúbica: 5; al cuadrado: 25." },
              { tex: "(-8)^{1/3} = -2", nota: "Con n impar, la base puede ser negativa." },
            ]}
            contraejemplos={[
              { tex: "x^{1/2} \\ne \\dfrac{x}{2}", nota: "Con x = 16: √16 = 4, pero 16/2 = 8." },
              { tex: "36^{1/2} \\ne 18", nota: "Es 6: la raíz, no la mitad." },
              { tex: "(-9)^{1/2}", nota: "No es un número real: ningún real por sí mismo da −9." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A11 = {
  id: "pc-ea-a11-exponentes-fraccionarios",
  etiqueta: "precalculo/exponentes-fraccionarios",
  titulo: "Exponentes fraccionarios y radicales",
  pantallas: [
    { C: P1Medio, titulo: "Un exponente que es fracción" },
    { C: P2Copias, titulo: "El denominador cuenta copias" },
    { C: P3Ejemplo, titulo: "Raíz y potencia en un exponente" },
    { C: P4DosPasos, titulo: "El final es tuyo" },
    { C: P5Solo, titulo: "Ahora escribes tú" },
  ],
};

export default function A11Fraccionarios(props) {
  return <Aprender rotulo="Expresiones algebraicas · A11" titulo={A11.titulo} etiqueta={A11.etiqueta} pantallas={A11.pantallas} {...props} />;
}
