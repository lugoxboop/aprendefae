/*
 * pc-fl-h14 · PROBLEMA TIPO SABER PRO (Gen) — L16 elegir el camino. Difícil, 50 FP.
 *
 * Ingenio: cinco problemas mezclados de la cumbre, como en la prueba Saber Pro. Paso 1: el
 * coordinador ELIGE el camino (evaluar la función, punto-pendiente, sustitución o
 * eliminación); cada camino equivocado tiene su porqué. Paso 2: escribe la respuesta con el
 * campo que pide el problema (número, recta o par) y la pizarra la dibuja.
 * Mezcla intercalada a propósito: el tipo no se repite dos veces seguidas.
 * Errores del plan: usar siempre el mismo método aunque otro sea más corto (k1: ya están
 * despejadas, k2: los coeficientes de y ya se cancelan); perpendicular con −m (k5).
 * Respaldo: práctica intercalada que obliga a elegir la estrategia (Rohrer y Taylor, 2007);
 * diagrama de decisión como andamio (plan L16, como F9 del piloto).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Pizarra, Portada, PreguntaNumero, PreguntaPar, PreguntaRecta, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun/rectas.jsx";

const CAMINOS = [
  { id: "evaluar", texto: "Evaluar: reemplazar x en la regla" },
  { id: "pp", texto: "Punto-pendiente: tengo m y un punto" },
  { id: "sust", texto: "Sustitución o igualación: ya hay una despejada" },
  { id: "elim", texto: "Eliminación: hay coeficientes opuestos" },
];
/* Por qué el camino elegido no es el corto, según el tipo de problema. */
function retroCamino(elegido, k) {
  const sistema = elegido === "sust" || elegido === "elim";
  if (k.tipo !== "par" && sistema) return "No hay dos ecuaciones a la vez: no es un sistema.";
  if (k.tipo === "par" && !sistema) return "Hay dos condiciones a la vez: es un sistema.";
  if (elegido === "sust") return "Ninguna está despejada, y los coeficientes de y ya son opuestos.";
  if (elegido === "elim") return "Las dos ya tienen y despejada: igualar es más corto.";
  if (elegido === "evaluar") return "No hay regla dada: hay que armar la recta con m y un punto.";
  return "La regla ya está dada: no se pide una recta, se reemplaza t.";
}
export const PROBLEMAS = [
  { id: "k1", objeto: "salon-comunal", contexto: "El salón cobra y = 3x + 50 y el patrocinio cubre y = 5x + 10 (x invitados, miles). ¿Dónde se igualan?", camino: "sust", tipo: "par", x: 20, y: 110,
    tipicos: [{ x: 20, y: 20, retro: "y es dinero: 3(20) + 50 = 110." }], bien: "3x + 50 = 5x + 10 → x = 20; y = 110.", rectas: [{ m: 3, b: 50, color: "e" }, { m: 5, b: 10, color: "s", guion: true }], vista: { x: [0, 30], y: [0, 180], marcas: 5, marcasY: 30 } },
  { id: "k3", objeto: "tranvia", contexto: "La tarifa del tranvía sube 4 por km y con 3 km marca 20. ¿Cuál es la recta de la tarifa?", camino: "pp", tipo: "recta", m: 4, b: 8, mostrar: "y = 4x + 8",
    tipicos: [{ m: 4, b: 20, retro: "Con 3 km marca 20, no con 0: y − 20 = 4(x − 3)." }, { m: 3, retro: "La pendiente es lo que sube por km: 4." }], bien: "y − 20 = 4(x − 3) → y = 4x + 8.", vista: { x: [0, 6], y: [0, 36], marcas: 1, marcasY: 6 } },
  { id: "k2", objeto: "sobre-boleto", contexto: "Pasajes de bus x y de tren y (cientos de miles): 2x + 3y = 12 y 4x − 3y = 6. ¿Cuánto vale cada uno?", camino: "elim", tipo: "par", x: 3, y: 2,
    tipicos: [{ x: 2, y: 3, retro: "Al revés: primero x, luego y." }], bien: "Sumando: 6x = 18, x = 3; 3y = 6, y = 2.", rectas: [{ m: -2 / 3, b: 4, color: "e" }, { m: 4 / 3, b: -2, color: "s", guion: true }], vista: { x: [-1, 6], y: [-3, 5], marcas: 1, marcasY: 1 } },
  { id: "k4", objeto: "bolsa-dinero", contexto: "El fondo de viaje queda en S(t) = 500 − 40t (miles) tras t semanas. ¿Cuánto queda en la semana 6?", camino: "evaluar", tipo: "numero", pedida: 260,
    tipicos: [{ resp: "2760", retro: "Es 500 − 40 · 6, no (500 − 40) · 6." }, { resp: "740", retro: "Se resta: 500 − 240 = 260." }], bien: "S(6) = 500 − 40(6) = 260 mil.", rectas: [{ m: -40, b: 500, color: "s" }], vista: { x: [0, 12], y: [0, 540], marcas: 2, marcasY: 100 }, punto: [6, 260] },
  { id: "k5", objeto: "plano-planta", contexto: "Una ruta debe ser perpendicular al muro y = −3x + 1 y pasar por la puerta (3, 2). ¿Cuál es su recta?", camino: "pp", tipo: "recta", m: 1 / 3, b: 1, mostrar: "y = x/3 + 1",
    tipicos: [{ m: 3, retro: "Recíproca y signo opuesto de −3: m = 1/3." }, { m: -1 / 3, retro: "Falta cambiar el signo: de −3 a +1/3." }], bien: "m = 1/3; 2 = 1/3 · 3 + b, b = 1: y = x/3 + 1.", rectas: [{ m: -3, b: 1, color: "e" }], vista: { x: [-3, 6], y: [-3, 6], marcas: 1, marcasY: 1 }, punto: [3, 2] },
];

