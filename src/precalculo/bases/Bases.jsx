import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import PasoAPaso from "../comun/PasoAPaso.jsx";
import Mascota from "../../components/Mascota.jsx";
import Expresion, { e } from "../comun/Expresion.jsx";
import { Baldosas, LeyendaBaldosas } from "../comun/escenas.jsx";
import { Autoexplicacion, Banda, EntradaMate, Ficha, M, Stepper } from "../comun/piezas.jsx";

/*
 * Bases B1–B7 de la cadena hasta «qué es una igualdad» (plan §3).
 * Cada nodo: un Aprender corto (2 pantallas), su etiqueta fu-* para el mapa de
 * bases y el botón «¿Te perdiste?» (Célula A), y su práctica corta (Gen).
 * Misma estética y mismos colores que los Aprender de factorización.
 */

const Gato = ({ texto }) => (
  <div className="pc-fila-mascota">
    <Mascota especie="gato" puestos={["gafas"]} tamano={120} animo="tranquila" titulo="El gato, que comprueba con números" />
    <p className="pc-globo">{texto}</p>
  </div>
);
const unos = (n) => Array(n).fill("1");

/* ── B1 · Variable y expresión ─────────────────────────────────────── */
function B1P1({ listo }) {
  const [x, setX] = useState(2);
  const [n, setN] = useState(0);
  return (
    <>
      <p className="pc-texto">La letra es <strong>un número</strong> que todavía no sabemos, o que puede ser cualquiera. <M t="3x" /> significa 3 por ese número.</p>
      <div className="pc-pizarra" style={{ display: "grid", gap: 8 }}>
        <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`2x = 2\\cdot ${x} = ${2 * x}`} /></div>
        <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`x^2 = ${x}\\cdot ${x} = ${x * x}`} /></div>
      </div>
      <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={0} max={6} onCambio={(v) => { setX(v); const k = n + 1; setN(k); if (k >= 2) listo(); }} />
      <p className="pc-texto-2">{2 * x === x * x ? "Aquí coinciden… pero cambia x: no son lo mismo." : "2x suma la x dos veces; x² la multiplica por sí misma."}</p>
    </>
  );
}
const PARTES_B1 = (que) => [
  { k: "a", tex: "4x^2", rol: "cuad", marca: que === "terminos" ? 1 : 0 }, { k: "o1", op: "-" },
  { k: "b", tex: "3x", rol: "lin", marca: que === "terminos" ? 1 : 0 }, { k: "o2", op: "+" }, { k: "c", tex: "7", rol: "cte", marca: que === "terminos" || que === "constante" ? 1 : 0 },
];
function B1P2({ listo }) {
  const [que, setQue] = useState(null);
  const [vistos, setVistos] = useState(new Set());
  const ver = (q) => { setQue(q); const s = new Set(vistos); s.add(q); setVistos(s); if (s.size >= 2) listo(); };
  const txt = { terminos: "Términos: las partes que se suman o restan. Aquí hay tres.", constante: "Constante: el término sin x. Aquí, 7.", coef: "Coeficiente: el número que multiplica a la x. En 4x² es 4; en −3x es −3." };
  return (
    <>
      <div className="pc-pizarra"><Expresion partes={que === "coef" ? [{ k: "a", tex: "\\boxed{4}x^2", rol: "cuad" }, { k: "o1", op: "-" }, { k: "b", tex: "\\boxed{3}x", rol: "lin" }, { k: "o2", op: "+" }, { k: "c", tex: "7", rol: "cte" }] : PARTES_B1(que)} lectura="cuatro equis al cuadrado menos tres equis más siete" /></div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {[["terminos", "Términos"], ["coef", "Coeficientes"], ["constante", "Constante"]].map(([k, l]) => (
          <button key={k} type="button" className="pc-boton pc-boton-2 pc-boton-chico" aria-pressed={que === k} style={que === k ? { borderColor: "var(--pc-accent)" } : undefined} onClick={() => ver(k)}>{l}</button>
        ))}
      </div>
      {que && <p className="pc-porque">{txt[que]}</p>}
      <Ficha titulo="Variable, término y coeficiente"
        definicion={<>Una <strong>variable</strong> (x) representa un número. Un <strong>término</strong> es un producto de números y variables; los términos se suman para formar una <strong>expresión</strong>. El <strong>coeficiente</strong> es el número que multiplica a la variable.</>}
        ejemplos={[{ tex: "3x = 3\\cdot x", nota: "Coeficiente 3." }, { tex: "x^2 = x\\cdot x", nota: "Exponente 2: la x dos veces multiplicada." }]}
        contraejemplos={[{ tex: "2x \\neq x^2", nota: "Solo coinciden en x = 0 y x = 2." }]} />
    </>
  );
}
export const B1 = { id: "fu26-b1-variable", etiqueta: "fu-variable-expresion", titulo: "Variable y expresión",
  pantallas: [{ C: B1P1, titulo: "La letra es un número" }, { C: B1P2, titulo: "Las partes de una expresión" }] };

