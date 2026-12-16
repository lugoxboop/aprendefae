/*
 * pc-ec-h11 · REPASO DEL SALÓN (Gen) — práctica mezclada T4 (factorización), T5 (fracciones
 * algebraicas) y T6 (ecuaciones). Medio.
 *
 * Ingenio: cierra la cumbre y Teo cuadra las últimas seis cuentas del salón,
 * cada una de un tipo distinto, en orden aleatorio y con la MISMA respuesta
 * (fichas de soluciones o «No tiene solución»), para que la interfaz no delate
 * el tipo: lo que se practica es DECIDIR qué hacer (M3). Cada caso lleva su
 * etiqueta de tema solo DESPUÉS de responder (para el panel docente y para
 * que el estudiante vea qué tipo era). Estilo Saber Pro: situación corta con
 * todos los datos y una sola pregunta.
 * Respaldo: práctica intercalada (Rohrer y Taylor, 2007); recuperación espaciada
 * (el repaso a los 2 y 7 días lo agenda la plataforma, se pide a Erwin).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, Teo, barajar } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { CSS_SO, PreguntaSoluciones } from "./comun/soluciones.jsx";

export const CASOS = [
  { id: "r1", tema: "T6 · ecuación lineal", objeto: "reloj-pared", caso: "El alquiler del salón cuadra con esta cuenta, con x en horas.", tex: "3(x-2)=x+4", pedida: [5],
    tipicos: [{ resp: [1], retro: "3(x − 2) = 3x − 6: el 3 multiplica también al 2." }, { resp: [3], retro: "Revisa: 3x − 6 = x + 4 → 2x = 10." }], bien: "x = 5: 3x − 6 = x + 4, 2x = 10." },
  { id: "r2", tema: "T4 · factorización", objeto: "estiba-sillas", caso: "Las sillas del salón se acomodan en filas según esta ecuación.", tex: "x^2-9x+20=0", pedida: [4, 5],
    tipicos: [{ resp: [-4, -5], retro: "(x − 4)(x − 5) = 0 da x = 4 y x = 5: cambia el signo." }], falta: { 4: "Falta x = 4.", 5: "Falta x = 5." }, bien: "4 y 5: (x − 4)(x − 5) = 0." },
  { id: "r3", tema: "T6 · lineal con fracciones", objeto: "taza-cafe", caso: "Un tercio y un sexto del café del salón suman 5 kilos.", tex: "\\dfrac{x}{3}+\\dfrac{x}{6}=5", pedida: [10],
    tipicos: [{ resp: ["5/2"], retro: "Por 6 también el 5: 2x + x = 30." }, { resp: ["10/3"], retro: "Por 6: 2x + x = 30, así que 3x = 30." }], bien: "x = 10: por 6, 2x + x = 30." },
  { id: "r4", tema: "T5 · simplificar antes", objeto: "mesa-conferencias", caso: "El costo por mesa quedó como una fracción con x. Simplifícala antes de resolver.", tex: "\\dfrac{x^2-4}{x-2}=10", pedida: [8],
    tipicos: [{ resp: [8, 2], retro: "x = 2 anula el denominador: es una solución extraña." }, { resp: [12], retro: "(x² − 4)/(x − 2) = x + 2, no x − 2." }], sobra: { 2: "x = 2 anula x − 2: no existe." }, bien: "x = 8: queda x + 2 = 10, con x ≠ 2." },
  { id: "r5", tema: "T6 · discriminante", objeto: "pantalla-proyeccion", caso: "Teo revisa si algún ancho x del pasillo cumple esta ecuación.", tex: "x^2+4x+7=0", pedida: [],
    tipicos: [{ resp: [-2], retro: "Con x = −2: 4 − 8 + 7 = 3, no 0. D = 16 − 28 < 0." }], bien: "No tiene: D = 16 − 28 = −12 < 0." },
  { id: "r6", tema: "T6 · ecuación con fracciones", objeto: "fajo-formularios", caso: "Los formularios se reparten entre dos grupos según esta igualdad.", tex: "\\dfrac{3}{x-1}=\\dfrac{6}{x+1}", pedida: [3],
    tipicos: [{ resp: [-3], retro: "3(x + 1) = 6(x − 1): 3x + 3 = 6x − 6, x = 3." }, { resp: [1], retro: "x = 1 anula x − 1: nunca sirve." }], bien: "x = 3: 3(x + 1) = 6(x − 1), y 3 no anula nada." },
];

const CSS = `
.h11-caso { position: relative; padding: 14px; border-radius: 14px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35); display: grid; gap: 8px; }
.h11-caso .katex { color: #121418; }
.h11-caso p { margin: 0; font-size: 16px; line-height: 1.45; padding-right: 64px; }
.h11-caso .h11-ec { font-size: 24px; text-align: center; }
.h11-obj { position: absolute; top: 8px; right: 8px; }
.h11-tema { justify-self: start; padding: 2px 8px; border-radius: 6px; border: 1.5px solid #6b4fd8; color: #4b31b8; font: 700 12px/1.4 Geist, sans-serif; background: #eee8ff; }
`;

export default function H11RepasoSalon({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => barajar(CASOS));
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-ec-h11-repaso-salon";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_SO + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="salon-comunal" alto={92} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={160} animo="feliz" style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="carpeta-argollas" alto={74} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Cierra la cumbre. Teo cuadra las seis cuentas finales del salón, cada una de un tipo distinto. Mira qué es antes de operar."
        reto="Resuelve cada cuenta: escribe todas las soluciones." />
    );
  }

  const c = orden[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_SO}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Teo tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12, minWidth: 0 }}>
          <p className="of-rotulo">Cuenta {ronda.paso + 1} de {orden.length}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>Cierre del salón (cifras inventadas).</p>
        </div>
      </div>
      <div className="h11-caso of-cae" key={c.id} data-escena>
        <Ilustrado id={c.objeto} alto={54} className="h11-obj" />
        <p>{c.caso}</p>
        <div className="h11-ec"><Formula tex={c.tex} /></div>
        {ronda.resuelto && <span className="h11-tema of-cae">Era: {c.tema}</span>}
      </div>
      {!ronda.resuelto && <h2 className="of-consigna">¿Qué x la cumplen?</h2>}
      <PreguntaSoluciones key={"q" + c.id} pedida={c.pedida} tipicos={c.tipicos} falta={c.falta} sobra={c.sobra} retroBien={c.bien}
        onResuelta={({ ok, respuesta }) => ronda.anotar(c.id, ok, respuesta)} onFallo={() => onFallo?.({ item: c.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
