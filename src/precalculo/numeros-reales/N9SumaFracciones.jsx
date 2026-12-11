import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper, TECLAS_FRAC } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import { Tira } from "./N8Racionales.jsx";
import "./numeros-reales.css";

/*
 * N9 · Suma y resta de fracciones   concepto: precalculo/suma-fracciones   id: pc-nre-a09-suma-fracciones
 * Plan: temas/precalculo/numeros-reales/plan.md (N9). Subtema: racionales. Bases: N7 (precalculo/mcd-mcm),
 * N8 (precalculo/racionales).
 * Idea: solo se suman partes del mismo tamaño → se pasan a un denominador común (el más cómodo, el
 * m. c. m.) y se suman o restan los numeradores; el denominador se queda.
 * Lo que confunde (plan, E-N8): a/b + c/d = (a + c)/(b + d).
 * Formato (plan): PREDICE Y REVELA (1/3 + 1/4 = 2/7: la barra muestra que 2/7 es menos que 1/3 sola,
 * imposible) → SIMULADOR de la regla (¿en cuántas partes caen justo tercios y cuartos? 12, el m. c. m.)
 * → EJEMPLO RESUELTO QUE SE RETIRA: 5/6 + 1/4 completo → 7/10 − 1/4 con un paso tuyo → 2/9 + 5/6 con
 * dos pasos tuyos → 5/6 − 3/8 solo.
 * Concreto (el fondo de la oficina) → dibujo (barras partidas del mismo ancho) → símbolos.
 * Mismo color por término (plan §6, como N8): numerador cian (.t-lin), denominador ámbar (.t-cte), el
 * número por el que se amplifica rosa (.t-fac). En la barra, el primer sumando cian y el segundo
 * violeta; lo que se resta queda atenuado y rayado.
 * El porqué, a la vista: el denominador es el tamaño de la parte; solo se cuentan juntas partes del
 * mismo tamaño; amplificar arriba y abajo por el mismo número no cambia la fracción (N8); el m. c. m. es
 * el menor número de partes donde caben las dos (N7).
 * Números distintos de los del Hacer h08 de Gen (½ + ⅓, ¾ − 1/6) para no adelantar sus respuestas.
 * Respaldo: predecir y ver refutada la intuición (Kowalski y Taylor, 2009); la recta y la barra como
 * eje de las fracciones (Siegler y otros, 2011; Fazio y otros, 2016); efecto del ejemplo resuelto y su
 * retirada (Sweller y Cooper, 1985; Renkl y Atkinson, 2003); autoexplicación (Chi y otros, 1994).
 * Fidelidad: Gobran, Álgebra elemental (sílabo FIGO201I), operaciones con números racionales.
 */

const T = (n, d) => `\\dfrac{\\htmlClass{t-lin}{${n}}}{\\htmlClass{t-cte}{${d}}}`;
const Tf = (n, d) => `\\tfrac{\\htmlClass{t-lin}{${n}}}{\\htmlClass{t-cte}{${d}}}`;
const X = (n, d, k) => `\\dfrac{\\htmlClass{t-lin}{${n}} \\cdot \\htmlClass{t-fac}{${k}}}{\\htmlClass{t-cte}{${d}} \\cdot \\htmlClass{t-fac}{${k}}}`;
const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;

/* Barras del mismo ancho, una debajo de otra: el ojo compara tamaños sin leer. */
function Barras({ filas }) {
  return (
    <div className="pc-pizarra nr-escena nr-barras">
      {filas.map((f, i) => (
        <div key={i}>
          <p className="nr-barra-rot"><span>{f.color && <span className={f.color === 2 ? "nr-leyenda-2" : "nr-leyenda-1"} aria-hidden="true" />}{f.etq}</span>{f.tex && <M t={f.tex} />}</p>
          <Tira n={f.n} d={f.d} sub={f.sub ?? 1} extra={f.extra ?? 0} quitar={f.quitar ?? 0} recta={Boolean(f.recta)} alto={f.alto ?? 28} rotulo={f.rotulo ?? `${f.etq}: ${f.n}/${f.d}`} />
        </div>
      ))}
    </div>
  );
}