/* ── B2 · Expresiones equivalentes ─────────────────────────────────── */
function B2P1({ listo }) {
  const [x, setX] = useState(0);
  const [pred, setPred] = useState(false);
  const a = (x + 1) ** 2, b = x * x + 1;
  return (
    <>
      <Gato texto={<>¿<M t="(x+1)^2" /> y <M t="x^2+1" /> son la misma expresión? Predice y luego prueba.</>} />
      <Autoexplicacion pregunta="Predice" opciones={[
        { texto: "Sí, son equivalentes.", bien: false, devolucion: "Pruébalo abajo con varios valores." },
        { texto: "No.", bien: true, devolucion: "Compruébalo abajo: basta un valor donde no coincidan." },
      ]} onBien={() => setPred(true)} />
      <div className="pc-pizarra" style={{ display: "grid", gap: 6 }}>
        <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`(${x}+1)^2 = ${a}`} /></div>
        <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`${x}^2+1 = ${b}`} /></div>
      </div>
      <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={0} max={5} onCambio={(v) => { setX(v); if (v !== 0) listo(); }} />
      {x === 0 ? <Banda tipo="casi">Con x = 0 coinciden. ¿Ya está demostrado? Prueba otro valor.</Banda>
        : <Banda tipo="error">Con x = {x}: {a} ≠ {b}. Un solo valor que falle basta: no son equivalentes.{pred ? "" : ""}</Banda>}
    </>
  );
}
function B2P2() {
  return (
    <>
      <div className="pc-pizarra" style={{ display: "grid", gap: 8 }}>
        <div className="pc-expr"><M t="2(x+3) \equiv 2x+6" /></div>
        <div className="pc-expr pc-chica"><M t="(x+1)^2 \not\equiv x^2+1" /></div>
      </div>
      <p className="pc-porque">Dos expresiones son <strong>equivalentes</strong> si dan lo mismo <strong>para todo x</strong>. Para decir que no, basta un valor. Para decir que sí, no basta probar: se demuestra con álgebra (la distributiva).</p>
      <Ficha titulo="Expresiones equivalentes"
        definicion={<>Dos expresiones son equivalentes si toman el mismo valor para cualquier valor de la variable. Factorizar y desarrollar producen expresiones equivalentes.</>}
        ejemplos={[{ tex: "x^2+3x+2 \\equiv (x+1)(x+2)", nota: "Iguales para todo x." }]}
        contraejemplos={[{ tex: "(x+1)^2 \\not\\equiv x^2+1", nota: "Con x = 1: 4 ≠ 2." }]} />
    </>
  );
}
export const B2 = { id: "fu26-b2-equivalencia", etiqueta: "fu-equivalencia", titulo: "Expresiones equivalentes",
  pantallas: [{ C: B2P1, titulo: "¿Son la misma?" }, { C: B2P2, titulo: "Para todo x", libre: true }] };

