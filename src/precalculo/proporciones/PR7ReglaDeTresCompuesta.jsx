import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, EntradaMate, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P7 · Regla de tres compuesta   concepto: precalculo/regla-de-tres-compuesta   id: pc-pr-a07-regla-de-tres-compuesta
 * Plan: temas/precalculo/proporciones/plan.md (P7). Subtema: regla-de-tres (sesión 31).
 * Bases: P5 regla de tres directa y P6 regla de tres inversa.
 * Idea: con tres o más magnitudes, CADA una se compara con la incógnita por separado, dejando las
 *   demás fijas. Directa → se multiplica por nuevo/viejo; inversa → por viejo/nuevo. Una magnitud a
 *   la vez: cada fracción es una regla de tres simple (las de P5 y P6).
 * Lo que confunde (plan): comparar las magnitudes entre sí y no con la incógnita («más delegados
 *   acaban el agua en menos días» → días inversa, cuando con los mismos delegados más días = más agua).
 * Formato (plan): EJEMPLO RESUELTO con TABLA DE FLECHAS (↑ directa, ↓ inversa), una magnitud a la vez,
 *   que se retira desde el final (Renkl y Atkinson, 2003).
 *   P1 completo: los folletos (8 delegados, 400 folletos, 5 h → 10 delegados, 600 folletos: 6 h).
 *      Antes de los pasos, pr7-q1: ¿con qué se comparan los delegados? (con las horas, folletos fijos).
 *      En el paso de los delegados, pr7-q2: ¿qué fracción entra por los folletos? (600/400).
 *   P2 falta el último paso: el agua (60 delegados, 3 días, 90 botellas → 80 delegados, 6 días: 240).
 *      pr7-q3 es la trampa del plan (días contra delegados), pr7-q4 el resultado.
 *   P3 faltan dos: los stands (6 voluntarios, 10 stands, 9 h → 9 voluntarios, 20 stands: 12 h).
 *      pr7-q5 las flechas de la tabla, pr7-q6 la primera fracción (6/9), pr7-q7 el resultado.
 *   P4 tú solo: la incógnita cambia de columna: los cocineros (5 cocineros, 200 platos, 4 h → 300
 *      platos en 3 h: 10 cocineros, pr7-q8) + resumen + ficha.
 *   Al cerrar cada caso, «una magnitud a la vez»: la situación intermedia real (10 delegados con 400
 *   folletos tardan 4 h), para que cada fracción se lea como una regla de tres simple.
 * Colores (plan §6): magnitudes conocidas cian (.t-lin); la incógnita y su columna violeta (.t-cuad),
 *   x incluida; la fracción de cada magnitud rosa (.t-fac, la operación). Ámbar no se usa: aquí no hay
 *   una constante a la vista.
 * Mascota (plan §6): ninguna en el ejemplo resuelto: la tabla de flechas y las fórmulas solas.
 * Números distintos de los Hacer de Gen (h06: 480/6/4 → 8/5; 4 traductores, 120 páginas, 3 días;
 *   5 buses, 200 delegados, 4 viajes; 3 técnicos, 8 h, 6 cabinas, 4 días). Mismo método que h06
 *   (directa: ahora/antes; inversa: antes/ahora), mismas palabras.
 * Respaldo: ejemplo resuelto que se retira (Renkl y Atkinson, 2003; Sweller, 2006); una magnitud a la
 *   vez para bajar la carga (Sweller, 1988); autoexplicación con menú (Aleven y Koedinger, 2002); el
 *   razonamiento proporcional con varias magnitudes (Lamon, 2012).
 * Fuente: sílabo FIGO201I, sesión 31 (regla de tres). Cifras inventadas.
 */

const CUAD = "#B9A4FF", LIN = "#4FC9E0", FAC = "#F592CF";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;
const con = (t) => c(LIN, t), bus = (t) => c(CUAD, t), fac = (t) => c(FAC, t);
const frac = (a, b) => `\\dfrac{${a}}{${b}}`;

