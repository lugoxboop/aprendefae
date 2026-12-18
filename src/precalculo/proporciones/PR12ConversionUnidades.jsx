import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, EntradaMate, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { FraccionPasos } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import "../numeros-reales/numeros-reales.css";
import "../expresiones-racionales/expresiones-racionales.css";
import "./proporciones.css";

/*
 * T7 · P12 · Conversión de unidades con factores unitarios   concepto: precalculo/conversion-unidades
 *   id: pc-pr-a12-conversion-unidades
 * Plan: temas/precalculo/proporciones/plan.md (P12). Subtema: conversion-de-unidades (sesión 33).
 * Bases: T1 N10 producto de fracciones (y P2 proporción).
 * Idea: cambiar de unidad es MULTIPLICAR POR 1 escrito de otra forma (1 000 m / 1 km = 1): se usa el
 *   factor que tiene ABAJO la unidad que se quiere quitar, y las unidades se cancelan como factores.
 * Lo que confunde (plan, E-P10): pesos a dólares multiplicando por la tasa (900 · 4 = 3 600 dólares);
 *   el factor al revés; en km/h → m/s, dejar las horas abajo dos veces.
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA (procedimiento), desvanecido desde el final
 *   (Renkl y Atkinson, 2003), con autoexplicación en el paso clave (Aleven y Koedinger, 2002).
 *   La unidad que se cancela SE TACHA arriba y abajo y luego viaja hasta lo que queda (regla 7):
 *   FraccionPasos de R3 (el mismo gesto que cancelar un factor común en una fracción algebraica).
 *   P1 completo: pesos → dólares (900 mil pesos, tasa inventada 1 dólar = 4 mil pesos → 225).
 *      Antes, el sentido (pr12-q1: ¿más o menos dólares que 900?) y la elección del factor (pr12-q2).
 *   P2 falta el último paso: km → m (2,4 km → 2 400 m). Porqué del factor (pr12-q3) y el
 *      estudiante calcula (pr12-q4).
 *   P3 faltan dos: km/h → m/s (54 km/h → 15 m/s). Elige el factor de las horas (pr12-q5) y
 *      calcula (pr12-q6).
 *   P4 tú solo: dólares → pesos (85 dólares → 340 mil pesos, pr12-q7) + resumen + ficha.
 * Colores (plan §6): la unidad de partida (y su cantidad) cian; la de llegada (y el resultado)
 *   violeta; los números del factor unitario ámbar; la raya que tacha, rosa (cancelar no es error).
 * Mascota (plan §6): ninguna en las conversiones: la fracción sola.
 * Números distintos de los Hacer de Gen (h10: 2,5 km, 600 mil pesos → 150, 72 km/h → 20; h11; h12:
 *   1,8 km). Misma tasa inventada y mismas palabras que h10 («Tasa inventada: 1 dólar = 4 mil pesos»).
 * Respaldo: ejemplo resuelto que se retira (Renkl y Atkinson, 2003; Sweller, 2006); análisis
 *   dimensional como cancelación de factores (Stewart, Redlin y Watson, Precálculo, apéndice de
 *   unidades); comprobar el sentido antes de calcular (Lamon, 2007).
 * Fuente: sílabo FIGO201I, sesión 33 (conversión de unidades). Cifras inventadas.
 */

const T = (s) => `\\text{${s}}`;
/* Una parte de FraccionPasos: papel p (partida, cian), l (llegada, violeta), f (factor, ámbar), n (sin color). */
const pt = (k, tex, papel, extra = {}) => ({ k, tex, rol: { p: "lin", l: "cuad", f: "cte" }[papel], ...extra });
const tacha = (k, tex, extra = {}) => pt(k, tex, "p", { tachar: true, ...extra });
const por = (k) => ({ k, op: "·" });
const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const par = (t) => c(LIN, t), lle = (t) => c(CUAD, t), fa = (t) => c(CTE, t);
const sinContexto = (id) => ({ ...Q(id), rol: "", situacion: "" });

/*
 * Pasos: un paso a la vez. Cada paso pinta una FraccionPasos (numP/denP/resto) o una vista propia.
 * Con `pregunta` (id), el botón espera la autoexplicación; con `hueco`, espera la respuesta escrita.
 * Entre dos pasos con FraccionPasos, cada parte viaja o se tacha (Expresion, FLIP).
 */
