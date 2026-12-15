import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "./R3Multiplicar.jsx";
import { Pasos } from "./R4Dividir.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-algebraicas/expresiones-algebraicas.css";
import "../polinomios/polinomios.css";
import "./expresiones-racionales.css";

/*
 * R6 · Mínimo común denominador   concepto: precalculo/mcd-algebraico
 *   id: pc-fr-a06-comun-denominador
 * Plan: temas/precalculo/expresiones-racionales/plan.md (R6). Subtema: suma-resta (sesión 22).
 * Bases: T1 N7 (m. c. m. con primos: cada primo con su exponente mayor) y factorización (T4).
 * Idea: el mínimo común denominador es el m. c. m. de los denominadores: se factoriza cada uno y se toma
 *   cada factor UNA vez, con su exponente mayor.
 * Lo que confunde (plan): multiplicar todos los denominadores siempre (sirve, pero sobra) y tomar los
 *   factores comunes sin el exponente mayor.
 * Formato (plan): EJEMPLO RESUELTO en PANTALLA PARTIDA: el m. c. m. de 4 y 6 con primos junto al de
 *   x² − 2x + 1 y x² − 1 con factores, con la MISMA tabla (TablaFactores) y los mismos colores. Antes, un
 *   problema (P1); después, el ejemplo se retira (P3 falta el último paso, P4 tú solo):
 *   P1 problema antes: Teo propone (x² − 25)(x + 5), Sofía x² − 25; ¿qué propuesta tiene a los dos
 *      denominadores como factores? (las dos) → la tabla muestra que x² − 25 ya trae el (x + 5): la de
 *      Teo lleva uno de más.
 *   P2 ejemplo completo (5 pasos); autoexplicación fr6-q2 ANTES de bajar los exponentes: ¿con qué
 *      exponente entra (x − 1)? (1 = «va una vez», 2 = el mayor, 3 = sumar, con los errores reales).
 *   P3 falta el último paso: x² + 4x y x² + 8x + 16, la tabla llena; el estudiante escribe x(x + 4)².
 *   P4 tú solo: 2x − 10 y x² − 10x + 25 → 2(x − 5)², + ficha.
 * Colores (plan §6): denominador ámbar (todas las celdas de la tabla son de denominadores); el factor que
 *   BAJA al común se enmarca en rosa (el rosa de T1 N7 y de factorización: el factor que se elige). El
 *   numerador cian solo aparece en la suma de P2. Coral solo para el error del estudiante. Lo «de más» de
 *   Teo va en tinta tenue y punteado, no en coral (no es un error del estudiante).
 * Nombre: «mínimo común denominador», siempre completo. Stewart lo abrevia MCD; en T1 «M. C. D.» es el
 *   máximo común divisor, así que aquí no se usa la sigla en pantalla (solo se aclara en la ficha).
 *   Decisión de Noether, 14-dic (anotada en la orden).
 * Mascota: Teo, el zorro que organiza la cumbre (P1). P2–P4 sin mascota (álgebra pura).
 * Números distintos de los Hacer de Gen (h06: x(x+1) y x(x−1); x² − 4 y x + 2; x²(x + 3) y x(x + 3)²;
 *   x² + 5x + 6 y x² − 9) y de R1–R5. Por eso no se usan los x² − 4 y x + 2 del borrador del plan.
 * Respaldo: problema antes de la explicación (Kapur, 2008; Loibl, Roll y Rummel, 2017); comparación con el
 *   caso numérico en pantalla partida (Richland, Zur y Holyoak, 2007; Rittle-Johnson y Star, 2007);
 *   ejemplos que se retiran (Renkl y Atkinson, 2003); autoexplicación con menú (Aleven y Koedinger, 2002);
 *   señalización con color y contigüidad (Mayer, 2009).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.4 («el mínimo común denominador (MCD) se
 *   encuentra factorizando cada denominador y tomando el producto de los distintos factores, usando la
 *   potencia más alta que aparezca en cualquiera de los factores»); sílabo FIGO201I, sesión 22. Cifras
 *   inventadas.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const num = (s) => `\\htmlClass{t-lin}{${s}}`;
const den = (s) => `\\htmlClass{t-cte}{${s}}`;
const fr = (a, b) => `\\dfrac{${num(a)}}{${den(b)}}`;
const pot = (tex, n) => (n === 1 ? tex : `${tex}^{${n}}`);

function FinTras({ ms, listo }) {
  useEffect(() => { const tt = setTimeout(listo, ms); return () => clearTimeout(tt); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/*
 * TablaFactores: una fila por denominador (ya factorizado), una columna por factor distinto. Con
 * `comun`, aparece la fila del común: de cada columna BAJA (se mueve, regla 7) la celda de exponente
 * mayor, que se enmarca en rosa en su fila. Sirve igual para números (primos) y para polinomios.
 *   factores [{ k, tex }] · filas [{ rot (TeX), e: { k: exponente } }] · lectura (para lectores de pantalla)
 * Exportado para R7 y R9.
 */
