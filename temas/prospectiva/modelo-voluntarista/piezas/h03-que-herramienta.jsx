/*
 * pro-mv-h03 · ¿QUÉ HERRAMIENTA VA AQUÍ? (Gen) — MV5 herramientas por paso y su complejidad.
 * Medio, 25 FP. Lo que confunde (plan): usar la herramienta en el paso equivocado (MICMAC para
 * actores; MACTOR para variables).
 *
 * Ingenio: el gato ordena la CAJA DE HERRAMIENTAS de la pasada de Altomira. Sale una tarjeta por
 * herramienta, con lo que hace (tal cual la tabla de la presentación) y su complejidad; el analista la
 * lleva a la estación del paso donde se usa. Cada estación lleva su objeto y su número de paso, y las
 * herramientas puestas se apilan en ella como fichas. Cierre (PyR del plan): dos encargos reales de la
 * gerente, ¿qué herramienta usarías?
 * Gancho visual: las seis estaciones del modelo que se llenan de herramientas.
 * Progresión: herramientas conocidas (DOFA) → nombres técnicos (MICMAC, MACTOR, SMIC) → la que se
 * confunde (árbol de pertinencia) → aplicar a un encargo sin pistas (E-MV4).
 * Respaldo: carga cognitiva (Sweller): la tabla no se lee entera, se usa una fila a la vez; práctica de
 * recuperación con retro específica por cajón.
 * Fidelidad: descripción, utilidad y complejidad de la tabla de la presentación (plan-curso §3); paso
 * de cada herramienta según el cuadro «herramientas vs técnica». MICMAC y MACTOR no traen complejidad
 * en la tabla y no se les inventa. IGO, Ábaco y multicriterio están en varios pasos: no se usan aquí.
 * Palabras: contexto 26, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Elige, Escena, Gato, Img, PAPEL_PF, Portada, Progreso, barajar, paso, useRonda } from "../../comun/hacer.jsx";

const BUSCA = {
  factores: "lista lo que puede cambiar",
  variables: "filtra los factores que más influyen",
  actores: "mide quién mueve las variables",
  escenarios: "arma futuros posibles",
  vigia: "mide qué tan probable es cada escenario",
  estrategias: "define acciones hacia la apuesta",
};
export const CAJONES = Object.keys(BUSCA).map((id) => { const p = paso(id); return { id, nombre: p.nombre, sub: `paso ${p.n}`, img: p.img.startsWith("m:") ? "m:lupa" : p.img, alto: 42 }; });

export const HERRAMIENTAS = [
  { id: "dofa", nombre: "DOFA", va: "factores", compl: "Bajo", texto: "Prioriza los ítems fundamentales de la empresa.", sirve: "analiza la empresa" },
  { id: "matriz", nombre: "Matriz del cambio", va: "factores", compl: "Bajo", texto: "Precisa los cambios esperados, temidos y anhelados.", sirve: "recoge puntos críticos" },
  { id: "micmac", nombre: "MICMAC", va: "variables", compl: null, texto: "Análisis estructural: qué factores influyen más sobre los demás.", sirve: "halla las variables estratégicas" },
  { id: "mactor", nombre: "MACTOR", va: "actores", compl: null, texto: "Mide el poder y las jugadas de los actores sociales.", sirve: "mide el poder de los actores" },
  { id: "schwartz", nombre: "Ejes de Peter Schwartz", va: "escenarios", compl: "Mediano", texto: "Señala cuatro espacios de futuro.", sirve: "plantea cuatro escenarios posibles" },
  { id: "arbol", nombre: "Árbol de competencias", va: "factores", compl: "Bajo", texto: "Mira líneas, productos, capacidades y finanzas en pasado, presente y futuro.", sirve: "recoge puntos críticos" },
  { id: "morfo", nombre: "Análisis morfológico", va: "escenarios", compl: "Alto", texto: "Sigue la evolución de las variables para formular hipótesis de futuro.", sirve: "plantea escenarios posibles" },
  { id: "smic", nombre: "SMIC", va: "vigia", compl: "Muy alto", texto: "Matrices de impacto cruzado: un escenario probable y otros con menos opción.", sirve: "da la probabilidad de los escenarios" },
  { id: "pertinencia", nombre: "Árbol de pertinencia", va: "estrategias", compl: "Mediano", texto: "Desagrega un concepto general en conceptos más precisos.", sirve: "plantea acciones hacia el escenario apuesta" },
];

/* Retro por cajón equivocado: qué hace ese paso y para qué sirve la herramienta (≤ 15 palabras). */
export const ITEMS = HERRAMIENTAS.map((h) => ({
  id: h.id, va: h.va, corto: h.nombre, img: "m:caja-herramientas",
  texto: <><b>{h.nombre}</b>{h.compl && <span className="h03-compl">complejidad: {h.compl}</span>}<br />{h.texto}</>,
  retro: Object.fromEntries(Object.keys(BUSCA).filter((c) => c !== h.va).map((c) => [c, `${paso(c).nombre} ${BUSCA[c]}; ${h.nombre} ${h.sirve}.`])),
  bien: `${h.nombre} ${h.sirve}: va en ${paso(h.va).nombre.toLowerCase()}.`,
}));

