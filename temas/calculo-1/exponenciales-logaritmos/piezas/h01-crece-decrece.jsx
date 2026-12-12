/*
 * c1-exp-h01 · ¿CRECE O DECRECE? (Gen) — L1 función exponencial aˣ. Fácil, 10 FP.
 *
 * Ingenio: el analista recibe cantidades de la campaña (la noticia falsa, la tinta de un cartel,
 * el padrón…). Cada una llega como TARJETA con su fórmula y su tabla de 0 a 3. El estudiante la
 * lleva a uno de tres cajones: «crecimiento» (a > 1), «decaimiento» (0 < a < 1) o «no es exponencial»
 * (la x en la base: E-L6, 2ˣ vs x²). Al acertar, la pizarra dibuja la curva y en cada punto
 * aparece el salto «× a»: el mismo multiplicador en cada paso es lo que la hace exponencial; en
 * x² los saltos cambian. Nunca solo color: cada cajón tiene flecha y texto.
 * Progresión: 2ˣ (obvio) → (1/2)ˣ → x² (la trampa) → 0,8ˣ (decimal) → 1,05ˣ (crece poco, pero
 * crece) → 2⁻ˣ (parece crecer y se apaga).
 * Respaldo: clasificar contrastando casos parecidos (aprendizaje por contraste, Rittle-Johnson y
 * Star, 2007); recuperación activa sobre la definición del Aprender L1; doble codificación tabla
 * + curva (Mayer, principio multimedia).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1F, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Cajones, Escena, Ilustrado, PAPEL, Pizarra, Portada, Progreso, RetroOF, TablaFn, Teo, d, useRonda } from "./comun-hacer.jsx";

const CAJONES = [
  { id: "crece", texto: "Crecimiento: a > 1", icono: "↗" },
  { id: "apaga", texto: "Decaimiento: 0 < a < 1", icono: "↘" },
  { id: "no", texto: "No es exponencial", icono: "≠" },
];

export const TARJETAS = [
  { id: "e1", ilustrado: "celular", dato: "Cada hora se duplica la gente que comparte la noticia falsa.", tex: "N(x) = 2^{x}", f: (x) => 2 ** x, va: "crece", salto: "×2",
    retro: { apaga: "Cada hora hay el doble, no la mitad: la base 2 es mayor que 1.", no: "La x está arriba, en el exponente: sí es exponencial." },
    bien: "Base 2 > 1: cada hora × 2. Crece." },
  { id: "e2", ilustrado: "pancarta", dato: "La lluvia borra cada semana la mitad de la tinta que le queda al cartel.", tex: "T(x) = \\left(\\tfrac{1}{2}\\right)^{x}", f: (x) => 0.5 ** x, va: "apaga", salto: "×½",
    retro: { crece: "Mira la tabla: 1, 0,5, 0,25… Multiplicar por ½ achica.", no: "La x está en el exponente: es exponencial, con base ½." },
    bien: "Base ½, entre 0 y 1: cada semana × ½. Decrece, sin llegar a 0." },
  { id: "e3", ilustrado: "tarima-plaza", dato: "La plaza del mitin es un cuadrado de lado x metros. Su área:", tex: "A(x) = x^{2}", f: (x) => x * x, va: "no", salto: null,
    retro: { crece: "Crece, sí, pero la x está en la base: es potencia, no exponencial.", apaga: "Crece, y además la x está en la base: no es exponencial." },
    bien: "x² tiene la x en la base: sus saltos cambian (×4, ×2,25…). No es exponencial." },
  { id: "e4", ilustrado: "pendon", dato: "Cada año, una valla de la campaña vale 0,8 de lo que valía.", tex: "V(x) = 0{,}8^{x}", f: (x) => 0.8 ** x, va: "apaga", salto: "×0,8",
    retro: { crece: "0,8 es menor que 1: multiplicar por 0,8 achica.", no: "La x está en el exponente: es exponencial, con base 0,8." },
    bien: "Base 0,8, entre 0 y 1: cada año pierde 20 %. Decrece." },
  { id: "e5", ilustrado: "urna-vidrio", dato: "El padrón electoral crece 5 % cada año (en veces el padrón de hoy).", tex: "P(x) = 1{,}05^{x}", f: (x) => 1.05 ** x, va: "crece", salto: "×1,05",
    retro: { apaga: "Crece poco por paso, pero 1,05 > 1: siempre sube.", no: "La x está en el exponente: es exponencial, con base 1,05." },
    bien: "Base 1,05 > 1: crece despacio, pero crece, y cada vez más." },
  { id: "e6", ilustrado: "celular", dato: "La atención a un video de la campaña, hora tras hora:", tex: "M(x) = 2^{-x}", f: (x) => 2 ** -x, va: "apaga", salto: "×½",
    retro: { crece: "2⁻ˣ = (½)ˣ: 1, 0,5, 0,25… El menos voltea la base.", no: "Sí es exponencial: 2⁻ˣ = (½)ˣ, con x en el exponente." },
    bien: "2⁻ˣ = (½)ˣ: base ½. Decrece, y nunca es negativa." },
];

export default function H01CreceDecrece({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-exp-h01-crece-decrece";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TARJETAS.length, terminar);
  const t = TARJETAS[ronda.paso];
  const [elegido, setElegido] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1F + CSS_EO;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "celular", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "pancarta", alto: 96 }} alto={214} />}
        papel={PAPEL}
        contexto="En la campaña, unas cantidades se multiplican por lo mismo cada paso y otras no. Cifras de ejemplo."
        reto="Lleva cada tarjeta a su cajón." />
    );
  }

  const listo = ronda.resuelto;
  const filas = [0, 1, 2, 3].map((x) => [x, d(t.f(x), 3)]);
  function elegir(op) {
    if (listo) return;
    setElegido(op);
    if (op === t.va) { setRetro({ estado: "bien", texto: t.bien }); ronda.anotar(t.id, fallos === 0, op); return; }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: t.id });
    if (f >= 2) { setElegido(t.va); setRetro({ estado: "bien", texto: `Va en «${CAJONES.find((c) => c.id === t.va).texto}». ${t.bien}` }); ronda.anotar(t.id, false, op); return; }
    setRetro({ estado: "mal", texto: t.retro[op] });
  }
  function seguir() { setElegido(null); setFallos(0); setRetro(null); ronda.seguir(); }
  const yMax = t.va === "no" ? 10 : t.va === "crece" ? Math.max(2, t.f(3) * 1.15) : 1.2;
  const saltos = t.salto ? [t.salto, t.salto, t.salto] : ["×?", "×4", "×2,25"];

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={TARJETAS.length} resultados={ronda.resultados} />
      <div className="c1f-tarjeta of-cae" key={t.id} data-va={listo ? (t.va === "crece" ? "izq" : "der") : undefined}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <Ilustrado id={t.ilustrado} alto={58} style={{ flex: "none" }} />
          <div style={{ minWidth: 0 }}>
            <p className="of-rotulo">Tarjeta {ronda.paso + 1} de {TARJETAS.length}</p>
            <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.35 }}>{t.dato}</p>
          </div>
        </div>
        <div style={{ textAlign: "center", fontSize: 22, marginTop: 6 }}><Formula tex={t.tex} /></div>
        <TablaFn rotX="x" rotY="valor" filas={filas} titulo={`Tabla de ${t.tex}`} />
      </div>
      {!listo && <h2 className="of-consigna">¿A qué cajón va esta tarjeta?</h2>}
      <Cajones opciones={CAJONES} elegido={elegido} marca={listo ? "bien" : "mal"} onElegir={elegir} deshabilitado={listo} etiqueta="Cajones: crecimiento, decaimiento, no es exponencial" />
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {listo && (
        <Pizarra x={[-0.5, 3.6]} y={[0, yMax]} marcas={1} marcasY={yMax > 5 ? 2 : yMax > 2 ? 1 : 0.25} alto={220} rotuloX="x" rotuloY="valor"
          titulo={`Curva de ${t.tex} con los saltos entre x = 0 y x = 3`}
          curvas={[{ f: t.f, color: t.va === "no" ? "k" : "s", ancho: 3.5, desde: t.va === "no" ? 0 : -0.5, hasta: 3.6 }]}
          puntos={[0, 1, 2, 3].map((x) => ({ id: "p" + x, x, y: t.f(x), color: "k", etiqueta: x === 0 ? null : saltos[x - 1], dx: -14, dy: -12 }))}
          leyenda={[{ texto: t.va === "no" ? "saltos distintos: no es exponencial" : `mismo salto ${t.salto} en cada paso`, color: t.va === "no" ? "#F2C14E" : "#B9A4FF" }]} />
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
