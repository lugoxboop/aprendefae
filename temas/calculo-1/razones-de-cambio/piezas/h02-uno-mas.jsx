/*
 * c1-raz-h02 · MIL BENEFICIARIOS MÁS (Gen) — Z2 costo marginal K′(q) ≈ K(q + 1) − K(q). Medio, 25 FP.
 *
 * Ingenio: la Secretaría pregunta cuánto cuesta sumar el siguiente bloque de mil beneficiarios al
 * subsidio. El analista responde con el costo marginal K′(q). Al acertar aparecen DOS BARRAS
 * lado a lado sobre la bolsa de dinero: el costo exacto del mil siguiente, K(q + 1) − K(q)
 * (a guiones), y K′(q) (continua). Casi iguales: siempre difieren en 0,5 porque la curva se dobla
 * entre q y q + 1 (como en Z2). En la pizarra, la tangente rosa en q y el escalón hasta q + 1.
 * Errores del plan: E-Z2 tomar K′(q) como el costo de q (m1, m2, m3: K(q)); dar el costo exacto en
 * vez del marginal (m1–m4); costo promedio (m2); evaluar en q + 1 (m3); derivar mal 0,5q² (m1, m4).
 * Progresión: q dado (m1, m2) → «pasar de 30 a 31 mil» hay que ver que es K′(30) (m3) → al revés:
 * ¿con cuántos miles el siguiente mil cuesta 30? (m4: resolver K′(q) = 30).
 * Respaldo: práctica de recuperación con retro por error; contraste exacto vs. aproximado con
 * dos barras (doble codificación, Mayer); problema inverso para transferencia.
 * Fidelidad (Stewart §3.7, ej. de costo marginal): C′(x) ≈ C(x + 1) − C(x), el costo de producir
 * una unidad más. Cifras distintas de las de Z2 (C′(10) = 22, C′(16) = 28).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RZ, Escena, Gato, Ilustrado, K, PAPEL_T10, Pizarra, Portada, PreguntaAprox, Progreso, Teo, dK, n, tangenteSeg, useRonda } from "./comun-hacer.jsx";

export const ITEMS = [
  { id: "m1", q: 10, pedida: 16, sufijo: "millones", prefijo: "K′(10) =", pide: "Hoy hay 10 mil beneficiarios. ¿Cuánto costará, más o menos, el mil número 11?",
    consigna: "Escribe el costo marginal en q = 10.",
    tipicos: [{ valor: 182, retro: "182 es K(10): lo que cuestan los 10 mil. Piden el siguiente mil." }, { valor: 16.5, retro: "16,5 es el costo exacto, K(11) − K(10). Piden el marginal, K′(10)." }, { valor: 11, retro: "0,5q² se deriva a q, no a 0,5q: K′(q) = 6 + q." }],
    bien: "K′(10) = 6 + 10 = 16: el mil número 11 cuesta cerca de 16 millones." },
  { id: "m2", q: 20, pedida: 26, sufijo: "millones", prefijo: "K′(20) =", pide: "El programa creció a 20 mil. Teo pide el costo marginal ahí.",
    consigna: "Escribe el costo marginal en q = 20.",
    tipicos: [{ valor: 392, retro: "392 es K(20), el costo total. El marginal es K′(20)." }, { valor: 19.6, retro: "19,6 es el costo promedio, K(20) ÷ 20. El marginal es K′(20)." }, { valor: 26.5, retro: "26,5 es el costo exacto del mil 21. Piden K′(20)." }],
    bien: "K′(20) = 26: con 20 mil, el siguiente mil cuesta cerca de 26 millones." },
  { id: "m3", q: 30, pedida: 36, sufijo: "millones", prefijo: "≈", pide: "Pasar de 30 mil a 31 mil beneficiarios. ¿Cuánto cuesta, más o menos?",
    consigna: "Aproxima ese costo con el costo marginal.",
    tipicos: [{ valor: 37, retro: "37 es K′(31). El marginal se toma donde estás: q = 30." }, { valor: 36.5, retro: "36,5 es el costo exacto. Piden aproximarlo con K′(30)." }, { valor: 702, retro: "702 es K(30), el costo de los 30 mil. Piden el siguiente mil." }],
    bien: "K′(30) = 36: pasar a 31 mil cuesta cerca de 36 millones." },
  { id: "m4", q: 24, pedida: 24, sufijo: "mil", prefijo: "q =", pide: "Hacienda pone un tope: el siguiente mil no puede costar más de 30 millones.",
    consigna: "¿Con cuántos miles el marginal llega a 30?",
    tipicos: [{ valor: 48, retro: "Así sería con K′(q) = 6 + 0,5q. Pero 0,5q² se deriva a q." }, { valor: 23.5, retro: "23,5 iguala el costo exacto a 30. Piden igualar el marginal: 6 + q = 30." }, { valor: 30, retro: "30 es el costo, no la cantidad. Resuelve 6 + q = 30." }],
    bien: "6 + q = 30, q = 24: con 24 mil, el siguiente mil cuesta cerca de 30." },
];

export default function H02UnoMas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-raz-h02-uno-mas";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RZ + CSS_H02;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "bolsa-dinero", alto: 88 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "edificio-oficinas", alto: 96 }} alto={216} />}
        papel={PAPEL_T10}
        contexto="Atender q miles de beneficiarios cuesta K(q) = 72 + 6q + 0,5q² millones (cifras de ejemplo). La Secretaría quiere saber cuánto cuesta crecer."
        reto="Calcula cuánto cuesta, más o menos, el siguiente mil." />
    );
  }

  const q = it.q; const exacto = K(q + 1) - K(q); const marg = dK(q); const tope = 40;
  const plano = { x: [0, 34], y: [0, 800], marcas: 5, marcasY: 100 };
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="rz-tablero of-cae" key={it.id}>
        <Ilustrado id={it.id === "m4" ? "senal-vial" : "bolsa-dinero"} alto={54} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Pedido {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.pide}</p>
          <div className="rz-dato h02-k"><Formula tex="K(q) = 72 + 6q + 0{,}5q^2" /></div>
        </div>
      </div>
      <Pizarra {...plano} alto={200} rotuloX="q (miles)" rotuloY="K (millones)" margenIzq={36}
        titulo={`Curva del costo K(q).${listo ? ` En q = ${q}: K = ${n(K(q))}, tangente de pendiente ${marg}.` : ""}`}
        curvas={[{ f: K, color: "s", ancho: 3.5 }]}
        segmentos={listo ? [tangenteSeg(K, marg, q, { medio: 7 })] : []}
        puntos={listo ? [{ id: "a", x: q, y: K(q), color: "k", etiqueta: `K(${q}) = ${n(K(q))}`, dx: q >= 20 ? -122 : 12, dy: q >= 20 ? -12 : 26 }] : []}
        leyenda={listo ? [{ texto: `tangente en q = ${q}: pendiente ${marg}`, color: "#F592CF" }] : null} />
      {listo && (
        <div className="h02-caja of-cae" data-barras>
          <Gato tamano={60} animo="feliz" style={{ flex: "none" }} />
          <div className="rz-barras" style={{ flex: 1, minWidth: 0 }}>
            <p className="of-rotulo" style={{ margin: 0 }}>El mil número {q + 1}</p>
            <div className="rz-barra" style={{ "--c": "#F2C14E", "--w": `${(exacto / tope) * 100}%` }}><span>Exacto: K({q + 1}) − K({q})</span><b>{n(exacto)}</b><i data-guion="1" /></div>
            <div className="rz-barra" style={{ "--c": "#F592CF", "--w": `${(marg / tope) * 100}%` }}><span>Marginal: K′({q})</span><b>{n(marg)}</b><i /></div>
            <p className="h02-dif">Difieren en 0,5: la curva se dobla entre {q} y {q + 1}.</p>
          </div>
        </div>
      )}
      {!listo && <h2 className="of-consigna">{it.consigna}</h2>}
      <PreguntaAprox key={it.id + "q"} pedida={it.pedida} tol={0.01} mostrar={n(it.pedida)} prefijo={it.prefijo} sufijo={it.sufijo}
        tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.consigna} retroOtro="Ese no es. Deriva K: K′(q) = 6 + q, y úsala en el punto."
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.h02-caja { display: flex; gap: 8px; align-items: center; }
.h02-k { font-size: 17px; white-space: nowrap; }
@media (max-width: 360px) { .h02-k { font-size: 14px; } }
.h02-dif { margin: 0; font: 600 13px/1.3 Geist, sans-serif; color: #C9CDD4; }
@media (max-width: 360px) { .h02-caja > :first-child { display: none; } }
`;
