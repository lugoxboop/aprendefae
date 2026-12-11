/*
 * pc-tr-h02 · ¿CUÁNTO MIDE LA HIPOTENUSA? (Gen) — R2 teorema de Pitágoras. Fácil, 10 FP.
 *
 * Ingenio: Teo arma la escenografía de la cumbre y cada pieza forma un triángulo
 * rectángulo: la pancarta en diagonal de un marco, el cable que sostiene el poste de la
 * carpa, la rampa de la tarima, la escalera contra la pared del salón, la cuerda del asta.
 * El coordinador escribe cuánto mide el lado que falta. Al acertar, sobre cada lado CRECE su
 * cuadrado con su área (9 + 16 = 25): la prueba visual exacta del plan R2. Va de menos a
 * más: tres hipotenusas enteras → un cateto (la escalera es la hipotenusa) → una
 * hipotenusa irracional (√2) → un cateto con decimales.
 * Errores del plan: E-R2 sumar los catetos sin elevar (h1–h3); tomar como c un cateto
 * (h4, h6); quedarse en c² sin sacar la raíz (h1–h3); restar sin cuadrados (h4, h6).
 * Respaldo: M1 respuesta abierta con revisor por error típico (skill); la figura que
 * confirma la cuenta (Ainsworth, 2006); dificultad progresiva.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Escena, Ilustrado, Lamina, Portada, PreguntaValor, Progreso, RetroOF, Teo, Triangulo, atanG, useRonda } from "./comun/triangulos.jsx";

const SUMA = "Sumaste los lados sin elevar: a² + b² = c².";
const SIN_RAIZ = "Eso es c². Falta sacar la raíz cuadrada.";
const ES_C = "El lado largo es la hipotenusa, c. Ahí se resta: b² = c² − a².";
export const PIEZAS = [
  { id: "h1", obj: "pancarta", que: "Pancarta en diagonal de un marco de 3 m × 4 m", a: 3, b: 4, falta: "hip", pedida: 5,
    tipicos: [{ valor: 7, retro: SUMA }, { valor: 25, retro: SIN_RAIZ }, { valor: 12, retro: "Multiplicaste: 3 · 4 = 12. Se suman los cuadrados." }],
    cuenta: "c = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5", bien: "9 + 16 = 25 y √25 = 5 m de pancarta." },
  { id: "h2", obj: "torre-truss", que: "Cable del poste de la carpa: poste de 8 m, estaca a 6 m", a: 6, b: 8, falta: "hip", pedida: 10,
    tipicos: [{ valor: 14, retro: SUMA }, { valor: 100, retro: SIN_RAIZ }],
    cuenta: "c = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10", bien: "36 + 64 = 100: 10 m de cable." },
  { id: "h3", obj: "tarima-armando", que: "Rampa de la tarima: 12 m de piso, sube 5 m", a: 12, b: 5, falta: "hip", pedida: 13,
    tipicos: [{ valor: 17, retro: SUMA }, { valor: 169, retro: SIN_RAIZ }],
    cuenta: "c = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13", bien: "144 + 25 = 169: la rampa mide 13 m." },
  { id: "h4", obj: "escalera", que: "Escalera de 10 m contra la pared; la base, a 6 m", a: 6, b: 8, falta: "v", hipDato: 10, pedida: 8,
    tipicos: [{ valor: Math.sqrt(136), retro: ES_C }, { valor: 4, retro: "Restaste sin cuadrados. Es 10² − 6², y luego la raíz." }, { valor: 64, retro: SIN_RAIZ }],
    cuenta: "b = \\sqrt{10^2 - 6^2} = \\sqrt{100 - 36} = \\sqrt{64} = 8", bien: "100 − 36 = 64: la escalera llega a 8 m." },
  { id: "h5", obj: "mastil-banderas", que: "Cuerda en diagonal de una base cuadrada de 1 m × 1 m", a: 1, b: 1, falta: "hip", pedida: Math.SQRT2, mostrar: "√2",
    tipicos: [{ valor: 2, retro: "2 es c². Falta la raíz: √2 ≈ 1,41." }, { valor: 1, retro: "La diagonal es más larga que el lado. Calcula √(1² + 1²)." }],
    cuenta: "c = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\approx 1{,}41", bien: "c = √2 ≈ 1,41 m: un número irracional." },
  { id: "h6", obj: "rampa-metalica", que: "Rampa de acceso de 2,6 m de largo y 2,4 m de piso", a: 2.4, b: 1, falta: "v", hipDato: 2.6, pedida: 1,
    tipicos: [{ valor: 0.2, retro: "Restaste sin cuadrados. Es 2,6² − 2,4²." }, { valor: Math.sqrt(2.6 ** 2 + 2.4 ** 2), retro: ES_C }],
    cuenta: "b = \\sqrt{2{,}6^2 - 2{,}4^2} = \\sqrt{6{,}76 - 5{,}76} = \\sqrt{1} = 1", bien: "6,76 − 5,76 = 1: la rampa sube 1 m." },
];
const num = (v) => String(v).replace(".", ",");

export default function H02Hipotenusa({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h02-hipotenusa";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PIEZAS.length, terminar);
  const css = CSS_EA + CSS_PR + CSS_FL + CSS_GM + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "escalera", alto: 104 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "rampa-metalica", alto: 66 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Teo arma la escenografía de la cumbre: pancartas, cables, rampas y escaleras. Cada pieza forma un triángulo rectángulo (cifras inventadas)."
        reto="Escribe cuánto mide el lado que falta." />
    );
  }
  const p = PIEZAS[ronda.paso];
  const hecho = ronda.resuelto;
  const hip = p.falta === "hip" ? p.pedida : p.hipDato;
  const alfa = atanG(p.b / p.a);
  const rot = { ad: `${num(p.a)} m`, op: p.falta === "v" ? (hecho ? `${num(p.pedida)} m` : "?") : `${num(p.b)} m`, hip: p.falta === "hip" ? (hecho ? `${p.mostrar ?? num(p.pedida)} m` : "?") : `${num(hip)} m` };
  const cuadr = (v) => `${num(v)}² = ${num(Math.round(v * v * 100) / 100)}`;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PIEZAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={112} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="tr-ficha of-cae" key={p.id} data-escena>
          <p className="of-rotulo">Pieza {ronda.paso + 1} de {PIEZAS.length}</p>
          <p>{p.que}</p>
        </div>
        <Ilustrado id={p.obj} alto={62} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22, maxWidth: 74, height: "auto" }} key={"o" + p.id} />
      </Escena>
      <Lamina key={"l" + p.id} etiqueta={`Triángulo rectángulo: ${p.que}`} rotulo={hecho ? "Los cuadrados sobre los lados" : "El triángulo de la pieza"}>
        <div className="tr-lamina" style={{ maxWidth: hecho ? 250 : 290, margin: "0 auto" }}>
          <Triangulo2 alfa={alfa} hecho={hecho} rot={rot} areas={{ ad: cuadr(p.a), op: cuadr(p.b), hip: `c² = ${num(Math.round(hip * hip * 100) / 100)}` }} />
        </div>
        {hecho && <div className="tr-cuenta of-cae"><Formula tex={p.cuenta} /></div>}
      </Lamina>
      <h2 className="of-consigna">{p.falta === "hip" ? "¿Cuánto mide la hipotenusa, en m?" : "¿Cuánto mide el cateto que falta, en m?"}</h2>
      {!hecho && (
        <PreguntaValor key={p.id} pedida={p.pedida} mostrar={p.mostrar ?? num(p.pedida)} tipicos={p.tipicos} retroBien={p.bien} etiqueta="El lado que falta, en metros" placeholder="p. ej. 5 o √2"
          pistas={{ nada: "Revisa: a² + b² = c², y c es el lado largo." }}
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {hecho && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}


function Triangulo2({ alfa, hecho, rot, areas }) {
  return <Triangulo alfa={alfa} en={null} colores="pitagoras" tam={hecho ? 120 : 210} rotulos={hecho ? {} : rot} cuadrados={hecho} areas={hecho ? areas : {}} etiqueta="El triángulo con sus lados" />;
}
