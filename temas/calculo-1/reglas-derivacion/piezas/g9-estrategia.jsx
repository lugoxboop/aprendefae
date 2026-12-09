import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Banda, PasoAPaso } from "../../comun/base.jsx";

/* G9 · Derivación logarítmica (y = xˣ) y estrategia: ¿qué regla uso? Práctica mezclada. */

function P1({ listo, onFallo }) {
  const x = E("x"); const y = S("y");
  return (
    <>
      <T>En <F t={`${y} = ${x}^{${x}}`} /> la x está abajo y arriba: no sirve ni la potencia ni la exponencial. Se saca ln.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\ln ${y} = ${x}\\ln ${x}`, porque: "ln a los dos lados; el exponente baja.",
          pregunta: { texto: "¿Por qué no vale (xˣ)′ = x·xˣ⁻¹?", opciones: [
            { texto: "Porque la regla de la potencia pide exponente fijo, y aquí cambia.", bien: true, devolucion: "Exacto. Por eso se saca ln primero." },
            { texto: "Sí vale: es una potencia.", bien: false, devolucion: "La regla xⁿ es para n fijo. Aquí el exponente es x." },
          ] } },
        { tex: `\\dfrac{${P("y'")}}{${y}} = \\ln ${x} + 1`, porque: "Implícita a la izquierda; producto a la derecha: 1·ln x + x·(1/x)." },
        { tex: `${P("y'")} = ${x}^{${x}}(\\ln ${x} + 1)`, porque: "Multiplicamos por y = xˣ." },
      ]} />
    </>
  );
}

const CASOS = [
  { tex: "x^3 - 4x", ok: "pot", por: "Suma de potencias: regla de la potencia." },
  { tex: "x^2 e^x", ok: "pro", por: "Dos factores con x: producto." },
  { tex: "\\dfrac{x+1}{x-1}", ok: "coc", por: "Un cociente: regla del cociente." },
  { tex: "(2x+5)^7", ok: "cad", por: "Algo dentro de algo: cadena." },
  { tex: "x^{\\sqrt{x}}", ok: "log", por: "Exponente variable: derivación logarítmica." },
];
const OPS = [{ id: "pot", n: "Potencia y suma" }, { id: "pro", n: "Producto" }, { id: "coc", n: "Cociente" }, { id: "cad", n: "Cadena" }, { id: "log", n: "Derivación logarítmica" }];

function P2({ listo, onFallo }) {
  const [i, setI] = useState(0);
  const [res, setRes] = useState(null);
  if (i >= CASOS.length) return <Banda tipo="bien">Listo. La forma de la función dice qué regla va primero.</Banda>;
  const c = CASOS[i];
  const elegir = (t) => { if (res?.ok) return; const ok = t === c.ok; setRes({ ok, t }); if (!ok) onFallo?.(); };
  return (
    <>
      <T>¿Qué regla va primero? ({i + 1} de {CASOS.length})</T>
      <div className="c1-pizarra"><F t={c.tex} bloque /></div>
      <div className="c1-tramos" role="group" aria-label="Regla">
        {OPS.map((o) => <button key={o.id} type="button" className="c1-boton c1-boton-2" aria-pressed={res?.t === o.id} onClick={() => elegir(o.id)}>{o.n}</button>)}
      </div>
      {res && <Banda tipo={res.ok ? "bien" : "error"}>{res.ok ? c.por : "Todavía no. ¿Qué operación es la última que se hace con x?"}</Banda>}
      {res?.ok && <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={() => { setRes(null); const n = i + 1; setI(n); if (n >= CASOS.length) listo(); }}>{i + 1 < CASOS.length ? "Siguiente caso" : "Terminar"}</button>}
    </>
  );
}

export default function G9Estrategia({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Reglas · G9" titulo="¿Qué regla uso?" etiqueta="calculo-1/reglas-derivacion" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Exponente variable", C: P1 }, { titulo: "Elige la regla", C: P2 }]} />
  );
}
