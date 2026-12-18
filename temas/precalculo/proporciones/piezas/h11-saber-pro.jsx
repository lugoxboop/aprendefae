/*
 * pc-pr-h11 · PROBLEMA TIPO SABER PRO (Gen) — P14 elegir la herramienta: razón, directa,
 * inversa, porcentaje o conversión. Difícil. Práctica MEZCLADA.
 *
 * Ingenio: el tablero de corcho de la oficina tiene las fichas de la cumbre con los datos
 * en tabla, como en Saber Pro (plan §1). En cada ficha el coordinador primero ELIGE LA
 * HERRAMIENTA (cinco fichas: razón, directa, inversa, porcentaje, conversión) y después
 * escribe el número y concluye en el contexto. Una herramienta mala recibe la pista propia
 * del caso (no la respuesta). Orden al azar en cada intento (intercalado, no por bloques).
 * Respaldo: práctica intercalada (Rohrer y Taylor, 2007); elegir la estrategia antes de
 * calcular (Star y Rittle-Johnson, 2008).
 */
import { useState } from "react";
import { BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Portada, PreguntaNumero, Progreso, Teo, barajar, useRonda } from "./comun/delegacion.jsx";

const HERRAMIENTAS = [
  { id: "razon", texto: "Razón (partes de un todo)" },
  { id: "directa", texto: "Regla de tres directa" },
  { id: "inversa", texto: "Regla de tres inversa" },
  { id: "porcentaje", texto: "Porcentaje" },
  { id: "conversion", texto: "Conversión de unidades" },
];

export const FICHAS = [
  { id: "s1", titulo: "Traductores del informe", herramienta: "inversa", tabla: [["Traductores", "6"], ["Días que tardan", "8"], ["Traductores mañana", "4"]],
    pregunta: "¿En cuántos días terminan 4 traductores?", pedida: 12, pista: "Con menos traductores tardan MÁS días: una baja y la otra sube.",
    tipicos: [{ resp: "16/3", retro: "Así la hiciste directa: menos traductores, MÁS días." }, { resp: "5,33", retro: "Así la hiciste directa: menos traductores, MÁS días." }],
    bien: "6 · 8 = 48; 48 ÷ 4 = 12 días." },
  { id: "s2", titulo: "Presupuesto del hotel", herramienta: "porcentaje", tabla: [["Presupuesto total", "2400 dólares"], ["Parte para el hotel", "15 %"]],
    pregunta: "¿Cuántos dólares van al hotel?", pedida: 360, pista: "Te dan un todo y un por ciento de él.",
    tipicos: [{ resp: "36000", retro: "Falta dividir entre 100: 15 % es 0,15." }, { resp: "160", retro: "Dividiste 2400 entre 15; se multiplica por 0,15." }],
    bien: "0,15 · 2400 = 360 dólares." },
  { id: "s3", titulo: "Cambio de moneda", herramienta: "conversion", tabla: [["Dinero de un delegado", "150 dólares"], ["Tasa (inventada)", "1 dólar = 4 mil pesos"]],
    pregunta: "¿Cuántos miles de pesos son?", pedida: 600, pista: "Es la misma cantidad de dinero en otra unidad.",
    tipicos: [{ resp: "37,5", retro: "Dividiste: dólares a pesos se multiplica por 4." }, { resp: "75/2", retro: "Dividiste: dólares a pesos se multiplica por 4." }],
    bien: "150 · 4 = 600 mil pesos." },
  { id: "s4", titulo: "Gasolina del bus", herramienta: "directa", tabla: [["Litros", "5"], ["Km recorridos", "60"], ["Km del viaje", "180"]],
    pregunta: "¿Cuántos litros necesita para 180 km?", pedida: 15, pista: "Más kilómetros piden MÁS litros, al mismo ritmo.",
    tipicos: [{ resp: "5/3", retro: "Así la hiciste inversa: más km, MÁS litros." }, { resp: "2160", retro: "Cruzaste mal: 5 · 180 ÷ 60." }],
    bien: "5 · 180 ÷ 60 = 15 litros." },
  { id: "s5", titulo: "La comitiva", herramienta: "razon", tabla: [["Delegados", "18"], ["Ministerios : universidades", "2 : 1"]],
    pregunta: "¿Cuántos delegados son de universidades?", pedida: 6, pista: "Un grupo partido en dos partes con una razón dada.",
    tipicos: [{ resp: "9", retro: "La razón es 2 : 1, no mitad y mitad: son 3 cintas." }, { resp: "12", retro: "Esos son los de ministerios: 2 cintas de 6." }],
    bien: "2 + 1 = 3 cintas de 6: universidades, 6." },
  { id: "s6", titulo: "La factura con IVA", herramienta: "porcentaje", tabla: [["Factura con IVA", "238 mil pesos"], ["IVA en Colombia", "19 %"]],
    pregunta: "¿Cuánto valía sin IVA, en miles de pesos?", pedida: 200, pista: "Un precio con un por ciento ya sumado: es la base × 1,19.",
    tipicos: [{ resp: "192,78", retro: "Restaste el 19 % de 238; se divide entre 1,19." }, { resp: "219", retro: "Restaste 19; se divide entre 1,19." }],
    bien: "238 ÷ 1,19 = 200 mil pesos." },
];

