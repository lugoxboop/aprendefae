/*
 * pro-fc-h06 · ¿RETO O ÉXITO? (Gen) — FC7, con E-FC7. Medio, 25 FP.
 *
 * Ingenio: el taller prioriza los factores de Altomira con el IGO. El analista ubica seis factores
 * en el plano de IMPORTANCIA (cuánto pesa para 2035) × GOBERNABILIDAD (cuánto lo controla
 * Altomira): cada factor cae como un punto en su cuadrante. El primero es una PREDICCIÓN con los
 * cuadrantes a ciegas (solo los ejes); al acertar se revelan sus nombres y qué hacer con cada uno.
 * Cierre: el pasante quiere tachar el precio internacional «porque no depende de nosotros» (E-FC7).
 * Gancho visual: el plano IGO con cuatro cuadrantes ilustrados (meta, binoculares, reloj de arena,
 * caneca) que se van llenando de puntos; la revelación de los nombres tras la predicción.
 * Progresión: predicción (precio) → éxito claro (secado) → baja-alta (uniformes) → baja-baja →
 * los dos difíciles: clima (reto) y catación (éxito) → E-FC7 como decisión.
 * Respaldo: predecir antes de ver (Kapur, 2014, fracaso productivo); relacionar dos variables a la
 * vez en un plano (Ainsworth, 2006).
 * Fidelidad: plan T5 FC7. El IGO no está en Godet: definiciones y nombres de cuadrantes son
 * paráfrasis PROVISIONAL de Noether (plan §8.1); si la profesora los nombra distinto se cambia el
 * texto de CUADRANTES. Factores de juguete.
 * Palabras: contexto 26, reto 10; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH6, CUADRANTES, EligeImagen, Escena, Gato, Gerente, PAPEL_PF, Pasante, PlanoIGO, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";

export const ITEMS = [
  { id: "precio", va: "retos", corto: "precio", prediccion: true,
    texto: "Precio internacional del café: decide el ingreso de todos los socios y lo fija el mercado mundial.",
    bien: "Reto: pesa muchísimo y Altomira casi no lo controla.",
    retro: { exito: "Pesa mucho, pero Altomira no fija el precio mundial.", urgentes: "No es poco importante: decide el ingreso de todos.", innecesarios: "Pesa muchísimo: no se puede dejar de lado." } },
  { id: "secado", va: "exito", corto: "secado",
    texto: "Calidad del secado: define cuánto pagan por cada lote y la planta es de Altomira.",
    bien: "Elemento de éxito: pesa mucho y Altomira lo controla. Actuar ya.",
    retro: { retos: "La planta es propia: Altomira sí lo controla.", urgentes: "No es poco importante: define el precio de cada lote.", innecesarios: "Pesa mucho y es propio: no se deja de lado." } },
  { id: "uniformes", va: "urgentes", corto: "uniformes",
    texto: "Color de los uniformes de cosecha: casi no cambia el futuro y Altomira lo decide sola.",
    bien: "Menos urgente: lo controla, pero apenas pesa.",
    retro: { exito: "Lo controla, pero no mueve el futuro: no es importante.", retos: "No pesa y sí lo controla: lo opuesto a un reto.", innecesarios: "Altomira sí lo decide: la gobernabilidad es alta." } },
  { id: "moda", va: "innecesarios", corto: "moda lejana",
    texto: "Una moda de sabor en un país pequeño y lejano: apenas toca las ventas y no depende de Altomira.",
    bien: "Innecesario: pesa poco y no se controla.",
    retro: { exito: "Ni pesa ni la controla Altomira.", retos: "No es importante: apenas toca las ventas.", urgentes: "No depende de Altomira: la gobernabilidad es baja." } },
  { id: "lluvias", va: "retos", corto: "lluvias",
    texto: "Lluvias irregulares por el cambio climático: pueden arruinar cosechas y nadie controla el clima.",
    bien: "Reto: muy importante y poco gobernable. Se vigila.",
    retro: { exito: "Altomira no controla el clima: la gobernabilidad es baja.", urgentes: "Puede arruinar cosechas: es muy importante.", innecesarios: "No se descarta: puede arruinar cosechas enteras." } },
  { id: "catacion", va: "exito", corto: "catación",
    texto: "Formación de los socios en catación: sube el precio de todo el café y Altomira organiza los cursos.",
    bien: "Elemento de éxito: pesa mucho y está en manos de Altomira.",
    retro: { retos: "Altomira organiza los cursos: sí lo controla.", urgentes: "Sube el precio de todo el café: es importante.", innecesarios: "Pesa mucho y lo controla: es lo contrario." } },
];

const FINAL = {
  id: "tachar", correcta: "vigilar",
  opciones: [
    { id: "vigilar", texto: "No: es un reto; se vigila y se buscan aliados", img: "binoculares", retro: "Sí: lo importante y poco gobernable no se descarta." },
    { id: "tachar", texto: "Sí: si no lo controlamos, no importa", img: "caneca", retro: "Gobernabilidad no es importancia: pesa mucho aunque no se controle." },
    { id: "solos", texto: "No: hay que fijarlo nosotros mismos", img: "letrero-meta", retro: "Altomira no puede fijar el precio mundial: se vigila." },
  ],
};

export default function H06RetoOExito({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-fc-h06-reto-o-exito";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length + 1, terminar);
  const [puestos, setPuestos] = useState([]);
  const [st, setSt] = useState({ paso: 0, fallos: 0, marcas: {}, retro: null });
  const [opc, setOpc] = useState(FINAL.opciones);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOpc(barajar(FINAL.opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "binoculares", alto: 56 }} mascota={<Gerente tamano={155} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "letrero-meta", alto: 80 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="El taller prioriza con el IGO: importancia (cuánto pesa para 2035) y gobernabilidad (cuánto lo controla Altomira). Hay seis factores por ubicar."
        reto="Toca el cuadrante donde cae cada factor del plano IGO." />
    );
  }
  const e = st.paso === ronda.paso ? st : { paso: ronda.paso, fallos: 0, marcas: {}, retro: null };
  const enFinal = ronda.paso >= ITEMS.length;
  const it = ITEMS[ronda.paso];
  const revela = ronda.paso > 0 || ronda.resuelto;
  function tocar(q) {
    if (ronda.resuelto || e.fallos >= 2) return;
    if (q === it.va) {
      setSt({ ...e, marcas: { [q]: "bien" }, retro: { estado: "bien", texto: it.bien } });
      setPuestos((p) => [...p, { id: it.id, corto: it.corto, cuad: q, ok: e.fallos === 0 }]); ronda.anotar(it.id, e.fallos === 0, q); return;
    }
    const f = e.fallos + 1; onFallo?.({ item: it.id, eleccion: q });
    setSt({ ...e, fallos: f, marcas: { ...e.marcas, [q]: "mal" }, retro: { estado: "mal", texto: it.retro[q] } });
    if (f >= 2) setTimeout(() => {
      setSt((s) => ({ ...s, marcas: { ...s.marcas, [it.va]: "bien" }, retro: { estado: "bien", texto: `Va en «${CUADRANTES[it.va].nombre}». ${it.bien}` } }));
      setPuestos((p) => [...p, { id: it.id, corto: it.corto, cuad: it.va, ok: false }]); ronda.anotar(it.id, false, q);
    }, 1100);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_H06}</style>
      <Progreso total={ITEMS.length + 1} resultados={ronda.resultados} />
      {!enFinal ? <>
        <div className="ph-tarjeta ph-cae" key={it.id} data-tarjeta data-sin-img="1">
          <div><small>{it.prediccion ? "Predice · factor 1 de 6" : `Factor ${ronda.paso + 1} de 6`}</small>{it.texto}</div>
        </div>
        <h2 className="of-consigna">{it.prediccion ? "Predice: ¿dónde cae en el plano?" : "¿Dónde cae en el plano IGO?"}</h2>
      </> : (
        <div className="h06-dice of-cae"><Pasante tamano={72} /><p className="of-caso">«Tachemos el precio internacional: no depende de nosotros».</p></div>
      )}
      <div className="ph-escena h06-plano">
        <PlanoIGO puestos={puestos} marcas={enFinal ? { retos: "bien" } : e.marcas} onTocar={enFinal ? null : tocar} deshabilitado={enFinal || ronda.resuelto || e.fallos >= 2} revela={revela} />
      </div>
      {!enFinal && <RetroOF estado={e.retro?.estado}>{e.retro?.texto}</RetroOF>}
      {!enFinal && it.prediccion && ronda.resuelto && <p className="h06-revela of-cae">Se revelan los cuatro cuadrantes del IGO.</p>}
      {enFinal && <>
        <h2 className="of-consigna">¿Qué le respondes al pasante?</h2>
        <EligeImagen opciones={opc} correcta={FINAL.correcta} columnas={1} etiqueta="Respuestas"
          onFallo={(x) => onFallo?.({ item: FINAL.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(FINAL.id, ok, eleccion)} />
        {ronda.resuelto && <div className="h06-cierre of-cae"><Gato tamano={62} animo="feliz" /><p>Importancia y gobernabilidad son dos preguntas distintas.</p></div>}
      </>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-plano { padding: 10px 10px 8px 4px; }
.h06-revela { margin: 0; text-align: center; font: 700 13px/1.3 Geist, Inter, sans-serif; color: #F2C14E; }
.h06-dice { display: flex; align-items: flex-end; gap: 6px; }
.h06-dice .of-caso { margin: 0 0 10px; flex: 1; }
.of[data-pieza^="pro-fc-h06"] .ph-cajones .ph-cajon { grid-template-columns: auto 1fr; grid-template-rows: auto; justify-items: start; align-items: center; text-align: left; gap: 10px; padding: 8px 10px; min-height: 0; }
.h06-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h06-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
