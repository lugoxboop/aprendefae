/*
 * c1-exp-h04 · ENCUENTRA EL ERROR (Gen) — L5 leyes de los logaritmos. Medio, 25 FP. (M2)
 *
 * Ingenio: el pasante (conejo) hizo cuentas con logaritmos para el informe de la campaña. En
 * cada hoja de su libreta hay UN renglón con una ley inventada. El analista toca el renglón
 * malo y después elige cómo arreglarlo. Al final el gato lo comprueba con la calculadora: dos
 * números distintos donde el pasante puso «=» (refutar con números, como el Aprender L5).
 * Errores del plan: E-L2 log(x + y) = log x + log y (b1), E-L3 log x / log y = log(x − y) o
 * log(x/y) (b2, b4) y (log x)ⁿ = n log x al revés (b3). Cada renglón bueno tocado tiene su
 * retro («este sí vale porque…»), y cada arreglo falso la suya.
 * Progresión: base 10 con números redondos (b1, b2) → potencia (b3) → base 2, error en el
 * renglón del medio (b4).
 * Respaldo: encontrar errores en ejemplos resueltos (Große y Renkl, 2007; M2 de la skill);
 * refutar con un contraejemplo numérico (Durkin y Rittle-Johnson, 2012).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, Conejo, Elige, Escena, Gato, Ilustrado, PAPEL, Portada, Progreso, Renglones, RetroOF, barajar, useRonda } from "./comun-hacer.jsx";

export const HOJAS = [
  { id: "b1", tarea: "Votos de dos barrios: 100 y 10. El pasante sumó sus log.", mala: 2,
    renglones: [
      { tex: "\\log 100 = 2", dice: "log 100 = 2", por: "Bien: 10² = 100." },
      { tex: "\\log 10 = 1", dice: "log 10 = 1", por: "Bien: 10¹ = 10." },
      { tex: "\\log 100 + \\log 10 = \\log 110", dice: "log 100 + log 10 = log 110" },
    ],
    arreglos: [
      { id: "a", texto: "= log 1000 = 3", retro: "Suma de log = log del producto: 100 · 10 = 1000." },
      { id: "b", texto: "= log 110 ≈ 2,04", retro: "Eso es lo que escribió: el log de la suma no es la suma de log." },
      { id: "c", texto: "= log 90 ≈ 1,95", retro: "Restar no arregla nada: la suma de log es el log del producto." },
    ], correcta: "a",
    gato: [["\\log 100 + \\log 10", "2 + 1 = 3"], ["\\log 110", "≈ 2,04"]] },
  { id: "b2", tarea: "Comparó dos cifras de difusión dividiendo sus log.", mala: 2,
    renglones: [
      { tex: "\\log 100 = 2", dice: "log 100 = 2", por: "Bien: 10² = 100." },
      { tex: "\\log 10 = 1", dice: "log 10 = 1", por: "Bien: 10¹ = 10." },
      { tex: "\\dfrac{\\log 100}{\\log 10} = \\log 90", dice: "log 100 dividido log 10 = log 90" },
    ],
    arreglos: [
      { id: "a", texto: "= 2 / 1 = 2", retro: "Se dividen los dos resultados: 2 entre 1 da 2." },
      { id: "b", texto: "= log 10 = 1", retro: "Eso es log(100/10). Aquí se dividen los log, no los números." },
      { id: "c", texto: "= log 90 ≈ 1,95", retro: "Ninguna ley convierte un cociente de log en log de la resta." },
    ], correcta: "a",
    gato: [["\\dfrac{\\log 100}{\\log 10}", "2 ÷ 1 = 2"], ["\\log 90", "≈ 1,95"]] },
  { id: "b3", tarea: "Mil afiches son 10³. El pasante sacó su log.", mala: 0,
    renglones: [
      { tex: "\\log 10^{3} = (\\log 10)^{3}", dice: "log de 10 al cubo = (log 10) al cubo" },
      { tex: "= 1^{3}", dice: "= 1 al cubo", por: "Con su renglón 1, este paso sí sigue: log 10 = 1." },
      { tex: "= 1", dice: "= 1", por: "1³ = 1 es cierto; el error viene de antes." },
    ],
    arreglos: [
      { id: "a", texto: "log 10³ = 3 · log 10 = 3", retro: "El exponente baja a multiplicar: 3 · 1 = 3." },
      { id: "b", texto: "log 10³ = log 30", retro: "10³ es 1000, no 30: el cubo no es «por 3»." },
      { id: "c", texto: "log 10³ = (log 3)¹⁰", retro: "Base y exponente no se cambian de lugar." },
    ], correcta: "a",
    gato: [["\\log 1000", "3"], ["(\\log 10)^3", "1"]] },
  { id: "b4", tarea: "Cuentas en base 2 de la noticia falsa: 4 y 8 personas.", mala: 1,
    renglones: [
      { tex: "\\log_2 4 + \\log_2 8 = \\log_2 32", dice: "log base 2 de 4 + log base 2 de 8 = log base 2 de 32", por: "Bien: suma de log, log del producto: 4 · 8 = 32." },
      { tex: "\\log_2 32 - \\log_2 4 = \\log_2 28", dice: "log base 2 de 32 − log base 2 de 4 = log base 2 de 28" },
      { tex: "\\log_2 28 \\approx 4{,}81", dice: "log base 2 de 28 ≈ 4,81", por: "La cuenta de este renglón está bien; el error está antes." },
    ],
    arreglos: [
      { id: "a", texto: "= log₂ 8 = 3", retro: "Resta de log = log del cociente: 32 ÷ 4 = 8." },
      { id: "b", texto: "= log₂ 32 / log₂ 4", retro: "Eso divide los log; la resta es el log del cociente." },
      { id: "c", texto: "= log₂ 28 ≈ 4,81", retro: "Es su error: el log de la resta no es la resta de log." },
    ], correcta: "a",
    gato: [["\\log_2 32 - \\log_2 4", "5 − 2 = 3"], ["\\log_2 28", "≈ 4,81"]] },
];

export default function H04EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-exp-h04-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(HOJAS.length, terminar);
  const h = HOJAS[ronda.paso];
  const [marcas, setMarcas] = useState({});
  const [hallado, setHallado] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [arreglos, setArreglos] = useState(() => barajar(HOJAS[0].arreglos));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libreta-anillada", alto: 92 }} mascota={<Conejo tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 84 }} alto={214} />}
        papel={PAPEL}
        contexto="El pasante hizo con logaritmos las cuentas del informe. En cada hoja usó una ley que no existe. Cifras de ejemplo."
        reto="Toca el renglón con el error y arréglalo." />
    );
  }

  const listo = ronda.resuelto;
  function tocar(k) {
    if (hallado || listo) return;
    if (k === h.mala) { setMarcas((m) => ({ ...m, [k]: "mal" })); setHallado(true); setRetro(null); return; }
    setFallos((f) => f + 1); onFallo?.({ item: h.id, paso: "renglon" });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: `${h.renglones[k].por} Busca otro renglón.` });
  }
  function arreglado({ ok }) { ronda.anotar(h.id, ok && fallos === 0, "arreglo"); }
  function seguir() {
    const sig = HOJAS[ronda.paso + 1];
    setMarcas({}); setHallado(false); setFallos(0); setRetro(null);
    if (sig) setArreglos(barajar(sig.arreglos));
    ronda.seguir();
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={HOJAS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={h.id}>
        <Conejo tamano={64} animo={listo ? "feliz" : "quieta"} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Hoja {ronda.paso + 1} de {HOJAS.length}</p>
          <p className="eo-frase">{h.tarea}</p>
        </div>
      </div>
      <Renglones renglones={h.renglones} marcas={marcas} onTocar={tocar} deshabilitado={hallado || listo} />
      {!hallado && <h2 className="of-consigna">Toca el renglón con el error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {hallado && (
        <>
          {!listo && <h2 className="of-consigna">¿Cómo queda bien ese renglón?</h2>}
          <Elige key={h.id + "e"} opciones={arreglos} correcta={h.correcta} onResuelta={arreglado} onFallo={() => onFallo?.({ item: h.id, paso: "arreglo" })} etiqueta="Arreglos" />
        </>
      )}
      {listo && (
        <div className="eo-gato of-cae" data-gato>
          <Gato tamano={70} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4, display: "flex", gap: 6, alignItems: "center" }}><Ilustrado id="calculadora" alto={22} /> El gato lo comprueba</p>
            {h.gato.map(([tex, val]) => <p key={tex} className="of-texto" style={{ fontSize: 16 }}><Formula tex={tex} /> → <b>{val}</b></p>)}
            <p className="of-texto" style={{ fontSize: 14, color: "#F28B6A" }}>≠ No dan lo mismo: la ley del pasante es falsa.</p>
          </div>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