/* ── B3 · Propiedad distributiva ───────────────────────────────────── */
function B3P1({ listo }) {
  const [a, setA] = useState(3);
  const [b, setB] = useState(2);
  const [dist, setDist] = useState(false);
  const partes = dist
    ? [{ k: "a1", tex: `${a}`, rol: "fac", desde: "a" }, { k: "x", tex: "x", rol: "lin" }, { k: "o", op: "+" }, { k: "a2", tex: `${a}\\cdot`, rol: "fac", desde: "a" }, { k: "b", tex: `${b}`, rol: "cte" }, { k: "eq", op: "=" }, { k: "r1", tex: `${a}x`, rol: "lin" }, { k: "o2", op: "+" }, { k: "r2", tex: `${a * b}`, rol: "cte" }]
    : [{ k: "a", tex: `${a}`, rol: "fac" }, { k: "p1", op: "(" }, { k: "x", tex: "x", rol: "lin" }, { k: "o", op: "+" }, { k: "b", tex: `${b}`, rol: "cte" }, { k: "p2", op: ")" }];
  return (
    <>
      <p className="pc-texto">Un rectángulo de alto <M t={`\\htmlClass{t-fac}{${a}}`} /> y ancho <M t={`x+${b}`} />, partido en dos: su área se puede contar entera o por partes.</p>
      <div className="pc-pizarra" style={{ display: "grid", gap: 10 }}>
        <Baldosas filas={unos(a)} cols={["x", ...unos(b)]} rolLadoIzq="fac" rotuloArriba={`x + ${b}`} rotuloIzq={`${a}`} titulo={`Rectángulo de ${a} por x más ${b}`} />
        <LeyendaBaldosas />
        <Expresion partes={partes} lectura={dist ? `${a} equis más ${a * b}` : `${a} por equis más ${b}`} />
      </div>
      <Stepper nombre="alto" etiqueta="Alto" valor={a} min={1} max={4} onCambio={(v) => { setA(v); setDist(false); }} />
      <Stepper nombre="número del ancho" etiqueta="Número del ancho" valor={b} min={1} max={4} onCambio={(v) => { setB(v); setDist(false); }} />
      <button type="button" className="pc-boton" style={{ flex: "0 0 auto" }} disabled={dist} onClick={() => { setDist(true); listo(); }}>Distribuir</button>
      {dist && <p className="pc-porque">El {a} multiplica a <strong>los dos</strong> trozos: a x y a {b}. Por eso <M t={`${a}(x+${b}) = ${a}x + ${a * b}`} />.</p>}
    </>
  );
}
function B3P2({ listo }) {
  return (
    <>
      <p className="pc-texto">Tu turno: desarrolla (quita el paréntesis).</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"\\htmlClass{t-fac}{4}(\\htmlClass{t-lin}{x}+\\htmlClass{t-cte}{5})"} /></div></div>
      <EntradaMate etiqueta="Forma desarrollada" ejercicio={{ respuesta: "4x+20", pideFactorizada: false,
        alAcertar: "Bien: el 4 multiplica a la x y al 5. Factorizar es hacer este camino al revés.",
        errores: [{ codigo: "B3", expresion: "4x+5", mensaje: "El 4 solo multiplicó a la x. También multiplica al 5: es todo el ancho del rectángulo." }] }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
      <Ficha titulo="Propiedad distributiva" definicion={<><M t="a(b+c) = ab + ac" />. Multiplicar por una suma es multiplicar cada sumando y sumar. Leída al revés, es el factor común.</>}
        ejemplos={[{ tex: "3(x+2) = 3x+6", nota: "El 3 llega a los dos." }]} contraejemplos={[{ tex: "2(x+3) \\neq 2x+3", nota: "El 2 no llegó al 3." }]} />
    </>
  );
}
export const B3 = { id: "fu26-b3-distributiva", etiqueta: "fu-distributiva", titulo: "La propiedad distributiva",
  pantallas: [{ C: B3P1, titulo: "Un rectángulo partido" }, { C: B3P2, titulo: "Tu turno" }] };

