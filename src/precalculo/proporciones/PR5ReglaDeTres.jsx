import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, EntradaMate, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { Tabla } from "./PR2Proporcion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P5 · Regla de tres simple directa   concepto: precalculo/regla-de-tres-directa   id: pc-pr-a05-regla-de-tres-directa
 * Plan: temas/precalculo/proporciones/plan.md (P5). Subtema: regla-de-tres (sesión 31).
 * Bases: P3 proporcionalidad directa (y P2 proporción, productos cruzados); T6 Q2 ecuación lineal.
 * Idea: con tres datos de dos magnitudes directamente proporcionales, el cuarto sale de ARMAR la
 *   proporción (la misma magnitud arriba en los dos lados) y DESPEJAR: a/b = c/x → a · x = b · c → x = b · c ÷ a.
 * Lo que confunde (plan, E-P5): poner los datos cruzados en el lugar equivocado; multiplicar los
 *   que no son (los de la misma fila o la misma columna).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA (procedimiento), desvanecido desde el final
 *   (backward fading, Renkl y Atkinson, 2003). Antes de cada caso, la autoexplicación del plan:
 *   «si una sube, ¿la otra sube o baja?».
 *   P1 completo: el café (120 delegados → 5 kg; 168 → 7). Autoexplicación en el cruce (pr5-q2:
 *      ¿por qué número queda multiplicada la x? 120, no 168 ni 5).
 *   P2 falta el último paso: el agua (45 → 6 cajas; 75 → 10). El estudiante despeja (pr5-q4).
 *   P3 faltan dos: los gafetes (60 → 4 rollos; 135 → 9). Elige la igualdad en cruz (pr5-q6) y
 *      calcula x (pr5-q7).
 *   P4 tú solo: el jugo (16 delegados → 6 litros; 40 → 15, pr5-q8) + resolución + ficha.
 *   Al cerrar cada caso, la tabla de razones de P2 comprueba: la misma operación (× 1,4) en las
 *   dos columnas da el mismo resultado: la regla de tres es la proporción, sin buscar ese número.
 * Colores (plan §6): la magnitud conocida en las dos filas (delegados, gafetes) cian; la que se
 *   busca (kg, cajas, rollos, litros) violeta, x incluida; la operación rosa (÷ 120, × 1,4).
 * Mascota (plan §6): ninguna en el ejemplo resuelto: la tabla y las fórmulas solas.
 * Números distintos de los Hacer de Gen (h04: 12 → 30 arroz, 20; 3 → 45 páginas, 5; h05 y h12).
 * Respaldo: ejemplo resuelto que se retira (Renkl y Atkinson, 2003; Sweller, 2006); autoexplicación
 *   con menú (Aleven y Koedinger, 2002); comprobar el sentido antes de calcular (Lamon, 2007).
 * Fuente: sílabo FIGO201I, sesión 31 (regla de tres). Cifras inventadas.
 */

const CUAD = "#B9A4FF", LIN = "#4FC9E0", FAC = "#F592CF";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const con = (t) => c(LIN, t), bus = (t) => c(CUAD, t), fac = (t) => c(FAC, t);
const fr = (a, b) => `\\dfrac{${con(a)}}{${bus(b)}}`;

/* Los pasos de una regla de tres directa a/b = c/x, con los términos que viajan. */
function pasosDe({ a, b, c: cc, prod, res, porques, desde = 0, hasta = 5, kfin = "r" }) {
  /* Claves pensadas para que nada cambie de golpe: lo que se junta viaja como fantasma hacia la
     clave nueva (hacia) y el resultado nace con un fundido cuando ya llegó. `kfin` = clave del
     resultado, para que los saltos de los huecos (paso 3 → 5 o 2 → 5) tengan adónde viajar. */
  const P = [
    { partes: [{ k: "L", tex: fr(a, b) }, { k: "e", op: "=" }, { k: "R", tex: fr(cc, "x") }],
      lectura: `${a} sobre ${b} igual a ${cc} sobre x` },
    { partes: [{ k: "a", tex: con(a), desde: "L", hacia: "p" }, { k: "p1", op: "·", hacia: "x" }, { k: "x", tex: bus("x"), desde: "R" }, { k: "e", op: "=" },
      { k: "b", tex: bus(b), desde: "L", hacia: "p" }, { k: "p2", op: "·", hacia: "p" }, { k: "c", tex: con(cc), desde: "R", hacia: "p" }],
      lectura: `${a} por x igual a ${b} por ${cc}` },
    { partes: [{ k: "a", tex: con(a), hacia: "q" }, { k: "x", tex: bus("x") }, { k: "e", op: "=" }, { k: "p", tex: String(prod), hacia: "q" }],
      lectura: `${a} x igual a ${prod}` },
    { partes: [{ k: "x", tex: bus("x") }, { k: "e", op: "=" }, { k: "q", tex: `\\dfrac{${prod}}{${fac(a)}}`, hacia: kfin }],
      lectura: `x igual a ${prod} entre ${a}` },
    { partes: [{ k: "x", tex: bus("x") }, { k: "e", op: "=" }, { k: kfin, tex: bus(res) }],
      lectura: `x igual a ${res}` },
  ];
  return P.slice(desde, hasta).map((p, i) => ({ ...p, porque: porques[i] }));
}

