import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { CTE, FinTras, LIN, ex, suave, verAhora } from "./Q2Lineales.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q8 · Completar el cuadrado   concepto: precalculo/completar-cuadrado   id: pc-ec-a08-completar-cuadrado
 * Plan: temas/precalculo/ecuaciones/plan.md (Q8). Subtema: cuadraticas (sesión 25).
 * Bases: T3 P4 (cuadrado de un binomio, precalculo/cuadrado-binomio) y Q1 (lo mismo a los dos lados).
 * Idea: a x² + bx le falta una esquina de (b/2)² para ser el cuadrado (x + b/2)². Se suma esa esquina a
 *   los DOS lados, se saca raíz con ± y quedan dos ecuaciones lineales.
 * Lo que confunde (plan): sumar (b/2)² solo a un lado; olvidar ± al sacar raíz (E-Q6: x² = 16 → x = 4).
 * Formato (plan): SIMULADOR de área (exacto con términos positivos): x² + 8x se parte y le falta la esquina.
 *   P1 simulador (problema antes): el piso del salón C, x² + 8x = 20. La tira 8x se parte en dos de 4x
 *      que se pegan a dos lados del cuadrado (se mueven, regla 7); el estudiante busca la esquina que
 *      cierra el cuadrado (4 por 4 = 16), la suma en rosa a los dos lados → (x + 4)² = 36 → lado 6, x = 2.
 *   P2 predice y revela (ec8-q1): Teo sacó raíz de (x + 4)² = 36 y escribió solo x + 4 = 6. Se revela
 *      (−6)² = 36: dos caminos, x = 2 o x = −10, y el gato comprueba −10. El piso solo admite 2; la
 *      ecuación tiene las dos (fidelidad: el área no muestra lados negativos, lo dice la pantalla).
 *   P3 ejemplo completo x² + 12x = 28 → + 36 → (x + 6)² = 64 → x + 6 = ±8 → 2 o −14, con transferencia
 *      en el paso clave (ec8-q2: ¿qué se sumaría en x² + 10x = 24? 25).
 *   P4 falta un paso x² + 14x = 32: el estudiante escribe la esquina, 49 (ec8-q3); el resto se muestra.
 *   P5 tú solo x² + 2x = 35 → 5 y −7 (ec8-q4, lista) + camino y ficha.
 * Colores (plan §6): x² violeta, x cian, constante ámbar, la operación a los dos lados rosa (la esquina
 *   que se suma es rosa en la ecuación y ámbar en el dibujo, con borde punteado rosa: nunca solo color).
 * Mascotas (plan §6): en completar el cuadrado, sin mascota en el dibujo; solo el gato que comprueba con
 *   números (P2), como en Q1–Q7. Teo es el pasante de la oficina de cooperación.
 * Números distintos de los Hacer de Gen (h06: x² + 6x = 16, x² + 4x = 12, x² + 10x = −9, 2x² + 3x − 2 = 0)
 *   y de los videos de Jane.
 * Respaldo: problema antes de la explicación (Kapur, 2014); de lo concreto a lo abstracto con el mismo
 *   color por término (Fyfe y otros, 2014); predice y revela para refutar el «solo la positiva»
 *   (Tippett, 2010); ejemplo resuelto que se retira con autoexplicación (Renkl y Atkinson, 2003;
 *   Chi y otros, 1994); el término se mueve, no cambia de golpe (Mayer, principio de señalización).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 («Completar el cuadrado»: para hacer de
 *   x² + bx un cuadrado perfecto se suma (b/2)²); sílabo FIGO201I, sesión 25. Cifras inventadas.
 */

const CUAD = "#B9A4FF", ROSA = "#F592CF";
/* Pinta cada término: x² violeta, «8x» y «x» cian, números ámbar (el signo queda fuera del color). */
const pinta = (t) => t.replace(/\d*x\^2|\d*x|\d+/g, (m) => `\\color{${m.includes("x^") ? CUAD : m.includes("x") ? LIN : CTE}}{${m}}`);
const rosa = (t) => `\\color{${ROSA}}{${t}}`;
const O = "\\;\\text{o}\\;";
const TECLAS_LISTA = [{ v: ", ", l: ",", a: "Coma" }, { v: "−", l: "−", a: "Menos" }, { v: "⌫", l: "⌫", a: "Borrar" }];
const TECLAS_NUM = [{ v: "⌫", l: "⌫", a: "Borrar" }];

