import { useEffect, useId, useRef, useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import "./c1.css";
import BarraAccion from "../../../src/materias/BarraAccion.jsx";
import Mascota from "../../../src/components/Mascota.jsx";
import { leerNumero, leerConjunto, mismoConjunto, mismaRecta, conjuntoATex, mismaExpresion } from "./revisar.js";

/*
 * Piezas comunes de los Aprender de Cálculo 1 (Noether).
 * Mismo diseño que el piloto de Precálculo (temas/sistema-visual.md), con el
 * código de colores de cálculo (plan-curso.md §4). Versión mínima y aislada:
 * cuando la Célula A tenga Formula con color, teclado y graficador comunes,
 * este archivo pasa a reexportarlos.
 */

/* ── Colores por papel, para escribir LaTeX sin ruido ──────────────── */
export const E = (s) => `\\htmlClass{t-lin}{${s}}`;   // entrada (cian)
export const S = (s) => `\\htmlClass{t-cuad}{${s}}`;  // salida (violeta)
export const P = (s) => `\\htmlClass{t-fac}{${s}}`;   // pendiente / lo que cambia (rosa)
export const K = (s) => `\\htmlClass{t-cte}{${s}}`;   // constante (ámbar)

const cache = new Map();
export function texAHtml(tex, bloque = false) {
  const clave = (bloque ? "B" : "L") + tex;
  if (cache.has(clave)) return cache.get(clave);
  let html;
  try {
    html = katex.renderToString(tex, { displayMode: bloque, throwOnError: false, strict: "ignore", output: "htmlAndMathml", trust: (c) => c.command === "\\htmlClass" });
  } catch { html = tex; }
  cache.set(clave, html);
  return html;
}

/** Fórmula. `bloque`: centrada a 22 px (encoge con la pantalla para que no se corte a 320). `lectura`: cómo se lee en voz alta. */
export function F({ t, bloque = false, lectura, chica = false }) {
  return (
    <span className="c1-formula" role={lectura ? "math" : undefined} aria-label={lectura}
      style={{ display: bloque ? "block" : "inline", textAlign: bloque ? "center" : undefined, fontSize: bloque ? (chica ? "min(18px, 4.8vw)" : "min(22px, 5.6vw)") : undefined, overflowX: bloque ? "auto" : undefined, overflowY: "hidden" }}
      dangerouslySetInnerHTML={{ __html: texAHtml(t, bloque) }} />
  );
}

/* ── Banda de devolución (forma + texto, no solo color) ───────────── */
const Ico = {
  bien: <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="var(--c1-ok)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  casi: <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="var(--c1-warn)" strokeWidth="2.4" /><path d="M12 7v6M12 16.5v.5" stroke="var(--c1-warn)" strokeWidth="2.4" strokeLinecap="round" /></svg>,
  error: <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="var(--c1-err)" strokeWidth="2.6" strokeLinecap="round" /></svg>,
};
export function Banda({ tipo = "bien", children }) {
  return <p className="c1-banda" data-tipo={tipo} role="status">{Ico[tipo]}<span>{children}</span></p>;
}

/* ── Enunciado: rol → situación → datos → pregunta (preguntas-claras.md) ─ */
export function Enunciado({ rol, situacion, datos, pregunta, children }) {
  const contexto = [rol, situacion].filter(Boolean).join(" ");
  return (
    <div className="c1-enunciado">
      {contexto && <p className="c1-contexto">{contexto}</p>}
      {datos && <div className="c1-pizarra c1-datos"><F t={datos} bloque chica /></div>}
      {children}
      {pregunta && <p className="c1-pregunta">{pregunta}</p>}
    </div>
  );
}

/* ── Opciones: predice y revela, autoexplicación ───────────────────── */
/*
 * `compromiso`: en un «predice y revela» el estudiante elige una sola vez y
 * luego se revela (aunque haya fallado): la predicción equivocada y refutada
 * es la que se recuerda (Butterfield y Metcalfe, 2001). Sin compromiso, puede
 * reintentar hasta acertar (autoexplicación con menú, Aleven y Koedinger, 2002).
 */
export function Opciones({ pregunta, opciones, onBien, onElegir, compromiso = false }) {
  const [elegida, setElegida] = useState(null);
  const op = elegida != null ? opciones[elegida] : null;
  const cerrada = compromiso && elegida != null;
  return (
    <div className="c1-opciones" role="group" aria-label={typeof pregunta === "string" ? pregunta : undefined}>
      {pregunta && <p className="c1-pregunta">{pregunta}</p>}
      {opciones.map((o, i) => (
        <button key={i} type="button" className="c1-opcion" aria-pressed={elegida === i} data-bien={o.bien ? "1" : "0"} disabled={cerrada && elegida !== i}
          onClick={() => { if (cerrada) return; setElegida(i); onElegir?.(i, o); if (o.bien || compromiso) onBien?.(o.bien); }}>
          {o.tex ? <F t={o.tex} /> : o.texto}
        </button>
      ))}
      {op && <Banda tipo={op.bien ? "bien" : "error"}>{op.devolucion}</Banda>}
    </div>
  );
}

/* ── Segmentado (dos o tres modos) ─────────────────────────────────── */
export function Seg({ opciones, valor, onCambio, etiqueta }) {
  return (
    <div className="c1-seg" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.v} type="button" aria-pressed={valor === o.v} onClick={() => onCambio(o.v)}>{o.l}</button>
      ))}
    </div>
  );
}

