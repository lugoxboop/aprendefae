/*
 * c1-exp-h07 · EL TABLERO DEL DÍA (Gen) — repaso mezclado de T5 (L1, L3, L4, L5, L7, L8). Difícil, 50 FP. (M3)
 *
 * Ingenio: Teo clava en el tablero de corcho seis encargos del día, cada uno de una idea distinta
 * y en orden mezclado: el analista no sabe qué herramienta toca hasta leer la nota (práctica
 * intercalada). Cada nota se resuelve con la mecánica de su idea (cajón, número, elegir, tiempo)
 * y queda en el tablero con ✓ o ✗; al final el tablero completo muestra qué idea falló.
 * Errores del plan: E-L6 (r1), E-L1 (r2), leer log como división (r3), E-L2 (r4), E-L4 y bajar
 * el exponente sin ln (r5), E-L5 (r6).
 * Progresión: reconocer → calcular → aplicar una ley → resolver → comprobar.
 * Respaldo: práctica intercalada (Rohrer y Taylor, 2007), recuperación espaciada tras los Hacer
 * del tema (Roediger y Karpicke, 2006); M3 de la skill.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1F, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Cajones, Elige, Escena, Ilustrado, PAPEL, Portada, PreguntaAprox, PreguntaNumero, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun-hacer.jsx";

const CAJONES = [
  { id: "crece", texto: "Crecimiento: a > 1", icono: "↗" },
  { id: "apaga", texto: "Decaimiento: 0 < a < 1", icono: "↘" },
  { id: "no", texto: "No es exponencial", icono: "≠" },
];

export const NOTAS = [
  { id: "r1", idea: "exponencial", tipo: "cajon", dato: "Las inscripciones de voluntarios, mes a mes:", tex: "V(x) = \\left(\\tfrac{5}{4}\\right)^{x}", pide: "¿A qué cajón va?", va: "crece",
    retro: { apaga: "5/4 = 1,25, mayor que 1: cada mes × 1,25. Crece.", no: "La x está en el exponente: es exponencial." }, bien: "Base 5/4 = 1,25 > 1: crece." },
  { id: "r2", idea: "inversa", tipo: "numero", dato: "Pago por horas: f(x) = 2x + 1 (miles de pesos). Alguien cobró 7.", tex: "f^{-1}(7) = \\;?", pide: "¿Cuántas horas trabajó?", pedida: 3,
    tipicos: [{ resp: "1/15", retro: "Eso es 1/f(7). f⁻¹ deshace: (7 − 1)/2." }, { resp: "15", retro: "Eso es f(7). Devuélvete: (7 − 1)/2." }, { resp: "4", retro: "Al revés también el orden: primero − 1, luego ÷ 2." }], bien: "f⁻¹(7) = (7 − 1)/2 = 3 horas." },
  { id: "r3", idea: "logaritmo", tipo: "numero", dato: "Una cadena: cada persona reenvía a 5. Ya la tienen 125.", tex: "\\log_5 125 = \\;?", pide: "¿Cuántas rondas van?", pedida: 3,
    tipicos: [{ resp: "25", retro: "El log no divide: pregunta «¿5 a la qué da 125?»." }, { resp: "625", retro: "Eso es 125 · 5. ¿5 a la qué da 125?" }], bien: "5³ = 125: van 3 rondas." },
  { id: "r4", idea: "leyes", tipo: "elige", dato: "El pasante quiere juntar dos log del informe en uno solo.", tex: "\\log 50 + \\log 2 = \\;?", pide: "¿A qué es igual?", correcta: "a",
    op: [{ id: "a", texto: "log 100 = 2", retro: "Suma de log = log del producto: 50 · 2 = 100." }, { id: "b", texto: "log 52", retro: "El log de la suma no es la suma de log." }, { id: "c", texto: "log 25", retro: "Eso sería log 50 − log 2: la resta." }, { id: "d", texto: "(log 50)(log 2)", retro: "La suma de log no se vuelve producto de log." }], bien: "log 100 = 2." },
  { id: "r5", idea: "ecuacion-exponencial", tipo: "aprox", dato: "Otro padrón de 12 millones crece según el modelo de abajo (t en años).", tex: "12e^{0{,}05t} = 24", pide: "¿En cuántos años se duplica?", pedida: Math.log(2) / 0.05, mostrar: "13,9", unidad: "años",
    tipicos: [{ valor: 40, retro: "Bajaste el exponente sin ln: 2/0,05. Primero ln 2." }, { valor: Math.log(2), retro: "Falta dividir entre 0,05." }, { valor: Math.log(24) / 0.05, tol: 0.5, retro: "Aísla primero: divide entre 12." }], bien: "t = ln 2 / 0,05 ≈ 13,9 años." },
  { id: "r6", idea: "ecuacion-logaritmica", tipo: "elige", dato: "El pasante resolvió la ecuación de abajo y obtuvo x = 4 o x = 0.", tex: "\\ln(x - 3) + \\ln(x - 1) = \\ln 3", pide: "¿Cuáles sirven?", correcta: "a",
    op: [{ id: "a", texto: "Solo x = 4", retro: "x = 4 deja 1 y 3 adentro; x = 0 deja −3 y −1." }, { id: "b", texto: "Solo x = 0", retro: "Con x = 0 queda ln(−3): no existe." }, { id: "c", texto: "Las dos", retro: "x = 0 deja ln(−3): no existe. Es extraña." }, { id: "d", texto: "Ninguna", retro: "x = 4 sí: ln 1 + ln 3 = ln 3." }], bien: "Solo x = 4." },
];

export default function H07Mezclado({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-exp-h07-mezclado";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(NOTAS.length, terminar);
  const n = NOTAS[ronda.paso];
  const [elegido, setElegido] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [ops] = useState(() => Object.fromEntries(NOTAS.filter((x) => x.op).map((x) => [x.id, barajar(x.op)])));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1F + CSS_EO + CSS_H7;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-corcho", alto: 104 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "chinche", alto: 54 }} alto={214} />}
        papel={PAPEL}
        contexto="Teo clavó en el tablero seis encargos mezclados del tema: potencias, inversas, logaritmos y ecuaciones. Cifras de ejemplo."
        reto="Resuelve las seis notas del tablero." />
    );
  }

  const listo = ronda.resuelto;
  const fallo = () => onFallo?.({ item: n.id });
  const resuelta = ({ ok, respuesta, eleccion }) => ronda.anotar(n.id, ok, respuesta ?? eleccion);
  function cajon(op) {
    if (listo) return;
    setElegido(op);
    if (op === n.va) { setRetro({ estado: "bien", texto: n.bien }); ronda.anotar(n.id, fallos === 0, op); return; }
    const f = fallos + 1; setFallos(f); fallo();
    if (f >= 2) { setElegido(n.va); setRetro({ estado: "bien", texto: `Va en «Crecimiento». ${n.bien}` }); ronda.anotar(n.id, false, op); return; }
    setRetro({ estado: "mal", texto: n.retro[op] });
  }
  function seguir() { setElegido(null); setFallos(0); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={NOTAS.length} resultados={ronda.resultados} />
      <div className="h7-corcho" role="img" aria-label={`Tablero: nota ${ronda.paso + 1} de ${NOTAS.length}`}>
        <Ilustrado id="tablero-corcho" alto={150} style={{ margin: "0 auto" }} />
        <div className="h7-notas">
          {NOTAS.map((x, k) => {
            const r = ronda.resultados[k];
            return <span key={x.id} className="h7-nota" data-actual={k === ronda.paso ? "1" : undefined} data-r={r === undefined ? undefined : r ? "1" : "0"}>{r === undefined ? k + 1 : r ? "✓" : "✗"}</span>;
          })}
        </div>
      </div>
      <div className="c1f-tarjeta of-cae" key={n.id}>
        <p className="of-rotulo">Nota {ronda.paso + 1} · {n.pide}</p>
        <p style={{ margin: "2px 0 0", fontSize: 15.5, lineHeight: 1.4 }}>{n.dato}</p>
        <div style={{ textAlign: "center", fontSize: 19, marginTop: 6 }}><Formula tex={n.tex} /></div>
      </div>
      {!listo && <h2 className="of-consigna">{n.pide}</h2>}
      {n.tipo === "cajon" && (
        <>
          <Cajones opciones={CAJONES} elegido={elegido} marca={listo ? "bien" : "mal"} onElegir={cajon} deshabilitado={listo} etiqueta="Cajones" />
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
        </>
      )}
      {n.tipo === "numero" && <PreguntaNumero key={n.id + "q"} pedida={n.pedida} tipicos={n.tipicos} retroBien={n.bien} onResuelta={resuelta} onFallo={fallo} />}
      {n.tipo === "aprox" && <PreguntaAprox key={n.id + "q"} pedida={n.pedida} mostrar={n.mostrar} tipicos={n.tipicos} retroBien={n.bien} onResuelta={resuelta} onFallo={fallo} sufijo={n.unidad} />}
      {n.tipo === "elige" && <Elige key={n.id + "q"} opciones={ops[n.id]} correcta={n.correcta} onResuelta={resuelta} onFallo={fallo} etiqueta={n.pide} />}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H7 = `
.h7-corcho { position: relative; display: grid; justify-items: center; padding: 6px 0 0; border-radius: 16px; background: radial-gradient(120% 90% at 50% 0%, #26304a 0%, #151a26 72%); border: 1px solid #3A3F49; }
.h7-notas { position: absolute; inset: 22% 20% 20%; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; place-items: center; }
.h7-nota { display: grid; place-items: center; width: 40px; height: 34px; border-radius: 3px; background: #FBF3C8; color: #1c2a5c; font: 800 16px/1 "Geist Mono", monospace;
  box-shadow: 0 3px 6px rgba(0,0,0,.4); transform: rotate(-3deg); transition: transform 300ms; }
.h7-nota:nth-child(even) { transform: rotate(3deg); }
.h7-nota[data-actual="1"] { outline: 3px solid #6F86FF; transform: scale(1.12); }
.h7-nota[data-r="1"] { background: #d8f1ec; color: #2f8f80; } .h7-nota[data-r="0"] { background: #ffe0d6; color: #c2502c; }
@media (prefers-reduced-motion: reduce) { .h7-nota { transition: none; } }
`;
