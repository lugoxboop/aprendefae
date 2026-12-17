/*
 * pc-ec-h04 · ¿QUÉ TASA HACE FALTA? (Gen) — Q5 despejar una variable de una fórmula. Medio.
 *
 * Ingenio: Teo, el tesorero, tiene fórmulas de la cumbre (interés simple,
 * perímetro del salón, la temperatura de la sede) y necesita la letra que NO
 * conoce. Dos pasos por ítem: 1) despejar la letra marcada (cian, con «?»):
 * cada letra es un número y se hace lo mismo a los dos lados (Q2); 2) poner
 * los datos y dar el número. El objeto ilustrado de cada fórmula está al lado
 * de la hoja. Ejemplo que se retira (M4): t1 trae la operación de Teo (ficha
 * rosa «÷ P·t a los dos lados»); t2–t4 sin ayuda. Errores del plan: despejar
 * a medias, dividir solo un factor (típicos con retro propia).
 * Respaldo: Renkl y Atkinson (2003); transferencia del procedimiento de Q2 a
 * letras (plan Q5); generación antes de cálculo.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, PreguntaNumero, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, Hoja, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";

const C = (t) => `\\color{#0b7d93}{\\boxed{${t}}}`;
export const ITEMS = [
  { id: "t1", titulo: "El fondo de la cumbre", objeto: "caja-fuerte", formula: `I=P\\,${C("r")}\\,t`, letra: "r",
    leyenda: "I interés · P lo invertido · r tasa · t años", ayuda: "\\div\\,(P\\cdot t)\\ \\text{a los dos lados}",
    pedida: "I/(P*t)", mostrar: "I/(P t)", teclas: ["I", "P", "t", "/", "(", ")", "·", "⌫"],
    tipicos: [{ resp: "I*P*t", retro: "r está multiplicada: para quitar P y t se divide." }, { resp: "I/P", retro: "Falta dividir también entre t." }, { resp: "P*t/I", retro: "Al revés: I queda arriba." }],
    bienDespeje: "r = I/(P·t): se divide entre P·t a los dos lados.",
    datos: "I = 6\\quad P = 40\\quad t = 3", calc: "r=\\dfrac{6}{40\\cdot 3}", pregunta: "¿Qué tasa hace falta? (en decimal)", num: "1/20",
    tipicosNum: [{ resp: "20", retro: "Al revés: 6 ÷ 120, no 120 ÷ 6." }, { resp: "1/2", retro: "Abajo va 40 · 3 = 120." }],
    bienNum: "r = 0,05, es decir 5 % al año (cifras inventadas)." },
  { id: "t2", titulo: "¿Cuántos años en el fondo?", objeto: "reloj-arena", formula: `I=P\\,r\\,${C("t")}`, letra: "t",
    leyenda: "I interés · P lo invertido · r tasa · t años",
    pedida: "I/(P*r)", mostrar: "I/(P r)", teclas: ["I", "P", "r", "/", "(", ")", "·", "⌫"],
    tipicos: [{ resp: "I/P", retro: "Falta dividir también entre r." }, { resp: "I-P*r", retro: "P·r multiplica a t: se divide, no se resta." }, { resp: "P*r/I", retro: "Al revés: I queda arriba." }],
    bienDespeje: "t = I/(P·r).",
    datos: "I = 9\\quad P = 60\\quad r = 0{,}05", calc: "t=\\dfrac{9}{60\\cdot 0{,}05}", pregunta: "¿Cuántos años?", num: 3,
    tipicosNum: [{ resp: "1/3", retro: "Al revés: 9 ÷ 3, no 3 ÷ 9." }, { resp: "27/100", retro: "Se divide entre 60 · 0,05 = 3, no se multiplica." }],
    bienNum: "t = 3 años: 60 · 0,05 = 3 y 9 ÷ 3 = 3." },
  { id: "t3", titulo: "La cinta del salón", objeto: "cinta-metrica", formula: `P=2l+2${C("a")}`, letra: "a",
    leyenda: "P perímetro · l largo · a ancho",
    pedida: "(P-2*l)/2", mostrar: "(P − 2l)/2", teclas: ["P", "l", "/", "(", ")", "−", "+", "⌫"],
    tipicos: [{ resp: "P-2*l/2", retro: "Se divide entre 2 TODO P − 2l, no solo 2l." }, { resp: "P/2-2*l", retro: "−2l también se divide entre 2." }, { resp: "P+2*l/2", retro: "Para quitar +2l se resta 2l a los dos lados." }, { resp: "(P+2*l)/2", retro: "Para quitar +2l se resta, no se suma." }],
    bienDespeje: "a = (P − 2l)/2: primero −2l, luego ÷ 2.",
    datos: "P = 46\\quad l = 15", calc: "a=\\dfrac{46-2\\cdot 15}{2}", pregunta: "¿Cuánto mide el ancho? (metros)", num: 8,
    tipicosNum: [{ resp: "31", retro: "Resta 2 · 15 = 30, no 15." }, { resp: "38", retro: "Divide entre 2 TODO 46 − 30." }],
    bienNum: "a = 8 m: (46 − 30) ÷ 2 = 8." },
  { id: "t4", titulo: "El clima de la sede", objeto: "termometro-pared", formula: `F=\\tfrac{9}{5}${C("C")}+32`, letra: "C",
    leyenda: "F grados Fahrenheit · C grados Celsius",
    pedida: "5*(F-32)/9", mostrar: "5(F − 32)/9", teclas: ["F", "/", "(", ")", "−", "+", "·", "⌫"],
    tipicos: [{ resp: "5*F/9-32", retro: "Primero se resta 32; después se multiplica por 5/9." }, { resp: "9*(F-32)/5", retro: "Para quitar ×9/5 se multiplica por 5/9." }, { resp: "5*(F+32)/9", retro: "Para quitar +32 se resta 32." }],
    bienDespeje: "C = 5(F − 32)/9: deshaces +32 y luego ×9/5.",
    datos: "F = 77", calc: "C=\\dfrac{5\\,(77-32)}{9}", pregunta: "¿Cuántos grados Celsius?", num: 25,
    tipicosNum: [{ resp: "81", retro: "Se multiplica por 5/9, no por 9/5." }, { resp: "193/9", retro: "Primero resta 32: 77 − 32 = 45." }],
    bienNum: "C = 25 °C: 45 · 5 ÷ 9 = 25." },
];

const CSS = `
.h04-hoja { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; }
.h04-formula { font-size: 25px; }
.h04-ley { margin: 4px 0 0; font: 600 13px/1.35 Geist, Inter, sans-serif; color: #565C66; }
.h04-ayuda { display: inline-block; margin-top: 8px; padding: 4px 10px; border-radius: 9px; border: 2px dashed #b3277f; background: #FDE3F3; font-size: 15px; }
.h04-ayuda .katex { color: #7d1356; }
.h04-datos { font-size: 18px; margin-top: 6px; }
@media (max-width: 400px) { .h04-obj { max-width: 62px; height: auto; object-fit: contain; } .h04-cab > svg:first-child { max-width: 84px; height: auto; } }
`;

export default function H04QueTasa({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-ec-h04-que-tasa";
  const [fase, setFase] = useState("despeje"); // despeje → numero
  const [okDespeje, setOkDespeje] = useState(true);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="caja-fuerte" alto={84} style={{ flex: "none", marginBottom: 24 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />
            <Ilustrado id="fajo-formularios" alto={76} style={{ flex: "none", marginBottom: 22 }} />
          </div>
        }
        papel="analista de presupuestos de la cumbre"
        contexto="Teo, el tesorero, usa fórmulas como I = P·r·t (interés simple). Cada letra es un número; él necesita la que no conoce."
        reto="Despeja la letra marcada y calcula su valor." />
    );
  }

  const it = ITEMS[ronda.paso];
  function seguir() { setFase("despeje"); setOkDespeje(true); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena of-escena--piso h04-cab" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0", minHeight: 128 }} key={it.id}>
        <Teo tamano={108} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>Falta <b style={{ color: "#4FC9E0" }}>{it.letra}</b> (cifras inventadas).</p>
        </div>
        <Ilustrado id={it.objeto} alto={84} className="h04-obj" style={{ flex: "none", marginBottom: 24 }} />
      </div>
      <Hoja rotulo="La fórmula">
        <div className="h04-formula"><Formula tex={it.formula} /></div>
        <p className="h04-ley">{it.leyenda}</p>
        {it.ayuda && fase === "despeje" && <span className="h04-ayuda" aria-label="Ayuda de Teo"><Formula tex={it.ayuda} /></span>}
        {fase === "numero" && <div className="h04-datos of-cae"><p className="of-rotulo" style={{ marginTop: 6 }}>Datos</p><Formula tex={it.datos} /><div style={{ marginTop: 6 }}><Formula tex={it.calc} /></div></div>}
      </Hoja>
      {fase === "despeje" ? (
        <>
          <h2 className="of-consigna">Escribe {it.letra} = …</h2>
          <PreguntaExpresion key={"d" + it.id} pedida={it.pedida} mostrar={it.mostrar} teclas={it.teclas} tipicos={it.tipicos}
            opciones={{ sinParentesis: false, reducida: false }} etiqueta={`${it.letra} igual a`} retroBien={it.bienDespeje}
            onResuelta={({ ok }) => { setOkDespeje(ok); setTimeout(() => setFase("numero"), 900); }} onFallo={() => onFallo?.({ item: it.id, paso: "despeje" })} />
        </>
      ) : (
        <>
          {!ronda.resuelto && <h2 className="of-consigna">{it.pregunta}</h2>}
          <PreguntaNumero key={"n" + it.id} pedida={it.num} tipicos={it.tipicosNum} retroBien={it.bienNum} etiqueta={it.pregunta}
            prefijo={<span style={{ font: "700 20px/1 Geist Mono, monospace", color: "#4FC9E0", whiteSpace: "nowrap" }}>{it.letra} =</span>}
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok && okDespeje, `${it.letra} = ${respuesta}`)} onFallo={() => onFallo?.({ item: it.id, paso: "numero" })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

