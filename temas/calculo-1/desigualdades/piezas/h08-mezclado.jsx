/*
 * c1-des-h08 · MEZCLADO: ¿QUÉ TIPO ES? (Gen) — D9 estrategia. Difícil, 50 FP.
 *
 * Ingenio: cierre del día de elecciones. Llegan seis desigualdades revueltas de todo el
 * informe (cifras de ejemplo). Por cada una, Paso 1: el analista toca su TIPO en el diagrama
 * de decisión (cuatro losas ilustradas: lineal = regla, polinomio = montaña, fracción =
 * candado, valor absoluto = cinta métrica), y la losa dice qué se hace primero. Paso 2:
 * escribe el conjunto solución (con ∅ y ℝ disponibles).
 * Idea del plan (D9): ¿lineal? ¿polinomio? ¿fracción? ¿valor absoluto? Se practica mezclado
 * (Gen). Errores que vuelven: E-D1, E-D2, E-D3 (multiplicar en cruz en r2), E-D5.
 * Selección: 2 al azar de cada nivel (fácil → medio → difícil), así es mezclado y progresivo.
 * Los dos de «trampa» (x² + 1 > 0 → ℝ, |x − 2| < −1 → ∅) están en el nivel difícil.
 * Respaldo: práctica intercalada, que obliga a elegir la estrategia (Rohrer y Taylor, 2007;
 * Rohrer, 2012); recuperación espaciada del tema completo (Roediger y Karpicke, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1H, CSS_DG, CSS_EA, CSS_OF, CSS_PR, Escena, Gato, Hoja, Ilustrado, PAPEL, Portada, PreguntaConjunto, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun-hacer.jsx";

export const TIPOS = [
  { id: "lineal", nombre: "Lineal", objeto: "regla-madera", primero: "Despejar; si divides por negativo, voltear.", pista: "x sin potencias, sin barras y sin x abajo: es lineal." },
  { id: "polinomio", nombre: "Polinomio", objeto: "maqueta-montana", primero: "Todo a un lado, factorizar y tabla de signos.", pista: "Hay x² o x³ y ninguna x abajo: polinomio." },
  { id: "fraccion", nombre: "Fracción", objeto: "caja-fuerte", primero: "Todo a un lado; ceros de arriba y de abajo.", pista: "Hay x en el denominador: es una fracción." },
  { id: "absoluto", nombre: "Valor absoluto", objeto: "cinta-metrica", primero: "Distancia: cerca es un pedazo, lejos son dos.", pista: "Las barras | | mandan: es valor absoluto." },
];
export const BANCO = [
  [
    { id: "l1", tipo: "lineal", tex: "7 - 2x \\ge 1", pedida: "(-∞,3]", tipicos: [{ resp: "[3,∞)", retro: "Al dividir entre −2 el ≥ pasa a ≤." }] },
    { id: "a1", tipo: "absoluto", tex: "|x + 1| \\le 2", pedida: "[-3,1]", tipicos: [{ resp: "[-1,3]", retro: "|x + 1| es la distancia a −1, no a 1." }] },
    { id: "p1", tipo: "polinomio", tex: "x^2 - 4 > 0", pedida: "(-∞,-2)∪(2,∞)", tipicos: [{ resp: "(2,∞)", retro: "x = −5 también cumple: 25 − 4 > 0." }, { resp: "(-2,2)", retro: "Ese tramo da negativo. Se pide > 0." }] },
  ],
  [
    { id: "r1", tipo: "fraccion", tex: "\\dfrac{x-3}{x+2} \\le 0", pedida: "(-2,3]", tipicos: [{ resp: "[-2,3]", retro: "En x = −2 el denominador vale 0: nunca entra." }] },
    { id: "d1", tipo: "lineal", tex: "-3 \\le 1 - 2x < 5", pedida: "(-2,2]", tipicos: [{ resp: "[-2,2)", retro: "Al voltear, el ≤ queda junto al 2: (−2, 2]." }] },
    { id: "a2", tipo: "absoluto", tex: "|3 - x| > 1", pedida: "(-∞,2)∪(4,∞)", tipicos: [{ resp: "(2,4)", retro: "> es lejos del 3: dos pedazos." }] },
  ],
  [
    { id: "p2", tipo: "polinomio", tex: "x^2 + 1 > 0", pedida: "ℝ", tipicos: [{ resp: "∅", retro: "x² nunca es negativo: x² + 1 siempre pasa de 0." }] },
    { id: "a3", tipo: "absoluto", tex: "|x - 2| < -1", pedida: "∅", tipicos: [{ resp: "(1,3)", retro: "Una distancia nunca es menor que −1: ningún número." }, { resp: "ℝ", retro: "Una distancia nunca es negativa: ningún x cumple." }] },
    { id: "r2", tipo: "fraccion", tex: "\\dfrac{2}{x-1} < 1", pedida: "(-∞,1)∪(3,∞)", tipicos: [{ resp: "(3,∞)", retro: "Multiplicar en cruz pierde x < 1: ahí x − 1 es negativo." }] },
    { id: "p3", tipo: "polinomio", tex: "x^3 > x", pedida: "(-1,0)∪(1,∞)", tipicos: [{ resp: "(1,∞)", retro: "Dividir entre x pierde tramos: x = −0,5 también cumple." }] },
  ],
];

const CSS = `
.h08-hoja { font-size: 24px; text-align: center; }
.h08-losas { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h08-losa { display: grid; grid-template-columns: auto 1fr; align-items: center; gap: 6px; min-height: 64px; padding: 6px 8px; border-radius: 14px; border: 1.5px solid #3A3F49; background: #1B1E24; color: #F4F5F7; font: 700 15px/1.15 Geist, Inter, sans-serif; text-align: left; cursor: pointer; touch-action: manipulation; }
.h08-losa img { width: 44px; height: 44px; object-fit: contain; }
.h08-losa[data-marca="mal"] { border-color: #F28B6A; opacity: .75; }
.h08-losa[data-marca="bien"] { border-color: #4FC2B2; background: rgba(79,194,178,.12); }
.h08-losa:disabled { cursor: default; }
.h08-primero { display: grid; grid-template-columns: auto 1fr; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: rgba(242,193,78,.1); border: 1.5px solid #6b5a33; font-size: 15px; color: #F4F5F7; }
.h08-primero b { font: 600 11px/1.2 "Geist Mono", monospace; color: #F2C14E; text-transform: uppercase; letter-spacing: .06em; display: block; }
`;

export default function H08Mezclado({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-des-h08-mezclado";
  const [empezado, setEmpezado] = useState(false);
  const [lista] = useState(() => BANCO.flatMap((nivel) => barajar(nivel).slice(0, 2)));
  const ronda = useRonda(lista.length, terminar);
  const q = lista[ronda.paso];
  const [marcas, setMarcas] = useState({});
  const [tipoOk, setTipoOk] = useState(false);
  const [limpio, setLimpio] = useState(true);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_C1H + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena mascota={<><Teo tamano={118} style={{ flex: "none", margin: "0 -8px" }} /><Gato tamano={92} style={{ flex: "none" }} /></>} der={{ id: "marcador-estadio", alto: 74 }} alto={200} />}
        papel={PAPEL}
        contexto="Cierre del día: llegan seis desigualdades revueltas del informe (cifras de ejemplo). Antes de resolver, hay que saber qué tipo es."
        reto="Toca el tipo de cada una y escribe su solución." />
    );
  }

  const tipo = TIPOS.find((t) => t.id === q.tipo);
  function elegir(t) {
    if (tipoOk) return;
    if (t.id === q.tipo) { setMarcas((m) => ({ ...m, [t.id]: "bien" })); setTipoOk(true); setRetro(null); return; }
    setLimpio(false); onFallo?.({ item: q.id }); setMarcas((m) => ({ ...m, [t.id]: "mal" })); setRetro({ estado: "mal", texto: tipo.pista });
  }
  function seguir() { setMarcas({}); setTipoOk(false); setLimpio(true); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_C1H}{CSS}</style>
      <Progreso total={lista.length} resultados={ronda.resultados} />
      <Escena mascota={<Gato tamano={92} animo={ronda.resuelto ? "feliz" : "quieta"} style={{ flex: "none" }} />} der={{ id: "marcador-estadio", alto: 60, abajo: 24 }} alto={116} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, flex: 1, minWidth: 0 }}><p className="of-rotulo">Desigualdad {ronda.paso + 1} de {lista.length}</p><p className="of-texto" style={{ fontSize: 14, marginTop: 4 }}>{tipoOk ? "Paso 2: resuélvela." : "Paso 1: ¿qué tipo es?"}</p></div>
      </Escena>
      <Hoja key={q.id}><p className="h08-hoja"><Formula tex={q.tex} /></p></Hoja>
      <div className="dg-pizarra" data-escena>
        <div className="h08-losas" role="group" aria-label="Diagrama de decisión: tipo de desigualdad">
          {TIPOS.map((t) => (
            <button key={q.id + t.id} type="button" className="h08-losa" data-tipo={t.id} data-marca={marcas[t.id]} disabled={tipoOk || marcas[t.id] === "mal"} onClick={() => elegir(t)}>
              <Ilustrado id={t.objeto} alto={44} />{t.nombre}
            </button>
          ))}
        </div>
      </div>
      {!tipoOk && <h2 className="of-consigna">¿Qué tipo de desigualdad es?</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {tipoOk && (
        <>
          <div className="h08-primero of-cae"><Ilustrado id={tipo.objeto} alto={40} /><span><b>Primero</b>{tipo.primero}</span></div>
          {!ronda.resuelto && <h2 className="of-consigna">Escribe el conjunto solución.</h2>}
          <PreguntaConjunto key={"q" + q.id} pedida={q.pedida} tipicos={q.tipicos} conTodo
            retroBien={`Bien: ${tipo.nombre.toLowerCase()}, y el conjunto exacto.`}
            onFallo={() => { setLimpio(false); onFallo?.({ item: q.id }); }}
            onResuelta={({ ok, respuesta }) => ronda.anotar(q.id, ok && limpio, respuesta)} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
