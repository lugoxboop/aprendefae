import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Mascota from "../../components/Mascota.jsx";
import { e } from "../comun/Expresion.jsx";
import { Baldosas, TablaProductos } from "../comun/escenas.jsx";
import { Banda, EntradaMate, Ficha, M, Stepper } from "../comun/piezas.jsx";

/*
 * F6 · Trinomio x² + bx + c                etiqueta: pc-fac-trinomio-simple   id: pc26-fac-a06-trinomio-simple
 * Relación entre dos números y dos condiciones → SIMULADOR «la caja de pares»:
 * mueves los dos números y ves en vivo su producto (los cuadritos) y su suma
 * (las tiras), con el piso que cierra solo cuando aciertas. Luego, con signos
 * negativos, el piso deja de servir y se pasa a la TABLA DE PRODUCTOS (plan §1).
 * Error del plan: E-c (buscar que sumen c).
 */

const lado = (n) => ["x", ...Array(n).fill("1")];

function P1Caja({ listo }) {
  const [m, setM] = useState(1);
  const [n, setN] = useState(2);
  const prod = m * n, suma = m + n;
  const ok = prod === 12 && suma === 7;
  const mover = (a, b) => { setM(a); setN(b); if (a * b === 12 && a + b === 7) listo(); };
  const fila = (nom, v, meta) => (
    <div className="pc-dato" style={{ display: "flex", justifyContent: "space-between", padding: "4px 2px" }}>
      <span>{nom}</span><span>{v} {v === meta ? "✓" : "≠"} {meta}</span>
    </div>
  );
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="zorro" puestos={["gorra"]} tamano={120} animo={ok ? "celebra" : "tranquila"} titulo="El zorro, que arma pisos" />
        <p className="pc-globo">Piso de <M t={"\\htmlClass{t-cuad}{x^2}+\\htmlClass{t-lin}{7x}+\\htmlClass{t-cte}{12}"} />. Busca los dos números de los lados.</p>
      </div>
      <div className="pc-pizarra">
        <Baldosas filas={lado(n)} cols={lado(m)} rotuloArriba={`x + ${m}`} rotuloIzq={`x + ${n}`} ancho={260} titulo={`Piso de lados x más ${m} y x más ${n}`} />
      </div>
      <Stepper nombre="primer número" etiqueta="Primer número" valor={m} min={0} max={12} onCambio={(v) => mover(v, n)} />
      <Stepper nombre="segundo número" etiqueta="Segundo número" valor={n} min={0} max={12} onCambio={(v) => mover(m, v)} />
      <div className="pc-pizarra" style={{ padding: "6px 12px" }}>
        {fila(<span>Producto (cuadritos) <span className="t-cte">c</span></span>, prod, 12)}
        {fila(<span>Suma (tiras) <span className="t-lin">b</span></span>, suma, 7)}
      </div>
      {ok && <Banda tipo="bien"><M t="x^2+7x+12 = (x+3)(x+4)" />. Multiplican 12 y suman 7.</Banda>}
    </>
  );
}

const C = (tex, rol) => ({ tex, rol });
const SIGNOS = [
  { partes: e("x^2:cuad#a|-#o1|2x:lin#b|-#o2|15:cte#c"), lectura: "equis al cuadrado menos dos equis menos quince",
    porque: "Hay negativos: ya no hay piso (no existe un área negativa). Usamos la misma cuadrícula sin baldosas: la tabla de productos." },
  { partes: e("x^2:cuad#a|-#o1|2x:lin#b|-#o2|15:cte#c"), lectura: "equis al cuadrado menos dos equis menos quince",
    porque: "Pares que multiplican −15: 1 y −15 · −1 y 15 · 3 y −5 · −3 y 5. ¿Cuál suma −2?",
    pregunta: { texto: "¿Cuál par sirve, y por qué?", opciones: [
      { texto: "3 y −5, porque suman −2.", bien: true, devolucion: "Eso: 3·(−5) = −15 y 3 + (−5) = −2." },
      { texto: "−3 y 5, porque multiplican −15.", bien: false, devolucion: "Multiplican −15, sí, pero suman +2. El del medio es −2x." },
      { texto: "1 y −15, porque es el primero de la lista.", bien: false, devolucion: "Suman −14. Hay que revisar la suma, no el orden." },
    ] } },
  { partes: [{ k: "p1", op: "(" }, { k: "x1", tex: "x", rol: "lin", desde: "a" }, { k: "o1", op: "+" }, { k: "n1", tex: "3", rol: "cte", desde: "c" }, { k: "p2", op: ")" },
      { k: "p3", op: "(" }, { k: "x2", tex: "x", rol: "lin", desde: "a" }, { k: "o2", op: "-" }, { k: "n2", tex: "5", rol: "cte", desde: "c" }, { k: "p4", op: ")" }],
    lectura: "equis más tres, por, equis menos cinco",
    porque: "Comprueba en la tabla: las dos celdas del medio, 3x y −5x, suman −2x." },
];

