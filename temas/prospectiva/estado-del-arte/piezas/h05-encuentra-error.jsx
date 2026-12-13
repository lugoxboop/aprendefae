/*
 * pro-ea-h05 · ENCUENTRA EL ERROR (Gen) — EA6, con E-EA5. Medio, 25 FP.
 *
 * Ingenio: el pasante tradujo tres tendencias a lo que significan para Altomira con la CADENA de
 * impacto del plan (tendencia → qué cambia → qué significa para Altomira → oportunidad o riesgo →
 * qué vigilar). En cada cadena hay UN eslabón mal hecho: copia la tendencia sin traducirla, no dice
 * si es oportunidad o riesgo, o no vigila nada. El analista toca el eslabón roto (se marca ✗ y
 * punteado) y elige el arreglo; al acertar, el eslabón se reescribe y la cadena queda entera (✓).
 * Gancho visual: la cadena de cinco eslabones que se rompe y se repara.
 * Progresión: eslabón 3 copia la tendencia (el error de E-EA5) → eslabón 4 no decide (hay que leer la
 * cadena para saber si es oportunidad) → eslabón 5 descarta vigilar (lo más sutil).
 * Respaldo: ejemplos con error (Große y Renkl, 2007) y autoexplicación al elegir el arreglo (Chi et al.,
 * 1994); el procedimiento de EA6 es el mismo que el ejemplo resuelto del Aprender.
 * Fidelidad: plan T4 EA6 (cadena y ejemplo de «alteraciones pluviométricas que afectarán las
 * cosechas»); cifras de Bitar (2014) y Kharas (2010). Lo de Altomira es de juguete.
 * Palabras: contexto 27, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, CSS_PH5, Cadena, Elige, Escena, Img, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";

export const ITEMS = [
  { id: "e1", titulo: "Cambio climático", error: "significa",
    valores: { tendencia: "Cambio climático: las lluvias cambian (Bitar, 2014).", cambia: "Llueve a destiempo en la zona cafetera.", significa: "Hay cambio climático en el mundo.",
      signo: "Riesgo: menos café y de calidad irregular.", vigilar: "Lluvias de cada mes y floración en las fincas." },
    arreglo: "Floraciones y cosechas de los socios más inciertas.",
    retros: { tendencia: "Bien: es una de las seis tendencias de Bitar.", cambia: "Bien: dice qué cambia en la zona.", signo: "Bien: dice que es riesgo y por qué.", vigilar: "Bien: dice qué mirar en las fincas." },
    arreglos: [
      { id: "ok", texto: "Floraciones y cosechas de los socios más inciertas.", retro: "Sí: así la tendencia se traduce a las fincas de Altomira." },
      { id: "repite", texto: "El planeta se calienta cada vez más.", retro: "Sigue hablando del mundo, no de Altomira." },
      { id: "nada", texto: "No nos afecta: somos una cooperativa pequeña.", retro: "Las tendencias empujan a todos, grandes y pequeños." },
    ] },
  { id: "e2", titulo: "Clases medias en Asia", error: "signo",
    valores: { tendencia: "La clase media de Asia pasará del 28 % al 66 % de la mundial (Kharas, 2010).", cambia: "Millones de nuevos consumidores con más ingreso.", significa: "Más compradores que pagan por café especial.",
      signo: "Es una tendencia muy importante.", vigilar: "Pedidos y precios del café especial en Asia." },
    arreglo: "Oportunidad: vender café especial en Asia.",
    retros: { tendencia: "Bien: cifra de Kharas (2010), citada por Bitar.", cambia: "Bien: dice qué cambia.", significa: "Bien: lo traduce a compradores para Altomira.", vigilar: "Bien: dice qué mirar." },
    arreglos: [
      { id: "ok", texto: "Oportunidad: vender café especial en Asia.", retro: "Sí: el eslabón 4 decide si abre puertas o amenaza." },
      { id: "riesgo", texto: "Riesgo: Asia nos quitará el café.", retro: "Más compradores que pagan más es una puerta, no una amenaza." },
      { id: "importante", texto: "Es una megatendencia, la más importante.", retro: "Sigue sin decir si es oportunidad o riesgo." },
    ] },
  { id: "e3", titulo: "Tecnologías disruptivas", error: "vigilar",
    valores: { tendencia: "Tecnologías disruptivas: del invento a la venta, cada vez más rápido (Bitar, 2014).", cambia: "Llegan sensores baratos para medir el suelo.", significa: "Sabríamos qué lote necesita agua o abono.",
      signo: "Oportunidad: más calidad con menos costo.", vigilar: "Nada: la tecnología siempre llega tarde al campo." },
    arreglo: "Precio de los sensores y quién ya los usa.",
    retros: { tendencia: "Bien: Bitar dice que el paso a la venta se acorta.", cambia: "Bien: dice qué cambia.", significa: "Bien: lo traduce a los lotes de Altomira.", signo: "Bien: decide que es oportunidad." },
    arreglos: [
      { id: "ok", texto: "Precio de los sensores y quién ya los usa.", retro: "Sí: vigilar avisa a tiempo si la oportunidad llega." },
      { id: "esperar", texto: "Esperar a que todos los usen y copiar.", retro: "Eso es reaccionar tarde, como el bombero de Godet." },
      { id: "comprar", texto: "Comprar ya mil sensores, sin medir nada.", retro: "Eso es actuar, no vigilar: primero se mira la señal." },
    ] },
];

export default function H05EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ea-h05-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [arreglos, setArreglos] = useState(() => ITEMS.map((x) => barajar(x.arreglos)));
  const [est, setEst] = useState({ paso: -1, hallado: false, primero: true, fallos: 0, marcas: {}, retro: null });
  if (est.paso !== ronda.paso) setEst({ paso: ronda.paso, hallado: false, primero: true, fallos: 0, marcas: {}, retro: null });
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setArreglos(ITEMS.map((x) => barajar(x.arreglos))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "cadena-gancho", alto: 92 }} mascota={<Pasante tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "memorando-clip", alto: 84 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El pasante pasó tres tendencias por la cadena de impacto: de la tendencia a qué vigilar. En cada cadena, un eslabón quedó mal hecho."
        reto="Toca el eslabón mal hecho y elige cómo arreglarlo." />
    );
  }
  function tocar(e) {
    if (est.hallado || est.fallos >= 2) return;
    if (e === it.error) { setEst({ ...est, hallado: true, marcas: { ...est.marcas, [e]: "mal" }, retro: null }); return; }
    const f = est.fallos + 1; onFallo?.({ item: it.id, paso: "eslabon", eleccion: e });
    const marcas = { ...est.marcas, [e]: "medio" };
    setEst({ ...est, fallos: f, primero: false, marcas, retro: it.retros[e] });
    if (f >= 2) setTimeout(() => setEst((s) => ({ ...s, hallado: true, marcas: { ...s.marcas, [it.error]: "mal" }, retro: null })), 1100);
  }
  const valores = ronda.resuelto ? { ...it.valores, [it.error]: it.arreglo } : it.valores;
  const marcas = ronda.resuelto ? { [it.error]: "bien" } : est.marcas;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH5 + CSS_H05}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h05-escena">
        <Pasante tamano={92} animo={ronda.resuelto ? "feliz" : est.hallado ? "triste" : "tranquila"} />
        <Img id="cadena-gancho" alto={62} style={{ marginBottom: 10 }} />
        <p className="of-rotulo" style={{ alignSelf: "center" }}>Cadena {ronda.paso + 1} de {ITEMS.length}<br /><b style={{ color: "#4FC9E0" }}>{it.titulo}</b></p>
      </div>
      <h2 className="of-consigna">{est.hallado ? "¿Cómo se arregla ese eslabón?" : "Toca el eslabón mal hecho."}</h2>
      <div className="ph-escena h05-cadena" key={"c" + it.id}>
        <Cadena valores={valores} marcas={marcas} onTocar={tocar} deshabilitado={est.hallado || est.fallos >= 2} />
      </div>
      {!est.hallado && <RetroOF estado={est.retro ? "mal" : undefined}>{est.retro ? `${est.retro} Busca otro.` : null}</RetroOF>}
      {est.hallado && (
        <Elige key={it.id + "a"} opciones={arreglos[ronda.paso]} correcta="ok" etiqueta="Arreglos posibles"
          onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok && est.primero, eleccion)}
          onFallo={(x) => onFallo?.({ item: it.id, paso: "arreglo", eleccion: x })} />
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H05 = `
.h05-escena { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 12px 8px 0; min-height: 112px; }
.h05-cadena { padding: 10px 8px 10px 4px; }
.ph-eslabon[data-marca="medio"] { background: rgba(255,255,255,.05); border-radius: 0 10px 10px 0; }
`;
