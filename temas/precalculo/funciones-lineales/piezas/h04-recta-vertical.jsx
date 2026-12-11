/*
 * pc-fl-h04 · LA PRUEBA DE LA RECTA VERTICAL (Gen) — L4 gráfica y L8 rectas horizontal y
 * vertical. Fácil, 10 FP.
 *
 * Ingenio: en la pizarra hay una gráfica y una RECTA VERTICAL ámbar que el coordinador
 * arrastra de izquierda a derecha (o mueve con las flechas). Donde la recta toca la
 * gráfica salen los puntos: uno en cian si es una sola salida; dos o más en coral, con
 * «2 salidas», si la entrada da dos. Después decide si la gráfica es de una función. Al
 * responder, la recta salta sola a la x que lo demuestra.
 * Errores del plan: «una circunferencia es función» (v3); probar con una recta horizontal
 * (v6: la horizontal y = 2 SÍ es función); E-L8 en v4 (x = 3 no es función ni tiene
 * pendiente; la toca en infinitos puntos).
 * Progresión: recta → parábola → circunferencia → vertical → parábola acostada → horizontal.
 * Respaldo: manipular la representación (Ainsworth, 2006); la misma idea de L1 (una
 * entrada, una salida) leída en la gráfica: transferencia entre representaciones.
 */
import { useState } from "react";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Pizarra, Portada, Progreso, Teo, barajar, useRonda } from "./comun/rectas.jsx";

const raiz = (v) => (v < 0 ? NaN : Math.sqrt(v));
export const GRAFICAS = [
  { id: "v1", nombre: "y = 2x − 1", curvas: [{ f: (x) => 2 * x - 1 }], cortes: (c) => [2 * c - 1], funcion: true, clave: 1,
    retroSi: "Cada vertical la toca una sola vez: es función.", retroNo: "Muévela: cada vertical toca la recta una sola vez." },
  { id: "v2", nombre: "y = x² − 2", curvas: [{ f: (x) => x * x - 2 }], cortes: (c) => [c * c - 2], funcion: true, clave: 2,
    retroSi: "Curva, pero cada vertical la toca una vez: es función.", retroNo: "Que sea curva no importa: cada x da un solo y." },
  { id: "v3", nombre: "x² + y² = 9", curvas: [{ f: (x) => raiz(9 - x * x) }, { f: (x) => -raiz(9 - x * x) }], cortes: (c) => (Math.abs(c) > 3 ? [] : Math.abs(c) === 3 ? [0] : [raiz(9 - c * c), -raiz(9 - c * c)]), funcion: false, clave: 0,
    retroSi: "Pon la vertical en x = 0: toca en y = 3 y en y = −3.", retroNo: "La vertical en x = 0 la toca dos veces: x = 0 da dos salidas." },
  { id: "v4", nombre: "x = 3", rectas: [{ vertical: 3, color: "s" }], cortes: (c) => (c === 3 ? "todos" : []), funcion: false, clave: 3,
    retroSi: "En x = 3 hay infinitas salidas: no es función ni tiene pendiente.", retroNo: "x = 3 da infinitas salidas; su pendiente no está definida." },
  { id: "v5", nombre: "x = y² − 2", curvas: [{ f: (x) => raiz(x + 2) }, { f: (x) => -raiz(x + 2) }], cortes: (c) => (c < -2 ? [] : c === -2 ? [0] : [raiz(c + 2), -raiz(c + 2)]), funcion: false, clave: 2,
    retroSi: "En x = 2 toca y = 2 y y = −2: dos salidas.", retroNo: "La entrada x = 2 da y = 2 y y = −2." },
  { id: "v6", nombre: "y = 2", rectas: [{ m: 0, b: 2, color: "s" }], cortes: () => [2], funcion: true, clave: -2,
    retroSi: "Toda x da y = 2: una sola salida. Pendiente 0.", retroNo: "La prueba es con verticales: cada una la toca una vez." },
];

const CSS = `
.h04-dos .pr-elige { grid-template-columns: 1fr 1fr; }
.h04-dos .pr-elige button { text-align: center; min-height: 60px; }
.h04-dos .pr-elige [role="status"], .h04-dos .pr-elige .of-retro { grid-column: 1 / -1; }
.h04-ec { position: absolute; top: 12px; right: 12px; padding: 3px 9px; border-radius: 8px; background: #F6F1E7; color: #1c2a5c; font: 700 15px/1.2 "Geist Mono", monospace; }
.h04-ayuda { margin: 2px 8px 4px; font: 600 13px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; text-align: center; }
`;

export default function H04RectaVertical({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h04-recta-vertical";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(GRAFICAS.length, terminar);
  const g = GRAFICAS[ronda.paso];
  const [c, setC] = useState(-4);
  const [orden, setOrden] = useState(() => barajar(["si", "no"]));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "papel-milimetrado", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "regla-madera", alto: 60 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="En una gráfica, cada x es una entrada. Si una recta vertical toca la gráfica dos veces, esa entrada da dos salidas."
        reto="Arrastra la vertical y decide: ¿es función?" />
    );
  }
  const crudos = g.cortes(c);
  const todos = crudos === "todos";
  const cortes = todos ? crudos : crudos.filter((y) => Number.isFinite(y) && Math.abs(y) <= 4);
  const puntos = todos ? [] : cortes.filter(Number.isFinite).map((y, k) => ({ id: `p${k}`, x: c, y: Math.round(y * 100) / 100, color: cortes.length > 1 ? "#F28B6A" : "e", etiqueta: k === 0 && cortes.length > 1 ? "2 salidas" : undefined }));
  function seguir() { setC(-4); setOrden(barajar(["si", "no"])); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={GRAFICAS.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Gráfica {ronda.paso + 1} de {GRAFICAS.length}</p>
      <div style={{ position: "relative" }} key={g.id} className="of-cae">
        <Pizarra x={[-4, 4]} y={[-4, 4]} igual titulo={`Gráfica de ${g.nombre} con una recta vertical en x = ${c}`}
          curvas={g.curvas ?? []} rectas={[...(g.rectas ?? []), { vertical: c, color: "k", guion: true, ancho: 2.5 }]}
          puntos={[...puntos, { id: "sonda", x: c, y: -4, color: "k", nombre: "recta vertical" }]} arrastrables={ronda.resuelto ? [] : ["sonda"]}
          onMover={(_, p) => setC(p.x)}>
          <p className="h04-ayuda" aria-live="polite">
            {todos ? `x = ${c}: la vertical cae encima. Infinitas salidas.` : cortes.length === 0 ? `x = ${c}: no la toca en esta vista.` : cortes.length === 1 ? `x = ${c}: una salida.` : `x = ${c}: dos salidas.`}
          </p>
        </Pizarra>
        <span className="h04-ec">{g.nombre}</span>
      </div>
      {!ronda.resuelto && <h2 className="of-consigna">¿Es la gráfica de una función?</h2>}
      <div className="h04-dos">
        <Elige key={g.id} etiqueta="¿Es función?" correcta={g.funcion ? "si" : "no"} onFallo={() => onFallo?.({ item: g.id })}
          onResuelta={({ ok, eleccion }) => { setC(g.clave); ronda.anotar(g.id, ok, eleccion); }}
          opciones={orden.map((o) => ({ id: o, texto: o === "si" ? "Sí es función" : "No es función", retro: o === "si" ? g.retroSi : g.retroNo }))} />
      </div>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
