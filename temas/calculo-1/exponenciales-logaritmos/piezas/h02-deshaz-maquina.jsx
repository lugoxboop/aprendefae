/*
 * c1-exp-h02 · DESHAZ LA MÁQUINA (Gen) — L3 funciones inversas. Medio, 25 FP.
 *
 * Ingenio: cada fórmula de la campaña es una MÁQUINA (la sumadora ilustrada): entra x, sale f(x).
 * Al analista le llega solo la salida y debe devolverse: la bola de salida se queda a la derecha
 * y la entrada es «?». Primero con números (f⁻¹(10)), luego escribiendo la fórmula f⁻¹(x), y al
 * acertar la máquina se rotula f⁻¹ y la pizarra muestra f y f⁻¹ como espejo en y = x (L3).
 * El error central del plan es E-L1 (f⁻¹ = 1/f): en cada ítem, el valor 1/f tiene retro propia.
 * Progresión: suma (m1) → multiplica (m2) → dos pasos, escribir f⁻¹ (m3) → dos pasos al revés
 * (m4) → 2ˣ, la inversa que aún no tiene nombre (m5, puente a L4).
 * Respaldo: generar la respuesta (efecto de generación, Slamecka y Graf, 1978); el error típico
 * con su retro propia (aprendizaje con errores, Metcalfe, 2017); doble representación máquina +
 * gráfica (Mayer).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1F, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Escena, PAPEL, Pizarra, Portada, PreguntaFuncion, PreguntaNumero, Progreso, Sumadora, Teo, useRonda } from "./comun-hacer.jsx";

export const MAQUINAS = [
  { id: "m1", dato: "La máquina de turnos suma 4 al número de fila. Salió el turno 10.", tex: "f(x) = x + 4", inv: "x - 4", salida: 10, pedida: 6,
    tipicos: [{ resp: "1/14", retro: "Eso es 1/f(10). f⁻¹ deshace: ¿qué entró para que saliera 10?" }, { resp: "14", retro: "Eso es f(10): la máquina hacia adelante. Devuélvete." }],
    bien: "Entró 6: 6 + 4 = 10. f⁻¹ resta lo que f sumó." },
  { id: "m2", dato: "La máquina de afiches triplica cada pedido: f(x) = 3x. Salieron 12.", tex: "f(x) = 3x", inv: "x / 3", salida: 12, pedida: 4,
    tipicos: [{ resp: "1/36", retro: "Eso es 1/f(12). La inversa no es «uno sobre f»." }, { resp: "36", retro: "Eso es f(12). Devuélvete: ¿qué número, triplicado, da 12?" }],
    bien: "Entró 4: 3 · 4 = 12. f⁻¹ divide entre 3." },
  { id: "m3", dato: "Pago a voluntarios, en miles de pesos por x horas: f(x) = 2x + 5.", tex: "f(x) = 2x + 5", inv: "(x - 5)/2", g: (x) => (x - 5) / 2, f: (x) => 2 * x + 5, formula: true,
    tipicos: [{ g: (x) => 1 / (2 * x + 5), retro: "Eso es 1/f(x). f⁻¹ deshace los pasos; no voltea la fracción." }, { g: (x) => (x + 5) / 2, retro: "f sumó 5; para deshacer, se resta 5." }, { g: (x) => x / 2 - 5, retro: "Al revés también el orden: primero − 5, después ÷ 2." }],
    bien: "f⁻¹(x) = (x − 5)/2: primero quita el 5, después divide entre 2." },
  { id: "m4", dato: "La encuesta convierte votos así: f(x) = (x − 1)/4.", tex: "f(x) = \\dfrac{x - 1}{4}", inv: "4x + 1", g: (x) => 4 * x + 1, f: (x) => (x - 1) / 4, formula: true,
    tipicos: [{ g: (x) => 4 / (x - 1), retro: "Eso es 1/f(x). f⁻¹ deshace: × 4 y luego + 1." }, { g: (x) => 4 * x - 1, retro: "f restó 1; para deshacer, se suma 1." }, { g: (x) => 4 * (x + 1), retro: "Al revés también el orden: primero × 4, después + 1." }],
    bien: "f⁻¹(x) = 4x + 1: deshaces el ÷ 4 y después el − 1." },
  { id: "m5", dato: "La noticia falsa: f(x) = 2ˣ personas la tienen tras x horas. Ya la tienen 8.", tex: "f(x) = 2^{x}", inv: "?", salida: 8, pedida: 3,
    tipicos: [{ resp: "1/8", retro: "Eso es 1/f. f⁻¹ pregunta: ¿cuántas horas dan 8?" }, { resp: "4", retro: "Dividir entre 2 no deshace 2ˣ. ¿2 a la qué da 8?" }, { resp: "256", retro: "Eso es f(8) = 2⁸. Devuélvete: ¿qué x da 8?" }],
    bien: "3 horas: 2³ = 8. Esta inversa tiene nombre propio: el logaritmo." },
];

export default function H02DeshazMaquina({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-exp-h02-deshaz-maquina";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(MAQUINAS.length, terminar);
  const m = MAQUINAS[ronda.paso];
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1F + CSS_EO;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "sumadora", alto: 104 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "fajo-formularios", alto: 82 }} alto={214} />}
        papel={PAPEL}
        contexto="Cada fórmula de la campaña es una máquina: entra x, sale f(x). A ti te llega solo la salida. Cifras de ejemplo."
        reto="Deshaz la máquina: de la salida, vuelve a la entrada." />
    );
  }

  const listo = ronda.resuelto;
  function resuelta({ ok, respuesta }) { ronda.anotar(m.id, ok, respuesta); }
  const reglaF = `${m.tex.split("=")[1]}`;

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={MAQUINAS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={m.id}>
        <Teo tamano={66} animo={listo ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Máquina {ronda.paso + 1} de {MAQUINAS.length}</p>
          <p className="eo-frase">{m.dato}</p>
        </div>
      </div>
      <div className="eo-formula"><Formula tex={listo && m.formula ? `f^{-1}(x) = ${m.inv.replace("(x - 5)/2", "\\dfrac{x - 5}{2}").replace("-", "−")}` : m.tex} />
        <small>{listo ? (m.formula ? "la máquina, al revés" : "la entrada, encontrada") : m.formula ? "la máquina hacia adelante" : "← de la salida a la entrada"}</small>
      </div>
      {m.formula ? (
        <Sumadora regla={listo ? `f^{-1}` : reglaF} nombre={listo ? "f⁻¹" : "f"} entrada={listo ? "x" : "x"} salidas={[listo ? "f⁻¹(x)" : "f(x)"]} fase="fuera" alto={104} />
      ) : (
        <Sumadora regla={reglaF} entrada={listo ? m.pedida : "?"} salidas={[m.salida]} fase="fuera" alto={104} />
      )}
      {!listo && <h2 className="of-consigna">{m.formula ? "Escribe la fórmula de f⁻¹(x)." : `¿Cuánto vale f⁻¹(${m.salida})?`}</h2>}
      {m.formula ? (
        <PreguntaFuncion key={m.id + "q"} g={m.g} mostrar={m.inv.replace("-", "−")} tipicos={m.tipicos} retroBien={m.bien} onResuelta={resuelta} onFallo={() => onFallo?.({ item: m.id })} />
      ) : (
        <PreguntaNumero key={m.id + "q"} pedida={m.pedida} tipicos={m.tipicos} retroBien={m.bien} onResuelta={resuelta} onFallo={() => onFallo?.({ item: m.id })} etiqueta={`f inversa de ${m.salida}`} />
      )}
      {listo && m.formula && (
        <Pizarra x={[-2, 10]} y={[-2, 10]} igual rotuloX="x" rotuloY="y" titulo="f y f⁻¹ son espejo una de la otra en la recta y = x"
          curvas={[{ f: (x) => x, color: "tenue", guion: true, ancho: 2 }, { f: m.f, color: "s", ancho: 3 }, { f: m.g, color: "p", ancho: 3 }]}
          leyenda={[{ texto: "f", color: "#B9A4FF" }, { texto: "f⁻¹", color: "#F592CF" }, { texto: "espejo y = x", color: "#8E94A0", guion: true }]} />
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
