/*
 * pro-est-h05 · ¿QUÉ P ES? (Gen) — ES1–ES6 las cinco P y ES7 se complementan. Medio, 25 FP.
 * Error del plan: E-ES5 (pensar que las cinco P se excluyen).
 *
 * Ingenio: el gato con gafas arma el álbum de estrategia del curso: diez situaciones, mitad reales
 * de Mintzberg (Ford, Picasso, la planta, Hewlett-Packard) y mitad de Altomira. El analista las
 * mira a través de las CINCO LENTES (plano, megáfono, calendario, mapa, espejo) y deja caer cada
 * una en la suya; los cinco cajones se van llenando de fichas. Al final, una sola decisión de
 * Altomira (la tienda del pueblo) se ilumina en tres lentes a la vez (gancho visual: las cinco
 * lentes y el cierre en que varias se encienden juntas).
 * Progresión: plan escrito y maniobra (fáciles) → patrones reales → posición y perspectiva →
 * casos reales más finos (la planta, HP) → cierre ES7.
 * Respaldo: práctica de recuperación intercalada entre categorías (Rohrer y Taylor, 2007);
 * ejemplos y contraejemplos (Tennyson y Cocchiarella, 1986).
 * Fidelidad: Mintzberg (1987): plan, pauta (la planta que disuade), patrón (Ford en negro, Picasso
 * en azul), posición (nicho, acoplamiento con el entorno), perspectiva («the HP way» de
 * Hewlett-Packard); ninguna definición predomina y se complementan.
 * Palabras: contexto 24, reto 10; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Elige, Escena, Gato, Img, LENTES, PAPEL_PF, Portada, Progreso, TONO, barajar, cajonesLentes, useRonda } from "../../comun/hacer.jsx";

export const CAJONES = cajonesLentes();

export const ITEMS = [
  { id: "q1", va: "plan", corto: "tienda 2027", texto: "La asamblea aprueba por escrito: «En 2027 abriremos una tienda en el pueblo».",
    retro: { pauta: "No busca mover a un rival: es una acción decidida antes.", patron: "Aún no se repite nada: es una intención hacia adelante.", posicion: "No habla del lugar en el mercado: fija una acción futura.", perspectiva: "No es una manera de ver el mundo: es una acción con fecha." },
    bien: "Plan: curso de acción decidido antes de actuar." },
  { id: "q2", va: "pauta", corto: "trilladora de amenaza", texto: "Altomira anuncia una trilladora propia solo para que Cafexport no le baje el precio.",
    retro: { plan: "La trilladora no es el fin: el fin es mover a Cafexport.", patron: "No es algo que se repita: es una jugada contra un rival.", posicion: "No busca un nicho: busca frenar a un competidor.", perspectiva: "No es su manera de ver el mundo: es una maniobra puntual." },
    bien: "Pauta de acción: la estrategia real es la amenaza." },
  { id: "q3", va: "patron", real: true, corto: "Ford en negro", texto: "Caso real: Ford vendió durante años su modelo T solo en color negro.",
    retro: { plan: "Mintzberg lo usa por lo que se repite, sin importar si se planeó.", pauta: "No es una maniobra contra un rival: es lo que hizo, año tras año.", posicion: "Mintzberg lo usa como consistencia de conducta, no como nicho.", perspectiva: "Es lo que se ve repetirse en sus actos: un patrón." },
    bien: "Patrón: consistencia en el comportamiento, intencional o no." },
  { id: "q4", va: "posicion", corto: "café especial de montaña", texto: "Altomira se presenta ante los exportadores exigentes como «el café especial de la montaña».",
    retro: { plan: "No fija una acción con fecha: busca su lugar ante los clientes.", pauta: "No apunta a frenar a un rival: busca su nicho.", patron: "No describe algo que se repita: describe dónde se ubica.", perspectiva: "No cambia cómo piensan adentro: elige dónde pararse afuera." },
    bien: "Posición: su lugar en el entorno, un nicho." },
  { id: "q5", va: "perspectiva", corto: "calidad antes que volumen", texto: "En Altomira todos creen que la calidad va antes que el volumen, y así deciden todo.",
    retro: { plan: "No es una acción puntual: es una creencia que guía todo.", pauta: "No hay rival al que mover: es su manera de pensar.", patron: "Lo que importa aquí es la creencia compartida, no la repetición.", posicion: "No habla de su lugar en el mercado: habla de cómo ven el mundo." },
    bien: "Perspectiva: la manera compartida de ver el mundo." },
  { id: "q6", va: "patron", real: true, corto: "Picasso en azul", texto: "Caso real: durante una época, Picasso pintó casi todos sus cuadros en tonos azules.",
    retro: { plan: "Lo que se ve es una consistencia en sus obras, no un plan.", pauta: "No hay competidor al que mover.", posicion: "No es un lugar en el mercado: es una regularidad en sus actos.", perspectiva: "Mintzberg lo da como ejemplo de patrón: lo que se repite." },
    bien: "Patrón: Mintzberg usa a Picasso en azul como ejemplo." },
  { id: "q7", va: "plan", corto: "dos secadoras en mayo", texto: "Antes de la cosecha, la gerencia decide comprar dos secadoras en mayo y lo deja en el acta.",
    retro: { pauta: "No es una jugada contra un rival: es una compra decidida.", patron: "No se repite nada: es una decisión previa.", posicion: "No cambia su lugar en el mercado.", perspectiva: "No es una creencia: es una acción concreta." },
    bien: "Plan: decidido antes, con propósito y fecha." },
  { id: "q8", va: "pauta", real: true, corto: "la planta que disuade", texto: "Caso real: una empresa amplía su planta para que un competidor no construya la suya.",
    retro: { plan: "Ampliar es el medio; la intención real es disuadir al competidor.", patron: "Es una jugada, no algo que se repite.", posicion: "Busca frenar a otro, no un nicho propio.", perspectiva: "No es su manera de ver el mundo: es una maniobra." },
    bien: "Pauta: el ejemplo de Mintzberg. La estrategia es la amenaza." },
  { id: "q9", va: "posicion", corto: "descafeinado para hospitales", texto: "Altomira busca el nicho que nadie atiende: café descafeinado de origen para hospitales.",
    retro: { plan: "Lo central no es una acción con fecha: es el nicho.", pauta: "No hay rival al que mover: busca un lugar libre.", patron: "Todavía no se repite nada.", perspectiva: "No cambia cómo piensan: elige dónde ubicarse." },
    bien: "Posición: el nicho que acopla a la cooperativa con su entorno." },
  { id: "q10", va: "perspectiva", real: true, corto: "la manera HP", texto: "Caso real: en Hewlett-Packard, la «manera HP» de pensar como ingenieros guiaba todas las decisiones.",
    retro: { plan: "No es una acción decidida: es una forma de pensar compartida.", pauta: "No es una maniobra.", patron: "Lo que se destaca es la mentalidad, no una repetición.", posicion: "No es su lugar en el mercado: es su personalidad." },
    bien: "Perspectiva: es a la organización lo que la personalidad a la persona." },
];

/* El cierre (ES7): una misma decisión vista con varias lentes a la vez. */
export const CIERRE = {
  id: "c1",
  texto: "La tienda del pueblo: se planeó para 2027, abre cada fin de semana y le da a Altomira un lugar entre los turistas.",
  lentes: ["plan", "patron", "posicion"],
  opciones: [
    { id: "varias", texto: "Varias P a la vez", retro: "Sí: plan, patrón y posición. Las cinco P se complementan." },
    { id: "plan", texto: "Solo plan, porque se planeó", retro: "Se planeó, pero también se repite y le da un lugar: varias P." },
    { id: "posicion", texto: "Solo posición", retro: "Es posición, y también plan y patrón: no se excluyen." },
  ],
};

