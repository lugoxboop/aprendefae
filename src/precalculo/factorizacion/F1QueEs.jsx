import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import Expresion, { e } from "../comun/Expresion.jsx";
import { Baldosas, LeyendaBaldosas } from "../comun/escenas.jsx";
import { Banda, EntradaMate, Ficha, M, Stepper } from "../comun/piezas.jsx";

/*
 * F1 · Factorizar: del área a los lados     etiqueta: pc-fac-que-es   id: pc26-fac-a01-que-es
 * Idea: factorizar es la distributiva al revés — tienes el área, buscas los lados.
 * Formato: simulador (relación área ↔ lados) + problema antes de la explicación
 * (Kapur, productive failure) + concreto → dibujo → símbolos con el mismo color
 * (CRA; Fyfe, McNeil y Borjas, 2014). Mascota fiel: el zorro arma un piso.
 */

const fila = (n) => ["x", ...Array(n).fill("1")];

function areaTex(a, b) {
  const s = a + b, p = a * b;
  return `\\htmlClass{t-cuad}{x^2} + \\htmlClass{t-lin}{${s === 1 ? "" : s}x} + \\htmlClass{t-cte}{${p}}`;
}

function P1Problema({ listo }) {
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const tiras = a + b, cuadritos = a * b;
  const ok = tiras === 3 && cuadritos === 2;
  const cambiar = (na, nb) => { setA(na); setB(nb); if (na + nb === 3 && na * nb === 2) listo(); };
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={120} animo={ok ? "celebra" : "tranquila"} titulo="El zorro, que arma pisos" />
        <p className="pc-globo">Me llegaron 1 baldosa grande, 3 tiras y 2 cuadritos. Quiero un piso <strong>rectangular</strong> con todas.</p>
      </div>
      <div className="pc-pizarra">
        <Baldosas filas={fila(b)} cols={fila(a)} rotuloArriba={`x + ${a}`} rotuloIzq={`x + ${b}`} titulo={`Rectángulo de lados x más ${a} y x más ${b}`} />
        <LeyendaBaldosas />
      </div>
      <Stepper nombre="lado de arriba" etiqueta={<>Lado de arriba: <M t={`x + ${a}`} /></>} valor={a} min={0} max={4} onCambio={(v) => cambiar(v, b)} />
      <Stepper nombre="lado izquierdo" etiqueta={<>Lado izquierdo: <M t={`x + ${b}`} /></>} valor={b} min={0} max={4} onCambio={(v) => cambiar(a, v)} />
      <p className="pc-texto-2 pc-dato">Tiras: usas {tiras} de 3 · Cuadritos: usas {cuadritos} de 2</p>
      {ok
        ? <Banda tipo="bien">¡Cerró! Los lados miden <M t="x+1" /> y <M t="x+2" />. Acabas de factorizar.</Banda>
        : <Banda tipo="casi">{tiras !== 3 ? "Las tiras no cuadran." : "Las tiras cuadran; los cuadritos no."} Mueve los lados.</Banda>}
    </>
  );
}

const DESARROLLADA = e("x^2:cuad#sq|+#o1|3x:lin#l|+#o2|2:cte#c");
const FACTORIZADA = [
  { k: "pa", op: "(" }, { k: "fx1", tex: "x", rol: "lin", desde: "sq" }, { k: "o3", op: "+" }, { k: "c1", tex: "1", rol: "cte", desde: "l" }, { k: "pc", op: ")" },
  { k: "pa2", op: "(" }, { k: "fx2", tex: "x", rol: "lin", desde: "l" }, { k: "o4", op: "+" }, { k: "c2", tex: "2", rol: "cte", desde: "c" }, { k: "pc2", op: ")" },
];
const DESARROLLADA_DESDE = [
  { k: "sq", tex: "x^2", rol: "cuad", desde: "fx1" }, { k: "o1", op: "+" }, { k: "l", tex: "3x", rol: "lin", desde: "fx2" }, { k: "o2", op: "+" }, { k: "c", tex: "2", rol: "cte", desde: "c2" },
];

function P2Pelicula({ listo }) {
  const [forma, setForma] = useState("area");
  const [veces, setVeces] = useState(0);
  const ir = (f) => { if (f === forma) return; setForma(f); const v = veces + 1; setVeces(v); if (v >= 2) listo(); };
  const partes = forma === "lados" ? FACTORIZADA : veces === 0 ? DESARROLLADA : DESARROLLADA_DESDE;
  return (
    <>
      <div className="pc-pizarra" style={{ display: "grid", gap: 10 }}>
        <Baldosas conMonton filas={fila(2)} cols={fila(1)} armado={forma === "lados"} rotuloArriba="x + 1" rotuloIzq="x + 2" titulo={forma === "lados" ? "Baldosas armadas en rectángulo" : "Baldosas sueltas en un montón"} />
        <Expresion partes={partes} lectura={forma === "lados" ? "equis más uno, por, equis más dos" : "equis al cuadrado más tres equis más dos"} />
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <button type="button" className="pc-boton" disabled={forma === "lados"} onClick={() => ir("lados")}>Factorizar</button>
        <button type="button" className="pc-boton pc-boton-2" disabled={forma === "area"} onClick={() => ir("area")} style={{ flex: 1 }}>Desarrollar</button>
      </div>
      <p className="pc-porque"><strong>Desarrollar:</strong> de los lados al área. <strong>Factorizar:</strong> del área a los lados. Es la propiedad distributiva leída al revés.</p>
    </>
  );
}

