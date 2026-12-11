/*
 * pc-tr-h05 · RESUELVE EL TRIÁNGULO (Gen) — R5 hallar un lado o un ángulo. Medio, 25 FP.
 *
 * Ingenio: Teo necesita medidas de la sede que no se pueden tomar con cinta: la altura a la
 * que llega la escalera, la del asta por su sombra, el piso que cubre un cable, el ángulo
 * de una rampa. Cada medida es DOS microdecisiones (plan R5, el ejemplo que se retira):
 * 1) elegir la razón que une lo que se TIENE con lo que se BUSCA (los dos lados se
 * engrosan al acertar) y 2) escribir el valor con su unidad (m o °). La calculadora
 * ilustrada de la escena recuerda el modo: si el número sale como en radianes, la retro
 * lo nombra (E-R5). Va de menos a más: lado con sen → con tan → con cos → ángulo con tan⁻¹
 * → ángulo con sen⁻¹ → la hipotenusa, que se despeja dividiendo (T6 Q5).
 * Errores del plan: elegir la razón que no tiene los datos (paso 1, todas); E-R5 la
 * calculadora en radianes (s1, s2, s4, s5); olvidar la inversa (s4, s5); multiplicar en vez
 * de dividir al despejar (s6); el otro ángulo (s4, s5).
 * Respaldo: ejemplo resuelto que se retira: el «tengo/busco/razón» lo hace el estudiante
 * (Renkl y Atkinson, 2003); M1 con revisor por error típico (skill).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Elige, Escena, Ilustrado, Lamina, NOMBRE_LADO, Portada, PreguntaValor, Progreso, RetroOF, Teo, Triangulo, barajar, cos, fmt, sen, tan, useRonda } from "./comun/triangulos.jsx";

const RAD_G = 180 / Math.PI;
const LADOS = { sen: ["op", "hip"], cos: ["ad", "hip"], tan: ["op", "ad"] };
const CORTO = { op: "opuesto", ad: "adyacente", hip: "hipotenusa" };
const MODO = "Así sale con la calculadora en radianes. Ponla en grados (DEG).";
export const MEDIDAS = [
  { id: "s1", obj: "escalera", que: "Escalera de 10 m apoyada a 30° del piso", alfa: 30, rot: { hip: "10 m", op: "?" }, ang: "30°", tengo: "hip", busco: "op", razon: "sen", pedida: 5, unidad: "m",
    tipicos: [{ valor: 10 * Math.sin(30), retro: MODO }, { valor: 10 * cos(30), retro: "Ese es el adyacente, el piso. La altura es el opuesto." }],
    cuenta: "\\text{op} = 10 \\cdot \\operatorname{sen} 30^\\circ = 10 \\cdot 0{,}5 = 5\\ \\text{m}", bien: "La escalera llega a 5 m de altura." },
  { id: "s2", obj: "mastil-banderas", que: "El asta da 8 m de sombra; el sol, a 40°", alfa: 40, rot: { ad: "8 m", op: "?" }, ang: "40°", tengo: "ad", busco: "op", razon: "tan", pedida: 8 * tan(40), unidad: "m",
    tipicos: [{ valor: 8 * Math.tan(40), retro: MODO }, { valor: 8 * sen(40), retro: "Usaste seno; la sombra es el adyacente, no la hipotenusa." }, { valor: 8 / tan(40), retro: "Al revés: op = ady · tan θ." }],
    cuenta: "\\text{op} = 8 \\cdot \\tan 40^\\circ \\approx 8 \\cdot 0{,}839 \\approx 6{,}71\\ \\text{m}", bien: "El asta mide unos 6,71 m." },
  { id: "s3", obj: "torre-truss", que: "Cable de 12 m que baja a 60° del piso", alfa: 60, rot: { hip: "12 m", ad: "?" }, ang: "60°", tengo: "hip", busco: "ad", razon: "cos", pedida: 6, unidad: "m",
    tipicos: [{ valor: 12 * sen(60), retro: "Eso es la altura, el opuesto. El piso es el adyacente." }, { valor: 12 * Math.cos(60), retro: MODO }],
    cuenta: "\\text{ady} = 12 \\cdot \\cos 60^\\circ = 12 \\cdot 0{,}5 = 6\\ \\text{m}", bien: "El cable cubre 6 m de piso." },
  { id: "s4", obj: "rampa-metalica", que: "Rampa que sube 3 m en 4 m de piso", alfa: 36.87, rot: { op: "3 m", ad: "4 m" }, ang: "θ = ?", tengo: "op·ad", busco: "θ", razon: "tan", pedida: Math.atan(3 / 4) * RAD_G, unidad: "°",
    tipicos: [{ valor: Math.atan(0.75), retro: MODO }, { valor: 0.75, retro: "0,75 es tan θ. Falta la inversa: tan⁻¹(0,75)." }, { valor: Math.atan(4 / 3) * RAD_G, retro: "Ese es el otro ángulo: el opuesto (3) va arriba." }],
    cuenta: "\\theta = \\tan^{-1}\\!\\left(\\tfrac{3}{4}\\right) \\approx 36{,}87^\\circ", bien: "La rampa sube a unos 36,87°." },
  { id: "s5", obj: "escalera", que: "Escalera de 4 m cuya punta queda a 2 m de alto", alfa: 30, rot: { hip: "4 m", op: "2 m" }, ang: "θ = ?", tengo: "op·hip", busco: "θ", razon: "sen", pedida: 30, unidad: "°",
    tipicos: [{ valor: Math.asin(0.5), retro: MODO }, { valor: 0.5, retro: "0,5 es sen θ. Falta la inversa: sen⁻¹(0,5)." }, { valor: 60, retro: "60° es el ángulo de arriba. θ está en el piso." }],
    cuenta: "\\theta = \\operatorname{sen}^{-1}\\!\\left(\\tfrac{2}{4}\\right) = 30^\\circ", bien: "sen θ = 1/2: θ = 30°." },
  { id: "s6", obj: "pancarta", que: "Cuerda de una pancarta: sube 4 m a 35° del piso", alfa: 35, rot: { op: "4 m", hip: "?" }, ang: "35°", tengo: "op", busco: "hip", razon: "sen", pedida: 4 / sen(35), unidad: "m",
    tipicos: [{ valor: 4 * sen(35), retro: "La hipotenusa está abajo: hip = 4 / sen 35°." }, { valor: 4 / cos(35), retro: "Usaste coseno; 4 m es el opuesto." }, { valor: 4 / Math.sin(35), retro: MODO }],
    cuenta: "\\text{hip} = \\dfrac{4}{\\operatorname{sen} 35^\\circ} \\approx \\dfrac{4}{0{,}574} \\approx 6{,}97\\ \\text{m}", bien: "La cuerda mide unos 6,97 m." },
];
const ART = (l) => (l === "hip" ? "la hipotenusa" : `el ${CORTO[l]}`);
function retroRazon(m, r) {
  const par = m.busco === "θ" ? m.tengo.split("·") : [m.tengo, m.busco];
  const falta = LADOS[r].find((l) => !par.includes(l));
  if (!falta) return `Sí: ${r} une ${ART(par[0])} y ${ART(par[1])}.`;
  return `${r} usa ${ART(LADOS[r][0])} y ${ART(LADOS[r][1])}; aquí no entra ${ART(falta)}.`;
}

export default function H05Resuelve({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h05-resuelve";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(MEDIDAS.length, terminar);
  const [razonOk, setRazonOk] = useState(null);
  const [falloRazon, setFalloRazon] = useState(false);
  const [orden] = useState(() => barajar(["sen", "cos", "tan"]));
  const css = CSS_EA + CSS_PR + CSS_FL + CSS_GM + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "calculadora", alto: 76 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mastil-banderas", alto: 110 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="Teo necesita medidas de la sede que no se pueden tomar con cinta: alturas, cables y ángulos. Tiene una calculadora en grados (cifras inventadas)."
        reto="Elige la razón y calcula lo que falta." />
    );
  }
  const m = MEDIDAS[ronda.paso];
  const hecho = ronda.resuelto;
  const esAngulo = m.busco === "θ";
  function seguir() { setRazonOk(null); setFalloRazon(false); ronda.seguir(); }
  const rot = { ...m.rot };
  if (hecho) { if (esAngulo) rot.ang = `${fmt(m.pedida)}°`; else rot[m.busco] = `${fmt(m.pedida)} m`; }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={MEDIDAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={104} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="tr-ficha of-cae" key={m.id} data-escena>
          <p className="of-rotulo">Medida {ronda.paso + 1} de {MEDIDAS.length}</p>
          <p>{m.que}</p>
        </div>
        <Ilustrado id={m.obj} alto={58} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22, maxWidth: 62, height: "auto" }} key={"o" + m.id} />
      </Escena>
      <Lamina key={"l" + m.id} etiqueta={m.que} rotulo={razonOk ? `${razonOk}: ${CORTO[LADOS[razonOk][0]]} y ${CORTO[LADOS[razonOk][1]]}` : "Lo que tienes y lo que buscas (?)"}>
        <div className="tr-lamina" style={{ maxWidth: 290, margin: "0 auto" }}>
          <Triangulo alfa={m.alfa} en="A" tam={220} rotulos={{ op: rot.op, ad: rot.ad, hip: rot.hip }} rotuloAngulo={rot.ang ?? m.ang} resalta={razonOk ? LADOS[razonOk] : []} etiqueta={m.que} />
        </div>
        {hecho && <div className="tr-cuenta of-cae"><Formula tex={m.cuenta} /></div>}
      </Lamina>
      {!razonOk && (
        <>
          <h2 className="of-consigna">¿Qué razón une lo que tienes con lo que buscas?</h2>
          <div className="tr-elige tr-elige--3">
            <Elige key={"r" + m.id} etiqueta="La razón" correcta={m.razon} opciones={orden.map((r) => ({ id: r, texto: r, retro: retroRazon(m, r) }))}
              onFallo={() => { setFalloRazon(true); onFallo?.({ item: m.id, paso: "razon" }); }} onResuelta={() => setTimeout(() => setRazonOk(m.razon), 700)} />
          </div>
        </>
      )}
      {razonOk && !hecho && (
        <>
          <h2 className="of-consigna">{esAngulo ? "¿Cuánto mide θ?" : `¿Cuánto mide ${m.busco === "hip" ? "la hipotenusa" : `el ${NOMBRE_LADO[m.busco]}`}?`}</h2>
          <PreguntaValor key={m.id} pedida={m.pedida} mostrar={fmt(m.pedida)} unidad={m.unidad} unidades={["m", "°"]} tipicos={m.tipicos} retroBien={m.bien}
            pistas={{ unidad: esAngulo ? "El número está bien. Es un ángulo: va en grados, °." : "El número está bien. Es un lado: va en metros, m." }}
            etiqueta={esAngulo ? "El ángulo θ" : "El lado que falta"} placeholder="p. ej. 6,71"
            onResuelta={({ ok, respuesta }) => ronda.anotar(m.id, ok && !falloRazon, respuesta)} onFallo={() => onFallo?.({ item: m.id, paso: "valor" })} />
        </>
      )}
      {hecho && <RetroOF estado="bien">{m.bien}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
