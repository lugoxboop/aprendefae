/*
 * pc-fc-h09 · ¿A QUÉ PRECIO VENDER LAS MEMORIAS? (Gen) — C9 optimizar. Difícil, 50 FP.
 *
 * Ingenio: el hilo del plan §1 y del video de Jane. La oficina vende las memorias de la
 * cumbre: a precio p (miles), se venden 200 − 4p. El coordinador va en cinco pasos:
 * (1) cuántas se venden a 10 mil, (2) cuánto ingresa a ese precio, (3) a qué PRECIO el
 * ingreso es máximo, (4) cuál es ese INGRESO máximo y (5) qué le dice al comité, en
 * palabras. La pizarra crece con él: el punto (10, 1600), luego la parábola I(p) =
 * p(200 − 4p), luego el vértice (25, 2500). Tras el paso 4 se abre un deslizador de precio:
 * el estudiante mueve p y ve, en el mostrador, cuántas memorias salen y cuánto entra; el
 * punto recorre la curva y sube hasta 25 y luego baja (subir el precio vende menos).
 * Errores del plan: E-C8 responder con el ingreso cuando se pide el precio y al revés (m3,
 * m4, m5); no decir qué significa (m5 se elige la frase para el comité).
 * Respaldo: microdesafíos encadenados en un contexto (carga cognitiva); simulador para
 * explorar la relación precio–ingreso después de calcularla (Mayer, interactividad); el
 * cierre en palabras es autoexplicación (Chi, 1994).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { Deslizador } from "../../../calculo-1/comun/base.jsx";
import { BotonSeguir, CF, CSS_DG, CSS_EA, CSS_FC, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Ilustrado, Pizarra, Portada, PreguntaNumero, Progreso, RetroOF, Teo, barajar, useRonda } from "./comun/parabolas.jsx";

const ventas = (p) => 200 - 4 * p;
const ingreso = (p) => p * ventas(p);
const mil = (v) => Math.round(v).toLocaleString("es-CO");

export const PASOS = [
  { id: "m1", tipo: "numero", pregunta: "A 10 mil, ¿cuántas memorias se venden?", pedida: 160,
    tipicos: [{ resp: "196", retro: "Es 200 − 4 · 10: se restan 40." }, { resp: "1960", retro: "Primero 4 · 10 = 40; luego 200 − 40." }], bien: "200 − 4 · 10 = 160 memorias." },
  { id: "m2", tipo: "numero", pregunta: "A 10 mil, ¿cuánto ingresa, en miles?", pedida: 1600,
    tipicos: [{ resp: "160", retro: "Esas son las ventas; ingreso = precio · ventas." }, { resp: "2000", retro: "Se venden 160, no 200: 10 · 160." }], bien: "I(10) = 10 · 160 = 1600 mil." },
  { id: "m3", tipo: "numero", pregunta: "¿A qué precio el ingreso es máximo?", pedida: 25,
    tipicos: [{ resp: "-25", retro: "I(p) = −4p² + 200p: −200/(2 · (−4)) = 25." }, { resp: "50", retro: "A 50 no se vende nada: el máximo está en la mitad." }, { resp: "2500", retro: "Ese es el ingreso; se pide el precio (E-C8)." }],
    bien: "I(p) = −4p² + 200p: p = −200/(−8) = 25 mil." },
  { id: "m4", tipo: "numero", pregunta: "¿Cuál es ese ingreso máximo, en miles?", pedida: 2500,
    tipicos: [{ resp: "25", retro: "25 es el precio; el ingreso es I(25) (E-C8)." }, { resp: "100", retro: "100 son las memorias a 25 mil; por 25." }],
    bien: "I(25) = 25 · 100 = 2500 mil: 2,5 millones." },
  { id: "m5", tipo: "elige", pregunta: "¿Qué le dices al comité?", correcta: "bien",
    opciones: [
      { id: "bien", texto: "Vender a 25 mil: salen 100 y entran 2,5 millones.", retro: "Eso: precio 25 mil, ingreso máximo 2 500 mil." },
      { id: "caro", texto: "Vender a 50 mil: a más precio, más ingreso.", retro: "A 50 mil se venden 200 − 200 = 0: ingreso 0." },
      { id: "ec8", texto: "Vender a 2 500 mil, que es el máximo.", retro: "2 500 mil es el ingreso, no el precio (E-C8)." },
      { id: "barato", texto: "Vender a 10 mil: salen más memorias.", retro: "Salen 160, pero entran 1,6 millones: menos que 2,5." },
    ], bien: "Precio 25 mil; ingreso máximo 2,5 millones." },
];

const CSS = `
.h09-mostrador { display: grid; grid-template-columns: auto 1fr 1fr; gap: 6px 10px; align-items: center; padding: 8px 10px; margin-top: 8px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h09-mostrador b { display: block; font: 600 11.5px/1.2 "Geist Mono", monospace; letter-spacing: .05em; text-transform: uppercase; color: #565C66; }
.h09-mostrador span { font: 800 20px/1.1 "Geist Mono", monospace; }
.h09-pila { display: flex; flex-wrap: wrap; gap: 2px; margin-top: 4px; }
.h09-pila i { width: 7px; height: 10px; border-radius: 1px; background: #4FC9E0; box-shadow: inset 0 -2px 0 #1a6f83; }
.h09-desliza { margin-top: 8px; padding: 6px 8px; border-radius: 12px; background: #151a26; border: 1px solid #3A3F49; }
.h09-elige .pr-elige button { font-size: 15px; text-align: left; }
`;

export default function H09PrecioMemorias({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fc-h09-precio-memorias";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const p = PASOS[ronda.paso];
  const [ops] = useState(() => Object.fromEntries(PASOS.filter((q) => q.opciones).map((q) => [q.id, barajar(q.opciones)])));
  const [precio, setPrecio] = useState(10);
  const hecho = (k) => ronda.paso > k || (ronda.paso === k && ronda.resuelto);
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_FC + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "expositor-postales", alto: 100 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "caja-paquete", alto: 66 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La oficina vende las memorias de la cumbre. Si el precio es p mil pesos, se venden 200 − 4p memorias: subir el precio vende menos."
        reto="Encuentra el precio que deja el mayor ingreso." />
    );
  }
  const libre = hecho(3);
  const pv = libre ? precio : 10;
  const puntos = [
    ...(hecho(1) && !libre ? [{ id: "a10", x: 10, y: 1600, color: "e", etiqueta: "(10, 1600)", dx: 8, dy: 16 }] : []),
    ...(hecho(3) ? [{ id: "v", x: 25, y: 2500, color: "k", etiqueta: "(25, 2500)", dx: 10, dy: 24 }] : []),
    ...(libre ? [{ id: "tu", x: precio, y: ingreso(precio), color: "#6F86FF", etiqueta: precio === 25 ? undefined : `p = ${precio}`, dx: 8, dy: 18 }] : []),
  ];
  const anotar = ({ ok, respuesta, eleccion }) => ronda.anotar(p.id, ok, respuesta ?? eleccion);

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <div className="fc-tarjeta" data-escena>
        <Teo tamano={60} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <p>A precio <b>p</b> (miles) se venden <b>200 − 4p</b> memorias (cifras inventadas).{hecho(1) && <> Ingreso: <Formula tex={`I(p) = p(200 - 4p)`} /></>}</p>
      </div>
      <Pizarra x={[0, 52]} y={[0, 2800]} marcas={5} marcasY={500} margenIzq={44} alto={220} rotuloX="p (miles)" rotuloY="I (miles)" rotulosCada={2}
        titulo={hecho(1) ? "Ingreso según el precio: sube hasta p = 25 y luego baja" : "Pizarra del ingreso: aún vacía"}
        curvas={hecho(1) ? [{ f: ingreso, color: "s", desde: 0, hasta: 50 }] : []}
        segmentos={hecho(3) ? [{ x1: 25, y1: 0, x2: 25, y2: 2500, color: CF.h, guion: true, ancho: 2 }] : []} puntos={puntos} />
      <div className="h09-mostrador" aria-live="polite" data-mostrador>
        <Ilustrado id="caja-paquete" alto={46} />
        <div><b>A {pv} mil se venden</b><span>{hecho(0) ? Math.max(0, ventas(pv)) : "?"}</span>
          <div className="h09-pila" aria-hidden="true">{Array.from({ length: hecho(0) ? Math.round(Math.max(0, ventas(pv)) / 10) : 0 }, (_, k) => <i key={k} />)}</div></div>
        <div><b>Ingreso</b><span style={{ color: "#5a3fc4" }}>{hecho(1) || libre ? `${mil(ingreso(pv))} mil` : "?"}</span></div>
      </div>
      {libre && (
        <div className="h09-desliza c1">
          <Deslizador etiqueta="Mueve el precio p (miles)" valor={precio} min={0} max={50} paso={1} onCambio={setPrecio} formato={(x) => `${x} mil`} color="#6F86FF" />
        </div>
      )}
      <p className="of-rotulo" style={{ margin: "8px 2px 0" }}>Paso {ronda.paso + 1} de {PASOS.length}</p>
      <h2 className="of-consigna" key={"h" + p.id}>{p.pregunta}</h2>
      {p.tipo === "numero" && !ronda.resuelto && (
        <PreguntaNumero key={p.id} pedida={p.pedida} tipicos={p.tipicos} retroBien={p.bien} conFraccion={false} etiqueta={p.pregunta} onResuelta={anotar} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {p.tipo === "elige" && (
        <div className="h09-elige"><Elige key={p.id} etiqueta={p.pregunta} correcta={p.correcta} opciones={ops[p.id]} onResuelta={anotar} onFallo={() => onFallo?.({ item: p.id })} /></div>
      )}
      {ronda.resuelto && p.tipo !== "elige" && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
