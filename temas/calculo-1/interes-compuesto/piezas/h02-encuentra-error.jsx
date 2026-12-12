/*
 * c1-int-h02 · ENCUENTRA EL ERROR (Gen) — I2 la fórmula A = P(1 + r/n)ⁿᵗ. Medio, 25 FP. (M2)
 *
 * Ingenio: el pasante (conejo) calculó en su libreta lo que deberá el país en cuatro deudas. En
 * cada hoja hay UN renglón malo. El analista toca el renglón y elige el arreglo. Al final el gato
 * lo comprueba con la calculadora y el visual lo hace tangible: dos PILAS DE MONEDAS lado a lado,
 * la del pasante y la de verdad, cada una con su altura proporcional al monto (si el pasante dijo
 * 43.200 donde son 231,5, su pila se sale del marco; si dijo «casi 0», su pila no existe).
 * Errores del plan: E-I1 r = 5 en vez de 0,05 (b1), E-I2 (1 + r)/n (b2); además n·t sumado en vez
 * de multiplicado (b3) y el interés simple disfrazado, P(1 + r/n · nt) (b4).
 * Cada renglón bueno tocado tiene su retro («este sí vale porque…»), y cada arreglo falso la suya.
 * Progresión: el error en el renglón 1 (b1) → en el 2 (b2, b3) → en el 3, el más escondido (b4).
 * Hilo: la deuda pública (plan §1); mismo papel que h01.
 * Respaldo: encontrar errores en ejemplos resueltos (Große y Renkl, 2007; M2 de la skill);
 * refutar con un contraejemplo numérico (Durkin y Rittle-Johnson, 2012).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_IC, CSS_OF, CSS_PR, Conejo, Elige, EscenaM, Gato, IlustradoM, PAPEL, Portada, Progreso, Renglones, RetroOF, barajar, d, useRonda } from "./comun-hacer.jsx";

export const HOJAS = [
  { id: "b1", tarea: "Deuda de 200 (miles de millones) al 5 % anual, 3 años.", mala: 0,
    renglones: [
      { tex: "r = 5", dice: "r = 5" },
      { tex: "A = 200\\,(1 + 5)^{3}", dice: "A = 200 por (1 + 5) al cubo", por: "Con su renglón 1, este paso sí sigue." },
      { tex: "A = 43\\,200", dice: "A = 43 200", por: "6³ = 216 y 200 · 216 = 43 200: la cuenta sigue; el error viene de antes." },
    ],
    arreglos: [
      { id: "a", texto: "r = 0,05", retro: "5 % es 5/100 = 0,05: la deuda crece 1,05 cada año." },
      { id: "b", texto: "r = 0,5", retro: "0,5 es 50 %. 5 % es 5/100 = 0,05." },
      { id: "c", texto: "r = 1,05", retro: "1,05 ya es 1 + r. La tasa sola es 0,05." },
    ], correcta: "a",
    suyo: 43200, real: 200 * 1.05 ** 3, gato: "200 \\cdot 1{,}05^{3}" },
  { id: "b2", tarea: "Deuda de 100 al 12 % anual, capitalizable cada mes, 1 año.", mala: 1,
    renglones: [
      { tex: "r = 0{,}12,\\; n = 12", dice: "r = 0,12 y n = 12", por: "Bien: 12 % es 0,12 y mes a mes son 12 veces." },
      { tex: "A = 100\\left(\\dfrac{1 + 0{,}12}{12}\\right)^{12}", dice: "A = 100 por ((1 + 0,12) dividido 12) a la 12" },
      { tex: "A \\approx 0", dice: "A casi 0", por: "Con su renglón 2 da casi 0: la cuenta sigue; el error está antes." },
    ],
    arreglos: [
      { id: "a", texto: "A = 100(1 + 0,12/12)¹²", retro: "Solo r se reparte entre n: 1 + 0,01 cada mes." },
      { id: "b", texto: "A = 100(1 + 0,12)¹² / 12", retro: "Eso capitaliza al 12 % cada mes. Se divide r, no el monto." },
      { id: "c", texto: "A = 100(1 + 12/12)¹²", retro: "Usaste r = 12: la deuda se duplicaría cada mes." },
    ], correcta: "a",
    suyo: 0, real: 100 * 1.01 ** 12, gato: "100 \\cdot 1{,}01^{12}" },
  { id: "b3", tarea: "Deuda de 300 al 8 % anual, capitalizable cada trimestre, 5 años.", mala: 1,
    renglones: [
      { tex: "\\tfrac{r}{n} = \\tfrac{0{,}08}{4} = 0{,}02", dice: "r sobre n = 0,08 entre 4 = 0,02", por: "Bien: el 8 % se reparte en 4 trimestres." },
      { tex: "n \\cdot t = 4 + 5 = 9", dice: "n por t = 4 + 5 = 9" },
      { tex: "A = 300\\,(1{,}02)^{9} \\approx 358{,}5", dice: "A = 300 por 1,02 a la 9, unos 358,5", por: "1,02⁹ está bien calculado; el exponente viene mal de antes." },
    ],
    arreglos: [
      { id: "a", texto: "n · t = 4 · 5 = 20", retro: "4 trimestres por año, 5 años: 20 capitalizaciones." },
      { id: "b", texto: "n · t = 5", retro: "Eso cuenta solo los años. Cada año capitaliza 4 veces." },
      { id: "c", texto: "n · t = 4/5", retro: "No se divide: son 4 capitalizaciones en cada uno de 5 años." },
    ], correcta: "a",
    suyo: 300 * 1.02 ** 9, real: 300 * 1.02 ** 20, gato: "300 \\cdot 1{,}02^{20}" },
  { id: "b4", tarea: "Fondo de 500 al 6 % anual, capitalizable cada semestre, 4 años.", mala: 2,
    renglones: [
      { tex: "\\tfrac{r}{n} = \\tfrac{0{,}06}{2} = 0{,}03", dice: "r sobre n = 0,06 entre 2 = 0,03", por: "Bien: el 6 % se reparte en 2 semestres." },
      { tex: "n \\cdot t = 2 \\cdot 4 = 8", dice: "n por t = 2 por 4 = 8", por: "Bien: 8 semestres en 4 años." },
      { tex: "A = 500\\,(1 + 0{,}03 \\cdot 8) = 620", dice: "A = 500 por (1 + 0,03 por 8) = 620" },
    ],
    arreglos: [
      { id: "a", texto: "A = 500 · 1,03⁸", retro: "El 8 va de exponente: se multiplica por 1,03 ocho veces." },
      { id: "b", texto: "A = 500 · 1,03 · 8", retro: "Eso multiplica por 8 una sola vez: 4120, ni cerca." },
      { id: "c", texto: "A = 500 + 1,03⁸", retro: "El capital multiplica, no se suma: A = P · (1 + r/n)ⁿᵗ." },
    ], correcta: "a",
    suyo: 620, real: 500 * 1.03 ** 8, gato: "500 \\cdot 1{,}03^{8}" },
];

/* Dos pilas de monedas proporcionales al monto (la del pasante puede salirse del marco). */
function Pilas({ suyo, real }) {
  const tope = real * 1.6; const H = 120;
  const alto = (v) => Math.max(0, Math.min(H + 26, (v / tope) * H));
  const sale = suyo > tope;
  const pila = (v, quien, mal) => (
    <div className="ic-pila" data-quien={quien}>
      <div className="ic-pila-col" style={{ height: H }}>
        {v > 0 && <div className="ic-pila-monedas of-cae" style={{ height: alto(v), borderColor: mal ? "#F28B6A" : "#4FC2B2" }} aria-hidden="true">
          <IlustradoM id="pila-monedas" alto={Math.max(24, Math.min(alto(v), 120))} style={{ margin: "0 auto" }} />
        </div>}
        {mal && sale && <span className="ic-sale" aria-hidden="true">↑ se sale</span>}
      </div>
      <p className="ic-pila-rot"><b>{quien}</b><span>{v === 0 ? "≈ 0" : v > 9999 ? Math.round(v).toLocaleString("es-CO") : `≈ ${d(v, 1)}`}</span></p>
    </div>
  );
  return (
    <div className="ic-pilas" role="img" aria-label={`El pasante dijo ${d(suyo, 1)}; de verdad son ${d(real, 1)}`}>
      {pila(suyo, "el pasante", true)}
      {pila(real, "de verdad", false)}
    </div>
  );
}

