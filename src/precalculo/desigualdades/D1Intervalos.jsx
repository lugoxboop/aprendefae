import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { Autoexplicacion, Banda, Enunciado, Ficha, M, Q, pegar } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { FinTras, suave, verAhora } from "../ecuaciones/Q2Lineales.jsx";
import { Teo } from "../../../temas/precalculo/proporciones/piezas/comun/delegacion.jsx";
import { CSS_DG, RectaArmable, RectaConjunto, leer, mismoConjunto, num, pedidaDe } from "../../../temas/precalculo/desigualdades/piezas/comun/intervalos.jsx";
import "../numeros-reales/numeros-reales.css";
import "./desigualdades.css";

/*
 * T8 · D1 · Intervalos   concepto: precalculo/intervalos   id: pc-de-a01-intervalos
 * Plan: temas/precalculo/desigualdades/plan.md (D1). Subtema: intervalos (sesión 35).
 * Bases: recta y orden (T1 N1), conjuntos numéricos (T1 N13).
 * Idea: un mismo conjunto de números se dice de tres formas: desigualdad (4 < t ≤ 10), recta (punto
 *   hueco o lleno) e intervalo ((4, 10]). Paréntesis = el extremo no entra; corchete = sí entra; junto
 *   a ∞ siempre paréntesis.
 * Lo que confunde (plan, E-D1, E-D2): paréntesis contra corchete; [3, ∞]; creer que un intervalo son
 *   sus dos extremos (o solo los enteros); leer (2, 5) como «el 2 y el 5».
 * Formato (plan): FICHA con ejemplos y contraejemplos + SIMULADOR de extremos, con problema antes:
 *   P1 predice y revela (de1-q1): «más de 4 °C y a lo sumo 10 °C»: ¿cuántas temperaturas cumplen?
 *      Los puntos de prueba caen uno a uno en la recta (4,1 · 7,5 · 9,99 · 10; el 4 queda hueco) y se
 *      vuelven la franja: infinitas. Aparecen las tres formas, mismo color por extremo.
 *   P2 simulador: arrastras los extremos y eliges lleno, hueco o ∞ (RectaArmable de Gen); desigualdad
 *      e intervalo cambian juntos. Transferencia abierta (de1-q2): pasaporte que vence en más de 6
 *      meses → (6, ∞).
 *   P3 el error de Teo (de1-q3): «al menos 3 noches» escrito [3, ∞]; la franja corre sin fin y el
 *      corchete del ∞ se vuelve paréntesis (se mueve, regla 7).
 *   P4 tú solo (de1-q4): −3 ≤ t < 2 → [−3, 2) + ficha (definición, 3 ejemplos, 3 contraejemplos).
 * Colores (plan §6): el conjunto (franja, variable, signos de agrupación) cian (.t-lin); los extremos
 *   ámbar (.t-cte). Abierto o cerrado se dice con la FORMA (hueco/lleno, paréntesis/corchete), nunca
 *   solo con color.
 * Mascota (plan §6): sin mascota en la recta; Teo solo en P3, donde es quien se equivoca.
 * Números distintos de los Hacer de Gen (h01: [18, 24], (5, 12], [12, ∞), (−∞, −2)).
 * Fidelidad (regla 10): la franja sobre la recta es exacta para intervalos (plan §1).
 * Respaldo: problema antes de la explicación (Kapur, 2014); varias representaciones enlazadas con el
 *   mismo color (Ainsworth, 2006; Mayer, contigüidad); predice y revela contra el error típico
 *   (Tippett, 2010); autoexplicación (Aleven y Koedinger, 2002); simulador con retroalimentación
 *   inmediata (de Jong y van Joolingen, 1998).
 * Fuente: sílabo FIGO201I, sesión 35; Stewart, Redlin y Watson, Precálculo, §1.1 (intervalos).
 *   Cifras inventadas.
 */

const LIN = "#4FC9E0", CTE = "#F2C14E";
const sol = (t) => `\\textcolor{${LIN}}{${t}}`, ext = (t) => `\\textcolor{${CTE}}{${t}}`;
const nt = (v) => (v === Infinity ? "\\infty" : v === -Infinity ? "-\\infty" : num(v).replace("−", "-").replace(",", "{,}"));

