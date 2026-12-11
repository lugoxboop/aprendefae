/*
 * pc-ge-h01 · ¿ÁREA O PERÍMETRO? (Gen) — G1 área y perímetro. Fácil, 10 FP.
 *
 * Ingenio: la delegación arregla el salón de la cumbre y Teo trae seis encargos de compra
 * (alfombra, cinta, pintura, reja, papel, listón). Por cada uno, el coordinador decide si
 * se compra por lo que CUBRE (área, m²) o por el BORDE (perímetro, m). Al decidir, la
 * figura del encargo lo muestra: o se llena de cuadritos de 1 × 1 que se cuentan, o una
 * cinta cian recorre el borde; y queda la cuenta con su unidad. Cierra un «predice y
 * revela» del plan (problema antes): dos salones con el MISMO borde de 20 m, ¿cuál
 * necesita más alfombra? Se llenan los dos y se ve que 5 × 5 cubre 25 y 9 × 1 solo 9.
 * Errores del plan: sumar lados para el área; creer que a más perímetro, más área (s7).
 * Respaldo: problema antes de la explicación (Kapur, 2014); la cuenta enlazada con los
 * cuadritos que se ven (Ainsworth, 2006). La confusión área-perímetro está documentada en
 * Chappell y Thompson (1999).
 */
import { useState } from "react";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, Elige, Escena, FiguraCirc, FiguraRect, Ilustrado, Lamina, Portada, Progreso, Teo, barajar, useRonda } from "./comun/medidas.jsx";

const AREA = "area"; const PER = "perimetro";
export const ENCARGOS = [
  { id: "s1", obj: "patio-cuadricula", que: "Alfombra para cubrir todo el piso del salón", fig: { tipo: "rect", b: 8, h: 5 }, es: AREA,
    retro: { [AREA]: "Cubre el piso: cuentas cuadritos de 1 m². Área.", [PER]: "La alfombra tapa el piso entero, no solo el borde." },
    cuenta: "Área = 8 · 5 = 40 m²: caben 40 cuadritos." },
  { id: "s2", obj: "mesa-redonda", que: "Cinta dorada para el borde de la mesa redonda", fig: { tipo: "circ", r: 1 }, es: PER,
    retro: { [PER]: "La cinta va solo por el borde: perímetro, en m.", [AREA]: "La cinta no cubre la mesa; solo la rodea." },
    cuenta: "El borde del círculo se mide en metros (m), no en m²." },
  { id: "s3", obj: "rodillo-pintura", que: "Pintura para la pared del fondo, de 6 × 3 m", fig: { tipo: "rect", b: 6, h: 3 }, es: AREA,
    retro: { [AREA]: "La pintura cubre la pared: área, en m².", [PER]: "Se pinta toda la pared, no solo su contorno." },
    cuenta: "Área = 6 · 3 = 18 m²; sumar 6 + 3 no cuenta cuadritos." },
  { id: "s4", obj: "reja-obra", que: "Reja para cerrar el patio de 10 × 4 m", fig: { tipo: "rect", b: 10, h: 4 }, es: PER,
    retro: { [PER]: "La reja rodea el patio: perímetro, en m.", [AREA]: "La reja no cubre el patio; va por el borde." },
    cuenta: "Perímetro = 10 + 4 + 10 + 4 = 28 m de reja." },
  { id: "s5", obj: "papel-kraft", que: "Papel para forrar la mesa de inscripción, de 2 × 1 m", fig: { tipo: "rect", b: 2, h: 1 }, es: AREA,
    retro: { [AREA]: "Forrar es cubrir la superficie: área, en m².", [PER]: "El papel tapa toda la mesa, no su orilla." },
    cuenta: "Área = 2 · 1 = 2 m² de papel." },
  { id: "s6", obj: "tablero-corcho", que: "Listón de madera para enmarcar el tablero de 3 × 2 m", fig: { tipo: "rect", b: 3, h: 2 }, es: PER,
    retro: { [PER]: "El marco va alrededor: perímetro, en m.", [AREA]: "El listón no tapa el corcho: solo lo rodea." },
    cuenta: "Perímetro = 3 + 2 + 3 + 2 = 10 m de listón." },
];
const BANDEJAS = [
  { id: AREA, texto: "Área · lo que cubre (m²)" },
  { id: PER, texto: "Perímetro · el borde (m)" },
];
export const FINAL = {
  id: "s7", que: "Dos salones tienen el mismo borde: 20 m. ¿Cuál necesita más alfombra?",
  opciones: [
    { id: "a", texto: "El de 9 × 1 m", retro: "9 × 1 cubre solo 9 m². Mismo borde, menos piso." },
    { id: "b", texto: "El de 5 × 5 m", retro: "5 × 5 = 25 m² contra 9 m²: el cuadrado cubre más." },
    { id: "c", texto: "Igual: tienen el mismo borde", retro: "Mismo perímetro no es misma área: 9 m² contra 25 m²." },
  ],
  correcta: "b",
};
const TOTAL = ENCARGOS.length + 1;

