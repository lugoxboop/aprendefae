/*
 * pro-ea-h06 · TU TENDENCIA, TU IMPACTO (Gen) — EA6. Difícil, 50 FP.
 *
 * Ingenio: el último paso del ejemplo que se retira (plan T4 EA6): ya sin ayuda, el analista arma
 * SU cadena de impacto. La tendencia y «qué cambia» vienen escritos; el analista ESCRIBE qué
 * significa para Altomira (respuesta abierta corta), decide si es oportunidad o riesgo según lo que
 * él mismo escribió y elige qué vigilar. La cadena se va llenando con sus propias palabras.
 * Dos tendencias: urbanización (la del plan) y recursos naturales (agua).
 * Revisor de palabras clave (dentro de la pieza): reconoce dos lecturas válidas por tendencia (p. ej.
 * «menos gente para recoger» → riesgo; «más consumidores en las ciudades» → oportunidad). Si el
 * texto solo repite la tendencia (E-EA5), lo dice. Tras dos intentos sin lectura, muestra una
 * respuesta modelo y sigue con ella (la ronda cuenta como no acertada).
 * Gancho visual: la cadena de impacto escrita por el propio estudiante, eslabón a eslabón.
 * Progresión: urbanización (cambio dado con pistas en dos sentidos) → agua (más abierta).
 * Respaldo: completar el último paso de un ejemplo que se retira (Renkl y Atkinson, 2003);
 * generación y autoexplicación (Chi et al., 1994): escribir la consecuencia propia.
 * Fidelidad: plan T4 EA6 y §9 (Bitar: más del 90 % urbana hacia 2030; el 70 % del agua va a la
 * agricultura). Las consecuencias para Altomira son de juguete y abiertas (hay más de una válida).
 * Palabras: contexto 26, reto 10; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH5, Cadena, Elige, Escena, Gerente, Img, PAPEL_PF, Portada, Progreso, RetroOF, TENDENCIAS, barajar, useRonda } from "../../comun/hacer.jsx";

const norm = (t) => t.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

export const ITEMS = [
  { id: "u", t: "urbanizacion",
    tendencia: "Hacia 2030, más del 90 % de América Latina vivirá en ciudades (Bitar, 2014).",
    cambia: "Jóvenes del campo se mudan a la ciudad; las ciudades crecen.",
    repite: /(ciudad|urban|90 ?%)/,
    lecturas: [
      { id: "mercado", re: /(consum|compr|client|cafeter|tienda|venta|vend|mercado|demanda|tomar|toman|beb)/, signo: "oportunidad",
        eco: "Lees un mercado: más gente en ciudades que compra café.", modelo: "Más consumidores en las ciudades que compran café." },
      { id: "mano", re: /(joven|gente|trabaj|recolect|mano de obra|campo|campesin|migr|se van|cosech|recog|relevo|vacia)/, signo: "riesgo",
        eco: "Lees la mano de obra: menos gente para recoger el café.", modelo: "Menos jóvenes en el campo para recoger la cosecha." },
    ],
    signoRetro: { oportunidad: { oportunidad: "Sí: más compradores cerca abre una puerta.", riesgo: "Leíste más compradores: eso abre puertas, no amenaza." },
      riesgo: { riesgo: "Sí: sin recolectores, la cosecha peligra.", oportunidad: "Leíste menos gente para recoger: eso amenaza la cosecha." } },
    vigilar: {
      mercado: [{ id: "ok", texto: "Ventas de café en tiendas de la ciudad.", retro: "Sí: dice si el mercado urbano de verdad crece." },
        { id: "lluvia", texto: "La lluvia de cada mes.", retro: "Eso vigila el clima, no el mercado de las ciudades." },
        { id: "nada", texto: "Nada: ya sabemos que crecen.", retro: "Sin vigilar, no sabrás cuándo actuar." }],
      mano: [{ id: "ok", texto: "Cuántos recolectores llegan a cada cosecha.", retro: "Sí: es la señal temprana de que faltan brazos." },
        { id: "precio", texto: "El precio del café en Nueva York.", retro: "Eso vigila el precio, no la gente que recoge." },
        { id: "nada", texto: "Nada: siempre hay quien recoja.", retro: "La tendencia dice que cada vez habrá menos." }],
    } },
  { id: "a", t: "recursos",
    tendencia: "El 70 % del agua del mundo va a la agricultura (Bitar, 2014).",
    cambia: "El agua se vuelve más disputada y cara para el campo.",
    repite: /(agua|70 ?%|agricultura)/,
    lecturas: [
      { id: "ahorro", re: /(ahorr|eficien|reutil|recicl|sello|certific|sostenib|ecolog|verde|menos agua|beneficio seco|innov)/, signo: "oportunidad",
        eco: "Lees una ventaja: café que gasta menos agua y se vende mejor.", modelo: "Vender café con sello de ahorro de agua." },
      { id: "costo", re: /(riego|regar|beneficio|lav|despulp|finca|cultiv|cosech|caro|costo|tarifa|escas|falta|compet|seca|sequia|pagar)/, signo: "riesgo",
        eco: "Lees un costo: agua más cara o escasa para beneficiar el café.", modelo: "El beneficio del café pagará más por el agua." },
    ],
    signoRetro: { oportunidad: { oportunidad: "Sí: gastar menos agua puede volverse una ventaja.", riesgo: "Leíste una ventaja de ahorro: eso es oportunidad." },
      riesgo: { riesgo: "Sí: agua cara o escasa sube costos y baja producción.", oportunidad: "Leíste agua más cara o escasa: eso amenaza, no ayuda." } },
    vigilar: {
      ahorro: [{ id: "ok", texto: "Cuánto pagan los compradores por café con sello de agua.", retro: "Sí: dice si la ventaja ya paga." },
        { id: "ciudad", texto: "Cuánta gente vive en ciudades.", retro: "Esa es otra tendencia: aquí vigilas el valor del ahorro." },
        { id: "nada", texto: "Nada: el agua no se acaba.", retro: "La tendencia dice que será más disputada." }],
      costo: [{ id: "ok", texto: "Tarifa y caudal de agua de la zona cada mes.", retro: "Sí: avisa si el costo o la escasez se acercan." },
        { id: "rival", texto: "La marca de la tostadora rival.", retro: "Eso es competitividad, no el agua." },
        { id: "nada", texto: "Nada: siempre hemos tenido agua.", retro: "Prolongar el pasado es proyectar, no vigilar." }],
    } },
];

function Revisor({ it, onLectura, onFallo }) {
  const [texto, setTexto] = useState("");
  const [intentos, setIntentos] = useState(0);
  const [retro, setRetro] = useState(null);
  function revisar() {
    const t = norm(texto.trim());
    const palabras = t.split(/\s+/).filter(Boolean).length;
    const lec = palabras >= 3 && it.lecturas.find((l) => l.re.test(t));
    if (lec) { setRetro({ estado: "bien", texto: lec.eco }); onLectura(lec, texto.trim(), intentos === 0); return; }
    const n = intentos + 1; setIntentos(n); onFallo?.(texto.trim());
    const msg = palabras < 3 ? "Escribe una frase: qué le pasa a Altomira." : it.repite.test(t) ? "Eso repite la tendencia. ¿Qué le pasa a Altomira?" : "No veo a Altomira. Piensa en sus ventas o en su cosecha.";
    if (n >= 2) { const l = it.lecturas[1]; setRetro({ estado: "mal", texto: `${msg} Una lectura posible: «${l.modelo}»` }); setTimeout(() => onLectura(l, l.modelo, false), 1600); return; }
    setRetro({ estado: "mal", texto: msg });
  }
  return (
    <div className="h06-campo">
      <label htmlFor={"h06-" + it.id} className="of-rotulo">Qué significa para Altomira</label>
      <textarea id={"h06-" + it.id} data-entrada rows={2} maxLength={140} value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribe una frase corta…" />
      <button type="button" className="of-boton of-boton--primario" data-comprobar disabled={!texto.trim()} onClick={revisar}>Revisar</button>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
    </div>
  );
}

export default function H06TuTendencia({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ea-h06-tu-tendencia";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [r0, setR] = useState({ paso: 0, lec: null, texto: "", ok: true, signo: null, vig: null });
  const r = r0.paso === ronda.paso ? r0 : { paso: ronda.paso, lec: null, texto: "", ok: true, signo: null, vig: null };
  const [orden, setOrden] = useState({});
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "cadena-gancho", alto: 88 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "libreta-anillada", alto: 74 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Ya viste cadenas de impacto hechas. Ahora la gerente te da dos tendencias de Bitar y la cadena va en blanco: la escribes tú."
        reto="Escribe qué significa para Altomira y completa la cadena." />
    );
  }
  const T = TENDENCIAS[it.t];
  const valores = { tendencia: it.tendencia, cambia: it.cambia, significa: r.lec ? r.texto : undefined,
    signo: r.signo ? (r.signo === "oportunidad" ? "Oportunidad" : "Riesgo") : undefined, vigilar: r.vig ?? undefined };
  const opsSigno = orden[it.id + "s"] ?? [
    { id: "oportunidad", texto: "Oportunidad" }, { id: "riesgo", texto: "Riesgo" }];
  const opsVig = r.lec && (orden[it.id + r.lec.id] ?? barajar(it.vigilar[r.lec.id]));
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH5 + CSS_H06}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h06-escena">
        <Img id={T.img} alto={64} style={{ marginBottom: 10 }} />
        <Gerente tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <p className="of-rotulo" style={{ alignSelf: "center" }}>Tendencia {ronda.paso + 1} de {ITEMS.length}<br /><b style={{ color: "#4FC9E0" }}>{T.nombre}</b></p>
      </div>
      <div className="ph-escena h06-cadena" key={"c" + it.id}>
        <Cadena valores={valores} marcas={r.lec ? { significa: "bien", ...(r.signo ? { signo: "bien" } : {}), ...(r.vig ? { vigilar: "bien" } : {}) } : {}} />
      </div>
      {!r.lec && <>
        <h2 className="of-consigna">¿Qué significa esto para Altomira?</h2>
        <Revisor key={"rv" + it.id} it={it} onFallo={(x) => onFallo?.({ item: it.id, paso: "significa", eleccion: x })}
          onLectura={(lec, texto, ok) => { setOrden((o) => ({ ...o, [it.id + lec.id]: barajar(it.vigilar[lec.id]), [it.id + "s"]: barajar([{ id: "oportunidad", texto: "Oportunidad" }, { id: "riesgo", texto: "Riesgo" }]) })); setR({ paso: ronda.paso, lec, texto, ok, signo: null, vig: null }); }} />
      </>}
      {r.lec && !r.signo && <>
        <h2 className="of-consigna">Con lo que escribiste, ¿oportunidad o riesgo?</h2>
        <Elige key={"s" + it.id} etiqueta="Oportunidad o riesgo" correcta={r.lec.signo}
          opciones={opsSigno.map((o) => ({ ...o, retro: it.signoRetro[r.lec.signo][o.id] }))}
          onFallo={(x) => onFallo?.({ item: it.id, paso: "signo", eleccion: x })}
          onResuelta={({ ok }) => setTimeout(() => setR((s) => ({ ...s, signo: r.lec.signo, ok: s.ok && ok })), 900)} />
      </>}
      {r.signo && <>
        <h2 className="of-consigna">¿Qué vigilarías?</h2>
        <Elige key={"v" + it.id} etiqueta="Qué vigilar" correcta="ok" opciones={opsVig}
          onFallo={(x) => onFallo?.({ item: it.id, paso: "vigilar", eleccion: x })}
          onResuelta={({ ok, eleccion }) => { const t = it.vigilar[r.lec.id].find((o) => o.id === "ok").texto; setR((s) => ({ ...s, vig: t })); ronda.anotar(it.id, r.ok && ok, `${r.lec.id}|${eleccion}`); }} />
      </>}
      {ronda.resuelto && <p className="h06-cierre of-cae">Tu cadena está completa: de la tendencia a qué vigilar.</p>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-escena { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 12px 8px 0; min-height: 108px; }
.h06-cadena { padding: 10px 8px 10px 4px; }
.h06-campo { display: grid; gap: 8px; }
.h06-campo textarea { width: 100%; box-sizing: border-box; min-height: 70px; padding: 10px 12px; border-radius: 12px; border: 2px solid #4a5262; background: #F6EFD9; color: #1c1a16; font: 600 16px/1.35 Geist, Inter, sans-serif; resize: vertical; }
.h06-campo textarea:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h06-cierre { margin: 0; text-align: center; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #F2C14E; }
`;
