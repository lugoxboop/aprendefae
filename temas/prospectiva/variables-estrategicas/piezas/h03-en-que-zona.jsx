/*
 * pro-ve-h03 · ¿EN QUÉ ZONA CAE? (Gen) — VE4. Medio, 25 FP.
 *
 * Ingenio: con las sumas de la matriz, cada variable de Altomira es un punto del plano
 * influencia-dependencia. El analista toca la zona donde cae cada una; el punto aterriza en su
 * coordenada exacta. La primera es una PREDICCIÓN con las zonas sin nombre (solo ejes y cortes);
 * al acertar se revelan los cinco nombres. Cierre: el pasante quiere descartar la calidad «porque
 * depende de todo» (la confusión del plan: descartar las de enlace).
 * Gancho visual: el plano de Godet que se llena punto a punto, con el pelotón como un círculo en el
 * cruce de los promedios; los nombres de zona se encienden tras la predicción.
 * Progresión: predicción (precio, entrada clara) → resultado → enlace → excluida → pelotón →
 * relevo (depende mucho pero también influye: enlace, la trampa) → decisión sobre la calidad.
 * Respaldo: predecir antes de ver (Kapur, 2014); relacionar dos números en un plano (Ainsworth, 2006).
 * Fidelidad: plan T6 VE4 (Godet, ficha 6): DEPENDENCIA en las abscisas, INFLUENCIA en las ordenadas;
 * cortes en el promedio (38 / 6 ≈ 6; las sumas cuadran: 38 de influencia y 38 de dependencia). Sumas de juguete.
 * Palabras: contexto 27, reto 10; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH7, DEP, EligeImagen, Escena, Gato, Gerente, INF, Img, PAPEL_PF, Pasante, PlanoMicmac, Portada, Progreso, RetroOF, VARIABLES, ZONAS_MICMAC, barajar, useRonda } from "../../comun/hacer.jsx";

export const ITEMS = [
  { id: "pre", inf: 10, dep: 1, va: "entrada", prediccion: true,
    bien: "Entrada: mueve mucho y casi nada lo mueve. Condiciona al sistema.",
    retro: { enlace: "Su dependencia es 1: casi nada lo mueve.", resultado: "Al revés: influye 10 y depende 1.", excluidas: "Influye 10: está arriba, no abajo.", peloton: "Está lejos del cruce: 10 de influencia es mucho." } },
  { id: "ing", inf: 2, dep: 10, va: "resultado",
    bien: "Resultado: recibe casi todo y mueve poco. Ahí se ve el efecto.",
    retro: { entrada: "Al revés: depende 10 e influye 2.", enlace: "Influye solo 2: está abajo.", excluidas: "Depende 10: está a la derecha.", peloton: "Está lejos del cruce: depende 10." } },
  { id: "cal", inf: 9, dep: 9, va: "enlace",
    bien: "Enlace: mueve y recibe mucho. Lo que le pasa rebota en todo.",
    retro: { entrada: "Depende 9: está a la derecha del corte.", resultado: "Influye 9: está arriba del corte.", excluidas: "Influye y depende 9: arriba y a la derecha.", peloton: "9 y 9 están lejos del promedio, 6." } },
  { id: "fer", inf: 2, dep: 1, va: "excluidas",
    bien: "Excluida: ni mueve ni recibe. Pesa poco en este sistema.",
    retro: { entrada: "Influye 2: está abajo, no arriba.", enlace: "Influye 2 y depende 1: abajo a la izquierda.", resultado: "Depende solo 1: está a la izquierda.", peloton: "2 y 1 están lejos del promedio, 6." } },
  { id: "sec", inf: 7, dep: 7, va: "peloton",
    bien: "Pelotón: cerca de los dos promedios. No se lee de un vistazo.",
    retro: { entrada: "Está casi en el cruce: 7 y 7 rondan el promedio.", enlace: "7 y 7 apenas pasan el 6: está dentro del círculo del cruce.", resultado: "Influye 7: no es poca influencia; está en el cruce.", excluidas: "Influye y depende 7: casi en el promedio, no abajo." } },
  { id: "rel", inf: 8, dep: 10, va: "enlace",
    bien: "Enlace: depende mucho, pero también influye 8. No es solo resultado.",
    retro: { resultado: "Depende 10, sí, pero influye 8: está arriba del corte.", entrada: "Depende 10: está a la derecha.", excluidas: "Influye 8 y depende 10: arriba a la derecha.", peloton: "8 y 10 están lejos del cruce." } },
];

const FINAL = {
  id: "descartar", correcta: "no",
  opciones: [
    { id: "no", texto: "No: es de enlace; lo que le pase rebota en todo", img: "apreton-manos", retro: "Sí: las de enlace son inestables y estratégicas, no se descartan." },
    { id: "si", texto: "Sí: si depende tanto, no decide nada", img: "caneca", retro: "Influye 9: mueve casi tanto como recibe." },
    { id: "resultado", texto: "Sí: es una variable de resultado", img: "embudo", retro: "Resultado es poca influencia. La calidad influye 9." },
  ],
};

export default function H03EnQueZona({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ve-h03-en-que-zona";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length + 1, terminar);
  const [puestos, setPuestos] = useState([]);
  const [st, setSt] = useState({ paso: 0, fallos: 0, marcas: {}, retro: null });
  const [opc, setOpc] = useState(FINAL.opciones);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOpc(barajar(FINAL.opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "plano-cuadriculado", alto: 66 }} mascota={<Gerente tamano={158} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "compuerta", alto: 80 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Con las sumas de la matriz, cada variable de Altomira es un punto: dependencia en horizontal, influencia en vertical. Los cortes van en el promedio, 6."
        reto="Toca la zona del plano donde cae cada variable." />
    );
  }
  const e = st.paso === ronda.paso ? st : { paso: ronda.paso, fallos: 0, marcas: {}, retro: null };
  const enFinal = ronda.paso >= ITEMS.length;
  const it = ITEMS[ronda.paso];
  const revela = ronda.paso > 0 || ronda.resuelto;
  const v = it ? VARIABLES[it.id] : null;
  function tocar(z) {
    if (ronda.resuelto || e.fallos >= 2) return;
    if (z === it.va) {
      setSt({ ...e, marcas: { [z]: "bien" }, retro: { estado: "bien", texto: it.bien } });
      setPuestos((p) => [...p, { id: it.id, corto: v.corto, inf: it.inf, dep: it.dep, ok: e.fallos === 0 }]); ronda.anotar(it.id, e.fallos === 0, z); return;
    }
    const f = e.fallos + 1; onFallo?.({ item: it.id, eleccion: z });
    setSt({ ...e, fallos: f, marcas: { ...e.marcas, [z]: "mal" }, retro: { estado: "mal", texto: it.retro[z] } });
    if (f >= 2) setTimeout(() => {
      setSt((s) => ({ ...s, marcas: { ...s.marcas, [it.va]: "bien" }, retro: { estado: "bien", texto: `Va en «${ZONAS_MICMAC[it.va].nombre}». ${it.bien}` } }));
      setPuestos((p) => [...p, { id: it.id, corto: v.corto, inf: it.inf, dep: it.dep, ok: false }]); ronda.anotar(it.id, false, z);
    }, 1100);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH7 + CSS_H03}</style>
      <Progreso total={ITEMS.length + 1} resultados={ronda.resultados} />
      {!enFinal ? <>
        <div className="ph-tarjeta ph-cae h03-ficha" key={it.id} data-tarjeta>
          <Img id={v.img} alto={50} />
          <div><small>{it.prediccion ? "Predice · variable 1 de 6" : `Variable ${ronda.paso + 1} de 6`}</small>{v.nombre}
            <span className="h03-sumas"><b style={{ borderColor: INF }}>Influencia {it.inf}</b><b style={{ borderColor: DEP }}>Dependencia {it.dep}</b></span></div>
        </div>
        <h2 className="of-consigna">{it.prediccion ? "Predice: ¿en qué zona cae?" : "¿En qué zona del plano cae?"}</h2>
      </> : (
        <div className="h03-dice of-cae"><Pasante tamano={72} /><p className="of-caso">«Descartemos la calidad: depende de todo, no decide nada».</p></div>
      )}
      <div className="ph-escena h03-plano">
        <PlanoMicmac puntos={puestos} marcas={enFinal ? { enlace: "bien" } : e.marcas} onTocar={enFinal ? null : tocar} deshabilitado={enFinal || ronda.resuelto || e.fallos >= 2}
          revela={revela} resalta={enFinal ? "cal" : null} />
      </div>
      {!enFinal && <RetroOF estado={e.retro?.estado}>{e.retro?.texto}</RetroOF>}
      {!enFinal && it.prediccion && ronda.resuelto && <p className="h03-revela of-cae">Se revelan las cinco zonas del plano.</p>}
      {enFinal && <>
        <h2 className="of-consigna">¿Qué le respondes al pasante?</h2>
        <EligeImagen opciones={opc} correcta={FINAL.correcta} columnas={1} etiqueta="Respuestas"
          onFallo={(x) => onFallo?.({ item: FINAL.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(FINAL.id, ok, eleccion)} />
        {ronda.resuelto && <div className="h03-cierre of-cae"><Gato tamano={62} animo="feliz" /><p>Entrada y enlace mueven el sistema: ahí están las variables estratégicas.</p></div>}
      </>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H03 = `
.h03-ficha { grid-template-columns: auto 1fr; }
.h03-sumas { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.h03-sumas b { padding: 3px 8px; border-radius: 8px; border: 2px solid; font: 700 13px/1.2 "Geist Mono", monospace; background: #fff; }
.h03-plano { padding: 10px 8px 8px; }
.h03-revela { margin: 0; text-align: center; font: 700 13px/1.3 Geist, Inter, sans-serif; color: #F2C14E; }
.h03-dice { display: flex; align-items: flex-end; gap: 6px; }
.h03-dice .of-caso { margin: 0 0 10px; flex: 1; }
.of[data-pieza^="pro-ve-h03"] .ph-cajones .ph-cajon { grid-template-columns: auto 1fr; grid-template-rows: auto; justify-items: start; align-items: center; text-align: left; gap: 10px; padding: 8px 10px; min-height: 0; }
.h03-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h03-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
