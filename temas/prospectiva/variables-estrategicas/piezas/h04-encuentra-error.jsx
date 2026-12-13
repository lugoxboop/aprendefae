/*
 * pro-ve-h04 · ENCUENTRA EL ERROR (Gen) — VE4 con E-VE4; además E-VE3 y E-VE1. Medio, 25 FP.
 *
 * Ingenio: el pasante entrega su borrador del análisis estructural. Cuatro microdesafíos:
 * 1) su plano tiene los EJES CAMBIADOS (influencia en horizontal): el analista toca el renglón malo
 *    y los seis puntos se deslizan a su sitio real ante sus ojos; 2) con el plano ya bien, ¿dónde
 *    quedó el precio, que en el borrador parecía de resultado?; 3) su tabla de sumas usa la columna
 *    para la influencia (E-VE3); 4) su listado tiene una variable sin definir, «el mercado» (E-VE1).
 * Gancho visual: el plano que se corrige solo: los puntos viajan de la posición equivocada a la real.
 * Progresión: hallar el eje → leer el plano corregido → error de cálculo → error de listado.
 * Respaldo: encontrar errores ajenos fortalece el criterio propio (Große y Renkl, 2007; Metcalfe, 2017).
 * Fidelidad: plan T6 VE4 y errores E-VE4, E-VE3, E-VE1 (Godet, ficha 6: dependencia en abscisas,
 * influencia en ordenadas; cada variable se define). Mismas sumas de juguete que h03.
 * Palabras: contexto 25, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH7, Documento, Escena, Gato, Pasante, PAPEL_PF, PlanoMicmac, Portada, Progreso, RetroOF, VARIABLES, ZONAS_MICMAC, useRonda } from "../../comun/hacer.jsx";

const PUNTOS = [["pre", 10, 1], ["ing", 2, 10], ["cal", 9, 9], ["fer", 2, 1], ["sec", 7, 7], ["rel", 8, 10]].map(([id, inf, dep]) => ({ id, corto: VARIABLES[id].corto, inf, dep }));

export const ITEMS = [
  { id: "ejes", tipo: "doc", titulo: "Mi plano de influencia y dependencia", autor: "Borrador del pasante · plano", error: "e1", pregunta: "Toca el renglón que dañó el plano.",
    lineas: [
      { id: "e1", texto: "Ejes: influencia en horizontal y dependencia en vertical." },
      { id: "e2", texto: "Cortes: en el promedio de las sumas, 6." },
      { id: "e3", texto: "Precio internacional: influencia 10, dependencia 1." },
      { id: "e4", texto: "Pelotón: el círculo donde se cruzan los cortes." },
    ],
    retros: { e2: "Bien: los cortes van en el promedio.", e3: "Esas sumas están bien: salen de la matriz.", e4: "Bien: el pelotón está en el cruce de los promedios." },
    bien: "Godet pone la dependencia en horizontal y la influencia en vertical. Mira cómo se mueven." },
  { id: "zona", tipo: "zona", va: "entrada", pregunta: "Ya corregido, ¿en qué zona queda el precio?",
    retro: { resultado: "Ahí lo dejaban los ejes cambiados. Con los ejes bien, sube.", enlace: "Su dependencia es 1: está a la izquierda.", excluidas: "Influye 10: está arriba.", peloton: "10 y 1 están lejos del cruce." },
    bien: "Entrada: el borrador lo hacía parecer de resultado. Los ejes cambian todo." },
  { id: "sumas", tipo: "doc", titulo: "Sumas de la matriz", autor: "Borrador del pasante · tabla", error: "s1", pregunta: "Toca la suma mal hecha.",
    lineas: [
      { id: "s1", texto: "Influencia de la calidad: suma de su columna, 6." },
      { id: "s2", texto: "Dependencia del ingreso: suma de su columna, 10." },
      { id: "s3", texto: "Cada casilla: ¿la fila influye directamente en la columna?" },
      { id: "s4", texto: "Las influencias indirectas no se anotan en la matriz directa." },
    ],
    retros: { s2: "Bien: la dependencia es la suma de la columna.", s3: "Bien: esa es la pregunta de cada casilla.", s4: "Bien: la matriz directa solo lleva lo directo." },
    bien: "La influencia es la suma de la FILA. La columna da la dependencia." },
  { id: "listado", tipo: "doc", titulo: "Listado de variables", autor: "Borrador del pasante · listado", error: "l3", pregunta: "Toca la variable mal escrita.",
    lineas: [
      { id: "l1", texto: "Lluvias irregulares: lluvias fuera de temporada en la cosecha." },
      { id: "l2", texto: "Prima por calidad: pago extra por cada lote de buena taza." },
      { id: "l3", texto: "El mercado." },
      { id: "l4", texto: "Relevo generacional: jóvenes que se quedan en las fincas." },
    ],
    retros: { l1: "Bien: nombre y definición de lo que varía.", l2: "Bien: dice qué es y qué varía.", l4: "Bien: está definida." },
    bien: "«El mercado» no dice qué varía. Cada variable se define o la matriz no se puede llenar." },
];

export default function H04EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ve-h04-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [corregido, setCorregido] = useState(false);
  const [st, setSt] = useState({ paso: 0, fallos: 0, marcas: {}, retro: null });
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "carpeta-documento", alto: 66 }} mascota={<Pasante tamano={150} style={{ flex: "none", margin: "0 -2px" }} />} der={{ id: "plano-cuadriculado", alto: 70 }} alto={200} />}
        papel={PAPEL_PF}
        contexto="El pasante entrega su borrador del análisis estructural: el plano, la tabla de sumas y el listado. Antes de mostrarlo a la gerente, lo revisas."
        reto="Encuentra el error en cada parte del borrador." />
    );
  }
  const it = ITEMS[ronda.paso];
  const e = st.paso === ronda.paso ? st : { paso: ronda.paso, fallos: 0, marcas: {}, retro: null };
  const verPlano = ronda.paso <= 1;
  function tocarZona(z) {
    if (ronda.resuelto || e.fallos >= 2) return;
    if (z === it.va) { setSt({ ...e, marcas: { [z]: "bien" }, retro: { estado: "bien", texto: it.bien } }); ronda.anotar(it.id, e.fallos === 0, z); return; }
    const f = e.fallos + 1; onFallo?.({ item: it.id, eleccion: z });
    setSt({ ...e, fallos: f, marcas: { ...e.marcas, [z]: "mal" }, retro: { estado: "mal", texto: it.retro[z] } });
    if (f >= 2) setTimeout(() => { setSt((s) => ({ ...s, marcas: { ...s.marcas, [it.va]: "bien" }, retro: { estado: "bien", texto: `Va en «${ZONAS_MICMAC[it.va].nombre}». ${it.bien}` } })); ronda.anotar(it.id, false, z); }, 1100);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH7 + CSS_H04}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      {verPlano && (
        <div className="ph-escena h04-plano">
          <p className="h04-rotulo">{corregido ? "Plano corregido" : "Plano del pasante"}</p>
          <PlanoMicmac puntos={PUNTOS.map((p) => ({ ...p, ok: p.id === "pre" && it.id === "zona" && ronda.resuelto ? true : undefined }))} cambiados={!corregido}
            revela marcas={it.id === "zona" ? e.marcas : {}} onTocar={it.id === "zona" ? tocarZona : null} deshabilitado={it.id !== "zona" || ronda.resuelto || e.fallos >= 2}
            resalta={it.id === "zona" ? "pre" : null} />
        </div>
      )}
      <h2 className="of-consigna">{it.pregunta}</h2>
      {it.tipo === "doc" ? (
        <Documento key={it.id} titulo={it.titulo} autor={it.autor} lineas={it.lineas} error={it.error} retros={it.retros}
          onFallo={(l) => onFallo?.({ item: it.id, eleccion: l })}
          onHallado={(ok) => { if (it.id === "ejes") setTimeout(() => setCorregido(true), 350); ronda.anotar(it.id, ok, it.error); }} />
      ) : <RetroOF estado={e.retro?.estado}>{e.retro?.texto}</RetroOF>}
      {it.tipo === "doc" && ronda.resuelto && <div className="h04-bien of-cae"><Gato tamano={58} animo="feliz" /><p>{it.bien}</p></div>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-plano { padding: 8px 8px 8px; display: grid; gap: 4px; }
.h04-rotulo { margin: 0; font: 700 12px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #F2C14E; }
.h04-bien { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: rgba(79,194,178,.10); border: 1px solid #4FC2B2; }
.h04-bien p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
