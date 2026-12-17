import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, EntradaMate, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { FinTras, coma, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { Tabla } from "./PR2Proporcion.jsx";
import { useSuave } from "./PR3Directa.jsx";
import { AreaK, TablaP } from "./PR4Inversa.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P6 · Regla de tres simple inversa   concepto: precalculo/regla-de-tres-inversa   id: pc-pr-a06-regla-de-tres-inversa
 * Plan: temas/precalculo/proporciones/plan.md (P6). Subtema: regla-de-tres (sesión 31).
 * Bases: P4 proporcionalidad inversa (x · y = k) y P5 regla de tres directa.
 * Idea: si dos magnitudes son inversamente proporcionales, lo que se conserva es el PRODUCTO:
 *   a · b = c · x → x = a · b ÷ c. Con más de una, menos de la otra.
 * Lo que confunde (plan, E-P4): resolverla como directa (armar a/b = c/x por costumbre).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA, en paralelo con P5: el primer caso es el MISMO
 *   enunciado del café de P5 con una palabra cambiada («kg» → «días»), y al cerrarlo se comparan las
 *   dos soluciones lado a lado (Rittle-Johnson y Star, 2007). Desvanecido desde el final (Renkl y
 *   Atkinson, 2003), con «¿sube o baja?» antes de cada caso (la autoexplicación del plan).
 *   P1 completo: el café dura 7 días para 120 delegados; 168 → 5 días. Autoexplicación en el producto
 *      (pr6-q2: ¿qué número queda junto a la x? 168, de la misma fila; no 120, que es el cruce de la directa).
 *   P2 falta el último paso: los stands (8 voluntarios, 15 horas; 12 → 10). El estudiante despeja (pr6-q4).
 *   P3 faltan dos: las mesas (12 mesas de 8 sillas; de 6 sillas → 16). Sentido en forma multiplicativa
 *      (pr6-q5: × 0,75 → ÷ 0,75), elige la igualdad (pr6-q6) y calcula x (pr6-q7).
 *   P4 tú solo: los cocineros (6 cocineros, 8 horas; 4 → 12, pr6-q8) + el rectángulo de área fija de
 *      P4 (48 horas de trabajo) + las dos reglas lado a lado + ficha.
 *   Al cerrar cada caso, la tabla x · y de P4 comprueba: el producto es el mismo en las dos filas.
 * Colores (plan §6): la magnitud conocida en las dos filas (delegados, voluntarios, sillas, cocineros)
 *   cian; la que se busca (días, horas, mesas) violeta, x incluida; el producto k en ámbar; la
 *   operación rosa (÷ 168).
 * Mascota (plan §6): ninguna en el ejemplo resuelto: la tabla, el rectángulo y las fórmulas solas.
 * Números distintos de los Hacer de Gen (h03: 10/20/30 delegados, bus 40/60/120; h04: 12 → 20
 *   delegados, 10 días; 3 → 5 traductores; h12: 4 → 6 buses, 9 viajes).
 * Respaldo: comparar soluciones lado a lado (Rittle-Johnson y Star, 2007); el uso excesivo de lo
 *   directo en problemas inversos (Van Dooren, De Bock y Verschaffel, 2010); ejemplo resuelto que se
 *   retira (Renkl y Atkinson, 2003; Sweller, 2006); autoexplicación con menú (Aleven y Koedinger, 2002).
 * Fuente: sílabo FIGO201I, sesión 31 (regla de tres). Cifras inventadas.
 */

const CUAD = "#B9A4FF", LIN = "#4FC9E0", FAC = "#F592CF", CTE = "#F2C14E";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const con = (t) => c(LIN, t), bus = (t) => c(CUAD, t), fac = (t) => c(FAC, t), cte = (t) => c(CTE, t);
const fr = (a, b) => `\\dfrac{${con(a)}}{${bus(b)}}`;

/* Los pasos de una regla de tres inversa a · b = c · x, con los términos que viajan.
   0: los datos por filas (120 → 7; 168 → x); 1: el producto de cada fila igualado; 2: el producto
   hecho; 3: el despeje en fracción; 4: el resultado. Las mismas claves viajan de un paso al otro;
   cada resultado nace en una clave NUEVA hacia la que viaja lo que se junta: nada cambia de golpe.
   `kfin` = clave del resultado, para que los saltos de los huecos tengan adónde viajar. */
export function pasosInv({ a, b, c: cc, prod, res, porques, desde = 0, hasta = 5, kfin = "r" }) {
  const P = [
    { partes: [{ k: "a", tex: con(a) }, { k: "f1", op: "→" }, { k: "b", tex: bus(b) }, { k: "pc", op: ";" },
      { k: "c", tex: con(cc) }, { k: "f2", op: "→" }, { k: "x", tex: bus("x") }],
      lectura: `${a} con ${b}; ${cc} con x` },
    { partes: [{ k: "a", tex: con(a), hacia: "p" }, { k: "p1", op: "·", hacia: "p" }, { k: "b", tex: bus(b), hacia: "p" }, { k: "e", op: "=" },
      { k: "c", tex: con(cc) }, { k: "p2", op: "·" }, { k: "x", tex: bus("x") }],
      lectura: `${a} por ${b} igual a ${cc} por x` },
    { partes: [{ k: "p", tex: cte(prod), hacia: "q" }, { k: "e", op: "=" }, { k: "c", tex: con(cc), hacia: "q" }, { k: "p2", op: "·", hacia: "q" }, { k: "x", tex: bus("x") }],
      lectura: `${prod} igual a ${cc} por x` },
    { partes: [{ k: "x", tex: bus("x") }, { k: "e", op: "=" }, { k: "q", tex: `\\dfrac{${cte(prod)}}{${fac(cc)}}`, hacia: kfin }],
      lectura: `x igual a ${prod} entre ${cc}` },
    { partes: [{ k: "x", tex: bus("x") }, { k: "e", op: "=" }, { k: kfin, tex: bus(res) }],
      lectura: `x igual a ${res}` },
  ];
  return P.slice(desde, hasta).map((p, i) => ({ ...p, porque: porques[i] }));
}

const sinContexto = (id) => ({ ...Q(id), rol: "", situacion: "" });

/* Las dos reglas lado a lado (Rittle-Johnson y Star, 2007): el mismo enunciado, una palabra cambiada. */
function LadoALado({ directa, inversa, rotulo = "Lado a lado" }) {
  return (
    <div className="pc-pizarra pp-sim pp-lado-a-lado">
      <span className="pc-rotulo">{rotulo}</span>
      <div className="pp-lal">
        {[directa, inversa].map((r) => (
          <div className="pp-lal-col" key={r.nombre}>
            <p className="pp-lal-nom">{r.nombre}</p>
            <p className="pp-lal-dato">{r.dato}</p>
            <p className="pp-lal-f"><span className="pp-sin-corte"><M t={r.tex} /></span></p>
            <p className="pp-lal-f"><span className="pp-sin-corte"><M t={r.res} /></span></p>
          </div>
        ))}
      </div>
    </div>
  );
}

/*
 * Un caso: el contexto, la tabla con la x, la pregunta del sentido (¿sube o baja?) y, al
 * acertarla, el ejemplo resuelto. Al terminar, la tabla x · y de P4 comprueba el resultado.
 */
function Caso({ sentido, tabla, pasos, cierre, listo, extra = null }) {
  const q = Q(sentido);
  const [dir, setDir] = useState(false);
  const [fin, setFin] = useState(false);
  const ej = useRef(null);
  useEffect(() => { if (dir) { const t = verAhora(ej.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [dir]);
  const [f1, f2] = tabla.filas;
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <Tabla filas={[f1, { a: f2.a, b: null }]} colA={tabla.colA} colB={tabla.colB} rotulo={tabla.rotulo} etiqueta={tabla.etiqueta} />
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setDir(true)} />
      <div ref={ej} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {dir && <div className="pp-entra"><PasoAPaso pasos={pasos} onFin={() => setFin(true)} /></div>}
      </div>
      {fin && (
        <AlaVistaTras ms={600}>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">Comprueba: el producto</span>
            <TablaP filas={[[f1.a, f1.b], [f2.a, f2.b]]} colX={tabla.colA} colY={tabla.colB}
              etiqueta={`Tabla: ${f1.a} por ${f1.b} da ${f1.a * f1.b}; ${f2.a} por ${f2.b} también da ${f2.a * f2.b}.`} />
          </div>
          <p className="pc-porque">{cierre}</p>
          {!extra && <FinTras ms={1400} listo={listo} />}
        </AlaVistaTras>
      )}
      {/* Lo de «lado a lado» llega después: a 320 no cabe con la tabla, y la tabla debe quedarse
          quieta a la vista antes (verificador, 1.ª ronda). */}
      {fin && extra && (
        <AlaVistaTras ms={3200}>
          {extra}
          <FinTras ms={1400} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P1 · Ejemplo completo: el café en días (el café de P5, una palabra cambiada) ── */
const qProd1 = Q("pr6-q2");
const PASOS_CAFE = (() => {
  const p = pasosInv({ a: 120, b: 7, c: 168, prod: 840, res: 5, porques: [
    "Los datos por filas: 120 delegados con 7 días; 168 delegados con x días.",
    "Es inversa: el café que hay no cambia. Delegados por días de una fila es igual al de la otra: 120 · 7 = 168 · x.",
    "120 · 7 = 840: el café alcanza para 840 tazas-día, con 120 o con 168 delegados.",
    "Para dejar sola la x, se divide entre 168, el número que la multiplica: 840 entre 168.",
    "El café alcanza 5 días. Tiene sentido: más delegados, menos días.",
  ] });
  /* Con los datos a la vista, antes de igualar los productos, se pregunta por el compañero de la x. */
  return [{ ...p[0], pregunta: { texto: qProd1.pregunta, opciones: qProd1.opciones } }, ...p.slice(1)];
})();
function P1Cafe({ listo }) {
  return (
    <Caso sentido="pr6-q1" listo={listo} pasos={PASOS_CAFE}
      tabla={{ filas: [{ a: 120, b: 7 }, { a: 168, b: 5 }], colA: "delegados", colB: "días de café", rotulo: "El café de la bodega",
        etiqueta: "Tabla: el café alcanza 7 días para 120 delegados; para 168 delegados, cuántos días." }}
      cierre="120 · 7 = 840 y 168 · 5 = 840: el mismo café, repartido entre más delegados, dura menos días."
      extra={(
        <LadoALado
          directa={{ nombre: "Directa (P5)", dato: "5 kg para 120 delegados", tex: `${fr(120, 5)} = ${fr(168, "x")}`, res: `${bus("x")} = 7 \\text{ kg}` }}
          inversa={{ nombre: "Inversa", dato: "7 días para 120 delegados", tex: `${con(120)} \\cdot ${bus(7)} = ${con(168)} \\cdot ${bus("x")}`, res: `${bus("x")} = 5 \\text{ días}` }} />
      )} />
  );
}

/* ── P2 · Te falta un paso: los stands ───────────────────────────────── */
const STANDS_RES = {
  respuesta: "10", pideFactorizada: false,
  alAcertar: "Eso: 120 ÷ 12 = 10 horas.",
  errores: [
    { expresion: "108", codigo: "E-P5", mensaje: "108 resta 12. Pero 12x es 12 por x: para dejarla sola se divide entre 12." },
    { expresion: "1440", codigo: "E-P5", mensaje: "1440 multiplica 120 por 12. La x está multiplicada por 12: se divide, no se multiplica." },
    { expresion: "22.5", codigo: "E-P4", mensaje: "22,5 es 15 · 12 ÷ 8: así se resuelve la directa. Aquí la ecuación es 120 = 12x." },
  ],
  mensajes: { error: "La x está multiplicada por 12: divide los dos lados entre 12." },
};
const PASOS_STANDS = [
  ...pasosInv({ a: 8, b: 15, c: 12, prod: 120, res: 10, hasta: 3, porques: [
    "Los datos por filas: 8 voluntarios con 15 horas; 12 voluntarios con x horas.",
    "Es inversa: el trabajo de armar los stands no cambia. Voluntarios por horas: 8 · 15 = 12 · x.",
    "8 · 15 = 120 horas de trabajo, con 8 o con 12 voluntarios.",
  ] }),
  { ...pasosInv({ a: 8, b: 15, c: 12, prod: 120, res: 10, kfin: "q", desde: 4, porques: ["Tardan 10 horas. Más voluntarios, menos horas."] })[0],
    hueco: { q: sinContexto("pr6-q4"), ejercicio: STANDS_RES, teclas: false, placeholder: "Un número" } },
];
function P2Stands({ listo }) {
  return (
    <Caso sentido="pr6-q3" listo={listo} pasos={PASOS_STANDS}
      tabla={{ filas: [{ a: 8, b: 15 }, { a: 12, b: 10 }], colA: "voluntarios", colB: "horas", rotulo: "Los stands",
        etiqueta: "Tabla: 8 voluntarios arman los stands en 15 horas; 12 voluntarios, en cuántas horas." }}
      cierre="8 · 15 = 120 y 12 · 10 = 120: las mismas horas de trabajo, repartidas entre más voluntarios." />
  );
}

/* ── P3 · Te faltan dos: las mesas ───────────────────────────────────── */
const qProd3 = Q("pr6-q6");
const MESAS_RES = {
  respuesta: "16", pideFactorizada: false,
  alAcertar: "Eso: 8 · 12 = 96 sillas, y 96 ÷ 6 = 16 mesas.",
  errores: [
    { expresion: "96", codigo: "E-P5", mensaje: "96 es 8 · 12, las sillas que hay. Falta dividir entre 6, el número que multiplica a la x." },
    { expresion: "9", codigo: "E-P4", mensaje: "9 es 12 · 6 ÷ 8: así se resuelve la directa. Con mesas más pequeñas hacen falta más mesas." },
    { expresion: "14", codigo: "E-P2", mensaje: "14 suma 2 mesas porque cada mesa tiene 2 sillas menos. Se conserva el producto: 8 · 12 = 6 · x." },
  ],
  mensajes: { error: "Calcula 8 · 12 y divide entre 6." },
};
const PASOS_MESAS = (() => {
  const p = pasosInv({ a: 8, b: 12, c: 6, prod: 96, res: 16, hasta: 2, porques: [
    "Los datos por filas: mesas de 8 sillas, 12 mesas; mesas de 6 sillas, x mesas. Ahora, la igualdad.",
    "Es inversa: las sillas que hay no cambian. Sillas por mesa · mesas: 8 · 12 = 6 · x.",
  ] });
  const fin = pasosInv({ a: 8, b: 12, c: 6, prod: 96, res: 16, kfin: "p", desde: 4, porques: ["Hacen falta 16 mesas de 6 sillas."] })[0];
  return [{ ...p[0], pregunta: { texto: qProd3.pregunta, opciones: qProd3.opciones } }, p[1],
    { ...fin, hueco: { q: sinContexto("pr6-q7"), ejercicio: MESAS_RES, teclas: false, placeholder: "Un número" } }];
})();
function P3Mesas({ listo }) {
  return (
    <Caso sentido="pr6-q5" listo={listo} pasos={PASOS_MESAS}
      tabla={{ filas: [{ a: 8, b: 12 }, { a: 6, b: 16 }], colA: "sillas por mesa", colB: "mesas", rotulo: "Las mesas de la cena",
        etiqueta: "Tabla: con mesas de 8 sillas hacen falta 12 mesas; con mesas de 6 sillas, cuántas." }}
      cierre="8 · 12 = 96 y 6 · 16 = 96: las mismas 96 sillas. 12 ÷ 0,75 = 16: lo mismo que dio la regla de tres." />
  );
}

/* ── P4 · Tú solo: los cocineros + las dos reglas + ficha ─────────────── */
const COC_RES = {
  respuesta: "12", pideFactorizada: false,
  alAcertar: "Eso: 6 · 8 = 48 horas de trabajo, y 48 ÷ 4 = 12 horas.",
  errores: [
    { expresion: "16/3", codigo: "E-P4", mensaje: "16/3 (unos 5,33) es 8 · 4 ÷ 6: la resolviste como directa. Con menos cocineros se tarda más, no menos." },
    { expresion: "5.33", codigo: "E-P4", mensaje: "5,33 es 8 · 4 ÷ 6: la resolviste como directa. Con menos cocineros se tarda más, no menos." },
    { expresion: "10", codigo: "E-P2", mensaje: "10 suma 2 horas porque faltan 2 cocineros. No se suma: se conserva el producto 6 · 8." },
    { expresion: "48", codigo: "E-P4", mensaje: "48 es 6 · 8, las horas de trabajo. Ahora repártelas entre los 4 cocineros." },
    { expresion: "6", codigo: "E-P4", mensaje: "6 es 8 − 2: restaste 2 horas por los 2 cocineros que faltan. Con menos cocineros se tarda más; se conserva el producto 6 · 8." },
  ],
  mensajes: { error: "Halla 6 · 8 y divídelo entre 4." },
};
function Rect4() {
  const [xt, setXt] = useState(6);
  useEffect(() => { const t = setTimeout(() => setXt(4), suave() ? 900 : 0); return () => clearTimeout(t); }, []);
  const xv = useSuave(xt, 1000);
  return (
    <AreaK k={48} x={xv} xt={xt} maxX={7} maxY={14} rotX="cocineros" rotY="horas" antes={xt === 4 ? [6, 8] : null} curva
      dentro={`${coma(xt)} · ${coma(48 / xt)} = 48`}
      etiqueta="Rectángulo de 6 cocineros por 8 horas que se angosta a 4 cocineros y sube a 12 horas: el área sigue en 48." />
  );
}
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <Tabla filas={[{ a: 6, b: 8 }, { a: 4, b: bien ? 12 : null }]} colA="cocineros" colB="horas" rotulo="El banquete"
        etiqueta="Tabla: 6 cocineros preparan el banquete en 8 horas; 4 cocineros, en cuántas horas." />
      <EntradaMate q={Q("pr6-q8")} ejercicio={COC_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">La regla de tres inversa</span>
            <div className="pp-cuentas">
              <p><span className="pp-lado">Sentido</span><span>menos cocineros, más horas: inversa</span></p>
              <p><span className="pp-lado">Producto</span><span className="pp-sin-corte"><M t={`${con(6)} \\cdot ${bus(8)} = ${con(4)} \\cdot ${bus("x")}`} /></span></p>
              <p><span className="pp-lado">Despejar</span><span className="pp-sin-corte"><M t={`${bus("x")} = ${cte(48)} ${fac("\\div 4")} = ${bus(12)}`} /></span></p>
            </div>
            <Rect4 />
          </div>
          <LadoALado rotulo="Las dos reglas de tres"
            directa={{ nombre: "Directa", dato: "si una sube, la otra sube", tex: "\\dfrac{a}{b} = \\dfrac{c}{x}", res: "a \\cdot x = b \\cdot c" }}
            inversa={{ nombre: "Inversa", dato: "si una sube, la otra baja", tex: "a \\cdot b = c \\cdot x", res: "x = \\dfrac{a \\cdot b}{c}" }} />
          <Ficha titulo="Regla de tres simple inversa" boton="Ver la ficha: regla de tres inversa"
            definicion={<>Si dos magnitudes son <strong>inversamente proporcionales</strong> y se conocen tres valores, el cuarto sale de igualar los <strong>productos</strong> de cada fila. Antes, se comprueba el sentido: si una sube, la otra baja.
              <span className="pp-def-f"><M t="a \cdot b = c \cdot x" /></span>
              <span className="pp-def-f"><M t="x = \dfrac{a \cdot b}{c}" /></span></>}
            ejemplos={[
              { tex: `${con(120)} \\cdot ${bus(7)} = ${con(168)} \\cdot ${bus("x")} \\Rightarrow ${bus("x")} = 5`, nota: "Más delegados, menos días de café: 840 = 168x." },
              { tex: `${con(8)} \\cdot ${bus(15)} = ${con(12)} \\cdot ${bus("x")} \\Rightarrow ${bus("x")} = 10`, nota: "120 horas de trabajo, entre 12 voluntarios." },
              { tex: `${con(6)} \\cdot ${bus(8)} = ${con(4)} \\cdot ${bus("x")} \\Rightarrow ${bus("x")} = 12`, nota: "Menos cocineros, más horas: 48 ÷ 4." },
            ]}
            contraejemplos={[
              { tex: `${fr(120, 7)} = ${fr(168, "x")}`, nota: "Mal: es la proporción de la directa. Da 9,8 días: más delegados no hacen durar más el café." },
              { tex: "x = 8 + 2 = 10", nota: "Mal: sumar las horas de los 2 cocineros que faltan; se conserva el producto, no la suma." },
              { tex: `${con(120)} \\cdot ${bus(5)} = ${con(168)} \\cdot ${bus("x")}`, nota: "Mal si son 5 kg de café para 120 delegados: más delegados, más café. Es regla de tres directa." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR6 = {
  id: "pc-pr-a06-regla-de-tres-inversa",
  etiqueta: "precalculo/regla-de-tres-inversa",
  titulo: "Regla de tres simple inversa",
  pantallas: [
    { C: P1Cafe, titulo: "Ejemplo completo: el café en días" },
    { C: P2Stands, titulo: "Te falta un paso: los stands" },
    { C: P3Mesas, titulo: "Te faltan dos: las mesas" },
    { C: P4Solo, titulo: "Tú solo: los cocineros" },
  ],
};

export default function PR6ReglaDeTresInversa(props) {
  return <Aprender rotulo="Proporciones · P6" titulo={PR6.titulo} etiqueta={PR6.etiqueta} pantallas={PR6.pantallas} {...props} />;
}
