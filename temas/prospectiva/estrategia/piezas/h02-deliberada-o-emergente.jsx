/*
 * pro-est-h02 · ¿DELIBERADA O EMERGENTE? (Gen) — ES3 patrón y ES4 deliberada vs. emergente.
 * Medio, 25 FP. Errores del plan: E-ES1 («si no estaba escrito, no era estrategia») y E-ES3
 * («emergente = improvisada = mala»).
 *
 * Ingenio: el gato con gafas revisa el historial de Altomira. Cada tarjeta cuenta qué se quería y
 * qué pasó de verdad. El analista la manda por uno de los tres caminos del DIAGRAMA DE MINTZBERG,
 * que es el visual protagonista: del plano intencional al libro de lo realizado (deliberada), del
 * plano a la caneca (no realizada) o del cafeto que brota solo al libro (emergente). Al acertar,
 * ese camino se ilumina y fluye (gancho visual: el diagrama de Mintzberg vivo).
 * Progresión: plan cumplido tal cual (obvio) → costumbre que nadie planeó → plan que murió →
 * regla nunca escrita pero decidida desde el inicio (E-ES1) → patrón nacido de una sequía que hoy
 * es sello de calidad (E-ES3: emergente no es mala) → anuncio nunca intentado.
 * Respaldo: comparar casos para inducir la categoría (Gentner, Loewenstein y Thompson, 2003);
 * representación visual coherente con la palabra (Mayer, principio multimedia).
 * Fidelidad: Mintzberg (1987): las intenciones plenamente realizadas son deliberadas; las no
 * realizadas, no realizadas; los patrones realizados sin intención previa, emergentes. Un plan no
 * tiene que ser un documento formal; las emergentes no son malas: pueden ser aprendizaje.
 * Palabras: contexto 25, reto 10; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH2, Clasificador, Escena, Gato, Mintzberg, PAPEL_PF, Portada, Progreso, useRonda } from "../../comun/hacer.jsx";

export const CAJONES = [
  { id: "deliberada", nombre: "Deliberada", sub: "se quiso y se hizo", img: "plano-enrollado", alto: 44 },
  { id: "emergente", nombre: "Emergente", sub: "se hizo sin plan previo", img: "rama-cafeto", alto: 48 },
  { id: "no-realizada", nombre: "No realizada", sub: "se quiso y no se hizo", img: "caneca", alto: 46 },
];

export const ITEMS = [
  { id: "d1", va: "deliberada", corto: "tienda 2028", texto: "El plan 2030 decía: abrir una tienda en el pueblo en 2028. Se abrió en 2028, tal cual.",
    retro: { emergente: "Sí hubo intención previa: estaba en el plan y se cumplió.", "no-realizada": "Sí se hizo: la tienda abrió en la fecha del plan." },
    bien: "Deliberada: la intención se realizó tal como se pensó." },
  { id: "d2", va: "emergente", corto: "tostado en la feria", texto: "Nadie lo planeó: unos socios vendieron café tostado en la feria y, año tras año, se volvió una línea fija.",
    retro: { deliberada: "No hubo intención previa: el patrón apareció actuando.", "no-realizada": "Sí se realizó: hoy es una línea fija de la cooperativa." },
    bien: "Emergente: un patrón realizado sin intención previa." },
  { id: "d3", va: "no-realizada", corto: "Alemania 2025", texto: "El plan decía exportar a Alemania en 2025. El comprador quebró y nunca se exportó.",
    retro: { deliberada: "Se quiso, pero no pasó: nunca se exportó.", emergente: "Sí hubo intención: estaba en el plan. Solo que no se cumplió." },
    bien: "No realizada: intención que nunca llegó a ser acción." },
  { id: "d4", va: "deliberada", corto: "solo café de altura", texto: "Desde que fundó la cooperativa, la gerente decidió comprar solo café de altura. Nunca lo escribió, y así ha sido siempre.",
    retro: { emergente: "Hubo intención desde el inicio: no escribirla no la vuelve emergente.", "no-realizada": "Sí se realizó: así ha sido siempre." },
    bien: "Deliberada: un plan no tiene que estar escrito para ser intencional." },
  { id: "d5", va: "emergente", corto: "secado tras la sequía", texto: "Una sequía obligó a secar el café bajo techo. Funcionó, todas las fincas lo copiaron y hoy es su sello de calidad.",
    retro: { deliberada: "Nadie lo pensó antes: nació de la sequía y se volvió patrón.", "no-realizada": "Sí se realizó: hoy es el sello de calidad." },
    bien: "Emergente y buena: emergente no es improvisada ni mala; es aprender actuando." },
  { id: "d6", va: "no-realizada", corto: "marca en supermercados", texto: "La gerencia anunció marca propia en supermercados para 2026. Llegó 2026 y nunca se intentó.",
    retro: { deliberada: "Se anunció, pero no se hizo: falta la realización.", emergente: "Hubo intención (el anuncio); lo que no hubo fue acción." },
    bien: "No realizada: la intención se quedó en la caneca." },
];

export default function H02DeliberadaOEmergente({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-est-h02-deliberada-o-emergente";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "plano-enrollado", alto: 78 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -2px" }} />} der={{ id: "rama-cafeto", alto: 100 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El gato revisa el historial de Altomira. Cada tarjeta dice qué se quería y qué pasó de verdad. Mintzberg lo ordena en tres caminos."
        reto="¿Por qué camino del diagrama va cada caso?" />
    );
  }
  const it = ITEMS[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH2 + CSS_H02}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h02-escena">
        <Mintzberg resalta={ronda.resuelto ? it.va : null} rotulo={ronda.resuelto ? `«${it.corto}»: ${CAJONES.find((c) => c.id === it.va).nombre.toLowerCase()}` : null} />
        <div className="h02-gato"><Gato tamano={74} animo={ronda.resuelto ? "feliz" : "quieta"} /></div>
      </div>
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Caso" columnas={3}
        pregunta="¿Deliberada, emergente o no realizada?"
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.h02-escena { padding: 10px 6px 8px; }
.h02-gato { position: absolute; left: 50%; top: 30%; transform: translateX(-50%); pointer-events: none; }
.h02-escena .ph-cajon-sub { font-size: 11.5px; }
`;
