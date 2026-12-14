/*
 * pro-et-h06 · REPASO FINAL T1–T10 (Gen). Difícil, 50 FP (Kit de Puntajes; el plan decía 40).
 *
 * Ingenio: la asamblea de cierre de Altomira. La gerente repasa con el analista el ejercicio 2035
 * completo, de la actitud ante el futuro a la acción. Seis microdesafíos, cada uno con su mecánica
 * y su objeto: las cuatro figuras (elegir), el triángulo de Godet (ordenar tocando), el plano IGO
 * sobre una ACCIÓN (ET4, tocar el cuadrante), la tabla morfológica (respuesta numérica), un memo del
 * pasante (encontrar el error, E-ET3) y la sorpresa que nadie vio (ET6, elegir).
 * Gancho visual: el triángulo anticipación → apropiación → acción que se arma al tocar, y el punto
 * de la acción que cae en el plano IGO.
 * Progresión: recordar (T1) → ordenar (T1/T10) → clasificar con dos ejes (T5 sobre acciones) →
 * calcular (T9) → criticar un cálculo (T10) → decidir ante lo inesperado (cierre, T2 y T10).
 * Respaldo: práctica mezclada y espaciada (Rohrer y Taylor, 2007; M3 de la skill) y recuperación
 * (Roediger y Karpicke, 2006); retro específica por opción (Shute, 2008).
 * Fidelidad: plan T10 ET4 (IGO también ordena acciones: importancia para la apuesta × gobernabilidad)
 * y ET6 (anticipación → apropiación → acción; el plan deliberado convive con la estrategia emergente);
 * T1 (figuras de Godet), T9 (tabla morfológica: las configuraciones se multiplican), T10 ET3.
 * Palabras: contexto 26, reto 9; preguntas ≤ 12; retros ≤ 15.
 */
import { useEffect, useMemo, useState } from "react";
import {
  BotonSeguir, CSS_PF, CSS_PH6, Documento, Elige, Escena, FIGURAS, Gato, Gerente, Img, PAPEL_PF, PlanoIGO, Portada,
  PreguntaNumero, Progreso, RetroOF, barajar, useRonda,
} from "../../comun/hacer.jsx";
import { CSS_ET } from "../../comun/estrategias.jsx";

const TRIANGULO = [
  { id: "anticipacion", nombre: "Anticipación", img: "binoculares" },
  { id: "apropiacion", nombre: "Apropiación", img: "apreton-manos" },
  { id: "accion", nombre: "Acción", img: "m:caja-herramientas" },
];

export const ITEMS = [
  { id: "figura", tipo: "elige", rotulo: "T1 · Actitudes ante el futuro",
    contexto: "La gerente recuerda las cuatro figuras de Godet con las que empezó el curso.",
    pregunta: "¿Qué figura provoca el cambio que desea?",
    opciones: [
      { id: "a", texto: "El conspirador", retro: "Proactivo: provoca el cambio que desea. Esa es la prospectiva." },
      { id: "b", texto: "El asegurador", retro: "Preactivo: se prepara para lo previsible, no lo provoca." },
      { id: "c", texto: "El bombero", retro: "Reactivo: actúa cuando el problema ya llegó." },
      { id: "d", texto: "El avestruz", retro: "Pasivo: no mira lo que viene." },
    ] },
  { id: "triangulo", tipo: "orden", rotulo: "T1 y T10 · El triángulo de Godet",
    contexto: "El ejercicio 2035 recorre las tres fases del triángulo de Godet. La gerente quiere verlas en el orden en que se recorren.",
    pregunta: "Toca las tres en orden.",
    bien: "Anticipación → apropiación → acción: T10 cierra con la acción." },
  { id: "igo", tipo: "igo", rotulo: "T5 y T10 · Priorizar acciones con IGO",
    contexto: "«Dos sillas jóvenes en la junta» pesa mucho para la apuesta, y Altomira lo decide sola en su asamblea.",
    pregunta: "¿En qué cuadrante del IGO cae esta acción?", va: "exito",
    retros: {
      retos: "Gobernabilidad alta: Altomira lo decide sola. No es un reto.",
      innecesarios: "Importa mucho para la apuesta: no se deja de lado.",
      urgentes: "Importancia alta para la apuesta: no es «menos urgente».",
    },
    bien: "Importancia alta y gobernabilidad alta: elemento de éxito, actuar ya." },
  { id: "morfo", tipo: "numero", rotulo: "T9 · Tabla morfológica",
    contexto: "Una tabla morfológica nueva tiene tres componentes: uno con 2 configuraciones, otro con 3 y otro con 4.",
    pregunta: "¿Cuántos escenarios posibles salen?", pedida: 24,
    tipicos: [
      { resp: "9", retro: "Sumaste 2 + 3 + 4. Las configuraciones se multiplican." },
      { resp: "3", retro: "Esos son los componentes. Cuenta combinaciones: multiplica." },
    ],
    bien: "2 × 3 × 4 = 24: cada configuración se combina con todas." },
  { id: "memo", tipo: "memo", rotulo: "T10 · Multicriterio",
    contexto: "El pasante explica en un memo cómo ordenó las acciones con la política «Apuesta primero».",
    pregunta: "¿Qué renglón está mal?",
    lineas: [
      { id: "l1", texto: "Los criterios fueron costo, impacto y rapidez." },
      { id: "l2", texto: "La política pone 60 % al impacto en la apuesta." },
      { id: "l3", texto: "Promedié las tres notas de cada acción, sin pesos." },
      { id: "l4", texto: "Otra política podría dar otro orden." },
    ], error: "l3",
    retros: { l1: "Bien: los criterios se definen antes.", l2: "Bien: una política es un juego de pesos.", l4: "Bien: cambiar de política puede cambiar el orden." },
    arreglo: "Cada nota se multiplica por su peso (E-ET3)." },
  { id: "sorpresa", tipo: "elige", rotulo: "T2 y T10 · Cierre",
    contexto: "En 2031 llega una sorpresa que nadie vio: una plaga nueva ataca los cafetales de la región.",
    pregunta: "¿Se tira el plan?",
    opciones: [
      { id: "a", texto: "No: se ajusta; lo emergente convive con lo deliberado", retro: "El plan vigía avisa y la estrategia se ajusta sobre la marcha." },
      { id: "b", texto: "Sí: se tira y se empieza de cero", retro: "No hace falta: la apuesta sigue; se ajustan las acciones." },
      { id: "c", texto: "No: se sigue tal cual, sin cambios", retro: "Ignorar la sorpresa es el error E-ET6: el plan se ajusta." },
      { id: "d", texto: "Sí: la prospectiva no sirve con sorpresas", retro: "Para eso está el plan vigía: aprender sobre la marcha." },
    ] },
];

