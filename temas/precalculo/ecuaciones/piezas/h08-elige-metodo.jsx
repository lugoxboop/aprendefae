/*
 * pc-ec-h08 · ELIGE EL MÉTODO (Gen) — Q11 elegir el método para una cuadrática. Difícil.
 *
 * Ingenio: el día antes de la cumbre llegan seis ecuaciones mezcladas. Para
 * cada una, el analista ELIGE en el tablero de Teo uno de los cuatro métodos
 * (factorizar, raíz cuadrada, completar el cuadrado, fórmula); la hoja muestra
 * el primer paso de ESE método (todos funcionan, pero no todos igual de
 * rápido) y luego escribe todas las soluciones. La retro de cada método dice
 * por qué es o no el atajo, con la pista que el diagrama de decisión (Q11)
 * enseña a mirar: ¿ya hay un cuadrado solo?, ¿factoriza fácil?, ¿b par y a = 1?
 * Práctica mezclada: los seis tipos en orden aleatorio (M3).
 * Respaldo: práctica intercalada (Rohrer y Taylor, 2007); comparar métodos
 * (Rittle-Johnson y Star, 2007).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, Hoja, useRonda } from "./comun/presupuesto.jsx";
import { CSS_SO, PreguntaSoluciones } from "./comun/soluciones.jsx";

const METODOS = [
  { id: "raiz", nombre: "Raíz cuadrada", icono: "±√", cuando: "un cuadrado = número" },
  { id: "factorizar", nombre: "Factorizar", icono: "( )( )", cuando: "se factoriza fácil" },
  { id: "completar", nombre: "Completar el cuadrado", icono: "▣", cuando: "a = 1 y b par" },
  { id: "formula", nombre: "Fórmula cuadrática", icono: "−b±√", cuando: "siempre sirve" },
];

/* paso: primer paso de cada método (TeX). retro ≤ 15 palabras. */
export const ITEMS = [
  { id: "e1", titulo: "Sillas por lado", tex: "(x-3)^2=25", mejor: ["raiz"], pedida: [8, -2],
    paso: { raiz: "x-3=\\pm 5", factorizar: "x^2-6x-16=0\\ \\to\\ (x-8)(x+2)=0", completar: "\\text{ya está completo: }(x-3)^2=25", formula: "x^2-6x-16=0,\\ D=100" },
    retro: { raiz: "Atajo: ya hay un cuadrado solo. Saca raíz con ±.", factorizar: "Funciona, pero primero hay que desarrollar el cuadrado.", completar: "Ya viene completo: basta sacar la raíz.", formula: "Funciona, pero desarrollar y usar la fórmula es el camino largo." },
    falta: { "-2": "Falta x = −2: x − 3 = −5.", 8: "Falta x = 8: x − 3 = 5." } },
  { id: "e2", titulo: "Delegados por mesa", tex: "x^2-7x+12=0", mejor: ["factorizar"], pedida: [3, 4],
    paso: { factorizar: "(x-3)(x-4)=0", raiz: "\\text{no hay un cuadrado solo}", completar: "\\left(x-\\tfrac{7}{2}\\right)^2=\\tfrac{1}{4}", formula: "x=\\dfrac{7\\pm\\sqrt{1}}{2}" },
    retro: { factorizar: "Atajo: −3 y −4 suman −7 y multiplican 12.", raiz: "No hay un cuadrado solo: no se puede sacar raíz directo.", completar: "Funciona, pero b = −7 es impar: salen fracciones.", formula: "Funciona; factorizar era más rápido: 3 · 4 = 12." },
    falta: { 3: "Falta x = 3.", 4: "Falta x = 4." } },
  { id: "e3", titulo: "El tapete con borde", tex: "x^2+8x=20", mejor: ["completar", "factorizar"], pedida: [2, -10],
    paso: { completar: "x^2+8x+16=36\\ \\to\\ (x+4)^2=36", factorizar: "x^2+8x-20=0\\ \\to\\ (x+10)(x-2)=0", raiz: "\\text{no hay un cuadrado solo}", formula: "x^2+8x-20=0,\\ D=144" },
    retro: { completar: "Atajo: a = 1 y b = 8 par; la esquina es 16.", factorizar: "También es atajo: 10 · (−2) = −20 y suman 8.", raiz: "Hay x² y 8x: no es un cuadrado solo.", formula: "Funciona, pero con b par y a = 1 hay atajos." },
    falta: { "-10": "Falta x = −10: x + 4 = −6.", 2: "Falta x = 2: x + 4 = 6." } },
  { id: "e4", titulo: "Las cajas de café", tex: "6x^2-x-2=0", mejor: ["formula"], pedida: ["2/3", "-1/2"],
    paso: { formula: "x=\\dfrac{1\\pm\\sqrt{1+48}}{12}", factorizar: "(3x-2)(2x+1)=0", raiz: "\\text{no hay un cuadrado solo}", completar: "x^2-\\tfrac{1}{6}x=\\tfrac{1}{3}" },
    retro: { formula: "Atajo: con a = 6 y factores difíciles, la fórmula va directo.", factorizar: "Se puede, pero hallar (3x − 2)(2x + 1) cuesta.", raiz: "Hay término en x: no es un cuadrado solo.", completar: "Con a = 6 hay que dividir: fracciones por todos lados." },
    tipicos: [{ resp: ["-2/3", "1/2"], retro: "−b es −(−1) = +1: (1 ± 7)/12." }],
    falta: { "2/3": "Falta 2/3: (1 + 7)/12.", "-1/2": "Falta −1/2: (1 − 7)/12." } },
  { id: "e5", titulo: "Cinco por lado", tex: "x^2=5x", mejor: ["factorizar"], pedida: [0, 5],
    paso: { factorizar: "x^2-5x=0\\ \\to\\ x(x-5)=0", raiz: "x=\\pm\\sqrt{5x}\\ \\text{(sigue con x)}", completar: "\\left(x-\\tfrac{5}{2}\\right)^2=\\tfrac{25}{4}", formula: "x^2-5x=0,\\ D=25" },
    retro: { factorizar: "Atajo: x(x − 5) = 0, sin dividir entre x.", raiz: "La raíz deja x al otro lado: no despeja.", completar: "Funciona, pero b = −5 es impar: fracciones.", formula: "Funciona, pero sacar x de factor común es inmediato." },
    tipicos: [{ resp: [5], retro: "Falta x = 0: no dividas entre x." }], falta: { 0: "Falta x = 0: x · (x − 5) = 0." } },
  { id: "e6", titulo: "La pantalla cuadrada", tex: "4x^2=9", mejor: ["raiz", "factorizar"], pedida: ["3/2", "-3/2"],
    paso: { raiz: "x^2=\\tfrac{9}{4}\\ \\to\\ x=\\pm\\tfrac{3}{2}", factorizar: "(2x-3)(2x+3)=0", completar: "\\text{no hay término en x que completar}", formula: "4x^2-9=0,\\ D=144" },
    retro: { raiz: "Atajo: solo hay x²; divide entre 4 y saca raíz con ±.", factorizar: "También sirve: diferencia de cuadrados. La raíz es igual de corta.", completar: "No hay término en x: no hay nada que completar.", formula: "Funciona, pero sin término en x la raíz es inmediata." },
    falta: { "3/2": "Falta 3/2.", "-3/2": "Falta −3/2: (−3/2)² = 9/4 también." } },
];

