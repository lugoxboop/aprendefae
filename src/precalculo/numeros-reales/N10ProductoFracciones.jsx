import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper, TECLAS_FRAC } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import { Tira } from "./N8Racionales.jsx";
import { FRACCION } from "./N9SumaFracciones.jsx";
import "./numeros-reales.css";

/*
 * N10 · Multiplicación y división de fracciones   concepto: precalculo/producto-fracciones
 * id: pc-nre-a10-producto-fracciones
 * Plan: temas/precalculo/numeros-reales/plan.md (N10). Subtema: racionales. Base: N8 (precalculo/racionales).
 * Idea: multiplicar es «parte de una parte» (área: arriba por arriba, abajo por abajo); dividir es
 * «cuántas caben», y eso es multiplicar por el recíproco de la que divide.
 * Lo que confunde (plan): buscar común denominador para multiplicar; invertir la primera fracción.
 * Formato (plan): PREDICE Y REVELA (¿2/3 de 4/5 es más o menos que 4/5?) → SIMULADOR de área (eliges
 * qué parte de lo de educación va a becas y cuentas cuadritos de todo el fondo) → práctica sin dibujo
 * → PREDICE Y REVELA de la división (¿cuántos viajes de 1/10 caben en 3/5?, la barra se llena) →
 * EJEMPLO RESUELTO QUE SE RETIRA con el porqué del recíproco: 5/6 ÷ 2/9 completo → 4/5 ÷ 2/3 con el
 * último paso tuyo → 7/8 ÷ 3/4 solo. La división tiene menos pasos que la suma de N9: la retirada va
 * en tres escalones (completo, uno tuyo, solo), no en cuatro.
 * Concreto (el fondo de la oficina) → dibujo (el cuadrado del fondo, la barra) → símbolos.
 * Mismo color por término (plan §6): numerador cian (.t-lin), denominador ámbar (.t-cte). En el
 * cuadrado, lo de educación cian y lo de becas violeta (como el segundo sumando de N9).
 * El porqué, a la vista: el fondo queda partido en b · d cuadritos iguales (denominador) y se toman
 * a · c (numerador); en 1 entero caben d/c porciones de c/d, así que en a/b caben a/b · d/c.
 * Números distintos de los del Hacer h08 de Gen (⅔ · ¾, ¾ ÷ 1/8, 2 ÷ 2/5) para no adelantar respuestas.
 * Respaldo: predecir y ver refutada la intuición (Kowalski y Taylor, 2009); el modelo de área para el
 * producto de fracciones (Siegler y otros, 2011, guía IES de fracciones, recomendación 3); efecto del
 * ejemplo resuelto y su retirada (Sweller y Cooper, 1985; Renkl y Atkinson, 2003); autoexplicación
 * (Chi y otros, 1994).
 * Fidelidad: Gobran, Álgebra elemental (sílabo FIGO201I), operaciones con números racionales;
 * Stewart, Precálculo §1.1 (propiedades de las fracciones).
 */

const T = (n, d) => `\\dfrac{\\htmlClass{t-lin}{${n}}}{\\htmlClass{t-cte}{${d}}}`;
const Tf = (n, d) => `\\tfrac{\\htmlClass{t-lin}{${n}}}{\\htmlClass{t-cte}{${d}}}`;
const P = (a, b, c, d) => `\\dfrac{\\htmlClass{t-lin}{${a} \\cdot ${c}}}{\\htmlClass{t-cte}{${b} \\cdot ${d}}}`;

/* El fondo como un cuadrado: columnas = lo de educación (c de d), filas = la parte de eso (a de b).
   Los cuadritos de becas (violeta) solo caen dentro de lo de educación (cian): «parte de una parte». */
