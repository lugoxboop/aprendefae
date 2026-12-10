/*
 * pc-fr-h08 · ¿IGUAL O DISTINTO? (Gen) — R8, errores de reparto. Fácil. La única A-B-C-D del tema.
 *
 * Ingenio: Teo anotó «atajos» que oyó en la cumbre: dos expresiones con un
 * «=» y un signo de pregunta. El analista decide si son la misma expresión
 * (para todo valor) o no. Al elegir, el gato pone dos pares de números en las
 * dos tarjetas y el signo del medio se vuelve «=» o «≠» (forma y texto, no
 * solo color). Tres atajos falsos del plan (E-R6 1/x + 1/y = 1/(x + y),
 * E-R7 a/(b + c) = a/b + a/c, E-R2 cancelar un término) y dos verdaderos
 * (repartir el numerador, la suma bien hecha), para que no se responda
 * «siempre falso». Orden aleatorio en cada intento; opciones también.
 * Respaldo: refutación con contraejemplo numérico (plan R8); un contraejemplo
 * basta para tumbar una igualdad (B2).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, Progreso, RetroOF, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_RA } from "./comun/racional.jsx";
import { fraccion, verNumero } from "./comun/numeros.js";

const SI = "si", NO = "no";
/* izq/der: TeX; fi/fd: valor exacto [n, d] con (x, y). */
export const ITEMS = [
  { id: "q1", izq: "\\dfrac{1}{x}+\\dfrac{1}{y}", der: "\\dfrac{1}{x+y}", es: NO,
    fi: (x, y) => [x + y, x * y], fd: (x, y) => [1, x + y],
    retro: { [SI]: "Con x = 2, y = 3: ½ + ⅓ = ⅚, y 1/5 no es ⅚.", [NO]: "Bien: ½ + ⅓ = ⅚, pero 1/(2 + 3) = 1/5." } },
  { id: "q2", izq: "\\dfrac{x+y}{5}", der: "\\dfrac{x}{5}+\\dfrac{y}{5}", es: SI,
    fi: (x, y) => [x + y, 5], fd: (x, y) => [x + y, 5],
    retro: { [SI]: "Bien: el numerador sí se reparte, porque el 5 está abajo de todo.", [NO]: "Sí son iguales: mismo denominador, se suman los de arriba." } },
  { id: "q3", izq: "\\dfrac{6}{x+y}", der: "\\dfrac{6}{x}+\\dfrac{6}{y}", es: NO,
    fi: (x, y) => [6, x + y], fd: (x, y) => [6 * (x + y), x * y],
    retro: { [SI]: "El denominador no se reparte: 6/5 no es 3 + 2.", [NO]: "Bien: con x = 2, y = 3 da 6/5 contra 5." } },
  { id: "q4", izq: "\\dfrac{1}{x}+\\dfrac{1}{y}", der: "\\dfrac{x+y}{xy}", es: SI,
    fi: (x, y) => [x + y, x * y], fd: (x, y) => [x + y, x * y],
    retro: { [SI]: "Bien: común xy, y arriba queda y + x.", [NO]: "Sí son iguales: es la suma con denominador común xy." } },
  { id: "q5", izq: "\\dfrac{x+3}{3}", der: "x", es: NO,
    fi: (x) => [x + 3, 3], fd: (x) => [x, 1],
    retro: { [SI]: "El 3 de arriba es un término, no un factor: no se cancela.", [NO]: "Bien: con x = 2, da 5/3, no 2." } },
];
const PARES = [[2, 3], [1, 1]];
const OPC = [{ v: SI, rot: "Sí: dan lo mismo para todo valor" }, { v: NO, rot: "No: con algún valor dan distinto" }];

