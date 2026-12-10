/*
 * pc-ec-h03 · ¿UNA, NINGUNA O INFINITAS? (Gen) — Q4 casos especiales. Fácil. La ÚNICA de selección del tema.
 *
 * Ingenio: el panda pone la cuenta en la balanza y el analista APUESTA cuántas
 * soluciones tiene. Al elegir, cae la ficha rosa «− (las x)» en los dos platos:
 * si quedan dos números distintos (0 = 1) la viga se inclina para siempre; si
 * quedan iguales (0 = 0) se nivela con cualquier x; si queda x sola, se nivela
 * con un solo valor. Debajo, el panda prueba tres valores de x en la ORIGINAL
 * (texto ✓/✗, no solo color). Errores del plan: «0 = 5 es un error de cuentas»
 * y «0 = 0 da x = 0» (q6 tiene x = 0 como solución ÚNICA, para separar las dos
 * ideas). q1 primero; el resto y las opciones, al azar.
 * Respaldo: predecir y revelar (refutación; Butterfield y Metcalfe, 2001);
 * prueba con valores (plan Q4).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, RetroOF, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { Balanza, CSS_BZ, Panda } from "./comun/balanza.jsx";
import { evaluar } from "./comun/algebra.js";
import { verNumero } from "./comun/numeros.js";

const OPCIONES = [
  { id: "una", texto: "Una solución" },
  { id: "ninguna", texto: "Ninguna solución" },
  { id: "infinitas", texto: "Infinitas soluciones" },
];

/* quita: la ficha que cae; queda: [izq, der] en TeX tras quitar las x. */
export const ITEMS = [
  { id: "q1", titulo: "Dos llegadas", tex: "x+1=x+2", izq: "x+1", der: "x+2", resp: "ninguna", quita: "-\\,x", queda: ["1", "2"], prueba: [-1, 0, 4],
    retro: { ninguna: "Exacto: 1 = 2 es falso con cualquier x.", una: "¿Cuál? Quita x de los dos lados: queda 1 = 2.", infinitas: "Prueba x = 0: 1 ≠ 2. Ninguna x sirve." } },
  { id: "q2", titulo: "El grupo de seis", tex: "2(x+3)=2x+6", izq: "2(x+3)", der: "2x+6", resp: "infinitas", quita: "-\\,2x", queda: ["6", "6"], prueba: [-2, 0, 5],
    retro: { infinitas: "Exacto: los dos lados son la misma expresión.", una: "Prueba dos x distintas: las dos sirven.", ninguna: "Prueba x = 0: 6 = 6. Sí hay." } },
  { id: "q3", titulo: "Dos cotizaciones", tex: "3x+1=x+7", izq: "3x+1", der: "x+7", resp: "una", quita: "-\\,x", queda: ["2x+1", "7"], prueba: [0, 3, 5],
    retro: { una: "Exacto: queda 2x = 6, solo x = 3.", ninguna: "Quedan x de un lado: sí se puede despejar.", infinitas: "Prueba x = 0: 1 ≠ 7. No sirve cualquiera." } },
  { id: "q4", titulo: "Cuatro mesas", tex: "4x-8=4(x-2)", izq: "4x-8", der: "4(x-2)", resp: "infinitas", quita: "-\\,4x", queda: ["-8", "-8"], prueba: [-1, 0, 6],
    retro: { infinitas: "Exacto: 4(x − 2) es 4x − 8. Siempre igual.", una: "Prueba dos x distintas: las dos sirven.", ninguna: "Queda −8 = −8: es verdad, no un error." } },
  { id: "q5", titulo: "El descuento fijo", tex: "5-2x=-2x+1", izq: "5-2x", der: "-2x+1", resp: "ninguna", quita: "+\\,2x", queda: ["5", "1"], prueba: [-1, 0, 2],
    retro: { ninguna: "Exacto: 5 = 1 nunca es verdad.", una: "Suma 2x a los dos lados: queda 5 = 1.", infinitas: "Prueba x = 0: 5 ≠ 1." } },
  { id: "q6", titulo: "Cero de ganancia", tex: "3(x-1)=2x-3", izq: "3(x-1)", der: "2x-3", resp: "una", quita: "-\\,2x", queda: ["x-3", "-3"], prueba: [-1, 0, 2],
    retro: { una: "Exacto: x = 0. Cero también es una solución.", ninguna: "Prueba x = 0: −3 = −3. Sí hay.", infinitas: "Prueba x = 2: 3 ≠ 1. Solo sirve x = 0." } },
];
const NUM = { ninguna: "No hay x que cumpla.", infinitas: "Cualquier x cumple.", una: "Un solo x cumple." };

