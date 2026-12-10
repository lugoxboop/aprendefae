/*
 * pc-ea-h01 · ¿CUÁNTO CUESTA LA MISIÓN? (Gen) — A2, evaluar una expresión. Fácil.
 *
 * Ingenio: la receta del presupuesto (plan §1) es una cuenta con huecos:
 * Costo = 850·d + 1 200·p + 3 000. Cada misión trae sus números; el analista
 * los ve CAER en los huecos, con paréntesis (el movimiento del Aprender A2), y
 * escribe el costo. Parte 2, la misma oficina: Teo prueba fórmulas en su hoja de
 * cálculo con números negativos, donde aparecen los errores E-A2 (−x² con x = −3).
 * Respaldo: recuperación (se escribe, no se elige) y señalización (Mayer): el
 * número entra al hueco con su paréntesis, del mismo color que su letra.
 */
import { Fragment, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, PreguntaNumero, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, Hoja, useRonda } from "./comun/presupuesto.jsx";

/* Misiones (miles de pesos, inventadas). */
export const MISIONES = [
  { id: "c1", nombre: "Misión a Quito", d: 4, p: 3, res: 10000, retro: "3 400 + 3 600 + 3 000 = 10 000 mil pesos.",
    tipicos: [{ resp: "7000", retro: "Faltan los 3 000 fijos: van en toda misión." }, { resp: "10350", retro: "Cambiaste d y p: 4 va con los días, 3 con las personas." }] },
  { id: "c2", nombre: "Misión a Lima", d: 2, p: 5, res: 10700, retro: "1 700 + 6 000 + 3 000 = 10 700 mil pesos.",
    tipicos: [{ resp: "7700", retro: "Faltan los 3 000 fijos." }, { resp: "9650", retro: "Cambiaste d y p: d = 2 días, p = 5 personas." }] },
  { id: "c3", nombre: "Misión a Bogotá", d: 10, p: 1, res: 12700, retro: "8 500 + 1 200 + 3 000 = 12 700 mil pesos.",
    tipicos: [{ resp: "9700", retro: "Faltan los 3 000 fijos." }, { resp: "15850", retro: "Cambiaste d y p: d = 10 días, p = 1 persona." }] },
];
/* La hoja de cálculo de Teo: fórmulas con x, a veces negativo (E-A2). */
export const CELDAS = [
  { id: "e1", tex: "2x^2", con: 5, puesto: "2\\cdot(5)^2", res: 50, retro: "Primero la potencia: 5² = 25; luego 2·25 = 50.",
    tipicos: [{ resp: "100", retro: "Elevaste 2·5. El exponente es solo de x: 2·25." }, { resp: "20", retro: "5² es 5·5 = 25, no 5·2." }] },
  { id: "e2", tex: "-x^2", con: -3, puesto: "-(-3)^2", res: -9, retro: "(−3)² = 9 y el menos de afuera queda: −9.",
    tipicos: [{ resp: "9", retro: "El cuadrado es de x, no del menos de afuera: ese menos se queda." }, { resp: "6", retro: "(−3)² es (−3)·(−3) = 9, no 6." }] },
  { id: "e3", tex: "-x^2+2x", con: -3, puesto: "-(-3)^2+2\\cdot(-3)", res: -15, retro: "−9 + (−6) = −15.",
    tipicos: [{ resp: "3", retro: "−(−3)² es −9, no 9." }, { resp: "-3", retro: "2·(−3) es −6: los dos términos restan." }, { resp: "15", retro: "Los dos términos son negativos: el total también." }] },
];

const fmt = (n) => (n < 0 ? `−${-n}` : String(n));
const CSS = `
.h01-escena { display: grid; grid-template-columns: auto 1fr; align-items: end; gap: 4px; padding: 10px 10px 0; }
.h01-receta { font-size: 19px; line-height: 2.1; text-align: center; }
.h01-receta .katex { font-size: 1.25em; }
.h01-lin { color: #0b7d93; font-weight: 700; } .h01-per { color: #6b4fd8; font-weight: 700; } .h01-cte { color: #9a6b00; font-weight: 700; }
.h01-datos { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.h01-dato { padding: 5px 10px; border-radius: 999px; font: 700 14px/1.2 "Geist Mono", monospace; border: 1.5px solid; white-space: nowrap; }
`;

