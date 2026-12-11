import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import { decimal, decimalTex, decimalTexto } from "../comun/algebra.js";
import { Autoexplicacion, EntradaMate, Enunciado, Ficha, M, Q, Stepper, TECLAS_FRAC } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import "./numeros-reales.css";

/*
 * N8 · Números racionales   concepto: precalculo/racionales   id: pc-nre-a08-racionales
 * Plan: temas/precalculo/numeros-reales/plan.md (N8). Subtema: racionales. Bases: N7 (precalculo/mcd-mcm).
 * Ideas: a/b con b ≠ 0 es una división; fracciones equivalentes; simplificar con el M. C. D.;
 * decimal finito o periódico.
 * Lo que confunde (plan): 1/4 > 1/3 «porque 4 > 3»; 0,333… no es una fracción; dividir entre 0.
 * Formato (plan): SIMULADOR barra y recta — mueves numerador y denominador y ves el punto en la recta
 * y su decimal —, con dos PREDICE Y REVELA (el denominador mayor; el decimal sin fin) y el EJEMPLO
 * RESUELTO QUE SE RETIRA para simplificar: 18/24 completo → 20/30 con el paso tuyo → 16/40 solo.
 * Concreto (torta, fondo de viajes) → dibujo (barra partida y recta) → símbolos (a/b = a ÷ b = 0,75).
 * Mismo color por término (plan §6): numerador cian (.t-lin), denominador ámbar (.t-cte): las partes
 * pintadas son cian y las rayas que parten la barra, ámbar; el divisor común al simplificar, rosa
 * (.t-fac), como en N5–N7.
 * El porqué, a la vista: más partes → partes más pequeñas; partir cada parte en k multiplica arriba y
 * abajo por k y el punto no se mueve; los residuos de a ÷ b son 0…b−1, así que el decimal termina o
 * se repite; dividir entre el M. C. D. deja la fracción irreducible de una vez.
 * Números distintos de los del Hacer h07 de Gen (1/4–1/3, 3/4–2/3, 3/6, 0,333…, 5/8–3/5, 1/2 = 4/8,
 * 2/3 = 8/12) para no adelantar sus respuestas; misma historia de la oficina de cooperación.
 * Respaldo: predecir y ver refutada la intuición (Kowalski y Taylor, 2009); representaciones múltiples
 * enlazadas, barra y recta (Ainsworth, 2006; Siegler y otros, 2011: la recta numérica como eje de las
 * fracciones); efecto del ejemplo resuelto y su retirada (Sweller y Cooper, 1985; Renkl y Atkinson,
 * 2003); autoexplicación (Chi y otros, 1994). Fidelidad: Gobran, Álgebra elemental (sílabo FIGO201I),
 * números racionales.
 */

const T = (n, d, g = "dfrac") => `\\${g}{\\htmlClass{t-lin}{${n}}}{\\htmlClass{t-cte}{${d}}}`;
const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;

/* ── La barra y la recta (el dibujo que se repite en todo el Aprender) ── */
/*
 * Tira: U = max(1, ⌈n/d⌉) enteros, cada uno partido en d·sub partes (rayas ámbar); n·sub pintadas (cian).
 * `grupo` dibuja rayas rosas cada tantas partes (grupos del divisor común al simplificar).
 * Debajo, la recta de 0 a U con el punto en n/d, unido al final de lo pintado (mismo x).
 * d = 0: la barra queda sin partir, con «?», y no hay punto.
 */
/* N9 · `extra`: partes de un segundo sumando, pintadas en violeta a continuación; `quitar`: las
   últimas partes de lo pintado se marcan como restadas (atenuadas). Las dos cuentan en `sub`. */
