/*
 * c1-raz-h03 · ENCUENTRA EL ERROR (Gen) — Z4 costo promedio vs. marginal (E-Z1). Medio, 25 FP. (M2)
 *
 * Ingenio: el pasante (conejo) redactó el informe de costos del subsidio. En cada hoja hay UN
 * renglón malo: confunde promedio con marginal (E-Z1), o lee el marginal como costo total
 * (E-Z2), o saca mal si el promedio sube o baja. El analista toca el renglón y elige el arreglo.
 * Al final el gato lo muestra en la pizarra: la curva del costo PROMEDIO k(q) (violeta) y la recta
 * del costo MARGINAL K′(q) (rosa, a guiones), con una raya en el q de la hoja. Si la rosa va por
 * debajo, la violeta baja; si va por encima, sube (la nota del curso de Z4). Gancho visual:
 * las dos curvas se cruzan justo en el mínimo del promedio (q = 12).
 * Errores del plan: E-Z1 marginal = promedio (b1), promedio calculado con el marginal (b4); E-Z2
 * K′(20) como costo de los 20 mil (b2); sacar al revés si el promedio sube o baja (b3).
 * Cada renglón bueno tocado tiene su retro («este sí vale porque…»), y cada arreglo falso la suya.
 * Progresión: error en el último renglón (b1, b2, b3) → error en el renglón del medio (b4).
 * Respaldo: encontrar errores en ejemplos resueltos (Große y Renkl, 2007; M2 de la skill);
 * contraste de casos promedio/marginal (Schwartz y Bransford, 1998).
 * Fidelidad (Stewart §3.7 ej. 31–33; Haeussler): c(x) = C(x)/x; si C′ < c, el promedio baja; si
 * C′ > c, sube; se igualan en el mínimo de c. Cifras distintas de las de Z4 (C(10) = 270).
 */
import { useState } from "react";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RZ, Conejo, Elige, Escena, Gato, K, PAPEL_T10, Pizarra, Portada, Progreso, Renglones, RetroOF, barajar, dK, kProm, n, useRonda } from "./comun-hacer.jsx";

export const HOJAS = [
  { id: "b1", q: 10, tarea: "Hoja del mes: el programa atiende 10 mil beneficiarios.", mala: 2,
    renglones: [
      { tex: "K(10) = 72 + 60 + 50 = 182", dice: "K de 10 = 182", por: "Bien: 72 + 6·10 + 0,5·100 = 182." },
      { tex: "k(10) = \\tfrac{182}{10} = 18{,}2", dice: "k de 10 = 182 entre 10 = 18,2", por: "Bien: el promedio reparte el total entre los 10 mil." },
      { tex: "K'(10) = k(10) = 18{,}2", dice: "K prima de 10 = k de 10 = 18,2" },
    ],
    arreglos: [
      { id: "a", texto: "K′(10) = 6 + 10 = 16", retro: "El marginal es la derivada: K′(q) = 6 + q." },
      { id: "b", texto: "K′(10) = 182", retro: "182 es el costo total, K(10). El marginal es la derivada." },
      { id: "c", texto: "K′(10) = 18,2 ÷ 10 = 1,82", retro: "Dividir el promedio no da el marginal: deriva K." },
    ], correcta: "a", cierre: "En q = 10 el marginal (16) va por debajo del promedio (18,2): no son lo mismo." },
  { id: "b2", q: 20, tarea: "El programa creció a 20 mil. El pasante leyó el marginal.", mala: 1,
    renglones: [
      { tex: "K'(20) = 6 + 20 = 26", dice: "K prima de 20 = 6 + 20 = 26", por: "Bien: K′(q) = 6 + q, en q = 20." },
      { tex: "\\text{Atender a los 20 mil cuesta 26 millones.}", dice: "Atender a los 20 mil cuesta 26 millones" },
    ],
    arreglos: [
      { id: "a", texto: "El mil número 21 cuesta cerca de 26 millones.", retro: "Eso: el marginal es el costo de una unidad más." },
      { id: "b", texto: "Cada mil de los 20 mil costó 26 millones en promedio.", retro: "Ese sería el promedio, K(20) ÷ 20 = 19,6. No es 26." },
      { id: "c", texto: "Los primeros 26 mil cuestan 20 millones.", retro: "Se cruzaron los números: 20 es q y 26, el marginal." },
    ], correcta: "a", cierre: "K(20) = 392 es el total; K′(20) = 26 es solo el mil siguiente." },
  { id: "b3", q: 8, tarea: "Con 8 mil beneficiarios, el pasante predijo el promedio.", mala: 2,
    renglones: [
      { tex: "k(8) = \\tfrac{K(8)}{8} = \\tfrac{152}{8} = 19", dice: "k de 8 = 152 entre 8 = 19", por: "Bien: K(8) = 72 + 48 + 32 = 152." },
      { tex: "K'(8) = 6 + 8 = 14", dice: "K prima de 8 = 14", por: "Bien: K′(q) = 6 + q, en q = 8." },
      { tex: "14 < 19 \\Rightarrow \\text{el promedio sube}", dice: "14 menor que 19, entonces el promedio sube" },
    ],
    arreglos: [
      { id: "a", texto: "14 < 19: el promedio baja.", retro: "Eso: el mil nuevo cuesta menos que el promedio y lo jala abajo." },
      { id: "b", texto: "14 < 19: el promedio sube, porque K sube.", retro: "K sube siempre; el promedio baja si el marginal va por debajo." },
      { id: "c", texto: "14 < 19: el promedio no cambia.", retro: "Sí cambia: un mil más barato que el promedio lo baja." },
    ], correcta: "a", cierre: "Como sacar 3,0 con promedio 4,0: la nota nueva por debajo baja el promedio." },
  { id: "b4", q: 16, tarea: "Con 16 mil, el pasante comparó promedio y marginal.", mala: 1,
    renglones: [
      { tex: "K'(16) = 6 + 16 = 22", dice: "K prima de 16 = 22", por: "Bien: K′(q) = 6 + q, en q = 16." },
      { tex: "k(16) = \\tfrac{K'(16)}{16} = \\tfrac{22}{16} = 1{,}375", dice: "k de 16 = K prima de 16 entre 16 = 1,375" },
      { tex: "22 > 1{,}375 \\Rightarrow \\text{el promedio sube}", dice: "22 mayor que 1,375, entonces el promedio sube", por: "La conclusión «sube» es cierta, pero sale de un número malo de antes." },
    ],
    arreglos: [
      { id: "a", texto: "k(16) = K(16) ÷ 16 = 296 ÷ 16 = 18,5", retro: "El promedio reparte el costo TOTAL, K(16) = 296." },
      { id: "b", texto: "k(16) = K′(16) = 22", retro: "Ese es el marginal. El promedio es K(16) ÷ 16." },
      { id: "c", texto: "k(16) = 296 · 16 = 4736", retro: "El promedio divide el total entre q; no multiplica." },
    ], correcta: "a", cierre: "Con 16 mil el marginal (22) ya va por encima del promedio (18,5): el promedio sube." },
];