function Ordenar({ onFin, onFallo }) {
  const [hechos, setHechos] = useState([]);
  const [mal, setMal] = useState(null);
  const [fallos, setFallos] = useState(0);
  const fichas = useMemo(() => barajar(TRIANGULO), []);
  function tocar(f) {
    if (hechos.length === 3 || hechos.includes(f.id)) return;
    if (f.id === TRIANGULO[hechos.length].id) {
      const n = [...hechos, f.id]; setHechos(n); setMal(null);
      if (n.length === 3) onFin(fallos === 0);
      return;
    }
    setFallos((x) => x + 1); onFallo?.(f.id);
    setMal({ id: f.id, texto: hechos.length === 0 ? "Primero se mira el futuro: empieza por anticipar." : hechos.length === 1 ? "Antes de actuar, la gente hace suyo el futuro." : "Falta la última." });
  }
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <div className="h06-tri" aria-label={`Triángulo: ${hechos.map((h) => TRIANGULO.find((t) => t.id === h).nombre).join(", ") || "vacío"}`}>
        {TRIANGULO.map((t, k) => (
          <span key={t.id} className="h06-vertice" data-lleno={hechos[k] ? "1" : undefined}>
            <b>{k + 1}</b>{hechos[k] ? <><Img id={TRIANGULO.find((x) => x.id === hechos[k]).img} alto={30} />{TRIANGULO.find((x) => x.id === hechos[k]).nombre}</> : "?"}
          </span>
        ))}
      </div>
      <div className="pr-elige" role="group" aria-label="Las tres fases">
        {fichas.map((f) => (
          <button key={f.id} type="button" className="of-boton" data-opcion={f.id} data-marca={hechos.includes(f.id) ? "bien" : mal?.id === f.id ? "mal" : undefined}
            disabled={hechos.includes(f.id) || hechos.length === 3} onClick={() => tocar(f)}>{f.nombre}</button>
        ))}
      </div>
      <RetroOF estado={mal ? "mal" : hechos.length === 3 ? "bien" : null}>{mal ? mal.texto : hechos.length === 3 ? ITEMS[1].bien : null}</RetroOF>
    </div>
  );
}

function PonIGO({ it, onFin, onFallo }) {
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [puesto, setPuesto] = useState(null);
  function tocar(q) {
    if (puesto || fallos >= 2) return;
    if (q === it.va) { setMarcas({ [q]: "bien" }); setRetro({ estado: "bien", texto: it.bien }); setPuesto(q); onFin(fallos === 0, q); return; }
    const f = fallos + 1; setFallos(f); onFallo?.(q);
    setMarcas({ [q]: "mal" }); setRetro({ estado: "mal", texto: it.retros[q] });
    if (f >= 2) setTimeout(() => { setMarcas({ [it.va]: "bien" }); setRetro({ estado: "bien", texto: it.bien }); setPuesto(it.va); onFin(false, q); }, 1100);
  }
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <PlanoIGO puestos={puesto ? [{ id: "sillas", corto: "Sillas jóvenes", cuad: puesto, ok: fallos === 0 }] : []} marcas={marcas} onTocar={tocar} deshabilitado={!!puesto || fallos >= 2} revela />
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
    </div>
  );
}

