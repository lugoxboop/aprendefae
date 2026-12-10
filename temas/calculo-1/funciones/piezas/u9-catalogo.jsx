import { useState } from "react";
import { Aprender, T, F, Banda, Ficha } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* U9 · Un catálogo de funciones esenciales: lineales, polinomiales, potencia, racionales, raíz, algebraicas (y valor absoluto). */

const CAT = [
  { id: "lin", n: "Lineal", tex: "f(x) = mx + b", ej: "2x + 1", f: (v) => 0.5 * v + 1, nota: "Una recta: tasa de cambio constante." },
  { id: "pol", n: "Polinomial", tex: "a_n x^n + \\dots + a_0", ej: "x^3 - 3x", f: (v) => (v * v * v) / 4 - v, nota: "Suma de potencias enteras no negativas de x." },
  { id: "pot", n: "Potencia", tex: "f(x) = x^a", ej: "x^2,\\ x^{-1},\\ x^{1/2}", f: (v) => v * v / 3, nota: "La base es x; el exponente es fijo." },
  { id: "rac", n: "Racional", tex: "\\dfrac{P(x)}{Q(x)}", ej: "\\dfrac{1}{x}", f: (v) => (Math.abs(v) < 0.2 ? NaN : 1 / v), nota: "Cociente de polinomios; no está definida donde Q = 0." },
  { id: "rai", n: "Raíz", tex: "f(x) = \\sqrt{x}", ej: "\\sqrt{x},\\ \\sqrt[3]{x}", f: (v) => (v >= 0 ? Math.sqrt(v) : NaN), nota: "La raíz par solo acepta x ≥ 0." },
  { id: "abs", n: "Valor absoluto", tex: "f(x) = |x|", ej: "|x - 1|", f: (v) => Math.abs(v), nota: "La distancia al 0: forma de V." },
];

function P1({ listo }) {
  const [k, setK] = useState(0);
  const [vistos, setVistos] = useState(new Set([0]));
  const c = CAT[k];
  const ver = (i) => { setK(i); const n = new Set(vistos); n.add(i); setVistos(n); if (n.size === CAT.length) listo(); };
  return (
    <>
      <div className="c1-rejilla-3" role="group" aria-label="Tipo de función">
        {CAT.map((o, i) => <button key={o.id} type="button" className="c1-boton c1-boton-2" aria-pressed={i === k} onClick={() => ver(i)}>{o.n}</button>)}
      </div>
      <div className="c1-pizarra">
        <F t={c.tex} bloque chica />
        <Plano x={[-4, 4]} y={[-3, 4]} igual curvas={[{ f: c.f, color: "s" }]} />
        <p className="c1-texto-2" style={{ textAlign: "center" }}>Ej.: <F t={c.ej} /> · {c.nota}</p>
      </div>
      <T dos>{vistos.size < CAT.length ? `Mira los ${CAT.length} (${vistos.size}/${CAT.length}).` : "Cada familia tiene su forma. Reconocerla ayuda a elegir el método."}</T>
    </>
  );
}

const CASOS = [
  { tex: "f(x) = x^3", ok: "pot", por: "La base es x y el exponente fijo: potencia (también es polinomial)." , tambien: ["pol"] },
  { tex: "g(x) = \\dfrac{x+1}{x^2 - 4}", ok: "rac", por: "Cociente de polinomios: racional." },
  { tex: "h(x) = \\sqrt{x - 5}", ok: "rai", por: "Raíz de una expresión: función raíz." },
  { tex: "k(x) = 3^x", ok: "exp", por: "¡Ojo! Aquí la x está en el exponente: es exponencial, no potencia. La verás en el tema 5." },
];

function P2({ listo, onFallo }) {
  const [i, setI] = useState(0);
  const [res, setRes] = useState(null);
  if (i >= CASOS.length) return <Banda tipo="bien">Listo. Recuerda el contraste: en x³ la base es x; en 3ˣ la x está arriba.</Banda>;
  const c = CASOS[i];
  const elegir = (t) => { if (res?.ok) return; const ok = t === c.ok || (c.tambien ?? []).includes(t); setRes({ ok, t }); if (!ok) onFallo?.(); };
  const opciones = [...CAT.slice(0, 5).map((o) => ({ id: o.id, n: o.n })), { id: "exp", n: "Ninguna de estas" }];
  return (
    <>
      <T>¿Qué tipo es? ({i + 1} de {CASOS.length})</T>
      <div className="c1-pizarra"><F t={c.tex} bloque /></div>
      <div className="c1-rejilla-3" role="group" aria-label="Tipo">
        {opciones.map((o) => <button key={o.id} type="button" className="c1-boton c1-boton-2" aria-pressed={res?.t === o.id} onClick={() => elegir(o.id)}>{o.n}</button>)}
      </div>
      {res && <Banda tipo={res.ok ? "bien" : "error"}>{res.ok ? c.por : c.ok === "exp" ? "Mira dónde está la x: ¿en la base o en el exponente?" : "Todavía no. Mira qué operación hace la regla con x."}</Banda>}
      {res?.ok && <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={() => { setRes(null); const n = i + 1; setI(n); if (n >= CASOS.length) listo(); }}>{i + 1 < CASOS.length ? "Siguiente caso" : "Terminar"}</button>}
      <Ficha titulo="Catálogo de funciones esenciales" boton="Ver el catálogo" definicion={<>Lineales, polinomiales, potencia, racionales, raíz y algebraicas (las que se arman con sumas, productos, cocientes y raíces de polinomios), más el valor absoluto.</>}
        ejemplos={[{ tex: "x^3", nota: "potencia y polinomial" }]} contraejemplos={[{ tex: "3^x", nota: "exponencial: no es potencia" }]} />
    </>
  );
}

export default function U9Catalogo({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Funciones · U9" titulo="Un catálogo de funciones esenciales" etiqueta="calculo-1/catalogo-funciones" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Las familias", C: P1 }, { titulo: "Reconoce", C: P2 }]} />
  );
}
