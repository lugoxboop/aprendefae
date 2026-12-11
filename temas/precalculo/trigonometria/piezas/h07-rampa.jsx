/*
 * pc-tr-h07 · ¿CUMPLE LA RAMPA? (Gen) — R6 aplicaciones. Difícil, 50 FP (por etapas: 3).
 *
 * Ingenio: la sede de la cumbre tiene una norma (inventada, y se dice): ninguna rampa puede
 * pasar de 6° de inclinación. Teo trae dos rampas y, al final, el asta de las banderas. Cada
 * caso son CUATRO microdecisiones, el procedimiento del plan R6 sin texto de por medio:
 * 1) tocar en el dibujo dónde va el ángulo (el error del plan: el vértice equivocado),
 * 2) elegir la razón, 3) calcular, 4) decidir y responder en palabras («cumple / no
 * cumple», «alcanza / no alcanza»). Al acertar el ángulo, el arco rosa aparece en su
 * vértice; al elegir la razón, sus dos lados se engrosan; al decidir, la escena responde
 * (Teo contento o la rampa marcada en coral, con ✓/✗ en el texto).
 * Casos: r1 sube 0,5 m en 6 m de piso → tan⁻¹ → 4,76° (cumple); r2 tabla de 4 m que sube
 * 0,6 m → sen⁻¹ → 8,63° (no cumple: el error de tomar la tabla como piso da 8,53° con tan,
 * que igual no cumple, por eso la retro de la razón lo atrapa antes); a3 el asta: a 15 m,
 * elevación 30° → 15 · tan 30° ≈ 8,66 m (la cuerda de 9 m alcanza).
 * Respaldo: microdesafíos encadenados que separan plantear de calcular (carga cognitiva,
 * Sweller, 1988); la respuesta en palabras del plan R6; problemas en contexto (Kapur, 2014).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Elige, Escena, Ilustrado, Lamina, Portada, PreguntaValor, Progreso, RetroOF, Teo, Triangulo, atanG, barajar, fmt, tan, useRonda } from "./comun/triangulos.jsx";

const LADOS = { sen: ["op", "hip"], cos: ["ad", "hip"], tan: ["op", "ad"] };
const MODO = "Así sale con la calculadora en radianes. Ponla en grados (DEG).";
export const CASOS = [
  { id: "r1", obj: "rampa-metalica", que: "Rampa de la entrada: sube 0,5 m en 6 m de piso", alfa: atanG(0.5 / 6), dibujo: 22, rot: { op: "0,5 m", ad: "6 m" },
    vertice: "A", verticeMal: "Ahí está entre la rampa y la pared. La inclinación se mide desde el piso.", verticeBien: "Sí: la inclinación está entre la rampa y el piso.",
    razon: "tan", razones: { tan: "Sí: tienes el opuesto (0,5) y el adyacente (6).", sen: "El seno usa la hipotenusa, y no la tienes.", cos: "El coseno usa la hipotenusa, y no la tienes." },
    pregunta: "¿Cuánto mide la inclinación θ?", pedida: atanG(0.5 / 6), unidad: "°",
    tipicos: [{ valor: Math.atan(0.5 / 6), retro: MODO }, { valor: 0.5 / 6, retro: "0,083 es tan θ. Falta la inversa: tan⁻¹." }, { valor: atanG(6 / 0.5), retro: "Ese es el ángulo de arriba: el opuesto (0,5) va arriba." }],
    cuenta: "\\theta = \\tan^{-1}\\!\\left(\\tfrac{0{,}5}{6}\\right) \\approx 4{,}76^\\circ", resultado: "θ ≈ 4,76°",
    decide: "¿La rampa cumple la norma de 6°?", correcta: "si", opciones: { si: ["Sí, cumple", "4,76° es menos que 6°: la rampa cumple."], no: ["No cumple", "4,76° no pasa de 6°: sí cumple."] }, fin: "Cumple: 4,76° < 6°." },
  { id: "r2", obj: "tarima-armando", que: "Rampa del escenario: tabla de 4 m que sube 0,6 m", alfa: 8.63, dibujo: 22, rot: { op: "0,6 m", hip: "4 m" },
    vertice: "A", verticeMal: "Ahí está arriba, junto a la tarima. La inclinación se mide desde el piso.", verticeBien: "Sí: entre la tabla y el piso.",
    razon: "sen", razones: { sen: "Sí: tienes el opuesto (0,6) y la hipotenusa, la tabla (4).", tan: "La tabla de 4 m es la hipotenusa, no el piso. tan no la usa.", cos: "El coseno usa el adyacente, el piso, y no lo tienes." },
    pregunta: "¿Cuánto mide la inclinación θ?", pedida: Math.asin(0.15) * (180 / Math.PI), unidad: "°",
    tipicos: [{ valor: Math.asin(0.15), retro: MODO }, { valor: 0.15, retro: "0,15 es sen θ. Falta la inversa: sen⁻¹." }, { valor: atanG(0.15), retro: "Con tan tomaste la tabla como piso. Es sen⁻¹(0,6/4)." }],
    cuenta: "\\theta = \\operatorname{sen}^{-1}\\!\\left(\\tfrac{0{,}6}{4}\\right) \\approx 8{,}63^\\circ", resultado: "θ ≈ 8,63°",
    decide: "¿La rampa cumple la norma de 6°?", correcta: "no", opciones: { si: ["Sí, cumple", "8,63° pasa de 6°: es demasiado empinada."], no: ["No cumple", "8,63° > 6°: hay que alargarla."] }, fin: "No cumple: 8,63° > 6°." },
  { id: "a3", obj: "mastil-banderas", que: "Asta de las banderas: a 15 m de su base, Teo ve la punta a 30°", alfa: 30, dibujo: 30, rot: { ad: "15 m", op: "?" }, angulo: "30°",
    vertice: "A", verticeMal: "Ahí está la punta del asta. Teo mira desde el piso, a 15 m.", verticeBien: "Sí: el ángulo de elevación está donde mira Teo.",
    razon: "tan", razones: { tan: "Sí: tienes el adyacente (15) y buscas el opuesto, la altura.", sen: "El seno usa la hipotenusa, y no la tienes ni la buscas.", cos: "El coseno no usa la altura, que es lo que buscas." },
    pregunta: "¿Cuánto mide el asta?", pedida: 15 * tan(30), unidad: "m",
    tipicos: [{ valor: 15 * Math.tan(30), retro: MODO }, { valor: 15 / tan(30), retro: "Al revés: altura = 15 · tan 30°." }, { valor: 7.5, retro: "15 · 0,5 usa el seno. Aquí va la tangente." }],
    cuenta: "h = 15 \\cdot \\tan 30^\\circ \\approx 15 \\cdot 0{,}577 \\approx 8{,}66\\ \\text{m}", resultado: "h ≈ 8,66 m",
    decide: "La cuerda de la bandera mide 9 m. ¿Alcanza la punta?", correcta: "si", opciones: { si: ["Sí, alcanza", "9 m > 8,66 m: la cuerda llega."], no: ["No alcanza", "8,66 m es menos que 9 m: sí alcanza."] }, fin: "Alcanza: 9 m > 8,66 m." },
];

export default function H07Rampa({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h07-rampa";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CASOS.length, terminar);
  const [etapa, setEtapa] = useState("vertice");
  const [marcasV, setMarcasV] = useState({});
  const [retroV, setRetroV] = useState(null);
  const [fallo, setFallo] = useState(false);
  const [valor, setValor] = useState(null);
  const [orden, setOrden] = useState(() => barajar(["sen", "cos", "tan"]));
  const css = CSS_EA + CSS_PR + CSS_FL + CSS_GM + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "rampa-metalica", alto: 66 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mastil-banderas", alto: 120 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La sede tiene una norma (inventada): ninguna rampa pasa de 6° de inclinación. Teo trae dos rampas y el asta de las banderas."
        reto="Revisa cada caso y responde si cumple." />
    );
  }
  const c = CASOS[ronda.paso];
  const marcar = (paso) => { setFallo(true); onFallo?.({ item: c.id, paso }); };
  function tocarV(v) {
    if (etapa !== "vertice") return;
    if (v === c.vertice) { setMarcasV({}); setRetroV({ estado: "bien", texto: c.verticeBien }); setTimeout(() => setEtapa("razon"), 600); return; }
    marcar("vertice"); setMarcasV({ [v]: "mal" }); setRetroV({ estado: "mal", texto: c.verticeMal });
  }
  function seguir() { setEtapa("vertice"); setMarcasV({}); setRetroV(null); setFallo(false); setValor(null); setOrden(barajar(["sen", "cos", "tan"])); ronda.seguir(); }
  const visto = etapa !== "vertice";
  const conRazon = ["valor", "decide"].includes(etapa) || ronda.resuelto;
  const rot = { ...c.rot };
  if (valor && c.unidad === "m") rot.op = c.resultado.replace("h ≈ ", "");
  const angulo = valor && c.unidad === "°" ? c.resultado.replace("θ ≈ ", "") : c.angulo ?? "θ";
  const noCumple = ronda.resuelto && c.correcta === "no";
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={CASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={ronda.resuelto ? (noCumple ? "triste" : "feliz") : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="tr-ficha of-cae" key={c.id} data-escena>
          <p className="of-rotulo">Caso {ronda.paso + 1} de {CASOS.length}</p>
          <p>{c.que}</p>
        </div>
        <Ilustrado id={c.obj} alto={c.obj === "mastil-banderas" ? 84 : 50} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22, maxWidth: 66, height: "auto" }} key={"o" + c.id} />
      </Escena>
      <Lamina key={"l" + c.id} etiqueta={c.que} rotulo={ronda.resuelto ? (noCumple ? "✗ " + c.fin : "✓ " + c.fin) : visto ? "El ángulo, en su lugar" : "Dibujo del caso"}>
        <div className="tr-lamina" style={{ maxWidth: 300, margin: "0 auto" }}>
          <Triangulo alfa={Math.max(c.alfa, c.dibujo)} en={visto ? "A" : null} tam={230} rotulos={rot} rotuloAngulo={angulo}
            resalta={conRazon ? LADOS[c.razon] : []} marcas={noCumple ? { hip: "mal" } : {}} tocarVertice={etapa === "vertice" ? tocarV : null} marcasVertice={marcasV} etiqueta={c.que} />
        </div>
        {c.alfa < c.dibujo && <p className="gm-pie">Dibujo más empinado que la realidad, para que se vea.</p>}
        {valor && <div className="tr-cuenta of-cae"><Formula tex={c.cuenta} /></div>}
      </Lamina>
      {etapa === "vertice" && <h2 className="of-consigna">{c.angulo ? "Toca dónde está el ángulo de elevación." : "Toca dónde va el ángulo de inclinación."}</h2>}
      {etapa === "vertice" && <RetroOF estado={retroV?.estado}>{retroV?.texto}</RetroOF>}
      {etapa === "razon" && (
        <>
          <h2 className="of-consigna">¿Qué razón usas?</h2>
          <div className="tr-elige tr-elige--3">
            <Elige key={"r" + c.id} etiqueta="La razón" correcta={c.razon} opciones={orden.map((r) => ({ id: r, texto: r, retro: c.razones[r] }))}
              onFallo={() => marcar("razon")} onResuelta={() => setTimeout(() => setEtapa("valor"), 700)} />
          </div>
        </>
      )}
      {etapa === "valor" && (
        <>
          <h2 className="of-consigna">{c.pregunta}</h2>
          <PreguntaValor key={"v" + c.id} pedida={c.pedida} mostrar={fmt(c.pedida)} unidad={c.unidad} unidades={["m", "°"]} tipicos={c.tipicos} retroBien={c.resultado}
            pistas={{ unidad: c.unidad === "°" ? "El número está bien. Es un ángulo: va en °." : "El número está bien. Es una altura: va en m." }}
            etiqueta={c.pregunta} placeholder="p. ej. 4,76" onFallo={() => marcar("valor")}
            onResuelta={() => { setValor(true); setTimeout(() => setEtapa("decide"), 900); }} />
        </>
      )}
      {etapa === "decide" && (
        <>
          <h2 className="of-consigna">{c.decide}</h2>
          <div className="tr-elige">
            <Elige key={"d" + c.id} etiqueta={c.decide} correcta={c.correcta} opciones={Object.entries(c.opciones).map(([k, [t, r]]) => ({ id: k, texto: t, retro: r }))}
              onFallo={() => marcar("decide")} onResuelta={({ ok, eleccion }) => ronda.anotar(c.id, ok && !fallo, eleccion)} />
          </div>
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
