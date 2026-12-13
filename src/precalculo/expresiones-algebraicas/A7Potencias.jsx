import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { Cadena, PrediccionTex, ROTULO_FASE, pot, useFases, useViaje } from "./A6Exponentes.jsx";
import "../numeros-reales/numeros-reales.css";
import "./expresiones-algebraicas.css";

/*
 * A7 · Potencia de una potencia, de un producto y de un cociente
 *   concepto: precalculo/leyes-exponentes   id: pc-ea-a07-potencia-potencia
 * Plan: temas/precalculo/expresiones-algebraicas/plan.md (A7). Subtema: leyes-exponentes (sesión 8).
 * Bases: A6 (producto de igual base: se cuentan factores) y T1 N3 (precalculo/potencias-y-raices).
 * Idea: el exponente de afuera dice CUÁNTAS COPIAS hay de lo de adentro. Por eso (xᵐ)ⁿ = xᵐⁿ
 *   (n copias de m factores) y (ab)ⁿ = aⁿbⁿ, (a/b)ⁿ = aⁿ/bⁿ (cada copia trae todos sus factores).
 * Lo que confunde (plan): (x²)³ = x⁵ (sumar en vez de multiplicar) y (2x)³ = 2x³ (E-A8, el exponente
 *   solo al último factor).
 * Formato (plan): EJEMPLO RESUELTO desplegando factores, con el mismo despliegue de A6 (Cadena).
 *   P1 predice y revela (problema antes): (x³)² → las dos copias x³ · x³ se despliegan, se juntan, se
 *      cuentan y se pliegan en x⁶; prueba con x = 2 contra x⁵ y x⁹.
 *   P2 simulador: (xᵐ)ⁿ con dos contadores; n copias de m factores con su corchete; tarea (armar (x²)⁴) y
 *      autoexplicación: ¿x⁶ u 8 factores?
 *   P3 predice y revela de E-A8: (3x)² (3x², 6x² o 9x²): las dos copias se despliegan en 3 · x · 3 · x y los
 *      números viajan juntos: 3 · 3 · x · x = 3² · x² = 9x²; prueba con x = 2.
 *   P4 ejemplo resuelto del cociente: (x/2)³, tres copias de la fracción; las x suben y los 2 bajan a una sola
 *      fracción: x³/2³ = x³/8; autoexplicación del porqué.
 *   P5 solo: (2x³)² escrito por el estudiante (las dos leyes a la vez) + la ficha.
 * Colores (plan §6 + decisión de A7): base = cian, exponente que cuenta factores = rosa, coeficiente = ámbar
 *   y el exponente DE AFUERA (cuenta copias) = violeta. Máximo 4 por pantalla.
 * Mascota: Teo (P1), como en A6. Sin metáfora: las copias SON la definición de potencia (N3).
 * Números distintos de los Hacer de Gen (h07: (x²)³, (2x)³) y de A6.
 * Respaldo: problema antes de la explicación (Kapur, 2008); refutación de la intuición (Kowalski y Taylor,
 *   2009); ejemplo resuelto (Sweller y Cooper, 1985) con autoexplicación (Aleven y Koedinger, 2002);
 *   representaciones múltiples con el mismo color (Ainsworth, 2006; Mayer, 2009); movimiento continuo
 *   (regla 7, criterio).
 * Fidelidad: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.2, leyes de exponentes 3, 4 y 5:
 *   (aᵐ)ⁿ = aᵐⁿ, (ab)ⁿ = aⁿbⁿ, (a/b)ⁿ = aⁿ/bⁿ (b ≠ 0); sílabo FIGO201I, sesión 8.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
/* La pizarra crece en cada fase: se trae a la vista para que lo nuevo no quede bajo la barra fija (verificador). */
function useSigue(ref, fase) {
  useEffect(() => {
    if (!fase || !ref.current) return undefined;
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 950);
    return () => clearTimeout(t);
  }, [fase]); // eslint-disable-line react-hooks/exhaustive-deps
}
const X = "\\htmlClass{t-lin}{x}";
const cte = (c) => `\\htmlClass{t-cte}{${c}}`;
const fuera = (n) => `\\htmlClass{t-cuad}{${n}}`;
/* (base^m)^n con el exponente de afuera en violeta. */
const potPot = (m, n, b = "x") => `\\left(${pot(b, m)}\\right)^{${fuera(n)}}`;
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sup = (n) => String(n).split("").map((d) => SUP[+d]).join("");