export function Area({ a, b, c, d, rotulo }) {
  const W = 300, H = 190, x0 = 12, y0 = 6, w = W - 2 * x0, h = H - 2 * y0;
  const cw = w / d, rh = h / b;
  const celdas = [];
  for (let f = 0; f < b; f++) for (let k = 0; k < d; k++) {
    const p = k < c ? (f < a ? "2" : "1") : "0";
    celdas.push({ x: x0 + k * cw, y: y0 + f * rh, p, idx: f * d + k });
  }
  return (
    <svg className="nr-recta nr-tira nr-area" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={rotulo ?? `El fondo en ${b * d} cuadritos iguales: ${c * b} de educación y, de esos, ${a * c} de becas.`}>
      <g key={`${b}-${d}`} className="nr-tira-celdas">
        {celdas.map((q) => (
          <rect key={q.idx} x={q.x} y={q.y} width={cw} height={rh} className="nr-celda" data-pintada={q.p}
            style={{ animationDelay: `${Math.min(q.idx * 14, 280)}ms` }} />
        ))}
      </g>
      {Array.from({ length: d - 1 }, (_, k) => <line key={"c" + k} x1={x0 + (k + 1) * cw} x2={x0 + (k + 1) * cw} y1={y0} y2={y0 + h} className="nr-raya" />)}
      {Array.from({ length: b - 1 }, (_, f) => <line key={"f" + f} x1={x0} x2={x0 + w} y1={y0 + (f + 1) * rh} y2={y0 + (f + 1) * rh} className="nr-raya" />)}
      <rect x={x0} y={y0} width={w} height={h} className="nr-area-borde" />
    </svg>
  );
}

function Leyenda({ a, b, c, d, cuenta = true }) {
  return (
    <div className="nr-barras">
      <p className="nr-barra-rot">
        <span><span className="nr-leyenda-1" aria-hidden="true" />Educación, <M t={T(c, d)} /></span>
        <span><span className="nr-leyenda-2" aria-hidden="true" />Becas, <M t={T(a, b)} /> de eso</span>
      </p>
      {cuenta && <p className="nr-barra-rot" aria-live="polite"><span>Todo el fondo: <strong className="t-cte">{b * d}</strong> cuadritos iguales</span></p>}
    </div>
  );
}

