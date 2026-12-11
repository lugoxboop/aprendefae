/*
 * TRIGONOMETRÍA · lo común de los Hacer de Gen (Precálculo T12).
 *
 * Hilo de historia (plan.md §1): la MISMA delegación de T7 a T11, ya en la cumbre: la rampa
 * de acceso, el asta de las banderas medida con su sombra, el foco giratorio del escenario y
 * la noria del parque de la sede. El estudiante sigue siendo el COORDINADOR DE LOGÍSTICA.
 * Teo (zorro) trae los encargos; el conejo pasante se equivoca en su libreta; el gato
 * comprueba. Cifras inventadas, y se dice.
 *
 * Lo común NO se copia (paquete-de-tema.md, «Matemáticas reutilizables»): personajes,
 * escena, ronda, campos, Elige, Lámina y libreta vienen de T11 → T10 → T9 → T6–T8. Lo NUEVO
 * de este tema vive aquí, sin cuento dentro (el contexto entra por props), y Cálculo 1 puede
 * importarlo:
 *   leerValor(texto)     lee «π/2», «2π/3», «3/4π», «1,57», «√3/2», «2√3», «-0,5», «57,3°» → número
 *   <PreguntaValor>      un valor escrito (M1) con tolerancia de redondeo y, si se pide, su
 *                        unidad tocada (°, rad, m). Detecta los típicos del plan con retro propia.
 *   <Triangulo>          triángulo rectángulo EXACTO (los lados salen del ángulo): θ en A o en B,
 *                        lados por papel (opuesto violeta, adyacente cian, hipotenusa ámbar,
 *                        θ rosa: plan §6), tocables, con marca ✓/✗ (nunca solo color) y,
 *                        si se pide, los cuadrados sobre los lados (Pitágoras).
 *   <Circunferencia>     circunferencia unitaria con el punto (cos θ, sen θ) que se ARRASTRA
 *                        (o se mueve con el deslizador, para teclado), proyecciones, arco
 *                        barrido, marcas de 1 radián y cuadrantes tocables.
 *   <LibretaTrig>        la libreta del pasante (M2) con corrección por número exacto, por
 *                        valor con tolerancia o eligiendo la línea buena.
 * Colores (plan §6): opuesto y sen violeta (.t-cuad), adyacente y cos cian (.t-lin),
 * hipotenusa y radio ámbar (.t-cte), el ángulo rosa (.t-fac). Coral solo para error.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../../src/mate/Formula.jsx";
import { Acciones, BotonSeguir, Campo, Conejo, CSS_EA, CSS_FL, CSS_GM, CSS_LIB, CSS_OF, CSS_PR, Elige, Escena, Gato, Portada, PreguntaNumero, Progreso, RetroOF, barajar, useRonda } from "../../../geometria/piezas/comun/medidas.jsx";

export { Acciones, BotonSeguir, Campo, Conejo, CSS_EA, CSS_FL, CSS_GM, CSS_LIB, CSS_OF, CSS_PR, Elige, Escena, Gato, Portada, PreguntaNumero, Progreso, RetroOF, barajar, useRonda };
export { Ilustrado, Lamina, Objeto, Teo } from "../../../geometria/piezas/comun/medidas.jsx";

/* Colores del plan §6: sobre fondo oscuro (TC) y sobre la hoja clara (TH). */
export const TC = { op: "#B9A4FF", ad: "#4FC9E0", hip: "#F2C14E", ang: "#F592CF", bien: "#4FC2B2", mal: "#F28B6A" };
export const TH = { op: "#6b4fd8", ad: "#0b7d93", hip: "#9a6b00", ang: "#b3277f", tinta: "#1c2a5c", tenue: "#565C66", mal: "#b0402a", bien: "#1f7f72", hoja: "#F6F1E7" };
export const NOMBRE_LADO = { op: "cateto opuesto", ad: "cateto adyacente", hip: "hipotenusa" };
const RAD = Math.PI / 180;

/* ─── Leer y mostrar valores ─── */
/** Lee un valor escrito: π, raíces, fracciones, decimales con coma, potencias y producto
 *  implícito («2π/3», «√3/2», «0,5»). Quita una unidad al final (°, rad, m). null si no se entiende. */
