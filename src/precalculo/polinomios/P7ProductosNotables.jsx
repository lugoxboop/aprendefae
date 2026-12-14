import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Expresion from "../comun/Expresion.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionAVista } from "../expresiones-algebraicas/A8Cero.jsx";
import { AlaVistaTras } from "./P2MonomioPolinomio.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "./polinomios.css";

/*
 * P7 · Productos notables como atajo   concepto: precalculo/productos-notables   id: pc-po-a07-productos-notables
 * Plan: temas/precalculo/polinomios/plan.md (P7). Subtema: productos-notables (sesión 12 del sílabo).
 * Idea: reconocer QUÉ forma tiene un producto antes de multiplicar. Lo que confunde (plan): multiplicar
 *   todo a mano o aplicar el molde equivocado. Formato (plan): FICHA «¿qué forma tiene?» con ejemplos y
 *   contraejemplos (definición/clasificación), armada como un Aprender corto:
 *   P1 predice y revela (problema antes): (x + 7)(7 − x), el molde disfrazado por el orden. Rejilla 2×2
 *      (x² − 49, 49 − x², 49 + x², x² − 14x + 49). Revelación: el 7 y la x VIAJAN a cambiar de lugar
 *      (x + 7 = 7 + x) → mismos términos, signos opuestos → a² − b² con a = 7 y b = x → 49 − x².
 *      Cierre numérico con x = 10 (−51 contra +51).
 *   P2 clasificador: seis productos, cada uno se clasifica ANTES de ver nada (cuadrado de un binomio,
 *      suma por diferencia, cubo de un binomio o ninguno). El error recibe la pista que lo desmonta; el
 *      acierto, la pista y el desarrollo con su molde. Al final, las tres preguntas que se hacen.
 *   P3 contraejemplo «¿quién tiene razón?» (autoexplicación con errores reales): (x + 6)(x − 1), Sofía
 *      usa el molde que no aplica; Teo multiplica.
 *   P4 tú solo: (5 + 2x)(2x + 5) = 4x² + 20x + 25 escrito (revisor nombra E-P4, E-P5, el 2 y E-P1) +
 *      la ficha «¿Qué forma tiene?» con los tres moldes, ejemplos y contraejemplos.
 * Colores (plan §6): grado 2 violeta (en el cubo, los de P6: x³ violeta, x² cian, x rosa), término con x cian, número ámbar. A la x de grado 1 se le deja el
 *   cian en los factores; al elevarla, pasa a violeta (cambia de grado). Mascota: ninguna (plan §6).
 * Números distintos de los Hacer de Gen (h04: (x ± 3), (2x + 1)², (a + 5)(a − 5), (y − 4)²; h06: (x − 5)²,
 *   (3x + 2)(3x − 2), (x + 2)(x + 5), (x + 2)³, (x − 1)³) y de las fichas de P4–P6.
 * Respaldo: problema antes de la explicación (Kapur, 2008); comparar ejemplos y contraejemplos para
 *   aprender a reconocer la estructura (Rittle-Johnson y Star, 2007; Alfieri, Nokes-Letts y Richey, 2013);
 *   práctica mezclada que obliga a decidir el método (Rohrer y Taylor, 2007); retroalimentación por error
 *   (Hattie y Timperley, 2007); autoexplicación con menú (Aleven y Koedinger, 2002); movimiento continuo
 *   de los términos (regla 7, criterio); mismo color por término (Mayer, 2009, señalización).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3, «fórmulas de productos especiales»
 *   ((A + B)², (A − B)², (A + B)(A − B), (A ± B)³); sílabo FIGO201I, sesión 12.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const cu = (s) => `\\htmlClass{t-cuad}{${s}}`;
const li = (s) => `\\htmlClass{t-lin}{${s}}`;
const ct = (s) => `\\htmlClass{t-cte}{${s}}`;
const bajar = (ref, bloque = "end") => ref.current?.scrollIntoView({ block: bloque, behavior: suave() ? "smooth" : "auto" });

function useFases(hasta, corre, pausa = 1600) {
  const [f, setF] = useState(0);
  useEffect(() => {
    if (!corre || f >= hasta) return undefined;
    const tt = setTimeout(() => setF(f + 1), f === 0 ? 300 : suave() ? pausa : 60);
    return () => clearTimeout(tt);
  }, [corre, f, hasta, pausa]);
  return f;
}

/* ── P1 · (x + 7)(7 − x): el molde disfrazado por el orden ─────────── */
function partesP1(fase) {
  const segundo = [{ k: "C", tex: `(${ct("7")}` }, { k: "o2", op: "-" }, { k: "D", tex: `${li("x")})` }];
  if (fase <= 0) return [{ k: "A", tex: `(${li("x")}` }, { k: "o1", op: "+" }, { k: "B", tex: `${ct("7")})` }, ...segundo];
  if (fase <= 2) return [{ k: "B2", tex: `(${ct("7")}`, desde: "B" }, { k: "o1", op: "+" }, { k: "A2", tex: `${li("x")})`, desde: "A" }, ...segundo];
  if (fase === 3) return [{ k: "a2", tex: `${ct("7")}^2`, desde: "C" }, { k: "o", op: "-" }, { k: "b2", tex: cu("x^2"), desde: "D" }];
  return [{ k: "r", tex: ct("49"), desde: "a2" }, { k: "o", op: "-" }, { k: "b2", tex: cu("x^2") }];
}
const ROTULO_P1 = ["Uno suma, otro resta", "Primero: x + 7 = 7 + x", "Mismos términos, signos opuestos", "Es suma por diferencia", "El que resta va segundo"];
const FRASE_P1 = [
  "",
  "Sumar no depende del orden: el 7 y la x cambian de lugar.",
  "Los dos factores tienen 7 y x; uno suma la x y el otro la resta.",
  "Molde a² − b², con a = 7 y b = x.",
  "",
];
function P1Disfraz({ listo }) {
  const q = Q("po7-q1");
  const [op, setOp] = useState(null);
  const [corre, setCorre] = useState(false);
  const pizarra = useRef(null);
  const fase = useFases(4, corre, 2000);
  useEffect(() => {
    if (!op) return undefined;
    const t1 = setTimeout(() => bajar(pizarra), suave() ? 1500 : 30);
    const t2 = setTimeout(() => setCorre(true), suave() ? 2200 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [op]);
  useEffect(() => {
    if (fase < 1) return undefined;
    const t = setTimeout(() => bajar(pizarra), 150);
    return () => clearTimeout(t);
  }, [fase]);
  const fin = fase >= 4;
  useEffect(() => { if (fin) { const tt = setTimeout(listo, 2400); return () => clearTimeout(tt); } return undefined; }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-globo po4-globo">Antes de seguir: predice.</p>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={["x^2 - 49", "49 - x^2", "49 + x^2", "x^2 - 14x + 49"]} onElegir={(o) => setOp((e) => e || o)} />
      <div className="pc-pizarra po2-pizarra po7-pizarra" ref={pizarra} style={{ scrollMarginBottom: 96 }} aria-live="polite">
        <span className="pc-rotulo">{ROTULO_P1[fase]}</span>
        <div className="po2-expr po7-expr" aria-hidden="true"><Expresion partes={partesP1(fase)} lectura="" sinCorte /></div>
        {FRASE_P1[fase] && <p className="po2-cuenta">{FRASE_P1[fase]}</p>}
      </div>
      {fin && (
        <AlaVistaTras ms={900}>
          <p className="pc-porque">Con x = 10: <span className="nr-sin-corte">(17)(−3) = −51</span> y <span className="nr-sin-corte">49 − 100 = −51</span>. En cambio, <span className="nr-sin-corte">x² − 49</span> daría +51.</p>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · ¿Qué forma tiene? Seis productos para clasificar ─────────── */
const FORMAS = [
  { k: "cuad", l: "Cuadrado de un binomio" },
  { k: "dif", l: "Suma por diferencia" },
  { k: "cubo", l: "Cubo de un binomio" },
  { k: "nada", l: "Ninguno: se multiplica" },
];
const ITEMS = [
  { tex: `(${li("x")} - ${ct("8")})^2`, lee: "x menos 8, al cuadrado", forma: "cuad",
    bien: "Un binomio elevado al cuadrado.", des: `${cu("x^2")} - ${li("16x")} + ${ct("64")}`,
    mal: { dif: "Hay un solo binomio, elevado a 2: no son dos factores, uno sumando y otro restando.", cubo: "El exponente es 2, no 3.", nada: "Sí tiene molde: es un binomio al cuadrado." } },
  { tex: `(${li("x")} + ${ct("4")})(${li("x")} + ${ct("4")})`, lee: "x más 4, por x más 4", forma: "cuad",
    bien: "Los dos factores son el mismo binomio: es (x + 4)².", des: `${cu("x^2")} + ${li("8x")} + ${ct("16")}`,
    mal: { dif: "Los dos llevan +. Para suma por diferencia, uno debe restar.", cubo: "Son dos factores, no tres.", nada: "Mira los dos factores: son el mismo binomio." } },
  { tex: `(${li("x")} - ${ct("3")})^3`, lee: "x menos 3, al cubo", forma: "cubo",
    bien: "Un binomio elevado al cubo.", des: `${cu("x^3")} - ${li("9x^2")} + \\htmlClass{t-fac}{27x} - ${ct("27")}`,
    mal: { cuad: "El exponente es 3: son tres factores iguales.", dif: "Es un solo binomio al cubo, no dos factores con signos opuestos.", nada: "Sí tiene molde: es un binomio al cubo." } },
  { tex: `(${li("2x")} + ${ct("3")})(${li("x")} - ${ct("3")})`, lee: "2 x más 3, por x menos 3", forma: "nada",
    bien: "Uno suma y otro resta, pero 2x y x son distintos: se multiplica (P3).", des: `${cu("2x^2")} - ${li("3x")} - ${ct("9")}`,
    mal: { cuad: "Los dos factores son distintos: uno tiene 2x y el otro x.", dif: "Hay un + y un −, pero los términos con x son distintos: 2x y x.", cubo: "Son dos factores, no un cubo." } },
  { tex: `(${ct("1")} - ${li("3x")})(${li("3x")} + ${ct("1")})`, lee: "1 menos 3 x, por 3 x más 1", forma: "dif",
    bien: "3x + 1 = 1 + 3x: los mismos términos, uno restando y otro sumando.", des: `${ct("1")} - ${cu("9x^2")}`,
    mal: { cuad: "No son iguales: en uno 3x resta y en el otro suma.", cubo: "Son dos factores, no un cubo.", nada: "Reordena: 3x + 1 = 1 + 3x. Quedan los mismos términos con signos opuestos." } },
  { tex: `(${cu("x^2")} + ${ct("5")})(${cu("x^2")} - ${ct("5")})`, lee: "x al cuadrado más 5, por x al cuadrado menos 5", forma: "dif",
    bien: "Mismos términos, x² y 5, con signos opuestos. Aquí a = x², y (x²)² = x⁴.", des: `${cu("x^4")} - ${ct("25")}`,
    mal: { cuad: "Uno suma y el otro resta: no son el mismo binomio.", cubo: "El x² no lo vuelve cubo: son dos factores.", nada: "Mismos términos, x² y 5, con signos opuestos: sí tiene molde." } },
];
function P2Clasificar({ listo }) {
  const [i, setI] = useState(0);
  const [mal, setMal] = useState([]);
  const [bien, setBien] = useState(false);
  const [fin, setFin] = useState(false);
  const banda = useRef(null);
  const it = ITEMS[i];
  const elegida = mal.length ? mal[mal.length - 1] : null;
  useEffect(() => {
    if (!bien && !elegida) return undefined;
    const t = setTimeout(() => bajar(banda), 80);
    return () => clearTimeout(t);
  }, [bien, elegida]);
  useEffect(() => { if (fin) listo(); }, [fin]); // eslint-disable-line react-hooks/exhaustive-deps
  const elegir = (k) => {
    if (bien) return;
    if (k === it.forma) setBien(true);
    else setMal((m) => [...m, k]);
  };
  const siguiente = () => {
    if (i === ITEMS.length - 1) { setFin(true); return; }
    setI(i + 1); setMal([]); setBien(false);
  };
  return (
    <>
      <p className="pc-texto">Antes de multiplicar, mira la forma. Toca qué molde tiene cada producto: se responde con los botones.</p>
      <div className="pc-pizarra po7-pizarra">
        <span className="pc-rotulo">Producto {i + 1} de {ITEMS.length}</span>
        <p className="ea-linea po7-item" role="img" aria-label={it.lee}><M t={it.tex} /></p>
      </div>
      <div className="pc-opciones po7-formas" role="group" aria-label="¿Qué forma tiene?">
        {FORMAS.map((f) => {
          const esMal = mal.includes(f.k), esBien = bien && f.k === it.forma;
          return (
            <button key={f.k} type="button" className="pc-opcion po7-forma" aria-pressed={esMal || esBien} data-bien={esBien ? "1" : esMal ? "0" : undefined}
              disabled={bien && !esBien} onClick={() => elegir(f.k)}>{f.l}</button>
          );
        })}
      </div>
      <div ref={banda} style={{ scrollMarginBottom: 96 }}>
        {bien ? (
          <div className="po7-acierto">
            <Banda tipo="bien">{it.bien}</Banda>
            <p className="ea-linea po7-des"><M t={`= ${it.des}`} /></p>
            {!fin && <button type="button" className="pc-boton po7-sig" onClick={siguiente}>{i === ITEMS.length - 1 ? "Ver las tres preguntas" : "Siguiente producto"}</button>}
          </div>
        ) : elegida && <Banda tipo="error" key={elegida}>{it.mal[elegida]}</Banda>}
      </div>
      {fin && (
        <AlaVistaTras ms={300}>
          <p className="pc-porque"><strong>Las tres preguntas, en orden:</strong></p>
          <ol className="po7-preguntas">
            <li>¿Un binomio al cuadrado, o dos factores iguales? <strong>Cuadrado.</strong></li>
            <li>¿Los mismos dos términos, uno sumando y otro restando? <strong>Suma por diferencia.</strong></li>
            <li>¿Un binomio al cubo? <strong>Cubo.</strong></li>
          </ol>
          <p className="pc-porque">Si ninguna encaja, se multiplica término a término.</p>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · ¿Quién tiene razón? (x + 6)(x − 1) ─────────────────────── */
function P3Razon({ listo }) {
  const [ok, setOk] = useState(false);
  return (
    <>
      <div className="pc-pizarra po7-pizarra po7-hojas">
        <span className="pc-rotulo">Dos hojas, un producto</span>
        <p className="po7-hoja"><span className="po7-quien">Sofía</span><M t={`(${li("x")} + ${ct("6")})(${li("x")} - ${ct("1")}) = ${cu("x^2")} - ${ct("6")}`} /></p>
        <p className="po7-hoja"><span className="po7-quien">Teo</span><M t={`(${li("x")} + ${ct("6")})(${li("x")} - ${ct("1")}) = ${cu("x^2")} + ${li("5x")} - ${ct("6")}`} /></p>
      </div>
      <Autoexplicacion q={Q("po7-q2")} datos={false} onBien={() => { setOk(true); listo(); }} />
      {ok && (
        <AlaVista>
          <p className="pc-porque">Un molde es un atajo, no una regla para todo: primero se mira la forma. Si no encaja, multiplicar término a término siempre funciona.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · Tú solo: (5 + 2x)(2x + 5) + la ficha ─────────────────────── */
const TECLAS_POLI = [
  { v: "x", l: "x" }, { v: "^", l: "^" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];
const SIN_JUNTAR = "x\\^2.*x\\^2|x(?!\\^).*x(?!\\^)|\\(|\\*";
const P4_RES = {
  respuesta: "4x^2+20x+25", pideFactorizada: false, sinOperar: SIN_JUNTAR,
  mensajeSinOperar: "Es el mismo polinomio, pero aún queda algo por operar o por juntar. Deja tres términos, sin paréntesis.",
  alAcertar: "Eso: 5 + 2x = 2x + 5, así que es (2x + 5)². (2x)² = 4x², 2 · 2x · 5 = 20x y 5² = 25.",
  errores: [
    { expresion: "4x^2+25", codigo: "E-P4", mensaje: "Falta el término de en medio: es (2x + 5)², y el cuadrado de un binomio deja tres términos." },
    { expresion: "4x^2-25", codigo: "E-P7f", mensaje: "Ese es el molde de suma por diferencia, pero aquí los dos factores suman: 5 + 2x = 2x + 5. Es un cuadrado." },
    { expresion: "25-4x^2", codigo: "E-P7f", mensaje: "Ese es el molde de suma por diferencia, pero aquí los dos factores suman: 5 + 2x = 2x + 5. Es un cuadrado." },
    { expresion: "4x^2+10x+25", codigo: "E-P4", mensaje: "El de en medio lleva el 2 del molde: 2 · 2x · 5 = 20x." },
    { expresion: "2x^2+20x+25", codigo: "E-P1", mensaje: "(2x)² = 2x · 2x = 4x²: el 2 también se eleva." },
    { expresion: "2x^2+10x+25", codigo: "E-P1", mensaje: "(2x)² = 4x², y el de en medio es 2 · 2x · 5 = 20x." },
  ],
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · primero, la forma</span>
        <p className="ea-linea ea-grande"><M t={`(${ct("5")} + ${li("2x")})(${li("2x")} + ${ct("5")})`} /></p>
      </div>
      <p className="pc-texto">Los números van con el teclado de tu teléfono; las teclas de abajo traen x, ^ y los signos. Los términos, en el orden que quieras.</p>
      <EntradaMate q={Q("po7-q3")} datos={false} etiqueta="Sin paréntesis" placeholder="Ej.: x^2+3x" teclas={TECLAS_POLI} ejercicio={P4_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="¿Qué forma tiene? Productos notables" boton="Ver la ficha: ¿qué forma tiene?"
            definicion={<>Un <strong>producto notable</strong> tiene molde: su resultado se escribe sin multiplicar término a término. Antes, se mira la forma:
              <span className="nr-sin-corte po6-def-f"><M t="(a + b)^2 = a^2 + 2ab + b^2" /></span>
              <span className="nr-sin-corte po6-def-f"><M t="(a + b)(a - b) = a^2 - b^2" /></span>
              <span className="nr-sin-corte po6-def-f"><M t="(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3" /></span>
              Si no encaja en ninguno, se multiplica.</>}
            ejemplos={[
              { tex: "(x + 6)(6 + x) = (x + 6)^2", nota: "Mismo binomio en otro orden: cuadrado." },
              { tex: "(2x - 9)(2x + 9)", nota: "Mismos términos, signos opuestos: da 4x² − 81." },
              { tex: "(4 - x)(4 + x) = 16 - x^2", nota: "El que resta, x, va segundo." },
            ]}
            contraejemplos={[
              { tex: "(x + 6)(x - 1)", nota: "Signos opuestos, pero 6 y 1 son distintos: se multiplica." },
              { tex: "(x - 4)(x - 6)", nota: "Los dos restan, pero 4 y 6 son distintos: no es un cuadrado." },
              { tex: "(3x + 1)(x - 1)", nota: "3x y x son distintos: no hay molde." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const P7 = {
  id: "pc-po-a07-productos-notables",
  etiqueta: "precalculo/productos-notables",
  titulo: "Productos notables: ¿qué forma tiene?",
  pantallas: [
    { C: P1Disfraz, titulo: "El atajo de Teo" },
    { C: P2Clasificar, titulo: "¿Qué forma tiene?" },
    { C: P3Razon, titulo: "Sofía y Teo" },
    { C: P4Solo, titulo: "Ahora lo reconoces tú" },
  ],
};

export default function P7ProductosNotables(props) {
  return <Aprender rotulo="Operaciones con polinomios · P7" titulo={P7.titulo} etiqueta={P7.etiqueta} pantallas={P7.pantallas} {...props} />;
}
