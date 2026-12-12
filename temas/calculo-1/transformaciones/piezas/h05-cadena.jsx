/*
 * c1-tra-h05 · MÁQUINAS EN CADENA (Gen) — X7 composición f ∘ g. Medio, 25 FP.
 *
 * Ingenio: el equipo de datos encadena dos reglas en dos máquinas ilustradas (la metáfora
 * fiel del plan X7: la salida de una ENTRA a la otra). El analista calcula lo que sale al
 * final; al responder, la bola viaja: entra a la primera, sale por el tubo (ámbar), entra
 * a la segunda y sale (violeta). En c2 las MISMAS máquinas se ponen al revés y sale otro
 * número: el orden importa (E-X5). En c4–c5 entra x y se escribe la fórmula: c5 cierra el
 * tema, porque √(x + 5) es un desplazamiento horizontal, la composición con x + 5.
 * Errores del plan: E-X4 (f ∘ g = f·g) en c1 y c4; E-X5 (f(g) = g(f)) en c2, c3 y c5;
 * quedarse en la primera máquina (retro propia).
 * Progresión: número por f(g(·)) → el mismo al revés → con raíz → fórmula → fórmula que es
 * una transformación ya vista.
 * Respaldo: metáfora concreta fiel (máquinas en cadena, Stewart §1.3); contraste de los dos
 * órdenes con los mismos datos (aprendizaje por contraste, Schwartz y Bransford, 1998); es la
 * base de la regla de la cadena (T9). Cifras distintas de las del Aprender X7.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, CSS_TR, Cadena, Escena, Gato, PAPEL, Portada, PreguntaFormula, PreguntaNumero, Progreso, Teo, raiz, useRonda } from "./comun-hacer.jsx";

const sq = (x) => x * x;
export const CADENAS = [
  { id: "c1", titulo: "Primero g, después f", f: "x^2", g: "x + 2", orden: "fg", entrada: 3, medio: 5, salida: 25, pide: "f(g(3))",
    tipicos: [{ resp: "5", retro: "5 es g(3). Falta meterlo a f: 5² = 25." }, { resp: "11", retro: "11 es g(f(3)). Aquí primero entra a g." }, { resp: "45", retro: "45 es f(3)·g(3). Componer no es multiplicar." }],
    bien: "g(3) = 5 y f(5) = 25: la salida de g entró a f." },
  { id: "c2", titulo: "Las mismas máquinas, al revés", f: "x^2", g: "x + 2", orden: "gf", entrada: 3, medio: 9, salida: 11, pide: "g(f(3))",
    tipicos: [{ resp: "25", retro: "25 es f(g(3)). Ahora primero entra a f." }, { resp: "9", retro: "9 es f(3). Falta meterlo a g: 9 + 2." }],
    bien: "f(3) = 9 y g(9) = 11. Al revés salió otro número: el orden importa." },
  { id: "c3", titulo: "Una raíz al final", f: "\\sqrt{x}", g: "2x + 1", orden: "fg", entrada: 4, medio: 9, salida: 3, pide: "f(g(4))",
    tipicos: [{ resp: "9", retro: "9 es g(4). Falta sacarle la raíz: √9." }, { resp: "5", retro: "5 es g(f(4)): ese es el orden al revés." }],
    bien: "g(4) = 9 y f(9) = √9 = 3." },
  { id: "c4", titulo: "Ahora entra x", f: "x^2", g: "x - 4", orden: "fg", entrada: "x", medio: "x − 4", salida: "(x − 4)²", pide: "f(g(x))", formula: true,
    pedida: (x) => sq(x - 4), mostrar: "(x − 4)^2",
    tipicosF: [{ g: (x) => sq(x) - 4, retro: "Eso es g(f(x)): primero el cuadrado. Aquí g va adentro." }, { g: (x) => sq(x) * (x - 4), retro: "Eso es f(x)·g(x). Componer es meter g(x) dentro de f." }, { g: (x) => x - 4, retro: "Eso es solo g(x). Falta pasarlo por f: elevarlo al cuadrado." }],
    bien: "f(g(x)) = (x − 4)²: todo lo que sale de g se eleva al cuadrado." },
  { id: "c5", titulo: "Una cadena que ya conoces", f: "\\sqrt{x}", g: "x + 5", orden: "fg", entrada: "x", medio: "x + 5", salida: "√(x + 5)", pide: "f(g(x))", formula: true,
    pedida: (x) => raiz(x + 5), mostrar: "√(x + 5)",
    tipicosF: [{ g: (x) => raiz(x) + 5, retro: "Eso es g(f(x)): sube 5. Aquí g va adentro de la raíz." }, { g: (x) => raiz(x) * (x + 5), retro: "Eso es f(x)·g(x). Mete x + 5 dentro de la raíz." }],
    bien: "√(x + 5): componer con x + 5 corrió √x 5 a la izquierda." },
];

function useViaje(activo) {
  const [fase, setFase] = useState("quieta");
  useEffect(() => {
    if (!activo) { setFase("quieta"); return undefined; }
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setFase("fin"); return undefined; }
    setFase("g");
    const a = setTimeout(() => setFase("f"), 650); const b = setTimeout(() => setFase("fin"), 1400);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [activo]);
  return fase;
}

export default function H05Cadena({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-tra-h05-cadena";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CADENAS.length, terminar);
  const c = CADENAS[ronda.paso];
  const fase = useViaje(ronda.resuelto);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "sumadora", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "cinta-transportadora", alto: 84 }} alto={214} />}
        papel={PAPEL}
        contexto="El equipo de datos encadena dos reglas en dos máquinas: lo que sale de la primera entra a la segunda (cifras de ejemplo)."
        reto="Calcula lo que sale al final de la cadena." />
    );
  }

  const anotar = ({ ok, respuesta }) => ronda.anotar(c.id, ok, respuesta);
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={CADENAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={88} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={108} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 28, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Cadena {ronda.paso + 1} · {c.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>{c.orden === "fg" ? "Entra a g; lo que sale, entra a f." : "Entra a f; lo que sale, entra a g."}</p>
        </div>
      </Escena>
      <Cadena key={c.id} f={c.f} g={c.g} orden={c.orden} entrada={c.entrada} medio={c.medio} salida={c.salida} fase={fase} />
      <h2 className="of-consigna">{c.formula ? `Escribe ${c.pide} como fórmula.` : `¿Cuánto vale ${c.pide}?`}</h2>
      {c.formula
        ? <PreguntaFormula key={"q" + c.id} pedida={c.pedida} mostrar={c.mostrar} tipicos={c.tipicosF} retroBien={c.bien} etiqueta={c.pide} placeholder="y = (x − 1)^2"
            onResuelta={anotar} onFallo={() => onFallo?.({ item: c.id })} />
        : <PreguntaNumero key={"q" + c.id} pedida={c.salida} tipicos={c.tipicos} retroBien={c.bien} etiqueta={c.pide} onResuelta={anotar} onFallo={() => onFallo?.({ item: c.id })} />}
      {ronda.resuelto && c.id === "c2" && (
        <div className="ea-comprueba of-cae" data-comprueba>
          <Gato tamano={70} animo="feliz" />
          <div><p className="of-rotulo" style={{ marginBottom: 4 }}>El gato compara</p><p className="tr-frase">f(g(3)) = 25 · g(f(3)) = 11</p></div>
        </div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