export default function H06Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-et-h06-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const ops = useMemo(() => ITEMS.map((it) => (it.opciones ? barajar(it.opciones) : null)), []);
  const [arreglo, setArreglo] = useState(false);
  useEffect(() => setArreglo(false), [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_PH6 + CSS_ET} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "salon-comunal", alto: 84 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mastil-banderas", alto: 84 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Asamblea de cierre del ejercicio 2035 de Altomira. La gerente repasa contigo el camino entero, de mirar el futuro a actuar."
        reto="Resuelve seis retos del curso, del primer tema al último." />
    );
  }
  const it = ITEMS[ronda.paso];
  const fallo = (e) => onFallo?.({ item: it.id, eleccion: e });
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_ET + CSS_H06}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h06-ctx of-cae" key={"x-" + it.id}><Gerente tamano={64} style={{ flex: "none" }} /><p><small>{it.rotulo}</small>{it.contexto}</p></div>
      {it.id === "figura" && (
        <div className="h06-figuras" aria-hidden="true">{Object.values(FIGURAS).map((f) => <span key={f.nombre}><Img id={f.img} alto={40} />{f.nombre.replace("El ", "")}</span>)}</div>
      )}
      <h2 className="of-consigna" key={"c-" + it.id}>{it.pregunta}</h2>
      {it.tipo === "elige" && <Elige key={it.id} opciones={ops[ronda.paso]} correcta="a" etiqueta={it.pregunta} onFallo={fallo} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />}
      {it.tipo === "orden" && <Ordenar key={it.id} onFallo={fallo} onFin={(ok) => ronda.anotar(it.id, ok, "orden")} />}
      {it.tipo === "igo" && <PonIGO key={it.id} it={it} onFallo={fallo} onFin={(ok, q) => ronda.anotar(it.id, ok, q)} />}
      {it.tipo === "numero" && (
        <PreguntaNumero key={it.id} pedida={it.pedida} tipicos={it.tipicos} conFraccion={false} etiqueta={it.pregunta} retroBien={it.bien}
          retroDistinto="Una configuración por componente, todas las combinaciones." onFallo={() => fallo()} onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} />
      )}
      {it.tipo === "memo" && (
        <Documento key={it.id} titulo="Cómo ordené las acciones" autor="Memo del pasante" lineas={it.lineas} error={it.error} retros={it.retros}
          onFallo={fallo} onHallado={(ok) => { setArreglo(true); ronda.anotar(it.id, ok, it.error); }} />
      )}
      {arreglo && it.arreglo && <div className="h06-arreglo of-cae"><Gato tamano={50} animo="feliz" /><p>{it.arreglo}</p></div>}
      {ronda.resuelto && ronda.ultimo && (
        <p className="h06-cierre of-cae">Del futuro elegido a lo que se hace el lunes, vigilando para corregir.</p>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H06 = `
.h06-ctx { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 14px; background: #2a2416; border: 2px solid #F2C14E; }
.h06-ctx p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
.h06-ctx small { display: block; font: 700 10.5px/1.2 "Geist Mono", monospace; color: #F2C14E; text-transform: uppercase; letter-spacing: .04em; }
.h06-figuras { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; }
.h06-figuras span { display: grid; justify-items: center; gap: 2px; padding: 6px 2px; border-radius: 10px; background: #1B1E24; border: 1px solid #3A3F49; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #D7DAE0; text-align: center; }
.h06-tri { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; padding: 10px 6px; border-radius: 16px; background: radial-gradient(120% 90% at 50% 0%, #2a2346 0%, #141822 75%); border: 1px solid #3A3F49; position: relative; }
.h06-vertice { position: relative; display: grid; justify-items: center; align-content: center; gap: 3px; min-height: 92px; margin: 0 4px; border-radius: 12px; border: 2px dashed #5a6272; color: #8E94A0; font: 700 13px/1.2 Geist, Inter, sans-serif; text-align: center; }
.h06-vertice b { font: 800 12px/1 "Geist Mono", monospace; color: #B9A4FF; }
.h06-vertice[data-lleno] { border-style: solid; border-color: #B9A4FF; color: #F4F5F7; background: rgba(185,164,255,.10); animation: ph-entra 360ms cubic-bezier(.3,1.4,.5,1) both; }
.h06-vertice + .h06-vertice::before { content: "→"; position: absolute; left: -12px; top: 50%; transform: translateY(-50%); color: #B9A4FF; font: 800 16px/1 Geist, sans-serif; }
.h06-arreglo { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 2px solid #4FC2B2; }
.h06-arreglo p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
.h06-cierre { margin: 0; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #B9A4FF; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
@media (prefers-reduced-motion: reduce) { .h06-vertice[data-lleno] { animation: none; } }
`;