const CSS = `
.h14-caso { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h14-caso p { margin: 0; font: 600 15px/1.4 Geist, Inter, sans-serif; }
.h14-caminos .pr-elige button { font-size: 15px; }
`;

export default function H14SaberPro({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h14-saber-pro";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PROBLEMAS.length, terminar);
  const k = PROBLEMAS[ronda.paso];
  const [camino, setCamino] = useState(false);
  const [limpio, setLimpio] = useState(true);
  const [orden, setOrden] = useState(() => barajar(CAMINOS));
  const [suya, setSuya] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "fajo-formularios", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 70 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Cinco problemas mezclados, como en la prueba Saber Pro. Antes de calcular, elige el camino más corto: evaluar, punto-pendiente, sustitución o eliminación."
        reto="Elige el camino y resuelve." />
    );
  }
  function seguir() { setCamino(false); setLimpio(true); setOrden(barajar(CAMINOS)); setSuya(null); ronda.seguir(); }
  const anotar = ({ ok, respuesta }) => ronda.anotar(k.id, ok && limpio, respuesta);
  const v = k.vista;
  const rectas = [
    ...(k.rectas ?? []),
    ...(k.tipo === "recta" && suya && !suya.ok && !ronda.resuelto ? [{ m: suya.m, b: suya.b, color: "#F28B6A", guion: true }] : []),
    ...(k.tipo === "recta" && ronda.resuelto ? [{ m: k.m, b: k.b, color: "s", guion: !!k.rectas }] : []),
  ];
  const puntos = [
    ...(k.punto && (k.tipo !== "numero" || ronda.resuelto) ? [{ id: "p", x: k.punto[0], y: k.punto[1], color: "k", etiqueta: `(${k.punto[0]}, ${k.punto[1]})`, dx: 8, dy: -10 }] : []),
    ...(k.tipo === "par" && ronda.resuelto ? [{ id: "c", x: k.x, y: k.y, color: "k", etiqueta: `(${k.x}, ${k.y})`, dx: 10, dy: -10 }] : []),
  ];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={PROBLEMAS.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Problema {ronda.paso + 1} de {PROBLEMAS.length} <span style={{ textTransform: "none", letterSpacing: 0 }}>(cifras inventadas)</span></p>
      <Escena mascota={<Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: k.objeto, alto: 62, abajo: 24 }} alto={118} style={{ justifyContent: "center" }} />
      <div className="h14-caso of-cae" key={k.id} data-escena><p>{k.contexto}</p></div>
      {camino && (
        <div style={{ marginTop: 8 }}>
          <Pizarra x={v.x} y={v.y} marcas={v.marcas} marcasY={v.marcasY} margenIzq={v.y[1] >= 100 ? 36 : undefined} alto={220} titulo="Gráfica del problema" rectas={rectas} puntos={puntos} />
        </div>
      )}
      {!camino && (
        <>
          <h2 className="of-consigna">¿Qué camino es el más corto?</h2>
          <div className="h14-caminos">
            <Elige key={"c" + k.id} etiqueta="El camino" correcta={k.camino} onFallo={() => { setLimpio(false); onFallo?.({ item: k.id }); }}
              onResuelta={({ ok }) => { if (!ok) setLimpio(false); setTimeout(() => setCamino(true), 700); }}
              opciones={orden.map((c) => ({ id: c.id, texto: c.texto, retro: c.id === k.camino ? "Ese es el camino corto." : retroCamino(c.id, k) }))} />
          </div>
        </>
      )}
      {camino && !ronda.resuelto && (
        <>
          <RetroOF estado="bien">{`Camino: ${CAMINOS.find((c) => c.id === k.camino).texto.split(":")[0]}. Ahora resuelve.`}</RetroOF>
          <h2 className="of-consigna">{k.tipo === "par" ? "Escribe el par (x, y)." : k.tipo === "recta" ? "Escribe la ecuación de la recta." : "Escribe el valor."}</h2>
          {k.tipo === "par" && <PreguntaPar key={"q" + k.id} x={k.x} y={k.y} tipicos={k.tipicos} retroBien={k.bien} onResuelta={anotar} onFallo={() => onFallo?.({ item: k.id })} />}
          {k.tipo === "recta" && <PreguntaRecta key={"q" + k.id} m={k.m} b={k.b} tipicos={k.tipicos} retroBien={k.bien} mostrar={k.mostrar} onIntento={setSuya} onResuelta={anotar} onFallo={() => onFallo?.({ item: k.id })} />}
          {k.tipo === "numero" && <PreguntaNumero key={"q" + k.id} pedida={k.pedida} tipicos={k.tipicos} retroBien={k.bien} conFraccion={false} etiqueta="El valor" onResuelta={anotar} onFallo={() => onFallo?.({ item: k.id })} />}
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{k.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
