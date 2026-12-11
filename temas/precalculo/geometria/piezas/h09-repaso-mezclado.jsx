/*
 * pc-ge-h09 · REPASO MEZCLADO T7, T9–T11 (Gen) — práctica intercalada. Medio, 25 FP.
 *
 * Ingenio: la noche antes de la cumbre, Teo repasa con el coordinador siete cuentas
 * sueltas del montaje: porcentaje y conversión (T7), una recta del costo (T9), el máximo
 * de una parábola (T10) y área, volumen y escala (T11), MEZCLADAS. Cada ítem trae el campo
 * que pide su respuesta (número, medida con unidad o recta), así que el estudiante
 * reconoce el tipo sin que se lo digan; el tema va en una etiqueta pequeña. r5 enlaza T10
 * con G1: con 20 m de borde, el rectángulo de área máxima es el cuadrado de 5 × 5.
 * Errores de los planes: E-G2 (r1), E-G6 (r7), dar la x del vértice en vez del valor (r5,
 * T10), el descuento por el precio final (r2, T7), 1 m² = 100 cm² (r6, T7), m y b al revés
 * (r3, T9), 1 L ≠ 1 dm³ (r4).
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007; M3 de la skill).
 */
import { useState } from "react";
import { PreguntaRecta } from "../../funciones-lineales/piezas/comun/rectas.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_GM, CSS_OF, CSS_PR, Escena, Portada, PreguntaMedida, PreguntaNumero, Progreso, RetroOF, Teo, useRonda } from "./comun/medidas.jsx";

const PI = Math.PI;
export const ITEMS = [
  { id: "r1", tema: "T11 · área", objeto: "mesa-redonda", texto: "La mesa redonda del vestíbulo mide 4 m de diámetro.", pregunta: "¿Cuánto mantel cubre la mesa?", tipo: "medida",
    pedida: 4 * PI, coefPi: 4, unidad: "m²", unidades: ["m", "m²", "m³"], tipicos: [{ valor: 16 * PI, retro: "Usaste el diámetro. r = 4/2 = 2." }, { valor: 4 * PI, unidad: "m", retro: "El número está bien; es área: m²." }], bien: "r = 2; π · 2² = 4π ≈ 12,57 m²." },
  { id: "r2", tema: "T7 · porcentaje", objeto: "bolsa-dinero", texto: "La alfombra cuesta 800 mil pesos y tiene 15 % de descuento.", pregunta: "¿Cuántos miles de pesos se pagan?", tipo: "numero", pedida: 680,
    tipicos: [{ resp: "120", retro: "120 mil es el descuento. Se paga 800 − 120." }, { resp: "785", retro: "15 % no es 15 mil: es 0,15 · 800 = 120." }, { resp: "920", retro: "Es descuento: se resta, no se suma." }], bien: "800 · 0,85 = 680 mil pesos." },
  { id: "r3", tema: "T9 · recta", objeto: "rodillo-pintura", texto: "Instalar alfombra cuesta 50 mil fijos más 30 mil por cada m².", pregunta: "Escribe la recta del costo y según los m², x.", tipo: "recta", m: 30, b: 50, mostrar: "y = 30x + 50",
    tipicos: [{ m: 50, b: 30, retro: "Al revés: 30 es la pendiente y 50 el corte." }, { m: 30, b: 0, retro: "Falta el costo fijo: corta el eje y en 50." }], bien: "m = 30 por m², b = 50 fijos: y = 30x + 50." },
  { id: "r4", tema: "T11 · volumen", objeto: "caja-paquete", texto: "Una caja cúbica mide 3 dm de lado. Dato: 1 dm³ = 1 L.", pregunta: "¿Cuántos litros caben en la caja?", tipo: "medida",
    pedida: 27, unidad: "L", unidades: ["dm", "dm²", "L"], tipicos: [{ valor: 9, retro: "9 dm² es una cara. Lo que cabe es 3³." }, { valor: 2.7, retro: "1 dm³ es justo 1 L: 27 dm³ = 27 L." }, { valor: 54, retro: "54 dm² es todo el forro. Lo que cabe es 3 · 3 · 3." }], bien: "3 · 3 · 3 = 27 dm³ = 27 L." },
  { id: "r5", tema: "T10 · máximo", objeto: "tarima-armando", texto: "Una tarima rectangular con 20 m de borde tiene área A(x) = x(10 − x).", pregunta: "¿Cuál es el área máxima, en m²?", tipo: "numero", pedida: 25,
    tipicos: [{ resp: "5", retro: "5 es la x del vértice; el área es A(5) = 25." }, { resp: "100", retro: "A(x) = 10x − x²: con x = 5, 50 − 25." }, { resp: "20", retro: "20 es el borde. Se pide el área máxima." }], bien: "h = 5: el cuadrado de 5 × 5 cubre 25 m²." },
  { id: "r6", tema: "T7 · conversión", objeto: "cinta-metrica", texto: "El papel de un afiche mide 0,3 m². Dato: 1 m² = 10.000 cm².", pregunta: "¿Cuántos cm² son?", tipo: "numero", pedida: 3000,
    tipicos: [{ resp: "30", retro: "1 m² son 10.000 cm², no 100." }, { resp: "300", retro: "Es 0,3 · 10.000, no · 1.000." }], bien: "0,3 · 10.000 = 3.000 cm²." },
  { id: "r7", tema: "T11 · escala", objeto: "tablero-corcho", texto: "El globo grande tiene el triple del radio del globo pequeño.", pregunta: "¿Cuántas veces más aire guarda el grande?", tipo: "numero", pedida: 27,
    tipicos: [{ resp: "3", retro: "No crece como el radio: (3r)³ = 27r³." }, { resp: "9", retro: "9 = 3² es para el papel. El aire va con r³." }], bien: "(3r)³ = 27r³: 27 veces más aire." },
];

