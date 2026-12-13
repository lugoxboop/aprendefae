/*
 * pro-de-h05 · ¿DELPHI O ÁBACO? (Gen) — DE5, con E-DE5. Medio, 25 FP. La única A-B-C-D del tema (1 de 7).
 *
 * Ingenio: Altomira tiene dos maneras de consultar expertos y la gerente trae tres encargos. El
 * COMPARADOR queda siempre a la vista: a la izquierda el Delphi (cubículos aislados, sobres, rondas:
 * busca convergencia); a la derecha el ábaco de Régnier (una mesa, cuadros de colores con su signo:
 * muestra el desacuerdo). El analista elige la herramienta; al responder se enciende el lado que
 * sirve y se anima (los sobres viajan o los cuadros se voltean); si son los dos, se encienden en
 * orden con «luego». Cierra el pasante con el error del plan (E-DE5: «el ábaco también busca consenso»).
 * Gancho visual: el comparador lado a lado que se enciende y se anima según la respuesta.
 * Progresión: un caso de Delphi puro → uno de ábaco puro → el que pide combinarlos → el error.
 * Respaldo: variación contrastada lado a lado (Marton, 2015; plan DE5) y señalización de Mayer
 * (los rasgos que distinguen están escritos en cada lado).
 * Fidelidad: plan T8 DE5 (los dos consultan expertos; el Delphi busca convergencia con rondas
 * anónimas; el ábaco no busca el consenso sino el debate abierto con colores; pueden combinarse,
 * Delphi-Ábaco). Colores del ábaco de T5 (REGNIER), cada cuadro con su signo.
 * Palabras: contexto 27, reto 8; situaciones ≤ 24; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, Elige, Escena, Gerente, Img, PAPEL_PF, Pasante, Portada, Progreso, REGNIER, barajar, useRonda } from "../../comun/hacer.jsx";
import { CSS_DE, EXP, EXPERTOS } from "../../comun/delphi.jsx";
import Mascota from "../../../../src/components/Mascota.jsx";

const TRES = [
  { id: "delphi", texto: "El Delphi" },
  { id: "abaco", texto: "El ábaco de Régnier" },
  { id: "los-dos", texto: "Los dos, combinados" },
];

export const SITUACIONES = [
  { id: "s1-roya", va: "delphi", quien: "gerente",
    situacion: "La gerente quiere saber en qué año llegará la roya resistente, sin que el presidente del gremio arrastre a los demás.",
    pregunta: "¿Qué herramienta usas?",
    retro: { delphi: "Sí: expertos aislados, en rondas, buscando en qué año convergen.", abaco: "El ábaco es cara a cara: el presidente pesaría. Aquí conviene aislarlos.", "los-dos": "No hace falta ver colores primero: basta buscar convergencia anónima." } },
  { id: "s2-organico", va: "abaco", quien: "gerente",
    situacion: "Quiere ver, en una sola reunión, en qué están en desacuerdo socios y expertos sobre la certificación orgánica.",
    pregunta: "¿Qué herramienta usas?",
    retro: { abaco: "Sí: los colores muestran dónde está el desacuerdo, en una sesión.", delphi: "El Delphi toma rondas y busca acuerdo; aquí se quiere ver el desacuerdo.", "los-dos": "Basta una sesión con colores: no se pide convergencia." } },
  { id: "s3-agua", va: "los-dos", quien: "gerente",
    situacion: "Sobre el agua para riego: primero quiere ver con colores dónde discrepan; luego, buscar convergencia en rondas anónimas.",
    pregunta: "¿Qué herramienta usas?",
    retro: { "los-dos": "Sí: Delphi-Ábaco. Los colores abren el debate; las rondas buscan convergencia.", delphi: "Le faltaría el primer paso: ver la discrepancia con colores.", abaco: "El ábaco no busca convergencia: faltan las rondas anónimas." } },
  { id: "s4-pasante", va: "no", quien: "pasante",
    situacion: "El pasante dice: «El ábaco de Régnier también busca el consenso, solo que con colores».",
    pregunta: "¿Qué le respondes?",
    opciones: [
      { id: "no", texto: "No: el ábaco muestra el desacuerdo; el Delphi busca convergencia", retro: "Exacto: el ábaco abre el debate; no busca el consenso." },
      { id: "si", texto: "Sí: los dos buscan consenso, cada uno con su formato", retro: "Ese es el error: el ábaco no busca el consenso." },
      { id: "rondas", texto: "Sí, pero el ábaco necesita dos rondas anónimas", retro: "El ábaco no va en rondas: es una sesión cara a cara con colores." },
    ] },
];

const VOTOS = ["vv", "r", "n", "rr", "v"];

function Comparador({ luz, clave }) {
  const d = luz === "delphi" || luz === "los-dos" || luz === "ambos";
  const a = luz === "abaco" || luz === "los-dos" || luz === "ambos";
  return (
    <div className="h05-comp" key={clave}>
      <div className="h05-lado" data-luz={a ? "1" : undefined} data-orden={luz === "los-dos" ? "1" : undefined}>
        <p className="h05-nombre">Ábaco de Régnier</p>
        <Img id="abaco" alto={40} />
        <div className="h05-cuadros" aria-label="Cuadros de colores con su signo">
          {VOTOS.map((k, i) => <span key={k + i} className="h05-cuadro" style={{ background: REGNIER[k].c, color: REGNIER[k].t, "--i": i }} data-gira={a ? "1" : undefined}>{REGNIER[k].s}</span>)}
        </div>
        <p className="h05-rasgo">cara a cara, con colores</p>
        <p className="h05-busca"><b>muestra</b> el desacuerdo</p>
      </div>
      {luz === "los-dos" && <span className="h05-luego" aria-label="luego"><small>luego</small>→</span>}
      <div className="h05-lado" data-luz={d ? "1" : undefined} data-orden={luz === "los-dos" ? "2" : undefined}>
        <p className="h05-nombre">Delphi</p>
        <div className="h05-cubis">
          {EXPERTOS.slice(0, 3).map((e, i) => (
            <span key={e.especie} className="h05-cubi">
              {d && <span className="h05-sobre" style={{ "--i": i }}><Img id="sobre-carta" alto={16} /></span>}
              <Mascota especie={e.especie} puestos={e.puestos} tamano={30} titulo={e.titulo} />
            </span>
          ))}
        </div>
        <p className="h05-rasgo">aislados, en rondas anónimas</p>
        <p className="h05-busca"><b>busca</b> convergencia</p>
      </div>
    </div>
  );
}

export default function H05DelphiOAbaco({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-de-h05-delphi-o-abaco";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(SITUACIONES.length, terminar);
  const [opc, setOpc] = useState(() => SITUACIONES.map((s) => barajar(s.opciones ?? TRES.map((o) => ({ ...o, retro: s.retro[o.id] })))));
  const [luz, setLuz] = useState(null);
  useEffect(() => { setLuz(null); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_DE} onEmpezar={() => { setOpc(SITUACIONES.map((s) => barajar(s.opciones ?? TRES.map((o) => ({ ...o, retro: s.retro[o.id] }))))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "sobre-carta", alto: 56 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "abaco", alto: 70 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Altomira tiene dos herramientas para consultar expertos: el Delphi, que busca convergencia en rondas anónimas, y el ábaco de Régnier, que abre el debate con colores."
        reto="Elige la herramienta que sirve en cada encargo." />
    );
  }
  const s = SITUACIONES[ronda.paso];
  const M = s.quien === "pasante" ? Pasante : Gerente;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_DE + CSS_H05}</style>
      <Progreso total={SITUACIONES.length} resultados={ronda.resultados} />
      <div className="ph-escena h05-escena">
        <Comparador luz={luz === "no" ? "ambos" : luz} clave={`${ronda.paso}-${luz ?? ""}`} />
      </div>
      <div className="h05-quien">
        <M tamano={64} animo={luz ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <p className="of-caso" key={s.id}>{s.situacion}</p>
      </div>
      <h2 className="of-consigna">{s.pregunta}</h2>
      <Elige key={s.id} opciones={opc[ronda.paso]} correcta={s.va} etiqueta="Herramientas"
        onResuelta={({ ok, eleccion }) => { setLuz(s.va); ronda.anotar(s.id, ok, eleccion); }}
        onFallo={(x) => onFallo?.({ item: s.id, eleccion: x })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H05 = `
.h05-escena { padding: 10px 8px; }
.h05-comp { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: 6px; align-items: stretch; }
.h05-comp > .h05-lado:first-child { grid-column: 1; }
.h05-comp > .h05-lado:last-child { grid-column: 3; }
.h05-lado { min-width: 0; overflow: hidden; display: grid; justify-items: center; align-content: start; gap: 4px; padding: 8px 4px; border-radius: 12px; border: 2px dashed #4a5262; background: #161b26; transition: border-color .3s, background .3s; }
.h05-lado[data-luz] { border-style: solid; border-color: ${EXP}; background: #2a2414; }
.h05-lado[data-orden="2"] { transition-delay: .9s; }
.h05-lado > * { max-width: 100%; }
.h05-nombre { margin: 0; font: 800 13.5px/1.15 Geist, Inter, sans-serif; text-align: center; }
.h05-rasgo { margin: 0; font: 600 11.5px/1.25 Geist, Inter, sans-serif; color: #B6BBC5; text-align: center; }
.h05-busca { margin: 0; font: 600 12.5px/1.2 Geist, Inter, sans-serif; text-align: center; }
.h05-busca b { color: ${EXP}; }
.h05-cuadros { display: flex; gap: 3px; }
.h05-cuadro { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 4px; border: 1px solid #000; font: 800 10px/1 "Geist Mono", monospace; }
.h05-cuadro[data-gira] { animation: h05-gira 600ms ease-out both; animation-delay: calc(var(--i) * 90ms); }
@keyframes h05-gira { from { transform: rotateY(90deg); } to { transform: none; } }
.h05-cubis { display: flex; gap: 0; }
.h05-cubi { position: relative; display: grid; place-items: end center; padding: 12px 1px 0; border-left: 2px solid #4a5262; border-right: 2px solid #4a5262; }
.h05-cubi + .h05-cubi { border-left-width: 0; }
.h05-sobre { position: absolute; top: 0; left: 50%; transform: translateX(-50%); animation: h05-sobre 1600ms ease-in-out both; animation-delay: calc(var(--i) * 130ms); }
@keyframes h05-sobre { 0% { transform: translate(-50%, -26px); opacity: 0; } 30% { opacity: 1; } 50% { transform: translate(-50%, 6px); } 100% { transform: translate(-50%, -26px); opacity: 0; } }
.h05-luego { grid-column: 2; align-self: center; display: grid; justify-items: center; font: 800 20px/1 Geist, Inter, sans-serif; color: ${EXP}; }
.h05-luego small { font: 800 10px/1 "Geist Mono", monospace; }
.h05-quien { display: flex; align-items: center; gap: 8px; }
.h05-quien .of-caso { flex: 1; }
@media (prefers-reduced-motion: reduce) { .h05-cuadro[data-gira], .h05-sobre { animation: none; } .h05-sobre { display: none; } }
`;
