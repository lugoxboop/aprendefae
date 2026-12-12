/*
 * c1-raz-h05 · ¿MARGINAL, PROMEDIO O TOTAL? (Gen) — repaso Z2–Z4. Fácil, 10 FP.
 * La ÚNICA pieza A-B-C-D del tema (1 de 5), con componente animado; va al caso del día y a la sala.
 *
 * Ingenio: al cierre del mes, Teo trae cuatro cifras del informe del subsidio, cada una en una
 * frase sin el nombre del costo. El analista dice qué costo es. Al elegir bien, la pizarra lo
 * MUESTRA sobre la misma curva K(q): el costo total es una ALTURA (barra ámbar hasta el punto),
 * el costo promedio es la PENDIENTE DE LA RECTA DESDE EL ORIGEN hasta el punto (K(q)/q), y el
 * marginal es la PENDIENTE DE LA TANGENTE. Tres lecturas distintas de un mismo punto: ese es el
 * gancho visual de la pieza, y es exacto (no metáfora).
 * Errores del plan: E-Z1 promedio por marginal (k2, k3), E-Z2 marginal por total (k1, k4), y
 * Z3 (ingreso marginal, distractor fijo: este programa no cobra, no tiene ingreso).
 * Las frases no dicen «promedio», «marginal» ni «total» (preguntas claras: nada delata la
 * correcta). Las cuatro opciones tienen la misma forma.
 * Progresión: total → promedio → marginal → marginal en otro q con la palabra «crece».
 * Respaldo: práctica de recuperación con retro por opción; contraste de casos (Schwartz y
 * Bransford, 1998); doble codificación cifra + forma geométrica (Mayer).
 * Fidelidad (Stewart §3.7; Haeussler): C(q) total; c(q) = C(q)/q promedio; C′(q) marginal ≈ costo
 * de una unidad más; utilidad U = I − C (Z3).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RZ, Elige, Escena, Gato, Ilustrado, K, PAPEL_T10, Pizarra, Portada, Progreso, Teo, barajar, dK, n, tangenteSeg, useRonda } from "./comun-hacer.jsx";

const NOMBRES = { total: "Costo total K(q)", prom: "Costo promedio k(q)", marg: "Costo marginal K′(q)", ing: "Ingreso marginal I′(q)" };

export const ITEMS = [
  { id: "k1", q: 10, ilustrado: "factura", frase: "Atender a los 10 mil beneficiarios cuesta 182 millones.", correcta: "total",
    retros: { total: "Eso: es lo que cuestan todos juntos, K(10) = 182.", prom: "El promedio reparte: 182 ÷ 10 = 18,2 por cada mil.", marg: "El marginal es solo el mil siguiente: K′(10) = 16.", ing: "El subsidio no cobra: aquí no hay ingreso, solo costo." } },
  { id: "k2", q: 10, ilustrado: "calculadora", frase: "Repartido entre los 10 mil, cada mil salió en 18,2 millones.", correcta: "prom",
    retros: { prom: "Eso: k(10) = 182 ÷ 10 = 18,2 por cada mil.", total: "El total son los 182 millones de los 10 mil juntos.", marg: "El mil siguiente cuesta cerca de 16, no 18,2.", ing: "Es un costo repartido, no un ingreso: el subsidio no cobra." } },
  { id: "k3", q: 10, ilustrado: "bolsa-dinero", frase: "Pasar de 10 mil a 11 mil sumará cerca de 16 millones.", correcta: "marg",
    retros: { marg: "Eso: K′(10) = 16 aproxima el costo del mil siguiente.", total: "182 es el total de los 10 mil; 16 es solo el siguiente.", prom: "El promedio de los 10 mil es 18,2; 16 es el mil nuevo.", ing: "Es lo que cuesta crecer, no lo que entra: es costo." } },
  { id: "k4", q: 20, ilustrado: "senal-vial", frase: "Con 20 mil, el costo crece a razón de 26 millones por cada mil más.", correcta: "marg",
    retros: { marg: "Eso: «a razón de… por cada mil más» es K′(20) = 26.", total: "Con 20 mil el total es K(20) = 392, no 26.", prom: "El promedio con 20 mil es 392 ÷ 20 = 19,6.", ing: "Lo que crece es el costo, no un ingreso." } },
];

export default function H05CualCosto({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-raz-h05-cual-costo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const [orden, setOrden] = useState(() => barajar(Object.keys(NOMBRES)));
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RZ + CSS_H05;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "portapapeles", alto: 92 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "bolsa-dinero", alto: 80 }} alto={216} />}
        papel={PAPEL_T10}
        contexto="Cierre del mes: el informe del subsidio trae cifras sueltas, con K(q) = 72 + 6q + 0,5q² millones. Hay que rotularlas bien. Cifras de ejemplo."
        reto="Di qué costo es cada cifra." />
    );
  }

  const opciones = orden.map((k) => ({ id: k, texto: NOMBRES[k], retro: it.retros[k] }));
  function seguir() { if (ITEMS[ronda.paso + 1]) setOrden(barajar(Object.keys(NOMBRES))); ronda.seguir(); }
  const q = it.q; const Kq = K(q);
  const capa = !listo ? [] : it.correcta === "total"
    ? [{ x1: q, y1: 0, x2: q, y2: Kq, color: "#F2C14E", ancho: 6 }]
    : it.correcta === "prom"
      ? [{ x1: 0, y1: 0, x2: q, y2: Kq, color: "e", ancho: 3.5, guion: true }]
      : [tangenteSeg(K, dK(q), q, { medio: 6 })];
  const lectura = { total: "El total es una altura: cuánto llega la curva en q.", prom: "El promedio es la pendiente de la recta desde el origen: K(q) ÷ q.", marg: "El marginal es la pendiente de la tangente en q." }[it.correcta];
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h05-cifra of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={52} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Cifra {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="h05-frase">«{it.frase}»</p>
        </div>
      </div>
      <Pizarra x={[0, 25]} y={[0, 560]} marcas={5} marcasY={100} alto={200} rotuloX="q (miles)" rotuloY="K (millones)" margenIzq={36}
        titulo={`Curva del costo K(q), punto en q = ${q}.${listo ? ` ${lectura}` : ""}`}
        curvas={[{ f: K, color: "s", ancho: 3.5 }]}
        segmentos={capa}
        puntos={[{ id: "a", x: q, y: Kq, color: "k", etiqueta: `q = ${q}`, dx: 10, dy: 18 }]}
        leyenda={listo ? [{ texto: lectura, color: it.correcta === "total" ? "#F2C14E" : it.correcta === "prom" ? "#4FC9E0" : "#F592CF", guion: it.correcta === "prom" }] : null} />
      {listo && <p className="eo-gato of-cae" style={{ margin: 0 }}><Gato tamano={52} animo="feliz" /><span className="of-texto" style={{ fontSize: 15 }}><Formula tex={{ total: `K(${q}) = ${n(Kq)}`, prom: `k(${q}) = \\tfrac{${n(Kq)}}{${q}} = ${n(Kq / q).replace(",", "{,}")}`, marg: `K'(${q}) = 6 + ${q} = ${dK(q)}` }[it.correcta]} /></span></p>}
      {!listo && <h2 className="of-consigna">¿Qué costo es esta cifra?</h2>}
      <Elige key={it.id + "e"} opciones={opciones} correcta={it.correcta} etiqueta="Costos"
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} onFallo={(o) => onFallo?.({ item: it.id, eleccion: o })} />
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H05 = `
.h05-cifra { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; padding: 10px 12px; border-radius: 14px;
  background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 18px rgba(0,0,0,.35); }
.h05-cifra p { margin: 0; }
.h05-cifra .of-rotulo { color: #555c6b; }
.h05-frase { font: 700 17px/1.35 Geist, sans-serif; color: #1c2a5c; }
`;
