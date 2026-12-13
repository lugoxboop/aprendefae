/*
 * pro-fc-h07 · DEPURA EL LISTADO (Gen) — FC8, con E-FC8 (y E-FC1). Difícil, 50 FP.
 *
 * Ingenio: del taller salieron diez factores de tres fuentes (puntos críticos, matriz del cambio y
 * DOFA). Antes de entregarlos al paso 3 (variables estratégicas, MICMAC), el analista depura:
 * 1) UNE los tres pares repetidos con otro nombre (toca dos tarjetas: si son el mismo fenómeno se
 *    funden en una y el contador del embudo baja 10 → 7);
 * 2) NOMBRA como algo que varía la tarjeta que el pasante dejó como «Los jóvenes»;
 * 3) AGRUPA cuatro factores en FAMILIAS por lo que son, no por quién los propuso.
 * Gancho visual: las tarjetas que se funden de a dos y el embudo con el contador que baja; los
 * cajones de familias ilustrados.
 * Progresión: unir (el par del plan, lluvias, es el más evidente; precio y bolsa piden saber
 * dónde se fija el precio; secado y planta, causa y síntoma) → nombrar (E-FC1) → agrupar.
 * Respaldo: procedimiento con autoexplicación en el paso clave (Renkl y Atkinson, 2003; Chi, 1994):
 * cada unión explica por qué son un solo factor; práctica intercalada de FC1 (Rohrer, 2012).
 * Fidelidad: plan T5 FC8 (juntar, quitar repetidos, nombrar lo que varía, agrupar en familias);
 * familias por su naturaleza como EJEMPLO (plan §8.3). Factores de juguete.
 * Palabras: contexto 30, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH6, Clasificador, EligeImagen, Escena, FAMILIAS, Gato, Img, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";

export const TARJETAS = [
  { id: "lluvias1", texto: "Lluvias irregulares", fuente: "DOFA", grupo: "A", es: "las lluvias" },
  { id: "precio1", texto: "Precio internacional del café", fuente: "DOFA", grupo: "B", es: "el precio" },
  { id: "secado1", texto: "Secado deficiente del café", fuente: "Puntos críticos", grupo: "C", es: "el secado" },
  { id: "jovenes", texto: "Los jóvenes", fuente: "Matriz del cambio", es: "los jóvenes" },
  { id: "lluvias2", texto: "Cambio en el régimen de lluvias", fuente: "Matriz del cambio", grupo: "A", es: "las lluvias" },
  { id: "fert", texto: "Costo de los fertilizantes", fuente: "DOFA", es: "el costo de insumos" },
  { id: "secado2", texto: "La planta de secado se daña cada cosecha", fuente: "DOFA", grupo: "C", es: "el secado" },
  { id: "traz", texto: "Normas de trazabilidad para exportar", fuente: "Matriz del cambio", es: "las normas" },
  { id: "precio2", texto: "Precio del café en la bolsa de Nueva York", fuente: "Matriz del cambio", grupo: "B", es: "el precio" },
  { id: "web", texto: "Ventas en línea de café especial", fuente: "DOFA", es: "la venta en línea" },
];
const UNION = {
  A: { queda: "lluvias1", bien: "Un solo factor: los dos hablan de cómo cambian las lluvias." },
  B: { queda: "precio1", bien: "Un solo factor: en la bolsa de Nueva York se fija el precio internacional." },
  C: { queda: "secado1", bien: "Un solo factor: el secado falla porque la planta se daña." },
};
const NOMBRE = {
  correcta: "interes",
  opciones: [
    { id: "interes", texto: "Interés de los jóvenes por quedarse en el campo", img: "termometro-pared", retro: "Sí: ahora nombra algo que sube o baja." },
    { id: "actor", texto: "Los jóvenes de la región", img: "credencial", retro: "Sigue nombrando a quién: eso es un actor." },
    { id: "opinion", texto: "Hay que atraer a los jóvenes", img: "megafono", retro: "Eso dice qué hacer: es una opinión." },
  ],
};
const CAJONES = Object.entries(FAMILIAS).map(([id, f]) => ({ id, ...f, alto: 36 }));
export const FAMS = [
  { id: "precio1", va: "economica", corto: "precio", texto: "Precio internacional del café · lo propuso la tesorera",
    bien: "Económica: es un precio de mercado.",
    retro: { social: "No trata de personas ni comunidades: es un precio.", ambiental: "No es clima ni naturaleza: es un precio.", tecnologica: "No es una técnica: es un precio de mercado.", politica: "No es una norma: lo fija el mercado.", organizacional: "Organizacional es lo interno de Altomira; el precio lo fija el mercado." } },
  { id: "lluvias1", va: "ambiental", corto: "lluvias", texto: "Lluvias irregulares · lo propuso el agrónomo",
    bien: "Ambiental: es el clima.",
    retro: { economica: "Afecta ingresos, pero el factor es el clima.", social: "No trata de personas: es el clima.", tecnologica: "No es una técnica: es el clima.", politica: "Ninguna norma lo decide: es el clima.", organizacional: "No es algo interno de Altomira: es el clima." } },
  { id: "jovenes", va: "social", corto: "interés jóvenes", texto: "Interés de los jóvenes por quedarse en el campo · lo propuso la gerente",
    bien: "Social: trata de las personas y su relación con el campo.",
    retro: { economica: "No es un precio ni un costo: trata de personas.", ambiental: "No es clima ni naturaleza: trata de personas.", tecnologica: "No es una técnica: trata de lo que quieren los jóvenes.", politica: "No es una norma: trata de personas.", organizacional: "No es interno de la cooperativa: trata de los jóvenes de la región." } },
  { id: "traz", va: "politica", corto: "trazabilidad", texto: "Normas de trazabilidad para exportar · lo propuso la tesorera",
    bien: "Político-institucional: son normas que pone una autoridad.",
    retro: { economica: "Afecta costos, pero el factor es una norma.", social: "No trata de personas: es una norma.", ambiental: "No es clima: es una regla para exportar.", tecnologica: "Puede pedir tecnología, pero el factor es la norma.", organizacional: "No es una regla interna de Altomira: la pone una autoridad." } },
];

export default function H07DepuraElListado({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-fc-h07-depura-el-listado";
  const [empezado, setEmpezado] = useState(false);
  const N = 3 + 1 + FAMS.length;
  const ronda = useRonda(N, terminar);
  const [fuera, setFuera] = useState([]);
  const [sel, setSel] = useState(null);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [nombrado, setNombrado] = useState(false);
  const [recien, setRecien] = useState(null);
  const [opc, setOpc] = useState(NOMBRE.opciones);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOpc(barajar(NOMBRE.opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "monton-hojas", alto: 70 }} mascota={<Pasante tamano={140} style={{ flex: "none" }} />} der={{ id: "embudo", alto: 76 }} alto={200} />}
        papel={PAPEL_PF}
        contexto="Del taller salieron diez factores: de los puntos críticos, la matriz del cambio y la DOFA. Hay repetidos con otro nombre. El listado debe quedar limpio para el paso 3."
        reto="Une los repetidos, nombra bien y agrupa en familias." />
    );
  }
  const etapa = ronda.paso < 3 ? "unir" : ronda.paso === 3 ? "nombrar" : "familias";
  const quedan = TARJETAS.filter((t) => !fuera.includes(t.id));
  const gruposHechos = new Set(fuera.map((f) => TARJETAS.find((t) => t.id === f).grupo));
  function unir(a, b, ok, eleccion) {
    const g = a.grupo; const quitar = a.id === UNION[g].queda ? b.id : a.id;
    setFuera((f) => [...f, quitar]); setRecien(UNION[g].queda); setSel(null); setMarcas({});
    setRetro({ estado: "bien", texto: UNION[g].bien }); ronda.anotar(`unir-${g}`, ok, eleccion);
  }
  function tocar(t) {
    if (etapa !== "unir" || ronda.resuelto || fallos >= 2) return;
    if (!sel) { setSel(t); setMarcas({ [t.id]: "sel" }); setRetro(null); return; }
    if (sel.id === t.id) { setSel(null); setMarcas({}); return; }
    if (sel.grupo && sel.grupo === t.grupo) { unir(sel, t, fallos === 0, `${sel.id}+${t.id}`); return; }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: `unir-${ronda.paso + 1}`, eleccion: `${sel.id}+${t.id}` });
    setMarcas({ [sel.id]: "mal", [t.id]: "mal" }); setSel(null);
    setRetro({ estado: "mal", texto: `No son el mismo: uno trata de ${sel.es}; el otro, de ${t.es}.` });
    if (f >= 2) {
      const g = ["A", "B", "C"].find((x) => !gruposHechos.has(x));
      const [a, b] = TARJETAS.filter((x) => x.grupo === g);
      setTimeout(() => { setMarcas({ [a.id]: "sel", [b.id]: "sel" }); setTimeout(() => unir(a, b, false, `${sel.id}+${t.id}`), 700); }, 900);
    }
  }
  function seguir() { setRetro(null); setFallos(0); setRecien(null); ronda.seguir(); }
  const sub = { paso: ronda.paso - 4, resuelto: ronda.resuelto, anotar: ronda.anotar };
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_H07}</style>
      <Progreso total={N} resultados={ronda.resultados} />
      <div className="ph-escena h07-cabeza">
        <Img id="embudo" alto={58} />
        <p className="h07-cuenta" aria-live="polite"><b>{quedan.length}</b> factores<br /><small>empezaron 10</small></p>
        <p className="of-rotulo h07-etapa">{etapa === "unir" ? `1 · Une repetidos (${gruposHechos.size} de 3)` : etapa === "nombrar" ? "2 · Nombra lo que varía" : "3 · Agrupa en familias"}</p>
      </div>
      {etapa === "unir" && <h2 className="of-consigna">{sel ? "Ahora toca su repetido." : "Toca dos tarjetas que sean el mismo factor."}</h2>}
      {etapa !== "familias" && (
        <div className="h07-lista" role="group" aria-label="Factores del taller">
          {quedan.map((t) => (
            <button key={"t-" + t.id} type="button" className={"h07-t" + (recien === t.id ? " ph-cae" : "")} data-renglon={t.id} data-marca={marcas[t.id] ?? (etapa === "nombrar" && t.id === "jovenes" ? "foco" : undefined)}
              disabled={etapa !== "unir" || ronda.resuelto || fallos >= 2} onClick={() => tocar(t)} aria-pressed={sel?.id === t.id}>
              <small>{t.fuente}{recien === t.id ? " · unido" : ""}</small>
              {t.id === "jovenes" && nombrado ? "Interés de los jóvenes por quedarse en el campo" : t.texto}
            </button>
          ))}
        </div>
      )}
      {etapa === "unir" && <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>}
      {etapa === "nombrar" && (
        <div className="of-cae" key="nombrar" style={{ display: "grid", gap: 8 }}>
          <div className="h07-dice"><Pasante tamano={66} /><p className="of-caso">«Anoté “Los jóvenes” como factor».</p></div>
          <h2 className="of-consigna">¿Cómo queda nombrado como factor de cambio?</h2>
          <EligeImagen opciones={opc} correcta={NOMBRE.correcta} columnas={1} etiqueta="Nombres posibles"
            onFallo={(x) => onFallo?.({ item: "nombrar", eleccion: x })}
            onResuelta={({ ok, eleccion }) => { setNombrado(true); ronda.anotar("nombrar", ok, eleccion); }} />
        </div>
      )}
      {etapa === "familias" && (
        <Clasificador items={FAMS} cajones={CAJONES} ronda={sub} rotulo="Factor" columnas={2}
          pregunta="¿A qué familia va, por lo que es?" onFallo={(x) => onFallo?.(x)} />
      )}
      {ronda.resuelto && ronda.ultimo && <div className="h07-cierre of-cae"><Gato tamano={62} animo="feliz" /><p>Listado limpio: siete factores, sin repetidos, listos para el MICMAC del paso 3.</p></div>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H07 = `
.h07-cabeza { display: flex; align-items: center; gap: 10px; padding: 10px 12px; }
.h07-cuenta { margin: 0; font: 600 12px/1.15 Geist, Inter, sans-serif; color: #D7DAE0; }
.h07-cuenta b { font: 800 26px/1 "Geist Mono", monospace; color: #4FC9E0; }
.h07-cuenta small { color: #8E94A0; }
.h07-etapa { margin: 0 0 0 auto; text-align: right; max-width: 45%; }
.h07-lista { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.h07-t { display: grid; gap: 2px; align-content: start; text-align: left; padding: 8px 9px; border-radius: 10px; border: 2px solid transparent; background: #F6EFD9; color: #1c1a16;
  font: 650 14px/1.28 Geist, Inter, sans-serif; cursor: pointer; touch-action: manipulation; min-height: 58px; }
.h07-t small { font: 600 10.5px/1.2 "Geist Mono", monospace; letter-spacing: .04em; text-transform: uppercase; color: #6b5f45; }
.h07-t:disabled { cursor: default; }
.h07-t:focus-visible { outline: 3px solid #6F86FF; outline-offset: 2px; }
.h07-t[data-marca="sel"] { border-color: #F2C14E; box-shadow: 0 0 0 3px rgba(242,193,78,.4); }
.h07-t[data-marca="sel"] small::before { content: "● "; color: #b07c00; }
.h07-t[data-marca="mal"] { border-color: #b0402a; border-style: dashed; background: #fbe3db; }
.h07-t[data-marca="mal"] small::before { content: "✗ "; color: #b0402a; }
.h07-t[data-marca="foco"] { border-color: #F2C14E; border-style: dashed; }
.h07-dice { display: flex; align-items: flex-end; gap: 6px; }
.h07-dice .of-caso { margin: 0 0 10px; flex: 1; }
.of[data-pieza^="pro-fc-h07"] .ph-cajones .ph-cajon { min-height: 96px; }
.of[data-pieza^="pro-fc-h07"] .ph-cajones[aria-label="Nombres posibles"] .ph-cajon { grid-template-columns: auto 1fr; grid-template-rows: auto; justify-items: start; align-items: center; text-align: left; gap: 10px; padding: 8px 10px; min-height: 0; }
.h07-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h07-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
@media (max-width: 340px) { .h07-t { font-size: 13.5px; } }
`;