function P3Equivalentes({ listo }) {
  const [x, setX] = useState(2);
  const [movido, setMovido] = useState(0);
  const f = (x + 1) * (x + 2), d = x * x + 3 * x + 2;
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="gato" puestos={["gafas"]} tamano={120} animo="tranquila" titulo="El gato, que comprueba con números" />
        <p className="pc-globo">¿Factorizar cambió el valor? Pruébalo con varios x.</p>
      </div>
      <div className="pc-pizarra" style={{ display: "grid", gap: 8 }}>
        <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`(\\htmlClass{t-lin}{${x}}+\\htmlClass{t-cte}{1})(\\htmlClass{t-lin}{${x}}+\\htmlClass{t-cte}{2}) = ${f}`} /></div>
        <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`\\htmlClass{t-cuad}{${x}^2}+\\htmlClass{t-lin}{3\\cdot ${x}}+\\htmlClass{t-cte}{2} = ${d}`} /></div>
      </div>
      <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={0} max={9} onCambio={(v) => { setX(v); const m = movido + 1; setMovido(m); if (m >= 3) listo(); }} />
      <p className="pc-texto">Siempre dan lo mismo: son <strong>expresiones equivalentes</strong>. Factorizar no cambia el valor; cambia la forma.</p>
      <Ficha titulo="Factorizar"
        definicion={<>Factorizar una expresión es escribirla como un <strong>producto</strong> de factores, equivalente a la original. La última operación de la forma factorizada es una multiplicación.</>}
        ejemplos={[
          { tex: "x^2+3x+2 = (x+1)(x+2)", nota: "Producto de dos factores." },
          { tex: "6x+9 = 3(2x+3)", nota: "Factor común 3." },
        ]}
        contraejemplos={[
          { tex: "x(x+3)+2", nota: "La última operación es una suma: no está factorizada." },
          { tex: "x^2+3x+2 = x(x+3)", nota: "Es un producto, pero no es equivalente: se perdió el 2." },
        ]} />
    </>
  );
}

function P4TuTurno({ listo }) {
  const [fallos, setFallos] = useState(0);
  const [bien, setBien] = useState(false);
  const [ver, setVer] = useState(false);
  return (
    <>
      <p className="pc-texto">Ahora tú: arma en tu cabeza el piso de <M t={"\\htmlClass{t-cuad}{x^2}+\\htmlClass{t-lin}{5x}+\\htmlClass{t-cte}{6}"} /> y escribe sus lados como producto.</p>
      <div className="pc-pizarra">
        <Baldosas conMonton filas={fila(3)} cols={fila(2)} armado={bien || ver} rotuloArriba="x + 2" rotuloIzq="x + 3" titulo={bien || ver ? "Piso armado: lados x más 2 y x más 3" : "Baldosas en un montón: una grande, cinco tiras y seis cuadritos"} />
      </div>
      <EntradaMate etiqueta="Forma factorizada" placeholder="(x+…)(x+…)"
        ejercicio={{
          respuesta: "(x+2)(x+3)",
          alAcertar: "Bien: (x+2)(x+3). Los números multiplican 6 (los cuadritos) y suman 5 (las tiras).",
          errores: [
            { codigo: "E-c", expresion: "(x+1)(x+6)", mensaje: "1 y 6 multiplican 6, pero suman 7: te sobran tiras. Necesitas dos números que sumen 5." },
            { codigo: "E-c", expresion: "(x+1)(x+5)", mensaje: "Buscaste que sumaran 6. Al revés: multiplican 6 (cuadritos) y suman 5 (tiras)." },
            { codigo: "E-c", expresion: "(x+5)(x+6)", mensaje: "Usaste el 5 y el 6 como lados. Los lados son dos números que multiplican 6 y suman 5." },
          ],
        }}
        onIntento={(r) => { if (r.estado === "bien") { setBien(true); listo(); } else setFallos((f) => f + 1); }} />
      {fallos >= 2 && !bien && !ver && <button type="button" className="pc-enlace" onClick={() => { setVer(true); listo(); }}>Ver el piso armado</button>}
      {ver && !bien && <Banda tipo="casi">Los lados son <M t="x+2" /> y <M t="x+3" />: 2·3 = 6 cuadritos y 2+3 = 5 tiras.</Banda>}
    </>
  );
}

export const F1 = {
  id: "pc26-fac-a01-que-es",
  etiqueta: "pc-fac-que-es",
  titulo: "Factorizar: del área a los lados",
  pantallas: [
    { C: P1Problema, titulo: "Arma el piso" },
    { C: P2Pelicula, titulo: "La misma película, al revés" },
    { C: P3Equivalentes, titulo: "¿Cambió el valor?" },
    { C: P4TuTurno, titulo: "Tu turno" },
  ],
};

export default function F1QueEs(props) {
  return <Aprender rotulo="Factorización · F1" titulo={F1.titulo} etiqueta={F1.etiqueta} pantallas={F1.pantallas} {...props} />;
}