/* Los pasos de una regla de tres compuesta con dos magnitudes, una a la vez:
   0: x = lo conocido; 1: entra la fracción de la 1.ª magnitud; 2: entra la de la 2.ª; 3: lo conocido
   y la 1.ª fracción viajan al resultado intermedio; 4: el intermedio y la 2.ª viajan al resultado. */
export function pasosComp({ b, f1, f2, par, res, porques }) {
  const X = { k: "x", tex: bus("x") }, E = { k: "e", op: "=" };
  const F1 = { k: "f1", tex: fac(frac(...f1)) }, F2 = { k: "f2", tex: fac(frac(...f2)) };
  const B = { k: "b", tex: bus(b) };
  const P = [
    { partes: [X, E, B], lectura: `x igual a ${b}` },
    { partes: [X, E, B, { k: "m1", op: "·" }, F1], lectura: `x igual a ${b} por ${f1[0]} sobre ${f1[1]}` },
    { partes: [X, E, { ...B, hacia: "p" }, { k: "m1", op: "·", hacia: "p" }, { ...F1, hacia: "p" }, { k: "m2", op: "·" }, F2],
      lectura: `x igual a ${b} por ${f1[0]} sobre ${f1[1]} por ${f2[0]} sobre ${f2[1]}` },
    { partes: [X, E, { k: "p", tex: bus(par), hacia: "r" }, { k: "m2", op: "·", hacia: "r" }, { ...F2, hacia: "r" }],
      lectura: `x igual a ${par} por ${f2[0]} sobre ${f2[1]}` },
    { partes: [X, E, { k: "r", tex: bus(res) }], lectura: `x igual a ${res}` },
  ];
  return P.map((p, i) => ({ ...p, porque: porques[i] }));
}

/*
 * La tabla de flechas: una columna por magnitud, la de la incógnita en violeta. Sobre cada magnitud,
 * su flecha respecto de la incógnita (↑ directa, ↓ inversa) cuando ya se decidió; debajo, la fracción
 * que entra. La magnitud que se compara se resalta; las demás conocidas dicen «fija».
 */