export function Tira({ n, d, sub = 1, grupo = 0, alto = 40, recta = true, rotulo, extra = 0, quitar = 0 }) {
  const W = 300, x0 = 12, ancho = W - 2 * x0;
  const U = d > 0 ? Math.max(1, Math.ceil((n + extra) / d)) : 1;
  const uw = ancho / U;
  const partes = d > 0 ? d * sub : 0;
  const pw = partes ? uw / partes : uw;
  const pintadas = d > 0 ? n * sub : 0;
  const yR = alto + 26, H = recta ? yR + 22 : alto + 6;
  const xp = d > 0 ? x0 + ((n + extra - quitar) / d) * uw : null;
  const celdas = [];
  for (let u = 0; u < U; u++) for (let k = 0; k < Math.max(partes, 1); k++) {
    const idx = u * partes + k;
    const p = !partes ? "0" : idx < (n - quitar) * sub ? "1" : idx < pintadas ? "q" : idx < (n + extra) * sub ? "2" : "0";
    celdas.push({ x: x0 + u * uw + k * pw, pintada: p, idx });
  }
  const etiq = rotulo ?? (d > 0 ? `${n} de cada ${d} partes iguales, ${n}/${d}` : `${n} entre 0 partes: no existe`);
  return (
    <svg className="nr-recta nr-tira" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={etiq}>
      <g key={`${d}-${sub}-${U}`} className="nr-tira-celdas">
        {celdas.map((c) => (
          <rect key={c.idx} x={c.x} y={4} width={pw} height={alto} className="nr-celda" data-pintada={c.pintada}
            style={{ animationDelay: `${Math.min(c.idx * 18, 260)}ms` }} />
        ))}
      </g>
      {/* rayas: ámbar entre partes, tinta gruesa entre enteros, rosa entre grupos */}
      {partes > 0 && celdas.map((c) => c.idx % partes !== 0 && <line key={"r" + c.idx} x1={c.x} x2={c.x} y1={4} y2={4 + alto} className="nr-raya" data-sub={sub > 1 && c.idx % sub !== 0 ? "1" : undefined} />)}
      {grupo > 0 && celdas.filter((c) => c.idx % grupo === 0 && c.idx % partes !== 0).map((c) => <line key={"g" + c.idx} x1={c.x} x2={c.x} y1={1} y2={7 + alto} className="nr-raya-grupo" />)}
      {Array.from({ length: U + 1 }, (_, u) => <line key={"u" + u} x1={x0 + u * uw} x2={x0 + u * uw} y1={4} y2={4 + alto} className="nr-raya-entero" />)}
      {d === 0 && <text x={W / 2} y={4 + alto / 2 + 7} textAnchor="middle" className="nr-tira-nada">?</text>}
      {recta && <>
        <line x1={x0} x2={x0 + ancho} y1={yR} y2={yR} className="nr-marca" />
        {Array.from({ length: U + 1 }, (_, u) => (
          <g key={"e" + u}>
            <line x1={x0 + u * uw} x2={x0 + u * uw} y1={yR - 6} y2={yR + 6} className="nr-marca" />
            <text x={x0 + u * uw} y={yR + 20} textAnchor="middle" className="nr-num">{u}</text>
          </g>
        ))}
        {partes > 0 && U * partes <= 40 && celdas.map((c) => c.idx % partes !== 0 && <line key={"m" + c.idx} x1={c.x} x2={c.x} y1={yR - 3} y2={yR + 3} className="nr-marca-cte" />)}
        {xp != null && <>
          <line x1={xp} x2={xp} y1={4 + alto} y2={yR} className="nr-guia" />
          <g className="nr-punto" data-rol="lin" style={{ transform: `translate(${xp}px, ${yR}px)` }}><circle r="7" /></g>
        </>}
      </>}
    </svg>
  );
}

/* La cuenta debajo del dibujo: a/b = a ÷ b = decimal (o «no existe» con b = 0). */
function Cuenta({ n, d }) {
  if (d === 0) return (
    <p className="nr-cuenta" aria-live="polite">
      <M t={`${T(n, 0)} = ${n} \\div 0`} />{" "}
      <strong className="nr-no-existe">no existe</strong>: {n === 0 ? "cualquier número por 0 da 0, así que no hay uno solo." : `ningún número por 0 da ${n}.`}
    </p>
  );
  const { cifras, desde } = decimal(n, d);
  return (
    <p className="nr-cuenta nr-cuenta-grande" aria-live="polite">
      <M t={`${T(n, d)} = ${n} \\div ${d} = ${decimalTex(n, d)}`} />
      <small>{!cifras ? "División exacta: es un entero." : desde < 0 ? "El decimal termina." : `Se repite: ${decimalTexto(n, d)}`}</small>
    </p>
  );
}

