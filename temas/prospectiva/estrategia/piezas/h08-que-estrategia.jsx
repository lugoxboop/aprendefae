/*
 * pro-est-h08 · ¿ARRIESGADA, ROBUSTA O FLEXIBLE? (Gen) — ES9 de los deseos a la realidad y ES10
 * qué estrategia para qué incertidumbre. Medio, 25 FP. LA ÚNICA A-B-C-D DEL TEMA (1 de 9), con
 * componente animado. Errores del plan: E-ES7 (el escenario deseable aprobado como estrategia) y
 * E-ES8 (con incertidumbre alta, apostar todo a un escenario).
 *
 * Ingenio: el analista tiene sobre la mesa el CAMPO DE LOS PROBABLES de Altomira: seis escenarios
 * posibles con su probabilidad en barras (con la cifra escrita) y el termómetro de incertidumbre.
 * Con poca incertidumbre, pocas barras se llevan casi todo; con mucha, quedan parejas. La gerente
 * propone una acción y el analista la nombra; al responder, se iluminan los escenarios que esa
 * estrategia cubre: uno (arriesgada), varios (robusta) o todos con borde punteado, porque se puede
 * echar atrás (flexible). Gancho visual: el campo de probables que se reparte y se ilumina.
 * Progresión: nombrar el tipo con el campo a la vista (3) → recomendar ante incertidumbre alta
 * (E-ES8) → qué faltó al aprobar el deseable (E-ES7) → cuál decisión es estratégica (Lesourne).
 * Respaldo: representación gráfica que muestra la relación (Mayer, principio multimedia);
 * retroalimentación específica por opción (Shute, 2008).
 * Fidelidad: Godet (2000), cap. 1: con poca incertidumbre, un tercio de los escenarios posibles
 * cubre el 80 % del campo de los probables; ahí cabe una estrategia arriesgada (apostar al
 * escenario más probable) o robusta (que resiste en varios); con mucha, una flexible y reversible;
 * «el riesgo mayor puede ser no asumir riesgos»; no detener la estrategia en el escenario
 * deseable; decisión estratégica = la que crea irreversibilidad (Lesourne).
 * Palabras: contexto 26, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Elige, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, TONO, barajar, useRonda } from "../../comun/hacer.jsx";

const BAJA = [52, 26, 10, 6, 4, 2];
const MEDIA = [30, 27, 25, 9, 6, 3];
const ALTA = [18, 17, 17, 16, 16, 16];

export const ITEMS = [
  { id: "i1", campo: BAJA, nivel: "baja", cubre: [0], modo: "apuesta",
    texto: "Un escenario se lleva la mitad de lo probable. La gerente compra una tostadora grande pensada solo para ese escenario.",
    pregunta: "¿Qué tipo de estrategia es?", correcta: "arriesgada",
    opciones: [
      { id: "arriesgada", texto: "Arriesgada", retro: "Apuesta todo al escenario más probable: eso es arriesgada." },
      { id: "robusta", texto: "Robusta", retro: "Robusta resistiría varios escenarios; esta sirve solo para uno." },
      { id: "flexible", texto: "Flexible", retro: "Una tostadora grande no se echa atrás fácil: no es flexible." },
    ] },
  { id: "i2", campo: MEDIA, nivel: "baja", cubre: [0, 1, 2], modo: "resiste",
    texto: "Tres escenarios suman casi todo lo probable. La gerente mejora la calidad de la taza, que sirve en los tres.",
    pregunta: "¿Qué tipo de estrategia es?", correcta: "robusta",
    opciones: [
      { id: "robusta", texto: "Robusta", retro: "Rinde bien en los escenarios probables, sin apostar a uno: robusta." },
      { id: "arriesgada", texto: "Arriesgada", retro: "No apuesta a un solo escenario: sirve en los tres." },
      { id: "flexible", texto: "Flexible", retro: "No busca poder echarse atrás: busca resistir en varios." },
    ] },
  { id: "i3", campo: ALTA, nivel: "alta", cubre: [0, 1, 2, 3, 4, 5], modo: "reversible",
    texto: "Los seis escenarios son casi igual de probables. La gerente alquila la secadora y firma contratos de solo un año.",
    pregunta: "¿Qué tipo de estrategia es?", correcta: "flexible",
    opciones: [
      { id: "flexible", texto: "Flexible", retro: "Opciones que se pueden revertir ante mucha incertidumbre: flexible." },
      { id: "arriesgada", texto: "Arriesgada", retro: "No apuesta a ningún escenario: deja todo reversible." },
      { id: "robusta", texto: "Robusta", retro: "Lo clave aquí es poder echarse atrás: eso es flexible." },
    ] },
  { id: "i4", campo: ALTA, nivel: "alta", cubre: [0, 1, 2, 3, 4, 5], modo: "reversible",
    texto: "Nadie sabe qué escenario viene. El pasante propone invertirlo todo en exportar a Japón, sin vuelta atrás.",
    pregunta: "¿Qué le recomiendas a la gerente?", correcta: "flexible",
    opciones: [
      { id: "flexible", texto: "Algo flexible: probar Japón con pasos reversibles", retro: "Con incertidumbre alta, opciones reversibles. Y sí se asume riesgo." },
      { id: "japon", texto: "Todo a Japón: el riesgo paga", retro: "Con incertidumbre alta, apostar todo a un escenario es el error." },
      { id: "nada", texto: "No hacer nada hasta saber más", retro: "Godet: el riesgo mayor puede ser no asumir riesgos." },
    ] },
  { id: "i5", campo: MEDIA, nivel: "baja", cubre: [], modo: "deseo",
    texto: "La asamblea aprobó «exportar café especial» como estrategia, solo porque era el escenario más deseable.",
    pregunta: "¿Qué faltó antes de aprobarla?", correcta: "explorar",
    opciones: [
      { id: "explorar", texto: "La fase exploratoria: ver qué puede ocurrir", retro: "No tomar los deseos por realidades: primero explorar, luego elegir." },
      { id: "plata", texto: "Más presupuesto para exportar", retro: "El dinero no corrige que nadie miró qué puede ocurrir." },
      { id: "firma", texto: "Que la gerente la firmara", retro: "Una firma no reemplaza la fase exploratoria." },
    ] },
  { id: "i6", campo: null, nivel: null, cubre: [], modo: "irreversible",
    texto: "La gerente tiene tres decisiones pendientes esta semana y quiere saber cuál merece más cuidado.",
    pregunta: "¿Cuál es una decisión estratégica?", correcta: "trilladora",
    opciones: [
      { id: "trilladora", texto: "Comprar una trilladora que durará 20 años", retro: "Crea irreversibilidad: eso la hace estratégica (Lesourne)." },
      { id: "horario", texto: "Cambiar el horario de la bodega", retro: "Se puede cambiar mañana: no crea irreversibilidad." },
      { id: "letrero", texto: "Pintar el letrero de la entrada", retro: "Fácil de revertir: no compromete el futuro." },
    ] },
];

/* El campo de los probables: barras exactas (a mano) sobre la escena ilustrada, cifra escrita. */
function Campo({ it, resuelto }) {
  if (!it.campo) {
    return (
      <div className="ph-escena h08-campo h08-irrev" data-campo="irreversible">
        <Img id="m:candado" alto={68} />
        <p className="of-texto" style={{ margin: 0 }}>{resuelto ? <><b style={{ color: TONO.per }}>Estratégica</b> = la que no tiene vuelta atrás.</> : "Tres decisiones sobre el escritorio."}</p>
      </div>
    );
  }
  const max = Math.max(...it.campo);
  return (
    <figure className="ph-escena h08-campo" style={{ margin: 0 }} data-campo={it.nivel} role="img"
      aria-label={`Campo de los probables. Incertidumbre ${it.nivel}. Probabilidades: ${it.campo.map((v, k) => `E${k + 1} ${v} %`).join(", ")}.${resuelto && it.cubre.length ? ` La estrategia cubre ${it.cubre.length === 6 ? "todos, de forma reversible" : it.cubre.map((k) => "E" + (k + 1)).join(", ")}.` : ""}`}>
      <div className="h08-termo" aria-hidden="true">
        <Img id="termometro-pared" alto={110} />
        <span className="h08-nivel" data-nivel={it.nivel}>Incertidumbre<br /><b>{it.nivel}</b></span>
      </div>
      <div className="h08-barras" aria-hidden="true">
        {it.campo.map((v, k) => {
          const on = resuelto && it.cubre.includes(k);
          return (
            <span key={k} className="h08-col">
              <span className="h08-pct">{v}</span>
              <span className="h08-barra" data-on={on ? "1" : undefined} data-modo={on ? it.modo : undefined} style={{ height: `${Math.max(6, (v / max) * 100)}%` }} />
              <span className="h08-esc">E{k + 1}</span>
            </span>
          );
        })}
        <span className="h08-unidad">% de lo probable</span>
        {resuelto && it.modo === "deseo" && <span className="h08-deseo of-cae">Nadie miró estas barras</span>}
      </div>
    </figure>
  );
}

