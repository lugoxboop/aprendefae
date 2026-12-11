/*
 * pc-tr-h11 · PROBLEMA TIPO SABER PRO (Gen) — R10 elegir el camino. Difícil, 50 FP.
 *
 * Ingenio: el último día de la cumbre Teo trae cinco problemas de la sede, MEZCLADOS a
 * propósito (plan R10: práctica intercalada). Cada uno son dos decisiones: 1) elegir el
 * camino (Pitágoras, una razón o una inversa) según qué se tiene y qué se busca, con el
 * diagrama de decisión del plan como retro; 2) escribir el resultado con su unidad.
 * Al elegir el camino, el triángulo marca lo que entra (los lados se engrosan; si es una
 * inversa, el ángulo se vuelve «?»). Casos: el rodeo de la delegación entre dos ciudades
 * (Pitágoras, km), la carpa vista desde el mirador con ángulo de depresión (razón), el
 * cable de la antena (inversa), la escalera (Pitágoras para un cateto), la rampa larga
 * (razón). Cifras inventadas, y se dice.
 * Errores del plan: usar una razón cuando bastaba Pitágoras (k1, k4); Pitágoras con un
 * ángulo en juego (k2, k5); la razón sin inversa al buscar un ángulo (k3); E-R5 (k2, k3).
 * Respaldo: práctica intercalada para aprender a ELEGIR el método (Rohrer y Taylor, 2007);
 * problema tipo Saber Pro en contexto, respuesta en palabras (plan R6–R10).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Elige, Escena, Ilustrado, Lamina, Portada, PreguntaValor, Progreso, RetroOF, Teo, Triangulo, atanG, barajar, fmt, sen, tan, useRonda } from "./comun/triangulos.jsx";

const MODO = "Así sale con la calculadora en radianes. Ponla en grados (DEG).";
const CAMINOS = { pit: "Pitágoras", razon: "Una razón: sen, cos o tan", inversa: "Una inversa: sen⁻¹, cos⁻¹ o tan⁻¹" };
const R = {
  pitSinAng: { pit: "Sí: dos lados y buscas el tercero; no hay ángulo.", razon: "No hay ningún ángulo: con dos lados basta Pitágoras.", inversa: "No buscas un ángulo; con dos lados sale el tercero." },
  razonLado: { razon: "Sí: un ángulo y un lado dan otro lado.", pit: "Pitágoras necesita dos lados; aquí tienes un ángulo y un lado.", inversa: "La inversa da un ángulo, y buscas un lado." },
  invAng: { inversa: "Sí: buscas un ángulo con dos lados.", pit: "Pitágoras da un lado, no un ángulo.", razon: "La razón da un número; para el ángulo falta la inversa." },
};
export const PROBLEMAS = [
  { id: "k1", obj: "mapa-plegable", que: "La delegación fue 60 km al este y luego 80 km al norte.", pregunta: "¿Qué distancia hay en línea recta?", alfa: atanG(80 / 60), rot: { ad: "60 km", op: "80 km", hip: "?" }, en: null,
    camino: "pit", retros: R.pitSinAng, resalta: ["op", "ad", "hip"], pedida: 100, unidad: "km",
    tipicos: [{ valor: 140, retro: "Ese es el rodeo, 60 + 80. En línea recta es la hipotenusa." }, { valor: 10000, retro: "Eso es c². Falta la raíz." }],
    cuenta: "\\sqrt{60^2 + 80^2} = \\sqrt{10\\,000} = 100\\ \\text{km}", bien: "En línea recta, 100 km: 40 km menos que el rodeo." },
  { id: "k2", obj: "mirador", que: "Desde un mirador de 30 m, Teo ve la carpa 20° por debajo de la horizontal (depresión).", pregunta: "¿A qué distancia horizontal está la carpa?", alfa: 20, rot: { op: "30 m", ad: "?" }, angulo: "20°", en: "A",
    camino: "razon", retros: R.razonLado, resalta: ["op", "ad"], pedida: 30 / tan(20), unidad: "m",
    tipicos: [{ valor: 30 * tan(20), retro: "Al revés: ady = 30 / tan 20°." }, { valor: 30 / Math.tan(20), retro: MODO }, { valor: 30 / sen(20), retro: "Eso es la línea de vista, la hipotenusa." }],
    cuenta: "\\text{ady} = \\dfrac{30}{\\tan 20^\\circ} \\approx \\dfrac{30}{0{,}364} \\approx 82{,}42\\ \\text{m}", bien: "La carpa está a unos 82,42 m del pie del mirador.",
    nota: "La depresión desde arriba mide lo mismo que la elevación desde la carpa." },
  { id: "k3", obj: "torre-radio", que: "El cable de la antena sube 12 m y se ancla a 5 m de su base.", pregunta: "¿Qué ángulo forma el cable con el piso?", alfa: atanG(12 / 5), rot: { op: "12 m", ad: "5 m" }, angulo: "θ = ?", en: "A",
    camino: "inversa", retros: R.invAng, resalta: ["op", "ad"], pedida: atanG(12 / 5), unidad: "°",
    tipicos: [{ valor: Math.atan(12 / 5), retro: MODO }, { valor: 2.4, retro: "2,4 es tan θ. Falta la inversa." }, { valor: atanG(5 / 12), retro: "Ese es el ángulo de arriba: el opuesto (12) va arriba." }],
    cuenta: "\\theta = \\tan^{-1}\\!\\left(\\tfrac{12}{5}\\right) \\approx 67{,}38^\\circ", bien: "El cable forma unos 67,38° con el piso." },
  { id: "k4", obj: "escalera", que: "Una escalera de 6,5 m tiene la base a 2,5 m de la pared.", pregunta: "¿A qué altura llega?", alfa: atanG(6 / 2.5), rot: { hip: "6,5 m", ad: "2,5 m", op: "?" }, en: null,
    camino: "pit", retros: R.pitSinAng, resalta: ["op", "ad", "hip"], pedida: 6, unidad: "m",
    tipicos: [{ valor: Math.sqrt(6.5 ** 2 + 2.5 ** 2), retro: "La escalera es la hipotenusa: se resta, b² = c² − a²." }, { valor: 4, retro: "Restaste sin cuadrados: es √(6,5² − 2,5²)." }, { valor: 36, retro: "Eso es b². Falta la raíz." }],
    cuenta: "\\sqrt{6{,}5^2 - 2{,}5^2} = \\sqrt{42{,}25 - 6{,}25} = \\sqrt{36} = 6\\ \\text{m}", bien: "La escalera llega a 6 m." },
  { id: "k5", obj: "rampa-metalica", que: "La rampa de carga mide 10 m y forma 8° con el piso.", pregunta: "¿Cuánto sube la rampa?", alfa: 8, dibujo: 20, rot: { hip: "10 m", op: "?" }, angulo: "8°", en: "A",
    camino: "razon", retros: R.razonLado, resalta: ["op", "hip"], pedida: 10 * sen(8), unidad: "m",
    tipicos: [{ valor: 10 * Math.sin(8), retro: MODO }, { valor: 10 * tan(8), retro: "La rampa es la hipotenusa: va seno, no tangente." }, { valor: 10 * Math.cos(8 * Math.PI / 180), retro: "Eso es el piso que cubre, el adyacente." }],
    cuenta: "\\text{op} = 10 \\cdot \\operatorname{sen} 8^\\circ \\approx 10 \\cdot 0{,}139 \\approx 1{,}39\\ \\text{m}", bien: "La rampa sube unos 1,39 m." },
];

export default function H11SaberPro({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h11-saber-pro";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PROBLEMAS.length, terminar);
  const [camino, setCamino] = useState(null);
  const [fallo, setFallo] = useState(false);
  const [orden, setOrden] = useState(() => barajar(Object.keys(CAMINOS)));
  const css = CSS_EA + CSS_PR + CSS_FL + CSS_GM + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mapa-plegable", alto: 70 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mirador", alto: 110 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Último día de la cumbre: Teo trae cinco problemas de la sede, mezclados. Cada uno pide un camino distinto (cifras inventadas)."
        reto="Elige el camino y resuelve cada problema." />
    );
  }
  const p = PROBLEMAS[ronda.paso];
  const hecho = ronda.resuelto;
  function seguir() { setCamino(null); setFallo(false); setOrden(barajar(Object.keys(CAMINOS))); ronda.seguir(); }
  const rot = { ...p.rot };
  if (hecho) {
    const v = `${fmt(p.pedida)} ${p.unidad}`;
    if (p.unidad === "°") rot.ang = `${fmt(p.pedida)}°`;
    else for (const k of ["op", "ad", "hip"]) if (rot[k] === "?") rot[k] = v;
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PROBLEMAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={120} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="tr-ficha of-cae" key={p.id} data-escena>
          <p className="of-rotulo">Problema {ronda.paso + 1} de {PROBLEMAS.length}</p>
          <p style={{ fontSize: 14.5 }}>{p.que}</p>
        </div>
        <Ilustrado id={p.obj} alto={58} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22, maxWidth: 62, height: "auto" }} key={"o" + p.id} />
      </Escena>
      <Lamina key={"l" + p.id} etiqueta={p.que} rotulo={camino ? CAMINOS[camino] : "Lo que tienes y lo que buscas (?)"}>
        <div className="tr-lamina" style={{ maxWidth: 290, margin: "0 auto" }}>
          <Triangulo alfa={Math.max(p.alfa, p.dibujo ?? 0)} en={p.en} tam={220} rotulos={rot} rotuloAngulo={rot.ang ?? p.angulo ?? "θ"} colores={p.en ? "roles" : "pitagoras"} resalta={camino ? p.resalta : []} etiqueta={p.que} />
        </div>
        {p.dibujo && <p className="gm-pie">Dibujo más empinado que la realidad, para que se vea.</p>}
        {hecho && <div className="tr-cuenta of-cae"><Formula tex={p.cuenta} /></div>}
      </Lamina>
      {!camino && (
        <>
          <h2 className="of-consigna">¿Qué camino resuelve este problema?</h2>
          <div className="tr-elige tr-elige--1">
            <Elige key={"c" + p.id} etiqueta="El camino" correcta={p.camino} opciones={orden.map((k) => ({ id: k, texto: CAMINOS[k], retro: p.retros[k] }))}
              onFallo={() => { setFallo(true); onFallo?.({ item: p.id, paso: "camino" }); }} onResuelta={() => setTimeout(() => setCamino(p.camino), 800)} />
          </div>
        </>
      )}
      {camino && !hecho && (
        <>
          <h2 className="of-consigna">{p.pregunta}</h2>
          {p.nota && <p className="of-texto of-texto--2">{p.nota}</p>}
          <PreguntaValor key={p.id} pedida={p.pedida} mostrar={fmt(p.pedida)} unidad={p.unidad} unidades={["m", "km", "°"]} tipicos={p.tipicos} retroBien={p.bien}
            pistas={{ unidad: `El número está bien. Va en ${p.unidad}.` }} etiqueta={p.pregunta} placeholder="p. ej. 82,42"
            onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok && !fallo, respuesta)} onFallo={() => onFallo?.({ item: p.id, paso: "valor" })} />
        </>
      )}
      {hecho && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
