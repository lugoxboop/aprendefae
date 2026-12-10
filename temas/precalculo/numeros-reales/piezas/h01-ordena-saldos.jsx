/*
 * pc-num-h01 · ORDENA LOS SALDOS (Gen) — N1, enteros y recta numérica. Fácil.
 *
 * Ingenio: el saldo de cada proyecto de la oficina es un entero; más a la
 * izquierda en la recta = menor (debe más). El analista toca los saldos del
 * menor al mayor y cada uno VUELA a su sitio en la recta: el orden se ve como
 * posición, no como regla. Ronda 3: valor absoluto como DISTANCIA al 0 (cuánto
 * dinero se mueve, sin importar el lado), con el tramo dibujado.
 * Errores del plan: E-N1 (−8 > −2 «porque 8 es más grande»), |x| como «quitar
 * el signo» sin sentido de distancia.
 * Respaldo: práctica de recuperación con retro inmediata y señalización (Mayer):
 * el color del lado (violeta deuda, cian a favor) va SIEMPRE con el signo escrito.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_OF, COLOR, Gato, Ilustrado, Portada, Progreso, Recta, RetroOF, Teo, barajar } from "./comun/oficina.jsx";

const sig = (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");

/* Rondas de ordenar: proyectos con saldo (millones, cifras inventadas). */
export const RONDAS = [
  { id: "r1", saldos: [["Becas", 5], ["Agua potable", -8], ["Salud", -2], ["Archivo", 0]] },
  { id: "r2", saldos: [["Escuelas", 7], ["Puentes", -10], ["Semillas", -1], ["Radio", 3], ["Vacunas", -6]] },
];
/* Ronda 3: ¿cuál está más lejos de 0? (valor absoluto = distancia) */
export const LEJOS = [
  { id: "d1", a: ["Agua potable", -9], b: ["Becas", 6], resp: "a", retro: { a: "Sí: |−9| = 9 y |6| = 6. Mueve más dinero.", b: "6 está a 6 pasos del 0; −9 está a 9. Gana −9.", igual: "No: 9 pasos contra 6 pasos." } },
  { id: "d2", a: ["Radio", -4], b: ["Semillas", 4], resp: "igual", retro: { a: "Están a 4 pasos cada uno: |−4| = |4| = 4.", b: "Están a 4 pasos cada uno: |−4| = |4| = 4.", igual: "Exacto: |−4| = |4| = 4. El signo solo dice el lado." } },
  { id: "d3", a: ["Salud", -3], b: ["Escuelas", 7], resp: "b", retro: { a: "−3 está a 3 pasos del 0; 7 está a 7.", b: "Sí: |7| = 7 y |−3| = 3.", igual: "No: 3 pasos contra 7 pasos." } },
];

function retroOrden(tocado, faltan) {
  const menor = Math.min(...faltan.map(([, v]) => v));
  if (tocado < 0 && menor < 0) return `${sig(tocado)} está más cerca de 0 que ${sig(menor)}: debe menos. Busca más a la izquierda.`;
  if (tocado >= 0 && menor < 0) return `Primero van las deudas: ${sig(menor)} está a la izquierda del 0.`;
  return `${sig(menor)} es menor que ${sig(tocado)}: está más a la izquierda.`;
}

const CSS = `
.h01-pizarra { padding: 14px 10px 6px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49;
  background-image: linear-gradient(rgba(244,245,247,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(244,245,247,.05) 1px, transparent 1px); background-size: 22px 22px; }
.h01-lados { display: flex; justify-content: space-between; margin: 0 4px 2px; font: 600 12px/1.2 Geist, Inter, sans-serif; }
.h01-tarjetas { display: grid; grid-template-columns: repeat(auto-fill, minmax(132px, 1fr)); gap: 8px; }
.h01-tarjeta { display: grid; gap: 2px; justify-items: start; min-height: 64px; padding: 8px 12px; border-radius: 12px; border: 2px solid; background: #1B1E24; color: #F4F5F7; cursor: pointer; touch-action: manipulation; font: inherit; text-align: left; }
.h01-tarjeta[data-papel="neg"] { border-color: ${COLOR.neg}; } .h01-tarjeta[data-papel="pos"] { border-color: ${COLOR.pos}; } .h01-tarjeta[data-papel="cero"] { border-color: #D7DAE0; border-style: dashed; }
.h01-tarjeta small { font: 600 12px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h01-tarjeta b { font: 800 24px/1 "Geist Mono", monospace; }
.h01-tarjeta:disabled { opacity: .28; cursor: default; }
.h01-tarjeta:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
`;

