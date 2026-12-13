/*
 * pro-mv-h02 · ¿QUÉ SALE DE CADA PASO? (Gen) — MV3 cada paso entrega el insumo del siguiente.
 * Medio, 25 FP. Lo que confunde (plan): ver los pasos como trámites sueltos.
 *
 * Ingenio: la gerente pone los siete pasos sobre la mesa y pregunta qué deja cada uno. El analista toca
 * un paso y luego la ficha de lo que entrega; la ficha vuela a la ranura del paso. Al terminar, el
 * EMBUDO de Altomira se llena con las cifras de su pasada (de juguete, dichas como tales): 30 factores
 * → 6 variables → 8 actores → 4 escenarios, 1 apuesta → 5 acciones. Cierre: ¿qué pasó con los otros
 * 24 factores? (no se botan: las variables son los que más influyen).
 * Gancho visual: el embudo con las cifras que se achican, paso a paso.
 * Progresión: emparejar con la lista a la vista → razonar sobre el filtro (de 30 a 6).
 * Respaldo: elaboración por relaciones (cada producto es el insumo del siguiente); recuperación con
 * retroalimentación por pareja (Roediger y Karpicke, 2006); Mayer: señalización (embudo + cifras).
 * Fidelidad: productos = sub-pasos de la presentación (plan-curso §2) en palabras propias. Las cifras
 * son de juguete (plan MV3) y lo dice la pantalla. MICMAC halla las variables estratégicas (cuadro
 * «herramientas vs técnica»); los factores no elegidos no se declaran falsos.
 * Palabras: contexto 26, reto 6; retros ≤ 15.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_PF, CSS_PH, CSS_PH3, CSS_PH4, Elige, Embudo, Escena, Gerente, Img, PAPEL_PF, PASOS, Portada, Progreso, Unir, barajar } from "../../comun/hacer.jsx";

/* Lo que se le dice al analista si une mal (Aquí: …), ≤ 8 palabras para que la retro quede ≤ 15. */
export const PISTA = {
  estado: "se mira qué pasa hoy en el sector",
  factores: "se lista todo lo que podría cambiar",
  variables: "se filtran los factores que mandan",
  actores: "se mira quién mueve cada variable",
  escenarios: "se arman futuros y se elige uno",
  vigia: "se mide qué tan probable es cada futuro",
  estrategias: "se decide qué hacer para llegar",
};
export const PARES = PASOS.map((p) => ({ id: p.id, texto: p.nombre, va: "f-" + p.id, pista: PISTA[p.id] }));
export const FICHAS = PASOS.map((p) => ({ id: "f-" + p.id, nombre: p.producto, rasgo: `lo que entrega ${p.nombre.toLowerCase()}` }));

export const CIERRE = {
  id: "c1",
  pregunta: "De 30 factores quedaron 6 variables. ¿Y los otros 24?",
  opciones: [
    { id: "ok", texto: "Siguen en el listado; las 6 son las que más influyen.", retro: "Sí: el paso 3 filtra lo que manda; el resto no se bota." },
    { id: "borrar", texto: "Se borran porque no sirven para nada.", retro: "No se declaran inútiles: solo influyen menos en el sistema." },
    { id: "familias", texto: "Se agruparon en 6 familias, que son las variables.", retro: "Las familias agrupan factores en el paso 2; las variables son otra cosa." },
  ],
};

export default function H02QueSale({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-mv-h02-que-sale";
  const [empezado, setEmpezado] = useState(false);
  const [fichas, setFichas] = useState(() => barajar(FICHAS));
  const [opc, setOpc] = useState(() => barajar(CIERRE.opciones));
  const [hechos, setHechos] = useState(() => new Set());
  const [ultimo, setUltimo] = useState(null);
  const [fin, setFin] = useState(false);
  const [resultados, setResultados] = useState([]);
  const [cerrado, setCerrado] = useState(false);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const total = PARES.length + 1;
  function anotar(item, ok, respuesta) { setResultados((r) => [...r, ok]); detalle.current.push({ item, ok, respuesta, orden: detalle.current.length + 1 }); }
  function acabar() {
    const ok = detalle.current.filter((d) => d.ok).length;
    terminar?.({ pct: Math.round((ok / total) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setFichas(barajar(FICHAS)); setOpc(barajar(CIERRE.opciones)); inicio.current = Date.now(); setEmpezado(true); }}
        escena={<Escena izq={{ id: "monton-hojas", alto: 80 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "letrero-meta", alto: 88 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="La gerente no quiere siete trámites sueltos. Quiere ver qué deja cada paso del modelo sobre la mesa para el paso siguiente."
        reto="Une cada paso con lo que entrega." />
    );
  }
  function par({ id: pid, ok, eleccion }) {
    anotar(pid, ok, eleccion);
    setHechos((h) => new Set([...h, pid])); setUltimo(pid);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH3 + CSS_PH4 + CSS_H02}</style>
      <Progreso total={total} resultados={resultados} />
      {!fin ? (
        <>
          <div className="ph-escena h02-escena">
            <Gerente tamano={80} animo="tranquila" />
            <Img id="pliego-acta" alto={54} style={{ marginBottom: 8 }} />
            <p className="h02-cuenta" aria-live="polite">{hechos.size} de 7<br /><small>pasos unidos</small></p>
          </div>
          <h2 className="of-consigna">Toca un paso y luego lo que entrega.</h2>
          <div className="h02-unir"><Unir pares={PARES} fichas={fichas} onPar={par} onFallo={(x) => onFallo?.(x)} onFin={() => setTimeout(() => setFin(true), 900)} /></div>
        </>
      ) : (
        <>
          <div className="ph-escena h02-embudo of-cae">
            <Embudo llenos={7} ver="cifra" nuevo={ultimo} />
            <p className="h02-juguete">Cifras de juguete de la pasada de Altomira.</p>
          </div>
          <h2 className="of-consigna">{CIERRE.pregunta}</h2>
          <Elige opciones={opc} correcta="ok" etiqueta="Opciones"
            onResuelta={({ ok, eleccion }) => { anotar(CIERRE.id, ok, eleccion); setCerrado(true); }}
            onFallo={(x) => onFallo?.({ item: CIERRE.id, eleccion: x })} />
          {cerrado && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={acabar} data-siguiente>Terminar</button></BarraAccion>}
        </>
      )}
    </div>
  );
}

const CSS_H02 = `
.h02-escena { display: flex; align-items: flex-end; justify-content: center; gap: 8px; padding: 8px 8px 0; min-height: 96px; }
.h02-unir .ph-banco { position: static; box-shadow: none; }
.h02-unir .ph-par { grid-template-columns: auto 1fr auto; grid-template-areas: "n t r"; align-items: center; padding: 6px 8px; font-size: 14.5px; }
.h02-unir .ph-par[data-puesta] { grid-template-columns: auto 1fr; grid-template-areas: "n t" "n r"; }
.h02-unir .ph-ranura { min-width: 0; }
.h02-unir .ph-ficha { min-height: 40px; font-size: 13.5px; }
.h02-unir .ph-ficha:disabled { display: none; }
.h02-cuenta { margin: 0 0 14px; text-align: center; font: 800 22px/1.05 Geist, Inter, sans-serif; color: #F2C14E; }
.h02-cuenta small { font: 600 12px/1.2 Geist, Inter, sans-serif; color: #D7DAE0; }
.h02-embudo { padding: 10px 8px; display: grid; gap: 6px; }
.h02-juguete { margin: 0; text-align: center; font: 600 12.5px/1.3 Geist, Inter, sans-serif; color: #D7DAE0; }
`;
