import { useState } from "react";
import { Aprender, T, F, Banda } from "../../comun/base.jsx";

/*
 * D9 · Estrategia: ¿qué tipo de desigualdad es y qué hago primero?
 * Diagrama de decisión (clasificación) + clasificar cuatro casos mezclados
 * (práctica mezclada: aprender a ELEGIR el método, Rohrer y Taylor, 2007).
 */

const NODOS = [
  { id: "abs", q: "¿Hay un valor absoluto |…|?", det: "Piensa en distancia. Cerca (<, ≤): desigualdad doble. Lejos (>, ≥): dos pedazos unidos con ∪.", ej: "|x - 2| \\le 5" },
  { id: "rac", q: "¿Hay x en un denominador?", det: "No multipliques en cruz. Todo a un lado, puntos críticos de arriba y de abajo, tabla de signos. Los de abajo nunca entran.", ej: "\\dfrac{x+1}{x-3} > 0" },
  { id: "pol", q: "¿Hay x², x³ o un producto de factores con x?", det: "Todo a un lado contra 0, factoriza, puntos críticos y tabla de signos.", ej: "x^2 - 5x + 4 < 0" },
  { id: "lin", q: "Si no: es lineal.", det: "Despeja como una ecuación. Si multiplicas o divides por un negativo, voltea el sentido.", ej: "7 - 3x \\ge 1" },
];

function P1({ listo }) {
  const [abierto, setAbierto] = useState(null);
  const [vistos, setVistos] = useState(new Set());
  const abrir = (id) => { setAbierto(abierto === id ? null : id); const n = new Set(vistos); n.add(id); setVistos(n); if (n.size === NODOS.length) listo(); };
  return (
    <>
      <T>Pregunta en este orden. Toca cada paso.</T>
      <ol className="c1-arbol">
        {NODOS.map((n, k) => (
          <li key={n.id}>
            <button type="button" aria-expanded={abierto === n.id} onClick={() => abrir(n.id)}><span className="num">{k + 1}</span><span>{n.q}</span></button>
            {abierto === n.id && <div className="det c1-entra">{n.det}<div style={{ marginTop: 6 }}><F t={n.ej} /></div></div>}
          </li>
        ))}
      </ol>
      <T dos>El orden importa: un |…| o una fracción mandan sobre el resto.</T>
    </>
  );
}

const CASOS = [
  { tex: "\\dfrac{2}{x-1} \\le 1", tipo: "rac", por: "La x está en el denominador: puntos críticos y tabla de signos." },
  { tex: "-4x + 2 > 10", tipo: "lin", por: "Lineal. Ojo: al dividir entre −4 se voltea." },
  { tex: "|3x + 1| \\ge 2", tipo: "abs", por: "Valor absoluto con ≥: lejos, dos pedazos." },
  { tex: "x(x - 6) < 0", tipo: "pol", por: "Producto de factores con x: tabla de signos." },
];
const ROT = { abs: "Valor absoluto", rac: "Racional", pol: "Polinomial", lin: "Lineal" };

function P2({ listo, onFallo }) {
  const [k, setK] = useState(0);
  const [res, setRes] = useState(null);
  const c = CASOS[Math.min(k, CASOS.length - 1)];
  const elegir = (t) => {
    if (res?.ok) return;
    const ok = t === c.tipo;
    setRes({ ok, t });
    if (!ok) onFallo?.();
  };
  const seguir = () => { setRes(null); const n = k + 1; setK(n); if (n >= CASOS.length) listo(); };
  if (k >= CASOS.length) return <Banda tipo="bien">Clasificaste las cuatro. En los repasos vendrán mezcladas: primero se decide el método, luego se resuelve.</Banda>;
  return (
    <>
      <T>¿Qué tipo es? ({k + 1} de {CASOS.length})</T>
      <div className="c1-pizarra"><F t={c.tex} bloque /></div>
      <div className="c1-opciones" role="group" aria-label="Tipo de desigualdad">
        {Object.entries(ROT).map(([t, l]) => (
          <button key={t} type="button" className="c1-opcion" aria-pressed={res?.t === t} data-bien={t === c.tipo ? "1" : "0"} onClick={() => elegir(t)}>{l}</button>
        ))}
      </div>
      {res && <Banda tipo={res.ok ? "bien" : "error"}>{res.ok ? c.por : "Todavía no. Recorre el diagrama en orden: ¿hay |…|? ¿hay x abajo? ¿hay potencias?"}</Banda>}
      {res?.ok && <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={seguir}>{k + 1 < CASOS.length ? "Siguiente caso" : "Terminar"}</button>}
    </>
  );
}

export default function D9Estrategia({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Desigualdades · D9" titulo="¿Qué hago primero?" etiqueta="calculo-1/desigualdades" terminar={terminar} onFallo={onFallo}
      pantallas={[
        { titulo: "¿Qué hago primero?", C: P1 },
        { titulo: "Clasifica", C: P2 },
      ]} />
  );
}