const CSS = `
.h03-ops { display: grid; gap: 8px; }
.h03-op { min-height: 54px; border-radius: 14px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; font: 700 17px/1.2 Geist, Inter, sans-serif; text-align: left; padding: 10px 14px; display: flex; gap: 12px; align-items: center; cursor: pointer; }
.h03-op i { font-style: normal; display: inline-grid; place-items: center; width: 34px; height: 34px; border-radius: 9px; background: #1B1E24; border: 1px solid #3A3F49; font: 800 15px/1 "Geist Mono", monospace; color: #F2C14E; flex: none; }
.h03-op[data-marca="bien"] { border-color: #4FC2B2; background: rgba(79,194,178,.12); }
.h03-op[data-marca="mal"] { border-color: #F28B6A; background: rgba(242,139,106,.1); }
.h03-op:disabled { cursor: default; }
.h03-tabla { width: 100%; border-collapse: collapse; font: 600 15px/1.3 "Geist Mono", monospace; }
.h03-tabla th { font: 600 11px/1.2 Geist, sans-serif; text-transform: uppercase; letter-spacing: .06em; color: #B6BBC5; text-align: left; padding: 4px; }
.h03-tabla td { padding: 5px 4px; border-top: 1px dashed #3A3F49; }
.h03-tabla td:last-child { text-align: right; font-family: Geist, sans-serif; }
`;
const ICONO = { una: "1", ninguna: "0", infinitas: "∞" };

export default function H03UnaNingunaInfinitas({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [ITEMS[0], ...barajar(ITEMS.slice(1))]);
  const [ops, setOps] = useState(() => barajar(OPCIONES));
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-ec-h03-una-ninguna-infinitas";
  const [elegida, setElegida] = useState(null);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_BZ + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="reloj-arena" alto={84} style={{ flex: "none", marginBottom: 24 }} />
            <Panda tamano={165} style={{ flex: "none", margin: "0 -2px" }} />
            <Ilustrado id="carpeta-abierta" alto={78} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="No toda ecuación tiene una sola respuesta. Algunas no se cumplen con ningún x; otras, con todos. El panda lo prueba en su balanza."
        reto="¿Cuántas soluciones tiene cada ecuación?" />
    );
  }

  const it = orden[ronda.paso];
  const revelado = ronda.resuelto;

  function elegir(op) {
    if (revelado) return;
    const ok = op === it.resp;
    setMarcas((m) => ({ ...m, [op]: ok ? "bien" : "mal" }));
    setRetro({ estado: ok ? "bien" : "mal", texto: it.retro[op] });
    if (!ok) { onFallo?.({ item: it.id, opcion: op }); if (Object.keys(marcas).length >= 1) { revelar(false, op); } return; }
    revelar(Object.keys(marcas).length === 0, op);
  }
  function revelar(ok, op) { setElegida(op); ronda.anotar(it.id, ok, op); }
  function seguir() { setElegida(null); setMarcas({}); setRetro(null); setOps(barajar(OPCIONES)); ronda.seguir(); }

  const [qi, qd] = it.queda;
  const cuenta = (v) => { const a = evaluar(it.izq, { x: v }), b = evaluar(it.der, { x: v }); return [a, b, a.n * b.d === b.n * a.d]; };
  const nivelFin = it.resp !== "ninguna" ? (it.resp === "infinitas" ? true : null) : false;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_BZ}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena of-escena--piso" data-escena style={{ padding: "10px 8px 30px" }} key={it.id}>
        <p className="of-rotulo" style={{ textAlign: "center", marginBottom: 6 }}>{it.titulo} · cifras inventadas</p>
        <Balanza izq={revelado ? qi : it.izq} der={revelado ? qd : it.der} caida={revelado ? { tex: it.quita, clave: it.id } : null}
          inclina={revelado && it.resp === "ninguna" ? 0.7 * Math.sign(Number(qi) - Number(qd)) : 0} nivel={revelado ? nivelFin : null}
          rotulos={revelado ? ["queda", "queda"] : ["izquierda", "derecha"]}
          etiqueta={revelado ? `Tras quitar las x: ${qi} y ${qd}.` : `La ecuación ${it.izq} = ${it.der}.`} />
        <div style={{ display: "flex", justifyContent: "center", marginTop: -8 }}><Panda tamano={88} animo={revelado ? "feliz" : "tranquila"} /></div>
      </div>
      <div style={{ textAlign: "center", fontSize: 22 }}><Formula tex={it.tex} /></div>
      {!revelado && <h2 className="of-consigna">¿Cuántas soluciones tiene?</h2>}
      <div className="h03-ops" role="group" aria-label="Opciones">
        {ops.map((o) => (
          <button key={o.id} type="button" className="h03-op" data-op={o.id} data-marca={marcas[o.id] ?? (revelado && o.id === it.resp ? "bien" : undefined)} disabled={revelado || marcas[o.id]} onClick={() => elegir(o.id)}>
            <i aria-hidden="true">{ICONO[o.id]}</i>{o.texto}
          </button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {revelado && (
        <div className="of-escena of-cae" style={{ padding: 12 }} data-comprueba>
          <p className="of-rotulo" style={{ marginBottom: 4 }}>El panda prueba en la original · {NUM[it.resp]}</p>
          <table className="h03-tabla"><thead><tr><th>x</th><th>izquierda</th><th>derecha</th><th>¿Nivelada?</th></tr></thead><tbody>
            {it.prueba.map((v) => { const [a, b, ok] = cuenta(v); return (
              <tr key={v}><td>{verNumero(v)}</td><td>{verNumero(a)}</td><td>{verNumero(b)}</td><td style={{ color: ok ? "#4FC2B2" : "#F28B6A" }}>{ok ? "✓ sí" : "✗ no"}</td></tr>
            ); })}
          </tbody></table>
        </div>
      )}
      {elegida && <BotonSeguir ronda={{ ...ronda, seguir }} />}
    </div>
  );
}
