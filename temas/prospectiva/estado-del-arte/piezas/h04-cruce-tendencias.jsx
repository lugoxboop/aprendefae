/*
 * pro-ea-h04 · EL CRUCE DE TENDENCIAS (Gen) — EA5. Medio, 25 FP.
 *
 * Ingenio: en la mesa del analista están las seis tendencias mundiales de Bitar (2014), cada una con
 * su objeto, su nombre y UNA cifra real con su fuente. Bitar insiste en que no son una lista: se
 * cruzan. Llegan cuatro efectos que describe la lectura; el analista toca las DOS tendencias que se
 * cruzan para producir cada uno. Al acertar, las dos corrientes confluyen en el efecto.
 * Gancho visual: la confluencia — dos ríos ilustrados que se juntan en el efecto, con su nombre.
 * Progresión: el cruce más citado (población × alimentos) → clima × alimentos → la «incongruencia»
 * clases medias × clima → clases medias × participación (la que menos se ve como «tendencia»).
 * Respaldo: relacionar en vez de memorizar listas (elaboración, Weinstein y Mayer, 1986);
 * práctica de recuperación con las seis tendencias a la vista (carga cognitiva baja).
 * Fidelidad: plan T4 EA5 y §9 (Bitar, 2014: FAO 9.000 millones y 20 %; clima → cosechas y seguridad
 * alimentaria; «incongruencia» entre clases medias y clima; clases medias elevan demandas de
 * participación). Las cifras se dan con su año y su fuente, sin actualizar (§8.2).
 * Palabras: contexto 28, reto 7; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH5, Escena, Gato, Img, PAPEL_PF, Portada, Progreso, RetroOF, TENDENCIAS, TONO, useRonda } from "../../comun/hacer.jsx";

const IDS = Object.keys(TENDENCIAS);
const RASGO = { tecnologias: "habla de inventos y su llegada al mercado", recursos: "habla de agua, energía y alimentos", demografia: "habla de cuánta gente hay y de las clases medias",
  urbanizacion: "habla de la vida en ciudades", clima: "habla de calor y lluvias que cambian", ciudadania: "habla de ciudadanos que exigen participar" };

export const ITEMS = [
  { id: "x1", par: ["demografia", "recursos"], pista: "más gente y comida que no alcanza",
    efecto: "En 2050 seremos 9.000 millones, y la tierra cultivable nueva cubriría solo el 20 % de la comida que falta (FAO, citado por Bitar).",
    bien: "Demografía × recursos naturales: más bocas, la misma tierra." },
  { id: "x2", par: ["clima", "recursos"], pista: "lluvias que cambian y cosechas de alimentos",
    efecto: "Las lluvias cambian de patrón y las cosechas de alimentos se vuelven inciertas (Bitar, 2014).",
    bien: "Cambio climático × recursos naturales: peligra la seguridad alimentaria." },
  { id: "x3", par: ["demografia", "clima"], pista: "más clase media que consume y un clima amenazado",
    efecto: "Bitar ve una «incongruencia»: la clase media crece y consume más, justo cuando el clima amenaza.",
    bien: "Demografía × cambio climático: más consumo frente a un clima frágil." },
  { id: "x4", par: ["demografia", "ciudadania"], pista: "clases medias que exigen participar",
    efecto: "Clases medias más grandes y educadas exigen más participación a sus gobiernos (Bitar, 2014).",
    bien: "Demografía × empoderamiento ciudadano: un reto a la gobernabilidad." },
];

function Confluencia({ par, efecto }) {
  const [a, b] = par.map((k) => TENDENCIAS[k]);
  return (
    <figure className="ph-rio h04-conf of-cae" style={{ margin: 0 }} role="img" aria-label={`${a.nombre} y ${b.nombre} se juntan en el efecto: ${efecto}`}>
      <div className="h04-rios" aria-hidden="true">
        <span className="h04-orilla"><Img id={a.img} alto={34} /><b>{a.nombre}</b></span>
        <span className="h04-orilla"><Img id={b.img} alto={34} /><b>{b.nombre}</b></span>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <path className="ph-corriente" d="M0 25 C40 25 40 50 70 50" vectorEffect="non-scaling-stroke" />
          <path className="ph-corriente" d="M0 75 C40 75 40 50 70 50" style={{ stroke: TONO.acc, strokeDasharray: "4 8" }} vectorEffect="non-scaling-stroke" />
          <path d="M70 50 L96 50" stroke="#F4F5F7" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <figcaption className="h04-efecto">{efecto}</figcaption>
    </figure>
  );
}

export default function H04CruceTendencias({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ea-h04-cruce-tendencias";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [sel, setSel] = useState([]);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  useEffect(() => { setSel([]); setMarcas({}); setFallos(0); setRetro(null); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "antena", alto: 80 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "edificio-oficinas", alto: 92 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="En tu mesa están las seis tendencias mundiales de Bitar (2014). El gato recuerda que no son una lista: se cruzan entre sí."
        reto="Toca las dos tendencias que se cruzan en cada efecto." />
    );
  }
  const resolver = (ok, eleccion) => { setMarcas(Object.fromEntries(it.par.map((k) => [k, "bien"]))); setSel([]); ronda.anotar(it.id, ok, eleccion); };
  function tocar(k) {
    if (ronda.resuelto || fallos >= 2 || sel.includes(k)) return;
    const s = [...sel, k];
    if (s.length < 2) { setSel(s); setMarcas({}); setRetro(null); return; }
    const malas = s.filter((x) => !it.par.includes(x));
    if (!malas.length) { setRetro({ estado: "bien", texto: it.bien }); resolver(fallos === 0, s.join("+")); return; }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: it.id, eleccion: s.join("+") });
    setSel([]); setMarcas(Object.fromEntries(s.map((x) => [x, malas.includes(x) ? "mal" : "medio"])));
    const m = TENDENCIAS[malas[0]];
    setRetro({ estado: "mal", texto: `«${m.nombre}» ${RASGO[malas[0]]}. Aquí: ${it.pista}.` });
    if (f >= 2) setTimeout(() => { setRetro({ estado: "bien", texto: it.bien }); resolver(false, s.join("+")); }, 1200);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH5 + CSS_H04}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      {ronda.resuelto ? <Confluencia key={"c" + it.id} par={it.par} efecto={it.efecto} /> : (
        <div className="ph-tarjeta ph-cae h04-efecto-tarjeta" key={"e" + it.id} data-sin-img="1">
          <div><small>Efecto {ronda.paso + 1} de {ITEMS.length}</small>{it.efecto}</div>
        </div>
      )}
      <h2 className="of-consigna">{sel.length === 1 ? "¿Con cuál otra se cruza?" : "¿Qué dos tendencias se cruzan aquí?"}</h2>
      <div className="h04-mesa" role="group" aria-label="Las seis tendencias mundiales">
        {IDS.map((k) => {
          const t = TENDENCIAS[k]; const m = marcas[k] ?? (sel.includes(k) ? "sel" : undefined);
          return (
            <button key={"t-" + k} type="button" className="h04-tend" data-opcion={k} data-marca={m} disabled={ronda.resuelto || fallos >= 2} onClick={() => tocar(k)} aria-pressed={sel.includes(k)}>
              <Img id={t.img} alto={40} />
              <span className="h04-nombre">{m === "bien" ? "✓ " : m === "mal" ? "✗ " : m === "sel" ? "① " : ""}{t.nombre}</span>
              <span className="h04-cifra">{t.cifra} <i>({t.fuente})</i></span>
            </button>
          );
        })}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-efecto-tarjeta { min-height: 120px; }
.h04-conf { padding: 10px; display: grid; gap: 8px; }
.h04-rios { display: grid; grid-template-columns: fit-content(62%) minmax(80px, 1fr); grid-template-rows: auto auto; gap: 8px 0; align-items: center; }
.h04-rios svg { grid-column: 2; grid-row: 1 / 3; width: 100%; height: 100%; min-height: 90px; }
.h04-orilla { grid-column: 1; justify-self: start; display: flex; align-items: center; gap: 6px; padding: 3px 8px 3px 4px; border-radius: 10px; background: rgba(15,18,24,.82); font: 700 13px/1.2 Geist, Inter, sans-serif; color: #F4F5F7; }
.h04-efecto { margin: 0; padding: 8px 10px; border-radius: 10px; background: #F6EFD9; color: #1c1a16; font: 600 14px/1.35 Geist, Inter, sans-serif; }
.h04-mesa { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.h04-tend { display: grid; justify-items: center; align-content: start; gap: 3px; padding: 8px 6px; border-radius: 14px; border: 2px dashed #4a5262; background: #1B1E24; color: #F4F5F7;
  cursor: pointer; touch-action: manipulation; text-align: center; font: inherit; min-height: 44px; }
.h04-tend:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h04-tend:disabled { cursor: default; }
.h04-nombre { font: 700 14px/1.2 Geist, Inter, sans-serif; }
.h04-cifra { font: 500 12px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
.h04-cifra i { font-style: normal; color: #8E94A0; }
.h04-tend[data-marca="sel"] { border-style: solid; border-color: #F2C14E; background: rgba(242,193,78,.10); }
.h04-tend[data-marca="bien"] { border-style: solid; border-color: ${"#4FC2B2"}; background: rgba(79,194,178,.12); }
.h04-tend[data-marca="mal"] { border-style: solid; border-color: #F28B6A; background: rgba(242,139,106,.10); }
.h04-tend[data-marca="medio"] { border-style: solid; border-color: #8E94A0; }
`;
