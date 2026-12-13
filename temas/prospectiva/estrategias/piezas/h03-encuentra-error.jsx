/*
 * pro-et-h03 · ENCUENTRA EL ERROR (Gen) — ET2 (E-ET2). Medio, 25 FP.
 *
 * Ingenio: el pasante dibujó tres árboles de pertinencia para Altomira y en cada uno hay UNA cosa
 * mal puesta. El analista la toca; el nudo se tacha y el gato dice a qué nivel se muda (o por qué
 * sobra el nexo). Gancho visual: el nexo «⇄» entre dos medios, un puente que no debería existir.
 * Progresión: una acción subida a objetivos (lo más visible, E-ET2) → un objetivo bajado a acciones
 * (parece una acción por el verbo, pero es un resultado que se quiere lograr) → un nexo entre dos
 * nudos del mismo nivel (el error fino de la definición de Godet).
 * Respaldo: encontrar el error en ejemplos resueltos (Große y Renkl, 2007; M2 de la skill); retro
 * específica por nudo (Shute, 2008).
 * Fidelidad: plan T10 ET2 y su «qué confunde» (mezclar niveles; conectar nudos del mismo nivel);
 * Godet, ficha 12 (sin nexos entre nudos de un mismo nivel).
 * Palabras: contexto 24, reto 8, pregunta 6; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Escena, Gato, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, useRonda } from "../../comun/hacer.jsx";
import { ArbolP, CSS_ET } from "../../comun/estrategias.jsx";

const AP = { id: "apuesta", nivel: "finalidad", texto: "Apuesta 2035: marca propia y relevo", corto: "la apuesta" };

export const ARBOLES = [
  { id: "subida", titulo: "Árbol 1 del pasante · marca propia", error: "tostadora",
    nudos: [AP,
      { id: "marca", nivel: "objetivo", texto: "Vender con marca propia", corto: "Marca", padre: "apuesta" },
      { id: "tostadora", nivel: "objetivo", texto: "Comprar una tostadora", corto: "Tostadora", padre: "apuesta" },
      { id: "tostar", nivel: "medio", texto: "Tostar y empacar en casa", corto: "Tostar", padre: "marca" },
      { id: "clientes", nivel: "medio", texto: "Abrir clientes en ciudades", corto: "Clientes", padre: "marca" },
      { id: "curso", nivel: "accion", texto: "Curso de tostión", corto: "Curso", padre: "tostar" },
      { id: "feria", nivel: "accion", texto: "Feria de café especial", corto: "Feria", padre: "clientes" }],
    retros: { apuesta: "Bien: la apuesta va arriba, como finalidad.", marca: "Bien: es lo que se quiere lograr; objetivo.", tostar: "Bien: es un medio para la marca propia.", clientes: "Bien: medio que sirve a la marca propia.", curso: "Bien: acción concreta bajo «tostar».", feria: "Bien: acción concreta bajo «clientes»." },
    arreglo: "Comprar una tostadora es una acción: baja al nivel 4, bajo «tostar»." },
  { id: "bajada", titulo: "Árbol 2 del pasante · relevo", error: "quedan",
    nudos: [AP,
      { id: "relevo", nivel: "objetivo", texto: "Lograr el relevo generacional", corto: "Relevo", padre: "apuesta" },
      { id: "formar", nivel: "medio", texto: "Formar a los jóvenes en el oficio", corto: "Formar", padre: "relevo" },
      { id: "voz", nivel: "medio", texto: "Dar voz a los jóvenes", corto: "Dar voz", padre: "relevo" },
      { id: "escuela", nivel: "accion", texto: "Escuela de catación", corto: "Escuela", padre: "formar" },
      { id: "quedan", nivel: "accion", texto: "Que los jóvenes se queden en el campo", corto: "Se quedan", padre: "voz" }],
    retros: { apuesta: "Bien: la finalidad arriba.", relevo: "Bien: objetivo que sale de la apuesta.", formar: "Bien: medio para el relevo.", voz: "Bien: medio para el relevo.", escuela: "Bien: acción concreta bajo «formar»." },
    arreglo: "«Que se queden» es un resultado que se quiere lograr: sube a objetivos." },
  { id: "nexo", titulo: "Árbol 3 del pasante · relevo", error: "nexo",
    nexo: { id: "nexo", entre: ["formar", "voz"] },
    nudos: [AP,
      { id: "relevo", nivel: "objetivo", texto: "Lograr el relevo generacional", corto: "Relevo", padre: "apuesta" },
      { id: "formar", nivel: "medio", texto: "Formar a los jóvenes en el oficio", corto: "Formar", padre: "relevo" },
      { id: "voz", nivel: "medio", texto: "Dar voz a los jóvenes", corto: "Dar voz", padre: "relevo" },
      { id: "escuela", nivel: "accion", texto: "Escuela de catación", corto: "Escuela", padre: "formar" },
      { id: "sillas", nivel: "accion", texto: "Dos sillas jóvenes en la junta", corto: "Sillas", padre: "voz" }],
    retros: { apuesta: "Bien: la finalidad arriba.", relevo: "Bien: objetivo bajo la apuesta.", formar: "Bien: el nudo está en su nivel. Mira lo que lo une.", voz: "Bien: el nudo está en su nivel. Mira lo que lo une.", escuela: "Bien: acción bajo «formar».", sillas: "Bien: acción bajo «dar voz»." },
    arreglo: "Sin nexos en un mismo nivel: cada medio cuelga solo del relevo." },
];

export default function H03EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-et-h03-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ARBOLES.length, terminar);
  const [estado, setEstado] = useState({ paso: -1, marcas: {}, fallos: 0, retro: null });
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_ET} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-organigrama", alto: 70 }} mascota={<Pasante tamano={150} style={{ flex: "none", margin: "0 -2px" }} />} der={{ id: "marcador", alto: 60 }} alto={200} />}
        papel={PAPEL_PF}
        contexto="El pasante dibujó tres árboles de pertinencia para Altomira. En cada árbol hay una sola cosa puesta donde no va."
        reto="Toca lo que está mal en cada árbol." />
    );
  }
  const a = ARBOLES[ronda.paso];
  const st = estado.paso === ronda.paso ? estado : { paso: ronda.paso, marcas: {}, fallos: 0, retro: null };
  function tocar(n) {
    if (ronda.resuelto || st.fallos >= 2) return;
    if (n === a.error) {
      setEstado({ ...st, marcas: { ...st.marcas, [n]: "error" }, retro: null }); ronda.anotar(a.id, st.fallos === 0, n); return;
    }
    const f = st.fallos + 1; onFallo?.({ item: a.id, eleccion: n });
    const sig = { ...st, fallos: f, marcas: { ...st.marcas, [n]: "mal" }, retro: { estado: "mal", texto: a.retros[n] ?? "Eso está bien puesto. Busca otra cosa." } };
    setEstado(sig);
    if (f >= 2) setTimeout(() => { setEstado({ ...sig, marcas: { ...sig.marcas, [a.error]: "error" }, retro: null }); ronda.anotar(a.id, false, n); }, 1100);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_ET + CSS_H03}</style>
      <Progreso total={ARBOLES.length} resultados={ronda.resultados} />
      <p className="h03-titulo" key={"t-" + a.id}><Pasante tamano={46} /><span><small>Borrador</small>{a.titulo}</span></p>
      <h2 className="of-consigna">¿Qué está puesto donde no va?</h2>
      <ArbolP key={a.id} nudos={a.nudos} nexo={a.nexo ?? null} onNudo={tocar} marcasNudo={st.marcas} deshabilitado={ronda.resuelto || st.fallos >= 2} />
      <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
      {ronda.resuelto && (
        <div className="h03-arreglo of-cae" data-arreglo><Gato tamano={54} animo="feliz" /><p><small>El arreglo</small>{a.arreglo}</p></div>
      )}
      {ronda.resuelto && ronda.ultimo && <p className="h03-cierre of-cae">Cada nudo en su nivel y colgado de un solo padre.</p>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H03 = `
.h03-titulo { margin: 0; display: flex; align-items: center; gap: 8px; font: 700 15px/1.25 Geist, Inter, sans-serif; color: #F4F5F7; }
.h03-titulo small { display: block; font: 700 10.5px/1.2 "Geist Mono", monospace; color: #B6BBC5; text-transform: uppercase; }
.h03-arreglo { display: flex; align-items: center; gap: 8px; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 2px solid #4FC2B2; }
.h03-arreglo p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
.h03-arreglo small { display: block; font: 700 10.5px/1.2 "Geist Mono", monospace; color: #4FC2B2; text-transform: uppercase; }
.h03-cierre { margin: 0; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #B9A4FF; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