/* ── B4 · Potencias ────────────────────────────────────────────────── */
const B4PASOS = [
  { partes: e("x^2:cuad#a|·#d|x^3:lin#b"), lectura: "equis al cuadrado por equis al cubo", porque: "Un exponente cuenta cuántas veces se multiplica la x por sí misma." },
  { partes: [{ k: "p1", op: "(" }, ...e("x:cuad#a1|·#d1|x:cuad#a2"), { k: "p2", op: ")" }, { k: "d", op: "·" }, { k: "p3", op: "(" }, ...e("x:lin#b1|·#d2|x:lin#b2|·#d3|x:lin#b3"), { k: "p4", op: ")" }].map((p) => ((p.k || "").startsWith("a") ? { ...p, desde: "a" } : (p.k || "").startsWith("b") ? { ...p, desde: "b" } : p)),
    lectura: "equis por equis, por, equis por equis por equis", porque: "x² son 2 equis multiplicadas; x³ son 3." },
  { partes: [{ k: "r", tex: "x^5", rol: "fac", desde: "a1" }], lectura: "equis a la quinta", porque: "En total, 2 + 3 = 5 equis multiplicadas: x⁵.",
    pregunta: { texto: "¿Por qué se suman los exponentes y no se multiplican?", opciones: [
      { texto: "Porque se cuentan las x que se multiplican: 2 + 3 = 5.", bien: true, devolucion: "Eso. x²·x³ = x⁵, no x⁶ (error E-j)." },
      { texto: "Porque es la regla y ya.", bien: false, devolucion: "La regla sale de contar: cuéntalas en el paso anterior." },
      { texto: "Se multiplican: x⁶.", bien: false, devolucion: "x⁶ serían 6 equis; arriba hay 5. Ese es el error E-j." },
    ] } },
];
function B4P1({ listo }) { return <PasoAPaso pasos={B4PASOS} onFin={listo} />; }
function B4P2({ listo }) {
  const [x, setX] = useState(3);
  return (
    <>
      <Gato texto={<>¿<M t="2x^2" /> y <M t="(2x)^2" /> son lo mismo?</>} />
      <div className="pc-pizarra" style={{ display: "grid", gap: 6 }}>
        <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`2\\cdot ${x}^2 = ${2 * x * x}`} /></div>
        <div className="pc-expr pc-dato" style={{ fontSize: 20 }}><M t={`(2\\cdot ${x})^2 = ${(2 * x) ** 2}`} /></div>
      </div>
      <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={1} max={5} onCambio={(v) => { setX(v); listo(); }} />
      <p className="pc-porque">El exponente solo afecta a lo que tiene justo al lado. En <M t="2x^2" /> se eleva la x; en <M t="(2x)^2" />, todo el paréntesis: <M t="4x^2" />.</p>
      <Ficha titulo="Potencias" definicion={<><M t="x^n" /> es x multiplicada n veces. <M t="x^m\cdot x^n = x^{m+n}" /> y <M t="(ax)^n = a^n x^n" />.</>}
        ejemplos={[{ tex: "x^2\\cdot x^3 = x^5", nota: "2 + 3 equis." }, { tex: "(2x)^2 = 4x^2", nota: "El 2 también se eleva." }]}
        contraejemplos={[{ tex: "x^2\\cdot x^3 \\neq x^6", nota: "Error E-j." }, { tex: "2x^2 \\neq (2x)^2", nota: "18 ≠ 36 con x = 3." }]} />
    </>
  );
}
export const B4 = { id: "fu26-b4-potencias", etiqueta: "fu-potencias", titulo: "Potencias",
  pantallas: [{ C: B4P1, titulo: "Contar equis" }, { C: B4P2, titulo: "¿A quién afecta el exponente?" }] };

/* ── B5 · Signos ───────────────────────────────────────────────────── */
const B5PASOS = [
  { partes: e("-1:cte#a|·#d|(#p1|1:lin#u|+#o|(-1):lin#m|)#p2|=#eq|-1:cte#a2|·#d2|0:cte#z"), lectura: "menos uno por, uno más menos uno, igual a menos uno por cero",
    porque: "Algo que sabemos seguro: 1 + (−1) = 0, y cualquier número por 0 da 0." },
  { partes: e("-1:cte#a|+#o|(-1)(-1):fac#mm|=#eq|0:cte#z"), lectura: "menos uno más, menos uno por menos uno, igual a cero",
    porque: "Distribuimos el −1 (B3): −1·1 + (−1)(−1). Todo eso tiene que dar 0." },
  { partes: e("(-1)(-1):fac#mm|=#eq|1:cte#z"), lectura: "menos uno por menos uno igual a uno",
    porque: "Lo único que sumado a −1 da 0 es +1. Menos por menos da más: la distributiva lo obliga." },
];
function B5P1({ listo }) { return <><p className="pc-texto-2">¿Por qué menos por menos da más? No es una regla inventada.</p><PasoAPaso pasos={B5PASOS} onFin={listo} /></>; }
function B5P2({ listo }) {
  return (
    <>
      <p className="pc-texto">Tu turno: quita el paréntesis. El menos de adelante multiplica a todo.</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"-(\\htmlClass{t-lin}{x}-\\htmlClass{t-cte}{3})"} /></div></div>
      <EntradaMate etiqueta="Sin paréntesis" ejercicio={{ respuesta: "-x+3", pideFactorizada: false,
        alAcertar: "Bien: −1·x = −x y −1·(−3) = +3.",
        errores: [{ codigo: "B5", expresion: "-x-3", mensaje: "El menos también llega al −3: menos por menos da más, +3." }] }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
    </>
  );
}
export const B5 = { id: "fu26-b5-signos", etiqueta: "fu-signos", titulo: "Menos por menos",
  pantallas: [{ C: B5P1, titulo: "De dónde sale" }, { C: B5P2, titulo: "Tu turno" }] };