export function TablaFactores({ factores, filas, comun = false, rotComun = "Común", lectura, chica = false }) {
  const mayor = (k) => Math.max(...filas.map((f) => f.e[k] || 0));
  const origen = (k) => filas.findIndex((f) => (f.e[k] || 0) === mayor(k));
  /* La primera columna mide lo mismo en todas las filas (verificador, 1.ª ronda): ancho del rótulo más
     largo, estimado por sus caracteres visibles. */
  const largo = Math.max(...filas.map((f) => f.rot.replace(/\^\{?\d\}?|\s/g, "").length + (f.rot.match(/\^/g) || []).length * 0.4 + (f.rot.match(/[-+]/g) || []).length * 0.9));
  const rotw = `${Math.max(4.4, largo * 0.62 + 0.6).toFixed(2)}em`;
  return (
    <div className="fr6-tabla" data-chica={chica ? "1" : undefined} role="table" aria-label={lectura}
      style={{ "--cols": factores.length, "--rotw": rotw }}>
      <div className="fr6-fila fr6-cab" role="row">
        <span role="columnheader" className="fr6-rot">Factor</span>
        {factores.map((f) => <span role="columnheader" key={f.k} className="fr6-celda"><M t={f.tex} /></span>)}
      </div>
      {filas.map((fi, r) => (
        <div className="fr6-fila" role="row" key={r}>
          <span role="rowheader" className="fr6-rot"><M t={den(fi.rot)} /></span>
          {factores.map((f) => {
            const n = fi.e[f.k] || 0;
            return (
              <span role="cell" key={f.k} className="fr6-celda" data-hay={n ? "1" : "0"} data-elegido={comun && origen(f.k) === r ? "1" : undefined}>
                {n ? <M t={den(pot(f.tex, n))} /> : <span aria-label="no está">—</span>}
              </span>
            );
          })}
        </div>
      ))}
      {comun && (
        <div className="fr6-fila fr6-comun" role="row">
          <span role="rowheader" className="fr6-rot">{rotComun}</span>
          {factores.map((f, c) => (
            <span role="cell" key={f.k} className="fr6-celda fr6-baja" style={{ "--sube": filas.length - origen(f.k), animationDelay: `${c * 450}ms` }}>
              <M t={den(pot(f.tex, mayor(f.k)))} />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── P1 · ¿Qué propuesta sirve? (problema antes de la explicación) ─────── */
const FAC_P1 = [{ k: "a", tex: "(x - 5)" }, { k: "b", tex: "(x + 5)" }];
const FILAS_P1 = [{ rot: "x^2 - 25", e: { a: 1, b: 1 } }, { rot: "x + 5", e: { b: 1 } }];

function P1Propuestas({ listo }) {
  const q = Q("fr6-q1");
  const [op, setOp] = useState(null);
  const [fase, setFase] = useState(0);
  const revela = useRef(null);
  useEffect(() => {
    if (fase < 2) return undefined;
    const t = setTimeout(() => revela.current?.scrollIntoView({ block: "end", behavior: suave() ? "smooth" : "auto" }), 80);
    return () => clearTimeout(t);
  }, [fase]);
  useEffect(() => {
    if (!op) return undefined;
    const ts = [setTimeout(() => setFase(1), suave() ? 1500 : 30), setTimeout(() => setFase(2), suave() ? 3600 : 60), setTimeout(() => setFase(3), suave() ? 5600 : 90)];
    return () => ts.forEach(clearTimeout);
  }, [op]);
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que organiza la cumbre de la oficina" />
        <p className="pc-globo">Para sumar necesito un mismo denominador. ¿Cuáles sirven?</p>
      </div>
      <div className="pc-pizarra fr3-teo">
        <span className="pc-rotulo">La suma y las dos propuestas</span>
        <p className="fr3-linea"><M t={`${fr("1", "x^2 - 25")} + ${fr("3", "x + 5")}`} /></p>
        <p className="fr3-linea fr3-chica"><span className="fr4-quien">Teo</span> <M t={den("(x^2 - 25)(x + 5)")} /></p>
        <p className="fr3-linea fr3-chica"><span className="fr4-quien">Sofía</span> <M t={den("x^2 - 25")} /></p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(e) => setOp((v) => v || e)} />
      {op && fase >= 1 && (
        <AlaVistaTras ms={300}>
          <div className="pc-pizarra fr6-revela" ref={revela} style={{ scrollMarginBottom: 96 }}>
            <span className="pc-rotulo">Cada denominador, factorizado</span>
            <p className="fr3-linea fr3-chica"><M t={den("x^2 - 25 = (x - 5)(x + 5)")} /></p>
            <TablaFactores factores={FAC_P1} filas={FILAS_P1} comun={fase >= 2} rotComun="Sofía"
              lectura="x al cuadrado menos 25 tiene x menos 5 y x más 5; x más 5 tiene solo x más 5" />
            {fase >= 3 && (
              <div className="fr6-propuestas">
                <p className="fr3-linea fr3-chica"><span className="fr4-quien">Teo</span> <M t={`${den("(x - 5)(x + 5)")}\\htmlClass{fr6-demas}{(x + 5)}`} /></p>
                <p className="fr6-nota">El último <span className="nr-sin-corte">(x + 5)</span> de Teo está de más: el de <span className="nr-sin-corte">x² − 25</span> ya alcanza.</p>
              </div>
            )}
          </div>
          {fase >= 3 && (
            <AlaVistaTras ms={1200}>
              <p className="pc-porque">{pegar("Las dos sirven. La de Sofía es la más pequeña: no repite el (x + 5). Se llama mínimo común denominador. Con números pasa igual: para 1/6 + 1/3 sirven 18 y 6; el mínimo es 6.")}</p>
              <FinTras ms={1400} listo={listo} />
            </AlaVistaTras>
          )}
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo en pantalla partida ──────────────────────────── */
const FAC_N = [{ k: "2", tex: "2" }, { k: "3", tex: "3" }];
const FILAS_N = [{ rot: "4", e: { 2: 2 } }, { rot: "6", e: { 2: 1, 3: 1 } }];
const FAC_P2 = [{ k: "a", tex: "(x - 1)" }, { k: "b", tex: "(x + 1)" }];
const FILAS_P2 = [{ rot: "x^2 - 2x + 1", e: { a: 2 } }, { rot: "x^2 - 1", e: { a: 1, b: 1 } }];
const LEE_N = "4 tiene 2 al cuadrado; 6 tiene un 2 y un 3";
const LEE_P2 = "x al cuadrado menos 2 x más 1 tiene x menos 1 al cuadrado; x al cuadrado menos 1 tiene x menos 1 y x más 1";
const NUM_P2 = [
  `\\dfrac{1}{${den("4")}} + \\dfrac{1}{${den("6")}}`,
  `${den("4 = 2^2")} \\qquad ${den("6 = 2 \\cdot 3")}`,
  <TablaFactores key="n3" factores={FAC_N} filas={FILAS_N} lectura={LEE_N} chica />,
  <TablaFactores key="n4" factores={FAC_N} filas={FILAS_N} lectura={LEE_N} comun chica />,
  `${den("2^2 \\cdot 3 = 12")}`,
];
const PASOS_P2 = [
  { titulo: "Lo que piden", tex: `${fr("3", "x^2 - 2x + 1")} + ${fr("2", "x^2 - 1")}`,
    porque: "Para sumar hace falta un mismo denominador. Se busca el más pequeño que tenga a los dos denominadores como factores: el mínimo común denominador." },
  { titulo: "Factorizar cada denominador",
    vista: <p className="fr3-linea fr3-chica fr6-ajusta"><M t={`\\begin{aligned} ${den("x^2 - 2x + 1")} &= ${den("(x - 1)^2")} \\\\ ${den("x^2 - 1")} &= ${den("(x - 1)(x + 1)")} \\end{aligned}`} /></p>,
    porque: "Como los primos de un número. x² − 2x + 1 es un trinomio cuadrado perfecto; x² − 1, una diferencia de cuadrados." },
  { titulo: "Una columna por factor",
    vista: <TablaFactores factores={FAC_P2} filas={FILAS_P2} lectura={LEE_P2} />,
    porque: "Cada fila es un denominador y cada columna, un factor distinto. El denominador común debe contener cada fila entera.",
    pregunta: "fr6-q2" },
  { titulo: "Bajar el exponente mayor",
    vista: <TablaFactores factores={FAC_P2} filas={FILAS_P2} lectura={LEE_P2} comun />,
    porque: "(x − 1)² baja de la primera fila y (x + 1), de la segunda. Cada factor va una sola vez, con su exponente mayor." },
  { titulo: "El mínimo común denominador", tex: den("(x - 1)^2(x + 1)"),
    porque: "Contiene a los dos denominadores y nada de más. Multiplicarlos daba (x − 1)³(x + 1): también sirve, pero sobra un (x − 1), como 24 en vez de 12." },
];

function P2Ejemplo({ listo }) {
  const [fin, setFin] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo resuelto · los dos lados a la vez</span>
        <p className="fr3-linea fr3-chica"><M t={`\\dfrac{1}{${den("4")}} + \\dfrac{1}{${den("6")}}`} /></p>
        <p className="fr3-linea"><M t={`${fr("3", "x^2 - 2x + 1")} + ${fr("2", "x^2 - 1")}`} /></p>
        <p className="fr-leyenda-in fr3-ley"><span className="t-lin">numerador</span> · <span className="t-cte">denominador</span> · <span className="t-fac nr-sin-corte">el que baja al común</span></p>
      </div>
      <Pasos pasos={PASOS_P2} numeros={NUM_P2} onFin={() => { setFin(true); listo(); }} />
      {fin && (
        <AlaVista>
          <p className="pc-porque">El mismo método de los números: <strong>factorizar</strong> cada denominador y tomar cada factor <strong>una vez</strong>, con su exponente <strong>mayor</strong>.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Ejemplo al que le falta el último paso ────────────────────────── */
const FAC_P3 = [{ k: "a", tex: "x" }, { k: "b", tex: "(x + 4)" }];
const FILAS_P3 = [{ rot: "x^2 + 4x", e: { a: 1, b: 1 } }, { rot: "x^2 + 8x + 16", e: { b: 2 } }];
const LEE_P3 = "x al cuadrado más 4 x tiene x y x más 4; x al cuadrado más 8 x más 16 tiene x más 4 al cuadrado";
const PASOS_P3 = [
  { titulo: "Lo que piden", tex: `${fr("5", "x^2 + 4x")} - ${fr("1", "x^2 + 8x + 16")}`,
    porque: "Primero, el mínimo común denominador de x² + 4x y x² + 8x + 16." },
  { titulo: "Factorizar cada denominador",
    vista: <p className="fr3-linea fr3-chica fr6-ajusta"><M t={`\\begin{aligned} ${den("x^2 + 4x")} &= ${den("x(x + 4)")} \\\\ ${den("x^2 + 8x + 16")} &= ${den("(x + 4)^2")} \\end{aligned}`} /></p>,
    porque: "x² + 4x tiene factor común x; x² + 8x + 16 es un trinomio cuadrado perfecto." },
  { titulo: "Una columna por factor",
    vista: <TablaFactores factores={FAC_P3} filas={FILAS_P3} lectura={LEE_P3} />,
    porque: "Dos factores distintos: x y (x + 4). El último paso te toca." },
];
const EJ_P3 = {
  respuesta: "x(x+4)^2",
  alAcertar: "Eso: x baja de la primera fila y (x + 4)², de la segunda. Queda x(x + 4)².",
  errores: [
    { expresion: "x(x+4)", codigo: "E-R6b", mensaje: "Con un solo (x + 4), el segundo, (x + 4)², no cabe. Va el exponente mayor: (x + 4)²." },
    { expresion: "x(x+4)^3", codigo: "E-R6a", mensaje: "Sirve, pero sobra un (x + 4): sumaste los exponentes, como al multiplicar los denominadores. Va el mayor: (x + 4)²." },
    { expresion: "(x+4)^2", codigo: "E-R6c", mensaje: "Falta la x de la primera fila: x² + 4x = x(x + 4) no cabe sin ella." },
  ],
  mensajes: {
    desarrollada: "Da lo mismo, pero déjalo factorizado: así se ve qué le falta a cada fracción. Escríbelo como producto.",
    "a-medias": "Da lo mismo, pero aún queda algo sin factorizar. Escribe cada factor de la tabla.",
  },
};
function P3Falta({ listo }) {
  const [pasos, setPasos] = useState(false);
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Ejemplo · te falta el último paso</span>
        <p className="fr3-linea"><M t={`${fr("5", "x^2 + 4x")} - ${fr("1", "x^2 + 8x + 16")}`} /></p>
      </div>
      {!pasos && <Pasos pasos={PASOS_P3} onFin={() => setPasos(true)} />}
      {pasos && (
        <>
          <div className="pc-pizarra fr6-revela">
            <span className="pc-rotulo">{bien ? "Bajar el exponente mayor" : "Una columna por factor"}</span>
            <TablaFactores factores={FAC_P3} filas={FILAS_P3} lectura={LEE_P3} comun={bien} />
          </div>
          <AlaVista>
            <EntradaMate q={Q("fr6-q3")} datos={false} etiqueta="Mínimo común denominador" placeholder="Producto" ejercicio={EJ_P3}
              onBien={() => setBien(true)} />
          </AlaVista>
        </>
      )}
      {bien && (
        <AlaVistaTras ms={1600}>
          <p className="pc-porque">{pegar("A la primera fracción le falta un (x + 4) para llegar a ese denominador, y a la segunda, una x. Completarlas es lo que sigue.")}</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo ────────────────────────────────────────────────────── */
const FAC_P4 = [{ k: "a", tex: "2" }, { k: "b", tex: "(x - 5)" }];
const FILAS_P4 = [{ rot: "2x - 10", e: { a: 1, b: 1 } }, { rot: "x^2 - 10x + 25", e: { b: 2 } }];
const EJ_P4 = {
  respuesta: "2(x-5)^2",
  alAcertar: "Eso: 2x − 10 = 2(x − 5) y x² − 10x + 25 = (x − 5)². Queda 2(x − 5)².",
  errores: [
    { expresion: "2(x-5)", codigo: "E-R6b", mensaje: "Con un solo (x − 5), el segundo, (x − 5)², no cabe. Va el exponente mayor: (x − 5)²." },
    { expresion: "2(x-5)^3", codigo: "E-R6a", mensaje: "Sirve, pero sobra un (x − 5): eso da multiplicar los dos denominadores. Va el exponente mayor: (x − 5)²." },
    { expresion: "(x-5)^2", codigo: "E-R6c", mensaje: "Falta el 2: 2x − 10 = 2(x − 5), y el 2 también es un factor." },
  ],
  mensajes: {
    desarrollada: "Da lo mismo, pero déjalo factorizado: escribe cada factor de 2x − 10 y de x² − 10x + 25.",
    "a-medias": "Da lo mismo, pero aún queda algo sin factorizar: 2x − 10 = 2(x − 5).",
  },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra fr3-ejercicio">
        <span className="pc-rotulo">Tú solo · el mínimo común denominador</span>
        <p className="fr3-linea fr6-ajusta"><M t={`${fr("1", "2x - 10")} + ${fr("x", "x^2 - 10x + 25")}`} /></p>
      </div>
      <EntradaMate q={Q("fr6-q4")} datos={false} etiqueta="Mínimo común denominador" placeholder="Producto" ejercicio={EJ_P4}
        onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra fr6-revela">
            <span className="pc-rotulo">Factorizar y bajar el exponente mayor</span>
            <TablaFactores factores={FAC_P4} filas={FILAS_P4} comun
              lectura="2 x menos 10 tiene 2 y x menos 5; x al cuadrado menos 10 x más 25 tiene x menos 5 al cuadrado" />
          </div>
          <Ficha titulo="Mínimo común denominador" boton="Ver la ficha: mínimo común denominador"
            definicion={<>Es el denominador común <strong>más pequeño</strong> de varias expresiones racionales: el m. c. m. de sus denominadores. Se <strong>factoriza</strong> cada denominador y se toma cada factor distinto <strong>una vez</strong>, con la potencia <strong>más alta</strong> que aparezca. Stewart lo abrevia MCD (no es el máximo común divisor del tema 1).</>}
            ejemplos={[
              { tex: "\\begin{gathered} x^2 - 9,\\;\\; x + 3 \\\\ \\to\\; (x - 3)(x + 3) \\end{gathered}", nota: "x² − 9 ya trae el (x + 3): no se repite." },
              { tex: "\\begin{gathered} x^2,\\;\\; x(x - 1) \\\\ \\to\\; x^2(x - 1) \\end{gathered}", nota: "x va con su exponente más alto, 2." },
            ]}
            contraejemplos={[
              { tex: "\\begin{gathered} x^2 - 9,\\;\\; x + 3 \\\\ \\to\\; (x^2 - 9)(x + 3) \\end{gathered}", nota: "Sirve, pero sobra un (x + 3): no es el mínimo." },
              { tex: "\\begin{gathered} (x + 2)^2,\\;\\; x + 2 \\\\ \\to\\; x + 2 \\end{gathered}", nota: "(x + 2)² no cabe: va (x + 2)²." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const R6 = {
  id: "pc-fr-a06-comun-denominador",
  etiqueta: "precalculo/mcd-algebraico",
  titulo: "Mínimo común denominador",
  pantallas: [
    { C: P1Propuestas, titulo: "¿Qué denominador usar?" },
    { C: P2Ejemplo, titulo: "Con números y con polinomios" },
    { C: P3Falta, titulo: "Te falta el último paso" },
    { C: P4Solo, titulo: "Ahora lo buscas tú" },
  ],
};

export default function R6ComunDenominador(props) {
  return <Aprender rotulo="Fracciones algebraicas · R6" titulo={R6.titulo} etiqueta={R6.etiqueta} pantallas={R6.pantallas} {...props} />;
}
