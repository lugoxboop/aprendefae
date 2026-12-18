import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { TablaK } from "./PR3Directa.jsx";
import { TablaP } from "./PR4Inversa.jsx";
import { TramoCambio } from "./PR9AumentosDescuentos.jsx";
import "../numeros-reales/numeros-reales.css";
import "./proporciones.css";

/*
 * T7 · P14 · Elegir la herramienta   concepto: precalculo/elegir-herramienta-proporcion
 *   id: pc-pr-a14-elegir-herramienta
 * Plan: temas/precalculo/proporciones/plan.md (P14). Cierra el tema (subtemas P1–P13).
 * Idea: antes de calcular, se elige la herramienta mirando CÓMO se relacionan los datos, no los
 *   números. Cuatro preguntas en orden: ¿la misma cantidad en otra unidad? (conversión) → ¿hay un
 *   por ciento? (porcentaje) → ¿un todo repartido con una razón a : b? (razón) → dos magnitudes: al
 *   crecer una, ¿la otra crece al mismo ritmo (directa), baja con el producto fijo (inversa) o
 *   ninguna de las dos (P3: el arranque)? La conversión y el porcentaje también son proporciones:
 *   el diagrama elige la forma MÁS CORTA de resolverlas.
 * Lo que confunde (plan): usar siempre la regla de tres directa.
 * Formato (plan): DIAGRAMA de decisión (como F9 del piloto) + práctica MEZCLADA.
 *   P1 predice y revela (pr14-q1): dos fichas con los mismos números (3 guías → 24; 6 guías). La
 *      directa sirve en una y falla en la otra: las tablas con y ÷ x fijo y x · y fijo.
 *   P2 el diagrama, ejemplo resuelto completo: los meseros (4 → 30 min; 6 → 20). La ficha baja
 *      pregunta por pregunta; en la 4, autoexplicación (pr14-q2) y la tabla del producto.
 *   P3 el diagrama, ejemplo al que le faltan las respuestas: el pasaje (800 dólares, +15 % → 920).
 *      El estudiante contesta Sí/No en cada pregunta y escribe el número (pr14-q3).
 *   P4 mezclados (pr14-q4 pizzas, directa; pr14-q5 km → m, conversión; pr14-q6 razón 3 : 4) en
 *      orden intercalado, primero la herramienta y después el número + ficha.
 * Colores (plan §6): primera magnitud cian, segunda violeta, la constante (y ÷ x, x · y, 1,15)
 *   ámbar. El diagrama es neutro (no usa colores de términos); la ficha en curso, con el acento.
 * Mascota: ninguna (el diagrama solo); el zorro está en el Hacer de Gen (h11), que sigue a esta pieza.
 * Números distintos de los Hacer de Gen (h11: 6 traductores 8 días, 2 400 · 15 %, 150 dólares,
 *   5 L / 60 km, 18 en 2 : 1, IVA 238; h12).
 * Respaldo: práctica intercalada para aprender a ELEGIR el método (Rohrer y Taylor, 2007); elegir la
 *   estrategia antes de calcular (Star y Rittle-Johnson, 2008); problema antes de la explicación
 *   (Kapur, 2014); ejemplo resuelto que se retira (Renkl y Atkinson, 2003); autoexplicación
 *   (Aleven y Koedinger, 2002).
 * Fuente: sílabo FIGO201I, sesiones 30–33 (razones, regla de tres, porcentajes, conversión). Cifras
 *   inventadas.
 */

const LIN = "#4FC9E0", CUAD = "#B9A4FF", CTE = "#F2C14E";
const c = (col, t) => `\\textcolor{${col}}{${t}}`;

/* Las herramientas, con los mismos nombres del Hacer de Gen (h11). */
export const HERRAMIENTAS = {
  conversion: "Conversión de unidades",
  porcentaje: "Porcentaje",
  razon: "Razón (partes de un todo)",
  directa: "Regla de tres directa",
  inversa: "Regla de tres inversa",
  ninguna: "Ni directa ni inversa",
};
const ORDEN_BOTONES = ["directa", "conversion", "razon", "inversa", "porcentaje", "ninguna"];

