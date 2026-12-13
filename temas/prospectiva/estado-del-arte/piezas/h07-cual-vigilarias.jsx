/*
 * pro-ea-h07 · ¿CUÁL VIGILARÍAS? (Gen) — EA7, con E-EA6. Medio, 25 FP. La única A-B-C-D del tema.
 *
 * Ingenio: el gato con gafas sube al faro de Altomira (el plan vigía de T9 empieza aquí) y trae
 * cuatro hechos posibles. El analista elige cuál va a la lista de imponderables que se vigilan. Al
 * responder, los cuatro hechos caen en el PLANO probabilidad × impacto, y se enciende la esquina
 * «poco probable, enorme impacto»: ahí viven los imponderables.
 * Gancho visual: el plano que se llena después de decidir (predecir y revelar) bajo la luz del faro.
 * Progresión: un imponderable negativo claro (pandemia) → uno POSITIVO (Bitar: «también habría que
 * escrutar acontecimientos inesperados de consecuencias positivas») → descartar por improbable (E-EA6).
 * Respaldo: predecir y revelar (Kapur, 2014: fracaso productivo); la gráfica revela la regla
 * después de que el estudiante se compromete (Mayer: señalización).
 * Fidelidad: plan T4 EA7 y §9 (lista ilustrativa de Bitar: pandemias, ataques cibernéticos,
 * aceleración del cambio climático; imponderables positivos). Las posiciones en el plano son
 * cualitativas (alto/bajo), sin cifras: no se inventan probabilidades.
 * Palabras: contexto 25, reto 7; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Elige, Escena, Gato, Img, PAPEL_PF, Portada, Progreso, TONO, barajar, useRonda } from "../../comun/hacer.jsx";

/* p y i: 0..1 cualitativos (bajo → alto). La esquina vigía: p baja, i alto. */
export const ITEMS = [
  { id: "v1", situacion: "El gato trae cuatro hechos posibles para el café de 2035.", pregunta: "¿Cuál va a la lista de imponderables?",
    opciones: [
      { id: "ok", texto: "Una pandemia que cierra los puertos meses.", corto: "pandemia", p: 0.18, i: 0.9, retro: "Sí: poco probable, pero cambiaría el rumbo de todo." },
      { id: "lluvia", texto: "Que llueva en la temporada de lluvias.", corto: "lluvia de temporada", p: 0.92, i: 0.32, retro: "Es casi seguro y de poco impacto: no es imponderable." },
      { id: "camioneta", texto: "Que un socio cambie de camioneta.", corto: "camioneta", p: 0.45, i: 0.05, retro: "Impacto mínimo para la cooperativa: no se vigila." },
      { id: "centavo", texto: "Que el precio suba un centavo.", corto: "un centavo", p: 0.8, i: 0.2, retro: "Probable y de poco impacto: no es imponderable." },
    ] },
  { id: "v2", situacion: "Ahora el gato mira solo sorpresas que nadie espera.", pregunta: "¿Cuál también se vigila, aunque sea buena?",
    opciones: [
      { id: "ok", texto: "Un comprador asiático pide toda la cosecha especial por diez años.", corto: "comprador asiático", p: 0.12, i: 0.88, retro: "Sí: también hay imponderables positivos (Bitar)." },
      { id: "socio", texto: "Un socio nuevo se une este mes.", corto: "socio nuevo", p: 0.7, i: 0.15, retro: "Es bueno, pero común y de poco impacto." },
      { id: "feria", texto: "Altomira va a la feria local, como cada año.", corto: "feria local", p: 0.95, i: 0.25, retro: "Es seguro y repetido: no es una sorpresa." },
      { id: "taza", texto: "Se rompen unas tazas del salón.", corto: "tazas rotas", p: 0.6, i: 0.05, retro: "No cambia el rumbo de nada." },
    ] },
  { id: "v3", situacion: "La gerente quiere borrar «ataque cibernético a los pagos» de la lista: «casi nunca pasa».", pregunta: "¿Qué le respondes?",
    opciones: [
      { id: "ok", texto: "Dejarlo: es improbable, pero su impacto sería enorme.", corto: "ataque cibernético", p: 0.15, i: 0.85, retro: "Sí: un imponderable se vigila aunque sea improbable." },
      { id: "borrar", texto: "Borrarlo: si es improbable, no pasará.", corto: "borrar", retro: "Improbable no es imposible: la crisis de 2008 tampoco se esperaba." },
      { id: "esperar", texto: "Esperar a que pase y reaccionar.", corto: "esperar", retro: "Eso es ser bombero: actuar cuando ya pasó." },
      { id: "fecha", texto: "Pedir la fecha exacta en que pasará.", corto: "fecha", retro: "Un imponderable no se predice: se vigila." },
    ] },
];

