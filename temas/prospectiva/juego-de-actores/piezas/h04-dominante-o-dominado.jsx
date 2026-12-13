/*
 * pro-ja-h04 · ¿DOMINANTE O DOMINADO? (Gen) — JA4. Medio, 25 FP.
 *
 * Ingenio: con la matriz de influencias entre actores ya sumada, cada actor de Altomira tiene su
 * influencia (cuánto mueve a los demás) y su dependencia (cuánto lo mueven). El analista toca la
 * zona del plano de actores donde cae cada uno y su objeto aterriza en la coordenada exacta. El
 * primero es una PREDICCIÓN con las zonas sin nombre («¿dónde caerá el comprador internacional?»);
 * al acertar se revelan los cuatro nombres de Godet. Cierre: el pasante cree que el dominante «gana
 * siempre» (fidelidad del plan: el poder pesa la postura, no decide).
 * Gancho visual: el plano de poder que se puebla con los seis actores del caso; la gerencia, el actor
 * más grande para la cooperativa, cae en enlace, no en dominantes.
 * Progresión: predicción (comprador, claro) → gobierno → caficultores (dominados) → ambiental
 * (autónomo) → gerencia (la trampa: grande pero dependiente) → tostadora → el pasante.
 * Respaldo: predecir antes de ver (Kapur, 2014); relacionar dos números en un plano (Ainsworth, 2006).
 * Fidelidad: plan T7 JA4 (Godet, ficha 7, fase 5): dependencia en abscisas, influencia en ordenadas;
 * zonas dominantes, de enlace, autónomos, dominados. Cortes en el promedio (36 / 6 = 6 en los dos
 * ejes; las sumas cuadran). Cifras de juguete.
 * Palabras: contexto 29, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Elige, Escena, Gato, Gerente, Img, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";
import { ACTORES, CSS_JA, INF_A, PlanoActores, ZONAS_ACTORES } from "../../comun/actores.jsx";

export const ITEMS = [
  { id: "com", inf: 10, dep: 2, va: "dominantes", prediccion: true,
    bien: "Dominante: mueve a casi todos y casi nadie lo mueve.",
    retro: { enlace: "Su dependencia es 2: casi nadie lo mueve.", dominados: "Al revés: influye 10 y depende 2.", autonomos: "Influye 10: está arriba, no abajo." } },
  { id: "gob", inf: 8, dep: 4, va: "dominantes",
    bien: "Dominante: decide vías y permisos sin depender mucho de los demás.",
    retro: { enlace: "Depende solo 4: está a la izquierda del corte.", dominados: "Influye 8: está arriba del corte.", autonomos: "Influye 8: eso es mucha influencia." } },
  { id: "caf", inf: 3, dep: 11, va: "dominados",
    bien: "Dominados: dependen del precio, la prima y las vías que deciden otros.",
    retro: { dominantes: "Al revés: influyen 3 y dependen 11.", enlace: "Influyen solo 3: están abajo del corte.", autonomos: "Dependen 11: están a la derecha." } },
  { id: "amb", inf: 2, dep: 2, va: "autonomos",
    bien: "Autónoma: poca influencia y poca dependencia; va por su cuenta.",
    retro: { dominantes: "Influye 2: está abajo, no arriba.", enlace: "Influye y depende 2: abajo a la izquierda.", dominados: "Depende solo 2: está a la izquierda." } },
  { id: "ger", inf: 8, dep: 9, va: "enlace",
    bien: "De enlace: influye mucho, pero también depende mucho. Grande no es dominante.",
    retro: { dominantes: "Influye 8, sí, pero depende 9: está a la derecha.", dominados: "Influye 8: está arriba del corte.", autonomos: "Influye 8 y depende 9: arriba a la derecha." } },
  { id: "tos", inf: 5, dep: 8, va: "dominados",
    bien: "Dominada: depende del café que le vendan y mueve poco a los demás.",
    retro: { dominantes: "Al revés: influye 5 y depende 8.", enlace: "Influye 5: está abajo del corte, que es 6.", autonomos: "Depende 8: está a la derecha." } },
];

const FINAL = {
  id: "gana",
  dice: "El comprador es dominante: va a ganar en todo lo que quiera.",
  correcta: "pesa",
  opciones: [
    { id: "pesa", texto: "No: su postura pesa más, pero no decide sola", retro: "El poder multiplica el peso de su postura; las alianzas pueden contrapesarlo." },
    { id: "gana", texto: "Sí: el dominante decide todo", retro: "Dominante dice cuánto pesa, no que gane: otros pueden aliarse." },
    { id: "plus", texto: "Sí, si tiene +1 en todos los objetivos", retro: "Ni así: el plano mide poder, no resultados." },
  ],
};

export default function H04DominanteODominado({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ja-h04-dominante-o-dominado";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length + 1, terminar);
  const [puestos, setPuestos] = useState([]);
  const [st, setSt] = useState({ paso: 0, fallos: 0, marcas: {}, retro: null });
  const [opc, setOpc] = useState(FINAL.opciones);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_JA} onEmpezar={() => { setOpc(barajar(FINAL.opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "m:balanza-brazo", alto: 66 }} mascota={<Gerente tamano={158} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "plano-cuadriculado", alto: 66 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="La matriz de influencias entre actores ya está sumada: cuánto mueve cada uno a los demás y cuánto lo mueven. Dependencia en horizontal, influencia en vertical; cortes en 6."
        reto="Toca la zona del plano de poder de cada actor." />
    );
  }
  const e = st.paso === ronda.paso ? st : { paso: ronda.paso, fallos: 0, marcas: {}, retro: null };
  const enFinal = ronda.paso >= ITEMS.length;
  const it = ITEMS[ronda.paso];
  const revela = ronda.paso > 0 || ronda.resuelto;
  const A = it ? ACTORES[it.id] : null;
  function poner(ok) { setPuestos((p) => [...p, { id: it.id, inf: it.inf, dep: it.dep, ok }]); }
  function tocar(z) {
    if (ronda.resuelto || e.fallos >= 2) return;
    if (z === it.va) { setSt({ ...e, marcas: { [z]: "bien" }, retro: { estado: "bien", texto: it.bien } }); poner(e.fallos === 0); ronda.anotar(it.id, e.fallos === 0, z); return; }
    const f = e.fallos + 1; onFallo?.({ item: it.id, eleccion: z });
    setSt({ ...e, fallos: f, marcas: { ...e.marcas, [z]: "mal" }, retro: { estado: "mal", texto: it.retro[z] } });
    if (f >= 2) setTimeout(() => {
      setSt((s) => ({ ...s, marcas: { ...s.marcas, [it.va]: "bien" }, retro: { estado: "bien", texto: `Va en «${ZONAS_ACTORES[it.va].nombre}». ${it.bien}` } }));
      poner(false); ronda.anotar(it.id, false, z);
    }, 1100);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_JA + CSS_H04}</style>
      <Progreso total={ITEMS.length + 1} resultados={ronda.resultados} />
      {!enFinal ? <>
        <div className="ph-tarjeta ph-cae h04-ficha" key={it.id} data-tarjeta>
          <Img id={A.img} alto={48} />
          <div><small>{it.prediccion ? "Predice · actor 1 de 6" : `Actor ${ronda.paso + 1} de 6`}</small>{A.nombre}
            <span className="h04-sumas"><b style={{ borderColor: INF_A }}>Influencia {it.inf}</b><b style={{ borderColor: "#8A909C" }}>Dependencia {it.dep}</b></span></div>
        </div>
        <h2 className="of-consigna">{it.prediccion ? "Predice: ¿dónde caerá el comprador internacional?" : "¿En qué zona del plano de poder cae?"}</h2>
      </> : (
        <div className="h04-dice of-cae"><Pasante tamano={72} /><p className="of-caso">«{FINAL.dice}»</p></div>
      )}
      <div className="ph-escena h04-plano">
        <PlanoActores puntos={puestos} marcas={enFinal ? { dominantes: "bien" } : e.marcas} onTocar={enFinal ? null : tocar}
          deshabilitado={enFinal || ronda.resuelto || e.fallos >= 2} revela={revela} resalta={enFinal ? "com" : null} />
      </div>
      {!enFinal && <RetroOF estado={e.retro?.estado}>{e.retro?.texto}</RetroOF>}
      {!enFinal && it.prediccion && ronda.resuelto && <p className="h04-revela of-cae">Se revelan las cuatro zonas de actores.</p>}
      {enFinal && <>
        <h2 className="of-consigna">¿Qué le respondes al pasante?</h2>
        <Elige opciones={opc} correcta={FINAL.correcta} etiqueta="Respuestas" onFallo={(x) => onFallo?.({ item: FINAL.id, eleccion: x })}
          onResuelta={({ ok, eleccion }) => ronda.anotar(FINAL.id, ok, eleccion)} />
        {ronda.resuelto && <div className="h04-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>El plano dice cuánto pesa cada actor. Qué quiere, lo dice la matriz de posiciones.</p></div>}
      </>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-ficha { grid-template-columns: auto 1fr; }
.h04-sumas { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }
.h04-sumas b { padding: 3px 8px; border-radius: 8px; border: 2px solid; font: 700 13px/1.2 "Geist Mono", monospace; background: #fff; }
.h04-plano { padding: 10px 8px 8px; }
.h04-revela { margin: 0; text-align: center; font: 700 13px/1.3 Geist, Inter, sans-serif; color: #F2C14E; }
.h04-dice { display: flex; align-items: flex-end; gap: 6px; }
.h04-dice .of-caso { margin: 0 0 10px; flex: 1; }
.h04-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h04-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
