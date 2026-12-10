import { Aprender, T, F, E, S, P, K, Respuesta, Enunciado, PasoAPaso } from "../../comun/base.jsx";

/* I2 · A = P(1 + r/n)^{nt}: qué es cada letra, con su color y su unidad. */

const FORM = `${S("A")} = ${K("P")}\\left(1 + \\dfrac{${P("r")}}{n}\\right)^{n${E("t")}}`;
const LETRAS = [
  { l: "A", c: "var(--t-cuad)", d: "monto final (lo que sale)" },
  { l: "P", c: "var(--t-cte)", d: "capital inicial (principal)" },
  { l: "r", c: "var(--t-fac)", d: "tasa anual, en decimal: 6 % = 0,06" },
  { l: "n", c: "var(--c1-ink)", d: "veces por año que se capitaliza" },
  { l: "t", c: "var(--t-lin)", d: "años (lo que entra)" },
];

function P1({ listo, onFallo }) {
  return (
    <>
      <div className="c1-pizarra"><F t={FORM} bloque /></div>
      <div className="c1-tramos" role="list" aria-label="Las letras">
        {LETRAS.map((x) => <div key={x.l} role="listitem" className="c1-tramo c1-tramo--fila" style={{ "--c": x.c }}><b style={{ color: x.c }}>{x.l}</b> {x.d}</div>)}
      </div>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${K("P")} = 200,\\ ${P("r")} = 0{,}06`, porque: "Deuda de 200 (miles de millones) al 6 % anual, capitalizable mes a mes, 5 años.",
          pregunta: { texto: "¿Por qué r = 0,06 y no 6?", opciones: [
            { texto: "Porque 6 % es 6/100 = 0,06.", bien: true, devolucion: "Exacto. Con r = 6, la deuda se multiplicaría por 1,5 cada mes." },
            { texto: "Da igual: es la misma tasa.", bien: false, devolucion: "No da igual: 1 + 6/12 = 1,5 (50 % al mes). 1 + 0,06/12 = 1,005." },
          ] } },
        { tex: `n = 12,\\ ${E("t")} = 5`, porque: "Mes a mes: 12 veces al año, durante 5 años." },
        { tex: `${S("A")} = 200\\,(1{,}005)^{60}`, porque: "r/n = 0,06/12 = 0,005 y n·t = 60 meses." },
        { tex: `${S("A")} \\approx ${S("269{,}8")}`, porque: "Unos 269,8 miles de millones." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <T>Un fondo de 1.000 millones al 5 % anual, capitalizable cada trimestre, durante 3 años.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${K("P")} = 1000,\\ ${P("r")} = 0{,}05`, porque: "Los datos del fondo." },
        { tex: `n = 4,\\ ${E("t")} = 3`, porque: "Trimestral: 4 veces al año, 3 años." },
        { tex: `${S("A")} = 1000\\,(1{,}0125)^{12}`, porque: "0,05/4 = 0,0125 y 4·3 = 12 trimestres." },
        { tex: `${S("A")} \\approx ${S("1160{,}75")}`, hueco: { tipo: "numero", pide: "calcula A con dos decimales (1,0125¹² ≈ 1,16075).", correcta: 1000 * 1.0125 ** 12, tolerancia: 0.06,
          tipicos: [{ resp: 1000 * 1.05 ** 3, mensaje: "Capitalizaste una vez al año. Aquí son 4: (1,0125)¹²." }, { resp: 1150, mensaje: "Eso es interés simple: 1000 + 3·50." }], alAcertar: "Bien: unos 1.160,75 millones." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres tesorero de una gobernación." situacion="Ahorras 80 millones al 9 % anual, capitalizable mensualmente, durante 2 años."
        datos={`${S("A")} = ${K("80")}\\left(1 + \\tfrac{${P("0{,}09")}}{12}\\right)^{24}`} pregunta="¿Cuánto tendrás, en millones? (dos decimales)" />
      <Respuesta tipo="numero" correcta={80 * 1.0075 ** 24} tolerancia={0.06} onBien={listo} onFallo={onFallo} alAcertar="Exacto: 80·1,0075²⁴ ≈ 95,68 millones."
        tipicos={[{ resp: 80 * 1.09 ** 2, mensaje: "Capitalizaste una vez al año: 80·1,09². Aquí es mensual: n = 12." }, { resp: 80 * (1.09 / 12) ** 24, mensaje: "Pusiste (1 + r)/n. Es 1 + r/n: 1 + 0,0075." }]} />
    </>
  );
}

export default function I2Formula({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Interés compuesto · I2" titulo="La fórmula del interés compuesto" etiqueta="calculo-1/interes-compuesto" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Cada letra", C: P1 }, { titulo: "Te falta uno", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
