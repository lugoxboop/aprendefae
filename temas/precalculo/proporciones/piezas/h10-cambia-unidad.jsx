/*
 * pc-pr-h10 · CAMBIA LA UNIDAD (Gen) — P12 factores unitarios (multiplicar por 1 escrito de
 * otra forma; las unidades se cancelan como factores) y P13 área y volumen. Medio.
 *
 * Ingenio: la delegación cambia de país y todo cambia de unidad: km a m, pesos a dólares,
 * km/h a m/s, m² a cm². En la cadena de la hoja, la cantidad espera su FACTOR. El
 * coordinador elige entre dos tarjetas (el mismo 1, volteado); con la buena, la unidad de
 * partida se TACHA arriba y abajo (se ve por qué se multiplica o se divide); con la mala,
 * la unidad queda dos veces y la retro lo dice. Luego escribe el número con su unidad
 * nueva. En u4 el cuadrado de 1 m partido en 100 × 100 cuadritos muestra por qué 1 m² son
 * 10 000 cm² y no 100. Progresión: u1 un factor; u2 la tasa de cambio (E-P10); u3 dos
 * factores; u4 área (E-P11); u5 volumen a litros.
 * Respaldo: ejemplo resuelto con la unidad que se mueve (plan P12; Renkl y Atkinson, 2003).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Hoja, Portada, PreguntaNumero, Progreso, Teo, useRonda } from "./comun/delegacion.jsx";

const T = (u) => `\\text{${u}}`;
const X = (u) => `\\cancel{\\text{${u}}}`;
const F = (arriba, abajo) => `\\dfrac{${arriba}}{${abajo}}`;

export const ITEMS = [
  { id: "u1", titulo: "Del hotel a la sede", objeto: "senal-vial", caso: "Del hotel a la sede hay 2,5 km. El mapa del país sede está en metros.",
    cantidad: `2{,}5\\,${T("km")}`, pregunta: "¿Cuántos metros hay?", unidad: "m", pedida: 2500,
    pasos: [{ correcta: "f1", opciones: [
      { id: "f1", tex: F(`1000\\,${T("m")}`, `1\\,${T("km")}`), retro: "km arriba y km abajo: se tachan y quedan metros.", hecho: F(`1000\\,${T("m")}`, `1\\,${X("km")}`), tacha: `2{,}5\\,${X("km")}` },
      { id: "f2", tex: F(`1\\,${T("km")}`, `1000\\,${T("m")}`), retro: "Así queda km · km arriba: no se cancela. Voltea el factor." }] }],
    tipicos: [{ resp: "0,0025", retro: "Dividiste: con el factor bueno se multiplica por 1000." }, { resp: "250", retro: "1 km son 1000 m, no 100." }],
    bien: "2,5 × 1000 = 2500 m." },
  { id: "u2", titulo: "Pesos a dólares", objeto: "bolsa-dinero", caso: "Teo tiene 600 mil pesos para el viaje. Tasa inventada: 1 dólar = 4 mil pesos.",
    cantidad: `600\\,${T("mil pesos")}`, pregunta: "¿Cuántos dólares recibe?", unidad: "dólares", pedida: 150,
    pasos: [{ correcta: "f1", opciones: [
      { id: "f1", tex: F(`1\\,${T("dólar")}`, `4\\,${T("mil pesos")}`), retro: "Pesos arriba y pesos abajo: se tachan y quedan dólares.", hecho: F(`1\\,${T("dólar")}`, `4\\,${X("mil pesos")}`), tacha: `600\\,${X("mil pesos")}` },
      { id: "f2", tex: F(`4\\,${T("mil pesos")}`, `1\\,${T("dólar")}`), retro: "Así quedan pesos · pesos ÷ dólar: no se tacha (E-P10)." }] }],
    tipicos: [{ resp: "2400", retro: "Multiplicaste por la tasa: pesos a dólares se divide entre 4." }],
    bien: "600 ÷ 4 = 150 dólares." },
  { id: "u3", titulo: "La velocidad del tren", objeto: "estacion-tren", caso: "El tren al aeropuerto va a 72 km/h. El folleto pide la velocidad en m/s.",
    cantidad: F(`72\\,${T("km")}`, `1\\,${T("h")}`), pregunta: "¿Cuántos metros por segundo?", unidad: "m/s", pedida: 20,
    pasos: [
      { correcta: "f1", opciones: [
        { id: "f1", tex: F(`1000\\,${T("m")}`, `1\\,${T("km")}`), retro: "km se tacha; quedan m por hora.", hecho: F(`1000\\,${T("m")}`, `1\\,${X("km")}`), tacha: F(`72\\,${X("km")}`, `1\\,${T("h")}`) },
        { id: "f2", tex: F(`1\\,${T("km")}`, `1000\\,${T("m")}`), retro: "Así km queda arriba dos veces: voltea el factor." }] },
      { correcta: "f1", opciones: [
        { id: "f1", tex: F(`1\\,${T("h")}`, `3600\\,${T("s")}`), retro: "h se tacha; quedan m por segundo.", hecho: F(`1\\,${X("h")}`, `3600\\,${T("s")}`), tacha: F(`72\\,${X("km")}`, `1\\,${X("h")}`) },
        { id: "f2", tex: F(`3600\\,${T("s")}`, `1\\,${T("h")}`), retro: "Así h queda abajo dos veces: voltea el factor." }] }],
    tipicos: [{ resp: "259200", retro: "Multiplicaste por 3600; la hora está abajo: se divide." }, { resp: "72000", retro: "Faltó el factor de las horas: ÷ 3600." }],
    bien: "72 × 1000 ÷ 3600 = 20 m/s." },
  { id: "u4", titulo: "La alfombra del salón", objeto: "baldosa", caso: "La alfombra de la tarima mide 3 m². El proveedor cotiza en cm².", area: true,
    cantidad: `3\\,${T("m}^2\\text{")}`, pregunta: "¿Cuántos cm² son?", unidad: "cm²", pedida: 30000,
    pasos: [{ correcta: "f1", opciones: [
      { id: "f1", tex: F(`10\\,000\\,${T("cm}^2\\text{")}`, `1\\,${T("m}^2\\text{")}`), retro: "1 m² son 100 × 100 cuadritos de 1 cm².", hecho: F(`10\\,000\\,${T("cm}^2\\text{")}`, `1\\,\\cancel{\\text{m}^2}`), tacha: `3\\,\\cancel{\\text{m}^2}` },
      { id: "f2", tex: F(`100\\,${T("cm}^2\\text{")}`, `1\\,${T("m}^2\\text{")}`), retro: "100 es el factor de la LONGITUD. Mira el cuadrado: 100 × 100." }] }],
    tipicos: [{ resp: "300", retro: "Usaste el factor de la longitud: 1 m² son 10 000 cm²." }],
    bien: "3 × 10 000 = 30 000 cm²." },
  { id: "u5", titulo: "El tanque del salón", objeto: "tinaja", caso: "El tanque de agua del salón tiene 0,5 m³. Dato: 1 m³ = 1000 litros.",
    cantidad: `0{,}5\\,${T("m}^3\\text{")}`, pregunta: "¿Cuántos litros caben?", unidad: "litros", pedida: 500,
    pasos: [{ correcta: "f2", opciones: [
      { id: "f1", tex: F(`1\\,${T("m}^3\\text{")}`, `1000\\,${T("L")}`), retro: "Así m³ queda arriba dos veces: voltea el factor." },
      { id: "f2", tex: F(`1000\\,${T("L")}`, `1\\,${T("m}^3\\text{")}`), retro: "m³ se tacha; quedan litros.", hecho: F(`1000\\,${T("L")}`, `1\\,\\cancel{\\text{m}^3}`), tacha: `0{,}5\\,\\cancel{\\text{m}^3}` }] }],
    tipicos: [{ resp: "1/2000", retro: "Dividiste: con el factor bueno se multiplica por 1000." }, { resp: "0,0005", retro: "Dividiste: con el factor bueno se multiplica por 1000." }],
    bien: "0,5 × 1000 = 500 litros." },
];

function Cuadrado() {
  const n = 20, L = 150, c = L / n;
  return (
    <svg viewBox="0 0 268 190" role="img" aria-label="Un cuadrado de 1 metro de lado partido en 100 por 100 cuadritos de 1 centímetro" style={{ display: "block", width: "100%", maxWidth: 290, height: "auto", margin: "0 auto" }}>
      <g transform="translate(46 14)">
        <rect width={L} height={L} fill="#FCEFC7" stroke="#9a6b00" strokeWidth="2.5" />
        {Array.from({ length: n - 1 }, (_, k) => <line key={"v" + k} x1={(k + 1) * c} y1="0" x2={(k + 1) * c} y2={L} stroke="#9a6b00" strokeOpacity=".35" />)}
        {Array.from({ length: n - 1 }, (_, k) => <line key={"h" + k} x1="0" y1={(k + 1) * c} x2={L} y2={(k + 1) * c} stroke="#9a6b00" strokeOpacity=".35" />)}
        <text x={L / 2} y={L + 18} textAnchor="middle" fill="#0b7d93" style={{ font: "700 13px Geist Mono, monospace" }}>1 m = 100 cm</text>
        <text x="-8" y={L / 2} textAnchor="middle" fill="#6b4fd8" transform={`rotate(-90 -8 ${L / 2})`} style={{ font: "700 13px Geist Mono, monospace" }}>1 m = 100 cm</text>
      </g>
      <text x="200" y="40" fill="#121418" style={{ font: "700 13px Geist Mono, monospace" }}>100</text>
      <text x="200" y="56" fill="#121418" style={{ font: "700 13px Geist Mono, monospace" }}>× 100</text>
      <text x="200" y="74" fill="#7a5600" style={{ font: "800 13px Geist Mono, monospace" }}>=10 000</text>
    </svg>
  );
}

export default function H10CambiaUnidad({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-pr-h10-cambia-unidad";
  const [p, setP] = useState(0);
  const [okF, setOkF] = useState(true);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "cinta-metrica", alto: 74 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "maleta", alto: 88 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="En el país sede todo viene en otra unidad. Un factor unitario como 1000 m / 1 km vale 1: multiplicar por él cambia la unidad, no la cantidad."
        reto="Elige el factor unitario que cancela la unidad y calcula." />
    );
  }

  const it = ITEMS[ronda.paso];
  const hechos = it.pasos.slice(0, ronda.resuelto ? it.pasos.length : p).map((s) => s.opciones.find((o) => o.id === s.correcta));
  const inicio = hechos.length ? hechos[hechos.length - 1].tacha : it.cantidad;
  const cadena = [inicio, ...hechos.map((h) => h.hecho), ...(p < it.pasos.length && !ronda.resuelto ? ["\\boxed{\\;?\\;}"] : [])].join("\\cdot ");
  const final = p >= it.pasos.length || ronda.resuelto;

  function factor({ ok }) { if (!ok) setOkF(false); setTimeout(() => setP((x) => x + 1), 900); }
  function seguir() { setP(0); setOkF(true); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{`.h10-cadena { font-size: clamp(16px, 5.2vw, 21px); text-align: center; min-height: 64px; display: grid; place-items: center; overflow-x: auto; } .h10-cadena .katex .cancel-pad { color: #b0402a; } .h10-tramo { white-space: nowrap; max-width: 100%; padding-inline: 3px; }`}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena izq={{ id: it.objeto, alto: 78, abajo: 24 }} mascota={<Teo tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={126} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>Cifras inventadas.</p>
        </div>
      </Escena>
      <p className="of-caso" key={"c" + it.id}>{it.caso}</p>
      <Hoja rotulo="La cadena de factores" key={"h" + it.id}>
        {it.area && <Cuadrado />}
        <div className="h10-cadena" aria-live="polite"><span className="h10-tramo"><Formula tex={cadena} /></span>{ronda.resuelto && <span className="h10-tramo"><Formula tex={`= ${String(it.pedida).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,")}\\,\\text{${it.unidad.replace("²", "}^2\\text{")}}`} /></span>}</div>
      </Hoja>
      {!final ? (
        <>
          <h2 className="of-consigna">¿Qué factor cancela la unidad de partida?</h2>
          <Elige key={it.id + p} opciones={it.pasos[p].opciones.map((o) => ({ ...o, texto: <span style={{ fontSize: 19 }}><Formula tex={o.tex} /></span> }))}
            correcta={it.pasos[p].correcta} etiqueta="Los dos factores" onResuelta={factor} onFallo={() => onFallo?.({ item: it.id, paso: p })} />
        </>
      ) : (
        <>
          {!ronda.resuelto && <h2 className="of-consigna">{it.pregunta}</h2>}
          <PreguntaNumero key={"n" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.pregunta} conFraccion={it.id === "u5"}
            prefijo={null} onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok && okF, `${respuesta} ${it.unidad}`)} onFallo={() => onFallo?.({ item: it.id, paso: "numero" })} />
          {!ronda.resuelto && <p className="of-texto--2" style={{ margin: 0 }}>En {it.unidad}; sin puntos de miles.</p>}
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
