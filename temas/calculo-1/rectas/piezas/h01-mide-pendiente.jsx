/*
 * c1-rec-h01 · MIDE LA PENDIENTE (Gen) — R2 pendiente (y R1 plano). Fácil, 10 FP.
 *
 * Ingenio: Teo trae dos años del presupuesto de un programa del ministerio (cifras de
 * ejemplo). El analista ARRASTRA los puntos A y B a su lugar en el plano (x = años desde
 * 2020, y = miles de millones). Cuando quedan bien, aparece el ESCALÓN entre ellos: avance
 * Δx (cian, horizontal) y subida Δy (violeta, a guiones, vertical), con su número. Luego
 * escribe m = Δy/Δx. El escalón dibujado repite el escalón ilustrado de la escena: la
 * pendiente es «cuánto sube por cada paso que avanza» (plan §1).
 * Distinto de Precálculo h05 (allí la recta ya está y se arrastra por ella): aquí el
 * analista arma los puntos desde los datos, lo que entrena R1 (no invertir (x, y)).
 * Errores del plan: E-R1 (Δx/Δy) en s1, s3 y s4; «pendiente negativa al revés» en s2;
 * restar en desorden (B − A arriba, A − B abajo) en s4, con los puntos dados al revés.
 * R1: si un punto queda en (y, x), la retro lo dice.
 * Progresión: entera que sube → entera que baja → fraccionaria → negativa fraccionaria con
 * los puntos en desorden.
 * Respaldo: construir la representación antes de calcular (generación, Slamecka y Graf,
 * 1978); color y forma iguales para Δ y su número (Mayer, señalización); recuperación al
 * escribir m (Roediger y Karpicke, 2006).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_C1R, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Escena, Ilustrado, PAPEL, Pizarra, Portada, PreguntaNumero, Progreso, RetroOF, Teo, escalon, useRonda } from "./comun-hacer.jsx";

export const DATOS = [
  { id: "s1", titulo: "Bibliotecas", frase: "En 2021 tuvo 4 mil millones; en 2023, 10.", A: { x: 1, y: 4 }, B: { x: 3, y: 10 }, x: [0, 6], y: [0, 12],
    inicio: { A: { x: 5, y: 1 }, B: { x: 6, y: 2 } }, pedida: 3,
    tipicos: [{ resp: "1/3", retro: "Al revés: Δy va arriba. 6/2 = 3." }, { resp: "6", retro: "Ese es Δy. Falta dividir entre Δx = 2." }, { resp: "2", retro: "Ese es Δx. m = Δy/Δx = 6/2." }],
    bien: "Sube 6 en 2 años: 3 mil millones por año." },
  { id: "s2", titulo: "Subsidio de transporte", frase: "En 2020 tuvo 9 mil millones; en 2023, 3.", A: { x: 0, y: 9 }, B: { x: 3, y: 3 }, x: [0, 6], y: [0, 12],
    inicio: { A: { x: 5, y: 11 }, B: { x: 6, y: 11 } }, pedida: -2,
    tipicos: [{ resp: "2", retro: "Baja hacia la derecha: la pendiente es negativa." }, { resp: "-1/2", retro: "Al revés: Δy/Δx = −6/3." }, { resp: "-6", retro: "Ese es Δy. Falta dividir entre Δx = 3." }],
    bien: "Baja 6 en 3 años: m = −2 por año." },
  { id: "s3", titulo: "Museos", frase: "En 2020 tuvo 2 mil millones; en 2024, 5.", A: { x: 0, y: 2 }, B: { x: 4, y: 5 }, x: [0, 6], y: [0, 8],
    inicio: { A: { x: 5, y: 7 }, B: { x: 6, y: 7 } }, pedida: "3/4",
    tipicos: [{ resp: "4/3", retro: "Al revés: sube 3 en 4 de avance, 3/4." }, { resp: "3", retro: "Sube 3, pero en 4 años: 3/4." }, { resp: "4", retro: "Ese es Δx. Va abajo: Δy/Δx = 3/4." }],
    bien: "Sube 3 en 4 años: m = 3/4 por año." },
  { id: "s4", titulo: "Fondo de emergencias", frase: "Punto A: 2 mil millones en 2024. Punto B: 8 en 2020.", A: { x: 4, y: 2 }, B: { x: 0, y: 8 }, x: [0, 6], y: [0, 10],
    inicio: { A: { x: 6, y: 9 }, B: { x: 5, y: 9 } }, pedida: "-3/2",
    tipicos: [{ resp: "3/2", retro: "Si arriba restas 8 − 2, abajo va 0 − 4: −3/2." }, { resp: "-2/3", retro: "Al revés: Δy = −6 arriba, Δx = 4 abajo." }, { resp: "-6", retro: "Ese es Δy. Falta dividir entre Δx = 4." }],
    bien: "De 2020 a 2024 baja 6: m = −6/4 = −3/2." },
];

const CSS = `
.h01r-pasos { display: flex; gap: 8px; justify-content: center; margin: 6px 0 0; font: 600 13px/1.3 "Geist Mono", monospace; color: #B6BBC5; flex-wrap: wrap; }
.h01r-formula { text-align: center; font-size: 21px; margin: 4px 0 0; }
`;

const igual = (p, q) => p.x === q.x && p.y === q.y;
const par = (p) => `(${p.x}, ${p.y})`.replace(/-/g, "−");

export default function H01MidePendiente({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-rec-h01-mide-pendiente";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(DATOS.length, terminar);
  const d = DATOS[ronda.paso];
  const [pts, setPts] = useState(DATOS[0].inicio);
  const [ubicados, setUbicados] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_C1R + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "papel-milimetrado", alto: 84 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "escalones-madera", alto: 96 }} alto={214} />}
        papel={PAPEL}
        contexto="El ministerio anota su presupuesto por año (cifras de ejemplo). En el plano, x son los años desde 2020; y, miles de millones."
        reto="Ubica los dos años y mide la pendiente." />
    );
  }

  function mover(k, p) { if (ubicados) return; setRetro(null); setPts((s) => ({ ...s, [k]: p })); }
  function comprobarPuntos() {
    for (const k of ["A", "B"]) {
      const p = pts[k], meta = d[k];
      if (igual(p, meta)) continue;
      setFallos((f) => f + 1); onFallo?.({ item: d.id });
      if (p.x === meta.y && p.y === meta.x) { setRetro({ estado: "mal", texto: `${k} quedó en (y, x). Primero el año: ${par(meta)}.` }); return; }
      setRetro({ estado: "mal", texto: `${k} va en ${par(meta)}: ${meta.x} a la derecha, ${meta.y} arriba.` }); return;
    }
    setUbicados(true); setRetro({ estado: "bien", texto: "Ahí están. Mira el escalón entre los dos." });
  }
  function seguir() {
    const sig = DATOS[ronda.paso + 1];
    if (sig) setPts(sig.inicio);
    setUbicados(false); setFallos(0); setRetro(null); ronda.seguir();
  }

  const recta = ubicados ? (() => { const m = (d.B.y - d.A.y) / (d.B.x - d.A.x); return [{ m, b: d.A.y - m * d.A.x, color: "p", ancho: 2.5 }]; })() : [];
  const dx = d.B.x - d.A.x, dy = d.B.y - d.A.y;
  const [P, Q] = d.A.x <= d.B.x ? [d.A, d.B] : [d.B, d.A];

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={DATOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={100} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "escalones-madera", alto: 66, abajo: 24 }} alto={128} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Programa {ronda.paso + 1} · {d.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Presupuesto (cifras de ejemplo).</p>
        </div>
      </Escena>
      <div className="c1r-dato of-cae" key={d.id}>
        <Ilustrado id="libro-contable" alto={50} />
        <div>
          <p className="c1r-frase">{d.frase}</p>
          <div className="c1r-fichas">
            <span className="c1r-ficha" data-ok={ubicados ? "1" : undefined}>A = {par(d.A)}</span>
            <span className="c1r-ficha" data-ok={ubicados ? "1" : undefined}>B = {par(d.B)}</span>
          </div>
        </div>
      </div>
      <Pizarra x={d.x} y={d.y} alto={280} rotuloX="x años" rotuloY="y"
        titulo={ubicados ? `Puntos A ${par(d.A)} y B ${par(d.B)}; escalón Δx = ${dx}, Δy = ${dy}` : `Plano: arrastra A y B. A está en ${par(pts.A)}, B en ${par(pts.B)}`}
        puntos={ubicados
          ? [{ id: "A", ...d.A, color: "k", etiqueta: "A" }, { id: "B", ...d.B, color: "k", etiqueta: "B" }]
          : [{ id: "A", ...pts.A, color: "k", etiqueta: "A", nombre: "Punto A" }, { id: "B", ...pts.B, color: "k", etiqueta: "B", nombre: "Punto B" }]}
        arrastrables={ubicados ? [] : ["A", "B"]} onMover={mover}
        rectas={recta} segmentos={ubicados ? escalon(d.A, d.B) : []}
        leyenda={ubicados ? [{ texto: "Δx avance", color: "#4FC9E0" }, { texto: "Δy subida", color: "#B9A4FF", guion: true }, { texto: "la recta", color: "#F592CF" }] : null}>
        {ubicados && (
          <p className="h01r-formula of-cae" aria-hidden="true">
            <Formula tex={`m = \\dfrac{\\color{#B9A4FF}{\\Delta y}}{\\color{#4FC9E0}{\\Delta x}} = \\dfrac{${Q.y} - ${P.y}}{${Q.x} - ${P.x}}`.replace(/- -/g, "+ ")} />
          </p>
        )}
      </Pizarra>
      {!ubicados && (
        <>
          <h2 className="of-consigna">Arrastra A y B a su lugar.</h2>
          <p className="h01r-pasos" aria-hidden="true"><span>A ahora: {par(pts.A)}</span><span>B ahora: {par(pts.B)}</span></p>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobarPuntos} data-comprobar-puntos>Comprobar los puntos</button></BarraAccion>
        </>
      )}
      {ubicados && (
        <>
          {!ronda.resuelto && <RetroOF estado="bien">{retro?.texto}</RetroOF>}
          <h2 className="of-consigna">¿Cuánto vale la pendiente m?</h2>
          <PreguntaNumero key={"q" + d.id} pedida={d.pedida} tipicos={d.tipicos} retroBien={d.bien} etiqueta="La pendiente m"
            onResuelta={({ ok, respuesta }) => ronda.anotar(d.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: d.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
