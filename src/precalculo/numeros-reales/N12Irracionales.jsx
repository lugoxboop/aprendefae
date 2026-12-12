import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import { primos } from "./N7McdMcm.jsx";
import "./numeros-reales.css";

/*
 * N12 · Números irracionales   concepto: precalculo/irracionales   id: pc-nre-a12-irracionales
 * Plan: temas/precalculo/numeros-reales/plan.md (N12). Subtema: irracionales-y-reales.
 * Bases: N8 (precalculo/racionales), N3 (precalculo/potencias-y-raices); el porqué usa N6 (primos).
 * Idea: un irracional tiene decimal infinito NO periódico; √2 no es una fracción.
 * Lo que confunde (plan): π = 3,14 o 22/7; √4 es irracional; todo decimal largo es irracional (E-N10).
 * Formato (plan): FICHA con ejemplos y contraejemplos + la historia de la diagonal, que en video es de
 * Jane; aquí la diagonal es PROBLEMA ANTES DE LA EXPLICACIÓN: el estudiante busca la fracción de √2,
 * ve que nunca empata y luego ve por qué (los doses de los primos). Tres PREDICE Y REVELA para las
 * intuiciones falsas (decimal largo, 22/7, toda raíz) y la ficha al final.
 * Concreto (el patio de la oficina y su sendero) → dibujo (cuadrado inclinado, barras, recta con zoom)
 * → símbolos (d · d = 2, a · a = 2 · b · b). Sin mascota (plan §6: N12–N14 son abstractos).
 * Colores (plan §6): a, el numerador, cian (.t-lin); b, el denominador, ámbar (.t-cte); el factor primo 2,
 * rosa (.t-fac), como en N6–N7; el número irracional, violeta (.t-cuad) — no hay signos en pantalla
 * que choquen. Los racionales van en tinta.
 * Números distintos de los del Hacer h10 de Gen (√9, 0,333…, 1,0100100010…, −2/3, 22/7 solo como ficha
 * por clasificar), para no adelantar sus respuestas.
 * Respaldo: problema antes de la instrucción (Kapur, 2014: falla productiva); predecir y ver refutada la
 * intuición (Kowalski y Taylor, 2009); autoexplicación (Chi y otros, 1994); ejemplos y contraejemplos
 * para delimitar un concepto (Tennyson y Cocchiarella, 1986). Fidelidad: Gobran, Álgebra elemental, y
 * Stewart, Precálculo 6.ª ed., §1.1 (sílabo FIGO201I): números irracionales, √2 y π.
 */

const suave = () => window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
const traer = (el, bloque = "nearest") => el?.scrollIntoView({ block: bloque, behavior: suave() ? "smooth" : "auto" });

/* ── P1 · El sendero del patio: d · d = 2 ─────────────────────────── */
/* Cuadrado de 2 × 2 cuadritos de 1 m; el inclinado une los puntos medios: cada lado es la diagonal de un
   cuadrito (el sendero) y toma medio cuadrito de cada uno → área 2. */
export function Patio({ revelar = false }) {
  const u = 100, x0 = 20, y0 = 14;
  const P = (i, j) => `${x0 + i * u},${y0 + j * u}`;
  const tri = [
    [P(1, 0), P(1, 1), P(0, 1)], [P(1, 0), P(2, 1), P(1, 1)],
    [P(2, 1), P(1, 2), P(1, 1)], [P(1, 2), P(0, 1), P(1, 1)],
  ];
  return (
    <svg className="nr-patio" viewBox="0 0 240 236" role="img"
      aria-label={revelar ? "El cuadrado inclinado está hecho de cuatro mitades de cuadro: área 2" : "Cuatro cuadros de 1 metro; el sendero cruza uno en diagonal y cuatro senderos forman un cuadrado inclinado"}>
      {[0, 1].map((i) => [0, 1].map((j) => (
        <rect key={`${i}${j}`} x={x0 + i * u} y={y0 + j * u} width={u} height={u} className="nr-patio-cuadrito" data-patio={i === 0 && j === 0 ? "1" : undefined} />
      )))}
      {revelar && tri.map((t, k) => <polygon key={k} points={t.join(" ")} className="nr-patio-mitad" style={{ animationDelay: `${k * 260}ms` }} />)}
      {revelar && [[1, 1, 0, 1], [1, 1, 1, 0], [1, 1, 2, 1], [1, 1, 1, 2]].map(([a, b, c, d], k) => (
        <line key={"c" + k} x1={x0 + a * u} y1={y0 + b * u} x2={x0 + c * u} y2={y0 + d * u} className="nr-patio-corte" />
      ))}
      <polygon points={[P(1, 0), P(2, 1), P(1, 2), P(0, 1)].join(" ")} className="nr-patio-inclinado" />
      <line x1={x0} y1={y0 + u} x2={x0 + u} y2={y0} className="nr-patio-sendero" />
      <text x={x0 + u / 2} y={y0 - 2} textAnchor="middle" className="nr-num" dy="-1">1 m</text>
      <text x={x0 + u / 2 - 14} y={y0 + u / 2 - 6} textAnchor="middle" className="nr-patio-d">d</text>
    </svg>
  );
}