export function leerValor(texto) {
  let t = String(texto ?? "").trim().toLowerCase()
    .replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/pi/g, "π").replace(/[·×]/g, "*")
    .replace(/(°|grados?|radianes|rad|m²|m)$/u, "");
  if (!t) return null;
  t = t.replace(/(\d),(\d)/g, "$1.$2");
  if (/[^0-9.π√*/+\-()^]/u.test(t)) return null;
  let i = 0;
  const ver = () => t[i];
  function primario() {
    const c = ver();
    if (c === "(") { i++; const v = suma(); if (ver() !== ")") throw new Error("par"); i++; return v; }
    if (c === "π") { i++; return Math.PI; }
    if (c === "√") { i++; return Math.sqrt(potencia()); }
    const m = /^(\d+(\.\d+)?|\.\d+)/.exec(t.slice(i));
    if (!m) throw new Error("num");
    i += m[0].length;
    return parseFloat(m[0]);
  }
  function potencia() { const b = primario(); if (ver() === "^") { i++; return b ** unario(); } return b; }
  function unario() { if (ver() === "-") { i++; return -unario(); } if (ver() === "+") { i++; return unario(); } return potencia(); }
  function producto() {
    let v = unario();
    for (;;) {
      const c = ver();
      if (c === "*") { i++; v *= unario(); }
      else if (c === "/") { i++; v /= unario(); }
      else if (c === "π" || c === "√" || c === "(" || (c && /\d/.test(c))) v *= potencia();
      else return v;
    }
  }
  function suma() { let v = producto(); for (;;) { const c = ver(); if (c === "+") { i++; v += producto(); } else if (c === "-") { i++; v -= producto(); } else return v; } }
  try { const v = suma(); return i === t.length && Number.isFinite(v) ? v : null; } catch { return null; }
}
/** Igual con tolerancia de redondeo: 0,6 % o 0,011 (lo que sea mayor). */
export const cerca = (v, p, tol = 0.006) => Math.abs(v - p) <= Math.max(tol * Math.abs(p), 0.011);
/** 1,57 · 57,3 · −0,5 (coma decimal, menos tipográfico, hasta 2 cifras). */
export const fmt = (v, cifras = 2) => {
  const r = Math.round(v * 10 ** cifras) / 10 ** cifras;
  return String(Object.is(r, -0) ? 0 : r).replace(".", ",").replace("-", "−");
};
export const sen = (g) => Math.sin(g * RAD);
export const cos = (g) => Math.cos(g * RAD);
export const tan = (g) => Math.tan(g * RAD);
export const asenG = (x) => Math.asin(x) / RAD;
export const acosG = (x) => Math.acos(x) / RAD;
export const atanG = (x) => Math.atan(x) / RAD;

export const TECLAS_TRIG = [["π", "π", "Pi"], ["√", "√", "Raíz"], ["/", "/", "Dividido"], [",", ",", "Coma"], ["−", "-", "Menos"], ["(", "(", "Abre paréntesis"], [")", ")", "Cierra paréntesis"], ["⌫", null, "Borrar"]];

export const CSS_TR = `
.gm-lamina .katex svg { height: inherit; overflow: hidden; display: block; }
.tr-lamina svg text { font-family: "Geist Mono", ui-monospace, monospace; font-weight: 700; }
.tr-lado { cursor: pointer; touch-action: manipulation; outline: none; }
.tr-lado:focus-visible .tr-foco { stroke: #6F86FF; stroke-opacity: .5; }
.tr-lado:hover .tr-foco { stroke: #6F86FF; stroke-opacity: .25; }
.tr-traza { transition: stroke 300ms, stroke-width 300ms; }
.tr-cuadrado { animation: tr-crece 600ms cubic-bezier(.3,.9,.4,1) both; transform-box: fill-box; transform-origin: center; }
@keyframes tr-crece { from { opacity: 0; transform: scale(.3); } }
.tr-arco { stroke-dasharray: var(--L) var(--L); stroke-dashoffset: var(--L); animation: tr-arco 1100ms ease-in-out forwards; }
@keyframes tr-arco { to { stroke-dashoffset: 0; } }
.tr-circ { touch-action: none; user-select: none; -webkit-user-select: none; }
.tr-punto { cursor: grab; }
.tr-cuadrante { cursor: pointer; outline: none; }
.tr-cuadrante:focus-visible path { stroke: #6F86FF; stroke-width: 3; }
.tr-rango { width: 100%; margin: 6px 0 0; accent-color: #b3277f; height: 32px; }
.tr-datos { display: flex; flex-wrap: wrap; gap: 6px 10px; justify-content: center; margin: 4px 0 0; font: 700 15px/1.3 "Geist Mono", monospace; color: ${TH.tinta}; }
.tr-datos span { padding: 2px 8px; border-radius: 8px; background: rgba(255,255,255,.7); border: 1.5px solid currentColor; }
.tr-ficha { flex: 1; min-width: 0; margin-bottom: 16px; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.tr-ficha p { margin: 0; font: 700 15.5px/1.35 Geist, Inter, sans-serif; }
.tr-ficha .of-rotulo { color: #565C66; font-weight: 600; margin-bottom: 2px; }
.tr-cuenta { margin: 6px 0 0; text-align: center; font-size: 16px; overflow-x: auto; overflow-y: hidden; padding: 2px 0; color: ${TH.tinta}; }
.tr-cuenta .katex { color: ${TH.tinta}; }
.tr-elige .pr-elige { grid-template-columns: 1fr 1fr; }
.tr-elige .pr-elige button { text-align: center; min-height: 54px; font: 700 17px/1.2 Geist, Inter, sans-serif; }
.tr-elige .pr-elige > [role="status"] { grid-column: 1 / -1; }
.tr-elige--3 .pr-elige { grid-template-columns: 1fr 1fr 1fr; }
.tr-elige--1 .pr-elige { grid-template-columns: 1fr; }
@media (prefers-reduced-motion: reduce) { .tr-cuadrado { animation: none; } .tr-arco { animation: none; stroke-dashoffset: 0; } .tr-traza { transition: none; } }
`;

