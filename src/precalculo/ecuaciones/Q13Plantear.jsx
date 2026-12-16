import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { EntradaMate, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { LIN_P, CTE_P } from "../../../temas/precalculo/ecuaciones/piezas/comun/lineal.js";
import { CTE, FinTras, LIN, ex, suave, verAhora } from "./Q2Lineales.jsx";
import { leerLista } from "./Q7PerderSoluciones.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q13 · Plantear una ecuación desde un problema
 *   concepto: precalculo/plantear-ecuacion   id: pc-ec-a13-plantear-ecuacion
 * Plan: temas/precalculo/ecuaciones/plan.md (Q13). Subtema: aplicaciones (sesión 26).
 * Bases: Q2 (ecuación lineal) y Q9 (fórmula cuadrática / factorizar para la cuadrática del salón).
 * Idea: un problema se resuelve en cinco pasos: LEER hasta la pregunta → NOMBRAR la incógnita con x
 *   (y lo demás con x) → TRADUCIR el texto a una ecuación → RESOLVER → RESPONDER en el contexto, con
 *   unidades, descartando lo que no tiene sentido. La ecuación es solo el medio: la respuesta es del
 *   problema.
 * Lo que confunde (plan, E-Q9): traducir mal «el doble de la suma» (2x + 3 en vez de 2(x + 3)); dar
 *   como respuesta una solución de la ecuación que no tiene sentido (−10 m de ancho).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA con los cuatro problemas del plan (presupuesto,
 *   interés, salón, mezcla), con la tira de los cinco pasos arriba; el video de la historia es de Jane.
 *   P1 predice y revela (ec13-q1, problema antes): los refrigerios. Teo escribió 2x + 3 = 40 para «cada
 *      asistente recibe 2; asisten x inscritos y 3 invitados». Las dos rondas de refrigerios, en barras:
 *      en la de Teo los invitados reciben uno solo. Con x = 17, 2(x + 3) = 40; la de Teo da 18,5
 *      personas.
 *   P2 ejemplo completo (presupuesto): 59 millones, 14 de tiquetes, 3 por día → 3x + 14 = 59 → 15 días;
 *      autoexplicación en traducir (ec13-q2: ¿por qué el 14 no va con x?).
 *   P3 falta un paso (interés): 40 millones al 6 % simple, ganar 12 → 40 · 0,06 · x = 12 → 2,4x = 12;
 *      el estudiante resuelve: 5 años (ec13-q3).
 *   P4 faltan dos (salón): 60 m², largo = ancho + 4 → x(x + 4) = 60 → x² + 4x − 60 = 0; el estudiante
 *      resuelve y responde: 6 m (ec13-q4); −10 resuelve la ecuación pero no es un ancho (E-Q9).
 *   P5 tú solo (mezcla): 12 kg, de 18 mil y de 24 mil, vale 264 mil → 4 kg del de 18 mil (ec13-q5)
 *      + camino con los cinco pasos y ficha.
 * Colores (plan §6): la incógnita y lo que la lleva cian, constantes ámbar, la operación a los dos
 *   lados rosa. En la hoja del problema (papel claro, como la de h10 de Gen) los mismos papeles en su
 *   tono oscuro (LIN_P, CTE_P): la frase de la pregunta en cian, los datos en ámbar.
 * Mascota (plan §6): Teo, el zorro que organiza la cumbre (P1, P2), como en T5 y en h10 de Gen.
 * Números distintos de h10 de Gen (2x + 15 = 47; 60 · 3 · x = 9; x(x + 3) = 40; 20x + 30(10 − x) = 240).
 * Fidelidad (regla 10): las barras de P1 cuentan refrigerios uno a uno (una barra = una ronda para todos
 *   los asistentes); no hay balanza: plantear no es una operación en los platos.
 * Respaldo: problema antes de la explicación (Kapur, 2008); ejemplo resuelto que se retira hacia atrás
 *   (Renkl y Atkinson, 2003); autoexplicación en el paso de traducir (Chi y otros, 1994); el modelo de
 *   barras para traducir enunciados (Ng y Lee, 2009); la tira de pasos como señalización (Mayer, 2009).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.6 «Modelado con ecuaciones» (guía: identificar
 *   la variable, expresar lo desconocido con ella, plantear el modelo, resolver y comprobar); sílabo
 *   FIGO201I, sesión 26 (énfasis Saber Pro). Cifras inventadas.
 */

const sinMenos = (v) => String(v).replace(/-/g, "−");
const coma = (v) => sinMenos(String(Math.round(v * 100) / 100).replace(".", ","));
/* x (con su coeficiente) cian, números ámbar; los comandos de KaTeX no se tocan. */
const pinta = (t, oscuro = false) => t.replace(/\\[a-zA-Z]+|\d*(\{,\}\d+)?x\^2|\d*(\{,\}\d+)?x|\d+(\{,\}\d+)?/g, (m) => {
  if (m.startsWith("\\")) return m;
  const c = m.includes("x") ? (oscuro ? LIN_P : LIN) : (oscuro ? CTE_P : CTE);
  return `\\textcolor{${c}}{${m}}`;
});
const rosa = (partes, ks) => partes.map((p) => (ks.includes(p.k) ? { ...p, rol: "fac" } : p));
/* Un solo número, con coma decimal y unidad opcional: «5», «5 años», «2,4», «x = 6 m». */
const leerUno = (s) => {
  const t = String(s).replace(/−/g, "-").replace(/x\s*=/i, "").replace(/[a-zA-ZáéíóúñÁÉÍÓÚÑ²%\s]/g, "").replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : null;
};
/* En los huecos la hoja de arriba ya es el contexto: no se repite (solo la pregunta). */
const soloPregunta = (id) => ({ ...Q(id), rol: null, situacion: null });
const cerca = (a, b) => Math.abs(a - b) < 1e-9;

/* ── La tira de los cinco pasos ─────────────────────────────────────────── */
const ETAPAS = ["Leer", "Nombrar", "Traducir", "Resolver", "Responder"];
function Etapas({ activa, todas = false }) {
  return (
    <ol className="ec13-etapas" aria-label="Los cinco pasos para plantear">
      {ETAPAS.map((n, k) => {
        const estado = todas || k < activa ? "hecha" : k === activa ? "activa" : "";
        return (
          <li key={n} className={`ec13-etapa ${estado}`} aria-current={estado === "activa" ? "step" : undefined}>
            <span className="ec13-num" aria-hidden="true">{estado === "hecha" ? "✓" : k + 1}</span>{n}
          </li>
        );
      })}
    </ol>
  );
}
/* La hoja del problema, en papel. `x` marca la frase de la pregunta (cian) y `n` los datos (ámbar). */
const X = ({ children }) => <span className="ec13-hx">{children}</span>;
const N = ({ children }) => <span className="ec13-hn">{children}</span>;
function Hoja({ titulo, children, zorro = false }) {
  return (
    <div className="ec13-hoja">
      <div className="ec13-hoja-tit">
        {zorro && <Mascota especie="zorro" puestos={["gorra"]} tamano={44} animo="tranquila" titulo="Teo, el zorro que organiza la cumbre de la oficina" />}
        <span>{titulo}</span>
      </div>
      <p>{children}</p>
    </div>
  );
}

/* ── P1 · El doble de la suma (predice y revela) ───────────────────────── */
function Rondas({ x, teo }) {
  const ancho = `${(x / (x + 3)) * 100}%`;
  const fila = (n, conInvitados) => (
    <div className="ec13-fila" key={n}>
      <span className="ec13-ronda">{n}</span>
      <div className="ec13-barra">
        <span className="ec13-ins" style={{ width: ancho }}>{x} inscritos</span>
        {conInvitados ? <span className="ec13-inv">3</span> : <span className="ec13-falta">sin</span>}
      </div>
    </div>
  );
  const total = teo ? 2 * x + 3 : 2 * (x + 3);
  const tex = teo ? `2 \\cdot ${x} + 3` : `2(${x} + 3)`;
  return (
    <div className={`ec13-rondas${teo ? " ec13-teo" : ""}`}>
      <span className="pc-rotulo">{teo ? "Lo que escribió Teo" : "Lo que pasa"}</span>
      {fila("1.ª", true)}
      {fila("2.ª", !teo)}
      <p className="ec13-total">
        <span className="ec-sin-corte"><M t={`${pinta(tex)} = ${pinta(String(total))}`} /></span>
        <span className={`ec13-ver${total === 40 ? " ec13-si" : ""}`}>{total === 40 ? "da 40" : total < 40 ? "faltan" : "sobran"}</span>
      </p>
    </div>
  );
}
function P1Doble({ listo }) {
  const q = Q("ec13-q1");
  const [op, setOp] = useState(null);
  const [x, setX] = useState(14);
  const piz = useRef(null);
  const res = useRef(null);
  const listos = x === 17;
  const [visto, setVisto] = useState(false);
  useEffect(() => { if (listos) setVisto(true); }, [listos]);
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  useEffect(() => { if (visto) { const t = verAhora(res.current, "nearest", 200); return () => clearTimeout(t); } return undefined; }, [visto]);
  return (
    <>
      <Hoja titulo="Los refrigerios del taller" zorro>
        Cada asistente recibe <N>2 refrigerios</N>. Asisten <X>x inscritos</X> y <N>3 invitados</N>, y se pidieron <N>40 refrigerios</N>. Teo, el pasante, escribió <span className="ec-sin-corte"><M t={pinta("2x + 3 = 40", true)} /></span>.
      </Hoja>
      <p className="pc-pregunta">{q.pregunta}</p>
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      {op && (
        <div className="pc-pizarra ec-sim ec13-p1" ref={piz} style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
          <p className="ec-nota">Cada barra es <strong>una ronda</strong>: un refrigerio para cada asistente. Mueve x hasta que lo que pasa dé <strong>40</strong>.</p>
          <Rondas x={x} />
          <Rondas x={x} teo />
          <Stepper etiqueta="Inscritos (x)" nombre="x" valor={x} min={12} max={20} onCambio={setX} />
        </div>
      )}
      <div ref={res} style={{ scrollMarginBottom: 96 }}>
        {visto && (
          <div className="pc-pizarra ec-lista">
            <p className="ec-nota">Con <strong>17 inscritos</strong>: <span className="ec-sin-corte"><M t={pinta("2(17 + 3) = 40")} /></span>. La de Teo, <span className="ec-sin-corte"><M t={pinta("2x + 3 = 40")} /></span>, da <strong>18,5 inscritos</strong>: media persona.</p>
          </div>
        )}
      </div>
      {visto && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque">«El doble de <strong>la suma</strong>» dobla todo lo sumado: <span className="ec-sin-corte"><M t={pinta("2(x + 3)")} /></span>, con paréntesis. Si la traducción falla, la ecuación se resuelve bien… pero es de <strong>otro</strong> problema.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Ejemplo completo: el presupuesto del foro ─────────────────────── */
const P2_PASOS = [
  { partes: ex("x:lin#x|=#eq|\\text{días de foro}#d", "s0"), lectura: "x igual a días de foro",
    porque: "Leer hasta la pregunta: piden cuántos días. Esa es la incógnita y se nombra con x." },
  { partes: ex("3x:lin#a|+#o1|14:cte#b|=#eq|59:cte#c", "s1", { desde: { a: "x" } }), lectura: "3x más 14 igual a 59",
    porque: "Traducir: lo que se gasta = lo que hay. Los días cuestan 3x; los tiquetes, 14; hay 59.",
    pregunta: Q("ec13-q2") },
  { partes: rosa(ex("3x:lin#a|+#o1|14:cte#b|−#o2|14:fac#l2|=#eq|59:cte#c|−#o3|14:fac#r2", "s2", { hacia: { b: "n", l2: "n", c: "n", r2: "n" } }), ["o2", "o3"]),
    lectura: "menos 14 a los dos lados", porque: "Resolver: se resta 14 a los dos lados." },
  { partes: ex("3x:lin#a|=#eq|45:cte#n", "s3"), lectura: "3x igual a 45", porque: "59 − 14 = 45." },
  { partes: rosa(ex("3x:lin#a|÷#o1|3:fac#l|=#eq|45:cte#n|÷#o2|3:fac#r", "s4"), ["o1", "o2"]), lectura: "entre 3 a los dos lados",
    porque: "Se divide entre 3 a los dos lados." },
  { partes: ex("x:lin#a|=#eq|15:cte#n", "s5"), lectura: "x igual a 15", porque: "45 ÷ 3 = 15. Ojo: x = 15 todavía no es la respuesta del problema." },
  { partes: ex("15:cte#n|\\text{días}#u", "s6"), lectura: "15 días",
    porque: "Responder, con unidad: alcanza para 15 días. Se comprueba en el texto: 3 · 15 + 14 = 59 millones." },
];
const ETAPA_P2 = [1, 2, 3, 3, 3, 3, 4];
function P2Completo({ listo }) {
  const [i, setI] = useState(0);
  const [fin, setFin] = useState(false);
  return (
    <>
      <Etapas activa={ETAPA_P2[i]} todas={fin} />
      <Hoja titulo="El presupuesto del foro" zorro>
        La oficina tiene <N>59 millones</N> para un foro. Los tiquetes ya costaron <N>14 millones</N> y cada día de foro cuesta <N>3 millones</N>. <X>¿Cuántos días alcanza?</X>
      </Hoja>
      <div className="ec-pasos-largos ec13-pasos"><PasoAPaso pasos={P2_PASOS} onPaso={setI} onFin={() => { setFin(true); listo(); }} /></div>
    </>
  );
}

/* ── P3 · Falta un paso: el interés ────────────────────────────────────── */
const P3_RES = {
  respuesta: "5", pideFactorizada: false,
  alAcertar: "Eso: 12 ÷ 2,4 = 5.",
  revisor: (escrito) => {
    const v = leerUno(escrito);
    if (v === null) return { estado: "ilegible", mensaje: "No alcanzo a leerlo. Escribe solo el número, por ejemplo 3." };
    if (cerca(v, 5)) return { estado: "bien" };
    if (cerca(v, 0.2)) return { estado: "error", mensaje: "Al revés: es 12 ÷ 2,4, no 2,4 ÷ 12." };
    if (cerca(v, 28.8)) return { estado: "error", mensaje: "Se divide entre 2,4 a los dos lados, no se multiplica." };
    if (cerca(v, 0.05)) return { estado: "error", mensaje: "El 6 % va como 0,06, no como 6: queda 2,4x = 12." };
    return { estado: "error", mensaje: `Con x = ${coma(v)}: 2,4 · ${coma(v)} = ${coma(2.4 * v)}, no 12. Divide los dos lados entre 2,4.` };
  },
};
const P3_PASOS = [
  { partes: ex("x:lin#x|=#eq|\\text{años}#d", "t0"), lectura: "x igual a años",
    porque: "Piden en cuántos años: x = número de años." },
  { partes: ex("40:cte#p|·#m1|0{,}06:cte#r|·#m2|x:lin#x|=#eq|12:cte#i", "t1"), lectura: "40 por 0,06 por x igual a 12",
    porque: "Traducir: interés simple, I = P · r · t. El 6 % se escribe 0,06." },
  { partes: ex("2{,}4x:lin#x|=#eq|12:cte#i", "t2", { desde: { x: "x" } }), lectura: "2,4x igual a 12",
    porque: "40 · 0,06 = 2,4. Falta resolver, y lo haces tú." },
  { partes: ex("x:lin#x|=#eq|5:cte#i", "t3"), lectura: "x igual a 5",
    hueco: { q: soloPregunta("ec13-q3"), teclas: [{ v: ",", l: ",", a: "Coma decimal" }, { v: "⌫", l: "⌫", a: "Borrar" }], placeholder: "Ej.: 3", ejercicio: P3_RES },
    porque: "Entre 2,4 a los dos lados: x = 5." },
  { partes: ex("5:cte#i|\\text{años}#u", "t4"), lectura: "5 años",
    porque: "Responder: Teo necesita 5 años. En el texto: 40 · 0,06 · 5 = 12 millones." },
];
const ETAPA_P3 = [1, 2, 3, 3, 4];
function P3Falta({ listo }) {
  const [i, setI] = useState(0);
  const [fin, setFin] = useState(false);
  return (
    <>
      <Etapas activa={ETAPA_P3[i]} todas={fin} />
      <Hoja titulo="El interés">
        Teo invierte <N>40 millones</N> a interés simple al <N>6 % anual</N> y quiere ganar <N>12 millones</N> de interés. <X>¿En cuántos años lo logra?</X>
      </Hoja>
      <div className="ec-pasos-largos ec13-pasos"><PasoAPaso pasos={P3_PASOS} onPaso={setI} onFin={() => { setFin(true); listo(); }} /></div>
    </>
  );
}

/* ── P4 · Faltan dos: el salón ─────────────────────────────────────────── */
const cumpleP4 = (v) => v * (v + 4) === 60;
const P4_RES = {
  respuesta: "6", pideFactorizada: false,
  alAcertar: "Eso: (x + 10)(x − 6) = 0 da −10 y 6, y un ancho no es negativo.",
  revisor: (escrito) => {
    const l = leerLista(escrito);
    if (!l || !l.length) return { estado: "ilegible", mensaje: "No alcanzo a leerlo. Escribe solo el número de metros, por ejemplo 3." };
    if (l.length === 1 && l[0] === 6) return { estado: "bien" };
    if (l.includes(-10) && l.includes(6)) return { estado: "error", mensaje: "Sobra −10: resuelve la ecuación, pero un ancho no mide −10 m." };
    if (l.includes(-10)) return { estado: "error", mensaje: "−10 cumple la ecuación, pero un ancho no es negativo. Busca la otra solución." };
    if (l.includes(10)) return { estado: "error", mensaje: "10 m es el largo (6 + 4). Piden el ancho." };
    const v = l[0];
    if (!cumpleP4(v)) return { estado: "error", mensaje: `Con ancho ${sinMenos(v)}: ${sinMenos(v)} · ${sinMenos(v + 4)} = ${sinMenos(v * (v + 4))}, no 60. Busca dos números que multiplicados den −60 y sumados 4.` };
    return { estado: "error", mensaje: "Escribe solo el ancho, en metros." };
  },
};
const P4_PASOS = [
  { partes: ex("x:lin#x|=#eq|\\text{ancho (m)}#d", "u0"), lectura: "x igual al ancho, en metros",
    porque: "Piden el ancho: x = ancho. El largo, 4 m más, se nombra con la misma x: x + 4." },
  { partes: ex("x:lin#x|(#p1|x:lin#y|+#o1|4:cte#c|)#p2|=#eq|60:cte#a", "u1"), lectura: "x por, x más 4, igual a 60",
    porque: "Traducir: área = largo × ancho. Sumar los lados daría el borde, no el área." },
  { partes: ex("x^2:cuad#x|+#o1|4x:lin#y|=#eq|60:cte#a", "u2", { desde: { y: "y" } }), lectura: "x al cuadrado más 4x igual a 60",
    porque: "Se reparte la x: x · x + x · 4." },
  { partes: ex("x^2:cuad#x|+#o1|4x:lin#y|−#o2|60:cte#a|=#eq|0:cte#z", "u3"), lectura: "x al cuadrado más 4x menos 60 igual a 0",
    porque: "Todo a un lado. Faltan resolver y responder: los dos los haces tú." },
  { partes: ex("6:cte#a|\\text{m de ancho}#u", "u4"), lectura: "6 metros de ancho",
    hueco: { q: soloPregunta("ec13-q4"), teclas: [{ v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }], placeholder: "Ej.: 3", ejercicio: P4_RES },
    porque: "Candidatos −10 y 6. −10 resuelve la ecuación, no el problema: se descarta. Ancho 6 m, largo 10 m: 6 · 10 = 60." },
];
const ETAPA_P4 = [1, 2, 3, 3, 4];
/* Con el hueco abierto, el estudiante todavía está resolviendo: la tira marca «Resolver». */
const etapaP4 = ({ i, hueco }) => (hueco ? 3 : ETAPA_P4[i]);
function Rectangulo({ resuelto }) {
  const l = (t) => (resuelto ? t[1] : t[0]);
  return (
    <svg className="ec13-rect" viewBox="0 0 240 120" role="img" aria-label={resuelto ? "Rectángulo de 6 m de ancho y 10 m de largo: 60 metros cuadrados" : "Rectángulo de ancho x y largo x + 4: 60 metros cuadrados"}>
      <rect x="40" y="10" width="190" height="84" rx="6" className="ec13-rect-r" />
      <text x="135" y="58" textAnchor="middle" className="ec13-rect-a">60 m²</text>
      <text x="32" y="56" textAnchor="end" className="ec13-rect-x">{l(["x", "6"])}</text>
      <text x="135" y="114" textAnchor="middle" className="ec13-rect-x">{l(["x + 4", "10"])}</text>
    </svg>
  );
}
function P4Faltan({ listo }) {
  const [est, setEst] = useState({ i: 0, hueco: false });
  const [fin, setFin] = useState(false);
  return (
    <>
      <Etapas activa={etapaP4(est)} todas={fin} />
      <Hoja titulo="El salón del taller">
        El salón es un rectángulo de <N>60 m²</N>. El largo mide <N>4 m más</N> que el ancho. <X>¿Cuánto mide el ancho?</X>
      </Hoja>
      <div className="pc-pizarra ec13-dibujo"><Rectangulo resuelto={est.i >= 4 && !est.hueco} /></div>
      <div className="ec-pasos-largos ec13-pasos"><PasoAPaso pasos={P4_PASOS} onEstado={setEst} onFin={() => { setFin(true); listo(); }} /></div>
    </>
  );
}

/* ── P5 · Tú solo: la mezcla de café + camino + ficha ──────────────────── */
const P5_RES = {
  respuesta: "4", pideFactorizada: false,
  alAcertar: "Eso: 4 kg del de 18 mil y 8 del de 24 mil.",
  revisor: (escrito) => {
    const v = leerUno(escrito);
    if (v === null) return { estado: "ilegible", mensaje: "No alcanzo a leerlo. Escribe solo los kilos, por ejemplo 3." };
    if (cerca(v, 4)) return { estado: "bien" };
    if (cerca(v, 8)) return { estado: "error", mensaje: "8 kg es del de 24 mil (12 − 4). Piden el de 18 mil." };
    if (v < 0) return { estado: "error", mensaje: "No hay kilos negativos. Del de 24 mil hay 12 − x kilos, no 12." };
    if (v > 12) return { estado: "error", mensaje: "La mezcla tiene 12 kg en total: no caben más de 12 de un solo café." };
    return { estado: "error", mensaje: `Con ${coma(v)} kg del de 18 mil, la mezcla vale 18 · ${coma(v)} + 24 · ${coma(12 - v)} = ${coma(18 * v + 24 * (12 - v))} mil, no 264.` };
  },
};
const P5_LINEAS = [
  ["x = \\text{kg del de 18 mil}", "nombrar"],
  ["12 - x = \\text{kg del de 24 mil}", "nombrar lo demás"],
  ["18x + 24(12 - x) = 264", "traducir: valor = valor"],
  ["18x + 288 - 24x = 264", "repartir"],
  ["-6x = -24", null, "-\\,288"],
  ["x = 4", null, "\\div (-6)"],
];
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <Etapas activa={0} todas={bien} />
      <Hoja titulo="La mezcla de café">
        Se mezclan <N>12 kg</N> de café en total: uno de <N>18 mil pesos</N> el kilo y otro de <N>24 mil</N> el kilo. Los 12 kg valen <N>264 mil pesos</N>. <X>¿Cuántos kilos del de 18 mil se usan?</X>
      </Hoja>
      <div className="ec13-p5">
      <EntradaMate etiqueta="Kilos del de 18 mil" teclas={[{ v: ",", l: ",", a: "Coma decimal" }, { v: "⌫", l: "⌫", a: "Borrar" }]} placeholder="Ej.: 3" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino</span>
            <ol>
              {P5_LINEAS.map(([t, neutra, op]) => (
                <li key={t}><span className="ec-sin-corte"><M t={pinta(t)} /></span>{op && <span className="ec-op-chica"><M t={op} /> a los dos</span>}{neutra && <span className="ec-op-neutra">{neutra}</span>}</li>
              ))}
              <li><span>4 kg del de 18 mil y 8 del de 24 mil</span><span className="ec-op-neutra">responder</span></li>
            </ol>
            <p className="ec-nota">En el texto: <span className="ec-sin-corte"><M t={pinta("18 \\cdot 4 + 24 \\cdot 8 = 264")} /> mil.</span></p>
          </div>
          <Ficha titulo="Plantear una ecuación" boton="Ver la ficha: los cinco pasos"
            definicion={<>Una ecuación <strong>modela</strong> un problema: dice con símbolos lo que dice el texto.
              <span className="ec-tres ec13-cinco">
                <span>1. Leer hasta la pregunta.</span>
                <span>2. Nombrar la incógnita con x, y lo demás con la misma x.</span>
                <span>3. Traducir el texto a una ecuación.</span>
                <span>4. Resolver.</span>
                <span>5. Responder con unidades; descartar lo que no tiene sentido.</span>
              </span></>}
            ejemplos={[
              { tex: pinta("2(x + 3) = 40"), nota: "«El doble de la suma» de x y 3: con paréntesis." },
              { tex: pinta("x(x + 4) = 60"), nota: "Área = largo × ancho. Ancho: 6 m." },
            ]}
            contraejemplos={[
              { tex: pinta("2x + 3 = 40"), nota: "Mal: los 3 invitados también reciben 2." },
              { tex: pinta("x = -10"), nota: "Mal como respuesta: no hay anchos negativos." },
            ]} />
        </AlaVista>
      )}
      </div>
    </>
  );
}

export const Q13 = {
  id: "pc-ec-a13-plantear-ecuacion",
  etiqueta: "precalculo/plantear-ecuacion",
  titulo: "Plantear una ecuación desde un problema",
  pantallas: [
    { C: P1Doble, titulo: "El doble de la suma" },
    { C: P2Completo, titulo: "Los cinco pasos" },
    { C: P3Falta, titulo: "Te toca resolver" },
    { C: P4Faltan, titulo: "Resolver y responder" },
    { C: P5Solo, titulo: "Tú solo" },
  ],
};

export default function Q13Plantear(props) {
  return <Aprender rotulo="Ecuaciones · Q13" titulo={Q13.titulo} etiqueta={Q13.etiqueta} pantallas={Q13.pantallas} {...props} />;
}
