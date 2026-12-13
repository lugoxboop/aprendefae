/*
 * pro-et-h02 · ARMA LA RAMA (Gen) — ET2. Medio, 25 FP.
 *
 * Ingenio: el árbol de pertinencia de Altomira ya tiene la finalidad (la apuesta) y la rama de la
 * marca propia. Falta la rama del relevo. Llegan cinco tarjetas sueltas; el analista toca la franja
 * del nivel donde va cada una y la tarjeta CAE en su hueco, colgada de su padre («↑ de …»). Al final
 * la rama completa se lee de arriba abajo: apuesta → relevo → formar / dar voz → escuela / sillas.
 * Gancho visual: el árbol que se arma de arriba hacia abajo, con huecos punteados que se llenan.
 * Progresión: primero lo más nítido (una acción concreta), luego el objetivo, luego los medios (lo
 * que más se mezcla: parecen acciones pero agrupan acciones).
 * Autoexplicación (plan ET2): la retro de cada acierto responde «¿por qué no un nivel más arriba?».
 * Respaldo: ejemplo resuelto que se retira (Renkl y Atkinson, 2003: el ER de Noether da el árbol
 * completo; aquí el estudiante arma la rama él solo, el último paso del desvanecimiento);
 * autoexplicación (Chi y otros, 1994); retro por nivel (Shute, 2008).
 * Fidelidad: plan T10 ET2 (finalidades arriba, medios y acciones abajo; de objetivos a medios) y
 * Godet, ficha 12. Cuatro niveles de los 5–7 de Godet, como en el ER del plan.
 * Palabras: contexto 26, reto 9, pregunta 5; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, Escena, Gato, Gerente, PAPEL_PF, Portada, Progreso, RetroOF, useRonda } from "../../comun/hacer.jsx";
import { ArbolP, CSS_ET, nivel } from "../../comun/estrategias.jsx";

const BASE = [
  { id: "apuesta", nivel: "finalidad", texto: "Apuesta 2035: marca propia y relevo", corto: "la apuesta" },
  { id: "marca", nivel: "objetivo", texto: "Vender con marca propia ✓", corto: "marca", padre: "apuesta" },
];

export const TARJETAS = [
  { id: "escuela", texto: "Escuela de catación los sábados", corto: "Escuela", nivel: "accion", padre: "formar",
    bien: "Acción: es lo que se hace. No es medio: no agrupa otras acciones.",
    retro: { finalidad: "La finalidad es la apuesta. Una escuela es algo que se hace.", objetivo: "No es lo que se quiere lograr: es un paso concreto.", medio: "Un medio agrupa acciones. La escuela es una acción concreta." } },
  { id: "relevo", texto: "Lograr el relevo generacional", corto: "Relevo", nivel: "objetivo", padre: "apuesta",
    bien: "Objetivo: qué se quiere lograr. No es finalidad: sale de la apuesta.",
    retro: { finalidad: "La finalidad ya está: la apuesta. El relevo es una parte de ella.", medio: "Es lo que se quiere lograr, no el camino para lograrlo.", accion: "Nadie «hace» el relevo el lunes: es un objetivo." } },
  { id: "formar", texto: "Formar a los jóvenes en el oficio", corto: "Formar", nivel: "medio", padre: "relevo",
    bien: "Medio: con esto se logra el relevo. No es objetivo: sirve a uno.",
    retro: { finalidad: "Formar no es el futuro elegido: es un camino hacia él.", objetivo: "Formar sirve al relevo: va debajo de él, como medio.", accion: "Muy general para acción: agrupa la escuela, las becas…" } },
  { id: "sillas", texto: "Dos sillas jóvenes en la junta", corto: "Sillas", nivel: "accion", padre: "voz",
    bien: "Acción: se hace en una asamblea. No es medio: es un paso concreto.",
    retro: { finalidad: "Es un paso pequeño, no el futuro elegido.", objetivo: "No es lo que se quiere lograr: es cómo se empieza.", medio: "Es concreta: se vota y se hace. Va abajo, como acción." } },
  { id: "voz", texto: "Dar voz a los jóvenes en las decisiones", corto: "Dar voz", nivel: "medio", padre: "relevo",
    bien: "Medio: agrupa acciones como las sillas. No es objetivo: sirve al relevo.",
    retro: { finalidad: "No es el futuro elegido: es un camino hacia el relevo.", objetivo: "Sirve al relevo: va un nivel debajo, como medio.", accion: "Es general: de ella cuelgan acciones como las sillas." } },
];

const HUECOS = [
  { id: "relevo", nivel: "objetivo", fantasma: true },
  { id: "formar", nivel: "medio", fantasma: true },
  { id: "voz", nivel: "medio", fantasma: true },
  { id: "escuela", nivel: "accion", fantasma: true },
  { id: "sillas", nivel: "accion", fantasma: true },
];

export default function H02ArmaLaRama({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-et-h02-arma-la-rama";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TARJETAS.length, terminar);
  const [puestas, setPuestas] = useState([]);
  const [fallos, setFallos] = useState(0);
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const t = TARJETAS[ronda.paso];
  useEffect(() => { setFallos(0); setMarcas({}); setRetro(null); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ET} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mastil-banderas", alto: 84 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablero-organigrama", alto: 70 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="El árbol de pertinencia de Altomira baja de la apuesta a las acciones. La rama de marca propia está lista; falta la del relevo."
        reto="Pon cada tarjeta en su nivel del árbol." />
    );
  }
  const nudos = [...BASE, ...HUECOS.map((h) => {
    const p = puestas.find((x) => x.id === h.id);
    if (!p) return h;
    const tj = TARJETAS.find((x) => x.id === h.id);
    return { id: tj.id, nivel: tj.nivel, texto: tj.texto, corto: tj.corto, padre: tj.padre };
  })];
  function soltar(nv) {
    if (ronda.resuelto || fallos >= 2) return;
    if (nv === t.nivel) {
      setMarcas({ [nv]: "bien" }); setRetro({ estado: "bien", texto: t.bien });
      setPuestas((p) => [...p, { id: t.id }]); ronda.anotar(t.id, fallos === 0, nv); return;
    }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: t.id, eleccion: nv });
    setMarcas({ [nv]: "mal" }); setRetro({ estado: "mal", texto: t.retro[nv] });
    if (f >= 2) setTimeout(() => {
      setMarcas({ [t.nivel]: "bien" }); setRetro({ estado: "bien", texto: `Va en ${nivel(t.nivel).nombre.toLowerCase()}. ${t.bien}` });
      setPuestas((p) => [...p, { id: t.id }]); ronda.anotar(t.id, false, nv);
    }, 1100);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ET + CSS_H02}</style>
      <Progreso total={TARJETAS.length} resultados={ronda.resultados} />
      {!ronda.resuelto
        ? <div className="ph-tarjeta ph-cae h02-tarjeta" key={t.id} data-tarjeta data-sin-img="1"><div><small>Tarjeta {ronda.paso + 1} de {TARJETAS.length}</small>{t.texto}</div></div>
        : <div className="h02-tarjeta h02-vacia" aria-hidden="true">La tarjeta ya cayó en el árbol ↓</div>}
      <h2 className="of-consigna">¿En qué nivel va?</h2>
      <ArbolP nudos={nudos} onNivel={soltar} marcasNivel={marcas} deshabilitado={ronda.resuelto || fallos >= 2} recien={ronda.resuelto ? t.id : null} />
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {ronda.resuelto && ronda.ultimo && (
        <div className="h02-cierre of-cae"><Gato tamano={56} animo="feliz" /><p>De arriba abajo: finalidad, objetivos, medios, acciones. Cada nudo cuelga de uno solo.</p></div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.h02-tarjeta { min-height: 64px; }
.h02-vacia { display: grid; place-items: center; border-radius: 12px; border: 2px dashed #4a5262; color: #8E94A0; font: 600 14px/1.3 Geist, Inter, sans-serif; }
.h02-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #B9A4FF; }
.h02-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
