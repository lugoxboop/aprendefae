/*
 * pc-pr-h12 · REPASO MEZCLADO T6–T7 (Gen) — práctica intercalada de ecuaciones (T6) y
 * razones, proporciones, porcentajes y conversión (T7). Medio.
 *
 * Ingenio: el último día de la cumbre. El tranvía de la delegación recorre la agenda
 * (siete paradas, de 8:00 a 18:00) y solo avanza a la siguiente parada cuando el
 * coordinador resuelve el problema de esa hora. Los tipos se intercalan (ecuación,
 * proporción, porcentaje, inversa, conversión, cambio porcentual, ecuación) y cada uno
 * lleva su etiqueta (se muestra al resolver, para no regalar la herramienta) y el panel ve
 * en qué subtema falla el grupo. Respuesta
 * abierta en todas (M1), con retro propia de cada error típico del plan.
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007; M3 de la skill).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Escena, Hoja, Ilustrado, Portada, PreguntaNumero, Progreso, Teo, useRonda } from "./comun/delegacion.jsx";

export const PARADAS = [
  { id: "r1", hora: "8:00", tipo: "Ecuación (T6)", caso: "El salón tiene x filas de 8 sillas y 6 sillas sueltas: 70 sillas en total.", tex: "8x + 6 = 70",
    pregunta: "¿Cuántas filas (x) hay?", pedida: 8, tipicos: [{ resp: "76/8", retro: "El 6 se resta: 8x = 64." }, { resp: "9,5", retro: "El 6 se resta: 8x = 64." }], bien: "8x = 64, x = 8 filas." },
  { id: "r2", hora: "9:30", tipo: "Proporción", caso: "En el café van 5 tazas por cada 4 delegados. Bajan 12 delegados.", tex: "\\tfrac{5}{4} = \\tfrac{x}{12}",
    pregunta: "¿Cuántas tazas hay que servir?", pedida: 15, tipicos: [{ resp: "13", retro: "Sumaste 8; la razón se conserva multiplicando (× 3)." }, { resp: "48/5", retro: "Cruzaste mal: 5 · 12 ÷ 4." }], bien: "× 3 a los dos lados: 15 tazas." },
  { id: "r3", hora: "11:00", tipo: "Porcentaje", caso: "El almuerzo cuesta 300 mil pesos más IVA de 19 %.", tex: "300\\ \\text{mil} + 19\\,\\%\\ \\text{IVA}",
    pregunta: "¿Cuánto se paga en total, en miles?", pedida: 357, tipicos: [{ resp: "57", retro: "Ese es solo el IVA; falta sumarle los 300." }, { resp: "319", retro: "Sumaste 19; el IVA es el 19 % de 300 = 57." }], bien: "300 × 1,19 = 357 mil pesos." },
  { id: "r4", hora: "13:00", tipo: "Regla de tres inversa", caso: "Con 4 buses, llevar a todos al museo toma 9 viajes. Hoy hay 6 buses.", tex: "\\begin{array}{c|c} \\text{buses} & \\text{viajes}\\\\ \\hline 4 & 9\\\\ 6 & x \\end{array}",
    pregunta: "¿Cuántos viajes hacen falta con 6 buses?", pedida: 6, tipicos: [{ resp: "27/2", retro: "Así la hiciste directa: más buses, MENOS viajes." }, { resp: "13,5", retro: "Así la hiciste directa: más buses, MENOS viajes." }], bien: "4 · 9 = 36; 36 ÷ 6 = 6 viajes." },
  { id: "r5", hora: "14:30", tipo: "Conversión", caso: "Del museo a la sede hay 1,8 km. El mapa del bus está en metros.", tex: "1{,}8\\,\\text{km} = x\\,\\text{m}",
    pregunta: "¿Cuántos metros son?", pedida: 1800, tipicos: [{ resp: "0,0018", retro: "Dividiste; km a m se multiplica por 1000." }, { resp: "180", retro: "1 km son 1000 m, no 100." }], bien: "1,8 × 1000 = 1800 m." },
  { id: "r6", hora: "16:00", tipo: "Cambio porcentual", caso: "Ayer se sirvieron 50 cafés; hoy, 60.", tex: "50 \\to 60\\ \\text{cafés}",
    pregunta: "¿En qué porcentaje subieron los cafés?", pedida: 20, tipicos: [{ resp: "10", retro: "10 son cafés; falta dividir entre 50." }, { resp: "50/3", retro: "Dividiste entre 60, el nuevo; se divide entre 50." }, { resp: "16,7", retro: "Dividiste entre 60, el nuevo; se divide entre 50." }], bien: "10 ÷ 50 = 0,2 = 20 %." },
  { id: "r7", hora: "18:00", tipo: "Ecuación (T6)", caso: "La cena: el doble de (x − 3) mesas es igual a x + 4 mesas.", tex: "2(x - 3) = x + 4",
    pregunta: "¿Cuánto vale x?", pedida: 10, tipicos: [{ resp: "7", retro: "El 2 multiplica también al −3: 2x − 6." }, { resp: "1", retro: "Revisa los signos: 2x − 6 = x + 4, x = 10." }], bien: "2x − 6 = x + 4, x = 10." },
];

const CSS = `
.h12-ruta { position: relative; height: 118px; border-radius: 16px; overflow: hidden; border: 1px solid #3A3F49; background: linear-gradient(#26304a, #151a26 70%); }
.h12-via { position: absolute; left: 18px; right: 18px; top: 82px; height: 8px; border-radius: 4px; background: repeating-linear-gradient(90deg, #6b5440 0 6px, #3a2f28 6px 12px); }
.h12-parada { position: absolute; top: 76px; width: 20px; height: 20px; margin-left: -10px; border-radius: 50%; border: 3px solid #D7DAE0; background: #151a26; }
.h12-parada[data-hecha="1"] { background: #4FC2B2; } .h12-parada[data-hecha="0"] { background: #F28B6A; }
.h12-hora { position: absolute; top: 98px; transform: translateX(-50%); font: 600 10.5px/1 "Geist Mono", monospace; color: #B6BBC5; white-space: nowrap; }
.h12-tren { position: absolute; top: 18px; transition: left 900ms cubic-bezier(.3,.9,.4,1); }
.h12-tipo { display: inline-block; padding: 3px 9px; border-radius: 999px; border: 1.5px solid #F2C14E; color: #F2C14E; font: 700 12.5px/1.3 Geist, Inter, sans-serif; }
@media (prefers-reduced-motion: reduce) { .h12-tren { transition: none; } }
`;

export default function H12RepasoMezclado({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PARADAS.length, terminar);
  const id = pieza?.id ?? "pc-pr-h12-repaso-mezclado";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tranvia", alto: 90 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "reloj-pared", alto: 80 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="Último día de la cumbre. El tranvía de la delegación recorre la agenda y solo avanza cuando resuelves el problema de cada hora."
        reto="Resuelve cada parada para que el tranvía siga." />
    );
  }

  const it = PARADAS[ronda.paso];
  const n = PARADAS.length;
  const pos = (k) => `calc(18px + (100% - 36px) * ${k / (n - 1)})`;
  const donde = ronda.resuelto ? Math.min(ronda.paso + 1, n - 1) : ronda.paso;

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS}</style>
      <Progreso total={n} resultados={ronda.resultados} />
      <div className="h12-ruta" data-escena role="img" aria-label={`El tranvía va en la parada de las ${PARADAS[donde].hora}`}>
        <div className="h12-via" />
        {PARADAS.map((p, k) => (
          <span key={p.id}>
            <span className="h12-parada" style={{ left: pos(k) }} data-hecha={k < ronda.resultados.length ? (ronda.resultados[k] ? "1" : "0") : undefined} />
            {(k % 2 === 0 || k === n - 1) && <span className="h12-hora" style={{ left: pos(k) }}>{p.hora}</span>}
          </span>
        ))}
        <div className="h12-tren" style={{ left: pos(donde), transform: `translateX(-${(donde / (n - 1)) * 100}%)` }}><Ilustrado id="tranvia" alto={60} /></div>
      </div>
      <Escena mascota={<Teo tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={130} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">{it.hora} · parada {ronda.paso + 1} de {n}</p>
          {ronda.resuelto ? <span className="h12-tipo of-cae" style={{ marginTop: 6 }}>Era: {it.tipo}</span> : <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>¿Qué herramienta pide?</p>}
        </div>
      </Escena>
      <p className="of-caso" key={"c" + it.id}>{it.caso} (Cifras inventadas.)</p>
      <Hoja key={"h" + it.id}><div style={{ textAlign: "center", fontSize: 22 }}><Formula tex={it.tex} /></div></Hoja>
      {!ronda.resuelto && <h2 className="of-consigna">{it.pregunta}</h2>}
      <PreguntaNumero key={"n" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.pregunta}
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id, tipo: it.tipo })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
