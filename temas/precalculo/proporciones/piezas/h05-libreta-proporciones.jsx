/*
 * pc-pr-h05 · LA LIBRETA DE LAS PROPORCIONES (Gen) — P2–P6, encuentra el error. Medio.
 *
 * Ingenio: el conejo pasante resolvió en su libreta los problemas de la delegación. El
 * coordinador toca la PRIMERA línea mala (o «No hay error») y escribe el número bueno.
 * Después el gato lo comprueba con la cuenta que se conserva (la razón en la directa, el
 * producto en la inversa), y la libreta queda corregida en rojo junto a la línea mala.
 * Errores del plan: E-P2 (aditivo, p1), E-P4 (inversa como directa, p2), E-P5 (datos
 * cruzados mal, p3), p4 está bien a propósito, p5 dice «inversa» pero calcula directa
 * (E-P4 escondido, la más difícil). p1 primero, p2–p4 al azar, p5 al final.
 * Respaldo: ejemplos erróneos (Große y Renkl, 2007; Adams et al., 2014).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, Conejo, CSS_EA, Escena, CSS_OF, CSS_PR, Gato, Portada, PreguntaNumero, Progreso, RetroOF, barajar, useRonda } from "./comun/delegacion.jsx";

export const PAGINAS = [
  { id: "p1", titulo: "Mesas del salón", enunciado: "2 mesas alcanzan para 6 delegados. ¿Cuántos caben en 5 mesas?",
    lineas: ["De 2 a 5 mesas se suman 3.", "Delegados: 6 + 3 = 9."], mala: 0, pedida: 15,
    porLinea: ["Ahí: la razón se conserva multiplicando (× 2,5), no sumando.", "Esa suma está bien hecha; el error venía de antes."],
    bien: "15: de 2 a 5 mesas es × 2,5, y 6 × 2,5 = 15.", prueba: "\\tfrac{6}{2} = \\tfrac{15}{5} = 3",
    tipicos: [{ resp: "9", retro: "Ese es el de la libreta: la razón no se conserva sumando." }, { resp: "8", retro: "Sumaste otra vez; se multiplica por 2,5." }] },
  { id: "p2", titulo: "La comida de la alacena", enunciado: "Para 8 delegados la comida alcanza 15 días. ¿Cuántos días alcanza para 12?",
    lineas: ["Más delegados, más días: es directa.", "x = 15 · 12 ÷ 8", "x = 22,5 días"], mala: 0, pedida: 10,
    porLinea: ["Ahí: más delegados comen la comida MÁS rápido. Es inversa.", "Esa cuenta sigue a la línea anterior; el error venía de antes.", "Esa cuenta está bien hecha; el error venía de antes."],
    bien: "10 días: 8 · 15 = 120 raciones, y 120 ÷ 12 = 10.", prueba: "8 \\cdot 15 = 12 \\cdot 10 = 120",
    tipicos: [{ resp: "22,5", retro: "Ese es el de la libreta: es inversa, el producto se conserva." }, { resp: "45/2", retro: "Ese es el de la libreta: es inversa, el producto se conserva." }] },
  { id: "p3", titulo: "El peso del equipaje", enunciado: "4 maletas pesan 60 kg. ¿Cuánto pesan 10 maletas iguales?",
    lineas: ["Más maletas, más peso: es directa.", "x = 4 · 10 ÷ 60", "x ≈ 0,67 kg"], mala: 1, pedida: 150,
    porLinea: ["Esa está bien: más maletas, más peso.", "Ahí: cruzó mal los datos. Es 60 · 10 ÷ 4: kg arriba.", "Esa cuenta sigue a la anterior; el error venía de antes."],
    bien: "150 kg: cada maleta pesa 15 kg, y 15 × 10 = 150.", prueba: "\\tfrac{60}{4} = \\tfrac{150}{10} = 15",
    tipicos: [{ resp: "2/3", retro: "Ese es el de la libreta: los kg van arriba, 60 · 10 ÷ 4." }, { resp: "66", retro: "Sumaste 6; se multiplica por 2,5." }] },
  { id: "p4", titulo: "Noches de hotel", enunciado: "3 noches de hotel cuestan 450 mil pesos. ¿Cuánto cuestan 5 noches?",
    lineas: ["Más noches, más dinero: es directa.", "x = 450 · 5 ÷ 3", "x = 750 mil pesos"], mala: null,
    porLinea: ["Esa está bien: más noches, más dinero.", "Esa está bien: 450 arriba con el 5.", "Esa está bien: 2250 ÷ 3 = 750."],
    prueba: "\\tfrac{450}{3} = \\tfrac{750}{5} = 150" },
  { id: "p5", titulo: "La tarima de la cumbre", enunciado: "6 técnicos arman la tarima en 4 horas. ¿Cuánto tardan 8 técnicos?",
    lineas: ["Más técnicos, menos horas: es inversa.", "x = 4 · 8 ÷ 6", "x ≈ 5,3 horas"], mala: 1, pedida: 3,
    porLinea: ["Esa está bien: es inversa.", "Ahí: dijo inversa pero calculó como directa. Es 6 · 4 ÷ 8.", "Esa cuenta sigue a la anterior; el error venía de antes."],
    bien: "3 horas: 6 · 4 = 24 horas de trabajo, y 24 ÷ 8 = 3.", prueba: "6 \\cdot 4 = 8 \\cdot 3 = 24",
    tipicos: [{ resp: "16/3", retro: "Ese es el de la libreta: en la inversa el producto se conserva." }, { resp: "5,3", retro: "Ese es el de la libreta: en la inversa el producto se conserva." }, { resp: "2", retro: "Restaste 2 horas; se conserva el producto: 24 ÷ 8." }] },
];
const NO_ERROR = "no-error";

const CSS = `
.h05-libreta { position: relative; padding: 12px 12px 12px 34px; border-radius: 12px; background: #F6F1E7; color: #121418; box-shadow: 0 10px 24px rgba(0,0,0,.35);
  background-image: linear-gradient(90deg, transparent 24px, #e7a6a6 24px 26px, transparent 26px), repeating-linear-gradient(#F6F1E7 0 39px, #dfe6f2 39px 40px); }
.h05-enun { margin: 0 0 8px; font: 600 15.5px/1.4 Geist, Inter, sans-serif; color: #2a2f38; }
.h05-linea { display: block; width: 100%; min-height: 50px; margin: 4px 0; padding: 8px 10px; border-radius: 10px; border: 2px solid transparent; background: rgba(255,255,255,.55);
  text-align: left; cursor: pointer; touch-action: manipulation; font: 600 17px/1.3 "Geist Mono", ui-monospace, monospace; color: #1c2a5c; }
.h05-linea:focus-visible { outline: 3px solid #6F86FF; }
.h05-linea[data-marca="mala"] { border-color: #F28B6A; background: rgba(242,139,106,.14); }
.h05-linea[data-marca="mala"]::before { content: "✗ "; color: #b0402a; font-weight: 800; }
.h05-linea[data-marca="bien"] { border-color: #4FC2B2; }
.h05-linea[data-marca="bien"]::before { content: "✓ "; color: #1f7f72; font-weight: 800; }
.h05-linea:disabled { cursor: default; }
.h05-buena { margin: 6px 0 0; padding: 6px 10px; border-radius: 8px; border: 2px solid #1f7f72; color: #1f7f72; font: 700 16px/1.3 "Geist Mono", monospace; background: rgba(79,194,178,.12); }
`;

export default function H05LibretaProporciones({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [orden] = useState(() => [PAGINAS[0], ...barajar(PAGINAS.slice(1, 4)), PAGINAS[4]]);
  const ronda = useRonda(orden.length, terminar);
  const id = pieza?.id ?? "pc-pr-h05-libreta-proporciones";
  const [hallada, setHallada] = useState(false);
  const [marcas, setMarcas] = useState({});
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libreta-anillada", alto: 84 }} mascota={<Conejo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "maleta", alto: 88 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="El pasante resolvió en su libreta problemas de la delegación. A veces suma donde se multiplica o trata una inversa como directa."
        reto="Toca la primera línea con error y corrígela." />
    );
  }

  const pg = orden[ronda.paso];
  const escribir = hallada && pg.mala !== null && !ronda.resuelto;

  function tocar(k) {
    if (hallada || ronda.resuelto) return;
    if (k === pg.mala) { setMarcas((m) => ({ ...m, [k]: "mala" })); setHallada(true); setRetro({ estado: "bien", texto: pg.porLinea[k] }); return; }
    if (k === NO_ERROR) {
      if (pg.mala === null) { setMarcas(Object.fromEntries(pg.lineas.map((_, i) => [i, "bien"]))); setHallada(true); setRetro({ estado: "bien", texto: "Correcto: esta página no tiene error." }); ronda.anotar(pg.id, fallos === 0, "no hay error"); return; }
      setFallos((f) => f + 1); onFallo?.({ item: pg.id }); setRetro({ estado: "mal", texto: "Sí hay un error. Revisa si es directa o inversa." }); return;
    }
    setFallos((f) => f + 1); onFallo?.({ item: pg.id });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: pg.porLinea[k] });
  }
  function seguir() { setHallada(false); setMarcas({}); setFallos(0); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS}</style>
      <Progreso total={orden.length} resultados={ronda.resultados} />
      <Escena mascota={<Conejo tamano={116} animo={hallada && pg.mala !== null ? "triste" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "libreta-anillada", alto: 62, abajo: 24 }} alto={140} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Página {ronda.paso + 1} · {pg.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>La libreta del pasante (cifras inventadas).</p>
        </div>
      </Escena>
      <div className="h05-libreta of-cae" key={pg.id} data-escena>
        <p className="h05-enun">{pg.enunciado}</p>
        {pg.lineas.map((l, k) => (
          <button key={k} type="button" className="h05-linea" data-linea={k} data-marca={marcas[k]} disabled={hallada || ronda.resuelto} onClick={() => tocar(k)} aria-label={`Línea ${k + 1}: ${l}`}>{l}</button>
        ))}
        {ronda.resuelto && pg.mala !== null && <p className="h05-buena of-cae">Bien: {String(pg.pedida).replace(".", ",")}</p>}
      </div>
      {!hallada && <h2 className="of-consigna">Toca la primera línea con error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {escribir && (
        <>
          <h2 className="of-consigna">¿Cuál es la respuesta correcta?</h2>
          <PreguntaNumero key={"q" + pg.id} pedida={pg.pedida} tipicos={pg.tipicos} retroBien={pg.bien} etiqueta="La respuesta correcta"
            onResuelta={({ ok, respuesta }) => ronda.anotar(pg.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: pg.id })} />
        </>
      )}
      {ronda.resuelto && (
        <div className="ea-comprueba of-cae" data-comprueba>
          <Gato tamano={74} animo="feliz" />
          <div>
            <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato comprueba</p>
            <div style={{ fontSize: 18 }}><Formula tex={pg.prueba} /></div>
          </div>
        </div>
      )}
      {!hallada && !ronda.resuelto && (
        <BarraAccion><button type="button" className="of-boton" onClick={() => tocar(NO_ERROR)} data-no-error>No hay error en esta página</button></BarraAccion>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
