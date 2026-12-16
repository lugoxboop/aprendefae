import { useEffect, useRef, useState } from "react";
import Expresion from "./Expresion.jsx";
import { Autoexplicacion, EntradaMate, pegar } from "./piezas.jsx";

/*
 * EJEMPLO RESUELTO PASO A PASO, que se retira (regla 3).
 *
 *   <PasoAPaso pasos={[
 *     { partes, lectura, porque: "≤ 40 palabras" },
 *     { partes, lectura, porque, pregunta: { texto, opciones:[{texto,bien,devolucion}] } },
 *     { partes, lectura, porque, hueco: { ejercicio, etiqueta } },   ← lo escribe el estudiante
 *   ]} onFin={…} />
 *
 * Un paso por toque. La expresión de arriba es UNA sola y se transforma: cada
 * término viaja a su sitio nuevo (Expresion). Arriba, en pequeño, los dos pasos
 * anteriores, para no perder el hilo sin llenar la pantalla a 320 px.
 * En un paso con `hueco`, la expresión no avanza hasta que el estudiante escribe
 * una respuesta equivalente; entonces sí se anima hacia el paso.
 */
export default function PasoAPaso({ pasos, onFin, onPaso, onEstado }) {
  const [i, setI] = useState(0);
  const [resuelto, setResuelto] = useState(() => pasos.map((p) => !p.pregunta && !p.hueco));
  const paso = pasos[i];
  const hueco = paso.hueco && !resuelto[i];
  const visibles = hueco ? pasos[i - 1] : paso;
  const marcar = () => setResuelto((r) => r.map((v, k) => (k === i ? true : v)));
  const ultimo = i === pasos.length - 1;
  /* Quién está a la vista: con un hueco sin resolver se ve el paso anterior (p. ej. la escalera de N4). */
  useEffect(() => { onEstado?.({ i, hueco: Boolean(hueco) }); }, [i, hueco]); // eslint-disable-line react-hooks/exhaustive-deps
  /* El botón del paso no se queda bajo la barra fija: al avanzar o al desbloquearse, se trae a la vista. */
  const boton = useRef(null);
  const listoPaso = resuelto[i];
  useEffect(() => {
    if (i === 0 && !listoPaso) return;
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => boton.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" }), 120);
    return () => clearTimeout(t);
  }, [i, listoPaso]);
  /* Con una autoexplicación abierta el botón está oculto: lo que se trae a la vista es la pregunta. */
  const preg = useRef(null);
  const conPregunta = Boolean(paso.pregunta && !listoPaso);
  useEffect(() => {
    if (!conPregunta) return undefined;
    const suave = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches;
    const t = setTimeout(() => preg.current?.scrollIntoView({ block: "nearest", behavior: suave ? "smooth" : "auto" }), 700);
    return () => clearTimeout(t);
  }, [i, conPregunta]);
  const firma = (p) => p.partes.map((q) => q.tex || q.op || "").join("");
  /* El historial no repite un paso que se ve igual al siguiente (solo cambió la explicación). */
  const previos = pasos.slice(Math.max(0, i - 2), i).map((p, k) => ({ p, n: Math.max(0, i - 2) + k + 1 }))
    .filter(({ p, n }) => firma(p) !== firma(pasos[n] === paso && hueco ? pasos[i - 1] : pasos[n]));
  return (
    <div className="pc-pasos">
      <div className="pc-pizarra">
        {previos.filter(({ p }) => !(hueco && p === visibles)).map(({ p, n }) => (
          <div className="pc-paso-prev" key={n}><span className="pc-paso-num">{n}</span><Expresion partes={p.partes} lectura={p.lectura} chica marcar={false} /></div>
        ))}
        <div className="pc-paso-prev"><span className="pc-paso-num" aria-hidden="true">{hueco ? i : i + 1}</span>
          <Expresion partes={visibles.partes} lectura={visibles.lectura} /></div>
      </div>
      {hueco ? (
        <>
          {!paso.hueco.q && <p className="pc-porque"><strong>Te toca:</strong> {paso.hueco.pide}</p>}
          <EntradaMate q={paso.hueco.q} datos={false} ejercicio={paso.hueco.ejercicio} etiqueta={paso.hueco.q ? "Tu respuesta" : (paso.hueco.etiqueta || "Escribe el paso")} teclas={paso.hueco.teclas ?? true} fraccion={paso.hueco.fraccion} placeholder={paso.hueco.placeholder} onBien={() => setTimeout(marcar, 1400)} />
        </>
      ) : (
        <>
          {paso.porque && <p className="pc-porque">{typeof paso.porque === "string" ? pegar(paso.porque) : paso.porque}</p>}
          {paso.pregunta && <div ref={preg} style={{ scrollMarginBottom: 96 }}><Autoexplicacion key={i} q={paso.pregunta.pregunta ? paso.pregunta : undefined} pregunta={paso.pregunta.texto ?? paso.pregunta.pregunta} opciones={paso.pregunta.opciones} onBien={marcar} /></div>}
        </>
      )}
      <button ref={boton} type="button" className="pc-boton pc-a-la-vista" style={{ flex: "0 0 auto" }} disabled={!resuelto[i] || (ultimo && false)}
        onClick={() => (ultimo ? onFin?.() : (setI(i + 1), onPaso?.(i + 1)))} hidden={(ultimo && !onFin) || hueco || Boolean(paso.pregunta && !resuelto[i])}>
        {ultimo ? "Listo" : "Siguiente paso"}
      </button>
    </div>
  );
}
