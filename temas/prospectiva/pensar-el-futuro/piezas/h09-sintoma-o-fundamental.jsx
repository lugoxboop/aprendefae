/*
 * pro-pfu-h09 · SÍNTOMA O FUNDAMENTAL (Gen) — PF11 arquetipos: «desplazamiento de la carga»
 * (shifting the burden). Difícil, 50 FP. Error del plan: E-PF10 (ver el crédito de cada cosecha
 * como solución, cuando trata el síntoma).
 *
 * Ingenio: cada cosecha Altomira cierra con pérdidas. El analista separa las soluciones que la
 * junta propone en dos baldes: la SINTOMÁTICA (el balde que tapa la gotera: alivia hoy) y la
 * FUNDAMENTAL (el árbol con raíces: ataca la causa). Luego predice: si cada cosecha solo se presta,
 * ¿cómo va la productividad hasta la quinta cosecha? Elige entre tres gráficas y se revela el
 * arquetipo: la deuda sube y la productividad cae (gancho visual: las dos curvas que se cruzan).
 * Progresión: crédito (síntoma claro) → renovar (fundamental claro) → bajar el precio a los socios
 * (síntoma disfrazado de «ajuste») → capacitar (fundamental lento) → predecir el comportamiento.
 * Respaldo: clasificación + predecir y revelar (Kapur, 2014: el problema antes de la explicación);
 * gráfica de comportamiento en el tiempo (Sterman, 2000).
 * Fidelidad (Liévano y Londoño, 2012, plan §2 PF11): en el desplazamiento de la carga la solución
 * sintomática alivia hoy y debilita la fundamental; no dejarse sesgar por los síntomas. Curvas
 * de FORMA, sin cifras, y se dice.
 * Palabras: contexto 25, reto 8; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Curva, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, RetroOF, TONO, barajar, useRonda } from "../../comun/hacer.jsx";

export const CAJONES = [
  { id: "sintoma", nombre: "Sintomática", sub: "alivia hoy, no toca la causa", img: "m:balde", alto: 50 },
  { id: "fundamental", nombre: "Fundamental", sub: "ataca la causa, tarda más", img: "m:arbol-raices", alto: 58 },
];

export const ITEMS = [
  { id: "s1", va: "sintoma", corto: "crédito", texto: "Pedir un crédito para cubrir la pérdida de esta cosecha.",
    retro: { fundamental: "Tapa el hueco de este año; la causa de la pérdida sigue ahí." },
    bien: "Sintomática: alivia la pérdida hoy, pero no la causa." },
  { id: "s2", va: "fundamental", corto: "renovar cafetales", texto: "Renovar los cafetales viejos que ya producen poco.",
    retro: { sintoma: "Ataca la causa: los cafetales viejos producen poco." },
    bien: "Fundamental: ataca la causa, aunque tarde años en notarse." },
  { id: "s3", va: "sintoma", corto: "bajar el precio a socios", texto: "Bajar el precio que se paga a los socios para cuadrar las cuentas del año.",
    retro: { fundamental: "Cuadra el año, pero no cambia por qué se pierde plata." },
    bien: "Sintomática: un ajuste de hoy; la productividad sigue igual." },
  { id: "s4", va: "fundamental", corto: "capacitar en roya", texto: "Capacitar a los socios en manejo de la roya.",
    retro: { sintoma: "No tapa la pérdida de hoy: mejora la finca de fondo." },
    bien: "Fundamental: ataca una causa de la baja productividad." },
  { id: "s5", prediccion: true, texto: "Si cada cosecha solo se pide crédito, ¿cómo va la productividad?" },
];

const FORMAS = [
  { id: "baja", texto: "Baja cosecha tras cosecha", forma: [0.85, 0.72, 0.6, 0.47, 0.35], retro: "Eso: el crédito alivia y la renovación nunca llega. Desplazamiento de la carga." },
  { id: "igual", texto: "Se mantiene igual", forma: [0.6, 0.6, 0.6, 0.6, 0.6], retro: "Los cafetales siguen envejeciendo: sin renovar, la productividad no se queda quieta." },
  { id: "sube", texto: "Sube poco a poco", forma: [0.35, 0.47, 0.6, 0.72, 0.85], retro: "El crédito no mejora la finca: solo cubre la pérdida." },
];

function Prediccion({ ronda, onFallo, it }) {
  const [orden] = useState(() => barajar(FORMAS));
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  function tocar(f) {
    if (ronda.resuelto || fallos >= 2) return;
    if (f.id === "baja") { setMarcas((m) => ({ ...m, baja: "bien" })); setRetro({ estado: "bien", texto: f.retro }); ronda.anotar(it.id, fallos === 0, f.id); return; }
    const n = fallos + 1; setFallos(n); onFallo?.({ item: it.id, eleccion: f.id });
    setMarcas((m) => ({ ...m, [f.id]: "mal" })); setRetro({ estado: "mal", texto: f.retro });
    if (n >= 2) setTimeout(() => { setMarcas((m) => ({ ...m, baja: "bien" })); setRetro({ estado: "bien", texto: FORMAS[0].retro }); ronda.anotar(it.id, false, f.id); }, 1100);
  }
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div className="ph-tarjeta ph-cae" data-sin-img="1"><div><small>Predicción · 5 de 5</small>{it.texto}</div></div>
      <h2 className="of-consigna">Elige la gráfica de las cinco cosechas.</h2>
      <div className="h09-curvas" role="group" aria-label="Gráficas posibles">
        {orden.map((f) => (
          <button key={f.id} type="button" className="ph-cajon h09-curva" data-opcion={f.id} data-marca={marcas[f.id]} disabled={ronda.resuelto || fallos >= 2} onClick={() => tocar(f)}>
            <Curva forma={f.forma} rotulo={`Productividad: ${f.texto.toLowerCase()}`} />
            <span className="ph-cajon-nombre">{f.texto}</span>
          </button>
        ))}
      </div>
      {ronda.resuelto && (
        <figure className="ph-escena h09-revela of-cae" data-revela>
          <p className="of-rotulo">Desplazamiento de la carga · lo que pasa</p>
          <div className="h09-dos">
            <div><Curva forma={[0.2, 0.36, 0.52, 0.68, 0.86]} color={TONO.neg} rotulo="Deuda: sube cada cosecha" /><span style={{ color: TONO.neg }}>▲ deuda</span></div>
            <div><Curva forma={FORMAS[0].forma} color={TONO.ant} rotulo="Productividad: baja cada cosecha" /><span style={{ color: TONO.ant }}>▼ productividad</span></div>
          </div>
          <figcaption className="of-texto of-texto--2" style={{ fontSize: 13 }}>Formas ilustrativas, sin cifras.</figcaption>
        </figure>
      )}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
    </div>
  );
}

export default function H09SintomaOFundamental({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h09-sintoma-o-fundamental";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH + CSS_H09} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libro-contable", alto: 70 }} mascota={<Gerente tamano={165} animo="triste" style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "rama-cafeto", alto: 104 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Cada cosecha Altomira cierra con pérdidas. La junta propone soluciones y la gerente quiere saber cuáles atacan la causa y cuáles solo el síntoma."
        reto="Separa las soluciones y predice qué pasará." />
    );
  }
  return (
    <div className="of h09" data-pieza={id}>
      <style>{CSS_PF + CSS_H09}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena ph-cafetal h09-escena">
        <Img id="m:balde" alto={64} style={{ marginBottom: 12 }} />
        <Gerente tamano={108} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <Img id="m:arbol-raices" alto={92} style={{ marginBottom: 8 }} />
      </div>
      {it.prediccion
        ? <Prediccion key={it.id} ronda={ronda} it={it} onFallo={onFallo} />
        : <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Solución" pregunta="¿Sintomática o fundamental?" onFallo={(x) => onFallo?.(x)} />}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H09 = `
.h09-escena { display: flex; align-items: flex-end; justify-content: center; gap: 12px; padding: 14px 8px 0; min-height: 128px; }
.h09-curvas { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.h09-curva { min-height: 0; padding: 8px 4px; grid-template-rows: auto auto; }
.h09-curva .ph-cajon-nombre { font-size: 12.5px; }
.h09-revela { margin: 0; display: grid; gap: 6px; padding: 12px; }
.h09-dos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h09-dos > div { display: grid; gap: 2px; justify-items: center; font: 700 13px/1.2 Geist, Inter, sans-serif; }
`;
