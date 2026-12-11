/*
 * pc-ge-h06 · SI SE DUPLICA EL RADIO (Gen) — G7 escala: área × k², volumen × k³. Medio, 25 FP.
 *
 * Ingenio: la delegación agranda los regalos (cajas cúbicas, globos terráqueos, la mesa).
 * Antes de ver nada, el coordinador PREDICE por cuánto se multiplica el papel (área) o lo
 * que cabe (volumen) y lo escribe. Al acertar se revela: la cara del cubo grande se llena
 * de 4 cuadritos; el cubo grande se llena de 8 (o 27) cubitos que caen capa por capa; los
 * dos globos se dibujan a escala, uno con el doble de radio, con la cuenta 4/3 π (2r)³ =
 * 8 · 4/3 πr³. Hilo: primero se ve con cubitos (contables) y luego se aplica a la esfera y
 * al círculo, donde no se pueden contar.
 * Errores del plan: creer que todo se duplica (e2, e4: E-G6); usar k² en el volumen (e3);
 * usar k³ en el área (e5); 2k en vez de k² (e6).
 * Respaldo: predecir y revelar (compromiso antes de ver, Brod, 2021); problema antes de la
 * regla (Kapur, 2014); el mismo hecho en cubitos contables y en fórmula (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, Caja3D, Escena, FiguraRect, Lamina, Objeto, Portada, PreguntaNumero, Progreso, RetroOF, Teo, useRonda } from "./comun/medidas.jsx";

export const PASOS = [
  { id: "e1", que: "Caja cúbica de 1 dm de lado; la nueva mide 2 dm", vis: "cara", k: 2, pregunta: "¿Por cuánto se multiplica el papel de una cara?",
    pedida: 4, tipicos: [{ resp: "2", retro: "El lado se duplica, pero la cara crece en largo y ancho: 2 · 2." }, { resp: "8", retro: "8 es para lo que cabe. Una cara es plana: 2²." }],
    cuenta: "\\text{cara: } 1 \\to 2 \\cdot 2 = \\textcolor{#9a6b00}{4}", bien: "Largo × 2 y ancho × 2: la cara crece × 4." },
  { id: "e2", que: "La misma caja: de 1 dm a 2 dm de lado", vis: "cubo", k: 2, pregunta: "¿Por cuánto se multiplica lo que cabe?",
    pedida: 8, tipicos: [{ resp: "2", retro: "No todo se duplica: largo, ancho y alto crecen. 2 · 2 · 2." }, { resp: "4", retro: "4 es una cara. Lo que cabe tiene tres medidas: 2³." }, { resp: "6", retro: "Se multiplica, no se suma: 2 · 2 · 2." }],
    cuenta: "\\text{volumen: } 1 \\to 2^3 = \\textcolor{#9a6b00}{8}", bien: "Caben 8 cubitos donde antes cabía 1." },
  { id: "e3", que: "Caja de 1 dm a 3 dm de lado: el triple", vis: "cubo", k: 3, pregunta: "¿Por cuánto se multiplica lo que cabe?",
    pedida: 27, tipicos: [{ resp: "9", retro: "9 es una cara, 3². Lo que cabe es 3³." }, { resp: "3", retro: "No crece como el lado: 3 · 3 · 3." }, { resp: "6", retro: "Eso es 3 + 3. Es 3 · 3 · 3." }],
    cuenta: "\\text{volumen: } 3^3 = \\textcolor{#9a6b00}{27}", bien: "3 capas de 3 · 3: 27 cubitos." },
  { id: "e4", que: "Globo terráqueo: el nuevo tiene el doble de radio", vis: "globo", k: 2, pregunta: "¿Por cuánto se multiplica el aire de adentro?",
    pedida: 8, tipicos: [{ resp: "2", retro: "Radio doble no es volumen doble: r³ da 2³." }, { resp: "4", retro: "4 = 2² es para el papel. El volumen lleva r³." }],
    cuenta: "\\tfrac{4}{3}\\pi (\\textcolor{#0b7d93}{2r})^3 = \\textcolor{#9a6b00}{8} \\cdot \\tfrac{4}{3}\\pi r^3", bien: "(2r)³ = 8r³: el globo grande guarda 8 veces más aire." },
  { id: "e5", que: "Los mismos globos: radio doble", vis: "globo", k: 2, pregunta: "¿Por cuánto se multiplica el papel para forrarlo?",
    pedida: 4, tipicos: [{ resp: "8", retro: "8 es el aire. El papel es área: 4πr², con r²." }, { resp: "2", retro: "El papel es área: (2r)² = 4r²." }],
    cuenta: "4\\pi (\\textcolor{#0b7d93}{2r})^2 = \\textcolor{#9a6b00}{4} \\cdot 4\\pi r^2", bien: "(2r)² = 4r²: cuatro veces más papel." },
  { id: "e6", que: "Mesa redonda nueva: el triple de radio", vis: "mesa", k: 3, pregunta: "¿Por cuánto se multiplica la tela del mantel?",
    pedida: 9, tipicos: [{ resp: "3", retro: "El mantel es área: π(3r)² = 9πr²." }, { resp: "6", retro: "Eso es 2 · 3. Al cuadrado es 3 · 3." }, { resp: "27", retro: "27 sería volumen. El mantel es plano: 3²." }],
    cuenta: "\\pi (\\textcolor{#0b7d93}{3r})^2 = \\textcolor{#9a6b00}{9} \\cdot \\pi r^2", bien: "Radio × 3, área × 3² = × 9." },
];

const CSS = `
.h06g-ficha { flex: 1; min-width: 0; margin-bottom: 16px; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h06g-ficha p { margin: 0; font: 700 15.5px/1.35 Geist, Inter, sans-serif; }
.h06g-ficha .of-rotulo { color: #565C66; font-weight: 600; margin-bottom: 2px; }
.h06g-par { display: grid; grid-template-columns: 1fr 1fr; align-items: end; gap: 6px; min-height: 150px; }
.h06g-par figure { margin: 0; display: grid; justify-items: center; gap: 4px; }
.h06g-par figcaption { font: 700 13px/1.2 "Geist Mono", monospace; color: #0b7d93; }
.h06g-cuenta { margin: 6px 0 0; text-align: center; font-size: 16px; overflow-x: auto; overflow-y: hidden; padding: 2px 0; }
.h06g-k { justify-self: center; padding: 3px 10px; border-radius: 999px; background: #4FC9E0; color: #08303a; font: 800 14px/1.3 "Geist Mono", monospace; }
.h06g-crece { animation: h06g-crece 900ms cubic-bezier(.3,.9,.4,1) both; transform-origin: bottom center; }
@keyframes h06g-crece { from { transform: scale(.5); opacity: .4; } }
@media (prefers-reduced-motion: reduce) { .h06g-crece { animation: none; } }
`;

function Visual({ p, hecho }) {
  const k = p.k;
  if (p.vis === "cara" || p.vis === "cubo") {
    /* a escala: el cubito de lado 1 usa la misma unidad que el cubo grande (cuenta de Caja3D) */
    const u = Math.min(110 / (k + 0.6 * k), 100 / (k + 0.45 * k));
    return (
      <div className="h06g-par">
        <figure><div style={{ width: Math.round(40 + 1.6 * u) }}><Caja3D l={1} a={1} h={1} ancho={Math.round(40 + 1.6 * u)} alto={Math.round(30 + 1.45 * u)} rotulos={false} /></div><figcaption>lado 1</figcaption></figure>
        <figure key={p.id + (hecho ? "-ok" : "")}>
          <div style={{ width: 150, maxWidth: "100%" }}>{p.vis === "cara"
            ? (hecho ? <FiguraRect b={k} h={k} cuadritos rotulos={false} ancho={150} alto={130} /> : <Caja3D l={k} a={k} h={k} capas={0} ancho={150} alto={130} rotulos={false} />)
            : <Caja3D l={k} a={k} h={k} capas={hecho ? k : 0} ancho={150} alto={130} rotulos={false} />}</div>
          <figcaption>lado {k}{p.vis === "cara" && hecho ? " · una cara" : ""}</figcaption>
        </figure>
      </div>
    );
  }
  const id = p.vis === "globo" ? "globo" : "mesa-redonda";
  const base = p.vis === "globo" ? 54 : 38;
  return (
    <div className="h06g-par">
      <figure><Objeto id={id} alto={base} /><figcaption>radio r</figcaption></figure>
      <figure><div className={hecho ? "h06g-crece" : undefined} key={p.id + (hecho ? "-ok" : "")}><Objeto id={id} alto={base * k} style={{ opacity: hecho ? 1 : 0.35 }} /></div><figcaption>radio {k}r</figcaption></figure>
    </div>
  );
}