export default function H08QueEstrategia({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-est-h08-que-estrategia";
  const [empezado, setEmpezado] = useState(false);
  const [opc, setOpc] = useState(() => ITEMS.map((x) => barajar(x.opciones)));
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOpc(ITEMS.map((x) => barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "termometro-pared", alto: 104 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "reloj-arena", alto: 96 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Altomira tiene seis escenarios posibles para 2035, cada uno con su probabilidad. Según cuánta incertidumbre haya, conviene una estrategia u otra."
        reto="¿Qué estrategia es, o cuál conviene, en cada caso?" />
    );
  }
  const it = ITEMS[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H08}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h08-cab">
        <Gerente tamano={84} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <Campo it={it} resuelto={ronda.resuelto} />
      </div>
      <div className="ph-tarjeta ph-cae" key={it.id} data-sin-img="1"><div><small>Caso {ronda.paso + 1} de {ITEMS.length}</small>{it.texto}</div></div>
      <h2 className="of-consigna">{it.pregunta}</h2>
      <Elige key={it.id + "e"} opciones={opc[ronda.paso]} correcta={it.correcta} etiqueta="Opciones"
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)}
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H08 = `
.h08-cab { display: grid; grid-template-columns: auto 1fr; align-items: end; gap: 2px; }
.h08-campo { display: grid; grid-template-columns: auto 1fr; gap: 6px; padding: 22px 8px 8px; min-height: 176px; }
.h08-irrev { display: grid; justify-items: center; align-content: center; text-align: center; grid-template-columns: 1fr; }
.h08-termo { display: grid; justify-items: center; gap: 2px; }
.h08-nivel { font: 600 11px/1.2 Geist, Inter, sans-serif; color: #D7DAE0; text-align: center; }
.h08-nivel b { font-size: 13px; color: #F2C14E; text-transform: uppercase; }
.h08-barras { position: relative; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 4px; align-items: end; }
.h08-col { display: grid; grid-template-rows: auto 104px auto; justify-items: center; align-items: end; gap: 2px; }
.h08-pct { font: 700 10.5px/1 "Geist Mono", monospace; color: #F4F5F7; }
.h08-barra { width: 100%; border-radius: 5px 5px 0 0; background: #5b6474; transition: height 500ms cubic-bezier(.3,1.2,.5,1), background 300ms; }
.h08-barra[data-on] { background: #F2C14E; box-shadow: 0 0 0 2px #F6EFD9; }
.h08-barra[data-modo="reversible"] { background: rgba(242,193,78,.35); outline: 2px dashed #F2C14E; outline-offset: -2px; box-shadow: none; }
.h08-unidad { position: absolute; right: 0; top: -14px; font: 600 10px/1 Geist, Inter, sans-serif; color: #B6BBC5; }
.h08-esc { font: 700 11px/1 Geist, Inter, sans-serif; color: #B6BBC5; }
.h08-deseo { position: absolute; inset: 30% 0 auto; margin: auto; width: max-content; max-width: 100%; padding: 4px 8px; border-radius: 8px; background: ${TONO.per}; color: #1c1a16; font: 700 12px/1.2 Geist, Inter, sans-serif; }
@media (prefers-reduced-motion: reduce) { .h08-barra { transition: none; } }
`;