export function TablaFlechas({ cols, filas, inc, flechas = {}, factores = {}, activa = null, rotulo, etiqueta }) {
  const tipo = (j) => (j === inc ? "inc" : activa === j ? "activa" : activa != null ? "fija" : "");
  return (
    <div className="pc-pizarra pp-sim p7-hoja">
      {rotulo && <span className="pc-rotulo">{rotulo}</span>}
      <table className="p7-tabla" aria-label={etiqueta}>
        <thead>
          <tr>{cols.map((n, j) => <th key={n} data-col={tipo(j)}>{n}</th>)}</tr>
          <tr className="p7-flechas" aria-hidden="true">
            {cols.map((n, j) => (
              <td key={n} data-col={tipo(j)}>
                {j === inc ? <span className="p7-busca">se busca</span>
                  : flechas[j] ? <span className="p7-flecha pp-entra" data-f={flechas[j]}>{flechas[j] === "d" ? "↑ directa" : "↓ inversa"}</span>
                    : activa != null && activa !== j ? <span className="p7-fija">fija</span>
                      : <span className="p7-flecha" data-f="?">¿?</span>}
              </td>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f, i) => (
            <tr key={i}>{f.map((v, j) => <td key={j} data-col={tipo(j)} className="p7-valor">{v}</td>)}</tr>
          ))}
        </tbody>
        <tfoot aria-hidden="true">
          <tr>
            {cols.map((n, j) => (
              <td key={n} data-col={tipo(j)} className="p7-factor">
                {factores[j] && <span className="pp-entra pp-sin-corte"><M t={fac(`\\times ${frac(...factores[j])}`)} /></span>}
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

/* «Una magnitud a la vez»: la situación intermedia que esconde cada fracción. */
function UnaALaVez({ filas }) {
  return (
    <div className="pc-pizarra pp-sim">
      <span className="pc-rotulo">Una magnitud a la vez</span>
      <div className="pp-cuentas p7-cadena">
        {filas.map(([lado, txt]) => <p key={lado}><span className="pp-lado">{lado}</span><span>{txt}</span></p>)}
      </div>
    </div>
  );
}

/*
 * Un caso: el contexto, la tabla de flechas, una pregunta antes de los pasos y, al acertarla, el
 * ejemplo resuelto. La tabla sigue al paso en curso (`estados[i]`). Al terminar, la cadena.
 */
function Caso({ antes, tabla, estados, pasos, cadena, cierre, listo }) {
  const q = Q(antes);
  const [dir, setDir] = useState(false);
  const [i, setI] = useState(0);
  const [fin, setFin] = useState(false);
  const ej = useRef(null);
  useEffect(() => { if (dir) { const t = verAhora(ej.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [dir]);
  const e = dir ? estados[Math.min(i, estados.length - 1)] : (tabla.inicio || {});
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <div ref={ej} style={{ scrollMarginTop: 12 }}>
        <TablaFlechas {...tabla} flechas={e.fl} factores={e.fa} activa={fin ? null : e.activa} />
      </div>
      {!dir && <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setTimeout(() => setDir(true), suave() ? 1600 : 0)} />}
      {dir && <div className="pp-entra"><PasoAPaso pasos={pasos} onEstado={({ i: n }) => setI(n)} onFin={() => setFin(true)} /></div>}
      {fin && (
        <AlaVistaTras ms={600}>
          <UnaALaVez filas={cadena} />
          <p className="pc-porque">{cierre}</p>
          <FinTras ms={1400} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

const solo = (id) => { const q = Q(id); return { texto: q.pregunta, opciones: q.opciones }; };
const sinContexto = (id) => ({ ...Q(id), rol: "", situacion: "" });

/* ── P1 · Ejemplo completo: los folletos ─────────────────────────────── */
const PASOS_FOLLETOS = (() => {
  const p = pasosComp({ b: 5, f1: [8, 10], f2: [600, 400], par: 4, res: 6, porques: [
    "Se parte de lo conocido: 5 horas. Primero, los delegados: pasan de 8 a 10, con los folletos fijos.",
    "Más delegados, menos horas: inversa. Entra 8/10, que baja las horas: 10 delegados reparten los 400 folletos en 4 horas.",
    "Ahora, los folletos: de 400 a 600, con los 10 delegados fijos. Más folletos, más horas: directa. Entra 600/400.",
    "5 · 8/10 = 4: las horas de 10 delegados con 400 folletos.",
    "4 · 600/400 = 6 horas. Cada magnitud se comparó con las horas, una a la vez.",
  ] });
  return [p[0], { ...p[1], pregunta: solo("pr7-q2") }, ...p.slice(2)];
})();
function P1Folletos({ listo }) {
  return (
    <Caso antes="pr7-q1" listo={listo} pasos={PASOS_FOLLETOS}
      tabla={{ cols: ["delegados", "folletos", "horas"], filas: [[8, 400, 5], [10, 600, "x"]], inc: 2, rotulo: "Los folletos de la cumbre",
        etiqueta: "Tabla: 8 delegados reparten 400 folletos en 5 horas; 10 delegados, 600 folletos, cuántas horas." }}
      estados={[
        { activa: 0 },
        { activa: 1, fl: { 0: "i" }, fa: { 0: [8, 10] } },
        { fl: { 0: "i", 1: "d" }, fa: { 0: [8, 10], 1: [600, 400] } },
      ]}
      cadena={[["Al inicio", "8 delegados, 400 folletos: 5 h"], ["Delegados", "10 delegados, 400 folletos: 4 h"], ["Folletos", "10 delegados, 600 folletos: 6 h"]]}
      cierre="Cada fracción es una regla de tres simple: primero cambian los delegados, después los folletos." />
  );
}

/* ── P2 · Te falta un paso: el agua ──────────────────────────────────── */
const AGUA_RES = {
  respuesta: "240", pideFactorizada: false,
  alAcertar: "Eso: 90 · 80/60 = 120, y 120 · 6/3 = 240 botellas.",
  errores: [
    { expresion: "60", codigo: "E-P4", mensaje: "60 es 120 · 3/6: pusiste los días en inversa. Con los mismos delegados, más días, más botellas: × 6/3." },
    { expresion: "180", codigo: "E-P5", mensaje: "180 solo cambia los días (90 · 6/3). Falta lo de los delegados: también × 80/60." },
    { expresion: "120", codigo: "E-P5", mensaje: "120 es el paso de los delegados. Falta lo de los días: × 6/3." },
  ],
  mensajes: { error: "Multiplica 120 por 6/3." },
};
const PASOS_AGUA = (() => {
  const p = pasosComp({ b: 90, f1: [80, 60], f2: [6, 3], par: 120, res: 240, porques: [
    "Se parte de lo conocido: 90 botellas. Primero, los delegados: de 60 a 80, con los días fijos.",
    "Más delegados, más botellas: directa. Entra 80/60: 80 delegados beben 120 botellas en 3 días.",
    "Los días: de 3 a 6, con los 80 delegados fijos. Más días, más botellas: directa. Entra 6/3.",
    "90 · 80/60 = 120: las botellas de 80 delegados en 3 días.",
    "Son 240 botellas: las dos magnitudes van en directa con las botellas.",
  ] });
  return [...p.slice(0, 4), { ...p[4], hueco: { q: sinContexto("pr7-q4"), ejercicio: AGUA_RES, teclas: false, placeholder: "Un número" } }];
})();
function P2Agua({ listo }) {
  return (
    <Caso antes="pr7-q3" listo={listo} pasos={PASOS_AGUA}
      tabla={{ cols: ["delegados", "días", "botellas"], filas: [[60, 3, 90], [80, 6, "x"]], inc: 2, rotulo: "El agua de la delegación",
        etiqueta: "Tabla: 60 delegados beben 90 botellas en 3 días; 80 delegados en 6 días, cuántas botellas." }}
      estados={[
        { activa: 0, fl: { 1: "d" } },
        { activa: 1, fl: { 0: "d", 1: "d" }, fa: { 0: [80, 60] } },
        { fl: { 0: "d", 1: "d" }, fa: { 0: [80, 60], 1: [6, 3] } },
      ]}
      cadena={[["Al inicio", "60 delegados, 3 días: 90 botellas"], ["Delegados", "80 delegados, 3 días: 120 botellas"], ["Días", "80 delegados, 6 días: 240 botellas"]]}
      cierre="Los días se comparan con las botellas, no con los delegados: con los mismos 80, el doble de días es el doble de agua." />
  );
}

/* ── P3 · Te faltan dos: los stands ──────────────────────────────────── */
const STANDS_RES = {
  respuesta: "12", pideFactorizada: false,
  alAcertar: "Eso: 9 · 6/9 = 6, y 6 · 20/10 = 12 horas.",
  errores: [
    { expresion: "27", codigo: "E-P4", mensaje: "27 pone los voluntarios en directa (9 · 9/6 · 20/10). Más voluntarios terminan antes: × 6/9." },
    { expresion: "6", codigo: "E-P5", mensaje: "6 es el paso de los voluntarios. Faltan los stands: × 20/10." },
    { expresion: "3", codigo: "E-P4", mensaje: "3 pone los stands en inversa (6 · 10/20). Con los mismos voluntarios, más stands, más horas." },
  ],
  mensajes: { error: "Multiplica 6 por 20/10." },
};
const PASOS_STANDS = (() => {
  const p = pasosComp({ b: 9, f1: [6, 9], f2: [20, 10], par: 6, res: 12, porques: [
    "Se parte de lo conocido: 9 horas. Primero, los voluntarios: de 6 a 9, con los stands fijos.",
    "Más voluntarios, menos horas: inversa. Entra 6/9: 9 voluntarios arman los 10 stands en 6 horas.",
    "Los stands: de 10 a 20, con los 9 voluntarios fijos. Más stands, más horas: directa. Entra 20/10.",
    "9 · 6/9 = 6: las horas de 9 voluntarios con 10 stands.",
    "Tardan 12 horas: el doble de stands con los mismos 9 voluntarios.",
  ] });
  return [{ ...p[0], pregunta: solo("pr7-q6") }, ...p.slice(1, 4),
    { ...p[4], hueco: { q: sinContexto("pr7-q7"), ejercicio: STANDS_RES, teclas: false, placeholder: "Un número" } }];
})();
function P3Stands({ listo }) {
  return (
    <Caso antes="pr7-q5" listo={listo} pasos={PASOS_STANDS}
      tabla={{ cols: ["voluntarios", "stands", "horas"], filas: [[6, 10, 9], [9, 20, "x"]], inc: 2, rotulo: "Los stands de la feria",
        etiqueta: "Tabla: 6 voluntarios arman 10 stands en 9 horas; 9 voluntarios, 20 stands, cuántas horas." }}
      estados={[
        { activa: 0, fl: { 0: "i", 1: "d" } },
        { activa: 1, fl: { 0: "i", 1: "d" }, fa: { 0: [6, 9] } },
        { fl: { 0: "i", 1: "d" }, fa: { 0: [6, 9], 1: [20, 10] } },
      ]}
      cadena={[["Al inicio", "6 voluntarios, 10 stands: 9 h"], ["Voluntarios", "9 voluntarios, 10 stands: 6 h"], ["Stands", "9 voluntarios, 20 stands: 12 h"]]}
      cierre="Una flecha de cada tipo: la inversa baja las horas (6/9) y la directa las sube (20/10)." />
  );
}

/* ── P4 · Tú solo: los cocineros (la incógnita cambia de columna) + ficha ─ */
const COC_RES = {
  respuesta: "10", pideFactorizada: false,
  alAcertar: "Eso: 5 · 300/200 · 4/3 = 10 cocineros.",
  errores: [
    { expresion: "7.5", codigo: "E-P5", mensaje: "7,5 solo cambia los platos (5 · 300/200). Falta lo de las horas: menos horas, más cocineros: × 4/3." },
    { expresion: "45/8", codigo: "E-P4", mensaje: "45/8 pone las horas en directa (× 3/4). Con menos horas hacen falta MÁS cocineros: × 4/3." },
    { expresion: "5.625", codigo: "E-P4", mensaje: "5,625 pone las horas en directa (× 3/4). Con menos horas hacen falta MÁS cocineros: × 4/3." },
    { expresion: "20/3", codigo: "E-P5", mensaje: "20/3 solo cambia las horas (5 · 4/3). Falta lo de los platos: más platos, más cocineros: × 300/200." },
    { expresion: "6.67", codigo: "E-P5", mensaje: "6,67 solo cambia las horas (5 · 4/3). Falta lo de los platos: más platos, más cocineros: × 300/200." },
  ],
  mensajes: { error: "Parte de 5 cocineros y multiplica por la fracción de cada magnitud." },
};
const TABLA_COC = { cols: ["cocineros", "platos", "horas"], filas: [[5, 200, 4], ["x", 300, 3]], inc: 0, rotulo: "La cena de clausura",
  etiqueta: "Tabla: 5 cocineros preparan 200 platos en 4 horas; 300 platos en 3 horas, cuántos cocineros." };
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <TablaFlechas {...TABLA_COC} flechas={bien ? { 1: "d", 2: "i" } : {}} factores={bien ? { 1: [300, 200], 2: [4, 3] } : {}} />
      <EntradaMate q={Q("pr7-q8")} ejercicio={COC_RES} teclas={false} placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">La regla de tres compuesta</span>
            <div className="pp-cuentas">
              <p><span className="pp-lado">Platos</span><span>más platos, más cocineros: directa</span></p>
              <p><span className="pp-lado">Horas</span><span>menos horas, más cocineros: inversa</span></p>
              <p><span className="pp-lado">Multiplicar</span><span className="pp-sin-corte"><M t={`${bus("x")} = ${bus(5)} \\cdot ${fac(frac(300, 200))} \\cdot ${fac(frac(4, 3))} = ${bus(10)}`} /></span></p>
            </div>
          </div>
          <UnaALaVez filas={[["Al inicio", "200 platos en 4 h: 5 cocineros"], ["Platos", "300 platos en 4 h: 7,5 cocineros"], ["Horas", "300 platos en 3 h: 10 cocineros"]]} />
          <Ficha titulo="Regla de tres compuesta" boton="Ver la ficha: regla de tres compuesta"
            definicion={<>Con <strong>tres o más magnitudes</strong>, se compara <strong>cada una con la incógnita</strong>, dejando las demás fijas. Se parte del valor conocido de la incógnita y se multiplica por una fracción por magnitud: <strong>directa</strong>, nuevo sobre viejo; <strong>inversa</strong>, viejo sobre nuevo.
              <span className="pp-def-f"><M t={`x = b \\cdot ${fac(frac("\\text{nuevo}", "\\text{viejo}"))} \\cdot ${fac(frac("\\text{viejo}", "\\text{nuevo}"))}`} /></span>
              <span className="p7-def-nota">(la primera, directa; la segunda, inversa)</span></>}
            ejemplos={[
              { tex: `${bus("x")} = 5 \\cdot ${fac(frac(8, 10))} \\cdot ${fac(frac(600, 400))} = ${bus(6)}`, nota: "Delegados inversa, folletos directa: 6 horas." },
              { tex: `${bus("x")} = 90 \\cdot ${fac(frac(80, 60))} \\cdot ${fac(frac(6, 3))} = ${bus(240)}`, nota: "Las dos directas: 240 botellas." },
              { tex: `${bus("x")} = 5 \\cdot ${fac(frac(300, 200))} \\cdot ${fac(frac(4, 3))} = ${bus(10)}`, nota: "La incógnita son los cocineros: 10." },
            ]}
            contraejemplos={[
              { tex: `90 \\cdot ${fac(frac(80, 60))} \\cdot ${fac(frac(3, 6))} = 60`, nota: "Mal: compara los días con los delegados. Con los mismos delegados, más días es más agua." },
              { tex: `90 \\cdot ${fac(frac(6, 3))} = 180`, nota: "Mal: deja por fuera una magnitud. Cada una que cambia pone su fracción." },
              { tex: `5 \\cdot ${fac(frac(10, 8))} \\cdot ${fac(frac(600, 400))} = 9{,}375`, nota: "Mal: los delegados en directa. Con más delegados se tarda menos: entra 8/10." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const PR7 = {
  id: "pc-pr-a07-regla-de-tres-compuesta",
  etiqueta: "precalculo/regla-de-tres-compuesta",
  titulo: "Regla de tres compuesta",
  pantallas: [
    { C: P1Folletos, titulo: "Ejemplo completo: los folletos" },
    { C: P2Agua, titulo: "Te falta un paso: el agua" },
    { C: P3Stands, titulo: "Te faltan dos: los stands" },
    { C: P4Solo, titulo: "Tú solo: los cocineros" },
  ],
};

export default function PR7ReglaDeTresCompuesta(props) {
  return <Aprender rotulo="Proporciones · P7" titulo={PR7.titulo} etiqueta={PR7.etiqueta} pantallas={PR7.pantallas} {...props} />;
}
