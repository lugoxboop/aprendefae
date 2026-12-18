/*
 * pc-pr-h03 · ¿DIRECTA, INVERSA O NINGUNA? (Gen) — P3 directa (y/x = k, recta por el
 * origen) y P4 inversa (x · y = k). Medio.
 *
 * Ingenio: Teo deja en la mesa seis fichas de la logística del viaje, cada una con una
 * tabla de datos (arroz por delegado, días de comida, taxi con banderazo, bus, gasolina,
 * hotel con tarifa de aseo). El coordinador las archiva en tres cajas: «Directa»,
 * «Inversa» o «Ninguna». Al archivar, el gato calcula en la ficha y ÷ x y x · y de cada
 * fila (lo constante se marca en ámbar) y aparece la gráfica de los puntos: la directa
 * es una recta que pasa por el origen; la inversa baja en curva; la del taxi es recta
 * pero NO pasa por el origen. Lo que decide es la cuenta, no «crecen juntas».
 * Progresión: c1 directa y c2 inversa limpias; c3 el taxi (E-P3); c4 inversa con la
 * velocidad; c5 directa; c6 el hotel con cobro fijo (E-P3 otra vez).
 * Respaldo: clasificar contrastando casos (Rittle-Johnson y Star, 2007); representaciones
 * múltiples tabla-gráfica (Ainsworth, 2006).
 */
import { useState } from "react";
import { BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Escena, Gato, Hoja, Ilustrado, PAPEL, Portada, Progreso, RetroOF, Teo, useRonda } from "./comun/delegacion.jsx";

const CAJAS = [
  { id: "directa", nombre: "Directa", pista: "y ÷ x fijo" },
  { id: "inversa", nombre: "Inversa", pista: "x · y fijo" },
  { id: "ninguna", nombre: "Ninguna", pista: "ni lo uno ni lo otro" },
];

export const FICHAS = [
  { id: "c1", titulo: "Arroz por día", x: "delegados", y: "kg de arroz", puntos: [[2, 6], [4, 12], [8, 24]], tipo: "directa",
    retro: { directa: "y ÷ x = 3 en todas las filas: directa.", inversa: "x · y cambia (12, 48, 192). Aquí y ÷ x es 3 siempre.", ninguna: "Sí hay constante: y ÷ x = 3 en las tres filas." } },
  { id: "c2", titulo: "Días que alcanza la comida", x: "delegados", y: "días", puntos: [[10, 12], [20, 6], [30, 4]], tipo: "inversa",
    retro: { inversa: "x · y = 120 siempre: la comida total no cambia.", directa: "Más delegados, MENOS días: y ÷ x no es fijo.", ninguna: "Sí hay constante: x · y = 120 en las tres filas." } },
  { id: "c3", titulo: "El taxi al aeropuerto", x: "km", y: "miles de pesos", puntos: [[2, 10], [4, 16], [6, 22]], tipo: "ninguna", corte: 4,
    retro: { ninguna: "Crecen juntas, pero hay un arranque (banderazo): ni y ÷ x ni x · y es fijo.", directa: "Crecen juntas, pero 10 ÷ 2 = 5 y 16 ÷ 4 = 4: no es fijo.", inversa: "x · y da 20, 64, 132: no es fijo." } },
  { id: "c4", titulo: "El bus a la sede", x: "km por hora", y: "horas", puntos: [[40, 3], [60, 2], [120, 1]], tipo: "inversa",
    retro: { inversa: "x · y = 120 km siempre: la distancia no cambia.", directa: "Más velocidad, MENOS horas: y ÷ x cambia.", ninguna: "Sí hay constante: x · y = 120 en las tres filas." } },
  { id: "c5", titulo: "Gasolina del bus", x: "litros", y: "km", puntos: [[5, 60], [10, 120], [15, 180]], tipo: "directa",
    retro: { directa: "y ÷ x = 12 km por litro en todas: directa.", inversa: "x · y cambia; lo fijo es y ÷ x = 12.", ninguna: "Sí hay constante: y ÷ x = 12 en las tres filas." } },
  { id: "c6", titulo: "Hotel con tarifa de aseo", x: "noches", y: "miles de pesos", puntos: [[1, 150], [2, 250], [3, 350]], tipo: "ninguna", corte: 50,
    retro: { ninguna: "Hay un arranque, el aseo: ni y ÷ x ni x · y es fijo.", directa: "150, 125, 116,7 por noche: y ÷ x no es fijo (hay aseo).", inversa: "x · y da 150, 500, 1050: no es fijo." } },
];

