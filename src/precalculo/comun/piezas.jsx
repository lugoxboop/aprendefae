import { useEffect, useId, useRef, useState } from "react";
import { texAHtml } from "./Formula.jsx";
import { normalizar, revisar } from "./algebra.js";
import { PREGUNTAS } from "../preguntas.js";

/* Busca un enunciado por id; si no existe, falla en desarrollo (una pregunta sin registro no se mide). */
export const Q = (id) => {
  const q = PREGUNTAS[id];
  if (!q) throw new Error(`Pregunta sin registro: ${id}`);
  return { ...q, id };
};

/* ── Íconos de la banda (no solo color: forma + texto) ─────────────── */
const IconoBien = () => (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="var(--pc-ok)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>);
const IconoCasi = () => (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="var(--pc-warn)" strokeWidth="2.4" /><path d="M12 7v6M12 16.5v.5" stroke="var(--pc-warn)" strokeWidth="2.4" strokeLinecap="round" /></svg>);
const IconoError = () => (<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="var(--pc-err)" strokeWidth="2.6" strokeLinecap="round" /></svg>);

export function Banda({ tipo, children }) {
  return (
    <p className="pc-banda" data-tipo={tipo} role="status">
      {tipo === "bien" ? <IconoBien /> : tipo === "casi" ? <IconoCasi /> : <IconoError />}
      <span>{typeof children === "string" ? pegar(children) : children}</span>
    </p>
  );
}

/* Trae a la vista lo que aparece abajo (la banda de respuesta), sin quedar bajo la barra fija. */
function ALaVista({ children, activo }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!activo) return;
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => ref.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" }), 60);
    return () => clearTimeout(t);
  }, [activo]);
  return <div ref={ref} className="pc-a-la-vista">{children}</div>;
}

/* ── Fórmula en línea dentro de un texto ───────────────────────────── */
export function M({ t }) {
  return <span dangerouslySetInnerHTML={{ __html: texAHtml(t) }} />;
}

/* ── Enunciado: rol → situación → datos → pregunta ─────────────────── */
/*
 * La plantilla de preguntas-claras.md, siempre en el mismo orden y con la
 * misma forma: el contexto en gris, los datos en la pizarra, la pregunta en
 * negrilla (un verbo, una sola cosa). Si la pieza tiene su propia escena
 * (baldosas, balanza, expresión con colores), va como `children` en el lugar
 * de los datos; `datos={false}` cuando ya está en pantalla.
 */
/* Una expresión no se parte al final de la línea: espacios duros alrededor de − + · =. */
export const pegar = (t) => t.replace(/ ([−+·=÷]) /g, "\u00A0$1\u00A0");

export function Enunciado({ q, datos = true, children }) {
  const contexto = pegar([q.rol, q.situacion].filter(Boolean).join(" "));
  return (
    <div className="pc-enunciado" data-pregunta={q.id}>
      {contexto && <p className="pc-contexto">{contexto}</p>}
      {children ?? (datos && q.datos && <div className="pc-pizarra pc-datos"><div className="pc-expr"><M t={q.datos} /></div></div>)}
      <p className="pc-pregunta">{pegar(q.pregunta)}</p>
    </div>
  );
}

/* ── Opciones (autoexplicación «¿por qué se hizo esto?») ───────────── */
/*
 * Autoexplicación con menú de razones (Aleven y Koedinger, 2002): en el
 * celular, elegir el porqué correcto entre tres rinde parecido a escribirlo y
 * cuesta mucho menos. Cada opción trae su devolución.
 */
export function Autoexplicacion({ q, pregunta = q?.pregunta, opciones = q?.opciones, onBien, datos = true }) {
  const [elegida, setElegida] = useState(null);
  const op = elegida != null ? opciones[elegida] : null;
  return (
    <div className="pc-opciones" role="group" aria-label={pregunta}>
      {q ? <Enunciado q={q} datos={datos} /> : <p className="pc-pregunta">{pregunta}</p>}
      {opciones.map((o, i) => (
        <button key={i} type="button" className="pc-opcion" aria-pressed={elegida === i} data-bien={o.bien ? "1" : "0"}
          onClick={() => { setElegida(i); if (o.bien) onBien?.(); }}>
          {pegar(o.texto)}
        </button>
      ))}
      {op && <ALaVista activo={elegida + 1}><Banda tipo={op.bien ? "bien" : "error"}>{op.devolucion}</Banda></ALaVista>}
    </div>
  );
}