export default function H06SiSeDuplica({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-ge-h06-si-se-duplica";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PASOS.length, terminar);
  const css = CSS_EA + CSS_PR + CSS_GM + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "caja-paquete", alto: 62 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} alto={214}><Objeto id="globo" alto={100} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22 }} /></Escena>}
        papel="coordinador de logística de la delegación"
        contexto="La delegación agranda los regalos: cajas, globos terráqueos y una mesa. Teo quiere saber cuánto más papel y espacio hará falta."
        reto="Predice por cuánto se multiplica cada medida." />
    );
  }
  const p = PASOS[ronda.paso];
  const hecho = ronda.resuelto;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={PASOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={104} style={{ justifyContent: "flex-start" }}>
        <div className="h06g-ficha of-cae" key={p.id} data-escena>
          <p className="of-rotulo">Paso {ronda.paso + 1} de {PASOS.length} · predice</p>
          <p>{p.que}</p>
        </div>
      </Escena>
      <Lamina etiqueta={p.que} rotulo={hecho ? "Lo que pasa de verdad" : "Antes y después (a escala)"}>
        <Visual p={p} hecho={hecho} />
        <p style={{ margin: "4px 0 0", textAlign: "center" }}><span className="h06g-k">longitudes × {p.k}</span></p>
        {hecho && <div className="h06g-cuenta of-cae"><Formula tex={p.cuenta} /></div>}
      </Lamina>
      <h2 className="of-consigna">{p.pregunta}</h2>
      {!hecho && (
        <PreguntaNumero key={p.id} pedida={p.pedida} tipicos={p.tipicos} retroBien={p.bien} conFraccion={false} etiqueta={p.pregunta} prefijo={<span style={{ font: "800 22px/1 Geist Mono, monospace", color: "#F2C14E" }}>×</span>}
          onResuelta={({ ok, respuesta }) => ronda.anotar(p.id, ok, respuesta)} onFallo={() => onFallo?.({ item: p.id })} />
      )}
      {hecho && <RetroOF estado="bien">{p.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