export const CASOS = [
  { id: "c1", texto: "La gerente quiere saber cuánto poder tiene la exportadora para mover el precio del café.", va: "mactor",
    opciones: [
      { id: "mactor", texto: "MACTOR", retro: "Sí: MACTOR mide el poder y las jugadas de cada actor." },
      { id: "micmac", texto: "MICMAC", retro: "MICMAC mide influencia entre factores, no el poder de un actor." },
      { id: "smic", texto: "SMIC", retro: "SMIC da probabilidades de escenarios, no el poder de un actor." },
    ] },
  { id: "c2", texto: "Ya hay cuatro escenarios. La gerente quiere saber cuál tiene más opción de ocurrir.", va: "smic",
    opciones: [
      { id: "smic", texto: "SMIC", retro: "Sí: el plan vigía usa SMIC para la probabilidad de los escenarios." },
      { id: "schwartz", texto: "Ejes de Peter Schwartz", retro: "Los ejes arman los cuatro escenarios; no dicen cuál es más probable." },
      { id: "dofa", texto: "DOFA", retro: "DOFA analiza la empresa al listar factores, no escenarios." },
    ] },
];

export default function H03QueHerramienta({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-mv-h03-que-herramienta";
  const [empezado, setEmpezado] = useState(false);
  const [opc, setOpc] = useState(() => CASOS.map((c) => barajar(c.opciones)));
  const total = ITEMS.length + CASOS.length;
  const ronda = useRonda(total, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOpc(CASOS.map((c) => barajar(c.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "tablero-herramientas", alto: 92 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -2px" }} />} der={{ id: "cinturon-herramientas", alto: 70 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El gato ordena las herramientas del modelo para la pasada de Altomira. Cada herramienta sirve en un paso; usada en otro, no responde lo que se busca."
        reto="Lleva cada herramienta al paso donde se usa." />
    );
  }
  const caso = ronda.paso >= ITEMS.length ? CASOS[ronda.paso - ITEMS.length] : null;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H03}</style>
      <Progreso total={total} resultados={ronda.resultados} />
      {!caso ? (
        <div className="h03">
          <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Herramienta" columnas={2}
            pregunta="¿En qué paso se usa?" onFallo={(x) => onFallo?.(x)} />
        </div>
      ) : (
        <div style={{ display: "grid", gap: 10 }}>
          <div className="ph-escena h03-caso">
            <Gato tamano={96} animo={ronda.resuelto ? "feliz" : "quieta"} />
            <div className="ph-tarjeta ph-cae" key={caso.id} data-sin-img="1"><div><small>Encargo {ronda.paso - ITEMS.length + 1} de {CASOS.length}</small>{caso.texto}</div></div>
          </div>
          <h2 className="of-consigna">¿Qué herramienta usarías?</h2>
          <Elige key={caso.id} opciones={opc[ronda.paso - ITEMS.length]} correcta={caso.va} etiqueta="Herramientas"
            onResuelta={({ ok, eleccion }) => ronda.anotar(caso.id, ok, eleccion)}
            onFallo={(x) => onFallo?.({ item: caso.id, eleccion: x })} />
        </div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H03 = `
.h03 .ph-cajon { min-height: 0; padding: 6px 4px; }
.h03 .ph-cajon-nombre { font-size: 14px; }
.h03-compl { display: inline-block; margin-left: 6px; padding: 1px 6px; border-radius: 6px; background: #1c1a16; color: #F6EFD9; font: 600 11px/1.4 "Geist Mono", monospace; vertical-align: 2px; }
.h03-caso { display: flex; align-items: flex-end; gap: 8px; padding: 12px 10px 10px; }
.h03-caso .ph-tarjeta { flex: 1; min-width: 0; margin-bottom: 30px; }
`;
