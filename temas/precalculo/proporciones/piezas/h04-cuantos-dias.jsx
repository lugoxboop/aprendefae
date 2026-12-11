/*
 * pc-pr-h04 · ¿CUÁNTOS DÍAS ALCANZA? (Gen) — P5 regla de tres directa y P6 inversa. Medio.
 *
 * Ingenio: la alacena de la delegación. Cada caso viene en PAREJA con su gemelo: el mismo
 * enunciado con una palabra cambiada (kg de arroz / días que alcanza), para comparar
 * soluciones lado a lado (plan P6). Dos pasos por caso: 1) la pregunta del plan, «si
 * una sube, ¿la otra sube o baja?» (autoexplicación); 2) escribir el número. Al acertar,
 * el modelo fiel aparece: en la directa, la tabla de razones con la misma operación en
 * las dos columnas; en la inversa, el RECTÁNGULO DE ÁREA FIJA (delegados × días = la
 * comida total), que se estira a lo ancho y se aplana sin cambiar su área (plan §1:
 * para la inversa no se usa la tabla con flechas iguales).
 * Progresión: d1/d2 los gemelos de la alacena; d3/d4 los traductores; d5 el bus (inversa
 * con resultado no entero en el típico). Error del plan: E-P4 (inversa como directa).
 * Respaldo: Rittle-Johnson y Star (2007) comparar lado a lado; Chi (1994) autoexplicación.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { AreaFija, BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Elige, Escena, Hoja, Portada, PreguntaNumero, Progreso, TablaRazones, Teo, useRonda } from "./comun/delegacion.jsx";

export const ITEMS = [
  { id: "d1", sentidoP: "Con más delegados, ¿se necesita más o menos arroz?", tipo: "directa", titulo: "Arroz para la delegación", objeto: "alacena", A: "delegados", B: "kg de arroz",
    caso: "12 delegados comen 30 kg de arroz en la cumbre. Llegan más: ahora son 20.", x1: 12, y1: 30, x2: 20,
    pregunta: "¿Cuántos kg de arroz comen 20 delegados?", pedida: 50, op: "× 5/3",
    tipicos: [{ resp: "18", retro: "Al revés: más delegados comen MÁS arroz, no menos." }, { resp: "38", retro: "Sumaste 8; se multiplica: 30 × 20 ÷ 12." }],
    bien: "Directa: 30 × 20 ÷ 12 = 50 kg." },
  { id: "d2", sentidoP: "Con más delegados, ¿la comida alcanza más o menos días?", tipo: "inversa", titulo: "Días que alcanza", objeto: "alacena", A: "delegados", B: "días",
    caso: "La comida de la alacena alcanza 10 días para 12 delegados. Llegan más: ahora son 20.", x1: 12, y1: 10, x2: 20,
    pregunta: "¿Cuántos días alcanza para 20 delegados?", pedida: 6,
    tipicos: [{ resp: "50/3", retro: "Así la resolviste como directa: más delegados, MENOS días." }, { resp: "16,67", retro: "Así la resolviste como directa: más delegados, MENOS días." }, { resp: "16,7", retro: "Así la resolviste como directa: más delegados, MENOS días." }],
    bien: "Inversa: 12 × 10 = 120 raciones; 120 ÷ 20 = 6 días." },
  { id: "d3", sentidoP: "Con más traductores, ¿traducen más o menos páginas al día?", tipo: "directa", titulo: "Páginas traducidas", objeto: "maquina-escribir", A: "traductores", B: "páginas al día",
    caso: "3 traductores traducen 45 páginas al día. Contratan 2 más: ahora son 5.", x1: 3, y1: 45, x2: 5,
    pregunta: "¿Cuántas páginas al día traducen 5?", pedida: 75, op: "× 5/3",
    tipicos: [{ resp: "27", retro: "Al revés: más traductores traducen MÁS páginas." }, { resp: "47", retro: "Sumaste 2; se multiplica: 45 × 5 ÷ 3." }],
    bien: "Directa: 45 × 5 ÷ 3 = 75 páginas." },
  { id: "d4", sentidoP: "Con más traductores, ¿tardan más o menos días?", tipo: "inversa", titulo: "El informe final", objeto: "maquina-escribir", A: "traductores", B: "días",
    caso: "3 traductores tardan 10 días en traducir el informe final. Contratan 2 más: ahora son 5.", x1: 3, y1: 10, x2: 5,
    pregunta: "¿En cuántos días lo traducen 5?", pedida: 6,
    tipicos: [{ resp: "50/3", retro: "Así la resolviste como directa: más traductores, MENOS días." }, { resp: "16,7", retro: "Así la resolviste como directa: más traductores, MENOS días." }, { resp: "8", retro: "Restaste 2 días; se conserva el producto: 3 × 10 ÷ 5." }],
    bien: "Inversa: 3 × 10 = 30 días-traductor; 30 ÷ 5 = 6 días." },
  { id: "d5", sentidoP: "Si va más rápido, ¿tarda más o menos horas?", tipo: "inversa", titulo: "El bus a la sede", objeto: "senal-vial", A: "km por hora", B: "horas",
    caso: "A 60 km por hora, el bus llega a la sede en 4 horas. Mañana irá a 80 km por hora.", x1: 60, y1: 4, x2: 80,
    pregunta: "¿En cuántas horas llega a 80 km por hora?", pedida: 3,
    tipicos: [{ resp: "16/3", retro: "Así la resolviste como directa: más rápido, MENOS horas." }, { resp: "5,33", retro: "Así la resolviste como directa: más rápido, MENOS horas." }, { resp: "2", retro: "Restaste 20 de algo; se conserva el producto: 60 × 4 ÷ 80." }],
    bien: "Inversa: 60 × 4 = 240 km; 240 ÷ 80 = 3 horas." },
];

const SUBE = [{ id: "sube", texto: "Más" }, { id: "baja", texto: "Menos" }];

export default function H04CuantosDias({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-pr-h04-cuantos-dias";
  const [fase, setFase] = useState("sentido");
  const [okSentido, setOkSentido] = useState(true);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "alacena", alto: 120, abajo: 20 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calendario-pared", alto: 76 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="La delegación crece y Teo pregunta por la comida, los traductores y el bus. Unas cantidades suben juntas; otras, cuando una sube, la otra baja."
        reto="Decide si da más o menos, y calcula." />
    );
  }

  const it = ITEMS[ronda.paso];
  const directa = it.tipo === "directa";
  const sentido = directa ? "sube" : "baja";
  const ver = fase === "numero" || ronda.resuelto;
  const k = it.x1 * it.y1;
  const opciones = SUBE.map((o) => ({ ...o, retro: o.id === sentido
    ? (directa ? `Más ${it.A}, más ${it.B}: regla de tres directa.` : `Más ${it.A}, menos ${it.B}: regla de tres inversa.`)
    : (directa ? `Al revés: con más ${it.A} hay más ${it.B}.` : `Al revés: el total se reparte entre más, así que menos ${it.B}.`) }));

  function seguir() { setFase("sentido"); setOkSentido(true); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena izq={{ id: it.objeto, alto: it.objeto === "alacena" ? 100 : 74, abajo: 22 }} mascota={<Teo tamano={108} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={132} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 14.5, marginTop: 4 }}>{it.A}: {it.x1} → <b style={{ color: "#4FC9E0" }}>{it.x2}</b></p>
        </div>
      </Escena>
      <p className="of-caso" key={it.id}>{it.caso} (Cifras inventadas.)</p>
      {ver && (
        <Hoja rotulo={directa ? "Directa: la misma operación a los dos lados" : "Inversa: el área (el total) no cambia"}>
          {directa ? (
            <TablaRazones colA={it.A} colB={it.B} filas={[{ a: it.x1, b: it.y1 }, { a: it.x2, b: ronda.resuelto ? it.pedida : null }]} ops={ronda.resuelto ? [{ texto: it.op }] : []} etiqueta={`Tabla de ${it.A} y ${it.B}`} />
          ) : (
            <>
              <AreaFija antes={ronda.resuelto ? [it.x1, it.y1] : null} x={ronda.resuelto ? it.x2 : it.x1} y={ronda.resuelto ? it.pedida : it.y1} maxX={Math.max(it.x1, it.x2) * 1.15} maxY={Math.max(it.y1, it.pedida) * 1.3}
                rotX={`${ronda.resuelto ? it.x2 : it.x1} ${it.A}`} rotY={`${ronda.resuelto ? it.pedida : it.y1} ${it.B}`}
                etiqueta={`Rectángulo de área ${k}: ${it.A} por ${it.B}`} />
              <div style={{ textAlign: "center", fontSize: 17 }}><Formula tex={`${it.x1}\\cdot ${it.y1} = ${k} = ${it.x2}\\cdot ${ronda.resuelto ? it.pedida : "\\,?"}`} /></div>
            </>
          )}
        </Hoja>
      )}
      {fase === "sentido" ? (
        <>
          <h2 className="of-consigna">{it.sentidoP}</h2>
          <Elige key={"s" + it.id} opciones={opciones} correcta={sentido} etiqueta="Sube o baja"
            onResuelta={({ ok }) => { setOkSentido(ok); setTimeout(() => setFase("numero"), 1000); }} onFallo={() => onFallo?.({ item: it.id, paso: "sentido" })} />
        </>
      ) : (
        <>
          {!ronda.resuelto && <h2 className="of-consigna">{it.pregunta}</h2>}
          <PreguntaNumero key={"n" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.pregunta}
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok && okSentido, respuesta)} onFallo={() => onFallo?.({ item: it.id, paso: "numero" })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