const CSS = `
.h08-mesa { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 6px; padding: 14px 8px; border-radius: 14px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35); }
.h08-mesa .katex { color: #121418; }
.h08-tarjeta { display: grid; place-items: center; min-height: 92px; padding: 8px 4px; border-radius: 12px; background: #fff; border: 2px solid #d9cfbd; font-size: 20px; overflow-x: auto; }
.h08-signo { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: #1B1E24; color: #F4F5F7; font: 800 26px/1 Geist, sans-serif; }
.h08-signo[data-r="si"] { background: #4FC2B2; color: #0d1f1c; } .h08-signo[data-r="no"] { background: #F28B6A; color: #2a120b; }
.h08-opc { display: grid; gap: 8px; }
.h08-op { min-height: 56px; padding: 10px 14px; border-radius: 12px; border: 1.5px solid #3A3F49; background: #262A32; color: #F4F5F7; font: 600 16px/1.3 Geist, Inter, sans-serif; text-align: left; cursor: pointer; touch-action: manipulation; }
.h08-op[aria-pressed="true"] { border-color: #6F86FF; box-shadow: 0 0 0 2px #6F86FF; }
.h08-op:disabled { cursor: default; opacity: .8; }
.h08-gato { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h08-gato table { width: 100%; border-collapse: collapse; font: 600 14px/1.3 "Geist Mono", monospace; }
.h08-gato td, .h08-gato th { padding: 3px 4px; border-bottom: 1px dashed #3A3F49; text-align: right; } .h08-gato td:first-child, .h08-gato th:first-child { text-align: left; }
.h08-gato th { font: 600 11px/1.2 Geist, sans-serif; color: #B6BBC5; text-transform: uppercase; letter-spacing: .06em; }
`;

export default function H08IgualDistinto({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [ITEMS[0], ...barajar(ITEMS.slice(1))]);
  const [opciones, setOpciones] = useState(() => barajar(OPC));
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-fr-h08-igual-distinto";
  const [elegida, setElegida] = useState(null);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_RA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="nota-adhesiva" alto={64} style={{ flex: "none", marginBottom: 40 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="pantalla-proyeccion" alto={120} style={{ flex: "none", marginBottom: 20 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="En los pasillos de la cumbre, Teo oyó «atajos» para operar fracciones. Antes de usarlos en el informe, el analista revisa si cada uno es cierto."
        reto="¿Las dos expresiones son la misma?" />
    );
  }

  const it = orden[ronda.paso];
  const valor = (f, p) => { const [n, d] = f(...p); return fraccion(n, d); };
  function elegir(v) {
    if (ronda.resuelto) return;
    setElegida(v);
    const ok = v === it.es;
    if (!ok) onFallo?.({ item: it.id, opcion: v });
    setRetro({ estado: ok ? "bien" : "mal", texto: it.retro[v] });
    ronda.anotar(it.id, ok, v);
  }
  function seguir() { setElegida(null); setRetro(null); setOpciones(barajar(OPC)); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_RA}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={ronda.resuelto ? (elegida === it.es ? "feliz" : "tranquila") : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">Atajo {ronda.paso + 1} de {orden.length}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>Teo lo anotó en el pasillo.</p>
        </div>
      </div>
      <div className="h08-mesa of-cae" key={it.id} data-escena>
        <div className="h08-tarjeta"><Formula tex={it.izq} /></div>
        <div className="h08-signo" data-r={ronda.resuelto ? it.es : undefined} aria-label={ronda.resuelto ? (it.es === SI ? "son iguales" : "son distintas") : "¿son iguales?"}>
          {ronda.resuelto ? (it.es === SI ? "=" : "≠") : "?"}
        </div>
        <div className="h08-tarjeta"><Formula tex={it.der} /></div>
      </div>
      <h2 className="of-consigna">¿Las dos expresiones son la misma?</h2>
      <div className="h08-opc" role="group" aria-label="Opciones">
        {opciones.map((o) => (
          <button key={o.v} type="button" className="h08-op" aria-pressed={elegida === o.v} disabled={ronda.resuelto} onClick={() => elegir(o.v)} data-opcion={o.v}>{o.rot}</button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {ronda.resuelto && (
        <div className="h08-gato of-cae" data-comprueba>
          <Gato tamano={70} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato prueba con números</p>
            <table>
              <thead><tr><th>Valores</th><th>Izq.</th><th>Der.</th></tr></thead>
              <tbody>{PARES.map((p) => { const a = valor(it.fi, p), b = valor(it.fd, p); const igual = a.n === b.n && a.d === b.d; return (
                <tr key={p.join()}><td>x={p[0]}{it.id !== "q5" ? `, y=${p[1]}` : ""}</td><td>{verNumero(a)}</td><td>{verNumero(b)} {igual ? "=" : "≠"}</td></tr>
              ); })}</tbody>
            </table>
          </div>
        </div>
      )}
      {ronda.resuelto && <BotonSeguir ronda={{ ...ronda, seguir }} />}
    </div>
  );
}
