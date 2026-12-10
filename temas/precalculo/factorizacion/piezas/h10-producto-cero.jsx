/*
 * pc-fac-h10 · LA BALANZA EN CERO (Gen) — F10, ecuaciones por producto cero. Difícil.
 *
 * El panda sostiene la balanza de la igualdad (plan §7: «panda = balanza, F10»).
 * A la izquierda, una expresión con x; a la derecha, un número. El inspector
 * pone valores de x como pesas: la balanza (columna y viga ilustradas) se
 * nivela solo si los dos lados valen lo mismo. Hay que encontrar TODOS y luego
 * decir «son todos». Errores del plan: E-g ((x−1)(x−4)=10 → x=11 o 14: el truco
 * solo vale con 0) y E-h (x² = 4x → x = 4, se pierde x = 0 al dividir entre x).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Mascota from "../../../../src/components/Mascota.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_TALLER, RetroTT } from "./comun/taller.jsx";
import EntradaMate from "./comun/entrada.jsx";
import { poliDe, valorEn } from "./comun/revisor.js";

const num = (n) => (n < 0 ? `−${-n}` : `${n}`);

export const ECUACIONES = [
  { id: "z1", izq: "(x-2)(x-3)", der: 0, sol: [2, 3], mini: "Primera: ya viene factorizada." },
  { id: "z2", izq: "x(x+5)", der: 0, sol: [0, -5], mini: "Fíjate en el factor que está solo." },
  { id: "z3", izq: "x^2-7x", der: 0, sol: [0, 7], mini: "Esta no viene factorizada.",
    falta: { 0: "Falta x = 0. No dividas entre x: factoriza x(x − 7)." } },
  { id: "z4", izq: "(x-1)(x-4)", der: 10, sol: [6, -1], mini: "Cuidado: el lado derecho ya no es 0.",
    especial: { 11: "Con x = 11: 10·7 = 70. El truco solo vale si el otro lado es 0.", 14: "Con x = 14: 13·10 = 130. El truco solo vale si el otro lado es 0." },
    pista: "Pasa el 10 al otro lado: x² − 5x − 6 = 0, y factoriza." },
  { id: "z5", izq: "x^2+x-12", der: 0, sol: [3, -4], mini: "La última: factoriza primero." },
];

const CSS = `
.h10-escena { position: relative; display: grid; grid-template-columns: 1fr; justify-items: center; padding: 10px 6px 6px; min-height: 250px; }
.h10-balanza { position: relative; width: 100%; max-width: 300px; height: 190px; }
.h10-balanza svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.h10-viga { transform-origin: 150px 46px; transition: transform 700ms cubic-bezier(.3,.9,.4,1); }
.h10-plato { position: absolute; top: 66px; width: 44%; min-height: 52px; display: grid; place-items: center; padding: 6px; border-radius: 12px; background: #F4EBD6; color: #121418;
  box-shadow: 0 4px 10px rgba(0,0,0,.35); transition: transform 700ms cubic-bezier(.3,.9,.4,1); text-align: center; }
.h10-plato small { display: block; font: 600 11px/1.2 Geist, Inter, sans-serif; color: #565C66; }
.h10-plato .katex { white-space: nowrap; }
.h10-pie { display: flex; align-items: flex-end; gap: 8px; width: 100%; }
.h10-pesas { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; min-height: 36px; }
.h10-pesa { padding: 6px 10px; border-radius: 10px; font: 700 15px/1 "Geist Mono", monospace; border: 1.5px solid; }
.h10-pesa[data-ok="1"] { border-color: #4FC2B2; color: #4FC2B2; background: rgba(79,194,178,.1); }
.h10-pesa[data-ok="0"] { border-color: #F28B6A; color: #F28B6A; background: rgba(242,139,106,.08); text-decoration: line-through; }
.h10-estado { margin: 0; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; text-align: center; }
.h10-barra { display: flex; gap: 5px; } .h10-barra span { flex: 1; height: 6px; border-radius: 999px; background: #262A32; }
.h10-barra span[data-hecho="1"] { background: #4FC2B2; } .h10-barra span[data-hecho="0"] { background: #F28B6A; }
@media (prefers-reduced-motion: reduce) { .h10-viga, .h10-plato { transition: none; } }
`;

function Balanza({ izq, der, x }) {
  const vIzq = x === null ? null : valorEn(izq, x);
  const dif = vIzq === null ? 0 : vIzq - der;
  const grados = Math.max(-14, Math.min(14, dif === 0 ? 0 : Math.sign(dif) * (6 + Math.min(8, Math.abs(dif) / 4))));
  const dy = Math.sin((grados * Math.PI) / 180) * 100;
  return (
    <div className="h10-balanza" role="img" aria-label={x === null ? "Balanza sin pesas" : `Con x = ${x}: izquierda ${vIzq}, derecha ${der}. ${dif === 0 ? "Equilibrada" : "Inclinada"}`}>
      <svg viewBox="0 0 300 190" aria-hidden="true">
        <image href="/macro2026/ilustrados/balanza-columna.webp" x={150 - (143 * 150) / 300 / 2} y={46 - (22 * 150) / 300} width={(143 * 150) / 300} height="150" />
        <g className="h10-viga" style={{ transform: `rotate(${-grados}deg)` }}>
          <image href="/macro2026/ilustrados/balanza-viga.webp" x="40" y={46 - (80 * 220) / 610 / 2} width="220" height={(80 * 220) / 610} />
        </g>
      </svg>
      <div className="h10-plato" style={{ left: 0, transform: `translateY(${dy}px)` }}>
        <span><small>izquierda</small><Formula tex={izq} /></span>
        {x !== null && <small style={{ marginTop: 2 }}>con x = {num(x)}: {num(vIzq)}</small>}
      </div>
      <div className="h10-plato" style={{ right: 0, transform: `translateY(${-dy}px)` }}>
        <span><small>derecha</small><Formula tex={`${der}`} /></span>
      </div>
    </div>
  );
}

export default function H10ProductoCero({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [texto, setTexto] = useState("");
  const [pesas, setPesas] = useState([]); // [{ v, ok }]
  const [ultimo, setUltimo] = useState(null);
  const [retro, setRetro] = useState(null);
  const [listo, setListo] = useState(false);
  const [resultados, setResultados] = useState([]);
  const limpio = useRef(true);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const z = ECUACIONES[i];
  const id = pieza?.id ?? "pc-fac-h10-producto-cero";
  const buenas = pesas.filter((p) => p.ok).map((p) => p.v);

  function poner() {
    const p = poliDe(texto);
    const claves = p ? Object.keys(p) : [];
    if (!p || claves.some((g) => g !== "0")) { setRetro({ estado: "mal", texto: "Escribe un número para x, por ejemplo 2 o −5." }); return; }
    const v = p[0] ?? 0;
    setTexto("");
    if (pesas.some((q) => q.v === v)) { setRetro({ estado: "mal", texto: `Ya probaste x = ${num(v)}.` }); return; }
    setUltimo(v);
    const ok = valorEn(z.izq, v) === z.der;
    setPesas((ps) => [...ps, { v, ok }]);
    if (ok) setRetro({ estado: "bien", texto: `x = ${num(v)} equilibra: ${z.der === 0 ? "un factor se vuelve 0." : `los dos lados valen ${z.der}.`}` });
    else { limpio.current = false; setRetro({ estado: "mal", texto: z.especial?.[v] ?? `Con x = ${num(v)} la izquierda da ${num(valorEn(z.izq, v))}, no ${z.der}.${z.pista ? " " + z.pista : ""}` }); }
  }

  function sonTodas() {
    const faltan = z.sol.filter((s) => !buenas.includes(s));
    if (faltan.length === 0) {
      const ok = limpio.current;
      setResultados((r) => [...r, ok]);
      detalle.current.push({ item: z.id, ok, respuesta: buenas.join(", "), orden: i + 1 });
      if (!ok) onFallo?.({ item: z.id });
      setListo(true);
      setRetro({ estado: "bien", texto: `Son todas: x = ${z.sol.map(num).join(" y x = ")}. ${z.der === 0 ? "Propiedad del producto cero: cada una anula un factor." : "Con 0 al otro lado, cada una anuló un factor."}` });
      return;
    }
    limpio.current = false;
    setRetro({ estado: "mal", texto: z.falta?.[faltan[0]] ?? (buenas.length === 0 ? "Aún no hay ninguna. Busca qué x vuelve 0 cada factor." : "Falta una: ¿qué otro valor vuelve 0 un factor?") });
  }

  function seguir() {
    if (i + 1 < ECUACIONES.length) { setI(i + 1); setTexto(""); setPesas([]); setUltimo(null); setRetro(null); setListo(false); limpio.current = true; return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / ECUACIONES.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  if (!empezado) {
    return (
      <div className="tt" data-pieza={id} data-inicio-hacer>
        <style>{CSS_TALLER}{CSS}</style>
        <div className="tt-escena h10-escena" style={{ minHeight: 230 }}>
          <Balanza izq="(x-2)(x-3)" der={0} x={null} />
          <div className="h10-pie" style={{ justifyContent: "center" }}><Mascota especie="panda" tamano={130} animo="tranquila" titulo="El panda, que sostiene la balanza" /></div>
        </div>
        <p className="tt-papel">Tu papel: inspector del taller de Teo</p>
        <p className="tt-texto">El panda cuida la balanza de la igualdad: solo se queda quieta si los dos lados valen lo mismo.</p>
        <h2 className="tt-consigna">Encuentra todos los x que equilibran la balanza.</h2>
        <BarraAccion><button type="button" className="tt-boton tt-boton--primario" onClick={() => setEmpezado(true)} data-empezar>Empezar</button></BarraAccion>
      </div>
    );
  }

  return (
    <div className="tt" data-pieza={id}>
      <style>{CSS_TALLER}{CSS}</style>
      <div className="h10-barra" aria-label={`Ecuación ${i + 1} de ${ECUACIONES.length}`}>
        {ECUACIONES.map((x, k) => <span key={x.id} data-hecho={k < resultados.length ? (resultados[k] ? "1" : "0") : undefined} />)}
      </div>
      <div className="tt-pizarra h10-escena" data-escena>
        <Balanza izq={z.izq} der={z.der} x={ultimo} />
        <div className="h10-pie">
          <Mascota especie="panda" tamano={96} animo={ultimo !== null && valorEn(z.izq, ultimo) === z.der ? "feliz" : "tranquila"} style={{ flex: "none" }} />
          <div className="h10-pesas" aria-label="Valores probados" style={{ flex: 1, justifyContent: "flex-start", paddingBottom: 10 }}>
            {pesas.length === 0 && <span className="tt-texto--2" style={{ fontSize: 14 }}>Aún no hay pesas.</span>}
            {pesas.map((p) => <span key={p.v} className="h10-pesa" data-ok={p.ok ? "1" : "0"}>x = {num(p.v)} {p.ok ? "✓" : "✗"}</span>)}
          </div>
        </div>
      </div>
      <p className="tt-texto--2" style={{ margin: 0, fontSize: 15 }}>{z.mini}</p>
      {!listo && (
        <>
          <h2 className="tt-consigna">¿Qué x equilibra? Pruébalo en la balanza.</h2>
          <EntradaMate valor={texto} onCambio={setTexto} onEnviar={poner} estado={undefined} etiqueta="Un valor de x"
            prefijo={<span style={{ font: '600 19px/1 "Geist Mono", monospace' }}>x =</span>}
            sufijo={<button type="button" className="tt-boton" onClick={poner} data-poner style={{ minHeight: 52, padding: "0 12px" }}>Poner</button>} />
        </>
      )}
      {retro && <RetroTT estado={retro.estado}>{retro.texto}</RetroTT>}
      <BarraAccion>
        {listo ? <button type="button" className="tt-boton tt-boton--primario" onClick={seguir} data-siguiente>{i + 1 < ECUACIONES.length ? "Siguiente ecuación" : "Terminar"}</button>
          : <button type="button" className="tt-boton tt-boton--primario" onClick={sonTodas} data-todas>Listo, son todas</button>}
      </BarraAccion>
    </div>
  );
}