function Pasos({ pasos, onFin }) {
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(false);
  const boton = useRef(null);
  const preg = useRef(null);
  const p = pasos[i];
  const espera = Boolean(p.pregunta || p.hueco) && !ok;
  const ultimo = i === pasos.length - 1;
  useEffect(() => {
    if (espera) return undefined;
    const t = setTimeout(() => boton.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), i === 0 ? 400 : 900);
    return () => clearTimeout(t);
  }, [i, espera]);
  useEffect(() => {
    if (!p.pregunta && !p.hueco) return undefined;
    const t = setTimeout(() => preg.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), i === 0 ? 1900 : 900);
    return () => clearTimeout(t);
  }, [i]); // eslint-disable-line react-hooks/exhaustive-deps
  const avanzar = () => {
    if (ultimo) { onFin?.(); return; }
    setOk(false);
    setI(i + 1);
  };
  return (
    <div className="fr3-pasos">
      <div className="pc-pizarra p12-piz">
        <span className="pc-rotulo"><span className="fr3-paso-n">{i + 1}</span> {p.titulo}</span>
        {p.vista
          ? p.vista
          : <>
            <FraccionPasos numP={p.numP} denP={p.denP} lecturaNum={p.ln} lecturaDen={p.ld} />
            <p className="p12-resto pp-sin-corte" aria-live="polite">{p.resto && <span key={p.resto} className="p12-resto-in"><M t={p.resto} /></span>}</p>
          </>}
      </div>
      <p className="pc-porque" key={`p${i}`}>{pegar(p.porque)}</p>
      {(p.pregunta || p.hueco) && (
        <div ref={preg} style={{ scrollMarginBottom: 96, scrollMarginTop: 12 }}>
          {p.pregunta
            ? <Autoexplicacion key={`q${i}`} q={sinContexto(p.pregunta)} datos={false} onBien={() => setTimeout(() => setOk(true), 1200)} />
            : <EntradaMate key={`h${i}`} q={sinContexto(p.hueco.q)} ejercicio={p.hueco.ejercicio} teclas={false} placeholder="Número" onBien={() => setTimeout(() => setOk(true), 1200)} />}
        </div>
      )}
      <button ref={boton} type="button" className="pc-boton pc-a-la-vista" style={{ flex: "0 0 auto", scrollMarginBottom: 96 }} hidden={espera || (ultimo && !onFin)} onClick={avanzar}>
        {ultimo ? "Listo" : "Siguiente paso"}
      </button>
    </div>
  );
}

/* Un «1 disfrazado»: la equivalencia y sus dos fracciones, que valen 1. */
function Unos({ igualdad, fracciones, lectura }) {
  return (
    <div className="p12-unos" role="group" aria-label={lectura}>
      <p className="p12-igualdad pp-sin-corte"><M t={igualdad} /></p>
      <div className="p12-dos">
        {fracciones.map((f) => <span key={f} className="pp-sin-corte"><M t={`${f} = 1`} /></span>)}
      </div>
    </div>
  );
}

