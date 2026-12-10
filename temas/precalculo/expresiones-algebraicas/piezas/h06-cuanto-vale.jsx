/*
 * pc-ea-h06 · ¿CUÁNTO VALE? (Gen) — A8, exponente cero y negativo. Fácil.
 *
 * Ingenio: un fondo de becas que se MULTIPLICA por b cada año y hoy (año 0)
 * vale 1 millón vale b^t en el año t. Ir hacia atrás un año es DIVIDIR entre b
 * (el patrón del Aprender A8, aquí con plata): 2⁰ = 1 es «hoy», 2⁻³ es «hace
 * tres años» = ⅛, nunca un número negativo (E-A9). Una fila de años con
 * flechas «÷ b»; la bolsa ilustrada de cada año encoge con su valor; el
 * analista escribe el que falta.
 * 4^(1/2) del plan §4 pasa al repaso: A11 va después en el camino (decisión 4).
 * Respaldo: recuperación (se escribe) y razonamiento por patrón (la regla con
 * su porqué, Rittle-Johnson et al., 2015).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, PreguntaNumero, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, useRonda } from "./comun/presupuesto.jsx";
import { texNumero, verNumero } from "./comun/numeros.js";

export const ITEMS = [
  { id: "v1", b: 2, t: 0, desde: 0, hasta: 2, res: "1", fondo: "Fondo Becas (se duplica cada año)",
    retro: "2⁰ = 1: el año 0 es hoy, y hoy hay 1 millón.", tipicos: [{ resp: "0", retro: "Hoy el fondo tiene 1 millón, no 0." }, { resp: "2", retro: "2 es dentro de un año: 2¹." }] },
  { id: "v2", b: 2, t: -1, desde: -1, hasta: 2, res: "1/2", fondo: "Fondo Becas (se duplica cada año)",
    retro: "2⁻¹ = ½: hace un año había la mitad.", tipicos: [{ resp: "-2", retro: "El exponente negativo no da plata negativa: es hacia atrás, ÷2." }, { resp: "-1/2", retro: "No hay deuda: hace un año había medio millón." }] },
  { id: "v3", b: 2, t: -3, desde: -3, hasta: 1, res: "1/8", fondo: "Fondo Becas (se duplica cada año)",
    retro: "2⁻³ = 1/2³ = ⅛ de millón.", tipicos: [{ resp: "-8", retro: "Error clásico: el exponente negativo no da negativo; es ÷2 tres veces." }, { resp: "-6", retro: "No se multiplica 2 por −3: se divide entre 2 tres veces." }, { resp: "1/6", retro: "Tres veces ÷2 es ÷8, no ÷6." }] },
  { id: "v4", b: 3, t: -2, desde: -2, hasta: 1, res: "1/9", fondo: "Fondo Salud (se triplica cada año)",
    retro: "3⁻² = 1/3² = 1/9.", tipicos: [{ resp: "-9", retro: "Hacia atrás se divide: el valor no es negativo." }, { resp: "-6", retro: "No es 3·(−2): es dividir entre 3 dos veces." }, { resp: "1/6", retro: "Dos veces ÷3 es ÷9." }] },
  { id: "v5", b: 5, t: 0, desde: 0, hasta: 1, res: "1", fondo: "Fondo Agua (se multiplica por 5)",
    retro: "5⁰ = 1, como 2⁰: cualquier base (no 0) a la 0 da 1.", tipicos: [{ resp: "0", retro: "x⁰ no es 0: hoy el fondo vale 1 millón." }, { resp: "5", retro: "5 es dentro de un año: 5¹." }] },
  { id: "v6", b: 10, t: -2, desde: -2, hasta: 1, res: "1/100", fondo: "Fondo Riego (se multiplica por 10)",
    retro: "10⁻² = 1/100 de millón (10 000 pesos).", tipicos: [{ resp: "-100", retro: "Exponente negativo: se divide, el valor no es negativo." }, { resp: "-20", retro: "No es 10·(−2): es ÷10 dos veces." }, { resp: "1/20", retro: "÷10 dos veces es ÷100." }] },
];

const pot = (b, t) => (t >= 0 ? { n: b ** t, d: 1 } : { n: 1, d: b ** -t });
const CSS = `
.h06-linea { display: grid; gap: 4px; align-items: end; padding: 10px 6px 8px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; }
.h06-anio { display: grid; justify-items: center; gap: 4px; min-width: 0; }
.h06-bolsa { display: grid; place-items: end center; height: 62px; }
.h06-valor { font: 700 15px/1 "Geist Mono", monospace; color: #F4F5F7; min-height: 20px; display: flex; align-items: center; }
.h06-t { font: 600 11px/1.2 "Geist Mono", monospace; color: #B6BBC5; text-align: center; }
.h06-t b { display: block; font-size: 13px; color: #F592CF; }
.h06-hoy { outline: 2px solid #F2C14E; outline-offset: 3px; border-radius: 8px; }
.h06-pide { border: 2px dashed #6F86FF; border-radius: 8px; padding: 2px 4px; color: #C9D2FF; }
.h06-flechas { display: grid; gap: 4px; font: 700 11px/1 "Geist Mono", monospace; color: #F2C14E; text-align: center; }
`;

export default function H06CuantoVale({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-ea-h06-cuanto-vale";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="bolsa-dinero" alto={56} style={{ flex: "none", marginBottom: 24 }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="calendario-pared" alto={96} style={{ flex: "none", marginBottom: 30 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="El fondo de becas se duplica cada año; hoy (año 0) tiene 1 millón. Para el informe, Teo pide cuánto había antes."
        reto="Escribe cuánto valía el fondo ese año." />
    );
  }

  const it = ITEMS[ronda.paso];
  const anios = [];
  for (let t = it.desde; t <= it.hasta; t++) anios.push(t);
  const mostrado = (t) => t !== it.t || ronda.resuelto;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Teo tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12 }}>
          <p className="of-rotulo">{it.fondo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>Valor en el año t: <Formula tex={`${it.b}^{t}`} /> millones. Un año atrás: ÷ {it.b}.</p>
        </div>
      </div>
      <div className="h06-linea" key={it.id} style={{ gridTemplateColumns: `repeat(${anios.length}, minmax(0,1fr))` }} role="list" aria-label="Valor del fondo por año">
        {anios.map((t) => {
          const v = pot(it.b, t);
          const lado = Math.max(16, Math.min(58, 30 * Math.sqrt(v.n / v.d)));
          return (
            <div key={t} className="h06-anio" role="listitem" aria-label={`Año ${t}: ${mostrado(t) ? verNumero(v) : "por calcular"}`}>
              <div className="h06-bolsa">{mostrado(t) ? <Ilustrado id="bolsa-dinero" alto={lado} className="of-cae" /> : <span className="h06-pide" style={{ font: "700 20px Geist Mono" }}>?</span>}</div>
              <span className={`h06-valor ${t === 0 ? "h06-hoy" : ""}`}>{mostrado(t) ? <Formula tex={texNumero(v)} /> : ""}</span>
              <span className="h06-t">{t === 0 ? "hoy" : t < 0 ? `hace ${-t}` : `en ${t}`}<b><Formula tex={`${it.b}^{${t}}`} /></b></span>
            </div>
          );
        })}
      </div>
      <p className="of-texto of-texto--2" style={{ textAlign: "center", fontSize: 13 }}>← cada paso a la izquierda: ÷ {it.b}</p>
      <h2 className="of-consigna">¿Cuánto vale <Formula tex={`${it.b}^{${it.t}}`} />?</h2>
      <PreguntaNumero key={"q" + it.id} pedida={it.res} tipicos={it.tipicos} retroBien={it.retro} etiqueta="Valor en millones"
        retroDistinto={`Empieza en 1 (hoy) y divide entre ${it.b} por cada año atrás.`}
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
