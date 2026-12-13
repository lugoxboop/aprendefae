import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { PrediccionTex } from "./A6Exponentes.jsx";
import { PrediccionAVista } from "./A8Cero.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A9 · La potencia no reparte sobre una suma
 *   concepto: precalculo/potencia-de-suma   id: pc-ea-a09-potencia-suma
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A9). Subtema: leyes-exponentes (sesión 8).
 * Bases: A7 (la potencia SÍ reparte sobre un producto) y T1 N3 (potencia = área del cuadrado) →
 *   precalculo/leyes-exponentes, precalculo/potencias-y-raices.
 * Idea: elevar al cuadrado una suma es calcular el área de un cuadrado cuyo lado está partido en dos.
 *   El área tiene los dos cuadrados Y dos franjas: (a + b)² = a² + 2ab + b², nunca solo a² + b².
 * Lo que confunde (plan, E-A10): (x + y)² = x² + y²; √(x² + 9) = x + 3.
 * Formato (plan): PREDICE Y REVELA con el cuadrado de lado partido, a escala (área fiel, todo positivo).
 *   P1 predice y revela (problema antes): (6 + 2)² = ? (40, 64 o 16). Se pintan 6² y 2² (lo que cubre
 *      «6² + 2² = 40») y las dos franjas 6 · 2 entran desde fuera; 36 + 12 + 12 + 4 = 64.
 *   P2 simulador: el cuadrado de lado x + 3 con x de 1 a 6, a escala; lo que falta a x² + 9 son las dos
 *      franjas 3x. Predicción fuera del rango (x = 10: falta 60). Puente: (x + 3)² = x² + 6x + 9 (tema 3).
 *   P3 predice y revela de la raíz: √(x² + 64) = x + 8 probado con x = 6 (10 contra 14); el cuadrado de
 *      lado 6 + 8 tiene área 196, no 100.
 *   P4 tú solo: (x + 5)² escrito sin paréntesis (revisor nombra E-A10 y la franja olvidada) + la ficha.
 * Colores (plan §6): el cuadrado grande (a²) violeta, las franjas (ab) cian, el cuadrito (b²) ámbar.
 *   En P2 y P4 coinciden con los términos x², x y número de todo el tema.
 * Mascota: Teo (P1), como en A6–A8. Sin metáfora: el cuadrado ES la potencia (N3), a escala.
 * Números distintos de los Hacer de Gen (h08 usa el salón de 3 + 2 y √(x² + 9) con x = 4).
 * Respaldo: problema antes de la explicación (Kapur, 2008); refutación de una concepción errónea con
 *   un contraejemplo visible (Kowalski y Taylor, 2009); modelo de área y doble codificación con el mismo
 *   color por término (Ainsworth, 2006; Mayer, 2009); movimiento continuo (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3, fórmulas de productos especiales
 *   ((A + B)² = A² + 2AB + B², con su prueba geométrica por áreas); sílabo FIGO201I, sesión 8.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const cuad = (c) => `\\htmlClass{t-cuad}{${c}}`;
const lin = (c) => `\\htmlClass{t-lin}{${c}}`;
const cte = (c) => `\\htmlClass{t-cte}{${c}}`;

/*
 * Cuadrado de lado a + b, a escala (u px por unidad; `escala` = el lado mayor que debe caber).
 * fase 0: solo el contorno y los lados · 1: se pintan a² (violeta) y b² (ámbar) · 2: entran las dos
 * franjas a · b (cian) desde fuera, sin cambiar de golpe (regla 7). `rotulos` = [a², ab, ba, b²].
 */
export function CuadradoSuma({ a, b, ladoA, ladoB, rotulos, fase = 2, rejilla = false, escala = a + b, ancho = 260, titulo }) {
  const pad = 26;
  const u = ancho / escala;
  const A = a * u, B = b * u, L = A + B;
  const W = ancho + pad * 2;
  const zona = (x, y, w, h, clase, txt, extra = "") => (
    <g className={`ea9-zona ${clase} ${extra}`}>
      <rect x={x} y={y} width={w} height={h} rx="3" />
      <text x={x + w / 2} y={y + h / 2} dominantBaseline="central" textAnchor="middle" style={{ fontSize: Math.max(16, Math.min(18, Math.min(w, h) * 0.42)) }}>{txt}</text>
    </g>
  );
  return (
    <svg className="ea9-cuadrado" viewBox={`0 0 ${W} ${W}`} style={{ maxWidth: W }} role="img" aria-label={titulo}>
      <g transform={`translate(${pad + (ancho - L) / 2} ${pad + (ancho - L) / 2})`}>
        {fase < 2 && <rect className="ea9-contorno" x="0" y="0" width={L} height={L} />}
        {rejilla && (
          <g className="ea9-rejilla" aria-hidden="true">
            {Array.from({ length: a + b - 1 }, (_, i) => (
              <g key={i}><line x1={(i + 1) * u} y1="0" x2={(i + 1) * u} y2={L} /><line x1="0" y1={(i + 1) * u} x2={L} y2={(i + 1) * u} /></g>
            ))}
          </g>
        )}
        {fase >= 1 && zona(0, 0, A, A, "t-cuad", rotulos[0], "ea9-pinta")}
        {fase >= 1 && zona(A, A, B, B, "t-cte", rotulos[3], "ea9-pinta")}
        {fase >= 2 && zona(A, 0, B, A, "t-lin", rotulos[1], "ea9-entra-der")}
        {fase >= 2 && zona(0, A, A, B, "t-lin", rotulos[2], "ea9-entra-aba")}
        <g className="ea9-lados" aria-hidden="true">
          <text className="t-cuad" x={A / 2} y={-9} textAnchor="middle">{ladoA}</text>
          <text className="t-cte" x={A + B / 2} y={-9} textAnchor="middle">{ladoB}</text>
          <text className="t-cuad" x={-9} y={A / 2} textAnchor="middle" dominantBaseline="central">{ladoA}</text>
          <text className="t-cte" x={-9} y={A + B / 2} textAnchor="middle" dominantBaseline="central">{ladoB}</text>
        </g>
      </g>
    </svg>
  );
}

/* Fases que avanzan solas tras un disparo (las mismas esperas de A6–A8). */
function useFasesA9(n, disparo, esperas) {
  const [fase, setFase] = useState(0);
  useEffect(() => {
    if (!disparo || fase >= n) return undefined;
    const t = setTimeout(() => setFase((f) => f + 1), suave() ? esperas[fase] : 40);
    return () => clearTimeout(t);
  }, [disparo, fase]); // eslint-disable-line react-hooks/exhaustive-deps
  return fase;
}

/* ── P1 · (6 + 2)² (predice y revela, problema antes) ──────────────────── */
function P1Afiche({ listo }) {
  const q = Q("ea9-q1");
  const [op, setOp] = useState(null);
  /* 1: se pintan 6² y 2² · 2: entran las franjas · 3: la cuenta · 4: el porqué */
  const fase = useFasesA9(4, op, [800, 1900, 1500, 1300]);
  useEffect(() => { if (fase >= 4) { const t = setTimeout(listo, 1200); return () => clearTimeout(t); } return undefined; }, [fase]); // eslint-disable-line react-hooks/exhaustive-deps
  const pizarra = useRef(null);
  useEffect(() => {
    if (!fase || fase > 2) return undefined;
    const t = setTimeout(() => pizarra.current?.scrollIntoView({ block: "center", behavior: suave() ? "smooth" : "auto" }), 120);
    return () => clearTimeout(t);
  }, [fase]);
  const rotulo = !op ? "El afiche nuevo: lado 6 + 2" : fase < 1 ? "Lado 6 + 2 = 8" : fase < 2 ? "6² + 2² = 40 solo cubre esto" : "Faltaban dos franjas de 6 · 2";
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">Aún no lo vimos: predice.</p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionTex q={q} tex={[cte(40), cte(64), cte(16)]} onElegir={setOp} />
      {op && (
        <div className="pc-pizarra ea6-pizarra ea9-pizarra" ref={pizarra} aria-live="polite">
          <span className="pc-rotulo">{rotulo}</span>
          <CuadradoSuma a={6} b={2} ladoA="6" ladoB="2" rotulos={["36", "12", "12", "4"]} fase={Math.min(fase, 2)} rejilla
            titulo={fase >= 2 ? "Cuadrado de lado 6 + 2: un cuadrado de 36, otro de 4 y dos franjas de 12" : "Cuadrado de lado 6 + 2 con solo los cuadrados de 36 y de 4 pintados"} />
          {fase >= 3 && <p className="ea-linea ea9-cuenta"><M t={`(6 + 2)^2 = ${cuad(36)} + ${lin(12)} + ${lin(12)} + ${cte(4)}`} /><M t="= 64" /></p>}
        </div>
      )}
      {fase >= 4 && (
        <AlaVista>
          <p className="pc-porque">El cuadrado de una suma <strong>no es la suma de los cuadrados</strong>. Al alargar el lado, el área gana los dos cuadrados <strong>y dos franjas</strong>, una a la derecha y otra abajo.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Simulador: (x + 3)² contra x² + 9 ────────────────────────────── */
function P2Franjas({ listo }) {
  const [x, setX] = useState(2);
  const [vistos, setVistos] = useState(() => new Set([2]));
  const cambiar = (v) => { setX(v); setVistos((s) => new Set(s).add(v)); };
  const ya = vistos.size >= 3;
  const [bien, setBien] = useState(false);
  const [cierre, setCierre] = useState(false);
  useEffect(() => { if (bien) { const t = setTimeout(() => { setCierre(true); listo(); }, suave() ? 1600 : 40); return () => clearTimeout(t); } return undefined; }, [bien]); // eslint-disable-line react-hooks/exhaustive-deps
  const controles = useRef(null);
  const primera = useRef(true);
  useEffect(() => {
    if (primera.current) { primera.current = false; return undefined; }
    const t = setTimeout(() => controles.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t);
  }, [x]);
  const total = (x + 3) ** 2, teo = x * x + 9;
  return (
    <>
      <p className="pc-texto">Teo escribió <M t={`(x + 3)^2 = ${cuad("x^2")} + ${cte(9)}`} />. Mueve <M t="x" /> y compara con el área del cuadrado.</p>
      <div className="pc-pizarra ea6-pizarra ea9-pizarra" aria-live="polite">
        <span className="pc-rotulo">Lado x + 3, con x = {x}</span>
        <CuadradoSuma a={x} b={3} ladoA="x" ladoB="3" rotulos={["x²", "3x", "3x", "9"]} escala={9} titulo={`Cuadrado de lado ${x} + 3: x² = ${x * x}, dos franjas 3x de ${3 * x} y 9`} />
        <div className="ea9-tabla">
          <p><span>Área del cuadrado</span><M t={`(${x} + 3)^2 = ${total}`} /></p>
          <p><span>Lo de Teo</span><M t={`${cuad(`${x}^2`)} + ${cte(9)} = ${teo}`} /></p>
          <p className="ea9-falta"><span>Le falta</span><M t={`${lin(`3 \\cdot ${x}`)} + ${lin(`3 \\cdot ${x}`)} = ${total - teo}`} /></p>
        </div>
      </div>
      {!ya && <p className="pc-texto-2">Tarea: prueba al menos tres valores de <M t="x" />.</p>}
      <div className="ea6-controles ea9-controles" ref={controles}>
        <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={1} max={6} onCambio={cambiar} />
      </div>
      {ya && (
        <AlaVista bloque="end">
          <Enunciado q={Q("ea9-q2")} datos={false} />
          <PrediccionAVista q={Q("ea9-q2")} tex={[cte(60), cte(30), cte(109)]} onElegir={(o) => { if (o.bien) setTimeout(() => setBien(true), 900); }} />
        </AlaVista>
      )}
      {cierre && (
        <AlaVista bloque="end">
          <p className="ea-linea ea-junto ea9-suma"><M t={`(x + 3)^2 = ${cuad("x^2")} + ${lin("6x")} + ${cte(9)}`} /></p>
          <p className="pc-porque">Las dos franjas valen <M t={lin("3x")} /> cada una: <M t={lin("6x")} /> en total. Teo las dejó por fuera. En el tema 3 sacarás lo mismo multiplicando <span className="nr-sin-corte"><M t="(x + 3)(x + 3)" />.</span></p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · La raíz tampoco reparte (predice y revela) ───────────────────── */
function P3Raiz({ listo }) {
  const q = Q("ea9-q3");
  const [op, setOp] = useState(null);
  const [bien, setBien] = useState(false);
  /* 1: el cuadrado de lado 6 + 8 · 2: entran sus franjas · 3: el porqué */
  const fase = useFasesA9(3, bien, [700, 1800, 1500]);
  useEffect(() => { if (fase >= 3) { const t = setTimeout(listo, 1200); return () => clearTimeout(t); } return undefined; }, [fase]); // eslint-disable-line react-hooks/exhaustive-deps
  const pizarra = useRef(null);
  useEffect(() => {
    if (fase !== 1) return undefined;
    const t = setTimeout(() => pizarra.current?.scrollIntoView({ block: "center", behavior: suave() ? "smooth" : "auto" }), 120);
    return () => clearTimeout(t);
  }, [fase]);
  return (
    <>
      <p className="pc-texto">El mismo atajo, ahora con una raíz:</p>
      <p className="ea-linea ea-junto"><M t={`\\sqrt{${cuad("x^2")} + ${cte(64)}} \\overset{?}{=} ${cuad("x")} + ${cte(8)}`} /></p>
      <Enunciado q={q} datos={false} />
      <PrediccionAVista q={q} tex={["10 \\text{ y } 14", "14 \\text{ y } 14", "100 \\text{ y } 14"]} onElegir={(o) => { setOp(o); if (o.bien) setTimeout(() => setBien(true), 900); }} />
      {op && fase >= 1 && (
        <div className="pc-pizarra ea6-pizarra ea9-pizarra" ref={pizarra} aria-live="polite">
          <span className="pc-rotulo">{fase < 2 ? "36 + 64 = 100: solo dos cuadrados" : "Lado 6 + 8 = 14: área 196"}</span>
          <CuadradoSuma a={6} b={8} ladoA="6" ladoB="8" rotulos={["36", "48", "48", "64"]} fase={Math.min(fase, 2)}
            titulo={fase >= 2 ? "Cuadrado de lado 6 + 8: 36, 64 y dos franjas de 48; área 196" : "Cuadrado de lado 6 + 8 con solo los cuadrados de 36 y 64 pintados"} />
        </div>
      )}
      {fase >= 3 && (
        <AlaVista>
          <p className="pc-porque"><M t={`\\sqrt{36 + 64} = \\sqrt{100} = 10`} /> es el lado de un cuadrado de área 100. El de lado <span style={{ whiteSpace: "nowrap" }}><M t="6 + 8 = 14" /></span> tiene además las franjas. <strong>La raíz tampoco reparte sobre una suma.</strong></p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · Tú solo: (x + 5)² + la ficha ─────────────────────────────────── */
const P4_RES = {
  respuesta: "x^2+10x+25", pideFactorizada: false,
  sinOperar: "\\(",
  mensajeSinOperar: "Es el mismo valor, pero escríbelo sin paréntesis: una suma con las piezas del dibujo.",
  alAcertar: "Eso: x², dos franjas de 5x y el cuadrito de 25. Juntas las franjas: (x + 5)² = x² + 10x + 25.",
  errores: [
    { expresion: "x^2+25", codigo: "E-A10", mensaje: "Ese es el atajo de Teo: x² y 25 son solo los dos cuadrados. Faltan las dos franjas de 5x." },
    { expresion: "x^2+5x+25", codigo: "E-A10b", mensaje: "Va una franja de 5x, pero hay dos: una a la derecha y otra abajo." },
    { expresion: "x^2+10x+10", codigo: "E-A10c", mensaje: "Las franjas van bien. El cuadrito de abajo mide 5 por 5 = 25, no 5 · 2." },
    { expresion: "x^2+10", codigo: "E-A10d", mensaje: "El exponente no multiplica: 5² es 5 · 5 = 25. Y faltan las dos franjas de 5x." },
    { expresion: "2x+10", codigo: "E-A10e", mensaje: "Eso es (x + 5) · 2. Elevar al cuadrado es multiplicar el lado por sí mismo: el área del cuadrado." },
  ],
};
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra ea9-pizarra">
        <span className="pc-rotulo">Tú solo · lado x + 5</span>
        <CuadradoSuma a={7} b={5} ancho={124} ladoA="x" ladoB="5" rotulos={bien ? ["x²", "5x", "5x", "25"] : ["?", "?", "?", "?"]}
          titulo={bien ? "Cuadrado de lado x + 5: x², dos franjas 5x y 25" : "Cuadrado de lado x + 5, partido en cuatro zonas sin rótulo"} />
      </div>
      <EntradaMate q={Q("ea9-q4")} datos={false} etiqueta="Sin paréntesis" placeholder="Ej.: x²+1" ejercicio={P4_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="La potencia no reparte sobre una suma" boton="Ver la ficha: la potencia no reparte sobre una suma"
            definicion={<>El cuadrado de una suma tiene los dos cuadrados y dos rectángulos: <span className="nr-sin-corte"><M t="(a + b)^2 = a^2 + 2ab + b^2" />.</span> Si <M t="a" /> y <M t="b" /> son distintos de 0, eso nunca es <M t="a^2 + b^2" />. Sobre un producto sí reparte: <span className="nr-sin-corte"><M t="(ab)^2 = a^2 b^2" />.</span></>}
            ejemplos={[
              { tex: "(x + 3)^2 = x^2 + 6x + 9", nota: "Dos franjas de 3x." },
              { tex: "(3x)^2 = 9x^2", nota: "Producto: aquí sí reparte (A7)." },
              { tex: "\\sqrt{36 + 64} = 10", nota: "Primero la suma, luego la raíz." },
            ]}
            contraejemplos={[
              { tex: "(x + 3)^2", nota: "No es x² + 9: faltan las franjas." },
              { tex: "(2 + 5)^2", nota: "Da 49, no 4 + 25 = 29." },
              { tex: "\\sqrt{x^2 + 64}", nota: "No es x + 8: con x = 6 da 10, no 14." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A9 = {
  id: "pc-ea-a09-potencia-suma",
  etiqueta: "precalculo/potencia-de-suma",
  titulo: "La potencia no reparte sobre una suma",
  pantallas: [
    { C: P1Afiche, titulo: "El afiche más grande" },
    { C: P2Franjas, titulo: "Lo que le falta a Teo" },
    { C: P3Raiz, titulo: "¿Y con una raíz?" },
    { C: P4Solo, titulo: "Ahora escribes tú" },
  ],
};

export default function A9PotenciaSuma(props) {
  return <Aprender rotulo="Expresiones algebraicas · A9" titulo={A9.titulo} etiqueta={A9.etiqueta} pantallas={A9.pantallas} {...props} />;
}