/* ── P1 · ¿1/3 + 1/4 = 2/7? (predice y revela, E-N8) ─────────────────── */
function P1Pasante({ listo }) {
  const q = Q("n9-q1");
  const [predijo, setPredijo] = useState(false);
  useEffect(() => { if (predijo) listo(); }, [predijo]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setPredijo(true)} />
      {predijo && (
        <AlaVista>
          <Barras filas={[
            { etq: "Salud", color: 1, n: 1, d: 3, tex: `${T(1, 3)} \\approx 0{,}33` },
            { etq: "Educación", color: 2, n: 0, d: 4, extra: 1, tex: `${T(1, 4)} = 0{,}25` },
            { etq: "La suma del compañero", color: 1, n: 2, d: 7, tex: `${T(2, 7)} \\approx 0{,}29`, rotulo: "La suma del compañero, 2/7: más corta que 1/3 sola" },
          ]} />
          <Banda tipo="bien">Juntar salud y educación debe dar más que salud sola, y 2/7 es menos que 1/3. Tercios y cuartos son partes de distinto tamaño: no se cuentan juntas.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Partes del mismo tamaño (simulador de la regla común) ───────── */
const cae = (k, d) => k % d === 0;
function P2Regla({ listo }) {
  const q2 = Q("n9-q2"), q3 = Q("n9-q3");
  const [k, setK] = useState(2);
  const [vio, setVio] = useState({ tres: false, cuatro: false, dos: false });
  const [entendio, setEntendio] = useState(false);
  const mover = (v) => {
    setK(v);
    setVio((s) => ({ tres: s.tres || cae(v, 3), cuatro: s.cuatro || cae(v, 4), dos: s.dos || (cae(v, 3) && cae(v, 4)) }));
  };
  const hecho = vio.dos;
  useEffect(() => { if (entendio) listo(); }, [entendio]); // eslint-disable-line react-hooks/exhaustive-deps
  const ctl = useRef(null);
  const [cambios, setCambios] = useState(0);
  useEffect(() => {
    if (!cambios || hecho) return undefined;
    const t = setTimeout(() => ctl.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 120);
    return () => clearTimeout(t);
  }, [cambios, hecho]);
  const linea = (n, d) => cae(k, d)
    ? <p className="nr-cae" data-ok="1">✓ <M t={`${T(n, d)} = ${T(k / d, k)}`} /> cae justo en una raya</p>
    : <p className="nr-cae" data-ok="0">○ {n}/{d} cae entre dos rayas</p>;
  return (
    <>
      <Enunciado q={q2} datos={false} />
      <div className="pc-pizarra nr-escena nr-barras">
        <p className="nr-barra-rot"><span><span className="nr-leyenda-1" aria-hidden="true" />Salud, <M t={T(1, 3)} /></span><span><span className="nr-leyenda-2" aria-hidden="true" />Educación, <M t={T(1, 4)} /></span></p>
        <Tira n={1} d={3} recta={false} alto={20} rotulo="Salud: 1/3 del fondo" />
        <Tira n={0} d={4} extra={1} recta={false} alto={20} rotulo="Educación: 1/4 del fondo" />
        <p className="nr-barra-rot"><span>La regla, en <strong className="t-cte">{k}</strong> partes iguales</span></p>
        <Tira n={0} d={k} recta={false} alto={20} rotulo={`Una regla partida en ${k} partes iguales`} />
      </div>
      {!hecho && <div ref={ctl} className="nr-hojas">
        <Stepper etiqueta={<>Partes de la regla (<span className="t-cte">denominador</span>)</>} nombre="las partes de la regla" valor={k} min={1} max={12}
          onCambio={(v) => { mover(v); setCambios((c) => c + 1); }} />
      </div>}
      <div aria-live="polite">{linea(1, 3)}{linea(1, 4)}</div>
      <p className="pc-texto-2 nr-chips">
        <span data-ok={vio.tres ? "1" : undefined}>{vio.tres ? "✓" : "○"} 1/3 cae justo</span>
        <span data-ok={vio.cuatro ? "1" : undefined}>{vio.cuatro ? "✓" : "○"} 1/4 cae justo</span>
        <span data-ok={vio.dos ? "1" : undefined}>{vio.dos ? "✓" : "○"} Los dos a la vez</span>
      </p>
      {hecho && (
        <AlaVista>
          <Barras filas={[
            { etq: "Salud", color: 1, n: 1, d: 3, sub: 4, tex: `${T(1, 3)} = ${T(4, 12)}` },
            { etq: "Educación", color: 2, n: 0, d: 4, sub: 3, extra: 1, tex: `${T(1, 4)} = ${T(3, 12)}` },
            { etq: "Juntos", n: 4, d: 12, extra: 3, tex: `${T(4, 12)} + ${T(3, 12)} = ${T(7, 12)}`, rotulo: "Juntos: 4 doceavos más 3 doceavos, 7/12" },
          ]} />
          <Banda tipo="bien">12 es el m. c. m. de 3 y 4: la menor regla donde caben tercios y cuartos. Ya del mismo tamaño, se cuentan: 4 + 3 = 7 doceavos.</Banda>
          <Autoexplicacion q={q3} onBien={() => setEntendio(true)} />
        </AlaVista>
      )}
    </>
  );
}

/* Partes de una expresión (claves estables: los términos viajan, no cambian de golpe). */
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });

/* Ejemplo resuelto con barras: cada paso trae sus barras (se ve el paso a la vista, también con hueco). */
function ConBarras({ pasos, onFin, titulo }) {
  const [e, setE] = useState({ i: 0, hueco: false });
  const paso = e.hueco ? pasos[e.i - 1] : pasos[e.i];
  /* El campo del paso que te toca no se queda bajo la barra fija (lección de N2): se trae a la vista. */
  const caja = useRef(null);
  useEffect(() => {
    if (!e.hueco) return undefined;
    const t = setTimeout(() => caja.current?.querySelector(".pc-teclas, .pc-campo-fila")?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 250);
    return () => clearTimeout(t);
  }, [e.hueco, e.i]);
  return (
    <div ref={caja} className="nr-n9-pasos">
      {titulo && <p className="pc-contexto">{titulo}</p>}
      <Barras filas={paso.barras} />
      <PasoAPaso pasos={pasos} onEstado={setE} onFin={onFin} />
    </div>
  );
}

/* ── P3 · Ejemplo completo: 5/6 + 1/4 ──────────────────────────────────── */
const B_5_6 = (sub = 1, tex = T(5, 6)) => ({ etq: "Primer sumando", color: 1, n: 5, d: 6, sub, tex });
const B_1_4 = (sub = 1, tex = T(1, 4)) => ({ etq: "Segundo sumando", color: 2, n: 0, d: 4, sub, extra: 1, tex });
const PASOS_5_6 = [
  { barras: [B_5_6(), B_1_4()], lectura: "5 sextos más 1 cuarto",
    partes: [t("a", T(5, 6)), op("m", "+"), t("b", T(1, 4))],
    porque: "Sextos y cuartos son partes de distinto tamaño. Primero, el denominador común: m. c. m.⁠(6, 4) = 12." },
  { barras: [B_5_6(2, T(10, 12)), B_1_4(3, T(3, 12))], lectura: "5 por 2 sobre 6 por 2, más 1 por 3 sobre 4 por 3",
    partes: [t("a2", X(5, 6, 2), { desde: "a" }), op("m", "+"), t("b2", X(1, 4, 3), { desde: "b" })],
    porque: "Cada sexto se parte en 2 y cada cuarto en 3: arriba y abajo por el mismo número, como en las fracciones equivalentes. Todo queda en doceavos.",
    pregunta: Q("n9-q4") },
  { barras: [{ etq: "La suma", recta: true, n: 10, d: 12, extra: 3, tex: T(13, 12), rotulo: "La suma: 13 doceavos, un entero y un doceavo" }],
    lectura: "10 doceavos más 3 doceavos igual a 13 doceavos",
    partes: [t("a3", T(10, 12), { desde: "a2" }), op("m", "+"), t("b3", T(3, 12), { desde: "b2" }), op("e", "="), t("r", T(13, 12))],
    porque: "5 · 2 = 10 y 1 · 3 = 3. Doceavos con doceavos: 10 + 3 = 13. El 12 se queda: es el tamaño de la parte. 13/12 pasa del 1." },
];

function P3Ejemplo({ listo }) {
  return <ConBarras titulo="Ejemplo resuelto: sumar 5/6 + 1/4." pasos={PASOS_5_6} onFin={listo} />;
}

/* Revisor de una fracción final: equivalente no basta si no es la irreducible. */
const FRACCION = (respuesta, errores, alAcertar) => ({
  respuesta, pideFactorizada: false, errores, alAcertar,
  sinOperar: `^(?!${respuesta.replace("/", "\\/")}$)`,
  mensajeSinOperar: "Es el mismo número, pero aún se simplifica: divide arriba y abajo entre el M. C. D.",
  mensajes: { error: "No da. Pasa las dos al denominador común y opera solo los numeradores.", ilegible: "Escribe la fracción con la raya, así: 5/7." },
});

/* ── P4 · Te falta un paso: 7/10 − 1/4 ─────────────────────────────────── */
const B_7_10 = (sub = 1, tex = T(7, 10), quitar = 0) => ({ etq: "El fondo que queda", color: 1, n: 7, d: 10, sub, tex, quitar });
const PASOS_7_10 = [
  { barras: [B_7_10(), { etq: "Se gasta", color: 2, n: 0, d: 4, extra: 1, tex: T(1, 4) }], lectura: "7 décimos menos 1 cuarto",
    partes: [t("a", T(7, 10)), op("m", "−"), t("b", T(1, 4))],
    porque: "Restar también pide partes del mismo tamaño. m. c. m.⁠(10, 4) = 20: el denominador común." },
  { barras: [B_7_10(2, T(14, 20)), { etq: "Se gasta", color: 2, n: 0, d: 4, sub: 5, extra: 1, tex: T(5, 20) }], lectura: "7 por 2 sobre 10 por 2, menos 1 por 5 sobre 4 por 5",
    partes: [t("a2", X(7, 10, 2), { desde: "a" }), op("m", "−"), t("b2", X(1, 4, 5), { desde: "b" })],
    porque: "Cada décimo en 2 y cada cuarto en 5: 14/20 − 5/20. El paso que sigue te toca." },
  { barras: [{ etq: "Queda", color: 1, n: 14, d: 20, quitar: 5, tex: T(9, 20), rotulo: "De 14 veinteavos se quitan 5: quedan 9/20" }],
    lectura: "14 veinteavos menos 5 veinteavos igual a 9 veinteavos",
    partes: [t("a3", T(14, 20), { desde: "a2" }), op("m", "−"), t("b3", T(5, 20), { desde: "b2" }), op("e", "="), t("r", T(9, 20))],
    hueco: { q: Q("n9-q5"), teclas: TECLAS_FRAC, fraccion: true, placeholder: "Ej.: 5/7", ejercicio: FRACCION("9/20", [
      { expresion: "6/6", codigo: "E-N8", mensaje: "Restaste arriba con arriba y abajo con abajo. Con veinteavos, solo se restan los numeradores: el 20 se queda." },
      { expresion: "6/20", mensaje: "Restaste 7 − 1 de antes. Ya están en veinteavos: 14 − 5." },
      { expresion: "9/40", mensaje: "El denominador no se suma: 20 dice el tamaño de la parte y se queda." },
      { expresion: "19/20", mensaje: "Sumaste: 14 + 5. Aquí se resta." },
    ], "Bien: 14 − 5 = 9, y el 20 se queda. 9/20.") },
    porque: "Veinteavos menos veinteavos: 14 − 5 = 9. 9/20 ya no se simplifica." },
];

function P4UnPaso({ listo }) {
  return <ConBarras titulo="Ejemplo resuelto, con un paso que te toca a ti: restar 7/10 − 1/4." pasos={PASOS_7_10} onFin={listo} />;
}

/* ── P5 · Te faltan dos pasos: 2/9 + 5/6 ───────────────────────────────── */
const B_2_9 = (sub = 1, tex = T(2, 9)) => ({ etq: "Primer sumando", color: 1, n: 2, d: 9, sub, tex });
const B_5_6b = (sub = 1, tex = T(5, 6)) => ({ etq: "Segundo sumando", color: 2, n: 0, d: 6, sub, extra: 5, tex });
const PASOS_2_9 = [
  { barras: [B_2_9(), B_5_6b()], lectura: "2 novenos más 5 sextos",
    partes: [t("a", T(2, 9)), op("m", "+"), t("b", T(5, 6))],
    porque: "Novenos y sextos: distinto tamaño. Los dos pasos que siguen te tocan." },
  { barras: [B_2_9(2, T(4, 18)), B_5_6b(3, T(15, 18))], lectura: "2 por 2 sobre 9 por 2, más 5 por 3 sobre 6 por 3",
    partes: [t("a2", X(2, 9, 2), { desde: "a" }), op("m", "+"), t("b2", X(5, 6, 3), { desde: "b" })],
    hueco: { q: Q("n9-q6"), teclas: false, placeholder: "Ej.: 30", ejercicio: {
      respuesta: "18", pideFactorizada: false, alAcertar: "Bien: 18 es el menor múltiplo de 9 y de 6. Cada noveno en 2 y cada sexto en 3.",
      errores: [
        { expresion: "54", mensaje: "54 = 9 · 6 sí es múltiplo de los dos, pero hay uno menor. Busca el m. c. m." },
        { expresion: "3", mensaje: "3 es el M. C. D.: divide a 9 y a 6. Aquí se busca un múltiplo de los dos." },
        { expresion: "15", mensaje: "Sumaste 9 + 6. 15 no es múltiplo de 9 ni de 6." },
        { expresion: "36", mensaje: "36 sí es múltiplo de los dos, pero hay uno menor. Busca el m. c. m." },
      ],
      mensajes: { error: "Ese número no es múltiplo de 9 y de 6 a la vez. Prueba con los múltiplos de 9: 9, 18, 27…", ilegible: "Escribe solo el número." } } },
    porque: "m. c. m.⁠(9, 6) = 18: cada noveno en 2 y cada sexto en 3." },
  { barras: [{ etq: "La suma", recta: true, n: 4, d: 18, extra: 15, tex: T(19, 18), rotulo: "La suma: 19 dieciochoavos, un entero y un dieciochoavo" }],
    lectura: "4 dieciochoavos más 15 dieciochoavos igual a 19 dieciochoavos",
    partes: [t("a3", T(4, 18), { desde: "a2" }), op("m", "+"), t("b3", T(15, 18), { desde: "b2" }), op("e", "="), t("r", T(19, 18))],
    hueco: { q: Q("n9-q7"), teclas: TECLAS_FRAC, fraccion: true, placeholder: "Ej.: 5/7", ejercicio: FRACCION("19/18", [
      { expresion: "7/15", codigo: "E-N8", mensaje: "Sumaste arriba con arriba y abajo con abajo: (2 + 5)/(9 + 6). Con dieciochoavos, solo se suman los numeradores." },
      { expresion: "19/36", mensaje: "El denominador no se suma: 18 dice el tamaño de la parte y se queda." },
      { expresion: "7/18", mensaje: "Sumaste 2 + 5 de antes. Ya están en dieciochoavos: 4 + 15." },
    ], "Bien: 4 + 15 = 19, y el 18 se queda. 19/18.") },
    porque: "4 + 15 = 19 dieciochoavos: 19/18 pasa del 1 y ya no se simplifica." },
];

function P5DosPasos({ listo }) {
  return <ConBarras titulo="Ejemplo resuelto, con dos pasos que te tocan a ti: sumar 2/9 + 5/6." pasos={PASOS_2_9} onFin={listo} />;
}

/* ── P6 · Ahora tú solo: 5/6 − 3/8 ─────────────────────────────────────── */
const SOLO = FRACCION("11/24", [
  { expresion: "-1", codigo: "E-N8", mensaje: "Restaste arriba con arriba y abajo con abajo: (5 − 3)/(6 − 8). Primero, el denominador común." },
  { expresion: "2/24", mensaje: "Restaste 5 − 3 sin amplificar. En veinticuatroavos: 20/24 − 9/24." },
  { expresion: "11/48", mensaje: "El denominador no se suma: 24 dice el tamaño de la parte y se queda." },
  { expresion: "29/24", mensaje: "Sumaste: 20 + 9. Aquí se resta." },
], "Bien: m. c. m.⁠(6, 8) = 24; 20/24 − 9/24 = 11/24.");

function P6Solo({ listo }) {
  const q8 = Q("n9-q8"), q9 = Q("n9-q9");
  const [s, setS] = useState(false);
  const [vio, setVio] = useState(false);
  useEffect(() => { if (vio) listo(); }, [vio]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <EntradaMate q={q8} ejercicio={SOLO} teclas={TECLAS_FRAC} fraccion etiqueta="Tu respuesta" placeholder="Ej.: 5/7" onBien={() => setS(true)} />
      {s && (
        <AlaVista>
          <Barras filas={[{ etq: "Queda", color: 1, n: 20, d: 24, quitar: 9, tex: `${T(20, 24)} - ${T(9, 24)} = ${T(11, 24)}`, rotulo: "De 20 veinticuatroavos se quitan 9: quedan 11/24" }]} />
          <Enunciado q={q9} datos={false} />
          <Prediccion q={q9} onElegir={() => setVio(true)} />
        </AlaVista>
      )}
      {vio && (
        <AlaVista>
          <Ficha titulo="Suma y resta de fracciones"
            definicion={<>Con el mismo denominador, se suman o restan los numeradores y el denominador se queda: a/b + c/b = (a + c)/b. Con distinto denominador, primero se pasan a un denominador común; el más cómodo es el m. c. m. Al final, se simplifica.</>}
            ejemplos={[
              { tex: `${Tf(1, 3)} + ${Tf(1, 4)} = ${Tf(4, 12)} + ${Tf(3, 12)} = ${Tf(7, 12)}`, nota: "m. c. m.⁠(3, 4) = 12." },
              { tex: `${Tf(7, 10)} - ${Tf(1, 4)} = ${Tf(14, 20)} - ${Tf(5, 20)} = ${Tf(9, 20)}`, nota: "Restar, igual: partes del mismo tamaño." },
              { tex: `${Tf(5, 6)} - ${Tf(3, 8)} = ${Tf(22, 48)} = ${Tf(11, 24)}`, nota: "Con 48 también sale; luego se simplifica." },
            ]}
            contraejemplos={[
              { tex: `${Tf(1, 3)} + ${Tf(1, 4)} = ${Tf(2, 7)}`, nota: "Falso: 2/7 es menos que 1/3 sola." },
              { tex: `${Tf(4, 12)} + ${Tf(3, 12)} = ${Tf(7, 24)}`, nota: "Falso: el denominador no se suma; se queda en 12." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N9 = {
  id: "pc-nre-a09-suma-fracciones",
  etiqueta: "precalculo/suma-fracciones",
  titulo: "Suma y resta de fracciones",
  pantallas: [
    { C: P1Pasante, titulo: "¿Cuánto suman juntos?" },
    { C: P2Regla, titulo: "Partes del mismo tamaño" },
    { C: P3Ejemplo, titulo: "Sumar con el m. c. m." },
    { C: P4UnPaso, titulo: "Un paso es tuyo" },
    { C: P5DosPasos, titulo: "Dos pasos son tuyos" },
    { C: P6Solo, titulo: "Ahora tú solo" },
  ],
};

export default function N9SumaFracciones(props) {
  return <Aprender rotulo="Números reales · N9" titulo={N9.titulo} etiqueta={N9.etiqueta} pantallas={N9.pantallas} {...props} />;
}