const CSS = `
.h03-ficha { display: grid; grid-template-columns: minmax(0, 1fr) 132px; gap: 10px; align-items: center; }
.h03-ficha[data-hecha="1"] { grid-template-columns: minmax(0, 1fr); }
.h03-ficha[data-hecha="1"] svg { max-width: 220px; justify-self: center; }
.h03-tabla { border-collapse: collapse; width: 100%; font: 700 16px/1.2 "Geist Mono", monospace; }
.h03-tabla th { font: 600 12.5px/1.2 Geist, Inter, sans-serif; color: #565C66; padding: 0 4px 4px; text-align: right; }
.h03-tabla td { text-align: right; padding: 5px 4px; border-top: 1px solid #d9cfbd; }
.h03-tabla td.x { color: #0b7d93; } .h03-tabla td.y { color: #6b4fd8; }
.h03-tabla td.c { color: #565C66; font-size: 13px; } .h03-tabla td.c[data-fijo="1"] { color: #7a5600; background: #FCEFC7; font-weight: 800; }
.h03-cajas { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.h03-caja { display: grid; justify-items: center; gap: 2px; padding: 8px 4px 10px; min-height: 128px; border-radius: 14px; border: 2px solid #3A3F49; background: #1B1E24; color: #F4F5F7; cursor: pointer; touch-action: manipulation; font: 700 15px/1.2 Geist, Inter, sans-serif; }
.h03-caja small { font: 600 12.5px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h03-caja:focus-visible { outline: 3px solid #F2C14E; outline-offset: 2px; }
.h03-caja[data-marca="bien"] { border-color: #4FC2B2; background: rgba(79,194,178,.12); }
.h03-caja[data-marca="mal"] { border-color: #F28B6A; background: rgba(242,139,106,.1); }
.h03-caja:disabled { cursor: default; }
.h03-n { font: 700 12px/1 "Geist Mono", monospace; color: #B6BBC5; }
`;

/* La gráfica exacta de los puntos (a mano: datos exactos, paso 6). */
function Grafica({ f, ver }) {
  const W = 132, H = 112, m = 14;
  const mx = Math.max(...f.puntos.map((p) => p[0])) * 1.1, my = Math.max(...f.puntos.map((p) => p[1])) * 1.15;
  const X = (v) => m + (v / mx) * (W - m - 6), Y = (v) => H - m - (v / my) * (H - m - 6);
  const linea = f.puntos.map((p, k) => `${k ? "L" : "M"}${X(p[0])} ${Y(p[1])}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Gráfica de ${f.titulo}`} style={{ width: "100%", height: "auto", background: "#fffaf0", borderRadius: 8 }}>
      <line x1={m} y1={H - m} x2={W - 2} y2={H - m} stroke="#0b7d93" strokeWidth="2" />
      <line x1={m} y1={H - m} x2={m} y2={2} stroke="#6b4fd8" strokeWidth="2" strokeDasharray="5 3" />
      <circle cx={m} cy={H - m} r="3.5" fill="#121418" /><text x={m + 3} y={H - 4} style={{ font: "600 12px Geist Mono, monospace" }} fill="#565C66">0</text>
      {ver && <path d={linea} fill="none" stroke="#F2C14E" strokeWidth="2.5" className="of-cae" />}
      {ver && f.tipo === "directa" && <line x1={X(0)} y1={Y(0)} x2={X(f.puntos[0][0])} y2={Y(f.puntos[0][1])} stroke="#F2C14E" strokeWidth="2.5" strokeDasharray="3 3" />}
      {ver && f.corte !== undefined && <><line x1={X(0)} y1={Y(f.corte)} x2={X(f.puntos[0][0])} y2={Y(f.puntos[0][1])} stroke="#F2C14E" strokeWidth="2.5" strokeDasharray="3 3" /><circle cx={X(0)} cy={Y(f.corte)} r="4.5" fill="#F2C14E" stroke="#121418" /><text x={X(0) + 7} y={Y(f.corte) + 4} style={{ font: "700 12px Geist Mono, monospace" }} fill="#7a5600">cobro fijo: {f.corte}</text></>}
      {f.puntos.map((p, k) => <circle key={k} cx={X(p[0])} cy={Y(p[1])} r="4.5" fill="#6b4fd8" stroke="#121418" strokeWidth="1" />)}
    </svg>
  );
}