function P2Signos({ listo }) {
  const [vista, setVista] = useState(false);
  return (
    <>
      <PasoAPaso pasos={SIGNOS} onFin={() => { setVista(true); listo(); }} />
      {vista && (
        <div className="pc-pizarra">
          <TablaProductos titulo="Tabla de productos de x más 3 por x menos 5"
            arriba={[C("x", "lin"), C("+3", "cte")]} izq={[C("x", "lin"), C("-5", "cte")]}
            celdas={[[C("x^2", "cuad"), C("3x", "lin")], [C("-5x", "lin"), C("-15", "cte")]]} />
        </div>
      )}
    </>
  );
}

function P3Tu({ listo }) {
  return (
    <>
      <p className="pc-texto">Tu turno: dos números que <strong>multipliquen −12</strong> y <strong>sumen +1</strong>.</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"\\htmlClass{t-cuad}{x^2} + \\htmlClass{t-lin}{x} - \\htmlClass{t-cte}{12}"} /></div></div>
      <EntradaMate etiqueta="Forma factorizada"
        ejercicio={{
          respuesta: "(x+4)(x-3)",
          alAcertar: "Bien: 4·(−3) = −12 y 4 + (−3) = +1.",
          errores: [
            { codigo: "F6", expresion: "(x-4)(x+3)", mensaje: "Multiplican −12, pero suman −1. Cambia los dos signos." },
            { codigo: "F6", expresion: "(x+6)(x-2)", mensaje: "Multiplican −12, pero suman 4. Busca otro par." },
            { codigo: "E-c", expresion: "(x+12)(x+1)", mensaje: "Buscaste que sumaran −12 o usaste 12 y 1 como lados. Al revés: producto −12, suma +1." },
          ],
        }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
      <Ficha titulo="Trinomio x² + bx + c"
        definicion={<>Si dos números <M t="m" /> y <M t="n" /> cumplen <M t="m\cdot n = c" /> y <M t="m + n = b" />, entonces <M t="x^2 + bx + c = (x+m)(x+n)" />. Si no existen enteros así, no se factoriza con enteros.</>}
        ejemplos={[{ tex: "x^2+7x+12 = (x+3)(x+4)", nota: "3·4 = 12, 3+4 = 7." }, { tex: "x^2-2x-15 = (x+3)(x-5)", nota: "3·(−5) = −15, 3−5 = −2." }]}
        contraejemplos={[{ tex: "x^2+5x+6 \\neq (x+1)(x+6)", nota: "1+6 = 7, no 5 (error E-c)." }, { tex: "x^2+x+1", nota: "Ningún par entero multiplica 1 y suma 1." }]} />
    </>
  );
}

export const F6 = {
  id: "pc26-fac-a06-trinomio-simple",
  etiqueta: "pc-fac-trinomio-simple",
  titulo: "Trinomio x² + bx + c",
  pantallas: [
    { C: P1Caja, titulo: "La caja de pares" },
    { C: P2Signos, titulo: "Con signos negativos" },
    { C: P3Tu, titulo: "Tu turno" },
  ],
};

export default function F6TrinomioSimple(props) {
  return <Aprender rotulo="Factorización · F6" titulo={F6.titulo} etiqueta={F6.etiqueta} pantallas={F6.pantallas} {...props} />;
}