/* ─── Una pregunta de valor (M1) ─── */
/**
 * pedida: el número · tol: tolerancia relativa (0,006 por omisión) · mostrar: cómo se escribe
 * al «Ver respuesta» (p. ej. «π/2» o «4,76») · unidad y unidades: la correcta y las que se ofrecen.
 * tipicos: [{ valor, retro, unidad? }] — un error del plan con su retro (≤ 15 palabras).
 * pistas: { unidad, nada } · onResuelta({ ok, respuesta, vio }) una vez · onIntento({ valor, unidad }).
 */
export function PreguntaValor({ pedida, tol = 0.006, mostrar = null, unidad = null, unidades = [], tipicos = [], pistas = {}, retroBien, onResuelta, onFallo, onIntento, etiqueta = "Tu respuesta", placeholder = "número", teclas = TECLAS_TRIG }) {
  const [texto, setTexto] = useState("");
  const [uni, setUni] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [hecha, setHecha] = useState(false);
  const ref = useRef(null);
  function fallar(t) { setFallos((f) => f + 1); onFallo?.(); setRetro({ estado: "mal", texto: t }); }
  function comprobar() {
    if (hecha) return;
    if (!texto.trim()) { setRetro({ estado: "mal", texto: "Escribe el número; puedes usar π, √ o decimales." }); return; }
    const v = leerValor(texto);
    if (v === null) { setRetro({ estado: "mal", texto: "No logro leerlo. Escribe así: 4,76 o π/2." }); return; }
    if (unidades.length && !uni) { setRetro({ estado: "mal", texto: "Falta la unidad: tócala debajo del número." }); return; }
    onIntento?.({ valor: v, unidad: uni });
    for (const t of tipicos) if (cerca(v, t.valor, tol) && (!t.unidad || t.unidad === uni)) { fallar(t.retro); return; }
    if (cerca(v, pedida, tol)) {
      if (unidades.length && uni !== unidad) { fallar(pistas.unidad ?? `El número está bien; la unidad no. Va en ${unidad}.`); return; }
      setHecha(true); setRetro({ estado: "bien", texto: retroBien ?? "Correcto." });
      onResuelta?.({ ok: fallos === 0, respuesta: `${texto} ${uni ?? ""}`.trim(), vio: false }); return;
    }
    fallar(pistas.nada ?? "Ese no es el valor. Revisa la razón y los datos.");
  }
  function ver() {
    const m = mostrar ?? fmt(pedida);
    setHecha(true); setTexto(m); setUni(unidad);
    setRetro({ estado: "bien", texto: `La respuesta: ${m}${unidad ? ` ${unidad}` : ""}. ${retroBien ?? ""}`.trim() });
    onResuelta?.({ ok: false, respuesta: "vio la respuesta", vio: true });
  }
  return (
    <div className="of-entrada">
      <Campo texto={texto} setTexto={setTexto} hecha={hecha} retro={retro} etiqueta={etiqueta} placeholder={placeholder} teclas={teclas} onEnter={comprobar} refCampo={ref} />
      {unidades.length > 0 && (
        <div className="gm-unidades" role="group" aria-label="La unidad">
          <span>Unidad</span>
          {unidades.map((u) => (
            <button key={u} type="button" className="gm-unidad" aria-pressed={uni === u} disabled={hecha} onClick={() => setUni(u)} data-unidad={u}>{u}</button>
          ))}
        </div>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <Acciones hecha={hecha} fallos={fallos} comprobar={comprobar} ver={ver} />
    </div>
  );
}

/* ─── El triángulo rectángulo exacto ─── */
function Rot({ x, y, children, color = TH.tinta, tam = 15, ancla = "middle" }) {
  return <text x={x} y={y} textAnchor={ancla} dominantBaseline="middle" fontSize={tam} fill={color} paintOrder="stroke" stroke={TH.hoja} strokeWidth={4} strokeLinejoin="round">{children}</text>;
}
const ROLES = (en) => (en === "B" ? { h: "op", v: "ad", hip: "hip" } : { h: "ad", v: "op", hip: "hip" });

/**
 * alfa: el ángulo en A (grados; el de B es 90 − alfa). en: dónde está θ, «A» o «B» (null: sin θ).
 * tam: largo de la hipotenusa en px · espejo: el ángulo recto a la izquierda.
 * rotulos: { op, ad, hip } texto de cada lado (por papel respecto a θ) · rotuloAngulo: «θ», «30°»…
 * colores: «roles» (op/ad/hip) · «pitagoras» (catetos tinta, hipotenusa ámbar) · «neutro».
 * tocar(papel): si se pasa, cada lado es un botón · marcas: { papel: "bien" | "mal" }.
 * cuadrados: dibuja el cuadrado sobre cada lado, con su área en `areas` { op, ad, hip }.
 * resalta: [papeles] que se engrosan (p. ej. los dos de la razón) · rotuloOtro: texto del otro ángulo.
 * tocarVertice(«A»|«B»): los dos ángulos agudos son botones · marcasVertice: { A: "mal" }.
 */
export function Triangulo({ alfa = 37, en = "A", tam = 220, espejo = false, rotulos = {}, rotuloAngulo = "θ", rotuloOtro = null, colores = "roles", tocar = null, marcas = {}, cuadrados = false, areas = {}, resalta = [], etiqueta, tocarVertice = null, marcasVertice = {} }) {
  const hip = tam, b = hip * Math.cos(alfa * RAD), h = hip * Math.sin(alfa * RAD);
  const sx = espejo ? -1 : 1;
  const A = [0, 0], C = [sx * b, 0], B = [sx * b, -h];
  const roles = ROLES(en);
  const lados = { h: [A, C], v: [C, B], hip: [B, A] };
  const centro = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
  const color = (papel) => colores === "roles" ? TH[papel] : colores === "pitagoras" ? (papel === "hip" ? TH.hip : TH.tinta) : TH.tinta;
  const fuera = ([P, Q]) => {
    const dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.hypot(dx, dy);
    let n = [-dy / L, dx / L];
    const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
    if ((m[0] - centro[0]) * n[0] + (m[1] - centro[1]) * n[1] < 0) n = [-n[0], -n[1]];
    return { n, m, L };
  };
  const pts = [A, B, C];
  const sq = {};
  for (const [k, seg] of Object.entries(lados)) {
    const { n, L } = fuera(seg);
    const [P, Q] = seg;
    sq[k] = [P, Q, [Q[0] + n[0] * L, Q[1] + n[1] * L], [P[0] + n[0] * L, P[1] + n[1] * L]];
    if (cuadrados) pts.push(sq[k][2], sq[k][3]);
  }
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const M = cuadrados ? 26 : 34, Mx = cuadrados ? 26 : 62;
  const vb = [Math.min(...xs) - Mx, Math.min(...ys) - M, Math.max(...xs) - Math.min(...xs) + 2 * Mx, Math.max(...ys) - Math.min(...ys) + 2 * M];
  const k9 = 12;
  const recto = `M${C[0] - sx * k9} ${C[1]} V${C[1] - k9} H${C[0]}`;
  const vertTheta = en === "B" ? B : A;
  const angTheta = en === "B" ? 90 - alfa : alfa;
  // arco del ángulo: en A entre AC (0°) y AB (alfa hacia arriba); en B entre BC (abajo) y BA.
  const arco = (V, desde, hasta, r) => {
    const p1 = [V[0] + r * Math.cos(desde), V[1] - r * Math.sin(desde)], p2 = [V[0] + r * Math.cos(hasta), V[1] - r * Math.sin(hasta)];
    const barrido = hasta > desde ? 0 : 1;
    return `M${p1[0]} ${p1[1]} A${r} ${r} 0 0 ${barrido} ${p2[0]} ${p2[1]}`;
  };
  const dirA = espejo ? [Math.PI, Math.PI - alfa * RAD] : [0, alfa * RAD];
  const angBA = Math.atan2(-(A[1] - B[1]), A[0] - B[0]);
  const dirB = [-Math.PI / 2, angBA];
  const dTheta = en === "B" ? dirB : dirA;
  const rArco = Math.min(34, hip * 0.2);
  const mitad = (dTheta[0] + dTheta[1]) / 2;
  const enA = en !== "B";
  const dT = enA ? rArco + 7 : rArco + 18;
  const rotT = [vertTheta[0] + dT * Math.cos(mitad), vertTheta[1] - dT * Math.sin(mitad) + (enA ? -4 : 0)];
  const anclaT = enA ? (espejo ? "end" : "start") : "middle";
  const otro = en === "B" ? A : B, dOtro = en === "B" ? dirA : dirB, mOtro = (dOtro[0] + dOtro[1]) / 2;
  return (
    <svg viewBox={vb.join(" ")} role="img" aria-label={etiqueta} className="tr-tri">
      {cuadrados && Object.entries(sq).map(([k, q], i) => (
        <g key={"q" + k} className="tr-cuadrado" style={{ animationDelay: `${i * 220}ms` }}>
          <path d={`M${q.map((p) => p.join(" ")).join(" L")} Z`} fill={k === "hip" ? "rgba(242,193,78,.35)" : "rgba(28,42,92,.10)"} stroke={color(roles[k])} strokeWidth={1.5} />
          {areas[roles[k]] != null && <Rot x={(q[0][0] + q[2][0]) / 2} y={(q[0][1] + q[2][1]) / 2} color={color(roles[k])} tam={14}>{areas[roles[k]]}</Rot>}
        </g>
      ))}
      <path d={`M${A.join(" ")} L${C.join(" ")} L${B.join(" ")} Z`} fill="rgba(255,255,255,.55)" stroke="none" />
      <path d={recto} fill="none" stroke={TH.tinta} strokeWidth={1.5} />
      {Object.entries(lados).map(([k, [P, Q]]) => {
        const papel = roles[k];
        const { n, m } = fuera([P, Q]);
        const off = cuadrados ? -16 : 18;
        const lx = m[0] + n[0] * off, ly = m[1] + n[1] * off;
        const marca = marcas[papel];
        const grueso = resalta.includes(papel) || marca === "bien" ? 7 : 4;
        const trazo = marca === "mal" ? TH.mal : color(papel);
        const contenido = (
          <>
            <line className="tr-foco" x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke="transparent" strokeWidth={26} strokeLinecap="round" />
            <line className="tr-traza" x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke={trazo} strokeWidth={grueso} strokeLinecap="round" strokeDasharray={marca === "mal" ? "8 6" : undefined} />
            {(rotulos[papel] || marca) && <Rot x={lx} y={ly} color={marca === "mal" ? TH.mal : color(papel)}>{marca === "bien" ? "✓ " : marca === "mal" ? "✗ " : ""}{rotulos[papel] ?? ""}</Rot>}
          </>
        );
        if (!tocar) return <g key={k} data-lado={papel}>{contenido}</g>;
        return (
          <g key={k} className="tr-lado" data-lado={papel} role="button" tabIndex={0} aria-label={`Lado ${rotulos[papel] ?? ""}`.trim()}
            onClick={() => tocar(papel)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocar(papel); } }}>{contenido}</g>
        );
      })}
      {en && (
        <g data-angulo>
          <path d={arco(vertTheta, Math.min(...dTheta), Math.max(...dTheta), rArco)} fill="rgba(245,146,207,.25)" stroke={TH.ang} strokeWidth={2.5} />
          <Rot x={rotT[0]} y={rotT[1]} color={TH.ang} tam={16} ancla={anclaT}>{rotuloAngulo}</Rot>
        </g>
      )}
      {tocarVertice && [["A", A], ["B", B]].map(([n, V]) => (
        <g key={n} className="tr-lado" role="button" tabIndex={0} data-vertice={n} aria-label={n === "A" ? "Ángulo de abajo" : "Ángulo de arriba"}
          onClick={() => tocarVertice(n)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tocarVertice(n); } }}>
          <circle cx={V[0]} cy={V[1]} r={22} fill={marcasVertice[n] === "mal" ? "rgba(242,139,106,.35)" : "rgba(245,146,207,.30)"} stroke={marcasVertice[n] === "mal" ? TH.mal : TH.ang} strokeWidth={2.5} strokeDasharray="5 4" />
          <Rot x={V[0]} y={V[1]} color={marcasVertice[n] === "mal" ? TH.mal : TH.ang} tam={14}>{marcasVertice[n] === "mal" ? "✗" : "?"}</Rot>
        </g>
      ))}
      {rotuloOtro && <Rot x={otro[0] + (rArco + 14) * Math.cos(mOtro)} y={otro[1] - (rArco + 14) * Math.sin(mOtro)} color={TH.tenue} tam={14}>{rotuloOtro}</Rot>}
    </svg>
  );
}