const CSS = `
/* El tablero de corcho ilustrado (Gemini, GP) como marco con border-image: el corcho se estira por dentro. */
.h08-tablero { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 10px; padding: 6px; border-style: solid; border-width: 14px;
  border-image: url(/gestion-proyectos/ilustrados/tablero-corcho.webp) 30 fill / 14px stretch; background: #c4925f; background-clip: padding-box; }
.h08-m { position: relative; min-height: 84px; border-radius: 6px; border: 2px solid #d9cfbd; background: #F6F1E7; color: #121418; text-align: left; padding: 14px 8px 8px; cursor: pointer; box-shadow: 0 4px 8px rgba(0,0,0,.3); display: grid; gap: 2px; }
.h08-m::before { content: ""; position: absolute; top: 4px; left: 50%; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; background: #c94f6d; box-shadow: 0 1px 2px rgba(0,0,0,.4); }
.h08-m b { font: 800 14.5px/1.15 Geist, sans-serif; }
.h08-m i { font: 700 15px/1 "Geist Mono", monospace; font-style: normal; color: #6b4fd8; }
.h08-m small { font: 600 12px/1.2 Geist, sans-serif; color: #565C66; }
.h08-m[data-marca="mejor"] { border-color: #1f7f72; outline: 3px solid #4FC2B2; }
.h08-m[data-marca="largo"] { border-color: #b0402a; outline: 3px dashed #F28B6A; }
.h08-m:disabled { cursor: default; opacity: .85; }
.h08-paso { font-size: 18px; text-align: center; padding: 4px 0; overflow-x: auto; }
.h08-paso .katex { white-space: nowrap; }
@media (max-width: 359px) { .h08-paso { font-size: 17px; } }
`;