const sinContexto = (id) => ({ ...Q(id), rol: "", situacion: "" });

/*
 * Un caso: el contexto, la tabla con la x, la pregunta del sentido (¿sube o baja?) y, al
 * acertarla, el ejemplo resuelto. Al terminar, la tabla de razones comprueba el resultado.
 */
function Caso({ sentido, tabla, pasos, cierre, listo }) {
  const q = Q(sentido);
  const [dir, setDir] = useState(false);
  const [fin, setFin] = useState(false);
  const ej = useRef(null);
  useEffect(() => { if (dir) { const t = verAhora(ej.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [dir]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <Tabla {...tabla} filas={[tabla.filas[0], { a: tabla.filas[1].a, b: null }]} />
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setDir(true)} />
      <div ref={ej} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {dir && <div className="pp-entra"><PasoAPaso pasos={pasos} onFin={() => setFin(true)} /></div>}
      </div>
      {fin && (
        <AlaVistaTras ms={600}>
          <Tabla {...tabla} ops={[{ texto: cierre.op }]} rotulo="Comprueba con la tabla"
            etiqueta={`Tabla: de ${tabla.filas[0].a} a ${tabla.filas[1].a} es ${cierre.op}; de ${tabla.filas[0].b} a ${tabla.filas[1].b} también.`} />
          <p className="pc-porque">{cierre.texto}</p>
          <FinTras ms={1400} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P1 · Ejemplo completo: el café ─────────────────────────────────── */
const qCruce1 = Q("pr5-q2");
const PASOS_CAFE = (() => {
  const p = pasosDe({ a: 120, b: 5, c: 168, prod: 840, res: 7, porques: [
    "Es directa: delegados arriba y café abajo, en los dos lados. 120 delegados con 5 kg; 168 con x.",
    "Cada numerador por el denominador del otro lado: 120 con x, y 5 con 168.",
    "5 · 168 = 840. Queda una ecuación con una sola incógnita.",
    "Para dejar sola la x, se divide entre 120, el número que la multiplica: 840 entre 120.",
    "Hacen falta 7 kg de café. Tiene sentido: más delegados, más café.",
  ] });
  /* Antes de mostrar el cruce, se pregunta por él (con la proporción todavía a la vista). */
  const pregunta = { ...p[0], porque: "Ahora se multiplica en cruz para sacar la x.", pregunta: { texto: qCruce1.pregunta, opciones: qCruce1.opciones } };
  return [p[0], pregunta, ...p.slice(1)];
})();
function P1Cafe({ listo }) {
  return (
    <Caso sentido="pr5-q1" listo={listo} pasos={PASOS_CAFE}
      tabla={{ filas: [{ a: 120, b: 5 }, { a: 168, b: 7 }], colA: "delegados", colB: "kg de café", rotulo: "El café de la cumbre",
        etiqueta: "Tabla: 120 delegados con 5 kg de café; 168 delegados con cuántos kg." }}
      cierre={{ op: "× 1,4", texto: "De 120 a 168 delegados es × 1,4, y 5 kg × 1,4 = 7 kg: lo mismo. La regla de tres llega ahí sin buscar ese número." }} />
  );
}

/* ── P2 · Te falta un paso: el agua ──────────────────────────────────── */
const AGUA_RES = {
  respuesta: "10", pideFactorizada: false,
  alAcertar: "Eso: 450 ÷ 45 = 10 cajas.",
  errores: [
    { expresion: "405", codigo: "E-P5", mensaje: "405 resta 45. Pero 45x es 45 por x: para dejarla sola se divide entre 45." },
    { expresion: "20250", codigo: "E-P5", mensaje: "20250 multiplica 450 por 45. La x está multiplicada por 45: se divide, no se multiplica." },
    { expresion: "36", codigo: "E-P2", mensaje: "36 suma 30 cajas porque llegaron 30 delegados. Despeja la x de 45x = 450." },
  ],
  mensajes: { error: "La x está multiplicada por 45: divide los dos lados entre 45." },
};
const PASOS_AGUA = [
  ...pasosDe({ a: 45, b: 6, c: 75, prod: 450, res: 10, hasta: 3, porques: [
    "Es directa: delegados arriba y cajas abajo, en los dos lados.",
    "En cruz: 45 con x, y 6 con 75.",
    "6 · 75 = 450.",
  ] }),
  { ...pasosDe({ a: 45, b: 6, c: 75, prod: 450, res: 10, kfin: "q", desde: 4, porques: ["Hacen falta 10 cajas. Más delegados, más agua."] })[0],
    hueco: { q: sinContexto("pr5-q4"), ejercicio: AGUA_RES, teclas: false, placeholder: "Un número" } },
];
function P2Agua({ listo }) {
  return (
    <Caso sentido="pr5-q3" listo={listo} pasos={PASOS_AGUA}
      tabla={{ filas: [{ a: 45, b: 6 }, { a: 75, b: 10 }], colA: "delegados", colB: "cajas de agua", rotulo: "El agua de la sala",
        etiqueta: "Tabla: 45 delegados con 6 cajas de agua; 75 delegados con cuántas cajas." }}
      cierre={{ op: "× 5/3", texto: "De 45 a 75 delegados es × 5/3, y 6 × 5/3 = 10 cajas. La proporción da lo mismo sin buscar ese número." }} />
  );
}

/* ── P3 · Te faltan dos: los gafetes ─────────────────────────────────── */
const qCruce3 = Q("pr5-q6");
const GAF_RES = {
  respuesta: "9", pideFactorizada: false,
  alAcertar: "Eso: 4 · 135 = 540, y 540 ÷ 60 = 9 rollos.",
  errores: [
    { expresion: "540", codigo: "E-P5", mensaje: "540 es 4 · 135, el lado derecho. Falta dividir entre 60, el número que multiplica a la x." },
    { expresion: "2025", codigo: "E-P5", mensaje: "2025 sale de 60 · 135 ÷ 4: cruzaste mal. La igualdad es 60 · x = 4 · 135." },
    { expresion: "79", codigo: "E-P2", mensaje: "79 suma 75 rollos porque hay 75 gafetes más. Se usa la igualdad en cruz, 60 · x = 4 · 135." },
  ],
  mensajes: { error: "Calcula 4 · 135 y divide entre 60." },
};
const PASOS_GAF = (() => {
  const p = pasosDe({ a: 60, b: 4, c: 135, prod: 540, res: 9, hasta: 2, porques: [
    "Es directa: gafetes arriba y rollos abajo, en los dos lados. Ahora, en cruz.",
    "Cada numerador por el denominador del otro lado: 60 con x, y 4 con 135.",
  ] });
  const fin = pasosDe({ a: 60, b: 4, c: 135, prod: 540, res: 9, kfin: "p", desde: 4, porques: ["Hacen falta 9 rollos de cinta."] })[0];
  return [{ ...p[0], pregunta: { texto: qCruce3.pregunta, opciones: qCruce3.opciones } }, p[1],
    { ...fin, hueco: { q: sinContexto("pr5-q7"), ejercicio: GAF_RES, teclas: false, placeholder: "Un número" } }];
})();
function P3Gafetes({ listo }) {
  return (
    <Caso sentido="pr5-q5" listo={listo} pasos={PASOS_GAF}
      tabla={{ filas: [{ a: 60, b: 4 }, { a: 135, b: 9 }], colA: "gafetes", colB: "rollos de cinta", rotulo: "Los gafetes",
        etiqueta: "Tabla: 60 gafetes con 4 rollos de cinta; 135 gafetes con cuántos rollos." }}
      cierre={{ op: "× 2,25", texto: "4 × 2,25 = 9 rollos: lo mismo que dio la proporción. Con un factor así, armar la proporción es más cómodo que buscarlo." }} />
  );
}

/* ── P4 · Tú solo: el jugo + ficha ───────────────────────────────────── */
const JUGO_RES = {
  respuesta: "15", pideFactorizada: false,
  alAcertar: "Eso: 16/6 = 40/x, en cruz 16 · x = 6 · 40 = 240, x = 15.",
  errores: [
    { expresion: "30", codigo: "E-P2", mensaje: "30 suma 24 litros porque llegaron 24 delegados. Arma la proporción 16/6 = 40/x y multiplica en cruz." },
    { expresion: "2.4", codigo: "E-P5", mensaje: "2,4 sale de 6 · 16 ÷ 40: multiplicaste los dos números de la misma fila. En cruz: 16 · x = 6 · 40." },
    { expresion: "240", codigo: "E-P5", mensaje: "240 es 6 · 40, el lado derecho. Falta dividir entre 16, el número que multiplica a la x." },
  ],
  mensajes: { error: "Arma 16/6 = 40/x, multiplica en cruz y despeja la x." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <Tabla filas={[{ a: 16, b: 6 }, { a: 40, b: bien ? 15 : null }]} colA="delegados" colB="litros de jugo" rotulo="La cena"
        etiqueta="Tabla: 16 delegados con 6 litros de jugo; 40 delegados con cuántos litros." />
      <EntradaMate q={Q("pr5-q8")} ejercicio={JUGO_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">La regla de tres</span>
            <div className="pp-cuentas">
              <p><span className="pp-lado">Sentido</span><span>más delegados, más jugo: directa</span></p>
              <p><span className="pp-lado">Proporción</span><span className="pp-sin-corte"><M t={`${fr(16, 6)} = ${fr(40, "x")}`} /></span></p>
              <p><span className="pp-lado">En cruz</span><span className="pp-sin-corte"><M t={`${con(16)} \\cdot ${bus("x")} = ${bus(6)} \\cdot ${con(40)}`} /></span></p>
              <p><span className="pp-lado">Despejar</span><span className="pp-sin-corte"><M t={`${bus("x")} = 240 ${fac("\\div 16")} = ${bus(15)}`} /></span></p>
            </div>
          </div>
          <Ficha titulo="Regla de tres simple directa" boton="Ver la ficha: regla de tres directa"
            definicion={<>Si dos magnitudes son <strong>directamente proporcionales</strong> y se conocen tres valores, el cuarto sale de la <strong>proporción</strong>, con la misma magnitud arriba en los dos lados. Antes, se comprueba el sentido: si una sube, la otra sube.
              <span className="pp-def-f"><M t="\dfrac{a}{b} = \dfrac{c}{x}" /></span>
              <span className="pp-def-f"><M t="a \cdot x = b \cdot c \;\Rightarrow\; x = \dfrac{b \cdot c}{a}" /></span></>}
            ejemplos={[
              { tex: `${fr(120, 5)} = ${fr(168, "x")} \\Rightarrow ${bus("x")} = 7`, nota: "Más delegados, más café: 120 · x = 5 · 168." },
              { tex: `${fr(45, 6)} = ${fr(75, "x")} \\Rightarrow ${bus("x")} = 10`, nota: "En cruz: 45x = 450." },
              { tex: `${fr(16, 6)} = ${fr(40, "x")} \\Rightarrow ${bus("x")} = 15`, nota: "Comprueba: de 16 a 40 es × 2,5, y 6 × 2,5 = 15." },
            ]}
            contraejemplos={[
              { tex: "120 \\cdot 5 = 168 \\cdot x", nota: "Mal: multiplica los dos números de la misma fila, no en cruz." },
              { tex: "x = 5 + 48 = 53", nota: "Mal: sumar los 48 delegados nuevos a los kg; la razón se conserva multiplicando." },
              { tex: `${fr(8, 9)} = ${fr(12, "x")}`, nota: "Mal si son 9 días de comida para 8 delegados: con más delegados la comida dura menos. Es regla de tres inversa." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR5 = {
  id: "pc-pr-a05-regla-de-tres-directa",
  etiqueta: "precalculo/regla-de-tres-directa",
  titulo: "Regla de tres simple directa",
  pantallas: [
    { C: P1Cafe, titulo: "Ejemplo completo: el café" },
    { C: P2Agua, titulo: "Te falta un paso: el agua" },
    { C: P3Gafetes, titulo: "Te faltan dos: los gafetes" },
    { C: P4Solo, titulo: "Tú solo: el jugo" },
  ],
};

export default function PR5ReglaDeTres(props) {
  return <Aprender rotulo="Proporciones · P5" titulo={PR5.titulo} etiqueta={PR5.etiqueta} pantallas={PR5.pantallas} {...props} />;
}