/*
 * El piso: un cuadrado x² (violeta) y la tira bx (cian). `partida` la corta en dos de (b/2)x: la de la
 * derecha se queda pegada al cuadrado y la otra gira y baja (transform con transición: se mueve, no
 * salta). `esquina` = lado n de la esquina ámbar que el estudiante prueba (0 = sin esquina).
 * Escala: x se dibuja de 120 px (es desconocida: se rotula «x», no se mide); 1 unidad = 15 px.
 */
const X = 120, U = 15;
export function PisoCuadrado({ b, partida, esquina = 0, cerrado = false, titulo }) {
  const h = (b / 2) * U, pad = 30;
  const ancho = Math.max(X + b * U, X + Math.max(h, esquina * U)) + pad * 2;
  const alto = X + Math.max(h, esquina * U) + pad * 2 - 4;
  const n = esquina * U;
  const cabe = esquina * 2 === b;
  return (
    <svg className={`ec8-piso ${partida ? "" : "ec8-entera"}`} viewBox={`${-pad} ${-pad} ${ancho} ${alto}`} role="img" aria-label={titulo}>
      <g>
        <rect className="ec8-cuad" x="0" y="0" width={X} height={X} rx="3" />
        <text className="ec8-txt" x={X / 2} y={X / 2} dominantBaseline="central" textAnchor="middle">x²</text>
        {/* mitad que se queda a la derecha */}
        <g>
          <rect className="ec8-lin" x={X} y="0" width={h} height={X} rx="3" />
          {partida && <text className="ec8-txt ec8-txt-osc" x={X + h / 2} y={X / 2} dominantBaseline="central" textAnchor="middle">{`${b / 2}x`}</text>}
        </g>
        {/* mitad que viaja: de la derecha (pegada a la otra mitad) a debajo del cuadrado, girando */}
        <g className="ec8-viaja" style={{ transform: partida ? `translate(0px, ${X + h}px) rotate(-90deg)` : `translate(${X + h}px, 0px)` }}>
          <rect className="ec8-lin" x="0" y="0" width={h} height={X} rx="3" />
          {partida && <text className="ec8-txt ec8-txt-osc ec8-tarde" x={h / 2} y={X / 2} dominantBaseline="central" textAnchor="middle" transform={`rotate(90 ${h / 2} ${X / 2})`}>{`${b / 2}x`}</text>}
        </g>
        {!partida && <line className="ec8-corte" x1={X + h} y1="-6" x2={X + h} y2={X / 2 - 18} />}
        {!partida && <line className="ec8-corte" x1={X + h} y1={X / 2 + 18} x2={X + h} y2={X + 6} />}
        {!partida && <text className="ec8-txt ec8-txt-osc" x={X + h} y={X / 2} dominantBaseline="central" textAnchor="middle">{`${b}x`}</text>}
        {partida && esquina === 0 && (
          <g className="ec8-hueco">
            <rect x={X} y={X} width={h} height={h} rx="3" />
            <text x={X + h / 2} y={X + h / 2} dominantBaseline="central" textAnchor="middle">?</text>
          </g>
        )}
        {partida && esquina > 0 && (
          <g className={`ec8-esq ${cabe ? "ec8-cabe" : ""}`}>
            <rect x={X} y={X} width={n} height={n} rx="3" />
            {n >= 30 && <text x={X + n / 2} y={X + n / 2} dominantBaseline="central" textAnchor="middle">{esquina * esquina}</text>}
          </g>
        )}
        {/* lados rotulados */}
        <text className="ec8-lado t-lin" x={X / 2} y={-10} textAnchor="middle">x</text>
        {partida
          ? <text className="ec8-lado t-cte" x={X + h / 2} y={-10} textAnchor="middle">{b / 2}</text>
          : <text className="ec8-lado t-cte" x={X + h} y={-10} textAnchor="middle">{b}</text>}
        <text className="ec8-lado t-lin" x={-12} y={X / 2} textAnchor="middle" dominantBaseline="central">x</text>
        {partida && <text className="ec8-lado t-cte" x={-12} y={X + h / 2} textAnchor="middle" dominantBaseline="central">{b / 2}</text>}
        {cerrado && <rect className="ec8-marco" x="-3" y="-3" width={X + h + 6} height={X + h + 6} rx="5" />}
      </g>
    </svg>
  );
}