export default function H08EligeMetodo({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => barajar(ITEMS));
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-ec-h08-elige-metodo";
  const [metodo, setMetodo] = useState(null);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_SO + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="tablero-corcho" alto={104} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Es la víspera de la cumbre y llegan seis ecuaciones con x², mezcladas. Teo tiene cuatro métodos en su tablero. Todos sirven, pero uno suele ser más corto."
        reto="Elige el método más corto y halla todos los x." />
    );
  }

  const it = orden[ronda.paso];
  const esMejor = metodo && it.mejor.includes(metodo);

  function elegir(m) {
    if (metodo) return;
    setMetodo(m);
    setRetro({ estado: it.mejor.includes(m) ? "bien" : "mal", texto: it.retro[m] });
    if (!it.mejor.includes(m)) onFallo?.({ item: it.id, metodo: m });
  }
  function seguir() { setMetodo(null); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_SO}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }} key={it.id}>
        <Teo tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">Ecuación {ronda.paso + 1} de {orden.length} · {it.titulo}</p>
          <div className="of-ec-cab" style={{ fontSize: 23, marginTop: 4 }}><Formula tex={it.tex} /></div>
        </div>
      </div>
      {!metodo && <h2 className="of-consigna">¿Qué método es más corto aquí?</h2>}
      <div className="h08-tablero" role="group" aria-label="El tablero de métodos">
        {METODOS.map((m) => (
          <button key={m.id} type="button" className="h08-m" data-metodo={m.id} disabled={!!metodo}
            data-marca={metodo === m.id ? (esMejor ? "mejor" : "largo") : metodo && it.mejor.includes(m.id) ? "mejor" : undefined}
            onClick={() => elegir(m.id)} aria-label={`${m.nombre}: ${m.cuando}`}>
            <i aria-hidden="true">{m.icono}</i><b>{m.nombre}</b><small>{m.cuando}</small>
          </button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {metodo && (
        <>
          <Hoja rotulo={`Primer paso: ${METODOS.find((m) => m.id === metodo).nombre.toLowerCase()}`}>
            <div className="h08-paso of-cae">{it.paso[metodo].split("\\ \\to\\ ").map((p, i) => <div key={i}><Formula tex={(i ? "\\to\\ " : "") + p} /></div>)}</div>
          </Hoja>
          {!ronda.resuelto && <h2 className="of-consigna">Termina: escribe todas las soluciones.</h2>}
          <PreguntaSoluciones key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} falta={it.falta} permitirNinguna={false}
            retroBien={`Bien: ${it.pedida.length} soluciones.`}
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok && esMejor, `${metodo}: ${respuesta}`)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
