/*
 * c1-opt-h01 · ENCUENTRA EL MÁXIMO (Gen) — O1 números críticos y O2 método del intervalo cerrado. Medio, 25 FP.
 *
 * Ingenio: Hacienda cobra un peaje urbano y Teo necesita la tarifa que más ingreso deja, dentro
 * de lo que el concejo permite. El analista escribe DÓNDE está el máximo y CUÁNTO vale. Al
 * acertar el dónde, el gato levanta la tabla de CANDIDATOS como columnas de altura f(c): los dos
 * bordes y los críticos de adentro; el crítico que cae fuera del intervalo sale tachado. La
 * columna más alta lleva ▲ (gancho visual: el método del intervalo cerrado hecho podio de
 * alturas, sin trofeos: solo la altura de cada candidato).
 * Errores del plan: E-O2 olvidar los bordes (m2 y m3 tienen el máximo en un borde); E-O1 creer que
 * el crítico es el máximo (m2: el crítico 6 cae fuera; m3: el máximo local en 1 no es el absoluto).
 * Progresión: crítico adentro (m1) → crítico fuera, máximo en el borde (m2) → cúbica con máximo
 * local adentro pero absoluto en el borde (m3).
 * Respaldo: práctica de recuperación con retro por error típico; la tabla de candidatos como
 * ejemplo resuelto que aparece DESPUÉS de intentar (productive failure, Kapur 2008); doble
 * codificación número + altura (Mayer).
 * Fidelidad (Stewart §4.1, método del intervalo cerrado): el máximo absoluto de una f continua en
 * [a, b] está en un número crítico de (a, b) o en un extremo. Cifras de ejemplo, distintas de O2
 * (g = x² − 4x + 5 en [0, 5]).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_OT, CSS_PR, Candidatos, Escena, Gato, I, Ilustrado, PAPEL_T11, Pizarra, Portada, PreguntaNumero, Progreso, Teo, candidatos, nn, useRonda } from "./comun-hacer.jsx";

const g3 = (m) => m ** 3 - 6 * m * m + 9 * m + 2;

export const ITEMS = [
  { id: "m1", ilustrado: "semaforo", titulo: "Peaje sin tope", f: I, tex: "I(p) = 12p - p^2", intervalo: [0, 10], criticos: [6], fuera: [],
    nota: "I: millones por día · p: tarifa en miles de pesos, de 0 a 10", nombre: "I", v: "p", plano: { x: [0, 10], y: [0, 40], marcas: 1, marcasY: 10 },
    xMax: 6, yMax: 36, derivada: "I'(p) = 12 - 2p = 0 \\Rightarrow p = 6",
    tipX: [{ valor: 10, retro: "En p = 10, I(10) = 20. Compara con el crítico: I(6) = 36." }, { valor: 0, retro: "En p = 0 no se cobra: I(0) = 0. Busca donde I′ = 0." }, { valor: 12, retro: "12 está fuera de [0, 10]. Resuelve I′(p) = 12 − 2p = 0." }],
    tipY: [{ valor: 6, retro: "6 es la tarifa. Te piden el ingreso: I(6) = 72 − 36." }, { valor: 0, retro: "0 es I′(6). Te piden I(6), el ingreso." }, { valor: 108, retro: "Revisa p²: 12·6 − 6² = 72 − 36." }],
    bienX: "Eso: I′(p) = 12 − 2p se anula en p = 6, y gana a los dos bordes.", bienY: "I(6) = 72 − 36 = 36 millones por día." },
  { id: "m2", ilustrado: "pancarta", titulo: "El concejo pone tope", f: I, tex: "I(p) = 12p - p^2", intervalo: [0, 4], criticos: [6], fuera: [6],
    nota: "Mismo peaje, pero la tarifa va de 0 a 4 (tope del concejo)", nombre: "I", v: "p", plano: { x: [0, 10], y: [0, 40], marcas: 1, marcasY: 10 },
    xMax: 4, yMax: 32, derivada: "I'(p) = 0 \\Rightarrow p = 6 \\notin [0,\\ 4]",
    tipX: [{ valor: 6, retro: "p = 6 está fuera de [0, 4]: el concejo no deja cobrarla." }, { valor: 0, retro: "I(0) = 0. Mira el otro borde: I(4) = 32." }],
    tipY: [{ valor: 36, retro: "36 es I(6), y 6 está fuera. Evalúa el borde: I(4)." }, { valor: 4, retro: "4 es la tarifa. Te piden el ingreso: I(4) = 48 − 16." }, { valor: 64, retro: "Revisa p²: 12·4 − 4² = 48 − 16." }],
    bienX: "Eso: el crítico cae fuera, así que el máximo está en un borde: p = 4.", bienY: "I(4) = 48 − 16 = 32 millones por día." },
  { id: "m3", ilustrado: "factura", titulo: "Recaudo del año", f: g3, tex: "g(m) = m^3 - 6m^2 + 9m + 2", intervalo: [0, 5], criticos: [1, 3], fuera: [],
    nota: "g: miles de millones recaudados en el mes m · m de 0 a 5", nombre: "g", v: "m", plano: { x: [0, 5], y: [0, 25], marcas: 1, marcasY: 5 },
    xMax: 5, yMax: 22, derivada: "g'(m) = 0 \\Rightarrow m = 1,\\ 3",
    tipX: [{ valor: 1, retro: "En m = 1 hay un pico local, g(1) = 6. Mira el borde: g(5)." }, { valor: 3, retro: "En m = 3 hay un valle: g(3) = 2. Busca el más alto." }, { valor: 0, retro: "g(0) = 2. Compara también g(1), g(3) y g(5)." }],
    tipY: [{ valor: 6, retro: "6 es g(1), un máximo local. El borde da más: g(5)." }, { valor: 5, retro: "5 es el mes. Te piden el recaudo: g(5)." }, { valor: 2, retro: "2 es el mínimo (g(0) = g(3) = 2). Te piden el máximo." }],
    bienX: "Eso: el pico de m = 1 es local; el borde m = 5 queda más alto.", bienY: "g(5) = 125 − 150 + 45 + 2 = 22 mil millones." },
];

export default function H01EncuentraMaximo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-opt-h01-encuentra-maximo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [paso, setPaso] = useState("x");
  const [okX, setOkX] = useState(true);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_OT + CSS_H01;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "semaforo", alto: 96 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "bolsa-dinero", alto: 80 }} alto={216} />}
        papel={PAPEL_T11}
        contexto="Hacienda cobra un peaje urbano. Teo quiere la tarifa que más ingreso deja, dentro de lo que permite el concejo. Fórmulas de ejemplo."
        reto="Escribe dónde está el máximo y cuánto vale." />
    );
  }

  const [a, b] = it.intervalo;
  const filas = candidatos(it.f, a, b, it.criticos);
  const verTabla = paso !== "x";
  function resueltoX({ ok }) { setOkX(ok); setPaso("y"); }
  function resueltoY({ ok, respuesta }) { setPaso("fin"); ronda.anotar(it.id, ok && okX, respuesta); }
  function seguir() { setPaso("x"); setOkX(true); ronda.seguir(); }
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ot-escena of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={58} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Encargo {ronda.paso + 1} de {ITEMS.length}: {it.titulo}</p>
          <div className="ot-dato"><Formula tex={it.tex} /></div>
          <p className="ot-nota">{it.nota}</p>
        </div>
      </div>
      <Pizarra {...it.plano} alto={210} rotuloX={it.v} rotuloY={it.nombre}
        titulo={`Curva de ${it.nombre} en [${a}, ${b}]. Fuera del intervalo, a guiones.${verTabla ? ` Máximo en ${it.v} = ${it.xMax}: ${it.yMax}.` : ""}`}
        curvas={[{ f: it.f, color: "tenue", ancho: 2, guion: true }, { f: it.f, color: "s", ancho: 4, desde: a, hasta: b }]}
        segmentos={[{ x1: a, y1: it.plano.y[0], x2: a, y2: it.plano.y[1], color: "#F2C14E", ancho: 1.5, guion: true }, { x1: b, y1: it.plano.y[0], x2: b, y2: it.plano.y[1], color: "#F2C14E", ancho: 1.5, guion: true }]}
        puntos={verTabla ? filas.map((r) => ({ id: "c" + r.x, x: r.x, y: r.y, color: r.max ? "k" : "e", etiqueta: r.max ? `▲ ${nn(r.y)}` : undefined, dx: r.x === b ? -44 : 8, dy: -10 })) : []}
        leyenda={[{ texto: `permitido: [${a}, ${b}]`, color: "#B9A4FF" }, { texto: "bordes", color: "#F2C14E", guion: true }]} />
      {verTabla && (
        <div className="h01-gato of-cae" data-gato>
          <p className="eo-gato" style={{ margin: 0 }}><Gato tamano={48} animo="feliz" /><span className="of-texto" style={{ fontSize: 15 }}><Formula tex={it.derivada} /></span></p>
          <Candidatos filas={filas} nombre={it.nombre} variable={it.v} fuera={it.fuera} />
        </div>
      )}
      {paso === "x" && <h2 className="of-consigna">¿En qué {it.v} está el máximo de {it.nombre}?</h2>}
      {paso === "x" && <PreguntaNumero key={it.id + "x"} pedida={it.xMax} tipicos={it.tipX} retroBien={it.bienX} conFraccion={false} etiqueta={`Valor de ${it.v} del máximo`}
        prefijo={<span className="eo-prefijo">{it.v} =</span>} onResuelta={resueltoX} onFallo={() => onFallo?.({ item: it.id, paso: "donde" })} />}
      {paso !== "x" && <h2 className="of-consigna">{paso === "y" ? `¿Cuánto vale ese máximo, ${it.nombre}(${it.xMax})?` : "Máximo hallado."}</h2>}
      {paso !== "x" && <PreguntaNumero key={it.id + "y"} pedida={it.yMax} tipicos={it.tipY} retroBien={it.bienY} conFraccion={false} etiqueta={`Valor de ${it.nombre}(${it.xMax})`}
        prefijo={<span className="eo-prefijo">{it.nombre}({it.xMax}) =</span>} onResuelta={resueltoY} onFallo={() => onFallo?.({ item: it.id, paso: "cuanto" })} />}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H01 = `
.h01-gato { display: grid; gap: 8px; padding: 10px; border-radius: 16px; border: 2px dashed #4FC2B2; background: #141a24; }
`;