/* ── Deslizador ────────────────────────────────────────────────────── */
export function Deslizador({ etiqueta, valor, min, max, paso = 1, onCambio, formato = (v) => v, color }) {
  const id = useId();
  return (
    <div className="c1-control" style={{ gridTemplateColumns: "1fr auto" }}>
      <label htmlFor={id}>{etiqueta}</label>
      <output htmlFor={id} className="c1-dato" style={{ fontWeight: 600, fontSize: 18, color }}>{formato(valor)}</output>
      <input id={id} type="range" className="c1-deslizador" style={{ gridColumn: "1 / -1", accentColor: color }} min={min} max={max} step={paso} value={valor}
        onChange={(e) => onCambio(Number(e.target.value))} />
    </div>
  );
}

/* ── Respuesta abierta: número, intervalo o recta ─────────────────── */
const TECLAS = {
  numero: ["−", ",", "/"],
  intervalo: ["(", ")", "[", "]", "∞", "−", ",", "∪", "<", "≤", ">", "≥"],
  recta: ["x", "y", "=", "(", ")", "−", "+", "/"],
  expresion: ["x", "a", "h", "(", ")", "^", "²", "+", "−", "/"],
};

/*
 * tipo: "numero" | "intervalo" | "recta".
 * correcta: número | texto del conjunto | { m, b } o { vertical } | expresión. otras: más respuestas válidas.
 * tipicos: [{ resp, mensaje }] para nombrar el error típico (se compara igual que la correcta).
 * teclas: otras teclas para el teclado (p. ej. ["x", "e", "^", "ln", "(", ")"]).
 * tolerancia: para respuestas redondeadas (p. ej. 0,05 acepta 11,55 y 11,6 si la exacta es 11,552).
 */
