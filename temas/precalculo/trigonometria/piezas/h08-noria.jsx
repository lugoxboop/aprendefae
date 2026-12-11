/*
 * pc-tr-h08 · LA NORIA Y LOS SIGNOS (Gen) — R7 circunferencia unitaria. Medio, 25 FP.
 *
 * Ingenio: la noria del parque de la sede mide «1» de radio (la unidad). Cada cabina está en
 * el punto (cos θ, sen θ) respecto al centro. Teo pide subir a los invitados en cabinas
 * concretas; el coordinador ARRASTRA la cabina hasta el ángulo pedido (o mueve el
 * deslizador) y luego dice los signos de (cos θ, sen θ). Mientras arrastra ve la sombra
 * cian (cos, la x) y la violeta (sen, la y) cambiar de lado; los números se muestran solo
 * al responder, para no regalarlos. Cierra con los cuadrantes: tocar dónde el seno es
 * negativo (III y IV). Va de menos a más: I → II → III → IV → todos a la vez.
 * Errores del plan: creer que el seno no puede ser negativo (n3, n4, n5); confundir cuál es
 * x y cuál es y (todas: la retro dice qué coordenada falló).
 * Respaldo: simulación manipulable con la representación enlazada (Ainsworth, 2006);
 * predecir antes de ver el número (Kapur, 2014); dificultad progresiva.
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { BotonSeguir, CSS_EA, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Circunferencia, Elige, Escena, Ilustrado, Lamina, Portada, Progreso, RetroOF, Teo, barajar, cos, sen, useRonda } from "./comun/triangulos.jsx";

export const CABINAS = [
  { id: "n1", angulo: 60, quien: "la delegada de Chile" },
  { id: "n2", angulo: 150, quien: "el ministro de Perú" },
  { id: "n3", angulo: 210, quien: "la traductora" },
  { id: "n4", angulo: 300, quien: "el fotógrafo" },
  { id: "n5", cuadrantes: [3, 4] },
];
const S = (v) => (v > 0 ? "+" : "−");
const OPCIONES = [["+", "+"], ["−", "+"], ["−", "−"], ["+", "−"]];
function retroSignos(ang, [c, s]) {
  const bc = S(cos(ang)), bs = S(sen(ang));
  const malC = c !== bc, malS = s !== bs;
  if (!malC && !malS) return `Sí: cabina ${bc === "+" ? "a la derecha" : "a la izquierda"} y ${bs === "+" ? "arriba" : "abajo"}.`;
  if (malC && malS) return "Los dos al revés: cos es la x, sen es la y.";
  if (malC) return `cos θ es la x: la cabina está ${bc === "+" ? "a la derecha, +" : "a la izquierda, −"}.`;
  return `sen θ es la y: la cabina está ${bs === "+" ? "arriba, +" : "abajo, −"}.`;
}

export default function H08Noria({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h08-noria";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(CABINAS.length, terminar);
  const [ang, setAng] = useState(0);
  const [llego, setLlego] = useState(false);
  const [fallo, setFallo] = useState(false);
  const [marcados, setMarcados] = useState([]);
  const [marcasQ, setMarcasQ] = useState({});
  const [retroQ, setRetroQ] = useState(null);
  const [intentosQ, setIntentosQ] = useState(0);
  const [opc, setOpc] = useState(() => barajar(OPCIONES));
  const css = CSS_EA + CSS_PR + CSS_GM + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "sobre-boleto", alto: 60 }} mascota={<Teo tamano={150} style={{ flex: "none", margin: "0 -8px" }} />} alto={214}><Ilustrado id="noria" alto={150} className="gm-escena-obj" style={{ flex: "none", marginBottom: 20, maxWidth: 150, height: "auto" }} /></Escena>}
        papel="coordinador de logística de la delegación"
        contexto="La noria del parque de la sede tiene radio 1. Cada cabina está en el punto (cos θ, sen θ) desde el centro."
        reto="Lleva cada cabina a su ángulo y di sus signos." />
    );
  }
  const c = CABINAS[ronda.paso];
  const hecho = ronda.resuelto;
  function mover(g) {
    if (llego || hecho) return;
    setAng(g);
    if (g === c.angulo) setTimeout(() => setLlego(true), 350);
  }
  function seguir() { setLlego(false); setFallo(false); setMarcasQ({}); setRetroQ(null); setMarcados([]); setIntentosQ(0); setOpc(barajar(OPCIONES)); ronda.seguir(); }
  function tocarQ(n) { if (hecho) return; setMarcasQ({}); setRetroQ(null); setMarcados((m) => (m.includes(n) ? m.filter((x) => x !== n) : [...m, n])); }
  function listoQ() {
    const sobra = marcados.filter((n) => !c.cuadrantes.includes(n)), falta = c.cuadrantes.filter((n) => !marcados.includes(n));
    if (!sobra.length && !falta.length) { setRetroQ({ estado: "bien", texto: "Sí: abajo del eje x la y es negativa, en III y IV." }); ronda.anotar(c.id, intentosQ === 0, marcados.sort().join(",")); return; }
    const i = intentosQ + 1; setIntentosQ(i); onFallo?.({ item: c.id });
    setMarcasQ(Object.fromEntries(sobra.map((n) => [n, "mal"])));
    setRetroQ({ estado: "mal", texto: sobra.length ? "Arriba del eje x la y es positiva: ahí sen θ > 0." : `Falta ${falta.map((n) => ["I", "II", "III", "IV"][n - 1]).join(" y ")}: abajo, la y también es negativa.` });
    if (i >= 2) setTimeout(() => { setMarcados(c.cuadrantes); setMarcasQ({}); setRetroQ({ estado: "bien", texto: "Eran III y IV: abajo del eje x, sen θ < 0." }); ronda.anotar(c.id, false, marcados.join(",")); }, 1300);
  }

  if (c.cuadrantes) {
    return (
      <div className="of" data-pieza={id}>
        <style>{CSS_OF}{css}</style>
        <Progreso total={CABINAS.length} resultados={ronda.resultados} />
        <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={104} style={{ justifyContent: "flex-start", gap: 6 }}>
          <div className="tr-ficha of-cae" data-escena>
            <p className="of-rotulo">Última vuelta</p>
            <p>La noria tiene cuatro zonas: los cuadrantes.</p>
          </div>
          <Ilustrado id="noria" alto={70} className="gm-escena-obj" style={{ flex: "none", marginBottom: 20, maxWidth: 72, height: "auto" }} />
        </Escena>
        <Lamina etiqueta="La noria con sus cuatro cuadrantes tocables" rotulo={hecho ? "Donde sen θ < 0" : "Toca cuadrantes (otra vez para quitar)"}>
          <div className="tr-lamina" style={{ maxWidth: 270, margin: "0 auto" }}>
            <Circunferencia angulo={hecho ? 250 : 0} punto={hecho} proyecciones coords={hecho} mostrarAngulo={hecho} cuadrantes={{ marcados, marcas: marcasQ, tocar: tocarQ }} />
          </div>
        </Lamina>
        <h2 className="of-consigna">Toca los cuadrantes donde sen θ es negativo.</h2>
        <RetroOF estado={retroQ?.estado}>{retroQ?.texto}</RetroOF>
        {!hecho && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={listoQ} disabled={!marcados.length || intentosQ >= 2} data-comprobar>Listo</button></BarraAccion>}
        <BotonSeguir ronda={{ ...ronda, seguir }} />
      </div>
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={CABINAS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={66} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={104} style={{ justifyContent: "flex-start", gap: 6 }}>
        <div className="tr-ficha of-cae" key={c.id} data-escena>
          <p className="of-rotulo">Cabina {ronda.paso + 1} de 4</p>
          <p>Sube {c.quien}: cabina a {c.angulo}°.</p>
        </div>
        <Ilustrado id="noria" alto={70} className="gm-escena-obj" style={{ flex: "none", marginBottom: 20, maxWidth: 72, height: "auto" }} />
      </Escena>
      <Lamina etiqueta={`La noria: la cabina está a ${ang}°`} rotulo={llego ? `Cabina en ${c.angulo}°` : "Arrastra la cabina rosa por el borde"}>
        <div className="tr-lamina" style={{ maxWidth: 270, margin: "0 auto" }}>
          <Circunferencia angulo={ang} onCambio={llego || hecho ? null : mover} coords={hecho} proyecciones />
        </div>
      </Lamina>
      {!llego && <h2 className="of-consigna">Arrastra la cabina hasta θ = {c.angulo}°.</h2>}
      {!llego && ang !== 0 && ang !== c.angulo && <p className="of-texto of-texto--2" aria-live="polite">Va en {ang}°.</p>}
      {llego && (
        <>
          <h2 className="of-consigna">¿Qué signos tiene (cos θ, sen θ)?</h2>
          <div className="tr-elige">
            <Elige key={"s" + c.id} etiqueta="Los signos de cos θ y sen θ" correcta={`${S(cos(c.angulo))}${S(sen(c.angulo))}`}
              opciones={opc.map(([a, b]) => ({ id: `${a}${b}`, texto: `(${a}, ${b})`, retro: retroSignos(c.angulo, [a, b]) }))}
              onFallo={() => { setFallo(true); onFallo?.({ item: c.id }); }} onResuelta={({ ok, eleccion }) => ronda.anotar(c.id, ok && !fallo, eleccion)} />
          </div>
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