export default function H01OrdenaSaldos({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [paso, setPaso] = useState(0); // 0,1 = rondas de ordenar; 2,3,4 = lejos
  const [puestos, setPuestos] = useState([]); // valores ya en la recta
  const [orden, setOrden] = useState(() => RONDAS.map((r) => barajar(r.saldos)));
  const [errores, setErrores] = useState(0);
  const [retro, setRetro] = useState(null);
  const [listo, setListo] = useState(false);
  const [elegida, setElegida] = useState(null);
  const [resultados, setResultados] = useState([]);
  const [sacude, setSacude] = useState(null);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h01-ordena-saldos";
  const total = RONDAS.length + LEJOS.length;

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => { setOrden(RONDAS.map((r) => barajar(r.saldos))); setEmpezado(true); }}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 0, padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="libro-contable" alto={96} style={{ flex: "none", marginBottom: 18, transform: "rotate(-5deg)" }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="calculadora" alto={74} style={{ flex: "none", marginBottom: 20 }} />
          </div>
        }
        papel="analista financiero de la oficina de cooperación"
        contexto="Teo, el tesorero, lleva el saldo de cada proyecto. Unos tienen plata a favor; otros deben (saldo negativo). Millones, cifras inventadas."
        reto="Toca los saldos del menor al mayor." />
    );
  }

  function anotar(ok, item, respuesta) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item, ok, respuesta, orden: detalle.current.length + 1 });
  }

  const enOrden = paso < RONDAS.length;
  const ronda = enOrden ? RONDAS[paso] : null;
  const lejos = enOrden ? null : LEJOS[paso - RONDAS.length];

  function tocarSaldo(nombre, v) {
    if (listo) return;
    const faltan = ronda.saldos.filter(([, x]) => !puestos.includes(x));
    const menor = Math.min(...faltan.map(([, x]) => x));
    if (v !== menor) {
      setErrores((e) => e + 1); onFallo?.({ item: ronda.id });
      setSacude(nombre); setTimeout(() => setSacude(null), 260);
      setRetro({ estado: "mal", texto: retroOrden(v, faltan) });
      return;
    }
    const nuevos = [...puestos, v];
    setPuestos(nuevos);
    if (nuevos.length === ronda.saldos.length) {
      setListo(true);
      anotar(errores === 0, ronda.id, nuevos.join(" < "));
      setRetro({ estado: "bien", texto: `Ordenados: ${[...nuevos].map(sig).join(" < ")}. Más a la izquierda, menor.` });
    } else setRetro(null);
  }

  function elegirLejos(op) {
    if (listo) return;
    setElegida(op); setListo(true);
    const ok = op === lejos.resp;
    if (!ok) onFallo?.({ item: lejos.id });
    anotar(ok, lejos.id, op);
    setRetro({ estado: ok ? "bien" : "mal", texto: lejos.retro[op] });
  }

  function seguir() {
    if (paso + 1 < total) { setPaso(paso + 1); setPuestos([]); setErrores(0); setRetro(null); setListo(false); setElegida(null); return; }
    const aciertos = [...resultados].filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / total) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  /* Recta: en las rondas de ordenar, los puestos; en «lejos», los dos y sus tramos al 0. */
  const marcas = enOrden
    ? puestos.map((v, k) => ({ v, texto: sig(v), papel: v < 0 ? "neg" : v > 0 ? "pos" : "neutro", fila: k % 2 }))
    : [lejos.a, lejos.b].map(([n, v], k) => ({ v, clave: n, texto: sig(v), papel: v < 0 ? "neg" : "pos", fila: k }));

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={total} resultados={resultados} />
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
        <Teo tamano={92} animo={listo && retro?.estado === "bien" ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <p className="of-texto of-texto--2" style={{ paddingBottom: 8 }}>
          {enOrden ? (paso === 0 ? "Primer informe: cuatro proyectos." : "Llegó el informe grande: cinco proyectos, tres en deuda.")
            : "La junta pregunta: ¿qué proyecto mueve más plata, sin importar si es deuda o a favor?"}
        </p>
      </div>
      <div className="h01-pizarra" data-escena>
        <div className="h01-lados" aria-hidden="true"><span className="of-neg">← debe (menor)</span><span className="of-pos">a favor (mayor) →</span></div>
        <div>
          <Recta min={-10} max={12} rotulos={[-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10, 12]} marcas={marcas} alto={enOrden ? 96 : 120} tramos={!enOrden && listo ? [lejos.a, lejos.b].map(([, v]) => ({ v, papel: v < 0 ? "neg" : "pos" })) : []}
            etiqueta={enOrden ? `Recta numérica de −10 a 12 con ${puestos.length} saldos puestos` : "Recta con los dos saldos y su distancia al cero"} />
        </div>
        {!enOrden && listo && <p className="of-texto of-texto--2" style={{ textAlign: "center", margin: "4px 0 6px" }}>|{sig(lejos.a[1])}| = {Math.abs(lejos.a[1])} · |{sig(lejos.b[1])}| = {Math.abs(lejos.b[1])}</p>}
      </div>

      {enOrden ? (
        <>
          <h2 className="of-consigna">Toca los saldos del menor al mayor.</h2>
          <div className="h01-tarjetas" role="group" aria-label="Saldos de los proyectos">
            {orden[paso].map(([n, v]) => (
              <button key={n} type="button" className={`h01-tarjeta${sacude === n ? " of-sacude" : ""}`} data-papel={v < 0 ? "neg" : v > 0 ? "pos" : "cero"} data-saldo={v}
                disabled={puestos.includes(v) || listo} onClick={() => tocarSaldo(n, v)} aria-label={`${n}: saldo ${v < 0 ? "menos " + -v : v}`}>
                <small>{n}</small><b className={v < 0 ? "of-neg" : v > 0 ? "of-pos" : undefined}>{sig(v)}</b>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <h2 className="of-consigna">¿Cuál está más lejos de 0?</h2>
          <div className="h01-tarjetas" role="group" aria-label="Opciones">
            {[["a", lejos.a], ["b", lejos.b]].map(([k, [n, v]]) => (
              <button key={k} type="button" className="h01-tarjeta" data-papel={v < 0 ? "neg" : "pos"} data-op={k} disabled={listo && elegida !== k} onClick={() => elegirLejos(k)}>
                <small>{n}</small><b className={v < 0 ? "of-neg" : "of-pos"}>{sig(v)}</b>
              </button>
            ))}
            <button type="button" className="h01-tarjeta" data-papel="cero" data-op="igual" disabled={listo && elegida !== "igual"} onClick={() => elegirLejos("igual")}>
              <small>o bien</small><b style={{ fontSize: 18 }}>Igual de lejos</b>
            </button>
          </div>
        </>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {listo && (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Gato tamano={84} animo="tranquila" style={{ flex: "none" }} />
          <p className="of-texto of-texto--2">{enOrden ? "En la recta, cada saldo queda a la izquierda del siguiente." : "Valor absoluto = distancia al 0. Nunca es negativo."}</p>
        </div>
      )}
      <BarraAccion>
        {listo ? <button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{paso + 1 < total ? "Siguiente" : "Terminar"}</button> : <span />}
      </BarraAccion>
    </div>
  );
}
