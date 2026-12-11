/*
 * pc-ge-h05 · ¿QUÉ FÓRMULA ES? (Gen) — G3, G5 y G6: elegir la fórmula. Fácil, 10 FP.
 * La ÚNICA A-B-C-D del tema (1 de 9), con el objeto animado. Va al caso del día y a la sala.
 *
 * Ingenio: Teo arma los regalos y los muebles de la cumbre y pregunta qué fórmula usar en
 * cada encargo: el mantel de la mesa (πr²), el café que cabe en el frasco (πr²h), la
 * etiqueta del frasco (2πrh), el aire dentro del globo terráqueo (4/3 πr³) y el papel que
 * lo forra (4πr²). El objeto ilustrado ocupa la escena; al acertar, una capa animada
 * muestra QUÉ se mide (el disco se pinta, el frasco se llena, la etiqueta rodea, la esfera
 * se llena, el papel la envuelve) y aparece la marca de la magnitud: r² → área (m², cm²),
 * r³ → volumen (cm³). Ese es el atajo que el plan quiere (G9): el exponente dice la unidad.
 * Errores del plan: 2πr por πr² (f1); 2πr en el volumen (f2: E-G4); πr²h por la etiqueta
 * (f3); elevar al cuadrado en el volumen de la esfera (f4); confundir superficie de la
 * esfera con el área del círculo (f5).
 * Respaldo: práctica de recuperación de las fórmulas con el objeto a la vista (Roediger y
 * Karpicke, 2006); el exponente enlazado con la unidad (Ainsworth, 2006).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, Elige, Escena, Objeto, Portada, Progreso, Teo, barajar, useRonda } from "./comun/medidas.jsx";

const F = {
  disco: { texto: "π·r²", tex: "A = \\pi r^2" },
  borde: { texto: "2·π·r", tex: "C = 2\\pi r" },
  cil: { texto: "π·r²·h", tex: "V = \\pi r^2 h" },
  lat: { texto: "2·π·r·h", tex: "A = 2\\pi r h" },
  esfV: { texto: "4/3·π·r³", tex: "V = \\tfrac{4}{3}\\pi r^3" },
  esfA: { texto: "4·π·r²", tex: "A = 4\\pi r^2" },
};
export const ITEMS = [
  { id: "f1", obj: "mesa-redonda", que: "Mantel que cubre toda la mesa redonda", efecto: "disco", correcta: "disco", magnitud: "área · r² · m²",
    ops: { disco: "Cubre el círculo: área πr², en m².", borde: "2πr es el borde: la cinta, no el mantel.", cil: "La mesa no se llena: sin altura h.", esfA: "4πr² es la piel de una esfera, no de un disco." } },
  { id: "f2", obj: "frasco-etiqueta", que: "Café que cabe en el frasco cilíndrico", efecto: "llena", correcta: "cil", magnitud: "volumen · r² · h · cm³",
    ops: { cil: "El círculo de la base apilado h veces: πr²h.", lat: "2πrh es la etiqueta: lo que rodea, no lo que cabe.", disco: "πr² es solo el fondo: falta apilarlo h.", esfV: "4/3 πr³ es para una esfera; el frasco es cilindro." } },
  { id: "f3", obj: "frasco-etiqueta", que: "Papel de la etiqueta que rodea el frasco", efecto: "rodea", correcta: "lat", magnitud: "área · r · h · cm²",
    ops: { lat: "Desenrollada es un rectángulo 2πr por h.", cil: "πr²h es el café que cabe, no la etiqueta.", borde: "2πr es solo la vuelta: falta la altura h.", disco: "πr² es una tapa, no el costado." } },
  { id: "f4", obj: "globo", que: "Aire que cabe dentro del globo terráqueo", efecto: "llena", correcta: "esfV", magnitud: "volumen · r³ · cm³",
    ops: { esfV: "Volumen de la esfera: 4/3 πr³, con r al cubo.", esfA: "4πr² es el papel que lo forra; se pide lo de adentro.", cil: "πr²h es el de un cilindro; el globo es esfera.", disco: "πr² es un círculo plano: no tiene volumen." } },
  { id: "f5", obj: "globo", que: "Papel brillante para forrar todo el globo terráqueo", efecto: "envuelve", correcta: "esfA", magnitud: "área · r² · cm²",
    ops: { esfA: "Superficie de la esfera: 4πr², cuatro círculos.", esfV: "4/3 πr³ es el aire de adentro; se pide la piel.", disco: "πr² es un solo círculo; la esfera necesita cuatro.", lat: "2πrh es el costado de un cilindro." } },
];

const CSS = `
.h05g-ficha { flex: 1; min-width: 0; margin-bottom: 16px; padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h05g-ficha p { margin: 0; font: 700 15.5px/1.35 Geist, Inter, sans-serif; }
.h05g-ficha .of-rotulo { color: #565C66; font-weight: 600; margin-bottom: 2px; }
.h05g-vitrina { position: relative; display: grid; place-items: center; min-height: 196px; border-radius: 16px; border: 1px solid #3A3F49;
  background: radial-gradient(90% 80% at 50% 40%, #2b3552 0%, #151a26 75%); overflow: hidden; }
.h05g-obj { position: relative; display: grid; place-items: center; animation: h05g-flota 3.2s ease-in-out infinite; }
@keyframes h05g-flota { 50% { transform: translateY(-5px); } }
.h05g-capa { position: absolute; pointer-events: none; }
.h05g-capa[data-efecto="disco"] { width: 78%; height: 30%; top: 8%; border-radius: 50%; background: rgba(185,164,255,.65); border: 3px solid #B9A4FF; animation: h05g-funde 700ms both; }
.h05g-capa[data-efecto="llena"] { left: 12%; right: 12%; bottom: 8%; border-radius: 0 0 40% 40%; background: rgba(185,164,255,.55); border-top: 3px solid #B9A4FF; animation: h05g-sube 1200ms cubic-bezier(.3,.8,.4,1) both; }
.h05g-capa[data-efecto="rodea"] { left: 4%; right: 4%; top: 34%; height: 36%; border: 4px dashed #4FC9E0; border-radius: 10px; animation: h05g-funde 700ms both; }
.h05g-capa[data-efecto="envuelve"] { inset: 2% 10% 22% 4%; border-radius: 50%; border: 6px solid #B9A4FF; box-shadow: 0 0 0 4px rgba(185,164,255,.35), inset 0 0 0 6px rgba(185,164,255,.25); animation: h05g-envuelve 1100ms both; }
.h05g-capa[data-efecto="llena"][data-obj="globo"] { left: 1%; right: 19%; top: 1%; bottom: auto; height: 70%; border-radius: 50%; border: 3px solid #B9A4FF; animation: h05g-funde 900ms both; }
@keyframes h05g-funde { from { opacity: 0; transform: scale(.85); } }
@keyframes h05g-sube { from { height: 0; } to { height: 70%; } }
@keyframes h05g-envuelve { from { opacity: 0; transform: rotate(-90deg) scale(.6); } }
.h05g-marca { position: absolute; right: 10px; bottom: 10px; padding: 5px 9px; border-radius: 9px; background: #F2C14E; color: #2a1e00; font: 800 13px/1.2 "Geist Mono", monospace; animation: h05g-funde 500ms 300ms both; }
.h05g-formula { position: absolute; left: 10px; top: 10px; padding: 4px 10px; border-radius: 9px; background: #F6F1E7; color: #1c2a5c; font-size: 18px; animation: h05g-funde 500ms both; }
.h05g-formula .katex { color: #1c2a5c; }
.h05g-elige .pr-elige { grid-template-columns: 1fr 1fr; }
.h05g-elige .pr-elige button { font: 700 18px/1.2 Geist, Inter, sans-serif; letter-spacing: .02em; text-align: center; min-height: 56px; white-space: nowrap; }
.h05g-elige .pr-elige > [role="status"] { grid-column: 1 / -1; }
@media (prefers-reduced-motion: reduce) { .h05g-obj, .h05g-capa, .h05g-marca, .h05g-formula { animation: none; } .h05g-capa[data-efecto="llena"] { height: 70%; } }
`;

export default function H05QueFormula({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-ge-h05-que-formula";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [orden, setOrden] = useState(() => barajar(Object.keys(ITEMS[0].ops)));
  const css = CSS_EA + CSS_PR + CSS_GM + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "frasco-etiqueta", alto: 82 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} alto={214}><Objeto id="globo" alto={92} className="gm-escena-obj" style={{ flex: "none", marginBottom: 22 }} /></Escena>}
        papel="coordinador de logística de la delegación"
        contexto="Teo arma los regalos de la cumbre: frascos de café y globos terráqueos. Para cada encargo hay que saber qué fórmula usar."
        reto="Elige la fórmula que mide cada encargo." />
    );
  }
  const hecho = ronda.resuelto;
  function seguir() { const sig = ITEMS[ronda.paso + 1]; if (sig) setOrden(barajar(Object.keys(sig.ops))); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={104} style={{ justifyContent: "flex-start" }}>
        <div className="h05g-ficha of-cae" key={it.id} data-escena>
          <p className="of-rotulo">Encargo {ronda.paso + 1} de {ITEMS.length}</p>
          <p>{it.que}</p>
        </div>
      </Escena>
      <div className="h05g-vitrina" role="img" aria-label={hecho ? `${it.que}: ${F[it.correcta].texto}, ${it.magnitud}` : it.que} key={"v" + it.id}>
        <div className="h05g-obj">
          <Objeto id={it.obj} alto={156} />
          {hecho && <span className="h05g-capa" data-efecto={it.efecto} data-obj={it.obj} />}
        </div>
        {hecho && <span className="h05g-formula"><Formula tex={F[it.correcta].tex} /></span>}
        {hecho && <span className="h05g-marca">{it.magnitud}</span>}
      </div>
      <h2 className="of-consigna">¿Qué fórmula mide este encargo?</h2>
      <div className="h05g-elige">
        <Elige key={"e" + it.id} etiqueta="La fórmula" correcta={it.correcta} opciones={orden.map((k) => ({ id: k, texto: F[k].texto, retro: it.ops[k] }))}
          onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} onFallo={() => onFallo?.({ item: it.id })} />
      </div>
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
