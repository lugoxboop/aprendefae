import { useEffect, useRef, useState } from "react";
import "./precalculo.css";

/*
 * Marco de un Aprender de Noether: una idea por pantalla.
 *   <Aprender rotulo="Factorización · F2" titulo="…" etiqueta="pc-fac-comun" pantallas={[P1, P2…]} />
 * Cada pantalla es un componente que recibe { listo(): void } y llama listo()
 * cuando el estudiante ya hizo lo que la pantalla pide (predijo, comprobó…).
 * Si la pantalla declara `libre: true`, «Siguiente» está activo desde el inicio.
 * `etiqueta` es el concepto para el botón «¿Te perdiste?» y el diagnóstico.
 */
export default function Aprender({ rotulo, titulo, etiqueta, pantallas, onFin, claro = false }) {
  const [i, setI] = useState(0);
  const [hechas, setHechas] = useState(() => pantallas.map((p) => Boolean(p.libre)));
  const zona = useRef(null);
  const P = pantallas[i];
  const ultima = i === pantallas.length - 1;
  useEffect(() => {
    zona.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [i]);
  const listo = () => setHechas((h) => (h[i] ? h : h.map((v, k) => (k === i ? true : v))));
  return (
    <div className={`pc${claro ? " pc-claro" : ""}`} data-etiqueta={etiqueta}>
      <main className="pc-aprender">
        <div className="pc-cabeza">
          <span className="pc-rotulo">{rotulo}</span>
          <div className="pc-progreso" aria-label={`Pantalla ${i + 1} de ${pantallas.length}`}>
            {pantallas.map((_, k) => <span key={k} data-hecho={k < i ? "1" : undefined} data-actual={k === i ? "1" : undefined} />)}
          </div>
        </div>
        <section className="pc-pantalla" ref={zona} tabIndex={-1} aria-labelledby="pc-titulo" style={{ outline: "none" }}>
          <h1 id="pc-titulo" className="pc-titulo">{P.titulo || titulo}</h1>
          <P.C key={i} listo={listo} />
        </section>
        <div className="pc-pie">
          {i > 0 && <button type="button" className="pc-boton pc-boton-2" onClick={() => setI(i - 1)} aria-label="Pantalla anterior">Atrás</button>}
          <button type="button" className="pc-boton" disabled={!hechas[i]} onClick={() => (ultima ? onFin?.() : setI(i + 1))}>
            {ultima ? "Terminar" : "Siguiente"}
          </button>
        </div>
      </main>
    </div>
  );
}