/* Las dos formas escritas de un tramo { a, b, ac, bc }, con el mismo color por papel. */
export function texDes({ a, b, ac, bc }, v = "x") {
  const x = sol(v);
  if (a === -Infinity && b === Infinity) return `${x} \\in \\mathbb{R}`;
  if (a === -Infinity) return `${x} ${bc ? "\\le" : "<"} ${ext(nt(b))}`;
  if (b === Infinity) return `${x} ${ac ? "\\ge" : ">"} ${ext(nt(a))}`;
  return `${ext(nt(a))} ${ac ? "\\le" : "<"} ${x} ${bc ? "\\le" : "<"} ${ext(nt(b))}`;
}
export function texInt({ a, b, ac, bc }) {
  const ab = a !== -Infinity && ac ? "[" : "(", ci = b !== Infinity && bc ? "]" : ")";
  return `${sol(ab)}${ext(nt(a))},\\ ${ext(nt(b))}${sol(ci)}`;
}

/* La recta del tramo: franja cian; extremos ámbar, huecos o llenos. */
function RectaTramo({ t, min, max, rotulos, puntos = [], titulo }) {
  const pts = [...puntos];
  if (t.a !== -Infinity) pts.push({ id: "ea", x: t.a, color: "k", lleno: t.ac, etiqueta: num(t.a) });
  if (t.b !== Infinity) pts.push({ id: "eb", x: t.b, color: "k", lleno: t.bc, etiqueta: num(t.b) });
  return <RectaConjunto min={min} max={max} rotulos={rotulos} partes={[t]} puntos={pts} titulo={titulo} />;
}

/* Las tres formas del mismo conjunto, una debajo de otra (la recta en medio). */
function TresFormas({ t, v, min, max, rotulos, titulo, clase = "" }) {
  return (
    <div className={`de-formas ${clase}`}>
      <p><span className="de-lado">Desigualdad</span><span className="de-sin-corte"><M t={texDes(t, v)} /></span></p>
      <div className="de-recta"><span className="de-lado">Recta</span><RectaTramo t={t} min={min} max={max} rotulos={rotulos} titulo={titulo} /></div>
      <p><span className="de-lado">Intervalo</span><span className="de-sin-corte de-int"><M t={texInt(t)} /></span></p>
    </div>
  );
}

/*
 * Campo de intervalo con teclas, al estilo de las piezas de Precálculo (EntradaMate). Lee con el mismo
 * revisor de conjuntos que los Hacer de Gen (leer / mismoConjunto de Cálculo 1): corrigen igual.
 */