const CSS_H02 = `
.ic-pilas { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 10px 8px 6px; border-radius: 12px; background: #141a26; border: 1.5px solid #2c3a55; }
.ic-pila { display: grid; gap: 4px; justify-items: center; }
.ic-pila-col { position: relative; width: 100%; display: flex; align-items: flex-end; justify-content: center; border-bottom: 3px solid #3A3F49; }
.ic-pila-monedas { width: 78%; display: flex; align-items: flex-end; justify-content: center; border-bottom: 4px solid; overflow: visible; }
.ic-sale { position: absolute; top: -6px; left: 50%; transform: translateX(-50%); font: 700 12px/1 "Geist Mono", monospace; color: #F28B6A; }
.ic-pila-rot { margin: 0; display: grid; justify-items: center; font-size: 13px; color: #C9CED6; }
.ic-pila-rot span { font: 700 16px/1.2 "Geist Mono", monospace; color: #F4F5F7; }
`;

export default function H02EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-int-h02-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(HOJAS.length, terminar);
  const h = HOJAS[ronda.paso];
  const [marcas, setMarcas] = useState({});
  const [hallado, setHallado] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [arreglos, setArreglos] = useState(() => barajar(HOJAS[0].arreglos));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_IC + CSS_H02;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<EscenaM izq={{ id: "pila-monedas", alto: 92 }} mascota={<Conejo tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "edificio-gobierno", alto: 90 }} alto={214} />}
        papel={PAPEL}
        contexto="El pasante calculó lo que deberá el país en cuatro deudas. En cada hoja hay un renglón malo. Cifras de ejemplo."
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
          <div style={{ minWidth: 0 }}>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato lo comprueba</p>
            <p className="of-texto" style={{ fontSize: 16 }}><Formula tex={h.gato} /> ≈ <b>{d(h.real, 1)}</b></p>
          </div>
        </div>
      )}
      {listo && <Pilas suyo={h.suyo} real={h.real} />}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