/* ── P1 · Ejemplo completo: pesos a dólares ───────────────────────────── */
const MP = T("mil pesos"), DOL = T("dólar"), DOLS = T("dólares");
const PASOS_P1 = [
  { titulo: "Dos formas de escribir 1",
    vista: <Unos igualdad={`${fa(1)}\\,${lle(DOL)} = ${fa(4)}\\,${par(MP)}`}
      fracciones={[`\\dfrac{${fa(1)}\\,${lle(DOL)}}{${fa(4)}\\,${par(MP)}}`, `\\dfrac{${fa(4)}\\,${par(MP)}}{${fa(1)}\\,${lle(DOL)}}`]}
      lectura="1 dólar es igual a 4 mil pesos. 1 dólar sobre 4 mil pesos es igual a 1; 4 mil pesos sobre 1 dólar es igual a 1." />,
    porque: "Un dólar y 4 mil pesos son la misma plata. Por eso cada fracción vale 1, y multiplicar por 1 no cambia cuánta plata tienes.",
    pregunta: "pr12-q2" },
  { titulo: "Multiplicar por el factor",
    numP: [pt("n", "900", "p"), pt("u", MP, "p"), por("o"), pt("f1", "1", "f"), pt("d", DOL, "l")],
    denP: [pt("f4", "4", "f"), pt("v", MP, "p")],
    ln: "900 mil pesos por 1 dólar", ld: "4 mil pesos",
    porque: "900 mil pesos por el factor que tiene los pesos abajo. Es multiplicar por 1: la plata es la misma." },
  { titulo: "Cancelar la unidad",
    numP: [pt("n", "900", "p"), tacha("u", MP, { hacia: "n" }), por("o"), pt("f1", "1", "f"), pt("d", DOL, "l")],
    denP: [pt("f4", "4", "f"), tacha("v", MP, { hacia: "f4" })],
    ln: "900, mil pesos tachado, por 1 dólar", ld: "4, mil pesos tachado",
    porque: "Mil pesos arriba y mil pesos abajo: se cancelan, como un factor común en una fracción. Solo queda dólar." },
  { titulo: "Queda la unidad nueva",
    numP: [pt("n", "900", "p"), pt("ds", DOLS, "l", { desde: "d" })],
    denP: [pt("f4", "4", "f")],
    resto: "= \\,?",
    ln: "900 dólares", ld: "4, igual a cuánto",
    porque: "Lo que queda es 900 entre 4, y la unidad es dólares. El 1 de arriba no cambia nada." },
  { titulo: "Dividir",
    numP: [pt("n", "900", "p"), pt("ds", DOLS, "l")],
    denP: [pt("f4", "4", "f")],
    resto: `= ${lle(`225\\,${DOLS}`)}`,
    ln: "900 dólares", ld: "4, igual a 225 dólares",
    porque: "900 ÷ 4 = 225 dólares. Menos de 900: cada dólar cuesta 4 mil pesos." },
];

