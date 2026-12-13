/*
 * pro-ea-h03 · TENDENCIA, MEGATENDENCIA O IMPONDERABLE (Gen) — EA4, con E-EA4. Medio, 25 FP.
 *
 * Ingenio: el barco de Altomira navega el río del futuro. El pasante anotó ocho hechos y el analista
 * decide qué es cada uno: una CORRIENTE de un carril (tendencia: cambio sostenido y observable), una
 * corriente que cruza TODO el río (megatendencia: mundial, largo plazo, muchos sectores), una ROCA
 * que aparece de golpe (imponderable: improbable y de enorme impacto) o una BOYA que sube y baja sin
 * mover el barco (ni lo uno ni lo otro: moda o hecho suelto). Al acertar, el río muestra lo que es.
 * Gancho visual: el río animado con sus corrientes, la roca que cae y la boya que flota.
 * Progresión: megatendencia clara → contraejemplo (precio de un año) → imponderable histórico →
 * tendencia de un sector → mega del clima → moda de un verano → imponderable (pandemia) → tendencia
 * del sector cafetero en internet (la más fina: tendencia, pero no mundial ni de todos los sectores).
 * Respaldo: ejemplos y contraejemplos para formar el concepto (Tennyson y Park, 1980).
 * Fidelidad: plan T4 EA4 y §1 (tendencias = corrientes, imponderable = roca, no parte del río); Bitar
 * (urbanización, clima, crisis de 2008, pandemias). Los datos de Altomira y del sector son de juguete.
 * Palabras: contexto 26, reto 8; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH5, Clasificador, Escena, PAPEL_PF, Pasante, Portada, Progreso, Rio, useRonda } from "../../comun/hacer.jsx";

const CAJONES = [
  { id: "tendencia", nombre: "Tendencia", sub: "cambio sostenido", img: "acequia", alto: 40 },
  { id: "mega", nombre: "Megatendencia", sub: "mundial y de largo plazo", img: "mar-ondas", alto: 40 },
  { id: "imponderable", nombre: "Imponderable", sub: "improbable, enorme impacto", img: "piedra", alto: 40 },
  { id: "ninguna", nombre: "Ni lo uno ni lo otro", sub: "moda o hecho suelto", img: "boya", alto: 40 },
];
const FORMA = { tendencia: ["corriente"], mega: ["megacorriente"], imponderable: ["roca"], ninguna: ["boya"] };
const ROTULO = { tendencia: "Una corriente: empuja en un carril.", mega: "Todo el río se mueve: empuja a todos.", imponderable: "Una roca de golpe: no es parte del río.", ninguna: "Una boya: sube y baja, no mueve el barco." };

export const ITEMS = [
  { id: "t1", va: "mega", corto: "ciudades",
    texto: "En todo el mundo, cada década más gente vive en ciudades (Bitar, 2014).",
    bien: "Megatendencia: mundial, larga y toca todos los sectores.",
    retro: { tendencia: "Es más que un carril: es mundial y toca todo.", imponderable: "No es un golpe improbable: lleva décadas pasando.", ninguna: "No es moda: lleva décadas y sigue." } },
  { id: "t2", va: "ninguna", corto: "precio de un año",
    texto: "El precio del café subió mucho este año.",
    bien: "Ni lo uno ni lo otro: un año no hace una tendencia.",
    retro: { tendencia: "Un solo año no es un cambio sostenido.", mega: "Un precio de un año no es mundial ni largo.", imponderable: "Subir un precio es común, no un hecho improbable." } },
  { id: "t3", va: "imponderable", corto: "crisis 2008",
    texto: "La crisis financiera de 2008, que casi nadie anticipó.",
    bien: "Imponderable: improbable, de enorme impacto, nadie la vio.",
    retro: { tendencia: "Fue un golpe de pronto, no un cambio sostenido.", mega: "No fue un cambio largo: fue un choque súbito.", ninguna: "Su impacto fue enorme: no es un hecho suelto menor." } },
  { id: "t4", va: "tendencia", corto: "café especial",
    texto: "En el país, el consumo de café especial crece año tras año desde hace quince años (dato de juguete).",
    bien: "Tendencia: sostenida y observable, en un sector y un país.",
    retro: { mega: "Es de un país y un sector, no de todo el mundo.", imponderable: "No es un golpe: crece de a poco y se ve venir.", ninguna: "Quince años seguidos no son moda." } },
  { id: "t5", va: "mega", corto: "clima",
    texto: "El planeta se calienta y cambian las lluvias de todas las regiones.",
    bien: "Megatendencia: el cambio climático empuja a todos los sectores.",
    retro: { tendencia: "No es de un sector: afecta a todo el planeta.", imponderable: "No es un golpe raro: es un cambio largo y medido.", ninguna: "No es moda: lleva décadas." } },
  { id: "t6", va: "ninguna", corto: "bebida de moda",
    texto: "Una bebida de café que se vendió mucho un verano y desapareció.",
    bien: "Ni lo uno ni lo otro: una moda que no se sostuvo.",
    retro: { tendencia: "No se sostuvo: duró un verano.", mega: "Ni mundial ni larga: un verano.", imponderable: "No cambió el rumbo de nadie: fue una moda." } },
  { id: "t7", va: "imponderable", corto: "pandemia",
    texto: "Una pandemia mundial que cierra los puertos durante meses.",
    bien: "Imponderable: poco probable, pero cambia el rumbo de todo.",
    retro: { tendencia: "No es un cambio sostenido: llega de golpe.", mega: "Es mundial, pero llega de golpe: no es una corriente.", ninguna: "Cerrar puertos meses tiene un impacto enorme." } },
  { id: "t8", va: "tendencia", corto: "venta en línea",
    texto: "Cada año más fincas cafeteras venden por internet (dato de juguete).",
    bien: "Tendencia: cambio sostenido del sector cafetero.",
    retro: { mega: "Es del sector cafetero, no de todos los sectores.", imponderable: "Se ve venir año tras año: no es sorpresa.", ninguna: "Crece cada año: no es moda pasajera." } },
];

export default function H03TendenciaONo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ea-h03-tendencia-o-no";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mar-ondas", alto: 60 }} mascota={<Pasante tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "barco-pesca", alto: 86 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El barco de Altomira navega hacia 2035. El pasante anotó ocho hechos del río y no sabe cuáles empujan de verdad."
        reto="¿Qué es cada hecho: tendencia, megatendencia, imponderable o nada?" />
    );
  }
  const it = ITEMS[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH5 + CSS_H03}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Rio key={it.id + (ronda.resuelto ? "r" : "")} con={ronda.resuelto ? FORMA[it.va] : []} alto={150}
        rotulo={ronda.resuelto ? ROTULO[it.va] : "El río hacia 2035"} />
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Hecho" columnas={2}
        pregunta="¿Qué es este hecho?"
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H03 = `
.of[data-pieza^="pro-ea-h03"] .ph-cajon { min-height: 112px; }
`;