function Hueco({ valor, lleno, clase }) {
  return <span className={`ea-hueco ${clase}`} data-lleno={lleno ? "1" : "0"}>{lleno ? `(${fmt(valor)})` : "?"}</span>;
}

export default function H01CuantoCuesta({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [puestos, setPuestos] = useState(false);
  const total = MISIONES.length + CELDAS.length;
  const ronda = useRonda(total, terminar);
  const id = pieza?.id ?? "pc-ea-h01-cuanto-cuesta";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="maleta" alto={92} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="calculadora" alto={84} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="Cada misión cuesta 850 por día, 1 200 por persona y 3 000 fijos (miles de pesos, cifras inventadas). d = días, p = personas."
        reto="Pon los números en los huecos y calcula el costo." />
    );
  }

  const enMision = ronda.paso < MISIONES.length;
  const m = enMision ? MISIONES[ronda.paso] : null;
  const c = enMision ? null : CELDAS[ronda.paso - MISIONES.length];
  const item = enMision ? m.id : c.id;
  const resolver = ({ ok, respuesta }) => ronda.anotar(item, ok, respuesta);
  const seguir = () => { setPuestos(false); ronda.seguir(); };

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={total} resultados={ronda.resultados} />
      <div className="of-escena h01-escena" data-escena>
        <Teo tamano={112} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ marginBottom: -6 }} />
        <div style={{ paddingBottom: 12 }}>
          <p className="of-rotulo">{enMision ? m.nombre : "La hoja de cálculo de Teo"}</p>
          <div className="h01-datos" style={{ justifyContent: "flex-start", marginTop: 6 }}>
            {enMision ? (
              <>
                <span className="h01-dato" style={{ color: "#4FC9E0", borderColor: "#4FC9E0" }}>d = {m.d} días</span>
                <span className="h01-dato" style={{ color: "#B9A4FF", borderColor: "#B9A4FF" }}>p = {m.p} personas</span>
              </>
            ) : <span className="h01-dato" style={{ color: "#4FC9E0", borderColor: "#4FC9E0" }}>x = {fmt(c.con)}</span>}
          </div>
        </div>
      </div>
      <Hoja rotulo={enMision ? "Presupuesto (miles de pesos)" : "Celda B2"} key={item}>
        <div className="h01-receta" aria-label={enMision ? `Costo = 850 por ${m.d} más 1 200 por ${m.p} más 3 000` : `Fórmula ${c.tex} con x = ${c.con}`}>
          {enMision ? (
            <>Costo = <span className="h01-lin">850·</span><Hueco valor={m.d} lleno={puestos} clase="ea-lin" /> + <span className="h01-per">1 200·</span><Hueco valor={m.p} lleno={puestos} clase="ea-cuad" /> + <span className="h01-cte">3 000</span></>
          ) : (
            <>{puestos ? <Formula tex={`${c.puesto}\\;=\\;?`} /> : <Formula tex={`${c.tex.replace(/x/g, "\\boxed{\\,x\\,}")}`} />}</>
          )}
        </div>
      </Hoja>
      {!puestos ? (
        <>
          <h2 className="of-consigna">{enMision ? "Pon los números en los huecos." : `Pon x = ${fmt(c.con)} en la fórmula.`}</h2>
          <BotonPoner onClick={() => setPuestos(true)} />
        </>
      ) : (
        <>
          <h2 className="of-consigna">{enMision ? "¿Cuánto cuesta la misión?" : "¿Qué número muestra la celda?"}</h2>
          <PreguntaNumero key={"q" + item} pedida={enMision ? m.res : c.res} tipicos={enMision ? m.tipicos : c.tipicos} conFraccion={false}
            retroBien={enMision ? m.retro : c.retro} etiqueta={enMision ? "Costo en miles de pesos" : "Valor de la celda"}
            retroDistinto="Haz primero las potencias, luego los productos y al final las sumas." onResuelta={resolver} onFallo={() => onFallo?.({ item })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

function BotonPoner({ onClick }) {
  return (
    <Fragment>
      <button type="button" className="of-boton of-boton--primario" onClick={onClick} data-poner style={{ justifySelf: "stretch" }}>Poner los números (con paréntesis)</button>
    </Fragment>
  );
}
