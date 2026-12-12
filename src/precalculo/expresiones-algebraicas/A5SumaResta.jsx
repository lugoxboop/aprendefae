import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { Prediccion } from "./A1Expresion.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A5 · Suma y resta de polinomios   concepto: precalculo/suma-resta-polinomios   id: pc-ea-a05-suma-resta
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A5). Subtema: suma-resta-polinomios (sesión 8).
 * Bases: A4 (precalculo/terminos-semejantes); T1 N14 (distributiva, −(a + b) = −a − b).
 * Idea: sumar polinomios es juntar los semejantes; restar es sumar el opuesto de CADA término del segundo.
 * Lo que confunde (plan): −(x² − 3x + 2) = −x² − 3x + 2, solo cambia el primero (E-A5).
 * Formato (plan): EJEMPLO RESUELTO QUE SE RETIRA en columnas alineadas por grado; el signo menos SE MUEVE a
 *   cada término (regla 7).
 *   P1 sumar: los términos de (4x + 1 + x²) VIAJAN a la columna de su forma y cada columna se suma.
 *      Autoexplicación: ¿por qué cada término va a la columna de su forma?
 *   P2 predice y revela de E-A5: −(2x² − 3x + 4). El −1 viaja a cada término y voltea su signo; prueba de
 *      equivalencia en vivo con las tres opciones.
 *   P3 ejemplo completo: (7x² + 4x − 2) − (3x² − 5x + 6) en columnas; autoexplicación del +6 → −6 (el término positivo separa las reglas falsas).
 *   P4 falta el último paso: (5x² − x + 3) − (x² + 2x − 7) con los signos ya cambiados; escribe el resultado.
 *   P5 solo: (2x² + 6x − 1) − (4x² − 3x − 5); escribe el resultado + la ficha.
 * Concreto (Teo resta las fórmulas de costo de dos sedes) → dibujo (columnas x², x, número, con el color de
 *   cada forma) → símbolos. Sin fichas negativas (plan §1): con signos se pasa a símbolos que se mueven.
 * Mascota: el zorro Teo (P1). Fiel: sumar las fórmulas de dos sedes es sumar sus términos.
 * Números distintos de los Hacer de Gen (h04, h05: (5x² + 3x − 2) − (2x² − 4x + 1), (x² + 5x + 4) − (x² − 2x + 4),
 *   (6d + 8p + 40) − (2d + 3p + 15)).
 * Respaldo: ejemplo resuelto y su retirada (Sweller y Cooper, 1985; Renkl y Atkinson, 2003); predecir y ver
 *   refutada la intuición (Kowalski y Taylor, 2009); autoexplicación con menú (Aleven y Koedinger, 2002);
 *   señalización por color y contigüidad (Mayer, 2009); movimiento continuo de los términos (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.3 (suma y resta de polinomios: «para restar
 *   polinomios hay que recordar que si un signo menos precede a una expresión entre paréntesis, se cambia el
 *   signo de cada término dentro del paréntesis»); sílabo FIGO201I, sesión 8.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const num = (n) => (n < 0 ? `−${-n}` : String(n));

/* ── Términos: { k, c (coeficiente), g (grado 2, 1 o 0) } ─────────────── */
const ROL = { 2: "cuad", 1: "lin", 0: "cte" };
const GRADOS = [2, 1, 0];
const parte = (c, g) => {
  const a = Math.abs(c);
  if (g === 0) return String(a);
  return `${a === 1 ? "" : a}${g === 2 ? "x^2" : "x"}`;
};
const signo = (c, lider) => (c < 0 ? "−" : lider ? "" : "+");
const valor = (ts, x) => ts.reduce((s, t) => s + t.c * x ** t.g, 0);
/* El polinomio en TeX con color por término (para enunciados y filas de prueba). */
export const texPoli = (ts) => ts.map((t, i) => `${i === 0 ? (t.c < 0 ? "-" : "") : t.c < 0 ? " - " : " + "}\\htmlClass{t-${ROL[t.g]}}{${parte(t.c, t.g)}}`).join("");
const T = (k, c, g) => ({ k, c, g });

/*
 * Columnas: dos filas de un polinomio cada una, alineadas por forma (x², x, número).
 *   arriba     términos de la primera fila (o null: solo la fila de abajo)
 *   abajo      términos de la segunda fila, en el orden en que se escribieron
 *   op         "+" o "−" (lo que hay entre las dos)
 *   enColumnas false: en línea, como se escribe; true: cada término en la columna de su forma
 *   volteados  cuántos términos de abajo ya cambiaron de signo (de izquierda a derecha por columna)
 *   sumadas    cuántas columnas ya se sumaron (la fila del resultado aparece columna por columna)
 * Al pasar a columnas, cada término viaja de su sitio en la línea a su columna (FLIP).
 * Al voltear, el «−1» viaja de la izquierda al término y su signo gira (regla 7).
 */
function Columnas({ arriba, abajo, op, enColumnas, volteados = 0, sumadas = 0, titulo, rotuloRes = "Resultado" }) {
  const caja = useRef(null);
  const antes = useRef(null);
  const previo = useRef(enColumnas);
  const vuelo = useRef(null);
  const menosRef = useRef(null);
  /* FLIP de línea a columnas: se mide antes de pintar el cambio. */
  if (previo.current !== enColumnas && caja.current && !antes.current) {
    const pos = {};
    caja.current.querySelectorAll("[data-k]").forEach((el) => { pos[el.dataset.k] = el.getBoundingClientRect(); });
    antes.current = pos;
  }
  useLayoutEffect(() => {
    if (previo.current === enColumnas) return;
    previo.current = enColumnas;
    const a = antes.current; antes.current = null;
    if (!a || !suave()) return;
    caja.current?.querySelectorAll("[data-k]").forEach((el, i) => {
      const r = a[el.dataset.k]; if (!r) return;
      const b = el.getBoundingClientRect();
      el.animate([{ transform: `translate(${r.left - b.left}px, ${r.top - b.top}px)` }, { transform: "translate(0, -14px)", offset: 0.55 }, { transform: "none" }],
        { duration: 1100, delay: i * 60, easing: "ease-in-out", fill: "backwards" });
    });
  }, [enColumnas]);
  /* El −1 vuela desde el signo de la fila hasta el término que acaba de voltearse. */
  const ultVolteo = useRef(volteados);
  useLayoutEffect(() => {
    const n = volteados; const antesN = ultVolteo.current; ultVolteo.current = n;
    if (n <= antesN || !suave() || op !== "−") return;
    const destino = caja.current?.querySelector(`[data-voltea="${n - 1}"]`);
    const origen = menosRef.current; const v = vuelo.current;
    if (!destino || !origen || !v) return;
    const base = caja.current.getBoundingClientRect();
    const o = origen.getBoundingClientRect(); const d = destino.getBoundingClientRect();
    v.animate([
      { transform: `translate(${o.left - base.left}px, ${o.top - base.top}px)`, opacity: 1 },
      { transform: `translate(${d.left - base.left}px, ${d.top - base.top - 22}px)`, opacity: 1, offset: 0.75 },
      { transform: `translate(${d.left - base.left}px, ${d.top - base.top - 10}px)`, opacity: 0 },
    ], { duration: 650, easing: "ease-in-out" });
  }, [volteados, op]);

  const orden = GRADOS.map((g) => abajo.findIndex((t) => t.g === g)).filter((i) => i >= 0);
  const coefAbajo = (t) => {
    const pos = GRADOS.filter((g) => abajo.some((u) => u.g === g)).indexOf(t.g);
    return op === "−" && pos < volteados ? -t.c : t.c;
  };
  const listo = op === "−" && volteados >= orden.length;
  const opVisible = op === "−" ? (listo ? "+" : "−") : "+";
  const suma = GRADOS.map((g) => {
    const ts = [...(arriba || []).filter((t) => t.g === g), ...abajo.filter((t) => t.g === g).map((t) => ({ ...t, c: coefAbajo(t) }))];
    return ts.length ? { g, c: ts.reduce((s, t) => s + t.c, 0) } : null;
  });
  const celda = (t, lider, extra = {}) => (
    <span key={t.k} data-k={t.k} className={`ea5-term t-${ROL[t.g]}`} {...extra}>
      {signo(t.c, lider) && <span className="ea5-signo" key={t.c < 0 ? "m" : "p"}>{signo(t.c, lider)}</span>}
      <M t={parte(t.c, t.g)} />
    </span>
  );

  if (!enColumnas) {
    return (
      <p className="ea-linea ea5-linea" ref={caja} role="img" aria-label={titulo}>
        {arriba && <><span className="ea5-grupo"><span className="ea5-par">(</span>{arriba.map((t, i) => celda(t, i === 0))}<span className="ea5-par">)</span></span><span className="ea5-op">{op}</span></>}
        <span className="ea5-grupo"><span className="ea5-par">(</span>{abajo.map((t, i) => celda(t, i === 0))}<span className="ea5-par">)</span></span>
      </p>
    );
  }
  const filas = arriba ? 3 : 2;
  return (
    <div className="ea5-col" ref={caja} role="img" aria-label={titulo} data-filas={filas}>
      <span className="ea5-cab" aria-hidden="true" />
      {GRADOS.map((g) => <span key={g} className={`ea5-cab t-${ROL[g]}`}>{g === 0 ? "número" : <M t={g === 2 ? "x^2" : "x"} />}</span>)}
      {arriba && (
        <>
          <span className="ea5-izq" />
          {GRADOS.map((g, j) => { const t = arriba.find((u) => u.g === g); return <span key={g} className="ea5-cel">{t && celda(t, j === 0)}</span>; })}
        </>
      )}
      <span className="ea5-izq" ref={menosRef}>
        {(arriba || !listo) && <span className="ea5-op" key={opVisible}>{opVisible}</span>}
      </span>
      {GRADOS.map((g, j) => {
        const t = abajo.find((u) => u.g === g);
        if (!t) return <span key={g} className="ea5-cel" />;
        const pos = GRADOS.filter((h) => abajo.some((u) => u.g === h)).indexOf(g);
        const c = coefAbajo(t);
        return (
          <span key={g} className="ea5-cel">
            {op === "−" && !listo && pos === 0 && <span className="ea5-par">(</span>}
            {celda({ ...t, c }, pos === 0, { "data-voltea": pos, "data-volteado": op === "−" && pos < volteados ? "1" : undefined })}
            {op === "−" && !listo && pos === orden.length - 1 && <span className="ea5-par">)</span>}
          </span>
        );
      })}
      {arriba && sumadas > 0 && (
        <>
          <span className="ea5-raya" aria-hidden="true" />
          <span className="ea5-izq ea5-rot-res">{rotuloRes}</span>
          {suma.map((s, j) => (
            <span key={j} className="ea5-cel ea5-res">
              {s && j < sumadas && (s.c === 0 ? <span className="ea5-cero">0</span> : celda({ k: `r${j}`, ...s }, j === 0))}
            </span>
          ))}
        </>
      )}
      <span className="ea5-vuelo" ref={vuelo} aria-hidden="true">−1 ·</span>
    </div>
  );
}

/* Voltea los signos de abajo uno por uno (para que se vea el −1 llegar a cada término). */
function useVolteo(n) {
  const [k, setK] = useState(0);
  const [corre, setCorre] = useState(false);
  useEffect(() => {
    if (!corre || k >= n) return undefined;
    const t = setTimeout(() => setK((v) => v + 1), k === 0 ? 150 : suave() ? 800 : 60);
    return () => clearTimeout(t);
  }, [corre, k, n]);
  return [k, () => setCorre(true), k >= n];
}
/* Suma las columnas una por una. */
function useSumar(n) {
  const [k, setK] = useState(0);
  const [corre, setCorre] = useState(false);
  useEffect(() => {
    if (!corre || k >= n) return undefined;
    const t = setTimeout(() => setK((v) => v + 1), k === 0 ? 100 : suave() ? 650 : 60);
    return () => clearTimeout(t);
  }, [corre, k, n]);
  return [k, () => setCorre(true), k >= n];
}

/* ── P1 · Sumar: cada término a la columna de su forma ─────────────────── */
const P1_A = [T("a2", 3, 2), T("a1", 2, 1), T("a0", 5, 0)];
const P1_B = [T("b1", 4, 1), T("b0", 1, 0), T("b2", 1, 2)];
function P1Sumar({ listo }) {
  const [col, setCol] = useState(false);
  const [quieto, setQuieto] = useState(false);
  const [sumadas, sumar, todas] = useSumar(3);
  const ponerColumnas = () => { setCol(true); setTimeout(() => setQuieto(true), suave() ? 1300 : 50); };
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={88} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">El costo de la sede norte más el de la sede sur. Cada una escribió su fórmula a su manera.</p>
      </div>
      <div className="pc-pizarra ea5-pizarra" aria-live="polite">
        <span className="pc-rotulo">{col ? "Cada término en la columna de su forma" : "Las dos fórmulas, tal como llegaron"}</span>
        <Columnas arriba={P1_A} abajo={P1_B} op="+" enColumnas={col} sumadas={sumadas}
          titulo={col ? "En columnas: 3x², 2x y 5 arriba; x², 4x y 1 abajo" : "(3x² + 2x + 5) + (4x + 1 + x²)"} rotuloRes="Suma" />
      </div>
      {!col && <button type="button" className="pc-boton pc-boton-chico" onClick={ponerColumnas}>Poner cada término en su columna</button>}
      {quieto && sumadas === 0 && <button type="button" className="pc-boton pc-boton-chico" onClick={sumar}>Sumar columna por columna</button>}
      {todas && (
        <AlaVista>
          <p className="ea-linea ea-junto"><M t={texPoli([T("r2", 4, 2), T("r1", 6, 1), T("r0", 6, 0)])} /></p>
          <Autoexplicacion q={Q("ea5-q1")} onBien={listo} />
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · ¿Cómo queda −(2x² − 3x + 4)? (predice y revela) ─────────────── */
const P2_B = [T("b2", 2, 2), T("b1", -3, 1), T("b0", 4, 0)];
const P2_FILAS = [
  { tex: texPoli([T("", -2, 2), T("", -3, 1), T("", 4, 0)]), ts: [T("", -2, 2), T("", -3, 1), T("", 4, 0)] },
  { tex: texPoli([T("", -2, 2), T("", 3, 1), T("", -4, 0)]), ts: [T("", -2, 2), T("", 3, 1), T("", -4, 0)] },
  { tex: texPoli([T("", -2, 2), T("", -3, 1), T("", -4, 0)]), ts: [T("", -2, 2), T("", -3, 1), T("", -4, 0)] },
];
function P2Menos({ listo }) {
  const q = Q("ea5-q2");
  const [op, setOp] = useState(null);
  const [volteados, voltear, volteado] = useVolteo(3);
  const [x, setX] = useState(1);
  const [vistos, setVistos] = useState(() => new Set([1]));
  const ya = volteado && vistos.size >= 3;
  useEffect(() => { if (op) { const t = setTimeout(voltear, suave() ? 900 : 50); return () => clearTimeout(t); } return undefined; }, [op]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (ya) listo(); }, [ya]); // eslint-disable-line react-hooks/exhaustive-deps
  const base = -valor(P2_B, x);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={setOp} />
      {op && (
        <AlaVista>
          <div className="pc-pizarra ea5-pizarra" aria-live="polite">
            <span className="pc-rotulo">{volteado ? "El −1 llegó a los tres términos" : "El menos de afuera es un −1 que multiplica"}</span>
            <Columnas abajo={P2_B} op="−" enColumnas volteados={volteados} titulo={volteado ? "Queda −2x² + 3x − 4" : "−(2x² − 3x + 4)"} />
          </div>
          {volteado && (
            <AlaVista>
              <div className="pc-pizarra ea-prueba ea5-prueba" aria-live="polite">
                <span className="pc-rotulo">Prueba con <span className="ea-simb"><M t={`x = ${num(x)}`} /></span></span>
                <div className="ea-prueba-fila" data-base="1"><span><M t={`-(${texPoli(P2_B)})`} /></span><strong>{num(base)}</strong></div>
                {P2_FILAS.map((f) => {
                  const v = valor(f.ts, x);
                  return (
                    <div key={f.tex} className="ea-prueba-fila" data-igual={v === base ? "1" : "0"}>
                      <span><M t={f.tex} /></span><strong>{num(v)}</strong>
                      <small>{v === base ? "coincide" : "✗ distinto"}</small>
                    </div>
                  );
                })}
              </div>
              <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={-2} max={3} formato={num} onCambio={(v) => { setX(v); setVistos((s) => new Set(s).add(v)); }} />
              {!ya && <p className="pc-texto-2">Cambia <M t="x" /> con los botones: ¿cuál coincide siempre?</p>}
              {ya && <AlaVista><p className="pc-porque">Restar es <strong>sumar el opuesto</strong>. El menos de afuera es un −1: por la distributiva multiplica a <strong>cada</strong> término, y cada signo cambia. <span className="nr-sin-corte"><M t="-(a + b) = -a - b" /></span>.</p></AlaVista>}
            </AlaVista>
          )}
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Ejemplo completo: (7x² + 4x − 2) − (3x² − 5x + 6) ──────────── */
const P3_A = [T("a2", 7, 2), T("a1", 4, 1), T("a0", -2, 0)];
const P3_B = [T("b2", 3, 2), T("b1", -5, 1), T("b0", 6, 0)];
function P3Ejemplo({ listo }) {
  const [volteados, voltear, volteado] = useVolteo(3);
  const [entendio, setEntendio] = useState(false);
  const [sumadas, sumar, todas] = useSumar(3);
  useEffect(() => { if (todas) listo(); }, [todas]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto">Teo resta las fórmulas de dos sedes: <span className="nr-sin-corte"><M t={`(${texPoli(P3_A)})`} /></span> <M t="-" /> <span className="nr-sin-corte"><M t={`(${texPoli(P3_B)})`} /></span>.</p>
      <div className="pc-pizarra ea5-pizarra" aria-live="polite">
        <span className="pc-rotulo">{todas ? "Resuelto" : volteado ? "Paso 2 · sumar cada columna" : "Paso 1 · el menos llega a cada término"}</span>
        <Columnas arriba={P3_A} abajo={P3_B} op="−" enColumnas volteados={volteados} sumadas={sumadas} rotuloRes="Resta"
          titulo={todas ? "Resultado: 4x² + 9x − 8" : volteado ? "Abajo quedó −3x² + 5x − 6" : "Arriba 7x² + 4x − 2; abajo, menos (3x² − 5x + 6)"} />
      </div>
      {volteados === 0 && <button type="button" className="pc-boton pc-boton-chico" onClick={voltear}>Cambiar los signos de abajo</button>}
      {volteado && (
        <AlaVista>
          <Autoexplicacion q={Q("ea5-q3")} onBien={() => setTimeout(() => setEntendio(true), 900)} />
        </AlaVista>
      )}
      {entendio && sumadas === 0 && <AlaVista><button type="button" className="pc-boton pc-boton-chico" onClick={sumar}>Sumar columna por columna</button></AlaVista>}
      {todas && (
        <AlaVista>
          <p className="ea-linea ea-junto"><M t={texPoli([T("", 4, 2), T("", 9, 1), T("", -8, 0)])} /></p>
          <p className="pc-porque">Después del paso 1, la resta es una suma: la del opuesto. Por eso el paso 2 es igual que en la suma.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · Falta el último paso: (5x² − x + 3) − (x² + 2x − 7) ─────────── */
const P4_A = [T("a2", 5, 2), T("a1", -1, 1), T("a0", 3, 0)];
const P4_B = [T("b2", 1, 2), T("b1", 2, 1), T("b0", -7, 0)];
const P4_RES = {
  respuesta: "4x^2-3x+10", pideFactorizada: false,
  sinOperar: "x\\^2.*x\\^2|x(?!\\^).*x(?!\\^)|\\(",
  mensajeSinOperar: "Es equivalente, pero aún quedan columnas por juntar: deja un solo término de cada forma.",
  alAcertar: "Eso: 5 − 1 = 4, −1 − 2 = −3 y 3 + 7 = 10. Queda 4x² − 3x + 10.",
  errores: [
    { expresion: "4x^2+x-4", codigo: "E-A5", mensaje: "Así se usó −x², +2x y −7: solo cambió el primero. Usa la fila de abajo tal como quedó: −x², −2x, +7." },
    { expresion: "4x^2-3x-4", codigo: "E-A5b", mensaje: "El número de abajo ya es +7: 3 + 7 = 10, no 3 − 7." },
    { expresion: "4x^2+x+10", codigo: "E-A5c", mensaje: "En la columna de x: −x − 2x. Ya debes 1 y debes 2 más: −3x." },
    { expresion: "6x^2-3x+10", codigo: "E-A5d", mensaje: "El x² de abajo ya es −x²: 5x² − x² = 4x²." },
  ],
};
function P4Falta({ listo }) {
  return (
    <>
      <p className="pc-texto">Otra resta: <span className="nr-sin-corte"><M t={`(${texPoli(P4_A)})`} /></span> <M t="-" /> <span className="nr-sin-corte"><M t={`(${texPoli(P4_B)})`} /></span>.</p>
      <div className="pc-pizarra ea5-pizarra">
        <span className="pc-rotulo">Paso 1 hecho · falta el paso 2</span>
        <Columnas arriba={P4_A} abajo={P4_B} op="−" enColumnas volteados={3} titulo="Arriba 5x² − x + 3; abajo, con los signos ya cambiados, −x² − 2x + 7" />
      </div>
      <EntradaMate q={Q("ea5-q4")} datos={false} etiqueta="El resultado de la resta" ejercicio={P4_RES} onBien={listo} />
    </>
  );
}

/* ── P5 · Tú solo: (2x² + 6x − 1) − (4x² − 3x − 5) + la ficha ─────────── */
const P5_A = [T("a2", 2, 2), T("a1", 6, 1), T("a0", -1, 0)];
const P5_B = [T("b2", 4, 2), T("b1", -3, 1), T("b0", -5, 0)];
const P5_RES = {
  respuesta: "-2x^2+9x+4", pideFactorizada: false,
  sinOperar: "x\\^2.*x\\^2|x(?!\\^).*x(?!\\^)|\\(",
  mensajeSinOperar: "Es equivalente, pero aún quedan semejantes por juntar: deja un solo término de cada forma.",
  alAcertar: "Eso: abajo queda −4x² + 3x + 5. Luego 2 − 4 = −2, 6 + 3 = 9 y −1 + 5 = 4.",
  errores: [
    { expresion: "-2x^2+3x-6", codigo: "E-A5", mensaje: "Solo cambió el primer término. El menos cambia los tres: −⁠(⁠−⁠3⁠x⁠) = +3x y −⁠(⁠−⁠5⁠) = +5." },
    { expresion: "-2x^2+9x-6", codigo: "E-A5b", mensaje: "Falta el número: −⁠(⁠−⁠5⁠) = +5, así que −1 + 5 = 4." },
    { expresion: "-2x^2+3x+4", codigo: "E-A5c", mensaje: "Falta la x: −⁠(⁠−⁠3⁠x⁠) = +3x, así que 6x + 3x = 9x." },
    { expresion: "6x^2+9x+4", codigo: "E-A5d", mensaje: "El 4x² también cambia de signo: 2x² − 4x² = −2x²." },
    { expresion: "2x^2-9x-4", codigo: "E-A5e", mensaje: "Así se restó al revés: es la primera menos la segunda, no la segunda menos la primera." },
  ],
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea5-pizarra">
        <span className="pc-rotulo">Tú solo · los dos pasos</span>
        <Columnas arriba={P5_A} abajo={P5_B} op="−" enColumnas volteados={0} titulo="Arriba 2x² + 6x − 1; abajo, menos (4x² − 3x − 5)" />
      </div>
      <EntradaMate q={Q("ea5-q5")} datos={false} etiqueta="El resultado de la resta" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Suma y resta de polinomios" boton="Ver la ficha: suma y resta de polinomios"
            definicion={<>Para <strong>sumar</strong> polinomios se combinan los términos semejantes. Para <strong>restar</strong>, se cambia el signo de <strong>cada</strong> término del polinomio que se resta y luego se suma: <span className="nr-sin-corte"><M t="-(a + b) = -a - b" /></span>.</>}
            ejemplos={[
              { tex: "(x^2 + 3x) + (2x^2 - x)", nota: "Da 3x² + 2x: se suma cada columna, 1 + 2 = 3 y 3 − 1 = 2." },
              { tex: "-(x^2 - 4x + 1)", nota: "Da −x² + 4x − 1: cambian los tres signos." },
              { tex: "(3x - 2) - (x - 5)", nota: "Da 2x + 3: −(x − 5) = −x + 5; luego 3 − 1 = 2 y −2 + 5 = 3." },
            ]}
            contraejemplos={[
              { tex: "-(x^2 - 4x + 1)", nota: "No da −x² − 4x + 1: así solo cambió el primero." },
              { tex: "(3x - 2) - (x - 5)", nota: "No da 2x − 7: −⁠(⁠−⁠5⁠) es +5, no −5." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A5 = {
  id: "pc-ea-a05-suma-resta",
  etiqueta: "precalculo/suma-resta-polinomios",
  titulo: "Suma y resta de polinomios",
  pantallas: [
    { C: P1Sumar, titulo: "Sumar: cada término a su columna" },
    { C: P2Menos, titulo: "¿Qué hace el menos de afuera?" },
    { C: P3Ejemplo, titulo: "Una resta, paso a paso" },
    { C: P4Falta, titulo: "Te falta el último paso" },
    { C: P5Solo, titulo: "Ahora restas tú" },
  ],
};

export default function A5SumaResta(props) {
  return <Aprender rotulo="Expresiones algebraicas · A5" titulo={A5.titulo} etiqueta={A5.etiqueta} pantallas={A5.pantallas} {...props} />;
}