/* ── P1 · ¿A quién le toca más? (predice y revela 1/8 > 1/5 «porque 8 > 5») ── */
function P1Torta({ listo }) {
  const q = Q("n8-q1");
  const [predijo, setPredijo] = useState(0);
  const [d, setD] = useState(2);
  const [vistos, setVistos] = useState(() => new Set([2]));
  const hecho = vistos.has(5) && vistos.has(8);
  useEffect(() => { if (hecho) listo(); }, [hecho]); // eslint-disable-line react-hooks/exhaustive-deps
  const cambiar = (v) => { setD(v); setVistos((s) => new Set(s).add(v)); };
  const ctl = useRef(null);
  useEffect(() => {
    if (!predijo) return undefined;
    const t = setTimeout(() => ctl.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 450);
    return () => clearTimeout(t);
  }, [predijo, d]);
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setPredijo((k) => k + 1)} />
      {predijo > 0 && <div className="nr-cierre">
        <div className="pc-pizarra nr-escena">
          <Tira n={1} d={d} rotulo={`Una torta partida en ${d} partes iguales; a cada delegado le toca 1/${d}`} />
          <Cuenta n={1} d={d} />
        </div>
        <div ref={ctl} className="nr-hojas">
          <Stepper etiqueta={<>Delegados (<span className="t-cte">denominador</span>)</>} nombre="los delegados" valor={d} min={1} max={10} onCambio={cambiar} />
          <p className="pc-texto-2 nr-chips">
            <span data-ok={vistos.has(5) ? "1" : undefined}>{vistos.has(5) ? "✓" : "○"} Mesa A: 5</span>
            <span data-ok={vistos.has(8) ? "1" : undefined}>{vistos.has(8) ? "✓" : "○"} Mesa B: 8</span>
          </p>
        </div>
      </div>}
      {hecho && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <p className="nr-cuenta">Mesa A: <M t={`${T(1, 5)} = 0{,}2`} /></p>
            <Tira n={1} d={5} alto={30} recta={false} rotulo="Mesa A: un quinto de la torta" />
            <p className="nr-cuenta">Mesa B: <M t={`${T(1, 8)} = 0{,}125`} /></p>
            <Tira n={1} d={8} alto={30} recta={false} rotulo="Mesa B: un octavo de la torta, más pequeño" />
          </div>
          <Banda tipo="bien">Más partes, partes más pequeñas: 1/8 &lt; 1/5. El denominador dice en cuántas partes iguales se parte el entero; el numerador, cuántas se toman.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Una fracción es una división (el simulador completo) ─────── */
function P2Division({ listo }) {
  const q = Q("n8-q2");
  const [n, setN] = useState(3);
  const [d, setD] = useState(4);
  const [vio, setVio] = useState({ termina: true, repite: false, cero: false });
  const anotar = (a, b) => {
    if (b === 0) return setVio((v) => ({ ...v, cero: true }));
    const { cifras, desde } = decimal(a, b);
    if (cifras && desde < 0) setVio((v) => ({ ...v, termina: true }));
    if (desde >= 0) setVio((v) => ({ ...v, repite: true }));
  };
  const hecho = vio.termina && vio.repite && vio.cero;
  /* A 320 px el segundo control queda bajo la barra fija: tras cada cambio se trae a la vista. */
  const ctl = useRef(null);
  const [cambios, setCambios] = useState(0);
  useEffect(() => {
    if (!cambios) return undefined;
    const t = setTimeout(() => ctl.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 120);
    return () => clearTimeout(t);
  }, [cambios]);
  useEffect(() => { if (hecho) listo(); }, [hecho]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <p className="pc-texto-2 nr-chips" aria-live="polite">
        <span data-ok={vio.termina ? "1" : undefined}>{vio.termina ? "✓" : "○"} Un decimal que termina</span>
        <span data-ok={vio.repite ? "1" : undefined}>{vio.repite ? "✓" : "○"} Uno que se repite</span>
        <span data-ok={vio.cero ? "1" : undefined}>{vio.cero ? "✓" : "○"} Denominador 0</span>
      </p>
      <div className="pc-pizarra nr-escena">
        <Tira n={n} d={d} />
        <Cuenta n={n} d={d} />
      </div>
      <div ref={ctl} className="nr-dos-controles nr-hojas">
        <Stepper etiqueta={<span className="t-lin">Numerador</span>} nombre="el numerador" valor={n} min={0} max={9} onCambio={(v) => { setN(v); anotar(v, d); setCambios((c) => c + 1); }} />
        <Stepper etiqueta={<span className="t-cte">Denominador</span>} nombre="el denominador" valor={d} min={0} max={9} onCambio={(v) => { setD(v); anotar(n, v); setCambios((c) => c + 1); }} />
      </div>
      {hecho && (
        <AlaVista>
          <Banda tipo="bien">a/b es la división a ÷ b, con b ≠ 0: entre 0 no se puede dividir. Su decimal termina o se repite. Los números que se escriben así son los racionales.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · 0,555… ¿es una fracción? (predice y revela + el porqué de los residuos) ── */
const FILAS_5_9 = 4;
function P3Periodico({ listo }) {
  const q3 = Q("n8-q3"), q4 = Q("n8-q4");
  const [predijo, setPredijo] = useState(false);
  const [filas, setFilas] = useState(0);
  const [entendio, setEntendio] = useState(false);
  useEffect(() => { if (entendio) listo(); }, [entendio]); // eslint-disable-line react-hooks/exhaustive-deps
  const fin = filas >= FILAS_5_9;
  const btn = useRef(null);
  useEffect(() => {
    if (!predijo || fin) return undefined;
    const t = setTimeout(() => btn.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 380);
    return () => clearTimeout(t);
  }, [predijo, filas, fin]);
  return (
    <>
      <Enunciado q={q3} />
      <Prediccion q={q3} onElegir={() => setPredijo(true)} />
      {predijo && (
        <AlaVista>
          <div className="pc-pizarra nr-escena" aria-live="polite">
            <p className="nr-cuenta"><M t={`${T(5, 9)} = 5 \\div 9`} /></p>
            <table className="nr-tabla nr-division">
              <thead><tr><th scope="col">Divides</th><th scope="col">Cifra</th><th scope="col">Sobra</th></tr></thead>
              <tbody>
                {Array.from({ length: filas }, (_, k) => (
                  <tr key={k} data-nueva={k === filas - 1 ? "1" : undefined}>
                    <td>{k === 0 ? "5 ÷ 9" : "50 ÷ 9"}</td>
                    <td><strong>{k === 0 ? "0," : "5"}</strong></td>
                    <td><strong>5</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="nr-cuenta"><M t={`5 \\div 9 = ${filas <= 1 ? "0{,}" : "0{,}" + "5".repeat(filas - 1)}${fin ? "\\ldots" : "\\,?"}`} /></p>
          </div>
          {!fin && <button ref={btn} type="button" className="pc-boton pc-boton-chico nr-hojas" onClick={() => setFilas((f) => f + 1)}>{filas ? "Dividir otra cifra" : "Empezar a dividir"}</button>}
        </AlaVista>
      )}
      {fin && (
        <AlaVista>
          <Banda tipo="bien">Siempre sobra 5, así que la cuenta se repite sin fin: 0,555… = 5/9. Es racional.</Banda>
          <Autoexplicacion q={q4} onBien={() => setEntendio(true)} />
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · Fracciones equivalentes: el punto no se mueve ────────────── */
function P4Equivalentes({ listo }) {
  const q = Q("n8-q5");
  const [predijo, setPredijo] = useState(0);
  const [k, setK] = useState(1);
  const [max, setMax] = useState(1);
  const hecho = max >= 4;
  useEffect(() => { if (hecho) listo(); }, [hecho]); // eslint-disable-line react-hooks/exhaustive-deps
  const ctl = useRef(null);
  useEffect(() => {
    if (!predijo) return undefined;
    const t = setTimeout(() => ctl.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 450);
    return () => clearTimeout(t);
  }, [predijo, k]);
  const cadena = Array.from({ length: max }, (_, j) => T(2 * (j + 1), 5 * (j + 1))).join(" = ");
  return (
    <>
      <Enunciado q={q} datos={false}>
        <div className="pc-pizarra nr-escena"><Tira n={2} d={5} sub={predijo ? k : 1} rotulo={`El fondo en ${5 * (predijo ? k : 1)} partes; ${2 * (predijo ? k : 1)} pintadas`} /></div>
      </Enunciado>
      <Prediccion q={q} onElegir={() => setPredijo((x) => x + 1)} />
      {predijo > 0 && (
        <div ref={ctl} className="nr-cierre nr-hojas">
          <p className="nr-cuenta" aria-live="polite"><M t={`${T(2, 5)} = \\dfrac{\\htmlClass{t-lin}{2 \\cdot ${k}}}{\\htmlClass{t-cte}{5 \\cdot ${k}}} = ${T(2 * k, 5 * k)}`} /></p>
          <Stepper etiqueta="Partir cada quinto" nombre="las partes de cada quinto" valor={k} min={1} max={4} onCambio={(v) => { setK(v); setMax((m) => Math.max(m, v)); }} />
        </div>
      )}
      {hecho && (
        <AlaVista>
          <div className="pc-pizarra nr-escena"><p className="nr-cuenta"><M t={cadena} /></p></div>
          <Banda tipo="bien">Partir cada parte en k multiplica arriba y abajo por k: lo pintado no cambia y el punto no se mueve. Son fracciones equivalentes: el mismo número.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* Partes de una expresión (claves estables: los términos viajan, no cambian de golpe). */
const t = (k, tex, extra = {}) => ({ k, tex, ...extra });
const F = (n, d) => T(n, d);
const op = (k, o) => ({ k, op: o });
const entre = (n, d, g) => `\\dfrac{\\htmlClass{t-lin}{${n}} \\div \\htmlClass{t-fac}{${g}}}{\\htmlClass{t-cte}{${d}} \\div \\htmlClass{t-fac}{${g}}}`;

/* ── P5 · Ejemplo completo: simplificar 18/24 con el M. C. D. ───────── */
const PASOS_18_24 = [
  { tira: [18, 24, 0], lectura: "18 veinticuatroavos",
    partes: [t("f", F(18, 24))],
    porque: "18 de 24 partes pintadas. Simplificar es juntar las partes en grupos iguales, que quepan justos arriba y abajo: un divisor común." },
  { tira: [18, 24, 6], lectura: "18 veinticuatroavos igual a 18 entre 6 sobre 24 entre 6",
    partes: [t("f", F(18, 24)), op("e1", "="), t("g", entre(18, 24, 6))],
    porque: "M. C. D.⁠(18, 24) = 6, como en N7. Se divide arriba y abajo entre 6: grupos de 6 partes (rayas rosas).",
    pregunta: Q("n8-q6") },
  { tira: [3, 4, 0], lectura: "18 veinticuatroavos igual a 3 cuartos",
    partes: [t("f", F(18, 24)), op("e1", "="), t("r", F(3, 4), { desde: "g" })],
    porque: "Quedan 3 grupos pintados de 4: 18/24 = 3/4. El 3 y el 4 solo comparten el 1: la fracción es irreducible." },
];

function P5Ejemplo({ listo }) {
  const [i, setI] = useState(0);
  const [n, d, g] = PASOS_18_24[i].tira;
  return (
    <>
      <p className="pc-contexto">Ejemplo resuelto: simplificar 18/24 con el M. C. D.</p>
      <div className="pc-pizarra nr-escena"><Tira n={n} d={d} grupo={g} recta={false} alto={34} /></div>
      <PasoAPaso pasos={PASOS_18_24} onPaso={setI} onFin={listo} />
    </>
  );
}

/* ── P6 · Te falta un paso: 20/30 ──────────────────────────────────── */
const SIMPLIFICA = (respuesta, errores, alAcertar) => ({
  respuesta, pideFactorizada: false, errores, alAcertar,
  sinOperar: `^(?!${respuesta.replace("/", "\\/")}$)`,
  mensajeSinOperar: "Es el mismo número, pero aún no es la fracción irreducible: divide arriba y abajo entre el M. C. D.",
  mensajes: { error: "Ese no es el mismo número: divide el numerador y el denominador entre el mismo número.", ilegible: "Escribe la fracción con la raya, así: 3/4." },
});
const PASOS_20_30 = [
  { tira: [20, 30, 0], lectura: "20 treintavos",
    partes: [t("f", F(20, 30))],
    porque: "M. C. D.⁠(20, 30) = 10. El paso que sigue te toca." },
  { tira: [20, 30, 10], lectura: "20 treintavos igual a 20 entre 10 sobre 30 entre 10 igual a 2 tercios",
    partes: [t("f", F(20, 30)), op("e1", "="), t("g", entre(20, 30, 10)), op("e2", "="), t("r", F(2, 3), { desde: "g" })],
    hueco: { q: Q("n8-q7"), teclas: TECLAS_FRAC, fraccion: true, placeholder: "Ej.: 5/7", ejercicio: SIMPLIFICA("2/3", [
      { expresion: "10/20", codigo: "E-N8a", mensaje: "Restaste 10 arriba y abajo. Restar cambia el valor (10/20 = 1/2): se divide." },
      { expresion: "2/30", mensaje: "Dividiste solo el numerador. Arriba y abajo, los dos entre 10." },
      { expresion: "20/3", mensaje: "Dividiste solo el denominador. Arriba y abajo, los dos entre 10." },
      { expresion: "3/2", mensaje: "Quedó al revés: el 20 (arriba) da 2 y el 30 (abajo) da 3." },
    ], "Bien: 20 ÷ 10 = 2 y 30 ÷ 10 = 3. 20/30 = 2/3.") },
    porque: "20 ÷ 10 = 2 y 30 ÷ 10 = 3: 20/30 = 2/3, irreducible." },
  { tira: [2, 3, 0], lectura: "2 tercios igual a 0 coma 6 periódico",
    partes: [t("r", F(2, 3)), op("e3", "="), t("dv", "0{,}\\overline{6}")],
    porque: "2 ÷ 3 = 0,666…: el 3 del denominador no es 2 ni 5, así que el decimal se repite." },
];

function P6UnPaso({ listo }) {
  const [e, setE] = useState({ i: 0, hueco: false });
  const [n, d, g] = (e.hueco ? PASOS_20_30[e.i - 1] : PASOS_20_30[e.i]).tira;
  return (
    <>
      <div className="pc-pizarra nr-escena"><Tira n={n} d={d} grupo={g} recta={false} alto={34} /></div>
      <PasoAPaso pasos={PASOS_20_30} onEstado={setE} onFin={listo} />
    </>
  );
}

/* ── P7 · Ahora tú solo: 16/40, y su decimal ───────────────────────── */
const SOLO = SIMPLIFICA("2/5", [
  { expresion: "4/5", mensaje: "Dividiste 16 entre 4 y 40 entre 8: arriba y abajo va el mismo número, el M. C. D." },
  { expresion: "8/40", mensaje: "Dividiste solo el numerador. Arriba y abajo, entre el mismo número." },
  { expresion: "5/2", mensaje: "Quedó al revés: el 16 (arriba) da 2 y el 40 (abajo) da 5." },
], "Bien: M. C. D.⁠(16, 40) = 8; 16 ÷ 8 = 2 y 40 ÷ 8 = 5.");

function P7Solo({ listo }) {
  const q8 = Q("n8-q8"), q9 = Q("n8-q9");
  const [s, setS] = useState(false);
  const [dec, setDec] = useState(false);
  useEffect(() => { if (dec) listo(); }, [dec]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <EntradaMate q={q8} ejercicio={SOLO} teclas={TECLAS_FRAC} fraccion etiqueta="Tu respuesta" placeholder="Ej.: 5/7" onBien={() => setS(true)} />
      {s && (
        <AlaVista>
          <Enunciado q={q9} datos={false} />
          <Prediccion q={q9} onElegir={(o) => { if (o.bien) setDec(true); }} />
        </AlaVista>
      )}
      {dec && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <Tira n={2} d={5} />
            <Cuenta n={2} d={5} />
          </div>
          <Ficha titulo="Números racionales"
            definicion={<>Un número racional se escribe como a/b, con a y b enteros y b ≠ 0. La fracción a/b es la división a ÷ b: su decimal termina o es periódico (se repite). Dos fracciones son equivalentes si valen lo mismo; dividiendo arriba y abajo entre el M. C. D. se llega a la irreducible.</>}
            ejemplos={[
              { tex: `${F(3, 4)} = 0{,}75`, nota: "Decimal que termina." },
              { tex: `${F(5, 9)} = 0{,}\\overline{5}`, nota: "Decimal periódico: 0,555… también es racional." },
              { tex: `${F(18, 24)} = ${F(3, 4)}`, nota: "Equivalentes: se dividió arriba y abajo entre 6, el M. C. D." },
              { tex: `-7 = \\dfrac{-7}{1}`, nota: "Todo entero es racional." },
            ]}
            contraejemplos={[
              { tex: `${F(4, 0)}`, nota: "No existe: entre 0 no se divide." },
              { tex: `${F(1, 8)} > ${F(1, 5)}`, nota: "Falso: 8 partes son más pequeñas que 5." },
              { tex: `${F(18, 24)} = ${F(17, 23)}`, nota: "Falso: restar arriba y abajo cambia el valor." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N8 = {
  id: "pc-nre-a08-racionales",
  etiqueta: "precalculo/racionales",
  titulo: "Números racionales",
  pantallas: [
    { C: P1Torta, titulo: "¿A quién le toca más?" },
    { C: P2Division, titulo: "Una fracción es una división" },
    { C: P3Periodico, titulo: "¿0,555… es una fracción?" },
    { C: P4Equivalentes, titulo: "Fracciones equivalentes" },
    { C: P5Ejemplo, titulo: "Simplificar con el M. C. D." },
    { C: P6UnPaso, titulo: "Te falta un paso" },
    { C: P7Solo, titulo: "Ahora tú solo" },
  ],
};

export default function N8Racionales(props) {
  return <Aprender rotulo="Números reales · N8" titulo={N8.titulo} etiqueta={N8.etiqueta} pantallas={N8.pantallas} {...props} />;
}