function P1Sendero({ listo }) {
  const q = Q("n12-q1");
  const [bien, setBien] = useState(false);
  const [cuenta, setCuenta] = useState(false);
  /* Las cuatro mitades se pintan en ~1,3 s; la cuenta aparece (y desplaza) solo después, para que el
     estudiante vea el dibujo relleno antes de bajar. */
  useEffect(() => {
    if (!bien) return undefined;
    const t = setTimeout(() => { setCuenta(true); listo(); }, suave() ? 1700 : 0);
    return () => clearTimeout(t);
  }, [bien]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q}>
        <div className="pc-pizarra nr-escena"><Patio revelar={bien} /></div>
      </Enunciado>
      <Prediccion q={q} onElegir={(o) => { if (o.bien) setBien(true); }} />
      {cuenta && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <p className="nr-cuenta nr-cuenta-grande"><M t={"\\htmlClass{t-cuad}{d} \\cdot \\htmlClass{t-cuad}{d} = 2"} /><M t={"\\htmlClass{t-cuad}{d} = \\sqrt{2}\\ \\text{m} \\approx 1{,}41\\ \\text{m}"} /></p>
          </div>
          <Banda tipo="bien">El sendero mide √2 m: el número que multiplicado por sí mismo da 2. ¿Se podrá escribir como una fracción exacta? Búscala en la pantalla siguiente.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Busca la fracción (problema antes de la explicación) ────── */
function Barras2({ a, b }) {
  const izq = a * a, der = 2 * b * b, max = Math.max(izq, der, 1);
  const W = 300, x0 = 4, ancho = W - 2 * x0 - 104;
  const fila = (y, v, clase, rot) => (
    <g>
      <rect x={x0} y={y} width={Math.max(2, (v / max) * ancho)} height={24} rx={5} className={clase} />
      <text x={x0 + ancho + 8} y={y + 18} className="nr-num nr-barra-num">{rot}</text>
    </g>
  );
  return (
    <svg className="nr-recta nr-barras2" viewBox={`0 0 ${W} 64`} role="img" aria-label={`a por a da ${izq}; 2 por b por b da ${der}`}>
      {fila(4, izq, "nr-barra-a", `a·a = ${izq}`)}
      {fila(36, der, "nr-barra-b", `2·b·b = ${der}`)}
    </svg>
  );
}

const veredicto = (a, b) => Math.sign(a * a - 2 * b * b);

function P2Busca({ listo }) {
  const q = Q("n12-q2");
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [vio, setVio] = useState({ corta: true, pasa: false, casi: false });
  const anotar = (x, y) => {
    const d = x * x - 2 * y * y;
    setVio((v) => ({ corta: v.corta || d < 0, pasa: v.pasa || d > 0, casi: v.casi || Math.abs(d) === 1 }));
  };
  const hecho = vio.corta && vio.pasa && vio.casi;
  useEffect(() => { if (hecho) listo(); }, [hecho]); // eslint-disable-line react-hooks/exhaustive-deps
  const ctl = useRef(null);
  const [cambios, setCambios] = useState(0);
  useEffect(() => {
    if (!cambios) return undefined;
    const t = setTimeout(() => traer(ctl.current), 120);
    return () => clearTimeout(t);
  }, [cambios]);
  const v = veredicto(a, b);
  const cuad = (a * a) / (b * b);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <p className="pc-texto-2 nr-chips" aria-live="polite">
        <span data-ok={vio.corta ? "1" : undefined}>{vio.corta ? "✓" : "○"} Una que se queda corta</span>
        <span data-ok={vio.pasa ? "1" : undefined}>{vio.pasa ? "✓" : "○"} Una que se pasa</span>
        <span data-ok={vio.casi ? "1" : undefined}>{vio.casi ? "✓" : "○"} a·a y 2·b·b difieren en 1</span>
      </p>
      <div className="pc-pizarra nr-escena">
        <p className="nr-cuenta"><M t={`\\left(\\dfrac{\\htmlClass{t-lin}{${a}}}{\\htmlClass{t-cte}{${b}}}\\right)^{2} = \\dfrac{\\htmlClass{t-lin}{${a}} \\cdot \\htmlClass{t-lin}{${a}}}{\\htmlClass{t-cte}{${b}} \\cdot \\htmlClass{t-cte}{${b}}} ${Math.round(cuad * 1000) / 1000 === cuad ? "=" : "\\approx"} ${String(Math.round(cuad * 1000) / 1000).replace(".", "{,}")}`} /></p>
        <Barras2 a={a} b={b} />
        <p className="nr-cuenta" aria-live="polite"><strong>{v < 0 ? "a·a < 2·b·b: se queda corta" : v > 0 ? "a·a > 2·b·b: se pasa" : "¡Empatan!"}</strong></p>
      </div>
      <div ref={ctl} className="nr-dos-controles nr-hojas">
        <Stepper etiqueta={<span className="t-lin">a (numerador)</span>} nombre="a" valor={a} min={1} max={24} onCambio={(x) => { setA(x); anotar(x, b); setCambios((c) => c + 1); }} />
        <Stepper etiqueta={<span className="t-cte">b (denominador)</span>} nombre="b" valor={b} min={1} max={17} onCambio={(y) => { setB(y); anotar(a, y); setCambios((c) => c + 1); }} />
      </div>
      {hecho && (
        <AlaVista>
          <Banda tipo="casi">Se acercan mucho (7/5: 49 contra 50; 17/12: 289 contra 288), pero no empatan. ¿Será que faltan números más grandes? La pantalla siguiente lo responde.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · ¿Por qué nunca empatan? Los doses de los primos (N6) ────── */
const lista = (n) => [...primos(n)].flatMap(([p, k]) => Array(k).fill(p));
const enTex = (fs) => fs.map((p) => (p === 2 ? "\\htmlClass{t-fac}{\\mathbf{2}}" : `${p}`)).join(" \\cdot ");
const doses = (fs) => fs.filter((p) => p === 2).length;

function Lado({ titulo, clase, fs, paridad }) {
  const n = doses(fs);
  return (
    <div className="nr-lado">
      <p className="nr-cuenta"><span className={clase}>{titulo}</span> <M t={`= ${fs.length ? enTex(fs) : "1"}`} /></p>
      <p className="nr-cuenta nr-doses"><span className="t-fac">{n} {n === 1 ? "dos" : "doses"}</span>{paridad && <>: <strong>{n % 2 ? "impar" : "par"}</strong></>}</p>
    </div>
  );
}

function P3Doses({ listo }) {
  const q = Q("n12-q3");
  const [a, setA] = useState(6);
  const [b, setB] = useState(4);
  const [cambios, setCambios] = useState(0);
  const [entendio, setEntendio] = useState(false);
  useEffect(() => { if (entendio) listo(); }, [entendio]); // eslint-disable-line react-hooks/exhaustive-deps
  const fa = [...lista(a), ...lista(a)].sort((x, y) => x - y);
  const fb = [2, ...lista(b), ...lista(b)].sort((x, y) => x - y);
  const ctl = useRef(null);
  useEffect(() => {
    if (!cambios) return undefined;
    const t = setTimeout(() => traer(ctl.current), 120);
    return () => clearTimeout(t);
  }, [cambios]);
  return (
    <>
      <p className="pc-contexto">Para empatar, a · a y 2 · b · b tendrían que ser el mismo número. Descompón los dos en factores primos y cuenta los doses (en rosa).</p>
      <div className="pc-pizarra nr-escena" aria-live="polite">
        <Lado titulo={`${a} · ${a}`} clase="t-lin" fs={fa} paridad={entendio} />
        <Lado titulo={`2 · ${b} · ${b}`} clase="t-cte" fs={fb} paridad={entendio} />
      </div>
      <div ref={ctl} className="nr-dos-controles nr-hojas">
        <Stepper etiqueta={<span className="t-lin">a</span>} nombre="a" valor={a} min={2} max={12} onCambio={(x) => { setA(x); setCambios((c) => c + 1); }} />
        <Stepper etiqueta={<span className="t-cte">b</span>} nombre="b" valor={b} min={1} max={12} onCambio={(y) => { setB(y); setCambios((c) => c + 1); }} />
      </div>
      {cambios >= 3 && (
        <AlaVista>
          <Autoexplicacion q={q} onBien={() => setEntendio(true)} />
        </AlaVista>
      )}
      {entendio && (
        <AlaVista>
          <Banda tipo="bien">Nunca empatan, con ningún a ni b. Así que √2 no se escribe como fracción de enteros: es un número irracional.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · ¿Todo decimal sin fin es irracional? (predice y revela) ── */
const DECIMALES = [
  { ent: "0,", bloques: ["27", "27", "27", "27", "27", "27"], nota: "bloque 27 → 3/11, racional" },
  { ent: "0,", bloques: ["428571", "428571"], nota: "bloque 428571 → 3/7, racional" },
  { ent: "0,", bloques: ["5", "0", "5", "00", "5", "000", "5", "0000", "5"], nota: "los ceros crecen: ningún bloque se repite sin fin", irr: true },
];
function Decimal({ d, ver }) {
  return (
    <div className="nr-dec-fila" data-irr={d.irr ? "1" : undefined}>
      <p className="nr-dec" aria-label={`${d.ent}${d.bloques.join("")} y sigue`}>
        <span>{d.ent}</span>
        {d.bloques.map((x, k) => <span key={k} className="nr-bloque" data-ver={ver ? "1" : undefined} data-par={k % 2 ? "1" : "0"} data-cero={d.irr && x.startsWith("0") ? "1" : undefined} style={{ animationDelay: `${k * 120}ms` }}>{x}</span>)}
        <span>…</span>
      </p>
      {ver && <small className={d.irr ? "t-cuad" : undefined}>{d.nota}</small>}
    </div>
  );
}

function P4Bloques({ listo }) {
  const q = Q("n12-q4");
  const [ver, setVer] = useState(false);
  const [cierre, setCierre] = useState(false);
  /* Los bloques se subrayan en ~1,4 s; el √2 (y el desplazamiento) llega después, para no bajar la
     página mientras se pintan. */
  useEffect(() => {
    if (!ver) return undefined;
    const t = setTimeout(() => { setCierre(true); listo(); }, suave() ? 1600 : 0);
    return () => clearTimeout(t);
  }, [ver]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q}>
        <div className="pc-pizarra nr-escena">{DECIMALES.map((d, k) => <Decimal key={k} d={d} ver={ver} />)}</div>
      </Enunciado>
      <Prediccion q={q} onElegir={() => setVer(true)} />
      {cierre && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <p className="nr-dec" aria-label="raíz de 2 igual a 1,41421356237309 y sigue sin bloque que se repita sin fin"><span className="t-cuad">√2</span> = 1,41421356237309…</p>
            <small className="pc-texto-2">Billones de cifras calculadas, sin bloque fijo; la cuenta de los doses asegura que nunca se repetirá uno sin fin.</small>
          </div>
          <Banda tipo="bien">Sin fin no basta: si un bloque se repite sin fin, es una fracción. Irracional es infinito y sin bloque que se repita sin fin, como √2.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P5 · ¿π = 22/7? (predice y revela con la recta ampliada) ───── */
const CIFRAS = [
  { n: "π", tex: "\\pi", v: "3,14159265", irr: true },
  { n: "22/7", tex: "22/7", v: "3,14285714" },
  { n: "3,14", tex: "3{,}14", v: "3,14000000" },
];
function Zoom() {
  const W = 300, x0 = 22, x1 = W - 22, lo = 3.14, hi = 3.143;
  const X = (v) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  const pts = [
    { v: 3.14, r: "3,14" },
    { v: Math.PI, r: "π", irr: true },
    { v: 22 / 7, r: "22/7" },
  ];
  return (
    <svg className="nr-recta nr-zoom" viewBox={`0 0 ${W} 74`} role="img" aria-label="Recta de 3,140 a 3,143: π queda entre 3,14 y 22/7, sin tocar a ninguno">
      <line x1={x0} x2={x1} y1={38} y2={38} className="nr-marca" />
      {[3.14, 3.141, 3.142, 3.143].map((v) => <line key={v} x1={X(v)} x2={X(v)} y1={33} y2={43} className="nr-marca" />)}
      <text x={x0} y={72} textAnchor="start" className="nr-num nr-num-chico">3,140</text>
      <text x={x1} y={72} textAnchor="end" className="nr-num nr-num-chico">3,143</text>
      {pts.map((p) => (
        <g key={p.r} className="nr-zoom-punto" data-irr={p.irr ? "1" : undefined}>
          <circle cx={X(p.v)} cy={38} r={6} />
          <text x={X(p.v) + (p.r === "3,14" ? -6 : p.r === "22/7" ? 6 : 0)} y={22} textAnchor={p.r === "22/7" ? "end" : p.r === "3,14" ? "start" : "middle"}>{p.r}</text>
        </g>
      ))}
    </svg>
  );
}
function P5Pi({ listo }) {
  const q = Q("n12-q5");
  const [ver, setVer] = useState(false);
  useEffect(() => { if (ver) listo(); }, [ver]); // eslint-disable-line react-hooks/exhaustive-deps
  const pi = CIFRAS[0].v;
  return (
    <>
      <Enunciado q={q} datos={false} />
      <Prediccion q={q} onElegir={() => setVer(true)} />
      {ver && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <table className="nr-tabla nr-cifras" aria-label="Las cifras de π, 22/7 y 3,14 alineadas">
              <tbody>
                {CIFRAS.map((c) => {
                  const k = c.irr ? -1 : [...c.v].findIndex((x, i) => x !== pi[i]);
                  return (
                    <tr key={c.n} data-irr={c.irr ? "1" : undefined}>
                      <th scope="row"><M t={c.irr ? `\\htmlClass{t-cuad}{${c.tex}}` : c.tex} /></th>
                      <td>{[...c.v].map((x, i) => <span key={i} className={i === k ? "nr-difiere" : undefined}>{x}</span>)}…</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <Zoom />
          </div>
          <Banda tipo="bien">22/7 y 3,14 son racionales que se acercan a π; el marco muestra dónde se separan. π es irracional: ninguna fracción lo da exacto.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P6 · ¿Toda raíz es irracional? + la ficha ────────────────────── */
const RAICES = [12, 16, 20, 25, 27, 32, 36, 45, 49];
const exacta = (n) => Number.isInteger(Math.sqrt(n));
const vecinos = (n) => { const r = Math.floor(Math.sqrt(n)); return `${r} · ${r} = ${r * r} y ${r + 1} · ${r + 1} = ${(r + 1) * (r + 1)}`; };

function P6Raices({ listo }) {
  const q = Q("n12-q6");
  const [marca, setMarca] = useState(() => new Set());
  const [res, setRes] = useState(null);
  const tocar = (n) => { setMarca((s) => { const t = new Set(s); t.has(n) ? t.delete(n) : t.add(n); return t; }); setRes(null); };
  const comprobar = () => {
    const sobra = RAICES.find((n) => marca.has(n) && !exacta(n));
    const falta = RAICES.find((n) => !marca.has(n) && exacta(n));
    if (sobra) setRes({ ok: false, msg: `√${sobra} no da exacto: ${vecinos(sobra)}. Queda entre ${Math.floor(Math.sqrt(sobra))} y ${Math.floor(Math.sqrt(sobra)) + 1}, sin ser fracción.` });
    else if (falta) setRes({ ok: false, msg: `Te faltó √${falta}: ${Math.sqrt(falta)} · ${Math.sqrt(falta)} = ${falta}. Una raíz exacta es un entero, y todo entero es racional.` });
    else setRes({ ok: true });
  };
  useEffect(() => { if (res?.ok) listo(); }, [res]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Enunciado q={q} datos={false} />
      <div className="nr-fichas nr-fichas-3" role="group" aria-label="Raíces por clasificar">
        {RAICES.map((n) => (
          <button key={n} type="button" className="pc-opcion nr-ficha nr-raiz" aria-pressed={marca.has(n)} aria-label={`raíz de ${n}`}
            data-revela={res?.ok ? (exacta(n) ? "q" : "i") : undefined} aria-disabled={res?.ok ? "true" : undefined} onClick={() => { if (!res?.ok) tocar(n); }}>
            <M t={`\\sqrt{${n}}`} />{res?.ok && <small>{exacta(n) ? `= ${Math.sqrt(n)}` : "irracional"}</small>}
          </button>
        ))}
      </div>
      {!res?.ok && <button type="button" className="pc-boton pc-boton-chico nr-hojas" disabled={!marca.size} onClick={comprobar}>Comprobar</button>}
      {res && !res.ok && <Banda tipo="casi">{res.msg}</Banda>}
      {res?.ok && (
        <AlaVista>
          <Banda tipo="bien">Con n natural, √n es racional solo si n es un cuadrado perfecto (36 = 6 · 6). Si no, √n es irracional: la misma cuenta de primos de √2 lo impide.</Banda>
          <Ficha titulo="Números irracionales"
            definicion={<>Un número irracional no se puede escribir como a/b con a y b enteros y b ≠ 0. Su decimal es infinito y no periódico: ningún bloque de cifras se repite sin fin. Racionales e irracionales juntos forman los números reales.</>}
            ejemplos={[
              { tex: "\\sqrt{2} = 1{,}414213\\ldots", nota: "Ninguna fracción al cuadrado da 2: los doses no cuadran." },
              { tex: "\\pi = 3{,}141592\\ldots", nota: "No es 3,14 ni 22/7: esos solo se le acercan." },
              { tex: "\\sqrt{20}", nota: "20 no es cuadrado perfecto: queda entre 4\u00A0y\u00A05." },
              { tex: "0{,}505005000500005\\ldots", nota: "Infinito y sin bloque que se repita sin fin." },
            ]}
            contraejemplos={[
              { tex: "\\sqrt{49} = 7", nota: "Raíz exacta: es entero, y todo entero es racional." },
              { tex: "\\dfrac{22}{7} = 3{,}\\overline{142857}", nota: "Es una fracción: racional. Se repite el bloque 142857 sin fin." },
              { tex: "0{,}\\overline{27} = \\dfrac{3}{11}", nota: "Infinito, pero periódico: racional." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N12 = {
  id: "pc-nre-a12-irracionales",
  etiqueta: "precalculo/irracionales",
  titulo: "Números irracionales",
  pantallas: [
    { C: P1Sendero, titulo: "El sendero y el cuadrado inclinado" },
    { C: P2Busca, titulo: "Busca la fracción de √2" },
    { C: P3Doses, titulo: "¿Por qué nunca empatan?" },
    { C: P4Bloques, titulo: "¿Todo decimal sin fin es irracional?" },
    { C: P5Pi, titulo: "¿π es 22/7?" },
    { C: P6Raices, titulo: "¿Toda raíz es irracional?" },
  ],
};

export default function N12Irracionales(props) {
  return <Aprender rotulo="Números reales · N12" titulo={N12.titulo} etiqueta={N12.etiqueta} pantallas={N12.pantallas} {...props} />;
}