/* ── B6 · Multiplicar binomios ─────────────────────────────────────── */
function B6P1({ listo }) {
  const [a, setA] = useState(2);
  const [b, setB] = useState(3);
  const [n, setN] = useState(0);
  const tex = `(\\htmlClass{t-lin}{x}+\\htmlClass{t-cte}{${a}})(\\htmlClass{t-lin}{x}+\\htmlClass{t-cte}{${b}}) = \\htmlClass{t-cuad}{x^2}+\\htmlClass{t-lin}{${a + b}x}+\\htmlClass{t-cte}{${a * b}}`;
  const mover = (fa, fb) => { setA(fa); setB(fb); const k = n + 1; setN(k); if (k >= 2) listo(); };
  return (
    <>
      <p className="pc-texto">La película al derecho: de los lados al área. Cambia los lados y mira las piezas.</p>
      <div className="pc-pizarra" style={{ display: "grid", gap: 8 }}>
        <Baldosas filas={["x", ...unos(b)]} cols={["x", ...unos(a)]} rotuloArriba={`x + ${a}`} rotuloIzq={`x + ${b}`} ancho={250} titulo={`Rectángulo de x más ${a} por x más ${b}`} />
        <div className="pc-expr" style={{ fontSize: 19 }}><M t={tex} /></div>
      </div>
      <Stepper nombre="número de arriba" etiqueta="Arriba: x +" valor={a} min={1} max={4} onCambio={(v) => mover(v, b)} />
      <Stepper nombre="número del lado" etiqueta="Lado: x +" valor={b} min={1} max={4} onCambio={(v) => mover(a, v)} />
      <p className="pc-texto-2">Siempre: un x², {a} + {b} tiras de x y {a}·{b} cuadritos.</p>
    </>
  );
}
function B6P2({ listo }) {
  return (
    <>
      <p className="pc-texto">Tu turno: desarrolla.</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"(\\htmlClass{t-lin}{x}+\\htmlClass{t-cte}{4})(\\htmlClass{t-lin}{x}+\\htmlClass{t-cte}{1})"} /></div></div>
      <EntradaMate etiqueta="Forma desarrollada" ejercicio={{ respuesta: "x^2+5x+4", pideFactorizada: false,
        alAcertar: "Bien: 4 + 1 = 5 tiras y 4·1 = 4 cuadritos.",
        errores: [{ codigo: "E-a", expresion: "x^2+4", mensaje: "Faltan las tiras: x·1 y 4·x. En el dibujo son las franjas de los lados." }] }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
      <Ficha titulo="Multiplicar binomios" definicion={<><M t="(x+a)(x+b) = x^2 + (a+b)x + ab" />. Cada término del primero multiplica a cada término del segundo.</>}
        ejemplos={[{ tex: "(x+2)(x+3) = x^2+5x+6", nota: "2 + 3 y 2·3." }]} contraejemplos={[{ tex: "(x+3)^2 \\neq x^2+9", nota: "Faltan 6x (E-a)." }]} />
    </>
  );
}
export const B6 = { id: "fu26-b6-binomios", etiqueta: "fu-multiplicar-binomios", titulo: "Multiplicar binomios",
  pantallas: [{ C: B6P1, titulo: "De los lados al área" }, { C: B6P2, titulo: "Tu turno" }] };