export default function H03DirectaInversa({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(FICHAS.length, terminar);
  const id = pieza?.id ?? "pc-pr-h03-directa-inversa";
  const [marcas, setMarcas] = useState({});
  const [retro, setRetro] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [archivo, setArchivo] = useState({ directa: 0, inversa: 0, ninguna: 0 });

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "archivador-cajones", alto: 110, abajo: 20 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "ficha-fichero", alto: 70 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="Teo trae seis fichas del viaje, cada una con datos. Que dos cantidades crezcan juntas no basta para llamarlas proporcionales."
        reto="Archiva cada ficha: ¿directa, inversa o ninguna?" />
    );
  }

  const f = FICHAS[ronda.paso];
  const hecha = ronda.resuelto;
  const cocientes = f.puntos.map(([x, y]) => y / x), productos = f.puntos.map(([x, y]) => x * y);
  const fijoC = cocientes.every((c) => Math.abs(c - cocientes[0]) < 1e-9), fijoP = productos.every((p) => p === productos[0]);
  const ver = (v) => (Number.isInteger(v) ? String(v) : `≈${String(Math.round(v * 10) / 10).replace(".", ",")}`);

  function archivar(caja) {
    if (hecha) return;
    if (caja === f.tipo) {
      setMarcas((m) => ({ ...m, [caja]: "bien" })); setRetro({ estado: "bien", texto: f.retro[caja] });
      setArchivo((a) => ({ ...a, [caja]: a[caja] + 1 })); ronda.anotar(f.id, fallos === 0, caja); return;
    }
    setFallos((n) => n + 1); onFallo?.({ item: f.id, caja });
    setMarcas((m) => ({ ...m, [caja]: "mal" })); setRetro({ estado: "mal", texto: f.retro[caja] });
  }
  function seguir() { setMarcas({}); setRetro(null); setFallos(0); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS}</style>
      <Progreso total={FICHAS.length} resultados={ronda.resultados} />
      <Escena izq={{ id: "archivador-cajones", alto: 92, abajo: 22 }} mascota={<Teo tamano={104} animo={hecha ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={128} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Ficha {ronda.paso + 1} de {FICHAS.length}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{f.titulo} (cifras inventadas).</p>
        </div>
      </Escena>
      <Hoja rotulo={f.titulo} key={f.id}>
        <div className="h03-ficha of-cae" data-hecha={hecha ? "1" : undefined}>
          <table className="h03-tabla" aria-label={`Tabla de ${f.x} y ${f.y}`}>
            <thead><tr><th>x: {f.x}</th><th>y: {f.y}</th>{hecha && <><th>y ÷ x</th><th>x · y</th></>}</tr></thead>
            <tbody>
              {f.puntos.map(([x, y], k) => (
                <tr key={k}>
                  <td className="x">{x}</td><td className="y">{y}</td>
                  {hecha && <><td className="c of-cae" data-fijo={fijoC ? "1" : undefined}>{ver(cocientes[k])}</td><td className="c of-cae" data-fijo={fijoP ? "1" : undefined}>{productos[k]}</td></>}
                </tr>
              ))}
            </tbody>
          </table>
          <Grafica f={f} ver={hecha} />
        </div>
      </Hoja>
      {!hecha && <h2 className="of-consigna">¿En qué caja va esta ficha?</h2>}
      <div className="h03-cajas" role="group" aria-label="Las tres cajas">
        {CAJAS.map((c) => (
          <button key={c.id} type="button" className="h03-caja" data-caja={c.id} data-marca={marcas[c.id]} disabled={hecha} onClick={() => archivar(c.id)}>
            <Ilustrado id="cajas-madera" alto={52} />
            <span>{c.nombre}</span><small>{c.pista}</small>
            <span className="h03-n" aria-label={`${archivo[c.id]} fichas archivadas`}>{"▮".repeat(archivo[c.id]) || "·"}</span>
          </button>
        ))}
      </div>
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {hecha && (
        <div className="ea-comprueba of-cae" data-comprueba>
          <Gato tamano={70} animo="feliz" />
          <p className="of-texto" style={{ fontSize: 14.5 }}>
            {f.tipo === "directa" ? "Recta que sale del 0: y ÷ x fijo." : f.tipo === "inversa" ? "Curva que baja: x · y fijo." : "Recta que NO sale del 0 (hay arranque): no es proporcional."}
          </p>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