/* ── P1 · El piso del salón C: la esquina que falta (simulador, problema antes) ── */
function P1Esquina({ listo }) {
  const [partida, setPartida] = useState(false);
  const [n, setN] = useState(0);
  const [sumado, setSumado] = useState(false);
  const piz = useRef(null);
  const cierre = useRef(null);
  const cabe = partida && n === 4;
  useEffect(() => { if (partida) { const t = verAhora(piz.current, "start", suave() ? 250 : 30); return () => clearTimeout(t); } return undefined; }, [partida]);
  useEffect(() => { if (cabe) { const t = verAhora(cierre.current, "end", suave() ? 700 : 40); return () => clearTimeout(t); } return undefined; }, [cabe, sumado]);
  const aviso = !partida ? null : n === 0 ? "Falta la esquina. Prueba su lado con los botones."
    : n < 4 ? `Con lado ${n} queda un hueco: no cierra.` : n > 4 ? `Con lado ${n} se sale del piso: no cierra.` : "Con lado 4 cierra: un cuadrado de lado x + 4.";
  return (
    <>
      <p className="pc-contexto">El piso del salón C: un cuadrado de lado <span className="t-lin">x</span> y una tira de <span className="t-cte">8</span> por <span className="t-lin">x</span>. Juntos miden 20 m². ¿Cuánto vale x?</p>
      <div className="pc-pizarra ec-sim" ref={piz} style={{ scrollMarginTop: 90, scrollMarginBottom: 96 }}>
        <span className="pc-rotulo">{partida ? "Con la tira partida" : "El piso del salón C"}</span>
        <p className="ec-centro"><span className="ec-sin-corte"><M t={sumado ? `${pinta("x^2 + 8x")} + ${rosa("16")} = ${pinta("20")} + ${rosa("16")}` : pinta("x^2 + 8x = 20")} /></span></p>
        <PisoCuadrado b={8} partida={partida} esquina={n} cerrado={cabe}
          titulo={!partida ? "Un cuadrado x² y, a su derecha, una tira de 8 por x." : `El cuadrado x² con una tira de 4 por x a la derecha y otra debajo. ${aviso}`} />
        {!partida && (
          <>
            <p className="ec-nota ec-centro-txt">Hay x² y x: despejar no sale directo. Mira la forma del piso.</p>
            <button type="button" className="pc-boton pc-boton-2 ec-boton-op" onClick={() => setPartida(true)}>Partir la tira en dos</button>
          </>
        )}
        {partida && (
          <>
            <Stepper etiqueta="Lado de la esquina" nombre="lado de la esquina" valor={n} min={0} max={6} onCambio={(v) => { setN(v); setSumado(false); }} />
            <p className="ec-probados" aria-live="polite">{aviso}</p>
          </>
        )}
      </div>
      <div ref={cierre} style={{ scrollMarginBottom: 96 }}>
        {cabe && (
          <div className="pc-pizarra ec-lista">
            <p className="ec-nota">La esquina mide <span className="ec-sin-corte"><M t={`4 \\cdot 4 = ${rosa("16")}`} /></span>. El piso no la tiene: hay que sumarla <strong>a los dos lados</strong>.</p>
            {!sumado
              ? <button type="button" className="pc-boton pc-boton-2 ec-boton-op" onClick={() => setSumado(true)}>Sumar <M t="16" /> a los dos lados</button>
              : (
                <ol className="ec-entra">
                  <li><span className="ec-sin-corte"><M t={`${pinta("x^2 + 8x")} + ${rosa("16")} = ${pinta("20")} + ${rosa("16")}`} /></span><span className="ec-op-chica"><M t="+\,16" /> a los dos</span></li>
                  <li><span className="ec-sin-corte"><M t={`(${pinta("x")} + ${pinta("4")})^2 = ${pinta("36")}`} /></span><span className="ec-op-neutra">cuadrado cerrado</span></li>
                  <li><span className="ec-sin-corte"><M t={`${pinta("x")} + ${pinta("4")} = ${pinta("6")}`} /></span><span className="ec-op-neutra">lado del piso</span></li>
                  <li><span className="ec-sin-corte"><M t={pinta("x = 2")} /></span></li>
                </ol>
              )}
          </div>
        )}
      </div>
      {sumado && (
        <AlaVistaTras ms={1500}>
          <p className="pc-porque">La esquina es la <strong>mitad de 8, al cuadrado</strong>: 4² = 16. Con ella, el piso es un cuadrado de área 36 y lado 6. Si se sumara solo a un lado, la igualdad se rompe.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · ¿Solo x = 2? (predice y revela el ±) ─────────────────────────── */
function useFases(n, disparo, esperas) {
  const [fase, setFase] = useState(0);
  useEffect(() => {
    if (!disparo || fase >= n) return undefined;
    const t = setTimeout(() => setFase((f) => f + 1), suave() ? esperas[fase] : 40);
    return () => clearTimeout(t);
  }, [disparo, fase]); // eslint-disable-line react-hooks/exhaustive-deps
  return fase;
}
function P2Mas({ listo }) {
  const q = Q("ec8-q1");
  const [op, setOp] = useState(null);
  /* 1: las dos raíces de 36 · 2: los dos caminos · 3: el gato */
  const fase = useFases(3, op, [1500, 1600, 1600]);
  const piz = useRef(null);
  const gato = useRef(null);
  useEffect(() => { if (fase === 1) { const t = verAhora(piz.current, "start", 60); return () => clearTimeout(t); } return undefined; }, [fase]);
  useEffect(() => { if (fase === 3) { const t = verAhora(gato.current, "end", 120); return () => clearTimeout(t); } return undefined; }, [fase]);
  return (
    <>
      <div className="pc-pizarra ec-lista">
        <span className="pc-rotulo">La hoja de Teo</span>
        <ol>
          <li><span className="ec-sin-corte"><M t={`(${pinta("x")} + ${pinta("4")})^2 = ${pinta("36")}`} /></span></li>
          <li><span className="ec-sin-corte"><M t={`${pinta("x")} + ${pinta("4")} = ${pinta("6")}`} /></span><span className="ec-op-neutra">raíz cuadrada</span></li>
          <li><span className="ec-sin-corte"><M t={pinta("x = 2")} /></span></li>
        </ol>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      <div ref={piz} style={{ scrollMarginTop: 100, scrollMarginBottom: 96 }}>
        {fase >= 1 && (
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo ec8-rotulo">¿Qué número al cuadrado da 36?</span>
            <div className="ec8-dos ec-entra">
              <span className="ec-sin-corte"><M t={`${pinta("6")}^2 = ${pinta("36")}`} /></span>
              <span className="ec-sin-corte"><M t={`(-${pinta("6")})^2 = ${pinta("36")}`} /></span>
            </div>
            {fase >= 2 && (
              <ol className="ec-entra">
                <li><span className="ec-sin-corte"><M t={`${pinta("x")} + ${pinta("4")} = \\pm ${pinta("6")}`} /></span><span className="ec-op-neutra">raíz, con ±</span></li>
                <li><span className="ec-sin-corte"><M t={`${pinta("x")} + ${pinta("4")} = ${pinta("6")}${O}${pinta("x")} + ${pinta("4")} = -${pinta("6")}`} /></span></li>
                <li><span className="ec-sin-corte"><M t={`${pinta("x = 2")}${O}${pinta("x")} = -${pinta("10")}`} /></span></li>
              </ol>
            )}
          </div>
        )}
      </div>
      <div ref={gato} style={{ scrollMarginBottom: 96 }}>
        {fase >= 3 && (
          <div className="pc-pizarra ec-lista ec-entra">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Con x = −10 en la ecuación:</p>
            </div>
            <p className="ec-centro"><span className="ec-sin-corte"><M t={`(-${pinta("10")} + ${pinta("4")})^2 = (-${pinta("6")})^2`} /></span> <span className="ec-sin-corte"><M t={`= ${pinta("36")}`} /></span></p>
            <p className="ec-nota">Cumple: <strong>x = −10 también es solución</strong>.</p>
          </div>
        )}
      </div>
      {fase >= 3 && (
        <AlaVistaTras ms={1600}>
          <p className="pc-porque">Al sacar raíz hay <strong>dos</strong> caminos: + 6 y − 6. Teo olvidó el ±. En el piso, x = −10 no sirve (un lado no es negativo); en la ecuación, sí es solución.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo: x² + 12x = 28 ──────────────────────────────── */
const P3_PASOS = [
  { partes: ex("x^2:cuad#a|+#o1|12x:lin#b|=#eq|28:cte#c", "s0"), lectura: "x al cuadrado más 12x igual a 28",
    porque: "x² + 12x es un cuadrado al que le falta la esquina. La tira 12x se parte en dos de 6x." },
  { partes: ex("x^2:cuad#a|+#o1|12x:lin#b|+#o2|36:fac#l|=#eq|28:cte#c|+#o3|36:fac#r", "s1"),
    lectura: "x al cuadrado más 12x más 36 igual a 28 más 36",
    porque: "La esquina es la mitad de 12, al cuadrado: 6² = 36. Se suma a los dos lados (en rosa).",
    pregunta: Q("ec8-q2") },
  { partes: ex("(#p1|x:lin#a|+#o1|6:cte#h|)^{2}#p2|=#eq|64:cte#c", "s2", { desde: { h: "b", c: "c" } }), lectura: "x más 6, al cuadrado, igual a 64",
    porque: "x² + 12x + 36 = (x + 6)²: el cuadrado ya está cerrado. A la derecha, 28 + 36 = 64." },
  { partes: ex("x:lin#a|+#o1|6:cte#h|=#eq|\\pm\\,8:cte#c", "s3"), lectura: "x más 6 igual a más o menos 8",
    porque: "Raíz cuadrada a los dos lados, con ±: 8² = 64 y (−8)² = 64." },
  { partes: ex(`x:lin#a|+#o1|6:cte#h|=#eq|8:cte#c|${O}#o|x:lin#a2|+#o2|6:cte#h2|=#eq2|-8:cte#c2`, "s4"), lectura: "x más 6 igual a 8, o x más 6 igual a menos 8",
    porque: "Dos ecuaciones lineales, una por cada signo." },
  { partes: ex(`x:lin#a|=#eq|2:cte#c|${O}#o|x:lin#a2|=#eq2|-14:cte#c2`, "s5"), lectura: "x igual a 2, o x igual a menos 14",
    porque: "Se resta 6 en cada una. Comprobación: (2 + 6)² = 64 y (−14 + 6)² = 64." },
];
function P3Completo({ listo }) {
  return (
    <>
      <p className="pc-contexto">Un ejemplo completo, sin dibujo. Mira cómo se mueve cada término.</p>
      <div className="ec-pasos-largos"><PasoAPaso pasos={P3_PASOS} onFin={listo} /></div>
    </>
  );
}

/* ── P4 · Falta un paso: la esquina de x² + 14x = 32 ──────────────────── */
const P4_RES = {
  respuesta: "49", pideFactorizada: false,
  alAcertar: "Eso: la mitad de 14 es 7, y 7² = 49.",
  errores: [
    { expresion: "7", codigo: "E-Q8a", mensaje: "7 es la mitad de 14, el lado de la esquina. La esquina es su área: 7 al cuadrado." },
    { expresion: "196", codigo: "E-Q8b", mensaje: "196 es 14². Primero se parte la tira en dos: la mitad de 14, y eso al cuadrado." },
    { expresion: "14", codigo: "E-Q8c", mensaje: "14 es el coeficiente de x. La esquina es la mitad de 14, al cuadrado." },
    { expresion: "98", codigo: "E-Q8d", mensaje: "98 es 14 · 7. La esquina es un cuadrado: 7 por 7." },
  ],
  mensajes: { error: "La esquina es un cuadrado de lado la mitad de 14. ¿Cuánto mide su área?" },
};
function P4FaltaUno({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-lista">
        <span className="pc-rotulo">Falta un paso</span>
        <ol>
          <li><span className="ec-sin-corte"><M t={pinta("x^2 + 14x = 32")} /></span></li>
          <li><span className="ec-sin-corte"><M t={`${pinta("x^2 + 14x")} + ${rosa(bien ? "49" : "\\square")} = ${pinta("32")} + ${rosa(bien ? "49" : "\\square")}`} /></span><span className="ec-op-chica">{bien ? <M t="+\,49" /> : "+ ▢"} a los dos</span></li>
        </ol>
      </div>
      <EntradaMate q={Q("ec8-q3")} etiqueta="Tu respuesta" teclas={TECLAS_NUM} placeholder="Un número" ejercicio={P4_RES} onBien={() => setBien(true)} />
      {bien && (
        <AlaVistaTras ms={1200}>
          <ol className="ec8-resto">
            <li><span className="ec-sin-corte"><M t={`(${pinta("x")} + ${pinta("7")})^2 = ${pinta("81")}`} /></span></li>
            <li><span className="ec-sin-corte"><M t={`${pinta("x")} + ${pinta("7")} = \\pm ${pinta("9")}`} /></span></li>
            <li><span className="ec-sin-corte"><M t={`${pinta("x = 2")}${O}${pinta("x")} = -${pinta("16")}`} /></span></li>
          </ol>
          <p className="pc-porque">32 + 49 = 81 y 9² = 81. Con el ±, dos soluciones: 2 y −16.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P5 · Tú solo + ficha ─────────────────────────────────────────────── */
const leerLista = (s) => {
  const partes = String(s).replace(/−/g, "-").split(/[,;]|\by\b/).map((t) => t.replace(/x\s*=/gi, "").trim()).filter(Boolean);
  const nums = partes.map((t) => (/^-?\d+([.,]\d+)?$/.test(t) ? Number(t.replace(",", ".")) : NaN));
  return nums.some(Number.isNaN) ? null : nums;
};
const sinMenos = (v) => String(v).replace(/-/g, "−");
const cumpleP5 = (v) => v * v + 2 * v === 35;
const P5_RES = {
  respuesta: "5, -7", pideFactorizada: false,
  alAcertar: "Eso: (x + 1)² = 36, x + 1 = ±6, así que x = 5 o x = −7.",
  revisor: (escrito) => {
    const l = leerLista(escrito);
    if (!l || !l.length) return { estado: "ilegible", mensaje: "No alcanzo a leerlas. Escribe los números separados por una coma, por ejemplo 3, −8." };
    const malo = l.find((v) => !cumpleP5(v));
    if (malo !== undefined) {
      if (malo === 7) return { estado: "error", mensaje: "Con x = 7: 49 + 14 = 63, no 35. Si x + 1 = −6, entonces x = −7, no 7." };
      if (malo === -5) return { estado: "error", mensaje: "Con x = −5: 25 − 10 = 15, no 35. Si x + 1 = 6, entonces x = 5." };
      return { estado: "error", mensaje: `Con x = ${sinMenos(malo)} no cumple: x² + 2x da ${sinMenos(malo * malo + 2 * malo)}, no 35.` };
    }
    const hay = new Set(l);
    if (hay.has(5) && hay.has(-7)) return { estado: "bien" };
    if (!hay.has(-7)) return { estado: "error", mensaje: "x = 5 cumple, pero falta una. La raíz va con ±: x + 1 = −6 también." };
    return { estado: "error", mensaje: "x = −7 cumple, pero falta otra: x + 1 = 6 también." };
  },
};
const P5_LINEAS = [
  [pinta("x^2 + 2x = 35"), null, null],
  [`${pinta("x^2 + 2x")} + ${rosa("1")} = ${pinta("35")} + ${rosa("1")}`, "+\\,1", null],
  [`(${pinta("x")} + ${pinta("1")})^2 = ${pinta("36")}`, null, "cuadrado cerrado"],
  [`${pinta("x")} + ${pinta("1")} = \\pm ${pinta("6")}`, null, "raíz, con ±"],
  [`${pinta("x = 5")}${O}${pinta("x")} = -${pinta("7")}`, null, null],
];
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">Tu ecuación</span>
        <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={pinta("x^2 + 2x = 35")} /></span></p>
      </div>
      <EntradaMate q={Q("ec8-q4")} etiqueta="Tus soluciones" teclas={TECLAS_LISTA} placeholder="Ej.: 3, −8" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Un camino</span>
            <ol>
              {P5_LINEAS.map(([t, op, neutra]) => (
                <li key={t}><span className="ec-sin-corte"><M t={t} /></span>{op && <span className="ec-op-chica"><M t={op} /> a los dos</span>}{neutra && <span className="ec-op-neutra">{neutra}</span>}</li>
              ))}
            </ol>
            <p className="ec-nota">La esquina era 1: la mitad de 2, al cuadrado.</p>
          </div>
          <Ficha titulo="Completar el cuadrado" boton="Ver la ficha: completar el cuadrado"
            definicion={<>Para que <M t={pinta("x^2 + bx")} /> sea un cuadrado perfecto se le suma <M t={rosa("(b/2)^2")} />, la esquina que falta, <strong>a los dos lados</strong> de la ecuación. Queda
              <span className="ec-def-f"><M t={`${pinta("x^2 + bx")} + \\left(\\dfrac{b}{2}\\right)^2 = \\left(${pinta("x")} + \\dfrac{b}{2}\\right)^2`} /></span>
              y al sacar raíz se escribe <strong>±</strong>: hay dos caminos.</>}
            ejemplos={[
              { tex: `${pinta("x^2 + 8x")} + ${rosa("16")} = (${pinta("x")} + ${pinta("4")})^2`, nota: "La mitad de 8 es 4; 4² = 16." },
              { tex: `${pinta("x^2 + 12x")} + ${rosa("36")} = (${pinta("x")} + ${pinta("6")})^2`, nota: "La mitad de 12 es 6; 6² = 36." },
              { tex: `(${pinta("x")} + ${pinta("4")})^2 = ${pinta("36")}`, nota: "x + 4 = ±6: x = 2 o x = −10." },
            ]}
            contraejemplos={[
              { tex: `${pinta("x^2 + 8x")} + ${rosa("16")} = ${pinta("20")}`, nota: "Mal: el 16 se sumó solo a un lado." },
              { tex: `${pinta("x^2 + 8x")} + ${rosa("64")}`, nota: "Mal: 64 es 8²; la esquina es (8/2)² = 16." },
              { tex: `(${pinta("x")} + ${pinta("4")})^2 = ${pinta("36")} \\to ${pinta("x = 2")}`, nota: "Mal: falta el −6, que da x = −10." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q8 = {
  id: "pc-ec-a08-completar-cuadrado",
  etiqueta: "precalculo/completar-cuadrado",
  titulo: "Completar el cuadrado",
  pantallas: [
    { C: P1Esquina, titulo: "La esquina que falta" },
    { C: P2Mas, titulo: "La raíz de Teo" },
    { C: P3Completo, titulo: "Un ejemplo completo" },
    { C: P4FaltaUno, titulo: "Te falta un paso" },
    { C: P5Solo, titulo: "Tú solo" },
  ],
};

export default function Q8CompletarCuadrado(props) {
  return <Aprender rotulo="Ecuaciones · Q8" titulo={Q8.titulo} etiqueta={Q8.etiqueta} pantallas={Q8.pantallas} {...props} />;
}
