/*
 * c1-opt-h04 · ¿SE PUEDE USAR L'HOSPITAL? (Gen) — O6 formas indeterminadas y regla de l'Hospital (E-O4). Medio, 25 FP.
 * La ÚNICA pieza A-B-C-D del tema (1 de 7), con componente animado; va al caso del día y a la sala.
 *
 * Ingenio: el pasante quiere aplicar l'Hospital a todos los cocientes del informe de Hacienda.
 * Antes de dejarlo, el analista decide si cada límite es 0/0, ∞/∞ o no es indeterminado. Al
 * elegir, el gato ACERCA x al punto en una tabla de tres filas (arriba, abajo, cociente) que se
 * llena fila por fila: se ve si arriba y abajo se van a 0, crecen sin fin o se quedan en números.
 * Gancho visual: la fracción gigante con su numerador y su denominador «viajando» en la tabla.
 * Si sí aplica, cierra con la regla bien hecha: derivar ARRIBA y ABAJO por separado (E-O4: no es
 * la regla del cociente).
 * Errores del plan: aplicarla sin 0/0 o ∞/∞ (l2, l4); confundirla con la regla del cociente (cierre
 * de l1 y l3).
 * Progresión: 0/0 que factoriza (l1) → número/número (l2) → ∞/∞ (l3) → número/0 (l4, la trampa:
 * parece «raro» pero no es indeterminada).
 * Respaldo: práctica de recuperación con retro por opción; contraste de casos (Schwartz y
 * Bransford 1998); la tabla de acercamiento ya la usan los Hacer de T7 (transferencia).
 * Fidelidad (Stewart §4.4): l'Hospital vale si el límite es de la forma 0/0 o ∞/∞, y entonces
 * lím f/g = lím f′/g′. Límites distintos de O6 ((x² + 1)/(x + 1) y (eˣ − 1)/x).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_OT, CSS_PR, Conejo, Elige, Escena, Gato, Ilustrado, PAPEL_T11, Portada, Progreso, barajar, nn, useRonda } from "./comun-hacer.jsx";

const NOMBRES = { cero: "Sí: al sustituir da 0/0", inf: "Sí: da ∞/∞", numero: "No: al sustituir da un número", k0: "No: da número/0, no es indeterminada" };

export const ITEMS = [
  { id: "l1", ilustrado: "calculadora", tema: "Costo por trámite al acercarse a 2 sedes", tex: "\\lim_{x \\to 2} \\dfrac{x^2 - 4}{x - 2}", correcta: "cero",
    arriba: (x) => x * x - 4, abajo: (x) => x - 2, xs: [2.1, 2.01, 2.001], cierre: "\\lim \\dfrac{2x}{1} = 4",
    nota: "Se deriva arriba y abajo por separado (no la regla del cociente).",
    retros: { cero: "Eso: 4 − 4 = 0 arriba y 2 − 2 = 0 abajo. Sí aplica.", inf: "Arriba y abajo se van a 0, no crecen sin fin.", numero: "Sustituye: da 0/0, que no es un número.", k0: "Arriba también da 0: es 0/0, sí indeterminada." } },
  { id: "l2", ilustrado: "factura", tema: "Recaudo por contribuyente al acercarse a 1", tex: "\\lim_{x \\to 1} \\dfrac{x^2 + 3}{x + 1}", correcta: "numero",
    arriba: (x) => x * x + 3, abajo: (x) => x + 1, xs: [1.1, 1.01, 1.001], cierre: "\\dfrac{4}{2} = 2",
    nota: "Basta sustituir. Con l'Hospital daría 2x/1 → 2 por casualidad: no se usa.",
    retros: { numero: "Eso: 4/2 = 2. No es indeterminado: se sustituye y listo.", cero: "Sustituye: arriba da 4 y abajo 2, no 0/0.", inf: "x va a 1, no a ∞: nada crece sin fin.", k0: "Abajo da 2, no 0: es un número común." } },
  { id: "l3", ilustrado: "edificio-banco", tema: "Proporción del recaudo cuando la base crece sin fin", tex: "\\lim_{x \\to \\infty} \\dfrac{3x^2 + 1}{x^2 + 5}", correcta: "inf",
    arriba: (x) => 3 * x * x + 1, abajo: (x) => x * x + 5, xs: [10, 100, 1000], cierre: "\\lim \\dfrac{6x}{2x} = 3",
    nota: "Arriba y abajo crecen sin fin: ∞/∞. Se deriva cada uno.",
    retros: { inf: "Eso: arriba y abajo crecen sin fin. Sí aplica.", cero: "Con x enorme nada se va a 0: los dos crecen.", numero: "∞ no se sustituye: arriba y abajo no tienen tope.", k0: "Abajo no se va a 0: x² + 5 crece sin fin." } },
  { id: "l4", ilustrado: "termometro-pared", tema: "Costo por mil cuando el plazo se acerca a 0", tex: "\\lim_{x \\to 0} \\dfrac{x + 1}{x^2}", correcta: "k0",
    arriba: (x) => x + 1, abajo: (x) => x * x, xs: [0.1, 0.01, 0.001], cierre: "\\dfrac{1}{0^{+}} \\to +\\infty",
    nota: "1 entre algo casi 0 crece sin fin: el límite es +∞, sin l'Hospital.",
    retros: { k0: "Eso: 1/0 no es indeterminada: el cociente crece sin fin.", cero: "Arriba da 1, no 0. Solo abajo se va a 0.", inf: "Arriba se queda en 1: no crece sin fin.", numero: "Abajo da 0: no hay un número al sustituir." } },
];

export default function H04LHospital({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-opt-h04-lhospital";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [orden, setOrden] = useState(() => barajar(Object.keys(NOMBRES)));
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_OT + CSS_H04;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libreta-anillada", alto: 88 }} mascota={<Conejo tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 84 }} alto={214} />}
        papel={PAPEL_T11}
        contexto="El pasante quiere usar l'Hospital en todos los cocientes del informe de Hacienda. Antes, tú revisas cada límite. Fórmulas de ejemplo."
        reto="Di si l'Hospital sirve en cada límite." />
    );
  }

  const opciones = orden.map((k) => ({ id: k, texto: NOMBRES[k], retro: it.retros[k] }));
  function seguir() { if (ITEMS[ronda.paso + 1]) setOrden(barajar(Object.keys(NOMBRES))); ronda.seguir(); }
  const aplica = it.correcta === "cero" || it.correcta === "inf";
  const fmt = (v) => (Math.abs(v) >= 1e5 ? `${nn(v / 1e6, 1)} mill.` : nn(v, 4));
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h04-frac of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={54} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Cociente {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="h04-tema">{it.tema}</p>
          <div className="h04-grande"><Formula tex={it.tex} bloque /></div>
        </div>
      </div>
      {listo && (
        <div className="h04-gato of-cae" data-gato>
          <p className="of-rotulo h04-tit"><Gato tamano={44} animo="feliz" /> El gato acerca x</p>
          <table className="h04-tabla" aria-label="Tabla de acercamiento: x, arriba, abajo y cociente">
            <thead><tr><th>x</th><th className="h04-arr">arriba</th><th className="h04-aba">abajo</th><th>cociente</th></tr></thead>
            <tbody>
              {it.xs.map((x, k) => (
                <tr key={x} style={{ animationDelay: `${k * 350}ms` }} className="of-cae">
                  <td>{nn(x, 4)}</td><td className="h04-arr">{fmt(it.arriba(x))}</td><td className="h04-aba">{fmt(it.abajo(x))}</td><td>{fmt(it.arriba(x) / it.abajo(x))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="h04-cierre"><span className="h04-sello" data-aplica={aplica ? "1" : "0"}>{aplica ? "✓ l'Hospital sí" : "✗ l'Hospital no"}</span> <Formula tex={it.cierre} /></p>
          <p className="of-texto" style={{ fontSize: 15, margin: 0 }}>{it.nota}</p>
        </div>
      )}
      {!listo && <h2 className="of-consigna">¿Sirve l'Hospital en este límite?</h2>}
      <Elige key={it.id + "e"} opciones={opciones} correcta={it.correcta} etiqueta="¿Sirve l'Hospital?"
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} onFallo={(o) => onFallo?.({ item: it.id, eleccion: o })} />
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H04 = `
.h04-frac { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px;
  background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 18px rgba(0,0,0,.35); }
.h04-frac p { margin: 0; }
.h04-frac .of-rotulo { color: #555c6b; }
.h04-tema { font: 700 15px/1.3 Geist, sans-serif; color: #1c2a5c; }
.h04-grande { font-size: 22px; overflow-x: auto; }
.h04-gato { display: grid; gap: 8px; padding: 10px; border-radius: 16px; border: 2px dashed #4FC2B2; background: #141a24; }
.h04-tit { display: flex; gap: 8px; align-items: center; margin: 0; }
.h04-tabla { width: 100%; border-collapse: collapse; font: 600 14px/1.3 "Geist Mono", monospace; color: #F4F5F7; }
.h04-tabla th { font: 700 12px/1.2 Geist, sans-serif; color: #C9CDD4; text-align: right; padding: 4px; border-bottom: 1.5px solid #3a4560; }
.h04-tabla td { text-align: right; padding: 5px 4px; border-bottom: 1px solid #262d3d; }
.h04-arr { color: #B9A4FF !important; }
.h04-aba { color: #4FC9E0 !important; }
.h04-cierre { margin: 0; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-size: 18px; color: #F4F5F7; }
.h04-sello { font: 800 14px/1 Geist, sans-serif; padding: 6px 10px; border-radius: 999px; border: 2px solid #4FC2B2; color: #4FC2B2; }
.h04-sello[data-aplica="0"] { border-color: #F2C14E; color: #F2C14E; border-style: dashed; }
@media (max-width: 360px) { .h04-tabla { font-size: 12px; } .h04-grande { font-size: 19px; } }
`;
