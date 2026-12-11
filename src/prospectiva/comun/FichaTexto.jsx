import { useEffect, useId, useRef } from "react";
import { pegar } from "../../precalculo/comun/piezas.jsx";
import "./prospectiva.css";

/*
 * Ficha de definición para materias de texto (Prospectiva y otras sin fórmulas).
 * Misma forma y mismas clases que la Ficha de Precálculo (src/precalculo/comun/piezas.jsx),
 * pero los ejemplos son texto que se parte en renglones a 320 px (la de Precálculo
 * los pasa por KaTeX, que no parte líneas). <dialog> + showModal: Baseline ampliamente
 * disponible; cierra con Esc, con «Cerrar» y tocando fuera.
 *   <FichaTexto titulo="Prospectiva" definicion="…" ejemplos={[{ texto, nota }]} contraejemplos={[…]} />
 */
export default function FichaTexto({ titulo, definicion, fuente, ejemplos = [], contraejemplos = [], boton = "Ver la definición", onAbrir }) {
  const ref = useRef(null);
  const tituloId = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const fuera = (ev) => { if (ev.target === d) d.close(); };
    d.addEventListener("click", fuera);
    return () => d.removeEventListener("click", fuera);
  }, []);
  const abrir = () => {
    const d = ref.current;
    d?.showModal();
    d?.querySelector("h2")?.focus();
    if (d) d.scrollTop = 0;
    onAbrir?.();
  };
  const Item = ({ x, si }) => (
    <div className="pc-ficha-item">
      {si
        ? <svg width="20" height="20" viewBox="0 0 24 24" aria-label="Sí"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="var(--pc-ok)" strokeWidth="2.6" strokeLinecap="round" /></svg>
        : <svg width="20" height="20" viewBox="0 0 24 24" aria-label="No"><path d="M6 6l12 12M18 6L6 18" stroke="var(--pc-err)" strokeWidth="2.6" strokeLinecap="round" /></svg>}
      <div><span>{pegar(x.texto)}</span>{x.nota && <small>{pegar(x.nota)}</small>}</div>
    </div>
  );
  return (
    <>
      <button type="button" className="pc-enlace" onClick={abrir}>{boton}</button>
      <dialog ref={ref} className="pc-ficha" aria-labelledby={tituloId}>
        <div className="pc-ficha-cuerpo">
          <div className="pf-ficha-cabeza">
            <span className="pc-rotulo">Ficha</span>
            <form method="dialog"><button className="pf-x" aria-label="Cerrar la ficha">×</button></form>
          </div>
          <h2 id={tituloId} tabIndex={-1} style={{ outline: "none" }}>{titulo}</h2>
          <p className="pc-ficha-def">{definicion}</p>
          {fuente && <p className="pc-texto-2" style={{ fontSize: 13 }}>{fuente}</p>}
          {ejemplos.length > 0 && <div className="pc-ficha-lista" aria-label="Ejemplos">{ejemplos.map((x, i) => <Item key={"e" + i} x={x} si />)}</div>}
          {contraejemplos.length > 0 && <div className="pc-ficha-lista" aria-label="Contraejemplos">{contraejemplos.map((x, i) => <Item key={"c" + i} x={x} si={false} />)}</div>}
          <form method="dialog"><button className="pc-boton" style={{ width: "100%" }}>Cerrar</button></form>
        </div>
      </dialog>
    </>
  );
}