/* ── Entrada matemática (respuesta abierta) ────────────────────────── */
/*
 * Campo + fila de teclas que faltan en el teclado del celular (x, ², ^, paréntesis,
 * menos). Debajo, lo escrito en notación (KaTeX), para que el estudiante vea lo
 * que el revisor va a leer. El revisor acepta equivalentes y nombra el error típico.
 * Versión mínima: la Célula A entrega el teclado matemático común.
 */
/* Teclas de aritmética (T1, jerarquía): con ellas el campo abre el teclado numérico. */
/* Teclas de fracciones (N8–N11): la raya de fracción y borrar; los dígitos, del teclado numérico. */
export const TECLAS_FRAC = [{ v: "/", l: "a/b", a: "Raya de fracción" }, { v: "⌫", l: "⌫", a: "Borrar" }];

export const TECLAS_ARIT = [
  { v: "·", l: "·", a: "Por" }, { v: "÷", l: "÷", a: "Entre" }, { v: "+", l: "+" }, { v: "−", l: "−" },
  { v: "(", l: "(" }, { v: ")", l: ")" }, { v: "⌫", l: "⌫", a: "Borrar" },
];

const TECLAS = [
  { v: "x", l: "x" }, { v: "²", l: "x²", t: "x²" }, { v: "^", l: "^" }, { v: "(", l: "(" },
  { v: ")", l: ")" }, { v: "+", l: "+" }, { v: "−", l: "−" }, { v: "⌫", l: "⌫", a: "Borrar" },
];

function aTex(s, div = false, fraccion = false) {
  try {
    let t = normalizar(s).replace(/\^(-?\d+)/g, "^{$1}").replace(/\*/g, "\\cdot ");
    /* Fracciones (T1 · N8 en adelante): «2/3» se ve como fracción, no como división. */
    if (fraccion) t = t.replace(/(\d+)\/(\d+)/g, "\\frac{$1}{$2}");
    return div ? t.replace(/\//g, "\\div ") : t;
  } catch {
    return s;
  }
}

const MENSAJES = {
  bien: "Bien: es equivalente y está factorizada por completo.",
  "a-medias": "Vas bien y es equivalente, pero uno de los factores todavía se puede factorizar.",
  desarrollada: "Es equivalente, pero no es un producto: está desarrollada. Escríbela como factores multiplicados.",
  ilegible: "No alcanzo a leerla. Revisa que cada paréntesis abra y cierre.",
  error: "No es equivalente: multiplica tu respuesta y compárala con la original.",
};

export function EntradaMate({ q, datos = true, ejercicio, etiqueta = "Tu respuesta", onBien, onIntento, placeholder = "Escribe aquí", bloqueada = false, teclas = true, fraccion = false }) {
  const [texto, setTexto] = useState("");
  const [res, setRes] = useState(null);
  const ref = useRef(null);
  const id = useId();
  const poner = (t) => {
    const el = ref.current;
    if (t.v === "⌫") { setTexto((s) => s.slice(0, -1)); }
    else if (t.t) setTexto((s) => s + t.t);
    else setTexto((s) => s + t.v);
    setRes(null);
    el?.focus({ preventScroll: true });
  };
  const comprobar = () => {
    const r = revisar(texto, ejercicio);
    setRes(r);
    onIntento?.(r, texto);
    if (r.estado === "bien") onBien?.(texto);
  };
  const tipo = !res ? null : res.estado === "bien" ? "bien" : res.estado === "a-medias" || res.estado === "desarrollada" ? "casi" : "error";
  const fin = bloqueada || res?.estado === "bien";
  const mensaje = res ? (res.mensaje || (res.estado === "bien" && ejercicio.alAcertar) || (ejercicio.mensajes && ejercicio.mensajes[res.estado]) || MENSAJES[res.estado]) : null;
  return (
    <div className="pc-entrada">
      {q && <Enunciado q={q} datos={datos} />}
      <label htmlFor={id} className="pc-rotulo">{etiqueta}</label>
      <div className="pc-campo-fila">
        <input id={id} ref={ref} readOnly={fin} className="pc-campo" value={texto} placeholder={placeholder} autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} inputMode={teclas === true ? "text" : "decimal"}
          onChange={(ev) => { setTexto(ev.target.value); setRes(null); }} onKeyDown={(ev) => { if (ev.key === "Enter" && texto) comprobar(); }} />
        <button type="button" className="pc-boton pc-boton-chico" onClick={comprobar} disabled={!texto || fin}>Comprobar</button>
      </div>
      {teclas && <div className="pc-teclas" role="group" aria-label="Símbolos">
        {(Array.isArray(teclas) ? teclas : TECLAS).map((t) => (
          <button key={t.l} type="button" className="pc-tecla" aria-label={t.a || t.l} onClick={() => poner(t)} disabled={fin}>{t.l}</button>
        ))}
      </div>}
      {teclas && <div className="pc-vista" aria-hidden="true">
        {texto ? <span dangerouslySetInnerHTML={{ __html: texAHtml(aTex(texto, Array.isArray(teclas), fraccion)) }} /> : <span className="pc-vista-vacia">Aquí ves lo que escribes</span>}
      </div>}
      {res && <ALaVista activo={res}><Banda tipo={tipo}>{mensaje}</Banda></ALaVista>}
    </div>
  );
}