function LentesEncendidas({ encendidas }) {
  return (
    <div className="h05-lentes of-cae" role="img" aria-label={`Lentes encendidas: ${encendidas.map((k) => LENTES[k].nombre).join(", ")}.`}>
      {Object.entries(LENTES).map(([k, l]) => (
        <span key={k} className="h05-lente" data-on={encendidas.includes(k) ? "1" : "0"} aria-hidden="true">
          <Img id={l.img} alto={40} />
          <span>{encendidas.includes(k) ? "✓ " : ""}{l.nombre}</span>
        </span>
      ))}
    </div>
  );
}

export default function H05QueP({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-est-h05-que-p-es";
  const [empezado, setEmpezado] = useState(false);
  const [opc, setOpc] = useState(() => barajar(CIERRE.opciones));
  const ronda = useRonda(ITEMS.length + 1, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOpc(barajar(CIERRE.opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "m:lupa", alto: 84 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -2px" }} />} der={{ id: "espejo-pie", alto: 104 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El gato arma el álbum de estrategia del curso: diez situaciones, unas reales de Mintzberg y otras de Altomira. Cada una se ve mejor con una lente."
        reto="¿Con cuál de las cinco P se ve cada situación?" />
    );
  }
  const cierre = ronda.paso >= ITEMS.length;
  const it = ITEMS[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H05}</style>
      <Progreso total={ITEMS.length + 1} resultados={ronda.resultados} />
      <div className="ph-escena h05-escena">
        <Gato tamano={104} animo={ronda.resuelto ? "feliz" : "quieta"} />
        <Img id="m:lupa" alto={64} style={{ marginBottom: 10 }} />
        {!cierre && it.real && <p className="h05-real">Caso real</p>}
      </div>
      {!cierre ? (
        <div className="h05">
          <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Situación"
            pregunta="¿Con qué lente se ve mejor?"
            onFallo={(x) => onFallo?.(x)} />
        </div>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          <div className="ph-tarjeta ph-cae" data-sin-img="1"><div><small>Para cerrar</small>{CIERRE.texto}</div></div>
          <h2 className="of-consigna">¿Con cuántas P se ve esta decisión?</h2>
          {ronda.resuelto && <LentesEncendidas encendidas={CIERRE.lentes} />}
          <Elige opciones={opc} correcta="varias" etiqueta="Cuántas P"
            onResuelta={({ ok, eleccion }) => ronda.anotar(CIERRE.id, ok, eleccion)}
            onFallo={(x) => onFallo?.({ item: CIERRE.id, eleccion: x })} />
        </div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H05 = `
.h05-escena { display: flex; align-items: flex-end; justify-content: center; gap: 8px; padding: 14px 8px 0; min-height: 130px; }
.h05-real { position: absolute; top: 10px; right: 10px; margin: 0; padding: 3px 8px; border-radius: 8px; background: ${TONO.per}; color: #1c1a16; font: 700 12px/1.2 Geist, Inter, sans-serif; }
.h05 .ph-cajon { min-height: 0; padding-bottom: 6px; }
.h05 .ph-cajones > :last-child { grid-column: 1 / -1; }
.h05-lentes { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 4px; }
.h05-lente { display: grid; justify-items: center; gap: 2px; padding: 6px 2px; border-radius: 10px; border: 2px dashed #3A3F49; text-align: center; font: 700 10.5px/1.15 Geist, Inter, sans-serif; color: #8E94A0; min-width: 0; }
@media (max-width: 359px) { .h05-lentes { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.h05-lente[data-on="0"] img { opacity: .3; filter: grayscale(1); }
.h05-lente[data-on="1"] { border-style: solid; border-color: #F2C14E; color: #F4F5F7; background: rgba(242,193,78,.10); }
`;