/* Contexto, la pregunta del sentido y, al acertarla, el ejemplo resuelto. Al final, la comprobación. */
function Caso({ sentido, contexto, pasos, cierre, listo }) {
  const [dir, setDir] = useState(!sentido);
  const [fin, setFin] = useState(false);
  const ej = useRef(null);
  useEffect(() => { if (dir && sentido) { const t = verAhora(ej.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [dir]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      {contexto && <p className="pc-contexto">{pegar(contexto)}</p>}
      {sentido && <Autoexplicacion q={Q(sentido)} onBien={() => setDir(true)} />}
      <div ref={ej} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {dir && <div className="pp-entra"><Pasos pasos={pasos} onFin={() => setFin(true)} /></div>}
      </div>
      {fin && (
        <AlaVistaTras ms={500}>
          <div className="pc-pizarra pp-sim p12-piz">
            <span className="pc-rotulo">Comprueba de vuelta</span>
            {cierre.tex.map((t) => <p key={t} className="p12-linea pp-sin-corte"><M t={t} /></p>)}
          </div>
          <p className="pc-porque">{pegar(cierre.texto)}</p>
          <FinTras ms={1400} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

function P1Pesos({ listo }) {
  return (
    <Caso sentido="pr12-q1" pasos={PASOS_P1} listo={listo}
      cierre={{ tex: [`${par(`225\\,${DOLS}`)} \\cdot \\dfrac{${fa(4)}\\,${lle(MP)}}{${fa(1)}\\,${par(DOL)}}`, `= ${lle(`900\\,${MP}`)}`],
        texto: "De vuelta se usa el otro factor, el que tiene dólar abajo: 225 · 4 = 900 mil pesos. Multiplicar por la tasa es para ir de dólares a pesos, no al revés." }} />
  );
}

/* ── P2 · Te falta un paso: kilómetros a metros ───────────────────────── */
const KM = T("km"), MT = T("m");
const P2_RES = {
  respuesta: "2400", pideFactorizada: false,
  alAcertar: "Eso: 2,4 · 1 000 = 2 400 m.",
  errores: [
    { expresion: "2.4", codigo: "E-P10", mensaje: "Si escribiste 2.400 con punto de miles, escríbelo sin punto: 2400. Si no, falta multiplicar 2,4 por 1 000." },
    { expresion: "240", codigo: "E-P10", mensaje: "240 sería multiplicar por 100. El factor dice 1 000 m por cada km." },
    { expresion: "24", codigo: "E-P10", mensaje: "24 sería multiplicar por 10. El factor dice 1 000 m por cada km." },
    { expresion: "0.0024", codigo: "E-P10", mensaje: "Dividiste entre 1 000. Arriba quedó 2,4 · 1 000 y abajo 1: se multiplica." },
  ],
  mensajes: { error: "Arriba quedó 2,4 · 1 000 m y abajo 1: haz esa cuenta." },
};
const PASOS_P2 = [
  { titulo: "El factor de km a m",
    vista: <Unos igualdad={`${fa(1)}\\,${par(KM)} = ${fa("1\\,000")}\\,${lle(MT)}`}
      fracciones={[`\\dfrac{${fa("1\\,000")}\\,${lle(MT)}}{${fa(1)}\\,${par(KM)}}`]}
      lectura="1 kilómetro es igual a 1 000 metros. 1 000 metros sobre 1 kilómetro es igual a 1." />,
    porque: "Los km están en la cantidad, arriba: el factor que sirve lleva km abajo.",
    pregunta: "pr12-q3" },
  { titulo: "Multiplicar por el factor",
    numP: [pt("n", "2{,}4", "p"), pt("u", KM, "p"), por("o"), pt("f1", "1\\,000", "f"), pt("d", MT, "l")],
    denP: [pt("f4", "1", "f"), pt("v", KM, "p")],
    ln: "2,4 kilómetros por 1 000 metros", ld: "1 kilómetro",
    porque: "2,4 km por el factor que tiene km abajo." },
  { titulo: "Cancelar la unidad",
    numP: [pt("n", "2{,}4", "p"), tacha("u", KM, { hacia: "n" }), por("o"), pt("f1", "1\\,000", "f"), pt("d", MT, "l")],
    denP: [pt("f4", "1", "f"), tacha("v", KM, { hacia: "f4" })],
    ln: "2,4, kilómetros tachado, por 1 000 metros", ld: "1, kilómetro tachado",
    porque: "km arriba y km abajo se cancelan. Queda m." },
  { titulo: "Calcular",
    numP: [pt("n", "2{,}4", "p"), por("o"), pt("f1", "1\\,000", "f"), pt("d", MT, "l")],
    denP: [pt("f4", "1", "f")],
    resto: "= \\,?",
    ln: "2,4 por 1 000 metros", ld: "1, igual a cuánto",
    porque: "Te toca a ti: haz la cuenta que quedó.",
    hueco: { q: "pr12-q4", ejercicio: P2_RES } },
  { titulo: "Calcular",
    numP: [pt("n", "2{,}4", "p"), por("o"), pt("f1", "1\\,000", "f"), pt("d", MT, "l")],
    denP: [pt("f4", "1", "f")],
    resto: `= ${lle(`2\\,400\\,${MT}`)}`,
    ln: "2,4 por 1 000 metros", ld: "1, igual a 2 400 metros",
    porque: "2 400 m. Más metros que km: cada km tiene 1 000 m." },
];
function P2Km({ listo }) {
  const q = Q("pr12-q4");
  return (
    <Caso contexto={`${q.rol} ${q.situacion}`} pasos={PASOS_P2} listo={listo}
      cierre={{ tex: [`${par(`2\\,400\\,${MT}`)} \\cdot \\dfrac{${fa(1)}\\,${lle(KM)}}{${fa("1\\,000")}\\,${par(MT)}}`, `= ${lle(`2{,}4\\,${KM}`)}`],
        texto: "De vuelta, el factor se voltea: 1 km / 1 000 m. Siempre abajo la unidad que se quiere quitar." }} />
  );
}

/* ── P3 · Te faltan dos: km/h a m/s ───────────────────────────────────── */
const HR = T("h"), SG = T("s");
const P3_RES = {
  respuesta: "15", pideFactorizada: false,
  alAcertar: "Eso: 54 000 ÷ 3 600 = 15 m/s.",
  errores: [
    { expresion: "54000", codigo: "E-P10", mensaje: "54 000 es el numerador. Falta dividir entre 3 600, lo de abajo." },
    { expresion: "0.015", codigo: "E-P10", mensaje: "0,015 son km por segundo: faltó el 1 000 de los metros. Arriba va 54 · 1 000." },
    { expresion: "900", codigo: "E-P10", mensaje: "900 sale de dividir entre 60: son metros por minuto. Una hora tiene 3 600 segundos." },
    { expresion: "194400000", codigo: "E-P10", mensaje: "Multiplicaste por 3 600. El 3 600 está abajo: se divide." },
  ],
  mensajes: { error: "Arriba quedó 54 · 1 000 y abajo 3 600: divide." },
};
const PASOS_P3 = [
  { titulo: "La velocidad es una fracción",
    numP: [pt("n", "54", "p"), pt("u", KM, "p")],
    denP: [pt("h1", "1", "n"), pt("hh", HR, "p")],
    ln: "54 kilómetros", ld: "1 hora",
    porque: "54 km/h son 54 km en 1 hora: km arriba y horas abajo. Hay dos unidades que cambiar." },
  { titulo: "Primero, los km",
    numP: [pt("n", "54", "p"), tacha("u", KM), por("o1"), pt("f1", "1\\,000", "f"), pt("d", MT, "l")],
    denP: [pt("h1", "1", "n"), pt("hh", HR, "p"), por("o2"), pt("f4", "1", "f"), tacha("v", KM)],
    ln: "54, kilómetros tachado, por 1 000 metros", ld: "1 hora por 1, kilómetro tachado",
    porque: "Con 1 000 m / 1 km los km se cancelan. Quedan metros por hora: falta cambiar las horas.",
    pregunta: "pr12-q5" },
  { titulo: "Después, las horas",
    numP: [pt("n", "54", "p"), tacha("u", KM), por("o1"), pt("f1", "1\\,000", "f"), pt("d", MT, "l"), por("o3"), pt("g1", "1", "f"), tacha("hh2", HR)],
    denP: [pt("h1", "1", "n"), tacha("hh", HR), por("o2"), pt("f4", "1", "f"), tacha("v", KM), por("o4"), pt("g2", "3\\,600", "f"), pt("s", SG, "l")],
    ln: "54, kilómetros tachado, por 1 000 metros, por 1, hora tachada", ld: "1, hora tachada, por 1, kilómetro tachado, por 3 600 segundos",
    porque: "Con 1 h / 3 600 s, horas arriba y horas abajo se cancelan. Quedan metros por segundo." },
  { titulo: "Calcular",
    numP: [pt("n", "54", "p"), por("o1"), pt("f1", "1\\,000", "f"), pt("d", MT, "l")],
    denP: [pt("g2", "3\\,600", "f"), pt("s", SG, "l")],
    resto: "= \\,?",
    ln: "54 por 1 000 metros", ld: "3 600 segundos, igual a cuánto",
    porque: "Sin las unidades tachadas y sin los unos, queda esto. Te toca la cuenta.",
    hueco: { q: "pr12-q6", ejercicio: P3_RES } },
  { titulo: "Calcular",
    numP: [pt("n", "54", "p"), por("o1"), pt("f1", "1\\,000", "f"), pt("d", MT, "l")],
    denP: [pt("g2", "3\\,600", "f"), pt("s", SG, "l")],
    resto: `= ${lle(`15\\,${MT}/${SG}`)}`,
    ln: "54 por 1 000 metros", ld: "3 600 segundos, igual a 15 metros por segundo",
    porque: "15 m/s: cada segundo, el bus avanza 15 metros." },
];
function P3Bus({ listo }) {
  const q = Q("pr12-q6");
  return (
    <Caso contexto={`${q.rol} ${q.situacion}`} pasos={PASOS_P3} listo={listo}
      cierre={{ tex: [`${par(`15\\,\\dfrac{${MT}}{${SG}}`)} \\cdot ${fa("3\\,600")}\\,\\dfrac{${par(SG)}}{${lle(HR)}}`, `= ${lle(`54\\,000\\,\\dfrac{${MT}}{${HR}}`)} = ${lle(`54\\,\\dfrac{${KM}}{${HR}}`)}`],
        texto: "De vuelta: 15 m cada segundo, por los 3 600 segundos de una hora, son 54 000 m por hora: 54 km/h." }} />
  );
}

/* ── P4 · Tú solo: el hotel en pesos + ficha ──────────────────────────── */
const P4_RES = {
  respuesta: "340", pideFactorizada: false,
  alAcertar: "Eso: 85 · 4 = 340 mil pesos.",
  errores: [
    { expresion: "21.25", codigo: "E-P10", mensaje: "Dividiste entre 4: usaste el factor que tiene pesos abajo. Para quitar dólares, el factor lleva dólar abajo: 4 mil pesos / 1 dólar." },
    { expresion: "340000", codigo: "E-P10", mensaje: "Bien la cuenta, pero va en miles de pesos: escribe 340." },
    { expresion: "89", codigo: "E-P10", mensaje: "89 suma 4. El factor se multiplica: 85 · 4 mil pesos / 1 dólar." },
    { expresion: "81", codigo: "E-P10", mensaje: "81 resta 4. El factor se multiplica: 85 · 4 mil pesos / 1 dólar." },
  ],
  mensajes: { error: "Multiplica 85 dólares por el factor que tiene dólar abajo: 4 mil pesos / 1 dólar." },
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={Q("pr12-q7")} ejercicio={P4_RES} teclas={false} placeholder="Número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim p12-piz">
            <span className="pc-rotulo">La conversión</span>
            <p className="p12-linea pp-sin-corte"><M t={`${par("85")}\\,\\htmlClass{t-fac}{\\cancel{${par(DOLS)}}} \\cdot \\dfrac{${fa(4)}\\,${lle(MP)}}{${fa(1)}\\,\\htmlClass{t-fac}{\\cancel{${par(DOL)}}}}`} /></p>
            <p className="p12-linea pp-sin-corte"><M t={`= ${lle(`340\\,${MP}`)}`} /></p>
            <div className="pp-cuentas">
              <p><span className="pp-lado">Quitar</span><span>dólares: el factor lleva dólar abajo</span></p>
              <p><span className="pp-lado">Sentido</span><span>340 es más que 85: cada dólar vale 4 mil pesos</span></p>
            </div>
          </div>
          <Ficha titulo="Factor unitario" boton="Ver la ficha: factor unitario"
            definicion={<>Un <strong>factor unitario</strong> es una fracción que vale 1: arriba y abajo está la misma cantidad en dos unidades. Para cambiar de unidad se multiplica por el que tiene <strong>abajo la unidad que se quiere quitar</strong>; las unidades se cancelan como factores.
              <span className="pp-def-f"><M t={`\\dfrac{1\\,000\\ ${MT}}{1\\ ${KM}} = 1`} /></span></>}
            ejemplos={[
              { tex: `900\\ ${MP} \\cdot \\dfrac{1\\ ${DOL}}{4\\ ${MP}}`, nota: "Los pesos se cancelan: quedan 225 dólares." },
              { tex: `2{,}4\\ ${KM} \\cdot \\dfrac{1\\,000\\ ${MT}}{1\\ ${KM}} = 2\\,400\\ ${MT}`, nota: "Los km se cancelan: quedan metros." },
              { tex: `\\dfrac{${KM}}{${HR}} \\cdot \\dfrac{${MT}}{${KM}} \\cdot \\dfrac{${HR}}{${SG}} = \\dfrac{${MT}}{${SG}}`, nota: "54 km/h a m/s: dos factores, uno para los km y otro para las horas. Da 15 m/s." },
            ]}
            contraejemplos={[
              { tex: `900\\ ${MP} \\cdot \\dfrac{4\\ ${MP}}{1\\ ${DOL}}`, nota: "Mal: los pesos no se cancelan, quedan pesos · pesos. Es multiplicar por la tasa cuando hay que dividir." },
              { tex: `2{,}4\\ ${KM} \\cdot \\dfrac{100\\ ${MT}}{1\\ ${KM}}`, nota: "Mal: 1 km no son 100 m. Si arriba y abajo no son la misma cantidad, el factor no vale 1." },
              { tex: `\\dfrac{54\\ ${KM}}{1\\ ${HR}} \\cdot \\dfrac{3\\,600\\ ${SG}}{1\\ ${HR}}`, nota: "Mal: las horas quedan abajo dos veces y no se cancelan." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR12 = {
  id: "pc-pr-a12-conversion-unidades",
  etiqueta: "precalculo/conversion-unidades",
  titulo: "Conversión de unidades",
  pantallas: [
    { C: P1Pesos, titulo: "Ejemplo completo: pesos a dólares" },
    { C: P2Km, titulo: "Te falta un paso: km a metros" },
    { C: P3Bus, titulo: "Te faltan dos: km/h a m/s" },
    { C: P4Solo, titulo: "Tú solo: el hotel en pesos" },
  ],
};

export default function PR12ConversionUnidades(props) {
  return <Aprender rotulo="Proporciones · P12" titulo={PR12.titulo} etiqueta={PR12.etiqueta} pantallas={PR12.pantallas} {...props} />;
}