/* ── B7 · Factores de un número ────────────────────────────────────── */
function B7P1({ listo }) {
  const [w, setW] = useState(5);
  const [hallados, setHallados] = useState(new Set());
  const exacto = 12 % w === 0;
  const h = Math.ceil(12 / w);
  const cambiar = (v) => { setW(v); if (12 % v === 0) { const s = new Set(hallados); s.add(v); setHallados(s); if (s.size >= 3) listo(); } };
  return (
    <>
      <p className="pc-texto">12 cuadritos. ¿De qué anchos se puede armar un rectángulo <strong>sin que sobre ni falte</strong>?</p>
      <div className="pc-pizarra">
        <Baldosas filas={unos(h)} cols={unos(w)} ocultar={exacto ? [] : Array.from({ length: w * h - 12 }, (_, i) => `${h - 1}-${w - 1 - i}`)} ancho={220} titulo={`Rectángulo de ancho ${w}`} />
      </div>
      <Stepper nombre="ancho" etiqueta="Ancho" valor={w} min={1} max={12} onCambio={cambiar} />
      {exacto ? <Banda tipo="bien"><M t={`12 = ${w}\\cdot ${12 / w}`} />: {w} es un factor de 12.</Banda> : <Banda tipo="casi">Con ancho {w} la última fila queda incompleta: {w} no divide a 12.</Banda>}
      <p className="pc-texto-2 pc-dato">Factores hallados: {[...hallados].sort((p, q) => p - q).join(", ") || "—"}</p>
    </>
  );
}
function B7P2({ listo }) {
  return (
    <>
      <p className="pc-texto">El <strong>mayor factor común</strong> de dos números es el más grande que divide a los dos. Es el número que sale en el factor común (F2).</p>
      <EntradaMate etiqueta="Mayor factor común de 12 y 18" placeholder="Un número" teclas={false} ejercicio={{ respuesta: "6", pideFactorizada: false,
        alAcertar: "Bien: 12 = 6·2 y 18 = 6·3. Por eso 12x + 18 = 6(2x + 3).",
        errores: [
          { codigo: "B7", expresion: "36", mensaje: "36 es el mínimo común múltiplo: el que contiene a los dos. Aquí se busca el mayor que divide a los dos." },
          { codigo: "B7", expresion: "2", mensaje: "2 divide a los dos, pero hay uno más grande." },
          { codigo: "B7", expresion: "3", mensaje: "3 divide a los dos, pero hay uno más grande." },
        ] }}
        onIntento={(r) => { if (r.estado === "bien") listo(); }} />
      <Ficha titulo="Factores y mayor factor común" definicion={<>Un factor de un número lo divide exacto. El mayor factor común (MCD) de varios números es el más grande que los divide a todos.</>}
        ejemplos={[{ tex: "12 = 2\\cdot 2\\cdot 3", nota: "Factores primos." }, { tex: "\\text{MCD}(12, 18) = 6", nota: "6 divide a los dos." }]}
        contraejemplos={[{ tex: "\\text{MCD}(12,18) \\neq 36", nota: "36 es el mcm." }]} />
    </>
  );
}
export const B7 = { id: "fu26-b7-factores", etiqueta: "fu-factores-numero", titulo: "Factores de un número",
  pantallas: [{ C: B7P1, titulo: "Rectángulos de 12" }, { C: B7P2, titulo: "El mayor común" }] };

const hacer = (def, rot) => function Pieza(props) { return <Aprender rotulo={rot} titulo={def.titulo} etiqueta={def.etiqueta} pantallas={def.pantallas} {...props} />; };
export const B1Pieza = hacer(B1, "Bases · B1");
export const B2Pieza = hacer(B2, "Bases · B2");
export const B3Pieza = hacer(B3, "Bases · B3");
export const B4Pieza = hacer(B4, "Bases · B4");
export const B5Pieza = hacer(B5, "Bases · B5");
export const B6Pieza = hacer(B6, "Bases · B6");
export const B7Pieza = hacer(B7, "Bases · B7");