const CSS = `
.h09g-caso { padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h09g-caso p { margin: 0; font: 600 15.5px/1.4 Geist, Inter, sans-serif; }
.h09g-tag { display: inline-block; margin-bottom: 4px; padding: 2px 8px; border-radius: 6px; background: #1c2a5c; color: #F6F1E7; font: 700 11.5px/1.3 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .05em; }
`;

export default function H09RepasoMezclado({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-ge-h09-repaso-mezclado";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const css = CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_GM + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "calendario-pared", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "carpeta-argollas", alto: 74 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La noche antes de la cumbre, Teo repasa siete cuentas sueltas del montaje: porcentajes, rectas, parábolas, áreas y volúmenes, mezcladas."
        reto="Resuelve cada cuenta con su respuesta." />
    );
  }
  const anotar = ({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta);
  const fallo = () => onFallo?.({ item: it.id });

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: it.objeto, alto: 62, abajo: 24 }} alto={118} style={{ justifyContent: "center" }} />
      <div className="h09g-caso of-cae" key={it.id} data-escena>
        <span className="h09g-tag">{it.tema}</span>
        <p>{it.texto} <span style={{ color: "#565C66", fontWeight: 500 }}>(Cifras inventadas.)</span></p>
      </div>
      {!ronda.resuelto && (
        <>
          <h2 className="of-consigna">{it.pregunta}</h2>
          {it.tipo === "numero" && <PreguntaNumero key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} conFraccion={false} etiqueta={it.pregunta} onResuelta={anotar} onFallo={fallo} />}
          {it.tipo === "medida" && <PreguntaMedida key={"q" + it.id} pedida={it.pedida} coefPi={it.coefPi ?? null} unidad={it.unidad} unidades={it.unidades} tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.pregunta} onResuelta={anotar} onFallo={fallo} />}
          {it.tipo === "recta" && <PreguntaRecta key={"q" + it.id} m={it.m} b={it.b} tipicos={it.tipicos} retroBien={it.bien} mostrar={it.mostrar} onResuelta={anotar} onFallo={fallo} />}
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{it.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