/* ─── La circunferencia unitaria ─── */
const R0 = 100;
/**
 * angulo (grados) · onCambio(grados): si se pasa, el punto se arrastra (y hay deslizador) · paso: el salto.
 * proyecciones: cos θ (cian) y sen θ (violeta) · coords: muestra (cos θ, sen θ) con signo.
 * numeros: los ±1 de los ejes · rotuloAngulo: texto del ángulo (si no, «θ°») · sector: el arco de 0 a θ (rosa) · marcasRad: una marca por cada radián sobre el borde.
 * cuadrantes: { marcados: [1..4], tocar(n), marcas: { n: "bien" | "mal" } } · radio: rótulo del radio.
 */
export function Circunferencia({ angulo = 0, onCambio = null, paso = 15, proyecciones = true, coords = true, sector = false, marcasRad = false, cuadrantes = null, radio = "1", etiqueta, mostrarAngulo = true, rotuloAngulo = null, punto = true, numeros = true }) {
  const ref = useRef(null);
  const arrastrando = useRef(false);
  const a = ((angulo % 360) + 360) % 360;
  const x = R0 * Math.cos(a * RAD), y = -R0 * Math.sin(a * RAD);
  function desdeEvento(e) {
    const svg = ref.current; if (!svg) return;
    const r = svg.getBoundingClientRect();
    const esc = r.width / 300;
    const dx = (e.clientX - r.left) / esc - 150, dy = (e.clientY - r.top) / esc - 150;
    let g = Math.atan2(-dy, dx) / RAD; if (g < 0) g += 360;
    g = Math.round(g / paso) * paso % 360;
    if (g !== a) onCambio(g);
  }
  const eventos = onCambio ? {
    onPointerDown: (e) => { arrastrando.current = true; e.currentTarget.setPointerCapture?.(e.pointerId); desdeEvento(e); },
    onPointerMove: (e) => { if (arrastrando.current) desdeEvento(e); },
    onPointerUp: () => { arrastrando.current = false; },
    onPointerCancel: () => { arrastrando.current = false; },
  } : {};
  const Lsector = (Math.PI * R0 * a) / 180;
  const grande = a > 180 ? 1 : 0;
  const cx = Math.cos(a * RAD), sy = Math.sin(a * RAD);
  const signo = (v) => (Math.abs(v) < 1e-9 ? "0" : v > 0 ? "+" : "−");
  const cuarto = (n) => {
    const d0 = (n - 1) * 90, d1 = n * 90, r = R0 + 22;
    const p = (d) => [r * Math.cos(d * RAD), -r * Math.sin(d * RAD)];
    const [p0, p1] = [p(d0), p(d1)];
    return `M0 0 L${p0[0]} ${p0[1]} A${r} ${r} 0 0 0 ${p1[0]} ${p1[1]} Z`;
  };
  const romano = ["I", "II", "III", "IV"];
  return (
    <div>
      <svg ref={ref} viewBox="-150 -150 300 300" role="img" aria-label={etiqueta ?? `Circunferencia unitaria, θ = ${fmt(a, 0)}°, cos θ = ${fmt(cx)}, sen θ = ${fmt(sy)}`} className="tr-circ" {...eventos}>
        {cuadrantes && [1, 2, 3, 4].map((n) => {
          const marcado = cuadrantes.marcados?.includes(n);
          const marca = cuadrantes.marcas?.[n];
          const m = [(R0 + 40) * Math.cos((n * 90 - 45) * RAD) * 0.62, -(R0 + 40) * Math.sin((n * 90 - 45) * RAD) * 0.62];
          return (
            <g key={n} className="tr-cuadrante" role="button" tabIndex={0} aria-pressed={marcado} aria-label={`Cuadrante ${romano[n - 1]}`} data-cuadrante={n}
              onPointerDown={(e) => e.stopPropagation()} onClick={() => cuadrantes.tocar?.(n)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cuadrantes.tocar?.(n); } }}>
              <path d={cuarto(n)} fill={marca === "mal" ? "rgba(242,139,106,.30)" : marcado ? "rgba(185,164,255,.40)" : "rgba(28,42,92,.04)"} stroke={marca === "mal" ? TH.mal : marcado ? TH.op : "transparent"} strokeWidth={2} />
              <Rot x={m[0]} y={m[1]} color={marca === "mal" ? TH.mal : marcado ? TH.op : TH.tenue} tam={17}>{marca === "mal" ? "✗ " : marcado ? "✓ " : ""}{romano[n - 1]}</Rot>
            </g>
          );
        })}
        <line x1={-140} y1={0} x2={140} y2={0} stroke={TH.tenue} strokeWidth={1.2} />
        <line x1={0} y1={-140} x2={0} y2={140} stroke={TH.tenue} strokeWidth={1.2} />
        <Rot x={138} y={-10} color={TH.tenue} tam={12} ancla="end">x</Rot>
        <Rot x={10} y={-138} color={TH.tenue} tam={12} ancla="start">y</Rot>
        <circle cx={0} cy={0} r={R0} fill="none" stroke={TH.tinta} strokeWidth={2} />
        {numeros && [[R0, 0, "1"], [-R0, 0, "−1"], [0, -R0, "1"], [0, R0, "−1"]].map(([px, py, t], k) => (
          <Rot key={k} x={px + (px === 0 ? 12 : px > 0 ? 10 : -12)} y={py + (py === 0 ? 12 : py < 0 ? -2 : 4)} color={TH.tenue} tam={11} ancla={px < 0 ? "end" : "start"}>{t}</Rot>
        ))}
        {marcasRad && [1, 2, 3, 4, 5, 6].map((k) => {
          const ang = k; // radianes
          const p1 = [(R0 - 7) * Math.cos(ang), -(R0 - 7) * Math.sin(ang)], p2 = [(R0 + 7) * Math.cos(ang), -(R0 + 7) * Math.sin(ang)], pt = [(R0 + 20) * Math.cos(ang), -(R0 + 20) * Math.sin(ang)];
          return (
            <g key={k} data-radian={k}>
              <line x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} stroke={TH.hip} strokeWidth={3} />
              <Rot x={pt[0]} y={pt[1]} color={TH.hip} tam={11}>{k}</Rot>
            </g>
          );
        })}
        {sector && a > 0 && (
          <path key={"s" + a} className="tr-arco" style={{ "--L": Lsector }} d={`M${R0} 0 A${R0} ${R0} 0 ${grande} 0 ${x} ${y}`} fill="none" stroke={TH.ang} strokeWidth={7} strokeLinecap="round" />
        )}
        {mostrarAngulo && a > 0 && (
          <path d={`M22 0 A22 22 0 ${grande} 0 ${22 * Math.cos(a * RAD)} ${-22 * Math.sin(a * RAD)}`} fill="none" stroke={TH.ang} strokeWidth={2.5} />
        )}
        {proyecciones && punto && (
          <g>
            <line x1={0} y1={0} x2={x} y2={0} stroke={TH.ad} strokeWidth={6} strokeLinecap="round" />
            <line x1={x} y1={0} x2={x} y2={y} stroke={TH.op} strokeWidth={6} strokeLinecap="round" />
          </g>
        )}
        {punto && <line x1={0} y1={0} x2={x} y2={y} stroke={TH.hip} strokeWidth={4} strokeLinecap="round" />}
        {punto && radio && <Rot x={x * 0.5 - 10 * Math.sin(a * RAD)} y={y * 0.5 - 10 * Math.cos(a * RAD)} color={TH.hip} tam={13}>{radio}</Rot>}
        {mostrarAngulo && <Rot x={(a > 300 ? 46 : 38) * Math.cos((a / 2) * RAD) + 4} y={-38 * Math.sin((a / 2) * RAD)} color={TH.ang} tam={14}>{rotuloAngulo ?? `${fmt(a, 0)}°`}</Rot>}
        {punto && (
          <g className={onCambio ? "tr-punto" : undefined}>
            {onCambio && <circle cx={x} cy={y} r={22} fill="rgba(245,146,207,.18)" />}
            <circle cx={x} cy={y} r={9} fill={TH.ang} stroke="#fff" strokeWidth={2.5} />
          </g>
        )}
      </svg>
      {coords && punto && (
        <p className="tr-datos" aria-hidden="true">
          <span style={{ color: TH.ad }}>cos θ = {fmt(cx)} ({signo(cx)})</span>
          <span style={{ color: TH.op }}>sen θ = {fmt(sy)} ({signo(sy)})</span>
        </p>
      )}
      {onCambio && (
        <input className="tr-rango" type="range" min={0} max={360 - paso} step={paso} value={a} aria-label="El ángulo θ, en grados" onChange={(e) => onCambio(Number(e.target.value))} data-rango />
      )}
    </div>
  );
}

