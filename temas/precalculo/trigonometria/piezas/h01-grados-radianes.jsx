/*
 * pc-tr-h01 · GRADOS ↔ RADIANES (Gen) — R1. Fácil, 10 FP.
 *
 * Ingenio: el foco giratorio del escenario de la cumbre solo entiende radianes, y la
 * ceremonia pide los giros en grados (y al revés, el manual del foco viene en radianes).
 * El coordinador convierte cada giro, escribe el número y TOCA LA UNIDAD. Sobre la lámina,
 * la circunferencia lleva las marcas de cada radián (el radio doblado sobre el borde: R1)
 * y, al acertar, el arco del giro se barre: se ve que 180° llega a poco más de la marca 3
 * (π ≈ 3,14) y que 1 rad son unos 57°. Va de menos a más: 180° → 90° → 60° → 45° → al
 * revés π/6 → 2π/3 → 1 rad.
 * Errores del plan: E-R1 «90° = 90π» (g2–g4); el factor al revés (todas); la unidad
 * equivocada con el número bien (todas); «1 rad = 1°» (g7).
 * Respaldo: M1 respuesta abierta con revisor por error típico (skill); representaciones
 * enlazadas número ↔ arco (Ainsworth, 2006); dificultad progresiva.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Circunferencia, Escena, Ilustrado, Lamina, Portada, PreguntaValor, Progreso, RetroOF, Teo, useRonda } from "./comun/triangulos.jsx";

const PI = Math.PI;
const AL_REVES_R = "Factor al revés: para ir a radianes es · π/180.";
const AL_REVES_G = "Factor al revés: para ir a grados es · 180/π.";
export const GIROS = [
  { id: "g1", grados: 180, dado: "180°", pide: "rad", pedida: PI, mostrar: "π",
    tipicos: [{ valor: 180 * PI, retro: "Multiplicaste por π sin dividir entre 180." }, { valor: (180 * 180) / PI, retro: AL_REVES_R }],
    pistas: { unidad: "El número está bien: π. Pero va en radianes, rad." },
    cuenta: "180^\\circ \\cdot \\tfrac{\\pi}{180^\\circ} = \\pi\\ \\text{rad}", bien: "Media vuelta es π rad: poco más de 3 radios." },
  { id: "g2", grados: 90, dado: "90°", pide: "rad", pedida: PI / 2, mostrar: "π/2",
    tipicos: [{ valor: 90 * PI, retro: "90° no es 90π: es la mitad de 180°, o sea π/2." }, { valor: (90 * 180) / PI, retro: AL_REVES_R }, { valor: 2 * PI, retro: "2π es la vuelta entera. 90° es un cuarto." }],
    pistas: { unidad: "El número está bien. Va en radianes, rad." },
    cuenta: "90^\\circ \\cdot \\tfrac{\\pi}{180^\\circ} = \\tfrac{\\pi}{2}\\ \\text{rad}", bien: "Un cuarto de vuelta: π/2 ≈ 1,57 rad." },
  { id: "g3", grados: 60, dado: "60°", pide: "rad", pedida: PI / 3, mostrar: "π/3",
    tipicos: [{ valor: 60 * PI, retro: "Falta dividir entre 180: 60π/180 = π/3." }, { valor: (60 * 180) / PI, retro: AL_REVES_R }, { valor: PI / 6, retro: "π/6 es 30°. 60° es el doble." }],
    pistas: { unidad: "El número está bien. Va en radianes, rad." },
    cuenta: "60^\\circ \\cdot \\tfrac{\\pi}{180^\\circ} = \\tfrac{\\pi}{3}\\ \\text{rad}", bien: "60/180 = 1/3: el giro es π/3 ≈ 1,05 rad." },
  { id: "g4", grados: 45, dado: "45°", pide: "rad", pedida: PI / 4, mostrar: "π/4",
    tipicos: [{ valor: 45 * PI, retro: "Falta dividir entre 180: 45π/180 = π/4." }, { valor: (45 * 180) / PI, retro: AL_REVES_R }, { valor: PI / 2, retro: "π/2 es 90°. 45° es la mitad." }],
    pistas: { unidad: "El número está bien. Va en radianes, rad." },
    cuenta: "45^\\circ \\cdot \\tfrac{\\pi}{180^\\circ} = \\tfrac{\\pi}{4}\\ \\text{rad}", bien: "45/180 = 1/4: el giro es π/4 ≈ 0,79 rad." },
  { id: "g5", grados: 30, dado: "π/6 rad", pide: "°", pedida: 30, mostrar: "30",
    tipicos: [{ valor: (PI / 6) * (PI / 180), retro: AL_REVES_G }, { valor: 30 * PI, retro: "La π se cancela: (π/6) · (180/π) = 30." }, { valor: 6, retro: "π/6 es 180°/6, no 6°." }],
    pistas: { unidad: "El número está bien. Ahora va en grados, °." },
    cuenta: "\\tfrac{\\pi}{6} \\cdot \\tfrac{180^\\circ}{\\pi} = 30^\\circ", bien: "180° / 6 = 30°: la π se cancela." },
  { id: "g6", grados: 120, dado: "2π/3 rad", pide: "°", pedida: 120, mostrar: "120",
    tipicos: [{ valor: ((2 * PI) / 3) * (PI / 180), retro: AL_REVES_G }, { valor: 60, retro: "60° es π/3. Aquí son dos de esos: 120°." }, { valor: 240, retro: "Multiplicaste por 2 de más: 2 · 180 / 3 = 120." }],
    pistas: { unidad: "El número está bien. Ahora va en grados, °." },
    cuenta: "\\tfrac{2\\pi}{3} \\cdot \\tfrac{180^\\circ}{\\pi} = 120^\\circ", bien: "2 · 180° / 3 = 120°." },
  { id: "g7", grados: 180 / PI, dado: "1 rad", pide: "°", pedida: 180 / PI, mostrar: "57,3",
    tipicos: [{ valor: PI / 180, retro: AL_REVES_G }, { valor: 1, retro: "Un radián no es un grado: es el arco del largo del radio." }, { valor: 180, retro: "180° es π rad, no 1 rad. Divide entre π." }],
    pistas: { unidad: "El número está bien. Ahora va en grados, °." },
    cuenta: "1 \\cdot \\tfrac{180^\\circ}{\\pi} \\approx 57{,}3^\\circ", bien: "1 rad ≈ 57,3°: el arco mide lo mismo que el radio." },
];

export default function H01GradosRadianes({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h01-grados-radianes";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(GIROS.length, terminar);
  const css = CSS_EA + CSS_PR + CSS_FL + CSS_GM + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "foco-teatro", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tarima-microfonos", alto: 76 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="El foco giratorio del escenario de la cumbre solo entiende radianes. La ceremonia pide los giros en grados, y el manual del foco viene en radianes."
        reto="Convierte cada giro y toca su unidad." />
    );
  }
  const g = GIROS[ronda.paso];
  const hecho = ronda.resuelto;
  const aRad = g.pide === "rad";
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={GIROS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="tr-ficha of-cae" key={g.id} data-escena>
          <p className="of-rotulo">Giro {ronda.paso + 1} de {GIROS.length}</p>
          <p>{aRad ? `La ceremonia pide ${g.dado}; el foco, radianes.` : `El manual dice ${g.dado}; la ceremonia, grados.`}</p>
        </div>
        <Ilustrado id="foco-teatro" alto={62} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22, maxWidth: 70, height: "auto" }} />
      </Escena>
      <Lamina key={"l" + g.id} etiqueta={`Giro de ${g.dado} en la circunferencia con las marcas de cada radián`} rotulo={hecho ? "El giro, barrido sobre el borde" : "Marcas: cada una es un radio doblado sobre el borde"}>
        <div className="tr-lamina" style={{ maxWidth: 260, margin: "0 auto" }}>
          <Circunferencia angulo={g.grados} marcasRad sector={hecho} proyecciones={false} coords={false} numeros={false} radio="r" rotuloAngulo={hecho ? `${g.dado} = ${aRad ? g.mostrar + " rad" : g.mostrar + "°"}` : g.dado} />
        </div>
        {hecho && <div className="tr-cuenta of-cae"><Formula tex={g.cuenta} /></div>}
      </Lamina>
      <h2 className="of-consigna">¿Cuánto es {g.dado} en {aRad ? "radianes" : "grados"}?</h2>
      {!hecho && (
        <PreguntaValor key={g.id} pedida={g.pedida} mostrar={g.mostrar} unidad={g.pide} unidades={["°", "rad"]} tipicos={g.tipicos} pistas={g.pistas} retroBien={g.bien}
          etiqueta={`${g.dado} en ${aRad ? "radianes" : "grados"}`} placeholder={aRad ? "p. ej. π/2" : "número"}
          onResuelta={({ ok, respuesta }) => ronda.anotar(g.id, ok, respuesta)} onFallo={() => onFallo?.({ item: g.id })} />
      )}
      {hecho && <RetroOF estado="bien">{g.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
