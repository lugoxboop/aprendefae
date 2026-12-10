/*
 * pc-po-h02 · EL INGRESO DEL EVENTO (Gen) — P3. Medio.
 *
 * Ingenio: la tabla de productos no deja escapar ningún término. i1 y i2
 * (guiados): el analista destapa cada casilla (cada término de un lado por
 * cada término del otro), toca «Juntar semejantes» y los productos del mismo
 * grado SE MUEVEN a juntarse; luego escribe el polinomio. i3 e i4: escribe
 * primero y la tabla y los semejantes confirman (se retira el ejemplo, M4).
 * i2 es el hilo del plan §1: ingreso = (precio)(boletas) = (20 + x)(300 − 5x).
 * i1 es área (todo positivo); con signos, tabla sin áreas (plan §1).
 * Respaldo: ejemplo resuelto que se retira (Renkl y Atkinson, 2003); el
 * formato tabla evita perder términos (contigüidad y señalización, Mayer).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";
import { CSS_EV, Semejantes, TablaProductos, mul, productos, texP, textoP } from "./comun/evento.jsx";

export const ITEMS = [
  { id: "i1", titulo: "El piso de la carpa", nota: "Largo x + 2, ancho x + 3 (metros).", a: [[1, 1], [2, 0]], b: [[1, 1], [3, 0]], guia: true,
    retro: "x² + 5x + 6: los dos rectángulos 2x y 3x se juntan en 5x.",
    tipicos: [{ resp: "x^2+6", retro: "Faltan dos casillas: x · 3 y 2 · x. Son 3x y 2x." }, { resp: "x^2+6x+5", retro: "Revisa: 3x + 2x = 5x y 2 · 3 = 6." }, { resp: "2x+5", retro: "x · x es x², no 2x." }] },
  { id: "i2", titulo: "El ingreso por boletas", nota: "Precio 20 + x (miles); boletas 300 − 5x.", a: [[20, 0], [1, 1]], b: [[300, 0], [-5, 1]], guia: true,
    retro: "−5x² + 200x + 6 000: el ingreso del evento en función de x.",
    tipicos: [{ resp: "-5x^2+6000", retro: "Faltan dos casillas: x · 300 y 20 · (−5x)." }, { resp: "-5x^2+400x+6000", retro: "20 · (−5x) = −100x: 300x − 100x = 200x." }, { resp: "5x^2+200x+6000", retro: "x · (−5x) = −5x²: el menos viaja con su término." }] },
  { id: "i3", titulo: "El costo del sonido", nota: "Ahora sin destapar: escribe y la tabla comprueba.", a: [[2, 1], [-1, 0]], b: [[1, 1], [4, 0]], guia: false,
    retro: "2x² + 7x − 4: 8x − x = 7x.",
    tipicos: [{ resp: "2x^2-4", retro: "Faltan las casillas cruzadas: 2x · 4 y −1 · x." }, { resp: "2x^2+9x-4", retro: "−1 · x = −x: 8x − x = 7x." }, { resp: "2x^2+7x+4", retro: "−1 · 4 = −4: menos por más da menos." }] },
  { id: "i4", titulo: "El ingreso de la cafetería", nota: "Un trinomio: 2 × 3 = 6 casillas.", a: [[1, 1], [1, 0]], b: [[1, 2], [2, 1], [3, 0]], guia: false,
    retro: "x³ + 3x² + 5x + 3: seis productos, cuatro términos tras juntar.",
    tipicos: [{ resp: "x^3+2x^2+3x", retro: "Solo multiplicaste por x: el 1 también va a los tres términos." }, { resp: "x^3+3", retro: "Faltan cuatro casillas: llena la tabla de 2 × 3." }, { resp: "x^3+3x^2+3x+3", retro: "x · 3 + 1 · 2x = 3x + 2x = 5x." }] },
];
const CSS = `
.h02-hoja { padding: 12px 10px; border-radius: 14px; background: #F6F1E7; color: #121418; font-size: 22px; text-align: center; box-shadow: 0 10px 24px rgba(0,0,0,.35); }
.h02-hoja .katex { color: #121418; }
`;

export default function H02Ingreso({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-po-h02-ingreso";
  const [vistas, setVistas] = useState(() => new Set());
  const [juntos, setJuntos] = useState(false);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_EV + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="sobre-boleto" alto={74} style={{ flex: "none", marginBottom: 26 }} />
            <Teo tamano={170} animo="feliz" style={{ flex: "none", margin: "0 -6px" }} />
            <Ilustrado id="bolsa-dinero" alto={84} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="La oficina vende boletas para su evento. Si la boleta sube x mil pesos, se venden 5x boletas menos (cifras inventadas)."
        reto="Multiplica cada término por cada término y saca el ingreso." />
    );
  }

  const it = ITEMS[ronda.paso];
  const total = it.a.length * it.b.length;
  const destapada = !it.guia || vistas.size === total;
  const verJuntos = ronda.resuelto || (it.guia && juntos);
  const visibles = ronda.resuelto ? null : it.guia ? vistas : new Set();
  const pedida = textoP(mul(it.a, it.b));
  function tocar(i, j) { setVistas((v) => new Set(v).add(`${i}-${j}`)); }
  function seguir() { setVistas(new Set()); setJuntos(false); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_EV}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Teo tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{it.nota}</p>
        </div>
      </div>
      <div className="h02-hoja" key={it.id}><Formula tex={`(${texP(it.a)})(${texP(it.b)})`} /></div>
      <TablaProductos key={"t" + it.id} filas={it.a} cols={it.b} visibles={visibles} onTocar={it.guia ? tocar : null} />
      {it.guia && !destapada && <p className="of-caso">Toca las {total} casillas: cada término por cada término. ({vistas.size} de {total})</p>}
      {it.guia && destapada && !juntos && !ronda.resuelto && (
        <button type="button" className="of-boton of-boton--primario" data-juntar onClick={() => setJuntos(true)}>Juntar semejantes</button>
      )}
      {verJuntos && <Semejantes key={"s" + it.id} terminos={productos(it.a, it.b).flat()} />}
      {(!it.guia || juntos) && (
        <>
          <h2 className="of-consigna">{it.guia ? "Escribe el polinomio, ya reducido." : "Escribe el producto, ya reducido."}</h2>
          <PreguntaExpresion key={"q" + it.id} pedida={pedida} mostrar={pedida} tipicos={it.tipicos} retroBien={it.retro}
            teclas={["x", "²", "^", "+", "−", "⌫"]} etiqueta="Producto reducido"
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