export function Respuesta({ tipo = "numero", correcta, otras = [], tipicos = [], alAcertar, etiqueta = "Tu respuesta", placeholder, tolerancia = 1e-6, teclas, onBien, onFallo }) {
  const [texto, setTexto] = useState("");
  const [res, setRes] = useState(null);
  const ref = useRef(null);
  const id = useId();
  const poner = (t) => { setTexto((s) => s + (t === "∪" ? " ∪ " : t === "²" ? "^2" : t)); setRes(null); ref.current?.focus({ preventScroll: true }); };
  const borrar = () => { setTexto((s) => s.trimEnd().slice(0, -1)); setRes(null); };

  const igual = (escrito, objetivo) => {
    if (tipo === "numero") { const n = leerNumero(escrito); return Number.isFinite(n) && Math.abs(n - objetivo) <= tolerancia; }
    if (tipo === "intervalo") { const a = leerConjunto(escrito); const b = leerConjunto(objetivo); return a && b && mismoConjunto(a.partes, b.partes); }
    if (tipo === "expresion") return mismaExpresion(escrito, objetivo);
    return mismaRecta(escrito, objetivo).ok;
  };
  const comprobar = () => {
    let r;
    if ([correcta, ...otras].some((c) => igual(texto, c))) {
      const aviso = tipo === "intervalo" && leerConjunto(texto)?.aviso;
      r = { tipo: aviso ? "casi" : "bien", msg: aviso ? "El conjunto es ese, pero ∞ no es un número: nunca se alcanza, así que siempre lleva paréntesis." : (alAcertar ?? "Bien.") };
    } else {
      const t = tipicos.find((x) => igual(texto, x.resp));
      const leible = tipo === "numero" ? Number.isFinite(leerNumero(texto)) : tipo === "intervalo" ? Boolean(leerConjunto(texto)) : tipo === "expresion" ? mismaExpresion(texto, texto) : mismaRecta(texto, { m: 0, b: 0 }).leida;
      r = { tipo: "error", msg: t ? t.mensaje : leible ? "Todavía no. Revisa el paso anterior y prueba con un número." : LEER[tipo] };
      onFallo?.();
    }
    setRes(r);
    if (r.tipo === "bien" || r.tipo === "casi") onBien?.(texto);
  };
  const fin = res?.tipo === "bien" || res?.tipo === "casi";
  const vista = tipo === "intervalo" ? leerConjunto(texto) : null;
  return (
    <div className="c1-entrada">
      <label htmlFor={id} className="c1-rotulo">{etiqueta}</label>
      <div className="c1-campo-fila">
        <input id={id} ref={ref} readOnly={fin} className="c1-campo" value={texto} placeholder={placeholder ?? PISTA[tipo]} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
          inputMode={tipo === "numero" ? "decimal" : "text"} onChange={(e) => { setTexto(e.target.value); setRes(null); }} onKeyDown={(e) => { if (e.key === "Enter" && texto) comprobar(); }} />
        <button type="button" className="c1-boton c1-boton-chico" onClick={comprobar} disabled={!texto || fin}>Comprobar</button>
      </div>
      {!fin && (
        <div className="c1-teclas" role="group" aria-label="Símbolos" style={{ gridTemplateColumns: `repeat(${Math.min((teclas ?? TECLAS[tipo]).length + 1, 7)}, 1fr)` }}>
          {(teclas ?? TECLAS[tipo]).map((t) => <button key={t} type="button" className="c1-tecla" onClick={() => poner(t)}>{t}</button>)}
          <button type="button" className="c1-tecla" aria-label="Borrar" onClick={borrar}>⌫</button>
        </div>
      )}
      {tipo === "intervalo" && texto && (
        <div className="c1-vista" aria-hidden="true">{vista ? <F t={conjuntoATex(vista.partes)} /> : <span className="c1-vista-vacia">Escribe un intervalo, por ejemplo [2, ∞)</span>}</div>
      )}
      {res && <Banda tipo={res.tipo}>{res.msg}</Banda>}
    </div>
  );
}
const PISTA = { numero: "Un número", intervalo: "Ej.: (−∞, 4]", recta: "Ej.: y = 2x + 1", expresion: "Ej.: 2(a + h) + 1" };
const LEER = {
  numero: "No alcanzo a leer un número. Escríbelo solo, sin unidades.",
  intervalo: "No alcanzo a leerlo. Usa paréntesis o corchetes y una coma: (2, 5].",
  recta: "No alcanzo a leerla. Escríbela con un solo «=», por ejemplo y = 2x + 1.",
  expresion: "No alcanzo a leerla. Revisa que cada paréntesis abra y cierre.",
};