export const TECLAS_INT = [["(", "("], ["[", "["], [")", ")"], ["]", "]"], [",", ", "], ["−", "−"], ["∞", "∞"], ["⌫", null]];
export function EntradaIntervalo({ q, pedida, tipicos = [], alAcertar, onBien, etiqueta = "Tu intervalo", teclas = TECLAS_INT, claseTeclas = "de-teclas", antes = null }) {
  const [texto, setTexto] = useState("");
  const [res, setRes] = useState(null);
  const campo = useRef(null);
  const banda = useRef(null);
  const fin = res?.tipo === "bien";
  const meta = pedidaDe(pedida);
  useEffect(() => {
    if (!res) return undefined;
    const t = setTimeout(() => banda.current?.scrollIntoView({ block: "nearest", behavior: suave() ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t);
  }, [res]);
  const poner = (ins) => {
    if (ins === null) setTexto((s) => s.replace(/,\s$/, ",").slice(0, -1));
    else setTexto((s) => s + ins);
    setRes(null);
    campo.current?.focus({ preventScroll: true });
  };
  const comprobar = () => {
    const s = texto.trim();
    let r;
    const previo = antes?.(s);
    if (previo) r = previo;
    else if (/[<>≤≥]/.test(s)) r = { tipo: "casi", texto: "Eso es la desigualdad. Escríbela como intervalo: con paréntesis o corchetes, como (−1, 8]." };
    else if (/^\s*[([]\s*[^,]+,\s*[^,]+[)\]]\s*$/.test(s) && !leer(s)) r = { tipo: "error", texto: "El menor va primero, a la izquierda: así se lee la recta." };
    else {
      const l = leer(s);
      if (!l) r = { tipo: "error", texto: "No alcanzo a leerlo. Escribe dos extremos entre paréntesis o corchetes, como (−1, 8]." };
      else if (l.aviso === "infinito-cerrado") r = { tipo: "error", texto: "Junto a ∞ va siempre paréntesis: ningún número llega a ∞, así que no se puede incluir." };
      else if (mismoConjunto(l.partes, meta)) r = { tipo: "bien", texto: alAcertar };
      else {
        const tip = tipicos.find((t) => { const p = leer(t.resp); return p && mismoConjunto(l.partes, p.partes); });
        r = tip ? { tipo: "error", texto: tip.retro } : { tipo: "error", texto: "Ese no es el conjunto. Prueba un número de tu intervalo en la regla: ¿la cumple?" };
      }
    }
    setRes(r);
    if (r.tipo === "bien") onBien?.();
  };
  return (
    <div className="pc-entrada">
      <Enunciado q={q} datos={false} />
      <label htmlFor={`${q.id}-campo`} className="pc-rotulo">{etiqueta}</label>
      <div className="pc-campo-fila">
        <input id={`${q.id}-campo`} ref={campo} className="pc-campo" value={texto} readOnly={fin} placeholder="(−1, 8]" inputMode="decimal"
          autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
          onChange={(ev) => { setTexto(ev.target.value); setRes(null); }} onKeyDown={(ev) => { if (ev.key === "Enter" && texto) comprobar(); }} />
        <button type="button" className="pc-boton pc-boton-chico" onClick={comprobar} disabled={!texto.trim() || fin}>Comprobar</button>
      </div>
      <div className={`pc-teclas ${claseTeclas}`} role="group" aria-label="Símbolos de intervalo">
        {teclas.map(([l, ins]) => (
          <button key={l} type="button" className="pc-tecla" aria-label={{ "(": "Paréntesis que abre", "[": "Corchete que abre", ")": "Paréntesis que cierra", "]": "Corchete que cierra", ",": "Coma", "−": "Menos", "∞": "Infinito", "∪": "Unión", "∅": "Conjunto vacío", "⌫": "Borrar" }[l]}
            onClick={() => poner(ins)} disabled={fin}>{l}</button>
        ))}
      </div>
      {res && <div ref={banda} style={{ scrollMarginBottom: 96 }}><Banda tipo={res.tipo}>{pegar(res.texto)}</Banda></div>}
    </div>
  );
}

/* ── P1 · ¿Cuántas temperaturas cumplen? (predice y revela) ───────────── */
const AGUA = { a: 4, b: 10, ac: false, bc: true };
const PRUEBAS = [
  { x: 4.1, rot: "4,1", ok: true }, { x: 7.5, rot: "7,5", ok: true }, { x: 9.99, rot: "9,99", ok: true },
  { x: 10, rot: "10", ok: true }, { x: 4, rot: "4", ok: false },
];
const ROT_P1 = [0, 2, 4, 6, 8, 10, 12, 14];
function P1Cuantas({ listo }) {
  const q = Q("de1-q1");
  const [op, setOp] = useState(null);
  const [fase, setFase] = useState(0);
  const piz = useRef(null);
  useEffect(() => {
    if (!op) return undefined;
    const t0 = verAhora(piz.current, "start", suave() ? 1400 : 30);
    const paso = suave() ? 650 : 20, arranque = suave() ? 2100 : 40;
    const ts = Array.from({ length: PRUEBAS.length + 1 }, (_, k) => setTimeout(() => setFase(k + 1), arranque + k * paso));
    return () => { clearTimeout(t0); ts.forEach(clearTimeout); };
  }, [op]);
  /* Al caer los últimos puntos y al pintarse la franja, la pizarra baja entera a la vista (sobre la barra). */
  useEffect(() => {
    if (fase < PRUEBAS.length) return undefined;
    const t = verAhora(piz.current, "end", 40);
    return () => clearTimeout(t);
  }, [fase]);
  const vistos = PRUEBAS.slice(0, Math.min(fase, PRUEBAS.length));
  const franja = fase > PRUEBAS.length;
  return (
    <>
      <Enunciado q={q} datos={false} />
      <div className="de-pred"><PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} /></div>
      {op && (
        <div ref={piz} className="pc-pizarra de-sim" style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">{franja ? "Todas las que cumplen" : "Probemos temperaturas"}</span>
          <div className="de-chips" aria-live="polite">
            {vistos.map((p) => (
              <span key={p.rot} className="de-chip" data-ok={p.ok ? "1" : "0"} aria-label={`${p.rot} grados: ${p.ok ? "cumple" : "no cumple"}`}>{p.rot} {p.ok ? "✓" : "✗"}</span>
            ))}
          </div>
          {vistos.length === PRUEBAS.length && <p className="de-nota">El 4 no es «más de 4»: queda fuera.</p>}
          {franja ? (
            <TresFormas t={AGUA} v="t" min={0} max={14} rotulos={ROT_P1} titulo="Recta de 0 a 14: franja de 4 a 10, con 4 hueco y 10 lleno" clase="de-entra" />
          ) : (
            <RectaConjunto min={0} max={14} rotulos={ROT_P1} partes={[]}
              puntos={vistos.map((p) => (p.ok ? { id: p.rot, x: p.x, color: "e" } : { id: p.rot, x: p.x, color: "k", lleno: false }))}
              titulo={`Recta de 0 a 14 con ${vistos.length} temperaturas de prueba`} />
          )}
        </div>
      )}
      {franja && (
        <AlaVistaTras ms={1800}>
          <p className="pc-porque">Entre 4 y 10 hay <strong>infinitos</strong> números: 4,1; 4,01; 4,001… No se pueden contar: se dibuja el pedazo de recta. El 4 no cumple (punto <strong>hueco</strong>); el 10 sí (punto <strong>lleno</strong>).</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · Mueve los extremos (simulador) ───────────────────────────────── */
const ROT_P2 = [-6, -4, -2, 0, 2, 4, 6, 8, 10];
function P2Extremos({ listo }) {
  const [t, setT] = useState({ a: -2, b: 5, ac: true, bc: false });
  const [hecho, setHecho] = useState({ mover: false, tipo: false, inf: false });
  const [bien, setBien] = useState(false);
  const preg = useRef(null);
  const cambiar = (n) => {
    setHecho((h) => ({
      mover: h.mover || (n.a !== t.a && n.a !== -Infinity && t.a !== -Infinity) || (n.b !== t.b && n.b !== Infinity && t.b !== Infinity),
      tipo: h.tipo || n.ac !== t.ac || n.bc !== t.bc,
      inf: h.inf || n.a === -Infinity || n.b === Infinity,
    }));
    setT(n);
  };
  const listos = hecho.mover && hecho.tipo && hecho.inf;
  useEffect(() => { if (listos) { const k = verAhora(preg.current, "start", suave() ? 1100 : 30); return () => clearTimeout(k); } return undefined; }, [listos]);
  const faltan = [!hecho.mover && "arrastra un extremo", !hecho.tipo && "cambia uno de lleno a hueco (o al revés)", !hecho.inf && "manda un lado a ∞ o a −∞"].filter(Boolean);
  return (
    <>
      <p className="pc-contexto">Las tres formas dicen lo mismo. Arrastra los extremos de la franja y elige en cada uno: <strong>●</strong> lo incluye, <strong>○</strong> no lo incluye, <strong>∞</strong> no tiene fin.</p>
      <div className="pc-pizarra de-sim">
        <style>{CSS_DG}</style>
        <span className="pc-rotulo">Tu franja</span>
        <div className="de-formas" aria-live="polite">
          <p><span className="de-lado">Desigualdad</span><span className="de-sin-corte"><M t={texDes(t)} /></span></p>
          <p><span className="de-lado">Intervalo</span><span className="de-sin-corte de-int"><M t={texInt(t)} /></span></p>
        </div>
        <RectaArmable min={-6} max={10} valor={t} onCambio={cambiar} />
        {!listos && <p className="de-nota">{pegar(`Te falta: ${faltan.join("; ")}.`)}</p>}
      </div>
      <div ref={preg} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {listos && (
          <>
            <div className="de-aire"><Banda tipo="bien">Punto lleno, ≤ y corchete van juntos; punto hueco, &lt; y paréntesis también.</Banda></div>
            <EntradaIntervalo q={Q("de1-q2")} pedida="(6,∞)" onBien={() => { setBien(true); listo(); }}
              alAcertar="Eso: «más de 6» deja fuera el 6 (paréntesis) y no tiene tope (hasta ∞, con paréntesis)."
              tipicos={[
                { resp: "[6,∞)", retro: "«Más de 6» deja fuera el 6: con 6 meses justos no sirve. Paréntesis en 6." },
                { resp: "(-∞,6)", retro: "Al revés: sirven los que vencen en MÁS de 6 meses, hacia la derecha." },
                { resp: "(-∞,6]", retro: "Al revés: sirven los que vencen en más de 6 meses, hacia la derecha, y sin el 6." },
              ]} />
          </>
        )}
      </div>
      {bien && (
        <AlaVistaTras ms={1300}>
          <div className="pc-pizarra de-sim">
            <TresFormas t={{ a: 6, b: Infinity, ac: false, bc: false }} v="m" min={0} max={14} rotulos={ROT_P1} titulo="Recta: franja desde 6, hueco, hacia la derecha sin fin" />
          </div>
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · El intervalo de Teo (autoexplicación) ───────────────────────── */
/* El cierre del ∞ es un símbolo que se MUEVE: el corchete sale hacia arriba y el paréntesis entra (regla 7). */
function IntervaloTeo({ corregido }) {
  return (
    <p className="de-teo-int" aria-label={corregido ? "Corregido: corchete 3, infinito, paréntesis" : "Lo que escribió Teo: corchete 3, infinito, corchete"}>
      <M t={`${sol("[")}${ext("3")},\\ ${ext("\\infty")}`} />
      <span className="de-cierre" data-corregido={corregido ? "1" : "0"}>
        <span className="de-cierre-viejo"><M t={sol("]")} /></span>
        <span className="de-cierre-nuevo"><M t={sol(")")} /></span>
      </span>
    </p>
  );
}
function P3Teo({ listo }) {
  const q = Q("de1-q3");
  const [bien, setBien] = useState(false);
  const [mov, setMov] = useState(false);
  const piz = useRef(null);
  useEffect(() => {
    if (!bien) return undefined;
    const t1 = verAhora(piz.current, "start", suave() ? 1400 : 30);
    const t2 = setTimeout(() => setMov(true), suave() ? 2300 : 60);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [bien]);
  return (
    <>
      <p className="pc-contexto">{pegar(`${q.rol} ${q.situacion}`)}</p>
      <div className="pc-fila-mascota de-teo">
        <Teo tamano={60} titulo="Teo, el pasante" />
        <div className="pc-pizarra" aria-label="La nota de Teo">
          <span className="pc-rotulo">La nota de Teo</span>
          <IntervaloTeo corregido={false} />
        </div>
      </div>
      <Autoexplicacion pregunta={q.pregunta} opciones={q.opciones} onBien={() => setBien(true)} />
      <div ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
        {bien && (
          <div className="pc-pizarra de-sim">
            <span className="pc-rotulo">{mov ? "Corregido" : "La franja de «al menos 3»"}</span>
            <RectaTramo t={{ a: 3, b: Infinity, ac: true, bc: false }} min={0} max={10} rotulos={[0, 2, 4, 6, 8, 10]} titulo="Recta: franja desde 3, lleno, hacia la derecha sin fin" />
            <p className="de-nota de-flecha">{"La franja sigue → sin fin: 10, 100, 1\u00A0000\u00A0000 noches… ninguna es ∞."}</p>
            <IntervaloTeo corregido={mov} />
          </div>
        )}
      </div>
      {mov && (
        <AlaVistaTras ms={1600}>
          <p className="pc-porque">∞ no es un número: dice que la franja <strong>no tiene fin</strong>. Ningún número llega allá, así que no se puede incluir: junto a ∞ va siempre <strong>paréntesis</strong>. El 3 sí cumple «al menos 3»: corchete.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P4 · Tú solo + ficha ─────────────────────────────────────────────── */
function P4Solo({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra de-regla" aria-label="La alerta de clima: menos 3 menor o igual que t menor que 2">
        <span className="pc-rotulo">Tú solo · la alerta de clima</span>
        <p className="de-centro"><M t={texDes({ a: -3, b: 2, ac: true, bc: false }, "t")} /></p>
      </div>
      <EntradaIntervalo q={Q("de1-q4")} pedida="[-3,2)" onBien={() => { setBien(true); listo(); }}
        alAcertar="Eso: −3 ≤ t incluye el −3 (corchete) y t < 2 deja fuera el 2 (paréntesis)."
        tipicos={[
          { resp: "(-3,2]", retro: "Al revés: ≤ va con el −3 (lo incluye: corchete) y < con el 2 (paréntesis)." },
          { resp: "[-3,2]", retro: "t < 2: con 2 °C justos no hay alerta. Paréntesis en 2." },
          { resp: "(-3,2)", retro: "−3 ≤ t: con −3 °C sí hay alerta. Corchete en −3." },
        ]} />
      {bien && (
        <AlaVista>
          <div className="pc-pizarra de-sim">
            <TresFormas t={{ a: -3, b: 2, ac: true, bc: false }} v="t" min={-6} max={6} rotulos={[-6, -4, -2, 0, 2, 4, 6]} titulo="Recta: franja de −3, lleno, a 2, hueco" />
          </div>
          <Ficha titulo="Intervalo" boton="Ver la ficha: intervalo"
            definicion={<>Un <strong>intervalo</strong> es el conjunto de <strong>todos</strong> los números reales entre dos extremos <M t="a < b" />. El <strong>paréntesis</strong> deja fuera el extremo (punto hueco); el <strong>corchete</strong> lo incluye (punto lleno). Con <M t="\infty" /> o <M t="-\infty" /> no hay fin de ese lado, y va siempre paréntesis.</>}
            ejemplos={[
              { tex: `${texDes(AGUA, "t")} \\;\\leftrightarrow\\; ${texInt(AGUA)}`, nota: "Más de 4 y a lo sumo 10: 4 fuera, 10 dentro." },
              { tex: `${texDes({ a: 3, b: Infinity, ac: true, bc: false }, "n")} \\;\\leftrightarrow\\; ${texInt({ a: 3, b: Infinity, ac: true, bc: false })}`, nota: "Al menos 3: desde 3, sin fin." },
              { tex: `${texDes({ a: -Infinity, b: 2, ac: false, bc: false })} \\;\\leftrightarrow\\; ${texInt({ a: -Infinity, b: 2, ac: false, bc: false })}`, nota: "Menos de 2: todo lo de la izquierda del 2." },
            ]}
            contraejemplos={[
              { tex: "[3,\\ \\infty]", nota: "Mal: ∞ no es un número; no se incluye. Es [3, ∞)." },
              { tex: "(2,\\ 5) = \\{2,\\ 5\\}", nota: "Mal: (2, 5) son todos los números entre 2 y 5, sin el 2 ni el 5." },
              { tex: "(10,\\ 4]", nota: "Mal: el menor va primero, como en la recta: [4, 10)." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const D1 = {
  id: "pc-de-a01-intervalos",
  etiqueta: "precalculo/intervalos",
  titulo: "Intervalos",
  pantallas: [
    { C: P1Cuantas, titulo: "¿Cuántas temperaturas cumplen?" },
    { C: P2Extremos, titulo: "Tres formas, un conjunto" },
    { C: P3Teo, titulo: "La nota de Teo" },
    { C: P4Solo, titulo: "Tú solo: la alerta de clima" },
  ],
};

export default function D1Intervalos(props) {
  return <Aprender rotulo="Desigualdades · D1" titulo={D1.titulo} etiqueta={D1.etiqueta} pantallas={D1.pantallas} {...props} />;
}
