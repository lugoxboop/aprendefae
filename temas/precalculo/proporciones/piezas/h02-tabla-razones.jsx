/*
 * pc-pr-h02 · COMPLETA LA TABLA DE RAZONES (Gen) — P2 proporción: igualdad de dos razones;
 * la tabla de razones (× k en las dos columnas) y los productos cruzados. Fácil.
 *
 * Ingenio: Teo arma el salón de la cumbre (mesas, delegados, cajas de agua, maletas). El
 * coordinador PREDICE el hueco de la tabla antes de que nadie le explique la regla
 * (problema antes de la explicación, plan P2). Al acertar, la tabla muestra la MISMA
 * operación rosa en las dos columnas (× 3 y × 3) y el gato comprueba con los productos
 * cruzados (2 · 18 = 6 · 6). Quien piensa aditivo («sumo 4») recibe su retro propia: la
 * razón 6/10 ya no es 2/6. Progresión: t1 × entero; t2 × no entero (pasar por 2 mesas);
 * t3 valor unitario (÷ 3 y luego × 7, dos huecos); t4 la incógnita en la otra columna.
 * Error del plan: E-P2 (razonamiento aditivo).
 * Respaldo: Kapur (2014) problema antes de la explicación; tabla de razones (plan P2);
 * Lamon (2007) sobre el razonamiento aditivo.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Escena, Gato, Hoja, Portada, PreguntaNumero, Progreso, TablaRazones, Teo, useRonda } from "./comun/delegacion.jsx";

export const ITEMS = [
  { id: "t1", titulo: "Mesas del salón", objeto: "mesa-redonda", colA: "mesas", colB: "delegados",
    filas: [{ a: 2, b: 6 }, { a: 6, b: 18 }],
    huecos: [{ fila: 1, col: "b", pedida: 18, op: [0, "× 3"], pregunta: "¿Cuántos delegados caben en 6 mesas?",
      tipicos: [{ resp: "10", retro: "Sumaste 4 a cada lado: 6 : 10 ya no es la razón 2 : 6." }, { resp: "8", retro: "Sumaste 2 a cada lado; la razón se conserva multiplicando." }],
      bien: "Las mesas se multiplicaron × 3; los delegados también: 18." }],
    cruz: ["2 \\cdot 18", "6 \\cdot 6", 36] },
  { id: "t2", titulo: "Más mesas", objeto: "estiba-sillas", colA: "mesas", colB: "delegados",
    filas: [{ a: 4, b: 12 }, { a: 10, b: 30 }],
    huecos: [{ fila: 1, col: "b", pedida: 30, op: [0, "× 2,5"], pregunta: "¿Cuántos delegados caben en 10 mesas?",
      tipicos: [{ resp: "18", retro: "Sumaste 6 a cada lado: 10 : 18 no es 4 : 12." }, { resp: "40", retro: "Multiplicaste por 10 solo la columna de delegados." }],
      bien: "De 4 a 10 mesas es × 2,5; 12 × 2,5 = 30 delegados." }],
    cruz: ["4 \\cdot 30", "12 \\cdot 10", 120] },
  { id: "t3", titulo: "Cajas de agua", objeto: "cajas-madera", colA: "cajas", colB: "miles de pesos",
    filas: [{ a: 3, b: 45 }, { a: 1, b: 15 }, { a: 7, b: 105 }],
    huecos: [
      { fila: 1, col: "b", pedida: 15, op: [0, "÷ 3"], pregunta: "¿Cuánto cuesta 1 caja?",
        tipicos: [{ resp: "43", retro: "Restaste 2 a cada lado; de 3 a 1 caja se divide entre 3." }, { resp: "135", retro: "Multiplicaste; de 3 cajas a 1 se divide entre 3." }],
        bien: "÷ 3 en las dos columnas: 1 caja vale 15." },
      { fila: 2, col: "b", pedida: 105, op: [1, "× 7"], pregunta: "¿Cuánto cuestan 7 cajas?",
        tipicos: [{ resp: "49", retro: "Sumaste 4 cajas y 4 mil pesos: así no se conserva la razón." }, { resp: "21", retro: "Sumaste 6 a cada lado; de 1 a 7 cajas es × 7." }],
        bien: "× 7 en las dos columnas: 7 cajas valen 105 mil pesos." }],
    cruz: ["3 \\cdot 105", "45 \\cdot 7", 315] },
  { id: "t4", titulo: "Maletas por delegado", objeto: "maleta", colA: "delegados", colB: "maletas",
    filas: [{ a: 4, b: 6 }, { a: 10, b: 15 }],
    huecos: [{ fila: 1, col: "a", pedida: 10, op: [0, "× 2,5"], pregunta: "¿Cuántos delegados llevan 15 maletas?",
      tipicos: [{ resp: "13", retro: "Sumaste 9 a cada lado; de 6 a 15 maletas es × 2,5." }, { resp: "22,5", retro: "Cruzaste mal: 4 · 15 ÷ 6, no 6 · 15 ÷ 4." }, { resp: "45/2", retro: "Cruzaste mal: 4 · 15 ÷ 6, no 6 · 15 ÷ 4." }],
      bien: "15 ÷ 6 = 2,5; 4 × 2,5 = 10 delegados." }],
    cruz: ["4 \\cdot 15", "6 \\cdot 10", 60] },
];

export default function H02TablaRazones({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-pr-h02-tabla-razones";
  const [h, setH] = useState(0);
  const [okItem, setOkItem] = useState(true);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mesa-redonda", alto: 80 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "estiba-sillas", alto: 92 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="Teo organiza el salón de la cumbre: 2 mesas alcanzan para 6 delegados. Si cambian las mesas, los delegados deben conservar esa razón."
        reto="Completa la tabla sin romper la razón." />
    );
  }

  const it = ITEMS[ronda.paso];
  const hueco = it.huecos[h];
  const filas = it.filas.map((f, k) => {
    const pend = it.huecos.findIndex((x) => x.fila === k);
    if (pend >= h && !(ronda.resuelto)) return { ...f, [it.huecos[pend].col]: null };
    return f;
  });
  const ops = it.huecos.filter((_, k) => k < h || ronda.resuelto).reduce((acc, x) => { acc[x.op[0]] = { texto: x.op[1] }; return acc; }, []);

  function resuelta(ok, respuesta) {
    const okTodo = okItem && ok;
    if (h + 1 < it.huecos.length) { setOkItem(okTodo); setTimeout(() => setH(h + 1), 900); return; }
    ronda.anotar(it.id, okTodo, respuesta);
  }
  function seguir() { setH(0); setOkItem(true); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena izq={{ id: it.objeto, alto: 74, abajo: 24 }} mascota={<Teo tamano={112} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={136} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }} key={it.id}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>La razón no se rompe (cifras inventadas).</p>
        </div>
      </Escena>
      <Hoja rotulo="La tabla de razones">
        <TablaRazones colA={it.colA} colB={it.colB} filas={filas} ops={ops} etiqueta={`Tabla de ${it.colA} y ${it.colB}`} />
      </Hoja>
      {!ronda.resuelto && <h2 className="of-consigna">{hueco.pregunta}</h2>}
      <PreguntaNumero key={it.id + h} pedida={hueco.pedida} tipicos={hueco.tipicos} retroBien={hueco.bien} etiqueta={hueco.pregunta}
        onResuelta={({ ok, respuesta }) => resuelta(ok, respuesta)} onFallo={() => { setOkItem(false); onFallo?.({ item: it.id, hueco: h }); }} />
      {ronda.resuelto && (
        <div className="ea-comprueba of-cae" data-comprueba>
          <Gato tamano={78} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato cruza los productos</p>
            <div style={{ fontSize: 18 }}><div style={{ whiteSpace: "nowrap" }}><Formula tex={`${it.cruz[0]} = ${it.cruz[1]}`} /></div><div style={{ whiteSpace: "nowrap" }}><Formula tex={`= ${it.cruz[2]}`} /></div></div>
            <p className="of-texto" style={{ fontSize: 14, marginTop: 4, color: "#4FC2B2" }}>= Iguales: es la misma razón.</p>
          </div>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