/* ── Ficha: la definición formal, aparte (hoja inferior con <dialog>) ─ */
export function Ficha({ titulo, definicion, ejemplos = [], contraejemplos = [], boton = "Ver la definición" }) {
  const ref = useRef(null);
  const tid = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return undefined;
    const fuera = (ev) => { if (ev.target === d) d.close(); };
    d.addEventListener("click", fuera);
    return () => d.removeEventListener("click", fuera);
  }, []);
  const item = (x, i, si) => (
    <div className="c1-ficha-item" key={(si ? "e" : "c") + i}>
      {si ? <svg width="20" height="20" viewBox="0 0 24 24" aria-label="Sí"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="var(--c1-ok)" strokeWidth="2.6" strokeLinecap="round" /></svg>
        : <svg width="20" height="20" viewBox="0 0 24 24" aria-label="No"><path d="M6 6l12 12M18 6L6 18" stroke="var(--c1-err)" strokeWidth="2.6" strokeLinecap="round" /></svg>}
      <div><F t={x.tex} /><small>{x.nota}</small></div>
    </div>
  );
  return (
    <>
      <button type="button" className="c1-enlace" onClick={() => ref.current?.showModal()}>{boton}</button>
      <dialog ref={ref} className="c1-ficha c1" aria-labelledby={tid}>
        <div className="c1-ficha-cuerpo">
          <span className="c1-rotulo">Ficha</span>
          <h2 id={tid}>{titulo}</h2>
          <div className="c1-ficha-def">{definicion}</div>
          {ejemplos.length > 0 && <div className="c1-ficha-lista" aria-label="Ejemplos">{ejemplos.map((x, i) => item(x, i, true))}</div>}
          {contraejemplos.length > 0 && <div className="c1-ficha-lista" aria-label="Contraejemplos">{contraejemplos.map((x, i) => item(x, i, false))}</div>}
          <form method="dialog"><button className="c1-boton" style={{ width: "100%" }}>Cerrar</button></form>
        </div>
      </dialog>
    </>
  );
}

/* ── Ejemplo resuelto paso a paso, que se retira ───────────────────── */
/*
 *   pasos: [{ tex | nodo+resumen, porque, pregunta?: {texto, opciones}, hueco?: {tipo, correcta, tipicos, pide} }]
 * Un paso por toque; los anteriores quedan arriba, en pequeño (máx. 2), para
 * no perder el hilo sin llenar la pantalla a 320 px. Un paso con `hueco` no
 * se muestra hasta que el estudiante lo escribe (Renkl y Atkinson: retirada).
 */
export function PasoAPaso({ pasos, onFin, onFallo }) {
  const [i, setI] = useState(0);
  const [ok, setOk] = useState(() => pasos.map((p) => !p.pregunta && !p.hueco));
  const paso = pasos[i];
  const marcar = () => setOk((r) => r.map((v, k) => (k === i ? true : v)));
  const hueco = paso.hueco && !ok[i];
  const ultimo = i === pasos.length - 1;
  useEffect(() => { if (ultimo && ok[i]) onFin?.(); }, [ultimo, ok, i, onFin]);
  const previos = pasos.slice(Math.max(0, i - 2), i);
  return (
    <div className="c1-pasos">
      <div className="c1-pizarra">
        {previos.map((p, k) => (
          <div className="c1-paso-prev" key={i - previos.length + k}>
            <span className="c1-paso-num">{i - previos.length + k + 1}</span>
            <span style={{ fontSize: 17, color: "var(--c1-ink2)", minWidth: 0, overflowX: "auto" }}>{p.nodo ? (p.resumen ?? "") : <F t={p.tex} />}</span>
          </div>
        ))}
        <div className="c1-paso-prev c1-entra" key={`a${i}-${hueco ? "h" : "v"}`}>
          <span className="c1-paso-num">{i + 1}</span>
          {hueco ? <span className="c1-hueco" style={{ flex: 1 }}>Te toca</span> : paso.nodo ? <div style={{ flex: 1, minWidth: 0 }}>{paso.nodo}</div> : <span style={{ fontSize: 21, minWidth: 0, overflowX: "auto" }}><F t={paso.tex} /></span>}
        </div>
      </div>
      {hueco ? (
        <>
          <p className="c1-porque"><strong>Te toca:</strong> {paso.hueco.pide}</p>
          <Respuesta key={`r${i}`} {...paso.hueco} etiqueta="Tu paso" onBien={() => setTimeout(marcar, 650)} onFallo={onFallo} />
        </>
      ) : (
        <>
          {paso.porque && <p className="c1-porque">{paso.porque}</p>}
          {paso.pregunta && !ok[i] && <Opciones key={`o${i}`} pregunta={paso.pregunta.texto} opciones={paso.pregunta.opciones} onBien={marcar} />}
          {paso.pregunta && ok[i] && <Banda tipo="bien">{paso.pregunta.opciones.find((o) => o.bien)?.devolucion}</Banda>}
        </>
      )}
      {!ultimo && (
        <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} disabled={!ok[i]} onClick={() => setI(i + 1)}>Siguiente paso</button>
      )}
    </div>
  );
}