/* ── P1 · (x³)² (predice y revela, problema antes) ─────────────────────── */
const P1_FILAS = [
  { tex: pot("x", 5), v: 32 },
  { tex: pot("x", 6), v: 64 },
  { tex: pot("x", 9), v: 512 },
];
function P1Copias({ listo }) {
  const q = Q("ea7-q1");
  const [op, setOp] = useState(null);
  const [paso, setPaso] = useState(0); /* 0 nada · 1 las copias · 2.. fases de la cadena */
  const [fase, correr, plegada] = useFases(4);
  useEffect(() => { if (!op) return undefined; const t = setTimeout(() => setPaso(1), suave() ? 600 : 40); return () => clearTimeout(t); }, [op]);
  useEffect(() => { if (paso !== 1) return undefined; const t = setTimeout(correr, suave() ? 1500 : 60); return () => clearTimeout(t); }, [paso]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (plegada) { const t = setTimeout(listo, 1600); return () => clearTimeout(t); } return undefined; }, [plegada]); // eslint-disable-line react-hooks/exhaustive-deps
  const pizarra = useRef(null);
  useSigue(pizarra, paso >= 1 ? fase + 1 : 0);
  const rotulo = fase === 0 ? <>El <M t={fuera(2)} /> de afuera: <M t={pot("x", 3)} /> dos veces</> : ROTULO_FASE[fase];
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={80} animo="tranquila" titulo="Teo, el zorro que lleva las cuentas de la oficina" />
        <p className="pc-globo">Aún no lo vimos: predice.</p>
      </div>
      <Enunciado q={q} datos={false} />
      <PrediccionTex q={q} tex={[pot("x", 5), pot("x", 6), pot("x", 9)]} onElegir={setOp} />
      {paso >= 1 && (
        <AlaVista>
          <div className="pc-pizarra ea6-pizarra ea7-sigue" ref={pizarra} aria-live="polite">
            <span className="pc-rotulo">{rotulo}</span>
            <p className="ea-linea ea7-origen"><M t={potPot(3, 2)} /></p>
            <Cadena grupos={[3, 3]} fase={fase} titulo={plegada ? "(x³)² son dos copias de x³: 6 factores x, x⁶" : "(x³)² escrito como x³ · x³"} />
          </div>
          {plegada && (
            <AlaVista>
              <div className="pc-pizarra ea-prueba ea6-prueba" aria-live="polite">
                <span className="pc-rotulo">Prueba con <span className="ea-simb"><M t="x = 2" /></span></span>
                <div className="ea-prueba-fila" data-base="1"><span><M t={potPot(3, 2)} /></span><strong><M t="8^2 = 64" /></strong></div>
                {P1_FILAS.map((fl) => (
                  <div key={fl.tex} className="ea-prueba-fila" data-igual={fl.v === 64 ? "1" : "0"}>
                    <span><M t={fl.tex} /></span><strong>{fl.v}</strong>
                    <small>{fl.v === 64 ? "coincide" : "✗ distinto"}</small>
                  </div>
                ))}
              </div>
              <p className="pc-porque">Son <M t={fuera(2)} /> copias de <M t={`\\htmlClass{t-fac}{3}`} /> factores: 3 · 2 = 6. Por eso, en una <strong>potencia de una potencia</strong>, <strong>se multiplican los exponentes</strong>.</p>
            </AlaVista>
          )}
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Simulador (xᵐ)ⁿ: n copias de m factores ─────────────────────── */
function Copias({ m, n, mostrar, titulo }) {
  let cuenta = 0;
  return (
    <div className="ea6-cadena ea7-copias" role="img" aria-label={titulo}>
      <p className="ea6-fila ea6-factores">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className="ea6-grupo ea7-copia" style={{ animationDelay: `${i * 90}ms` }}>
            <span className="ea6-grupo-fila">
              {Array.from({ length: m }, (_, j) => {
                cuenta += 1;
                return (
                  <span key={j} className="ea6-factor">
                    {j > 0 && <span className="ea6-punto" aria-hidden="true">·</span>}
                    <span className="ea6-base"><M t={X} /></span>
                    <small className="ea6-n t-fac">{cuenta}</small>
                    {j === m - 1 && i < n - 1 && <span className="ea6-punto ea7-punto-fin" aria-hidden="true">·</span>}
                  </span>
                );
              })}
            </span>
            <span className="ea6-corchete ea7-corchete" aria-hidden="true"><M t={pot("x", m)} /></span>
          </span>
        ))}
      </p>
      {mostrar && (
        <p className="ea6-res" aria-live="polite">
          <M t={`= ${pot("x", m * n)}`} />
          <small>{n} copias de {m} factores: {m} · {n} = {m * n}</small>
        </p>
      )}
    </div>
  );
}
function P2Simulador({ listo }) {
  const [m, setM] = useState(3);
  const [n, setN] = useState(2);
  const [armo, setArmo] = useState(false);
  const [respondio, setRespondio] = useState(false);
  useEffect(() => { if (m === 2 && n === 4) setArmo(true); }, [m, n]);
  return (
    <>
      <p className="pc-texto">El exponente de afuera dice cuántas copias hay. Cambia los dos y mira la fila.</p>
      <div className="pc-pizarra ea6-pizarra" aria-live="polite">
        <span className="pc-rotulo"><span className="ea-simb ea7-simb"><M t={potPot(m, n)} /></span></span>
        <Copias key={`${m}-${n}`} m={m} n={n} mostrar={respondio} titulo={`(x${sup(m)})${sup(n)}: ${n} copias de x${sup(m)}, ${m * n} factores x`} />
      </div>
      <div className="ea6-controles">
        <Stepper nombre="el exponente de adentro" etiqueta={<>Exponente de adentro</>} valor={m} min={1} max={4} onCambio={setM} />
        <Stepper nombre="el exponente de afuera" etiqueta={<>Exponente de afuera (copias)</>} valor={n} min={1} max={4} onCambio={setN} />
      </div>
      {!armo && <p className="pc-texto-2">Tarea: arma con los botones <M t={potPot(2, 4)} />.</p>}
      {armo && (
        <AlaVista bloque="end">
          <p className="pc-texto-2">Ya está armado. Cuenta los factores de la fila.</p>
          <Autoexplicacion pregunta={Q("ea7-q2").pregunta} opciones={Q("ea7-q2").opciones} onBien={() => { setRespondio(true); listo(); }} />
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · (3x)² (predice y revela de E-A8) ─────────────────────────────── */
/*
 * Fases: 0 (3x)² · 1 las copias (3x) · (3x) · 2 desplegadas 3 · x · 3 · x · 3 los números viajan juntos
 * 3 · 3 · x · x · 4 se pliegan: 3² · x² = 9x².
 */
function Producto({ fase, titulo }) {
  const caja = useRef(null);
  useViaje(caja, Math.min(fase, 3));
  const fac = (k, t, desde) => <span key={k} className="ea7-f" data-k={k} data-desde={desde}><M t={t} /></span>;
  const punto = (k) => <span key={k} className="ea6-punto" aria-hidden="true">·</span>;
  let fila;
  if (fase === 0) fila = [<span key="P" className="ea6-pot" data-k="P"><M t={`(${cte(3)}${X})^{${fuera(2)}}`} /></span>];
  else if (fase === 1) fila = [fac("p0", `(${cte(3)}${X})`, "P"), punto("d0"), fac("p1", `(${cte(3)}${X})`, "P")];
  else if (fase === 2) fila = [fac("n0", cte(3), "p0"), punto("d0"), fac("x0", X, "p0"), punto("d1"), fac("n1", cte(3), "p1"), punto("d2"), fac("x1", X, "p1")];
  else fila = [fac("n0", cte(3)), punto("d0"), fac("n1", cte(3)), punto("d1"), fac("x0", X), punto("d2"), fac("x1", X)];
  return (
    <div className="ea6-cadena" ref={caja} role="img" aria-label={titulo}>
      <p className="ea6-fila ea7-producto" data-fase={fase}>{fila}</p>
      {fase >= 3 && (
        <p className="ea7-llaves" aria-hidden="true"><span className="t-cte">dos 3</span><span className="t-lin">dos x</span></p>
      )}
      {fase >= 4 && (
        <p className="ea6-res" aria-live="polite">
          <M t={`= ${cte(3)}^{\\htmlClass{t-fac}{2}} \\cdot ${pot("x", 2)} = ${cte(9)}${pot("x", 2)}`} />
          <small>el 2 de afuera llega al 3 y a la x</small>
        </p>
      )}
    </div>
  );
}
const ROTULO_P3 = ["El producto al cuadrado", "Dos copias de 3x", "Cada copia se despliega en sus factores", "Los números se juntan y las x se juntan", "Se vuelven a plegar"];
const P3_FILAS = [
  { tex: `${cte(3)}${pot("x", 2)}`, v: 12 },
  { tex: `${cte(6)}${pot("x", 2)}`, v: 24 },
  { tex: `${cte(9)}${pot("x", 2)}`, v: 36 },
];
function P3Producto({ listo }) {
  const q = Q("ea7-q3");
  const [op, setOp] = useState(null);
  const [fase, correr, plegada] = useFases(4, { pausa: 1500 });
  const pizarra = useRef(null);
  useSigue(pizarra, fase);
  useEffect(() => { if (op) { const t = setTimeout(correr, suave() ? 700 : 50); return () => clearTimeout(t); } return undefined; }, [op]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (plegada) { const t = setTimeout(listo, 1600); return () => clearTimeout(t); } return undefined; }, [plegada]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionTex q={q} tex={P3_FILAS.map((f) => f.tex)} onElegir={setOp} />
      {op && (
        <AlaVista>
          <div className="pc-pizarra ea6-pizarra ea7-sigue" ref={pizarra} aria-live="polite">
            <span className="pc-rotulo">{ROTULO_P3[fase]}</span>
            <Producto fase={fase} titulo={plegada ? "(3x)² = 3 · 3 · x · x = 9x²" : "(3x)² desplegado en factores"} />
          </div>
          {plegada && (
            <AlaVista>
              <div className="pc-pizarra ea-prueba ea6-prueba">
                <span className="pc-rotulo">Prueba con <span className="ea-simb"><M t="x = 2" /></span></span>
                <div className="ea-prueba-fila" data-base="1"><span><M t={`(${cte(3)}${X})^{${fuera(2)}}`} /></span><strong><M t="6^2 = 36" /></strong></div>
                {P3_FILAS.map((fl) => (
                  <div key={fl.tex} className="ea-prueba-fila" data-igual={fl.v === 36 ? "1" : "0"}>
                    <span><M t={fl.tex} /></span><strong>{fl.v}</strong>
                    <small>{fl.v === 36 ? "coincide" : "✗ distinto"}</small>
                  </div>
                ))}
              </div>
              <p className="pc-porque">Cada copia de 3x trae su 3 y su x. Por eso, en la <strong>potencia de un producto</strong>, el exponente <strong>llega a cada factor</strong>: <span className="nr-sin-corte"><M t={`(ab)^n = a^n b^n`} /></span>.</p>
            </AlaVista>
          )}
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · (x/2)³ (ejemplo resuelto del cociente) ───────────────────────── */
/* Fases: 0 (x/2)³ · 1 tres copias de x/2 · 2 una fracción: las x arriba, los 2 abajo · 3 x³/8. */
function Fraccion({ fase, titulo }) {
  const caja = useRef(null);
  useViaje(caja, Math.min(fase, 2));
  const arriba = (i, desde) => <span key={`t${i}`} className="ea7-f" data-k={`t${i}`} data-desde={desde}><M t={X} /></span>;
  const abajo = (i, desde) => <span key={`b${i}`} className="ea7-f" data-k={`b${i}`} data-desde={desde}><M t={cte(2)} /></span>;
  const punto = (k) => <span key={k} className="ea6-punto" aria-hidden="true">·</span>;
  let cuerpo;
  if (fase === 0) {
    cuerpo = <span className="ea6-pot" data-k="P"><M t={`\\left(\\dfrac{${X}}{${cte(2)}}\\right)^{${fuera(3)}}`} /></span>;
  } else if (fase === 1) {
    cuerpo = [0, 1, 2].map((i) => (
      <span key={i} className="ea7-copia-frac">
        {i > 0 && <span className="ea6-punto ea7-punto-frac" aria-hidden="true">·</span>}
        <span className="ea7-frac">{arriba(i, "P")}<span className="ea7-raya-chica" aria-hidden="true" />{abajo(i, "P")}</span>
      </span>
    ));
  } else {
    cuerpo = (
      <span className="ea7-frac ea7-frac-grande">
        <span className="ea7-frac-fila">{[0, 1, 2].flatMap((i) => (i ? [punto(`pt${i}`), arriba(i)] : [arriba(i)]))}</span>
        <span className="ea7-raya-chica" aria-hidden="true" />
        <span className="ea7-frac-fila">{[0, 1, 2].flatMap((i) => (i ? [punto(`pb${i}`), abajo(i)] : [abajo(i)]))}</span>
      </span>
    );
  }
  return (
    <div className="ea6-cadena" ref={caja} role="img" aria-label={titulo}>
      <p className="ea6-fila ea7-cociente">{cuerpo}</p>
    </div>
  );
}
const ROTULO_P4 = ["Una fracción al cubo", "Tres copias de la fracción", "Las x arriba, los 2 abajo"];
function P4Cociente({ listo }) {
  const [fase, setFase] = useState(0);
  const [corre, setCorre] = useState(false);
  const [entendio, setEntendio] = useState(false);
  useEffect(() => {
    if (!corre || fase >= 2) return undefined;
    const t = setTimeout(() => setFase((f) => f + 1), fase === 0 ? 150 : suave() ? 1600 : 60);
    return () => clearTimeout(t);
  }, [corre, fase]);
  useEffect(() => { if (entendio) listo(); }, [entendio]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <p className="pc-texto">Ahora un cociente: <span className="nr-sin-corte"><M t={`\\left(\\dfrac{${X}}{${cte(2)}}\\right)^{${fuera(3)}}`} /></span>. Se despliega igual que el producto.</p>
      <div className="pc-pizarra ea6-pizarra" aria-live="polite">
        <span className="pc-rotulo">{ROTULO_P4[fase]}</span>
        <Fraccion fase={fase} titulo={fase >= 2 ? "(x/2)³ = (x · x · x) / (2 · 2 · 2)" : "(x/2)³"} />
      </div>
      {!corre && <button type="button" className="pc-boton pc-boton-chico" onClick={() => setCorre(true)}>Desplegar las copias</button>}
      {fase >= 2 && (
        <AlaVista>
          <Autoexplicacion q={Q("ea7-q4")} onBien={() => setTimeout(() => setEntendio(true), 700)} />
        </AlaVista>
      )}
      {entendio && (
        <AlaVista>
          <p className="ea-linea ea-junto"><M t={`\\left(\\dfrac{${X}}{${cte(2)}}\\right)^{${fuera(3)}} = \\dfrac{${pot("x", 3)}}{${cte(2)}^{\\htmlClass{t-fac}{3}}} = \\dfrac{${pot("x", 3)}}{${cte(8)}}`} /></p>
          <p className="pc-porque">El exponente llega <strong>arriba y abajo</strong>: <span className="nr-sin-corte"><M t="\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}" /></span>, con <M t="b \ne 0" />.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P5 · Tú solo: (2x³)² + la ficha ───────────────────────────────────── */
const P5_RES = {
  respuesta: "4x^6", pideFactorizada: false,
  sinOperar: "\\*|/|\\(|x.*x|\\d\\^",
  mensajeSinOperar: "Es equivalente, pero aún quedan operaciones: deja un número por una sola potencia de x.",
  alAcertar: "Eso: el 2 de afuera llega a los dos factores. 2² = 4 y (x³)² = x⁶ (3 · 2 = 6).",
  errores: [
    { expresion: "2x^6", codigo: "E-A8", mensaje: "La x quedó bien, pero el 2 también va al cuadrado: cada copia trae su 2, y 2 · 2 = 4." },
    { expresion: "4x^5", codigo: "E-A7b", mensaje: "El 4 va bien, pero en (x³)² hay 2 copias de 3 factores: 3 · 2 = 6, no 3 + 2." },
    { expresion: "2x^5", codigo: "E-A7c", mensaje: "Revisa las dos partes: el 2 también va al cuadrado (4) y en (x³)² se multiplica, 3 · 2 = 6." },
    { expresion: "4x^9", codigo: "E-A7d", mensaje: "Ese 9 es 3², pero el exponente de afuera cuenta copias: 2 copias de 3 factores son 6." },
    { expresion: "2x^9", codigo: "E-A7e", mensaje: "El 2 también va al cuadrado (4), y 2 copias de x³ son 6 factores, no 9." },
  ],
};
function P5Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ea6-pizarra">
        <span className="pc-rotulo">Tú solo · las dos leyes</span>
        <p className="ea-linea ea-grande"><M t={`(${cte(2)}${pot("x", 3)})^{${fuera(2)}}`} /></p>
      </div>
      <EntradaMate q={Q("ea7-q5")} datos={false} etiqueta="Un número por una potencia de x" placeholder="Ej.: 5x^2" ejercicio={P5_RES} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Potencia de una potencia, de un producto y de un cociente" boton="Ver la ficha: potencia de una potencia, de un producto y de un cociente"
            definicion={<>Con exponentes enteros positivos: <span className="nr-sin-corte"><M t="(a^m)^n = a^{mn}" /></span>, <span className="nr-sin-corte"><M t="(ab)^n = a^n b^n" /></span> y <span className="nr-sin-corte"><M t="\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}" /></span> (<M t="b \ne 0" />). El exponente de afuera cuenta copias.</>}
            ejemplos={[
              { tex: "(x^4)^3 = x^{12}", nota: "3 copias de 4 factores: 4 · 3 = 12." },
              { tex: "(5x)^2 = 25x^2", nota: "Cada copia trae su 5 y su x." },
              { tex: "\\left(\\dfrac{x}{3}\\right)^2 = \\dfrac{x^2}{9}", nota: "El 3 de abajo también va al cuadrado." },
            ]}
            contraejemplos={[
              { tex: "(x^4)^3", nota: "No da x⁷: los exponentes se multiplican, no se suman." },
              { tex: "(5x)^2", nota: "No da 5x²: el 5 también va al cuadrado." },
              { tex: "\\left(\\dfrac{x}{3}\\right)^2", nota: "No da x²/3: el exponente llega arriba y abajo." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const A7 = {
  id: "pc-ea-a07-potencia-potencia",
  etiqueta: "precalculo/leyes-exponentes",
  titulo: "Potencia de una potencia, de un producto y de un cociente",
  pantallas: [
    { C: P1Copias, titulo: "¿Cuánto da (x³)²?" },
    { C: P2Simulador, titulo: "Copias de copias" },
    { C: P3Producto, titulo: "¿Y si adentro hay un producto?" },
    { C: P4Cociente, titulo: "Una fracción elevada" },
    { C: P5Solo, titulo: "Ahora simplificas tú" },
  ],
};

export default function A7Potencias(props) {
  return <Aprender rotulo="Expresiones algebraicas · A7" titulo={A7.titulo} etiqueta={A7.etiqueta} pantallas={A7.pantallas} {...props} />;
}