/* ── Ficha: la definición formal, aparte (hoja inferior con <dialog>) ─ */
export function Ficha({ titulo, definicion, ejemplos = [], contraejemplos = [], boton = "Ver la definición", clase = "" }) {
  const ref = useRef(null);
  const tituloId = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const fuera = (ev) => { if (ev.target === d) d.close(); };
    d.addEventListener("click", fuera);
    return () => d.removeEventListener("click", fuera);
  }, []);
  return (
    <>
      <button type="button" className="pc-enlace" onClick={() => { const d = ref.current; d?.showModal(); /* abre arriba, en el título: una ficha larga no debe empezar en «Cerrar» */ d?.querySelector("h2")?.focus(); if (d) d.scrollTop = 0; }}>{boton}</button>
      <dialog ref={ref} className={clase ? `pc-ficha ${clase}` : "pc-ficha"} aria-labelledby={tituloId}>
        <div className="pc-ficha-cuerpo">
          <span className="pc-rotulo">Ficha</span>
          <h2 id={tituloId} tabIndex={-1} style={{ outline: "none" }}>{titulo}</h2>
          <p className="pc-ficha-def">{definicion}</p>
          {ejemplos.length > 0 && <div className="pc-ficha-lista" aria-label="Ejemplos">
            {ejemplos.map((x, i) => (
              <div className="pc-ficha-item" key={"e" + i}><svg width="20" height="20" viewBox="0 0 24 24" aria-label="Sí"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="var(--pc-ok)" strokeWidth="2.6" strokeLinecap="round" /></svg>
                <div><M t={x.tex} /><small>{pegar(x.nota)}</small></div></div>
            ))}
          </div>}
          {contraejemplos.length > 0 && <div className="pc-ficha-lista" aria-label="Contraejemplos">
            {contraejemplos.map((x, i) => (
              <div className="pc-ficha-item" key={"c" + i}><svg width="20" height="20" viewBox="0 0 24 24" aria-label="No"><path d="M6 6l12 12M18 6L6 18" stroke="var(--pc-err)" strokeWidth="2.6" strokeLinecap="round" /></svg>
                <div><M t={x.tex} /><small>{pegar(x.nota)}</small></div></div>
            ))}
          </div>}
          <form method="dialog"><button className="pc-boton" style={{ width: "100%" }}>Cerrar</button></form>
        </div>
      </dialog>
    </>
  );
}

/* ── Stepper (− valor +) para simuladores ───────────────────────────── */
export function Stepper({ etiqueta, nombre, valor, min, max, onCambio, formato = (v) => v }) {
  const n = nombre ?? (typeof etiqueta === "string" ? etiqueta : "valor");
  return (
    <div className="pc-control">
      <span>{etiqueta}</span>
      <div className="pc-stepper">
        <button type="button" className="pc-paso-btn" aria-label={`Bajar ${n}`} disabled={valor <= min} onClick={() => onCambio(valor - 1)}>−</button>
        <output aria-live="polite">{formato(valor)}</output>
        <button type="button" className="pc-paso-btn" aria-label={`Subir ${n}`} disabled={valor >= max} onClick={() => onCambio(valor + 1)}>+</button>
      </div>
    </div>
  );
}
