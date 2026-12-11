/*
 * pc-tr-h03 · OPUESTO, ADYACENTE, HIPOTENUSA (Gen) — R3 los nombres de los lados. Fácil, 10 FP.
 *
 * Ingenio: el carpintero de la cumbre arma el marco de la rampa y necesita cada tabla
 * rotulada según el ángulo θ que Teo marcó con cinta rosa. El coordinador TOCA la tabla
 * pedida en el triángulo. Antes de tocar, los tres lados son del mismo color (el color no
 * regala la respuesta); al acertar, los tres se pintan con su papel y su nombre (opuesto
 * violeta, adyacente cian, hipotenusa ámbar: plan §6). A mitad de la pieza, θ SALTA al otro
 * ángulo agudo y los colores del opuesto y el adyacente se intercambian: es el error E-R3
 * hecho visible. Va de menos a más: θ abajo (opuesto, adyacente, hipotenusa) → θ arriba
 * (opuesto, adyacente) → el triángulo volteado.
 * Errores del plan: E-R3 cambiar opuesto y adyacente al cambiar de ángulo (l4–l6); tomar la
 * hipotenusa como adyacente porque también toca a θ (l2, l5).
 * Respaldo: práctica de recuperación con la figura (Roediger y Karpicke, 2006); variación
 * de la posición para no memorizar «el de abajo» (Marton, 2015, teoría de la variación).
 */
import { useState } from "react";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Escena, Ilustrado, Lamina, NOMBRE_LADO, Portada, Progreso, RetroOF, Teo, Triangulo, useRonda } from "./comun/triangulos.jsx";

const RETRO = {
  op: { ad: "Ese toca a θ: es el adyacente. El opuesto queda enfrente.", hip: "Esa es la hipotenusa, frente al ángulo recto. Busca el de enfrente de θ." },
  ad: { op: "Ese queda enfrente de θ: es el opuesto. El adyacente toca a θ.", hip: "La hipotenusa también toca a θ, pero es el lado largo. El adyacente es el otro." },
  hip: { op: "Ese es un cateto. La hipotenusa queda frente al ángulo recto.", ad: "Ese es un cateto. La hipotenusa es el lado más largo." },
};
export const TABLAS = [
  { id: "l1", en: "A", alfa: 34, espejo: false, pide: "op", donde: "θ está donde la rampa toca el piso." },
  { id: "l2", en: "A", alfa: 34, espejo: false, pide: "ad", donde: "Mismo θ, en el piso." },
  { id: "l3", en: "A", alfa: 34, espejo: false, pide: "hip", donde: "Mismo θ, en el piso." },
  { id: "l4", en: "B", alfa: 34, espejo: false, pide: "op", donde: "Teo movió la cinta: θ está arriba." },
  { id: "l5", en: "B", alfa: 34, espejo: false, pide: "ad", donde: "θ sigue arriba." },
  { id: "l6", en: "B", alfa: 52, espejo: true, pide: "op", donde: "Otro marco, volteado; θ arriba." },
];
const ROTULOS = { op: "opuesto", ad: "adyacente", hip: "hipotenusa" };

export default function H03Lados({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h03-lados";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TABLAS.length, terminar);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_EA + CSS_PR + CSS_GM + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "rampa-metalica", alto: 70 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tablon", alto: 60 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="El carpintero arma el marco de la rampa de la cumbre. Teo marcó el ángulo θ con cinta rosa; cada tabla se rotula según θ."
        reto="Toca la tabla que pide el carpintero." />
    );
  }
  const t = TABLAS[ronda.paso];
  const hecho = ronda.resuelto;
  function tocar(lado) {
    if (hecho) return;
    if (lado === t.pide) {
      setMarcas({ [lado]: "bien" }); setRetro({ estado: "bien", texto: `Sí: ${NOMBRE_LADO[lado]}. Mira cómo se pinta cada lado.` });
      ronda.anotar(t.id, fallos === 0, lado); return;
    }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: t.id });
    setMarcas((m) => ({ ...m, [lado]: "mal" })); setRetro({ estado: "mal", texto: RETRO[t.pide][lado] });
    if (f >= 2) setTimeout(() => { setMarcas({ [t.pide]: "bien" }); setRetro({ estado: "bien", texto: `Era la tabla marcada: ${NOMBRE_LADO[t.pide]}.` }); ronda.anotar(t.id, false, lado); }, 1100);
  }
  function seguir() { setMarcas({}); setFallos(0); setRetro(null); ronda.seguir(); }
  const nombre = t.pide === "hip" ? "la hipotenusa" : `el cateto ${ROTULOS[t.pide]}`;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={TABLAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={104} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="tr-ficha of-cae" key={t.id} data-escena>
          <p className="of-rotulo">Tabla {ronda.paso + 1} de {TABLAS.length}</p>
          <p>{t.donde}</p>
        </div>
        <Ilustrado id="tablon" alto={44} className="gm-escena-obj" style={{ flex: "none", marginBottom: 24, maxWidth: 74, height: "auto" }} />
      </Escena>
      <Lamina key={"l" + t.en + t.espejo} etiqueta={`Marco de la rampa con el ángulo θ ${t.en === "A" ? "abajo" : "arriba"}`} rotulo={hecho ? "Cada lado con su nombre" : "El marco de la rampa: toca una tabla"}>
        <div className="tr-lamina" style={{ maxWidth: 300, margin: "0 auto" }}>
          <Triangulo alfa={t.alfa} en={t.en} espejo={t.espejo} tam={230} colores={hecho ? "roles" : "neutro"} rotulos={hecho ? ROTULOS : {}} marcas={marcas} tocar={hecho ? null : tocar} etiqueta="Triángulo con tres tablas tocables" />
        </div>
      </Lamina>
      <h2 className="of-consigna">{t.pide === "hip" ? "Toca la hipotenusa." : `Toca ${nombre} a θ.`}</h2>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
