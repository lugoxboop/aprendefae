import { useState } from "react";
import { Aprender, T, F, Banda } from "../../comun/base.jsx";

/* M9 · Estrategia: ¿qué hago con este límite? Diagrama de decisión + práctica mezclada (elegir el método). */

const NODOS = [
  { id: "inf", q: "¿x → ±∞?", det: "Divide arriba y abajo entre la mayor potencia de abajo (o compara grados).", ej: "\\lim_{x\\to\\infty}\\tfrac{3x+5}{6x-1}" },
  { id: "sus", q: "Si no: sustituye. ¿Da un número?", det: "Listo: ese es el límite (sustitución directa).", ej: "\\lim_{x\\to 2}(x^2+1) = 5" },
  { id: "k0", q: "¿Da k/0 con k ≠ 0?", det: "Límite infinito: mira el signo por cada lado.", ej: "\\lim_{x\\to 3}\\tfrac{1}{x-3}" },
  { id: "00", q: "¿Da 0/0?", det: "Factoriza y cancela; si hay raíces, multiplica por el conjugado.", ej: "\\lim_{x\\to 3}\\tfrac{x^2-9}{x-3}" },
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
    </>
  );
}

const CASOS = [
  { tex: "\\lim_{x\\to 2}\\dfrac{x^2-4}{x-2}", ok: "fac", por: "Sustituir da 0/0 y hay x² − 4 = (x − 2)(x + 2): factorizar." },
  { tex: "\\lim_{x\\to\\infty}\\dfrac{x^2}{3x^2+1}", ok: "inf", por: "x → ∞: dividir entre x² (grados iguales: 1/3)." },
  { tex: "\\lim_{x\\to 5}(x^2-2x)", ok: "sus", por: "Polinomio: sustitución directa (15)." },
  { tex: "\\lim_{x\\to 0}\\dfrac{\\sqrt{x+4}-2}{x}", ok: "con", por: "0/0 con una raíz: conjugado." },
  { tex: "\\lim_{x\\to 1}\\dfrac{2}{x-1}", ok: "k0", por: "Da 2/0: límite infinito, mirar el signo por cada lado." },
];
const OPS = [{ id: "sus", n: "Sustituir" }, { id: "fac", n: "Factorizar" }, { id: "con", n: "Conjugado" }, { id: "k0", n: "Mirar signos (k/0)" }, { id: "inf", n: "Dividir por la mayor potencia" }];

function P2({ listo, onFallo }) {
  const [i, setI] = useState(0);
  const [res, setRes] = useState(null);
  if (i >= CASOS.length) return <Banda tipo="bien">Listo: primero miras qué da al sustituir, y eso te dice qué hacer.</Banda>;
  const c = CASOS[i];
  const elegir = (t) => { if (res?.ok) return; const ok = t === c.ok; setRes({ ok, t }); if (!ok) onFallo?.(); };
  return (
    <>
      <T>¿Qué haces primero? ({i + 1} de {CASOS.length})</T>
      <div className="c1-pizarra"><F t={c.tex} bloque /></div>
      <div className="c1-tramos" role="group" aria-label="Método">
        {OPS.map((o) => <button key={o.id} type="button" className="c1-boton c1-boton-2" aria-pressed={res?.t === o.id} onClick={() => elegir(o.id)}>{o.n}</button>)}
      </div>
      {res && <Banda tipo={res.ok ? "bien" : "error"}>{res.ok ? c.por : "Todavía no. Sustituye mentalmente: ¿qué da?"}</Banda>}
      {res?.ok && <button type="button" className="c1-boton c1-boton-2" style={{ flex: "0 0 auto" }} onClick={() => { setRes(null); const n = i + 1; setI(n); if (n >= CASOS.length) listo(); }}>{i + 1 < CASOS.length ? "Siguiente caso" : "Terminar"}</button>}
    </>
  );
}

export default function M9Estrategia({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Límites · M9" titulo="¿Qué hago con este límite?" etiqueta="calculo-1/limites" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "El orden", C: P1 }, { titulo: "Elige el método", C: P2 }]} />
  );
}
