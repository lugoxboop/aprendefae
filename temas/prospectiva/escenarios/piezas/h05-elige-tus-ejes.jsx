/*
 * pro-es-h05 · ELIGE TUS EJES (Gen) — EC4 ejes de Peter Schwartz (E-EC4). Difícil, 50 FP.
 *
 * Ingenio: la gerente ya fijó un eje: «¿los jóvenes vuelven al campo?». El analista elige el segundo
 * entre tres fichas; con cada elección el plano de Schwartz se ARMA en vivo y se ve si sirve: con una
 * tendencia firme («la edad de los socios sube») medio plano se raya: «no va a pasar»; con algo poco
 * importante (el color de los sacos) los cuatro espacios no cambian nada del café. Con el precio
 * internacional salen cuatro espacios de futuro. Después, un colega propone cruzar el precio
 * internacional con el que paga la tostadora: el analista decide si sirve y, al responder, el plano
 * raya los dos cuadrantes imposibles (dependen entre sí). Al final, el analista ubica un relato en su cuadrante leyendo los polos, y aparecen los
 * nombres de los cuatro futuros.
 * Gancho visual: el plano que se arma o se rompe según los ejes elegidos.
 * Progresión: elegir un eje crítico (vencer tendencia firme y lo trivial) → detectar ejes dependientes
 * → leer el plano para ubicar un relato (usar los cuatro espacios).
 * Respaldo: predecir y ver la consecuencia (Kapur, 2014); simulación con una sola variable a la vez
 * (de Jong y van Joolingen, 1998); retro específica por opción (Shute, 2008).
 * Fidelidad: plan T9 EC4 y decisión 1 (dos incertidumbres críticas —muy importantes y muy inciertas—
 * como ejes cruzados dan cuatro espacios de futuro; paráfrasis de Noether del método de Schwartz). El
 * envejecimiento de los socios es la tendencia firme del caso desde T4. Nombres de cuadrantes: de Gen.
 * Palabras: contexto 27, reto 7; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Elige, Escena, Gato, Gerente, Img, PAPEL_PF, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";
import { CSS_ES, CUADRANTES_ES, EJES, PlanoEjes } from "../../comun/escenarios.jsx";

export const FICHAS = [
  { id: "pre", retro: "Sí: muy importante y muy incierto. Salen cuatro futuros distintos." },
  { id: "edad", retro: "Es tendencia firme: la edad ya sube. Medio plano no va a pasar." },
  { id: "emp", retro: "Es incierto, pero no cambia el futuro del café: poco importante." },
];

export const DEPENDE = {
  correcta: "dep",
  opciones: [
    { id: "dep", texto: "No: el de la tostadora sigue al internacional", retro: "Eso: dependen entre sí. Dos de los cuatro espacios son imposibles." },
    { id: "si", texto: "Sí: son dos incertidumbres de precio", retro: "Si el internacional sube, ¿la tostadora puede pagar poco? Dependen." },
    { id: "firme", texto: "No: el precio de la tostadora es tendencia firme", retro: "No es firme: sube y baja. El lío es que sigue al internacional." },
  ],
};

export const RELATO = { texto: "El café se paga bien, pero no hay quién lo recoja.", va: "1-0",
  retros: {
    "1-1": "Ahí los jóvenes vuelven. En el relato no hay quién recoja.",
    "0-1": "Ahí el precio es bajo y los jóvenes vuelven: al revés.",
    "0-0": "El precio va alto en el relato: busca a la derecha.",
  } };

const ITEMS = ["eje", "depende", "relato"];

export default function H05EligeTusEjes({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-es-h05-elige-tus-ejes";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [fichas, setFichas] = useState(FICHAS);
  const [opcs, setOpcs] = useState(DEPENDE.opciones);
  const [eje, setEje] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [marca, setMarca] = useState(null);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ES} onEmpezar={() => { setFichas(barajar(FICHAS)); setOpcs(barajar(DEPENDE.opciones)); setEmpezado(true); }}
        escena={<Escena izq={{ id: "plano-cuadriculado", alto: 62 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mapa-plegable", alto: 66 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Con el método de Schwartz, dos incertidumbres críticas se cruzan como ejes y dan cuatro espacios de futuro. La gerente ya eligió el relevo."
        reto="Elige el segundo eje para el plano." />
    );
  }
  const paso = ITEMS[ronda.paso];
  const hecho = ronda.resuelto;

  function tocarFicha(f) {
    if (hecho || fallos >= 2) return;
    setEje(f.id);
    if (f.id === "pre") { setRetro({ estado: "bien", texto: f.retro }); ronda.anotar("eje", fallos === 0, f.id); return; }
    const n = fallos + 1; setFallos(n); onFallo?.({ item: "eje", eleccion: f.id }); setRetro({ estado: "mal", texto: f.retro });
    if (n >= 2) setTimeout(() => { setEje("pre"); setRetro({ estado: "bien", texto: `Era el precio internacional. ${FICHAS[0].retro}` }); ronda.anotar("eje", false, f.id); }, 1600);
  }
  function tocarCuad(k) {
    if (hecho || fallos >= 2) return;
    setMarca(k);
    if (k === RELATO.va) { setRetro({ estado: "bien", texto: "Sí: precio alto y jóvenes que se van. Es «Prima sin manos»." }); ronda.anotar("relato", fallos === 0, k); return; }
    const n = fallos + 1; setFallos(n); onFallo?.({ item: "relato", eleccion: k }); setRetro({ estado: "mal", texto: RELATO.retros[k] });
    if (n >= 2) setTimeout(() => { setMarca(RELATO.va); setRetro({ estado: "bien", texto: "Era precio alto con jóvenes que se van: «Prima sin manos»." }); ronda.anotar("relato", false, k); }, 1300);
  }
  function seguir() { setFallos(0); setRetro(null); setMarca(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ES + CSS_H05}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      {paso === "eje" && (
        <>
          <PlanoEjes x={eje} y="rel" />
          <h2 className="of-consigna">¿Cuál sirve como segundo eje?</h2>
          <div className="h05-fichas" role="group" aria-label="Candidatos a eje">
            {fichas.map((f) => (
              <button key={f.id} type="button" className="h05-ficha" data-ficha={f.id} disabled={hecho || fallos >= 2}
                data-marca={eje === f.id ? (f.id === "pre" ? "bien" : "mal") : undefined} onClick={() => tocarFicha(f)}>
                <Img id={EJES[f.id].img} alto={36} /><span>{EJES[f.id].nombre}</span>
              </button>
            ))}
          </div>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
        </>
      )}
      {paso === "depende" && (
        <>
          <p className="h05-caso">Un colega propone otro plano: precio internacional contra el precio que paga la tostadora nacional.</p>
          <PlanoEjes x="pre" y="tos" revela={hecho} />
          <h2 className="of-consigna">¿Sirven esos dos ejes?</h2>
          <Elige key="dep" opciones={opcs} correcta={DEPENDE.correcta} etiqueta="¿Sirven los ejes?"
            onFallo={(x) => onFallo?.({ item: "depende", eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar("depende", ok, eleccion)} />
        </>
      )}
      {paso === "relato" && (
        <>
          <p className="h05-caso">De vuelta a tu plano. La gerente lee un relato de 2035: «{RELATO.texto}»</p>
          <PlanoEjes x="pre" y="rel" nombres={hecho} marca={marca} onTocar={hecho ? null : tocarCuad} />
          <h2 className="of-consigna">Toca el espacio de futuro de ese relato.</h2>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          {hecho && <p className="h05-nombres of-cae">{Object.values(CUADRANTES_ES).map((q) => q.nombre).join(" · ")}: cuatro futuros, cada uno con su nombre y su relato.</p>}
        </>
      )}
      {hecho && ronda.ultimo && (
        <div className="h05-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Ejes: dos incertidumbres críticas e independientes. Nada firme, nada trivial.</p></div>
      )}
      {hecho && <BotonSeguir ronda={{ ...ronda, seguir }} />}
    </div>
  );
}

const CSS_H05 = `
.h05-fichas { display: grid; gap: 6px; }
.h05-ficha { display: flex; align-items: center; gap: 10px; min-height: 52px; padding: 6px 10px; border-radius: 12px; border: 2px dashed #3A3F49; background: #1B1E24; color: #F4F5F7; font: 700 14.5px/1.25 Geist, Inter, sans-serif; text-align: left; cursor: pointer; }
.h05-ficha[data-marca="bien"] { border: 2px solid #4FC9E0; background: #4FC9E022; }
.h05-ficha[data-marca="bien"] span::before { content: "✓ "; color: #4FC9E0; }
.h05-ficha[data-marca="mal"] { border: 2px solid #E5484D; background: #E5484D1F; }
.h05-ficha[data-marca="mal"] span::before { content: "✕ "; color: #F28A8D; }
.h05-caso { margin: 0; padding: 8px 10px; border-radius: 12px; background: #F6F1E7; color: #1B1E24; border-left: 4px solid #F2C14E; font: 600 14px/1.35 Geist, Inter, sans-serif; }
.h05-nombres { margin: 0; text-align: center; font: 600 13px/1.35 Geist, Inter, sans-serif; color: #B6BBC5; }
.h05-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h05-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