/* Las cuatro preguntas del diagrama, en orden. La 4 tiene tres salidas. */
export const NODOS = [
  { q: "¿Es la misma cantidad en otra unidad? (km → m, kg → g)", si: [{ h: "conversion", cuando: "Sí" }] },
  { q: "¿Hay un por ciento?", si: [{ h: "porcentaje", cuando: "Sí" }] },
  { q: "¿Es un todo repartido con una razón a : b?", si: [{ h: "razon", cuando: "Sí" }] },
  { q: "Dos magnitudes. Si una crece, la otra…", si: [
    { h: "directa", cuando: "crece al mismo ritmo (y ÷ x fijo)" },
    { h: "inversa", cuando: "baja, con x · y fijo" },
    { h: "ninguna", cuando: "hace otra cosa (hay un arranque)" },
  ] },
];

/*
 * Diagrama: las cuatro preguntas en columna, una ficha (el marcador dorado) que BAJA de pregunta en
 * pregunta (se mueve, no salta) y la salida elegida que se enciende. Exportado para el repaso T6–T7.
 *   actual: índice de la pregunta en curso (4 = terminado) · salida: herramienta encendida o null
 *   respuestas: { [i]: "no" | "si" } lo ya contestado.
 */
export function Diagrama({ actual, salida = null, respuestas = {}, compacto = false, aqui = null }) {
  const caja = useRef(null);
  const filas = useRef([]);
  const [y, setY] = useState(0);
  useLayoutEffect(() => {
    const li = filas.current[Math.min(actual, NODOS.length - 1)];
    if (li) setY(li.offsetTop + (li.offsetParent && li.offsetParent !== caja.current ? li.offsetParent.offsetTop : 0));
  }, [actual, salida, compacto]);
  return (
    <div className={`p14-diag${compacto ? " p14-diag-c" : ""}`} ref={caja}>
      <span className="pc-rotulo">Cuatro preguntas, en orden</span>
      <ol aria-label="Diagrama para elegir la herramienta">
        {NODOS.map((n, i) => {
          const est = i < actual ? "hecho" : i === actual ? "actual" : "luego";
          return (
            <li key={i} ref={(el) => { filas.current[i] = el; }} data-estado={est} aria-current={i === actual ? "step" : undefined}>
              <span className="p14-num" aria-hidden="true">{i + 1}</span>
              <div className="p14-nodo">
                <p className="p14-q">{pegar(n.q)}{respuestas[i] === "no" && <span className="p14-no pp-entra"> No ↓</span>}</p>
                <ul className="p14-salidas" hidden={!compacto && est === "hecho"}>
                  {n.si.map((s) => (
                    <li key={s.h} data-on={salida === s.h ? "1" : undefined}>
                      <span className="p14-cuando">{s.cuando} →</span> <strong>{HERRAMIENTAS[s.h]}</strong>
                    </li>
                  ))}
                </ul>
                {i === actual && aqui}
              </div>
            </li>
          );
        })}
      </ol>
      <span className="p14-marca" aria-hidden="true" style={{ transform: `translateY(${y}px)` }} />
    </div>
  );
}

/* Trae a la vista (sin quedar bajo la barra fija) lo que aparece abajo; `key` nuevo = otro desplazamiento. */
function Abajo({ children }) {
  const ref = useRef(null);
  useEffect(() => { const t = verAhora(ref.current, "end", 60); return () => clearTimeout(t); }, []);
  return <div ref={ref} style={{ scrollMarginBottom: 96 }}>{children}</div>;
}