function Plano({ puntos, vivo }) {
  const X = (p) => 34 + p * 270, Y = (i) => 196 - i * 170;
  return (
    <figure className="ph-escena h07-plano of-cae" style={{ margin: 0 }} role="img"
      aria-label={`Plano probabilidad por impacto: ${puntos.map((q) => `${q.corto}, probabilidad ${q.p < 0.5 ? "baja" : "alta"} e impacto ${q.i < 0.5 ? "bajo" : "alto"}`).join("; ")}. La esquina de baja probabilidad y alto impacto es la de los imponderables.`}>
      <svg viewBox="0 0 320 222" aria-hidden="true">
        <rect x="34" y="26" width="135" height="85" rx="6" fill="rgba(242,193,78,.12)" stroke="#F2C14E" strokeWidth="2" strokeDasharray="6 4" />
        <text x="40" y="104" fill="#F2C14E" style={{ font: "700 11.5px Geist, Inter, sans-serif" }}>Se vigilan</text>
        <line x1="34" y1="196" x2="310" y2="196" stroke="#8E94A0" /><line x1="34" y1="20" x2="34" y2="196" stroke="#8E94A0" />
        <line x1="169" y1="26" x2="169" y2="196" stroke="#4a5262" strokeDasharray="3 4" /><line x1="34" y1="111" x2="310" y2="111" stroke="#4a5262" strokeDasharray="3 4" />
        <text x="308" y="212" textAnchor="end" fill="#B6BBC5" style={{ font: "600 11px Geist, Inter, sans-serif" }}>probabilidad →</text>
        <text x="14" y="110" textAnchor="middle" fill="#B6BBC5" transform="rotate(-90 14 110)" style={{ font: "600 11px Geist, Inter, sans-serif" }}>impacto →</text>
        <text x="40" y="210" fill="#8E94A0" style={{ font: "500 10px Geist, Inter, sans-serif" }}>baja</text>
        {puntos.map((q, k) => {
          const v = q.id === "ok";
          return (
            <g key={q.id} className="h07-punto" style={{ animationDelay: `${k * 140}ms` }} transform={`translate(${X(q.p).toFixed(1)} ${Y(q.i).toFixed(1)})`}>
              {v ? <path d="M0 -10 L10 0 L0 10 L-10 0 Z" fill={vivo ? "#F2C14E" : TONO.ant} stroke="#141a26" strokeWidth="2" />
                : <circle r="7" fill="#D7DAE0" stroke="#141a26" strokeWidth="2" />}
              <text x={q.p > 0.6 ? -12 : 12} y="4" textAnchor={q.p > 0.6 ? "end" : "start"} fill="#F4F5F7" style={{ font: `${v ? 800 : 600} 11.5px Geist, Inter, sans-serif` }}>{q.corto}</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

export default function H07CualVigilarias({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ea-h07-cual-vigilarias";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [orden, setOrden] = useState(() => ITEMS.map((x) => barajar(x.opciones)));
  const it = ITEMS[ronda.paso];
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOrden(ITEMS.map((x) => barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "playa-faro", alto: 104 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "binoculares", alto: 64 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Altomira arma su lista de acontecimientos inesperados para vigilar desde el faro. El gato con gafas trae hechos posibles; no caben todos."
        reto="Elige cuál vigilarías en cada ronda." />
    );
  }
  const puntos = it.opciones.filter((o) => o.p !== undefined);
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H07}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      {ronda.resuelto ? <Plano key={"p" + it.id} puntos={puntos} vivo /> : <div className="ph-escena h07-escena">
        <Img id="playa-faro" alto={78} style={{ marginBottom: 6 }} />
        <Gato tamano={92} animo={ronda.resuelto ? "feliz" : "quieta"} />
        <Img id="binoculares" alto={44} style={{ marginBottom: 14 }} />
      </div>}
      <p className="of-caso" key={"s" + it.id}>{it.situacion}</p>
      <h2 className="of-consigna">{it.pregunta}</h2>
      <Elige key={it.id} opciones={orden[ronda.paso]} correcta="ok" etiqueta="Hechos posibles"
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })}
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H07 = `
.h07-escena { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 10px 8px 0; min-height: 112px; }
.h07-plano { padding: 6px; }
.h07-plano svg { display: block; width: 100%; height: auto; }
@keyframes h07-cae { from { opacity: 0; } to { opacity: 1; } }
.h07-punto { animation: h07-cae 400ms ease-out both; }
@media (prefers-reduced-motion: reduce) { .h07-punto { animation: none; } }
`;