/* ── P1 · ¿Más o menos que 4/5? (predice y revela) ─────────────────────── */
function P1Parte({ listo }) {
  const q = Q("n10-q1");
  const [predijo, setPredijo] = useState(false);
  useEffect(() => { if (predijo) listo(); }, [predijo]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setPredijo(true)} />
      {predijo && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <Leyenda a={2} b={3} c={4} d={5} cuenta={false} />
            <Area a={2} b={3} c={4} d={5} rotulo="El fondo: 4 de 5 columnas son de educación; de esas, 2 de 3 filas son de becas." />
          </div>
          <Banda tipo="bien">Las becas (violeta) caben dentro de lo de educación (cian): son menos que 4/5. Tomar 2/3 «de» algo es multiplicar por 2/3, y eso achica.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Parte de una parte (simulador de área) ──────────────────────── */
const OCHO_QUINCE = FRACCION("8/15", [
  { expresion: "2/3", mensaje: "2/3 es la parte de lo de educación. La pregunta es de todo el fondo: cuenta los cuadritos violeta entre todos." },
  { expresion: "6/8", mensaje: "Sumaste arriba y abajo. Cuenta: ¿cuántos cuadritos violeta hay, y cuántos tiene todo el fondo?" },
  { expresion: "8/12", mensaje: "12 son los cuadritos de educación. La pregunta es de todo el fondo: cuenta todos los cuadritos." },
], "Bien: 8 de 15 cuadritos. 2 · 4 arriba y 3 · 5 abajo.");

function P2Area({ listo }) {
  const q2 = Q("n10-q2"), q3 = Q("n10-q3");
  const [a, setA] = useState(1);
  const [b, setB] = useState(2);
  const [acerto, setAcerto] = useState(false);
  const [entendio, setEntendio] = useState(false);
  useEffect(() => { if (entendio) listo(); }, [entendio]); // eslint-disable-line react-hooks/exhaustive-deps
  const cambiarB = (v) => { setB(v); if (a > v) setA(v); setCambios((n) => n + 1); };
  const cambiarA = (v) => { setA(v); setCambios((n) => n + 1); };
  /* Tras tocar un botón, los botones y el campo quedan a la vista, no bajo la barra fija (lección de N2). */
  const ctl = useRef(null);
  const [cambios, setCambios] = useState(0);
  useEffect(() => {
    if (!cambios) return undefined;
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => ctl.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" }), 120);
    return () => clearTimeout(t);
  }, [cambios]);
  return (
    <>
      <Enunciado q={q2} datos={false} />
      <div className="pc-pizarra nr-escena">
        <Leyenda a={a} b={b} c={4} d={5} />
        <Area a={a} b={b} c={4} d={5} />
      </div>
      <div ref={ctl} className="nr-hojas nr-n10-bloque">
      {!acerto && (
        <div className="nr-n10-controles">
          <Stepper etiqueta={<>Becas: <span className="t-lin">numerador</span></>} nombre="el numerador de becas" valor={a} min={1} max={b} onCambio={cambiarA} />
          <Stepper etiqueta={<>Becas: <span className="t-cte">denominador</span></>} nombre="el denominador de becas" valor={b} min={1} max={6} onCambio={cambiarB} />
        </div>
      )}
      <EntradaMate q={null} ejercicio={{ ...OCHO_QUINCE, mensajes: { error: "Pon 2/3 con los botones y cuenta: cuadritos violeta sobre cuadritos de todo el fondo.", ilegible: "Escribe la fracción con la raya, así: 5/7." } }}
        teclas={TECLAS_FRAC} fraccion etiqueta="Becas, en fracción de todo el fondo" placeholder="Ej.: 5/7" onBien={() => { setA(2); setB(3); setAcerto(true); }} />
      </div>
      {acerto && (
        <AlaVista>
          <div className="pc-pizarra pc-datos"><div className="pc-expr"><M t={`${T(2, 3)} \\cdot ${T(4, 5)} = ${P(2, 3, 4, 5)} = ${T(8, 15)}`} /></div></div>
          <Banda tipo="bien">Abajo, 3 · 5: el fondo quedó en 15 cuadritos iguales. Arriba, 2 · 4: los de becas. Arriba por arriba y abajo por abajo.</Banda>
          <Autoexplicacion q={q3} onBien={() => setEntendio(true)} />
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Sin dibujo: 3/4 · 2/7 ────────────────────────────────────────── */
const TRES_CATORCE = {
  ...FRACCION("3/14", [
    { expresion: "5/11", mensaje: "Sumaste arriba y abajo. Multiplicar es arriba por arriba (3 · 2) y abajo por abajo (4 · 7)." },
    { expresion: "21/8", mensaje: "Multiplicaste en cruz: 3 · 7 y 4 · 2. Es arriba por arriba y abajo por abajo." },
    { expresion: "29/28", mensaje: "Eso es la suma 3/4 + 2/7. Aquí se multiplica: arriba por arriba y abajo por abajo." },
  ], "Bien: 3 · 2 = 6 y 4 · 7 = 28; 6/28 entre 2 da 3/14."),
  mensajes: { error: "No da. Arriba por arriba, abajo por abajo, y simplifica.", ilegible: "Escribe la fracción con la raya, así: 5/7." },
};

function P3Solo({ listo }) {
  const q4 = Q("n10-q4");
  return <EntradaMate q={q4} ejercicio={TRES_CATORCE} teclas={TECLAS_FRAC} fraccion etiqueta="Tu respuesta" placeholder="Ej.: 5/7" onBien={listo} />;
}

/* ── P4 · ¿Cuántos viajes caben? (predice y revela de la división) ─────── */
function P4Caben({ listo }) {
  const q = Q("n10-q5");
  const [predijo, setPredijo] = useState(false);
  useEffect(() => { if (predijo) listo(); }, [predijo]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setPredijo(true)} />
      {predijo && (
        <AlaVista>
          <div className="pc-pizarra nr-escena nr-barras">
            <p className="nr-barra-rot"><span><span className="nr-leyenda-1" aria-hidden="true" />Sin usar, <M t={`${T(3, 5)} = ${T(6, 10)}`} /></span></p>
            <Tira n={3} d={5} sub={2} recta={false} alto={28} rotulo="3/5 del fondo de viajes partido en décimos: 6 pedazos de 1/10" />
            <p className="nr-barra-rot"><span>Cada viaje, <M t={T(1, 10)} />: caben <strong>6</strong></span></p>
          </div>
          <Banda tipo="bien">Dividir es contar cuántas veces cabe: 3/5 ÷ 1/10 = 6. Da más que 3/5 porque cada viaje es pequeño. Es lo mismo que 3/5 · 10: en 1 entero caben 10.</Banda>
        </AlaVista>
      )}
    </>
  );
}

const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const op = (k, o) => ({ k, op: o });

/* ── P5 · Ejemplo completo: 5/6 ÷ 2/9 ──────────────────────────────────── */
const PASOS_5_6 = [
  { lectura: "5 sextos dividido entre 2 novenos",
    partes: [t("a", T(5, 6)), op("m", "÷"), t("b", T(2, 9))],
    porque: "Dividir es preguntar cuántas veces cabe 2/9 en 5/6. Primero: ¿cuántas caben en 1 entero?" },
  { lectura: "5 sextos por 9 medios",
    partes: [t("a", T(5, 6)), op("m", "·"), t("b2", T(9, 2), { desde: "b" })],
    porque: "Primero, en 1 entero: 9 novenos entre 2 novenos da 9/2, cuatro porciones y media. Con eso, ÷ 2/9 se vuelve · 9/2.",
    pregunta: Q("n10-q6") },
  { lectura: "5 por 9 sobre 6 por 2, igual a 45 doceavos",
    partes: [t("p", P(5, 6, 9, 2), { desde: "a" }), op("e", "="), t("r", T(45, 12))],
    porque: "Ya es una multiplicación: arriba por arriba (5 · 9 = 45) y abajo por abajo (6 · 2 = 12)." },
  { lectura: "45 doceavos igual a 15 cuartos",
    partes: [t("r", T(45, 12)), op("e", "="), t("s", T(15, 4))],
    porque: "Se simplifica entre 3, el M. C. D. de 45 y 12: 15/4. Caben 3 porciones y tres cuartos de otra." },
];

function P5Ejemplo({ listo }) {
  return (
    <div className="nr-n9-pasos">
      <p className="pc-contexto">Ejemplo resuelto: dividir 5/6 ÷ 2/9.</p>
      <PasoAPaso pasos={PASOS_5_6} onFin={listo} />
    </div>
  );
}

/* ── P6 · Te falta un paso: 4/5 ÷ 2/3 ──────────────────────────────────── */
const DIVIDIR = (respuesta, errores, alAcertar) => ({
  ...FRACCION(respuesta, errores, alAcertar),
  mensajes: { error: "No da. Multiplica por el recíproco de la segunda, arriba por arriba y abajo por abajo, y simplifica.", ilegible: "Escribe la fracción con la raya, así: 5/7." },
});

const PASOS_4_5 = [
  { lectura: "4 quintos dividido entre 2 tercios",
    partes: [t("a", T(4, 5)), op("m", "÷"), t("b", T(2, 3))],
    porque: "¿Cuántas veces cabe 2/3 en 4/5? En 1 entero caben 3/2 porciones de 2/3." },
  { lectura: "4 quintos por 3 medios",
    partes: [t("a", T(4, 5)), op("m", "·"), t("b2", T(3, 2), { desde: "b" })],
    porque: "Se invierte solo la que divide: ÷ 2/3 se vuelve · 3/2. El paso que sigue te toca." },
  { lectura: "4 por 3 sobre 5 por 2, igual a 6 quintos",
    partes: [t("p", P(4, 5, 3, 2), { desde: "a" }), op("e", "="), t("r", T(12, 10)), op("e2", "="), t("s", T(6, 5))],
    hueco: { q: Q("n10-q7"), teclas: TECLAS_FRAC, fraccion: true, placeholder: "Ej.: 5/7", ejercicio: DIVIDIR("6/5", [
      { expresion: "8/15", mensaje: "Multiplicaste 4/5 · 2/3, sin invertir. Ya está escrito con 3/2: 4 · 3 arriba y 5 · 2 abajo." },
      { expresion: "5/6", mensaje: "Invertiste la primera: 5/4 · 2/3. Se invierte solo la que divide: 4/5 · 3/2." },
      { expresion: "7/7", mensaje: "Sumaste arriba y abajo. Multiplica: 4 · 3 arriba y 5 · 2 abajo." },
    ], "Bien: 4 · 3 = 12 y 5 · 2 = 10; 12/10 entre 2 da 6/5.") },
    porque: "12/10, simplificada entre 2, es 6/5: 2/3 cabe una vez y un quinto más." },
];

function P6UnPaso({ listo }) {
  return (
    <div className="nr-n9-pasos">
      <p className="pc-contexto">Ejemplo resuelto, con un paso que te toca a ti: dividir 4/5 ÷ 2/3.</p>
      <PasoAPaso pasos={PASOS_4_5} onFin={listo} />
    </div>
  );
}

/* ── P7 · Ahora tú solo: 7/8 ÷ 3/4 ─────────────────────────────────────── */
const SIETE_SEXTOS = DIVIDIR("7/6", [
  { expresion: "21/32", mensaje: "Multiplicaste 7/8 · 3/4. Dividir es multiplicar por el recíproco de la segunda: 7/8 · 4/3." },
  { expresion: "6/7", mensaje: "Invertiste la primera: 8/7 · 3/4. Se invierte solo la que divide: 7/8 · 4/3." },
  { expresion: "10/12", mensaje: "Sumaste arriba y abajo. Multiplica por el recíproco: 7/8 · 4/3." },
], "Bien: 7/8 · 4/3 = 28/24, y entre 4, 7/6.");

function P7Solo({ listo }) {
  const q8 = Q("n10-q8"), q9 = Q("n10-q9");
  const [s, setS] = useState(false);
  const [vio, setVio] = useState(false);
  useEffect(() => { if (vio) listo(); }, [vio]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <EntradaMate q={q8} ejercicio={SIETE_SEXTOS} teclas={TECLAS_FRAC} fraccion etiqueta="Tu respuesta" placeholder="Ej.: 5/7" onBien={() => setS(true)} />
      {s && (
        <AlaVista>
          <div className="pc-pizarra pc-datos"><div className="pc-expr"><M t={`${T(7, 8)} \\cdot ${T(4, 3)} = ${T(28, 24)} = ${T(7, 6)}`} /></div></div>
          <Enunciado q={q9} datos={false} />
          <Prediccion q={q9} onElegir={(o) => { if (o.bien) setVio(true); }} />
        </AlaVista>
      )}
      {vio && (
        <AlaVista>
          <Ficha titulo="Multiplicación y división de fracciones"
            definicion={<>Para multiplicar, arriba por arriba y abajo por abajo: <span className="nr-sin-corte"><M t={"\\tfrac{a}{b} \\cdot \\tfrac{c}{d} = \\tfrac{a \\cdot c}{b \\cdot d}"} /></span>. Para dividir, se multiplica por el recíproco de la que divide: <span className="nr-sin-corte"><M t={"\\tfrac{a}{b} \\div \\tfrac{c}{d} = \\tfrac{a}{b} \\cdot \\tfrac{d}{c}"} /></span>, con <M t={"c \\neq 0"} />. Al final, se simplifica.</>}
            ejemplos={[
              { tex: `${Tf(2, 3)} \\cdot ${Tf(4, 5)} = ${Tf(8, 15)}`, nota: "2/3 de 4/5: 8 de 15 cuadritos." },
              { tex: `${Tf(3, 5)} \\div ${Tf(1, 10)} = ${Tf(3, 5)} \\cdot 10 = 6`, nota: "Caben 6 viajes de 1/10." },
              { tex: `${Tf(5, 6)} \\div ${Tf(2, 9)} = ${Tf(5, 6)} \\cdot ${Tf(9, 2)} = ${Tf(15, 4)}`, nota: "Se invierte solo la que divide." },
            ]}
            contraejemplos={[
              { tex: `${Tf(2, 5)} \\div ${Tf(3, 10)} = ${Tf(5, 2)} \\cdot ${Tf(3, 10)}`, nota: "Falso: se invirtió la primera." },
              { tex: `${Tf(3, 4)} \\cdot ${Tf(2, 7)} = ${Tf(21, 28)} \\cdot ${Tf(8, 28)}`, nota: "Sobra: multiplicar no pide denominador común." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N10 = {
  id: "pc-nre-a10-producto-fracciones",
  etiqueta: "precalculo/producto-fracciones",
  titulo: "Multiplicación y división de fracciones",
  pantallas: [
    { C: P1Parte, titulo: "¿Crece o se achica?" },
    { C: P2Area, titulo: "Cuenta los cuadritos" },
    { C: P3Solo, titulo: "Multiplica sin dibujo" },
    { C: P4Caben, titulo: "¿Cuántas veces cabe?" },
    { C: P5Ejemplo, titulo: "Dividir con el recíproco" },
    { C: P6UnPaso, titulo: "Un paso es tuyo" },
    { C: P7Solo, titulo: "Ahora tú solo" },
  ],
};

export default function N10ProductoFracciones(props) {
  return <Aprender rotulo="Números reales · N10" titulo={N10.titulo} etiqueta={N10.etiqueta} pantallas={N10.pantallas} {...props} />;
}