/* ─── La libreta del pasante (M2), con tres formas de corregir ─── */
const CSS_LT = `
.tr-enun { margin: 0 0 6px; font-size: 18px; color: #1c2a5c; overflow-x: auto; overflow-y: hidden; max-width: 100%; }
.tr-libreta { min-width: 0; }
.tr-libreta .katex { color: #1c2a5c; }
.tr-libreta .h05-linea { font-size: 17px; overflow-x: auto; }
.tr-tarea { margin: 0 0 2px; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #565C66; }
.tr-libreta .pr-elige button .katex { color: inherit; }
`;
/**
 * paginas: [{ id, titulo, tarea, enun (TeX, separado por «,\quad»), lineas (TeX), mala (índice o null),
 *   porLinea, pregunta, bien, prueba (TeX, separado por «\quad»), y una de:
 *   pedida + tipicos (número exacto) | valor + mostrar + tipicosValor (con tolerancia) |
 *   opciones [{ id, texto, retro }] + correcta (elegir la línea buena) }]
 * portada: { contexto, reto, objetos: [izq, der] } · pistaNoError: retro si dice «No hay error» y sí lo hay.
 * Orden: la primera página fija, las del medio al azar, la última fija.
 */
export function LibretaTrig({ id, paginas, portada, pistaNoError, terminar, onFallo, papel = "coordinador de logística de la delegación" }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [paginas[0], ...barajar(paginas.slice(1, -1)), paginas[paginas.length - 1]]);
  const ronda = useRonda(orden.length, terminar);
  const [hallada, setHallada] = useState(false);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [opc, setOpc] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_FL + CSS_LIB + CSS_GM + CSS_TR + CSS_LT;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: portada.objetos[0], alto: 84 }} mascota={<Conejo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: portada.objetos[1], alto: 88 }} alto={210} />}
        papel={papel} contexto={portada.contexto} reto={portada.reto} />
    );
  }
  const pg = orden[ronda.paso];
  const escribir = hallada && pg.mala !== null && !ronda.resuelto;
  function tocar(k) {
    if (hallada || ronda.resuelto) return;
    if (k === pg.mala) {
      setMarcas((m) => ({ ...m, [k]: "mala" })); setHallada(true); setRetro({ estado: "bien", texto: pg.porLinea[k] });
      if (pg.opciones) setOpc(barajar(pg.opciones));
      return;
    }
    if (k === "no-error") {
      if (pg.mala === null) { setMarcas(Object.fromEntries(pg.lineas.map((_, i) => [i, "bien"]))); setHallada(true); setRetro({ estado: "bien", texto: pg.bien }); ronda.anotar(pg.id, fallos === 0, "no hay error"); return; }
      setFallos((f) => f + 1); onFallo?.({ item: pg.id }); setRetro({ estado: "mal", texto: pistaNoError }); return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: pg.id });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: pg.porLinea[k] });
  }
  function seguir() { setHallada(false); setMarcas({}); setFallos(0); setRetro(null); setOpc(null); ronda.seguir(); }
  const anotar = ({ ok, respuesta, eleccion }) => ronda.anotar(pg.id, ok && fallos === 0, respuesta ?? eleccion);
  const fallo = () => onFallo?.({ item: pg.id });

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <Escena mascota={<Conejo tamano={110} animo={hallada && pg.mala !== null ? "triste" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "libreta-anillada", alto: 52, abajo: 24 }} alto={132} style={{ justifyContent: "flex-start", overflow: "hidden" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Página {ronda.paso + 1} · {pg.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>La libreta del pasante.</p>
        </div>
      </Escena>
      <div className="h05-libreta tr-libreta of-cae" key={pg.id} data-escena>
        <p className="tr-tarea">{pg.tarea}</p>
        {pg.enun.split(",\\quad").map((e, k) => <div className="tr-enun" key={k}><Formula tex={e} /></div>)}
        {pg.lineas.map((l, k) => (
          <button key={k} type="button" className="h05-linea" data-linea={k} data-marca={marcas[k]} disabled={hallada || ronda.resuelto} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}`}><Formula tex={l} /></button>
        ))}
      </div>
      {!hallada && <h2 className="of-consigna">Toca la primera línea con error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {escribir && (
        <>
          <h2 className="of-consigna">{pg.pregunta}</h2>
          {pg.opciones
            ? <div className="tr-elige tr-elige--1 tr-libreta"><Elige key={"q" + pg.id} etiqueta="La línea correcta" correcta={pg.correcta} opciones={(opc ?? pg.opciones).map((o) => ({ id: o.id, texto: o.texto, retro: o.retro }))} onResuelta={anotar} onFallo={fallo} /></div>
            : pg.valor != null
            ? <PreguntaValor key={"q" + pg.id} pedida={pg.valor} mostrar={pg.mostrar} tipicos={pg.tipicosValor ?? []} retroBien={pg.bien} etiqueta="La respuesta correcta" onResuelta={anotar} onFallo={fallo} />
            : <PreguntaNumero key={"q" + pg.id} pedida={pg.pedida} tipicos={pg.tipicos ?? []} retroBien={pg.bien} etiqueta="La respuesta correcta" onResuelta={anotar} onFallo={fallo} />}
        </>
      )}
      {ronda.resuelto && (
        <div className="ea-comprueba of-cae" data-comprueba>
          <Gato tamano={74} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato comprueba</p>
            {pg.prueba.split("\\quad").map((e, k) => <div style={{ fontSize: 17 }} key={k}><Formula tex={e} /></div>)}
          </div>
        </div>
      )}
      {!hallada && !ronda.resuelto && (
        <BarraAccion><button type="button" className="of-boton" onClick={() => tocar("no-error")} data-no-error>No hay error en esta página</button></BarraAccion>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