const CSS = `
.h11-corcho { padding: 14px; border-radius: 14px; border: 14px solid transparent; border-image: url(/gestion-proyectos/ilustrados/tablero-corcho.webp) 30 fill / 14px; background: #c79a63; }
.h11-ficha { background: #FFFDF6; color: #121418; border-radius: 6px; padding: 10px 12px; box-shadow: 0 6px 14px rgba(0,0,0,.3); transform: rotate(-.6deg); position: relative; }
.h11-ficha::before { content: ""; position: absolute; top: -8px; left: 50%; width: 14px; height: 14px; border-radius: 50%; background: #F592CF; border: 2px solid #7d1356; transform: translateX(-50%); }
.h11-ficha table { width: 100%; border-collapse: collapse; font-size: 15px; }
.h11-ficha td { padding: 6px 4px; border-top: 1px solid #e3dccb; }
.h11-ficha td:last-child { text-align: right; font: 700 15px/1.2 "Geist Mono", monospace; color: #0b7d93; }
.h11-herr { display: inline-block; margin-top: 6px; padding: 3px 9px; border-radius: 999px; background: #E6F7FB; color: #0b5e6f; font: 700 13px/1.3 Geist, Inter, sans-serif; border: 1.5px solid #0b7d93; }
`;

export default function H11SaberPro({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => barajar(FICHAS));
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-pr-h11-saber-pro";
  const [fase, setFase] = useState("herramienta");
  const [okH, setOkH] = useState(true);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-corcho", alto: 100, abajo: 20 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "portapapeles", alto: 84 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="Seis fichas de la cumbre en el tablero, con datos en tabla como en Saber Pro. Baja por las cuatro preguntas: unidad, por ciento, razón, cómo se mueven."
        reto="Elige la herramienta de cada ficha y resuélvela." />
    );
  }

  const f = orden[ronda.paso];
  const nombreH = HERRAMIENTAS.find((h) => h.id === f.herramienta).texto;
  const opciones = HERRAMIENTAS.map((h) => ({ ...h, retro: h.id === f.herramienta ? `Sí: ${h.texto.toLowerCase()}.` : f.pista }));
  function seguir() { setFase("herramienta"); setOkH(true); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "portapapeles", alto: 74, abajo: 24 }} alto={124} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Ficha {ronda.paso + 1} de {orden.length}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Cifras inventadas; IVA real.</p>
        </div>
      </Escena>
      <div className="h11-corcho" key={f.id} data-escena>
        <div className="h11-ficha of-cae">
          <p className="of-rotulo" style={{ color: "#565C66", marginBottom: 4 }}>{f.titulo}</p>
          <table><tbody>{f.tabla.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table>
          <p style={{ margin: "8px 0 0", font: "600 15px/1.35 Geist, Inter, sans-serif" }}>{f.pregunta}</p>
          {fase === "numero" && <span className="h11-herr of-cae">Herramienta: {nombreH}</span>}
        </div>
      </div>
      {fase === "herramienta" ? (
        <>
          <h2 className="of-consigna">¿Qué herramienta resuelve esta ficha?</h2>
          <Elige key={"h" + f.id} opciones={opciones} correcta={f.herramienta} etiqueta="Las cinco herramientas"
            onResuelta={({ ok }) => { setOkH(ok); setTimeout(() => setFase("numero"), 900); }} onFallo={() => onFallo?.({ item: f.id, paso: "herramienta" })} />
        </>
      ) : (
        <>
          {!ronda.resuelto && <h2 className="of-consigna">Resuélvela: escribe el número.</h2>}
          <PreguntaNumero key={"n" + f.id} pedida={f.pedida} tipicos={f.tipicos} retroBien={f.bien} etiqueta={f.pregunta}
            onResuelta={({ ok, respuesta }) => ronda.anotar(f.id, ok && okH, respuesta)} onFallo={() => onFallo?.({ item: f.id, paso: "numero" })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
