/*
 * c1-der-h01 · TASA PROMEDIO DE LA ENCUESTA (Gen) — V1 tasa de cambio promedio. Fácil, 10 FP.
 *
 * Ingenio: la pizarra muestra la encuesta B(t) con DOS puntos marcados (dos meses). El analista
 * escribe la tasa de cambio promedio y toca su unidad. Al acertar se dibuja el ESCALÓN de la
 * pendiente: la carrera (meses, cian, horizontal) y la subida (puntos, violeta, vertical), y la
 * SECANTE a guiones une los dos puntos. Lo que escribió es exactamente subida ÷ carrera.
 * Errores del plan (V1): restar en desorden (p1, p2: −6, −2), olvidar dividir (12, 8, −9),
 * dividir al revés (1/6, 1/2); perder la unidad (fichas «%», «meses», «meses por punto»).
 * Progresión: sube rápido → sube lento → baja (tasa negativa) → sube y baja (promedio 0).
 * Respaldo: práctica de recuperación con retro específica por error; doble codificación
 * (número + escalón dibujado), principio multimedia de Mayer; la unidad se elige, no se adivina.
 * Fidelidad (Stewart §2.7): tasa promedio = [f(b) − f(a)]/(b − a), pendiente de la secante.
 * Cifras distintas de las de V1 (A(t) = 40 + 8t − t², del mes 1 al b).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { B, BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Escena, Ilustrado, PAPEL, Pizarra, Portada, PreguntaTasa, Progreso, Teo, n, useRonda } from "./comun-hacer.jsx";

const UNIDADES = [{ id: "ppm", texto: "puntos por mes" }, { id: "pct", texto: "%" }, { id: "mes", texto: "meses" }, { id: "mpp", texto: "meses por punto" }];
const MALAS_U = {
  pct: "% es la aprobación misma. La tasa dice cuánto cambia por cada mes.",
  mes: "Meses es la entrada. La tasa es salida (puntos) por cada mes.",
  mpp: "Al revés: los puntos van arriba y los meses abajo.",
};

export const ITEMS = [
  { id: "p1", a: 1, b: 3, ilustrado: "urna-vidrio", dato: "Arranque de la campaña: del mes 1 al mes 3.",
    tipicos: [{ valor: 12, retro: "12 es lo que subió. Falta dividir entre los 2 meses." }, { valor: 1 / 6, tol: 0.02, retro: "Dividiste al revés: meses entre puntos. Arriba van los puntos." }, { valor: -6, retro: "Restaste en desorden: primero B(3), después B(1)." }],
    bien: "Subió 12 puntos en 2 meses: 6 puntos por mes, en promedio." },
  { id: "p2", a: 2, b: 6, ilustrado: "calendario-pared", dato: "Ahora un tramo más largo: del mes 2 al mes 6.",
    tipicos: [{ valor: 8, retro: "8 es la subida total. Divídela entre los 4 meses." }, { valor: 0.5, tol: 0.02, retro: "Al revés: 4 meses entre 8 puntos. Arriba van los puntos." }, { valor: -2, retro: "Restaste en desorden: B(6) − B(2), el final primero." }],
    bien: "8 puntos en 4 meses: 2 por mes. Sube, pero más lento." },
  { id: "p3", a: 5, b: 8, ilustrado: "megafono", dato: "Después del pico: del mes 5 al mes 8.",
    tipicos: [{ valor: 3, retro: "Bajó: B(8) − B(5) = −9. El signo dice que baja." }, { valor: -9, retro: "−9 es lo que bajó. Falta dividir entre los 3 meses." }, { valor: -1 / 3, tol: 0.02, retro: "Al revés: los puntos van arriba y los meses abajo." }],
    bien: "Bajó 9 puntos en 3 meses: −3 puntos por mes. Negativa: baja." },
  { id: "p4", a: 3, b: 7, ilustrado: "pancarta", dato: "Teo pide el tramo del mes 3 al mes 7.",
    tipicos: [{ valor: 4, retro: "4 son los meses. Arriba va lo que cambió la aprobación." }, { valor: 51, retro: "51 es B(3) y también B(7). Réstalos." }],
    bien: "Subió y bajó: B(7) = B(3). En promedio, 0 por mes. Secante plana." },
];

export default function H01TasaPromedio({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-der-h01-tasa-promedio";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "urna-vidrio", alto: 96 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calendario-pared", alto: 88 }} alto={216} />}
        papel={PAPEL}
        contexto="Llega una encuesta nueva: la aprobación B(t), en %, mes a mes (cifras de ejemplo). Teo quiere saber qué tan rápido cambió en cada tramo."
        reto="Calcula la tasa de cambio promedio, con su unidad." />
    );
  }

  const ya = B(it.a); const yb = B(it.b);
  const m = (yb - ya) / (it.b - it.a);
  const pts = [[it.a, ya], [it.b, yb]];
  /* El escalón va siempre por debajo de la curva: carrera al nivel bajo, subida en el punto alto. */
  const bajo = Math.min(ya, yb); const alto = Math.max(ya, yb); const xv = yb >= ya ? it.b : it.a;
  const segmentos = listo ? [
    { x1: it.a, y1: bajo, x2: it.b, y2: bajo, color: "e", ancho: 3, rotulo: `${it.b - it.a} meses`, dy: 18 },
    { x1: xv, y1: bajo, x2: xv, y2: alto, color: "s", ancho: 3, rotulo: yb === ya ? "" : `${yb > ya ? "+" : "−"}${Math.abs(yb - ya)} puntos`, dx: yb >= ya ? 44 : -46, dy: 4 },
    { x1: it.a - 1, y1: ya - m, x2: it.b + 1, y2: yb + m, color: "#C9CDD4", ancho: 2.5, guion: true },
  ] : [];
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Tramo {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
      </div>
      <Pizarra x={[0, 9]} y={[20, 60]} marcas={1} marcasY={10} alto={250} rotuloX="t (meses)" rotuloY="B (%)"
        titulo={`Encuesta B(t) = 30 + 10t − t². Puntos: B(${it.a}) = ${ya} y B(${it.b}) = ${yb}. ${listo ? it.bien : ""}`}
        curvas={[{ f: B, color: "s", ancho: 3.5, desde: 0, hasta: 9 }]}
        segmentos={segmentos}
        puntos={pts.map(([x, y], k) => ({ id: "q" + k, x, y, color: "k", etiqueta: `B(${x}) = ${y}`, dx: k === 0 ? (x <= 2 ? -16 : -90) : (x >= 6 ? (yb < ya ? -40 : -84) : 8), dy: k === 1 && yb < ya ? 46 : -14 }))}
        leyenda={listo ? [{ texto: "carrera (meses)", color: "#4FC9E0" }, { texto: "subida (puntos)", color: "#B9A4FF" }, { texto: "secante", color: "#C9CDD4", guion: true }] : null} />
      <div className="eo-formula" aria-label="Fórmula de la tasa promedio">
        <Formula tex={listo ? `\\dfrac{B(${it.b}) - B(${it.a})}{${it.b} - ${it.a}} = \\dfrac{${n(yb - ya)}}{${it.b - it.a}} = ${n(m)}` : `\\dfrac{B(${it.b}) - B(${it.a})}{${it.b} - ${it.a}} = \\;?`} />
        <small>la pendiente de la secante</small>
      </div>
      {!listo && <h2 className="of-consigna">Escribe la tasa de cambio promedio y su unidad.</h2>}
      <PreguntaTasa key={it.id + "q"} pedida={m} tol={0.01} mostrar={n(m)} unidades={UNIDADES} unidad="ppm" malasUnidades={MALAS_U}
        tipicos={it.tipicos} retroBien={it.bien} etiqueta="La tasa promedio"
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