/* ── El marco de un Aprender ───────────────────────────────────────── */
/*
 * <Aprender rotulo titulo etiqueta pantallas terminar />
 * Cada pantalla: { titulo?, C, libre? }. C recibe { listo, onFallo } y llama
 * listo() cuando el estudiante hizo lo que la pantalla pide. Contrato de la
 * plataforma (paquete-de-tema.md §3): al final, terminar(); la barra del
 * botón principal va en BarraAccion.
 */
export function Aprender({ rotulo, titulo, etiqueta, pantallas, terminar, onFallo }) {
  const [i, setI] = useState(0);
  const [hechas, setHechas] = useState(() => pantallas.map((p) => Boolean(p.libre)));
  const zona = useRef(null);
  const Pn = pantallas[i];
  const ultima = i === pantallas.length - 1;
  useEffect(() => { zona.current?.focus({ preventScroll: true }); if (i > 0) window.scrollTo({ top: 0 }); }, [i]);
  const listo = () => setHechas((h) => (h[i] ? h : h.map((v, k) => (k === i ? true : v))));
  return (
    <div className="c1" data-etiqueta={etiqueta}>
      <div className="c1-aprender">
        <div className="c1-cabeza">
          <span className="c1-rotulo">{rotulo}</span>
          <div className="c1-progreso" aria-label={`Pantalla ${i + 1} de ${pantallas.length}`}>
            {pantallas.map((_, k) => <span key={k} data-hecho={k < i ? "1" : undefined} data-actual={k === i ? "1" : undefined} />)}
          </div>
        </div>
        <section className="c1-pantalla" ref={zona} tabIndex={-1} aria-labelledby="c1-titulo" style={{ outline: "none" }}>
          <h2 id="c1-titulo" className="c1-titulo">{Pn.titulo || titulo}</h2>
          <Pn.C key={i} listo={listo} onFallo={onFallo} />
        </section>
      </div>
      <BarraAccion>
        <div className="c1-nav">
          {i > 0 && <button type="button" className="c1-boton c1-boton-2" onClick={() => setI(i - 1)} aria-label="Pantalla anterior">Atrás</button>}
          <button type="button" className="c1-boton" disabled={!hechas[i]} onClick={() => (ultima ? terminar?.() : setI(i + 1))}>
            {ultima ? "Terminar" : "Siguiente"}
          </button>
        </div>
      </BarraAccion>
    </div>
  );
}

/** Texto corto de pantalla (≤ 40 palabras). */
export const T = ({ children, dos = false }) => <p className={dos ? "c1-texto-2" : "c1-texto"}>{children}</p>;

/* ── Mascota que habla (solo donde la metáfora es fiel: plan-curso.md §5) ─ */
const ELENCO = {
  gato: { especie: "gato", puestos: ["gafas"], titulo: "El gato, que comprueba con números" },
  zorro: { especie: "zorro", puestos: ["gorra"], titulo: "Teo, el asesor de la campaña" },
  panda: { especie: "panda", puestos: ["traje"], titulo: "El panda, que cuida la balanza" },
};
export function Dice({ quien = "gato", children, animo = "tranquila" }) {
  const m = ELENCO[quien];
  return (
    <div className="c1-fila-mascota">
      <Mascota especie={m.especie} puestos={m.puestos} tamano={120} animo={animo} titulo={m.titulo} />
      <p className="c1-globo">{children}</p>
    </div>
  );
}