const CSS = `
.h01g-encargo { flex: 1; min-width: 0; margin-bottom: 16px; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h01g-encargo p { margin: 0; font: 700 16px/1.35 Geist, Inter, sans-serif; }
.h01g-encargo .of-rotulo { color: #565C66; font-weight: 600; margin-bottom: 2px; }
.h01g-bandejas .pr-elige { grid-template-columns: 1fr 1fr; }
.h01g-bandejas .pr-elige button { font-size: 15px; min-height: 64px; text-align: center; }
.h01g-bandejas .pr-elige > [role="status"] { grid-column: 1 / -1; }
.h01g-dos { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h01g-dos .gm-lamina { padding: 6px 4px 4px; }
.h01g-dos .gm-pie { text-align: center; font-size: 13px; }
`;

function Figura({ fig, hecho, es }) {
  if (fig.tipo === "circ") return <FiguraCirc r={fig.r} medida="r" borde={hecho && es === PER} area={hecho && es === AREA} />;
  return <FiguraRect b={fig.b} h={fig.h} cuadritos={hecho && es === AREA} borde={hecho && es === PER} />;
}

export default function H01AreaOPerimetro({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-ge-h01-area-o-perimetro";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TOTAL, terminar);
  const [orden, setOrden] = useState(() => barajar(BANDEJAS));
  const [opsFinal] = useState(() => barajar(FINAL.opciones.slice(0, 2)).concat(FINAL.opciones[2]));
  const css = CSS_EA + CSS_PR + CSS_GM + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "patio-cuadricula", alto: 70 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "cinta-metrica", alto: 64 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La delegación arregla el salón de la cumbre. Unas compras se piden por lo que cubren; otras, por el borde."
        reto="Decide si cada encargo pide área o perímetro." />
    );
  }
  const hecho = ronda.resuelto;
  const esFinal = ronda.paso === ENCARGOS.length;
  function seguir() { setOrden(barajar(BANDEJAS)); ronda.seguir(); }

  if (esFinal) {
    return (
      <div className="of" data-pieza={id}>
        <style>{CSS_OF}{css}</style>
        <Progreso total={TOTAL} resultados={ronda.resultados} />
        <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start" }}>
          <div className="h01g-encargo of-cae" data-escena>
            <p className="of-rotulo">Último encargo · predice</p>
            <p>Los dos salones miden 20 m de borde.</p>
          </div>
        </Escena>
        <div className="h01g-dos">
          <Lamina etiqueta="Salón de 9 por 1 metros" pie={hecho ? "9 · 1 = 9 m²" : "9 × 1 m"}><FiguraRect b={9} h={1} cuadritos={hecho} rotulos={false} alto={150} /></Lamina>
          <Lamina etiqueta="Salón de 5 por 5 metros" pie={hecho ? "5 · 5 = 25 m²" : "5 × 5 m"}><FiguraRect b={5} h={5} cuadritos={hecho} rotulos={false} alto={150} /></Lamina>
        </div>
        <h2 className="of-consigna">¿Cuál necesita más alfombra?</h2>
        <Elige key="final" etiqueta="El salón" correcta={FINAL.correcta} opciones={opsFinal}
          onResuelta={({ ok, eleccion }) => ronda.anotar(FINAL.id, ok, eleccion)} onFallo={() => onFallo?.({ item: FINAL.id })} />
        <BotonSeguir ronda={ronda} />
      </div>
    );
  }

  const e = ENCARGOS[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={TOTAL} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={118} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="h01g-encargo of-cae" key={e.id} data-escena>
          <p className="of-rotulo">Encargo {ronda.paso + 1} de {ENCARGOS.length}</p>
          <p>{e.que}</p>
        </div>
        <Ilustrado id={e.obj} alto={62} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22, maxWidth: 84, height: "auto" }} key={"o" + e.id} />
      </Escena>
      <Lamina key={"l" + e.id} etiqueta={e.que} rotulo={hecho ? (e.es === AREA ? "Se cuentan cuadritos de 1 m²" : "Se recorre el borde") : "El plano del encargo"} pie={hecho ? e.cuenta : null}>
        <Figura fig={e.fig} hecho={hecho} es={e.es} />
      </Lamina>
      <h2 className="of-consigna">¿Área o perímetro?</h2>
      <div className="h01g-bandejas">
        <Elige key={"b" + e.id} etiqueta="Área o perímetro" correcta={e.es} opciones={orden.map((b) => ({ ...b, retro: e.retro[b.id] }))}
          onResuelta={({ ok, eleccion }) => ronda.anotar(e.id, ok, eleccion)} onFallo={() => onFallo?.({ item: e.id })} />
      </div>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