/* ── P1 · Mismos números, otra herramienta (predice y revela) ─────────── */
function FichaDatos({ letra, titulo, filas }) {
  return (
    <div className="p14-ficha">
      <span className="p14-letra" aria-hidden="true">{letra}</span>
      <p className="p14-ft">{titulo}</p>
      <p className="p14-fd">{filas}</p>
    </div>
  );
}
function P1Mismos({ listo }) {
  const q = Q("pr14-q1");
  const [op, setOp] = useState(null);
  const [fase, setFase] = useState(0);
  const piz = useRef(null);
  useEffect(() => {
    if (!op) return undefined;
    const m = suave() ? 1 : 0;
    const t0 = verAhora(piz.current, "start", suave() ? 1500 : 30);
    const t1 = setTimeout(() => setFase(1), 2300 * m);
    const t2 = setTimeout(() => setFase(2), 4600 * m);
    return () => [t0, t1, t2].forEach(clearTimeout);
  }, [op]);
  return (
    <>
      <Enunciado q={q} datos={false}>
        <div className="p14-par">
          <FichaDatos letra="A" titulo="Guías y delegados" filas={<>3 guías → 24 delegados<br />6 guías → ? delegados</>} />
          <FichaDatos letra="B" titulo="Guías y minutos" filas={<>3 guías → 24 minutos<br />6 guías → ? minutos</>} />
        </div>
      </Enunciado>
      <div className="pp-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {op && (
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">La directa en las dos: × 2 a las dos columnas</span>
            <div className="p14-dos">
              <div>
                <p className="p14-sub">A · delegados</p>
                <TablaK filas={[[3, 24], [6, 48]]} colX="guías" colY="deleg." etiqueta="Ficha A: 3 guías, 24 delegados; 6 guías, 48 delegados. y entre x da 8 en las dos filas: fijo." />
                <p className="p14-veredicto p14-ok pp-entra">8 por guía, fijo: sirve.</p>
              </div>
              <div>
                <p className="p14-sub">B · minutos</p>
                {fase < 2 ? (
                  <TablaK filas={[[3, 24], [6, 48]]} colX="guías" colY="min" etiqueta="Ficha B con la directa: 6 guías tardarían 48 minutos, el doble." />
                ) : (
                  <div className="pp-entra"><TablaP filas={[[3, 24], [6, 12]]} colX="guías" colY="min" etiqueta="Ficha B bien hecha: 3 guías, 24 minutos; 6 guías, 12 minutos. x por y da 72 en las dos filas." /></div>
                )}
                {fase === 1 && <p className="p14-veredicto p14-mal pp-entra">¿El doble de guías tarda el doble? Falla.</p>}
                {fase >= 2 && <p className="p14-veredicto p14-ok pp-entra">x · y = 72, fijo: 12 minutos.</p>}
              </div>
            </div>
          </div>
        )}
      </div>
      {fase >= 2 && (
        <AlaVistaTras ms={1000}>
          <p className="pc-porque">Los números no eligen la herramienta. La elige cómo se mueven los datos: más guías acompañan a <strong>más</strong> delegados (directa); más guías tardan <strong>menos</strong> minutos (inversa). Antes de calcular, se pregunta eso.</p>
          <FinTras ms={1300} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · El diagrama, ejemplo completo: los meseros ─────────────────── */
const NOTAS_P2 = [
  "No: los meseros y los minutos son dos magnitudes distintas, no una cantidad en otra unidad.",
  "No: la ficha no tiene ningún %.",
  "No: nada se reparte en partes con una razón a : b.",
];
function FichaMeseros() {
  return (
    <div className="p14-ficha p14-ficha-sola">
      <p className="p14-ft">La cena de la delegación</p>
      <p className="p14-fd">4 meseros → 30 minutos<br />6 meseros (mismo ritmo) → ?</p>
    </div>
  );
}
function P2Meseros({ listo }) {
  const [paso, setPaso] = useState(0);
  const [bien, setBien] = useState(false);
  const [ver, setVer] = useState(false);
  const diag = useRef(null);
  const abajo = useRef(null);
  const pasoRef = useRef(null);
  const avanzar = () => setPaso((p) => p + 1);
  const autoRef = useRef(null);
  useEffect(() => {
    if (paso > 0 && paso < 3) { const t = verAhora(pasoRef.current, "end", suave() ? 750 : 30); return () => clearTimeout(t); }
    if (paso === 3) { const t = verAhora(autoRef.current, "start", suave() ? 900 : 30); return () => clearTimeout(t); }
    return undefined;
  }, [paso]);
  useEffect(() => {
    if (!bien) return undefined;
    const t0 = verAhora(diag.current, "start", suave() ? 1500 : 30);
    const t1 = setTimeout(() => setVer(true), suave() ? 2600 : 0);
    return () => { clearTimeout(t0); clearTimeout(t1); };
  }, [bien]);
  useEffect(() => { if (ver) { const t = verAhora(abajo.current, "start", suave() ? 900 : 30); return () => clearTimeout(t); } return undefined; }, [ver]);
  const resp = Object.fromEntries([0, 1, 2].filter((i) => i < paso).map((i) => [i, "no"]));
  return (
    <>
      <p className="pc-contexto">{pegar("Un ejemplo resuelto. La ficha baja pregunta por pregunta y se detiene en la primera que la describe.")}</p>
      <FichaMeseros />
      <div ref={diag} style={{ scrollMarginTop: 8 }}>
        <Diagrama actual={paso} respuestas={resp} salida={ver ? "inversa" : null} aqui={paso < 3 && (
          <div className="p14-paso p14-aqui" ref={pasoRef} style={{ scrollMarginBottom: 96 }}>
            <p className="p14-nota pp-entra" key={paso}>{pegar(NOTAS_P2[paso])}</p>
            <button type="button" className="pc-boton pc-boton-chico" onClick={avanzar}>Siguiente pregunta</button>
          </div>
        )} />
      </div>
      {paso === 3 && (
        <div className="p14-paso" ref={autoRef} style={{ scrollMarginTop: 12 }}>
          <Autoexplicacion q={Q("pr14-q2")} onBien={() => setBien(true)} />
        </div>
      )}
      <div ref={abajo} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {ver && (
          <div className="pc-pizarra pp-sim pp-entra">
            <span className="pc-rotulo">Regla de tres inversa: producto fijo</span>
            <TablaP filas={[[4, 30], [6, 20]]} colX="meseros" colY="min" etiqueta="4 meseros, 30 minutos; 6 meseros, 20 minutos. x por y da 120 en las dos filas." />
            <p className="p14-linea pp-sin-corte"><M t={`${c(LIN, 4)} \\cdot ${c(CUAD, 30)} = ${c(LIN, 6)} \\cdot ${c(CUAD, "x")}`} /></p>
            <p className="p14-linea pp-sin-corte"><M t={`${c(CUAD, "x")} = \\dfrac{${c(CTE, 120)}}{${c(LIN, 6)}} = ${c(CUAD, "20")}\\ \\text{min}`} /></p>
          </div>
        )}
      </div>
      {ver && (
        <AlaVistaTras ms={1600}>
          <p className="pc-porque">Las preguntas 1 a 3 descartan lo que se ve en la letra (unidades, %, razón). La 4 mira cómo se mueven las dos magnitudes: aquí una sube y la otra baja con el producto fijo.</p>
          <FinTras ms={1300} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · El diagrama, ahora contestas tú: el pasaje ─────────────────── */
const P3_SINO = [
  { bien: "no", mal: "Siguen siendo dólares: lo que cambia es el precio, no la unidad. Prueba otra vez." },
  { bien: "si", mal: "Mira la ficha: «subió un 15 %». Eso es un por ciento. Prueba otra vez." },
];
const P3_RES = {
  respuesta: "920", pideFactorizada: false,
  alAcertar: "Eso: 800 · 1,15 = 920 dólares. El 15 % es de los 800 de antes: 120 más.",
  errores: [
    { expresion: "120", codigo: "E-P6", mensaje: "120 es lo que subió (el 15 % de 800). Falta sumarlo a los 800: ¿cuánto cuesta ahora?" },
    { expresion: "815", codigo: "E-P6", mensaje: "Sumaste 15 dólares. El 15 % de 800 son 120 dólares: 800 · 1,15." },
    { expresion: "680", codigo: "E-P6", mensaje: "680 es un descuento del 15 %. El pasaje subió: 800 · 1,15." },
    { expresion: "12000", codigo: "E-P6", mensaje: "Multiplicaste por 15. El 15 % es 0,15: el pasaje nuevo es 800 · 1,15." },
  ],
  mensajes: { error: "Subir un 15 % es multiplicar por 1,15: 800 · 1,15." },
};
function P3Pasaje({ listo }) {
  const [actual, setActual] = useState(0);
  const [dicho, setDicho] = useState(null);
  const [salida, setSalida] = useState(null);
  const [bien, setBien] = useState(false);
  const diag = useRef(null);
  const campo = useRef(null);
  const pasoRef = useRef(null);
  const responder = (r) => {
    const n = P3_SINO[actual];
    if (r !== n.bien) { setDicho({ i: actual, r }); return; }
    setDicho(null);
    if (actual === 0) { setActual(1); verAhora(pasoRef.current, "end", suave() ? 750 : 30); } else { setSalida("porcentaje"); }
  };
  useEffect(() => { if (salida) { const t = verAhora(campo.current, "start", suave() ? 1400 : 30); return () => clearTimeout(t); } return undefined; }, [salida]);
  return (
    <>
      <p className="pc-contexto">{pegar("Ahora la ficha la bajas tú: contesta «sí» o «no» en cada pregunta, en orden.")}</p>
      <div className="p14-ficha p14-ficha-sola">
        <p className="p14-ft">El pasaje</p>
        <p className="p14-fd">Costaba 800 dólares<br />Subió un 15 %<br />Ahora cuesta → ?</p>
      </div>
      <div ref={diag} style={{ scrollMarginTop: 8 }}>
        <Diagrama actual={salida ? 1 : actual} respuestas={actual >= 1 ? { 0: "no" } : {}} salida={salida} aqui={!salida && (
          <div className="p14-paso p14-aqui" ref={pasoRef} style={{ scrollMarginBottom: 96 }} role="group" aria-label={`Pregunta ${actual + 1}: tu respuesta`}>
            <div className="p14-sino">
              <button type="button" className="pc-opcion" onClick={() => responder("si")}>Sí</button>
              <button type="button" className="pc-opcion" onClick={() => responder("no")}>No</button>
            </div>
            {dicho && dicho.i === actual && <Abajo key={`${actual}${dicho.r}`}><Banda tipo="error">{P3_SINO[actual].mal}</Banda></Abajo>}
          </div>
        )} />
      </div>
      <div ref={campo} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {salida && (
          <>
            <div className="pp-aire"><Banda tipo="bien">Te detienes en la pregunta 2: la herramienta es el <strong>porcentaje</strong>. Ya no hace falta seguir bajando.</Banda></div>
            <EntradaMate q={Q("pr14-q3")} ejercicio={P3_RES} teclas={false} placeholder="Número" onBien={() => { setBien(true); listo(); }} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra pp-sim">
            <span className="pc-rotulo">El pasaje: + 15 % de 800</span>
            <TramoCambio base={800} p={15} escala={920} numeros={false} etiqueta="Los 800 dólares de antes, más el 15 % de 800, que son 120: quedan 920." />
            <p className="p14-linea pp-sin-corte"><M t={`${c(LIN, 800)} \\cdot ${c(CTE, "1{,}15")} = ${c(CUAD, 920)}`} /></p>
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Mezclados + ficha ──────────────────────────────────────────── */
const nro = (respuesta, alAcertar, errores, error) => ({ respuesta, pideFactorizada: false, alAcertar, errores, mensajes: { error } });
const MEZCLA = [
  { q: "pr14-q4", h: "directa", titulo: "Las pizzas", datos: <>30 delegados → 12 pizzas<br />45 delegados → ? pizzas</>,
    pista: "Mira la pregunta 4: con más delegados, ¿se piden más pizzas, al mismo ritmo?",
    res: nro("18", "Eso: 12 · 45 ÷ 30 = 18 pizzas. Por cada 10 delegados, 4 pizzas.", [
      { expresion: "8", codigo: "E-P4", mensaje: "8 sale de la inversa (30 · 12 ÷ 45). Con más delegados se piden MÁS pizzas: es directa." },
      { expresion: "27", codigo: "E-P2", mensaje: "27 suma 15 a 12, como suben los delegados. La razón se conserva multiplicando: 12 · 45 ÷ 30." },
    ], "Más delegados, más pizzas al mismo ritmo: 12 · 45 ÷ 30.") },
  { q: "pr14-q5", h: "conversion", titulo: "El vuelo", datos: <>2,5 h → ? min</>,
    pista: "Mira la pregunta 1: el tiempo es el mismo; solo cambia la unidad.",
    tambien: "Con regla de tres también sale, pero la pregunta 1 ya dice «sí»: es el mismo tiempo en otra unidad. Te detienes en la primera que la describe: conversión.",
    res: nro("150", "Eso: 2,5 · 60 = 150 min. El mismo tiempo en una unidad más pequeña: más minutos.", [
      { expresion: "250", codigo: "E-P10", mensaje: "250 usa el factor 100. Una hora tiene 60 minutos: 2,5 · 60." },
      { expresion: "230", codigo: "E-P10", mensaje: "2,5 h no es «2 h 30» escrito junto: 0,5 h es media hora, 30 min. Total: 2,5 · 60." },
      { expresion: "0.0417", codigo: "E-P10", mensaje: "Dividiste. El minuto es más pequeño que la hora: salen MÁS minutos. Se multiplica." },
      { expresion: "62.5", codigo: "E-P10", mensaje: "Sumaste 60. El factor se multiplica: 2,5 · 60." },
    ], "1 h = 60 min: multiplica 2,5 por 60.") },
  { q: "pr14-q6", h: "razon", titulo: "La delegación", datos: <>35 personas<br />negociadores : asesores<br />= 3{"\u00A0:\u00A0"}4</>,
    pista: "Mira la pregunta 3: un todo de 35 personas repartido con una razón 3\u00A0:\u00A04.",
    tambien: "Con regla de tres también sale, pero la pregunta 3 ya dice «sí»: un todo repartido con una razón. Te detienes en la primera que la describe: razón.",
    res: nro("20", "Eso: 3 + 4 = 7 partes iguales de 5 personas. Asesores: 4 · 5 = 20.", [
      { expresion: "15", codigo: "E-P1", mensaje: "15 son los negociadores (3 partes de 5). Los asesores son 4 partes." },
      { expresion: "46.67", codigo: "E-P1", mensaje: "Así tomaste 4/3 de 35. Asesores es 4 de 7 partes: 4/7 de 35." },
      { expresion: "35", codigo: "E-P1", mensaje: "35 es el todo. Pártelo en 3 + 4 = 7 partes iguales." },
    ], "3 + 4 = 7 partes iguales del todo. Los asesores son 4 de esas 7.") },
];
const SALIDA_NODO = { conversion: 0, porcentaje: 1, razon: 2, directa: 3, inversa: 3, ninguna: 3 };

function Mezclado({ item, n, total, onFin }) {
  const q = Q(item.q);
  const [elegida, setElegida] = useState(null);
  const [ok, setOk] = useState(false);
  const [bien, setBien] = useState(false);
  const caja = useRef(null);
  const sig = useRef(null);
  useEffect(() => { const t = verAhora(caja.current, "start", 80); return () => clearTimeout(t); }, []);
  useEffect(() => { if (bien && n < total) { const t = verAhora(sig.current, "end", suave() ? 1200 : 30); return () => clearTimeout(t); } return undefined; }, [bien, n, total]);
  const elegir = (h) => { setElegida(h); if (h === item.h) setOk(true); };
  const nodo = SALIDA_NODO[item.h];
  return (
    <div ref={caja} className="p14-mezcla" style={{ scrollMarginTop: 8, scrollMarginBottom: 96 }}>
      <span className="pc-rotulo">Ficha {n} de {total}</span>
      <div className="p14-ficha p14-ficha-sola">
        <p className="p14-ft">{item.titulo}</p>
        <p className="p14-fd">{item.datos}</p>
      </div>
      <Enunciado q={q} datos={false} />
      <p className="p14-preg">Primero, baja por las cuatro preguntas: ¿en qué herramienta te detienes?</p>
      <div className="p14-herr" role="group" aria-label="Las herramientas del diagrama">
        {ORDEN_BOTONES.map((h) => (
          <button key={h} type="button" className="pc-opcion" aria-pressed={elegida === h} disabled={ok} data-bien={ok && h === item.h ? "1" : undefined} onClick={() => elegir(h)}>{HERRAMIENTAS[h]}</button>
        ))}
      </div>
      {elegida && !ok && <Abajo key={elegida}><Banda tipo="error">{(elegida === "directa" && item.tambien) || item.pista}</Banda></Abajo>}
      {ok && (
        <AlaVista>
          <Banda tipo="bien">{`Sí: ${HERRAMIENTAS[item.h].toLowerCase()}. Te detienes en la pregunta ${nodo + 1}. Ahora, el número.`}</Banda>
          <EntradaMate ejercicio={item.res} etiqueta="Tu respuesta" teclas={false} placeholder="Número" onBien={() => setBien(true)} />
        </AlaVista>
      )}
      <div ref={sig} style={{ scrollMarginBottom: 96 }}>
        {bien && n < total && <button type="button" className="pc-boton p14-sig pp-entra" onClick={onFin}>Siguiente ficha</button>}
      </div>
      {bien && n === total && <FinTras ms={400} listo={onFin} />}
    </div>
  );
}

function P4Mezclados({ listo }) {
  const [i, setI] = useState(0);
  const [fin, setFin] = useState(false);
  return (
    <>
      <p className="pc-contexto">{pegar("Tres fichas mezcladas. En cada una, primero baja por las cuatro preguntas y elige la herramienta; después calcula.")}</p>
      <Diagrama actual={4} compacto />
      <Mezclado key={i} item={MEZCLA[i]} n={i + 1} total={MEZCLA.length} onFin={() => { if (i + 1 < MEZCLA.length) setI(i + 1); else { setFin(true); listo(); } }} />
      {fin && (
        <Abajo>
          <p className="pc-porque">Tres fichas, tres herramientas. Lo que las separa no son los números: es la primera pregunta del diagrama que las describe.</p>
          <Ficha titulo="Elegir la herramienta" boton="Ver la ficha: elegir la herramienta"
            definicion={<>Antes de calcular, se baja por cuatro preguntas y se usa la herramienta de la primera que describe la situación:
              <span className="p14-def-f">1. ¿La misma cantidad en otra unidad? → conversión.</span>
              <span className="p14-def-f">2. ¿Hay un por ciento? → porcentaje.</span>
              <span className="p14-def-f">3. ¿Un todo repartido con una razón a : b? → razón.</span>
              <span className="p14-def-f">4. Dos magnitudes: si una crece y la otra crece al mismo ritmo, directa; si baja con x · y fijo, inversa; si no, ninguna de las dos.</span>
              Con más de dos magnitudes, regla de tres compuesta (una a la vez).</>}
            ejemplos={[
              { tex: `2{,}5\\ \\text{h} = 150\\ \\text{min}`, nota: "Mismo tiempo, otra unidad: conversión." },
              { tex: `800 \\cdot 1{,}15 = 920`, nota: "Hay un por ciento: porcentaje." },
              { tex: `4 \\cdot 30 = 6 \\cdot 20`, nota: "Más meseros, menos minutos, producto fijo: inversa." },
            ]}
            contraejemplos={[
              { tex: `3 \\to 24,\\ 6 \\to 48\\ \\text{min}`, nota: "Mal: directa en una inversa. Más guías no tardan más." },
              { tex: `30 + 5x`, nota: "Con un arranque (30 mil + 5 mil por km) no hay regla de tres: ni directa ni inversa." },
              { tex: `714 - 0{,}19 \\cdot 714`, nota: "Mal: quitar el IVA restando el 19 % del total. Se divide entre 1,19." },
            ]} />
        </Abajo>
      )}
    </>
  );
}

export const PR14 = {
  id: "pc-pr-a14-elegir-herramienta",
  etiqueta: "precalculo/elegir-herramienta-proporcion",
  titulo: "Elegir la herramienta",
  pantallas: [
    { C: P1Mismos, titulo: "Mismos números, otra herramienta" },
    { C: P2Meseros, titulo: "Cuatro preguntas, en orden" },
    { C: P3Pasaje, titulo: "Ahora contestas tú" },
    { C: P4Mezclados, titulo: "Mezclados" },
  ],
};

export default function PR14ElegirHerramienta(props) {
  return <Aprender rotulo="Proporciones · P14" titulo={PR14.titulo} etiqueta={PR14.etiqueta} pantallas={PR14.pantallas} {...props} />;
}