export default function H03EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-raz-h03-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(HOJAS.length, terminar);
  const h = HOJAS[ronda.paso];
  const [marcas, setMarcas] = useState({});
  const [hallado, setHallado] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const [arreglos, setArreglos] = useState(() => barajar(HOJAS[0].arreglos));
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RZ + CSS_H03;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libreta-anillada", alto: 90 }} mascota={<Conejo tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 84 }} alto={214} />}
        papel={PAPEL_T10}
        contexto="El pasante redactó el informe de costos del subsidio, con K(q) = 72 + 6q + 0,5q² millones. En cada hoja confundió algo. Cifras de ejemplo."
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
  const q = h.q; const c = kProm(q); const m = dK(q);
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
      <Renglones renglones={h.renglones} marcas={marcas} onTocar={tocar} deshabilitado={hallado || listo} rotulo="Informe del pasante" />
      {!hallado && <h2 className="of-consigna">Toca el renglón con el error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {hallado && (
        <>
          {!listo && <h2 className="of-consigna">¿Cómo queda bien ese renglón?</h2>}
          <Elige key={h.id + "e"} opciones={arreglos} correcta={h.correcta} onResuelta={arreglado} onFallo={() => onFallo?.({ item: h.id, paso: "arreglo" })} etiqueta="Arreglos" />
        </>
      )}
      {listo && (
        <div className="h03-gato of-cae" data-gato>
          <p className="of-rotulo h03-tit"><Gato tamano={44} animo="feliz" /> El gato lo pone en la pizarra</p>
          <Pizarra x={[0, 30]} y={[0, 45]} marcas={5} marcasY={10} alto={200} rotuloX="q (miles)" rotuloY="millones"
            titulo={`Costo promedio k(q) y costo marginal K′(q). En q = ${q}: promedio ${n(c)}, marginal ${m}. Se cruzan en q = 12.`}
            curvas={[{ f: kProm, color: "s", ancho: 3.5, desde: 2.2, hasta: 30 }, { f: dK, color: "p", ancho: 3, guion: true }]}
            segmentos={[{ x1: q, y1: 0, x2: q, y2: 45, color: "#C9CDD4", ancho: 1.5, guion: true }]}
            puntos={[{ id: "c", x: q, y: c, color: "s", etiqueta: `k = ${n(c)}`, dx: 8, dy: q < 12 ? -10 : -16 }, { id: "m", x: q, y: m, color: "p", etiqueta: `K′ = ${m}`, dx: 8, dy: q < 12 ? 22 : 30 }]}
            leyenda={[{ texto: "promedio k(q)", color: "#B9A4FF" }, { texto: "marginal K′(q)", color: "#F592CF", guion: true }]} />
          <p className="h03-flecha">{m < c ? "▼ marginal por debajo: el promedio baja" : "▲ marginal por encima: el promedio sube"}</p>
          <p className="of-texto" style={{ fontSize: 15, margin: 0 }}>{h.cierre}</p>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H03 = `
.h03-gato { display: grid; gap: 8px; padding: 10px; border-radius: 16px; border: 2px dashed #4FC2B2; background: #141a24; }
.h03-tit { display: flex; gap: 8px; align-items: center; margin: 0; }
.h03-flecha { margin: 0; font: 800 15px/1.3 Geist, sans-serif; color: #F4F5F7; }
`;
