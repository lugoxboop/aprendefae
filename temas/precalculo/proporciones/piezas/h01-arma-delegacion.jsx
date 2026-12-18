/*
 * pc-pr-h01 · ARMA LA DELEGACIÓN (Gen) — P1 razón: comparar por cociente; parte : parte
 * no es parte : todo; el orden importa. Fácil.
 *
 * Ingenio: Teo arma los grupos de la delegación con razones («3 : 2»). El coordinador
 * CONSTRUYE la barra de cintas: pone cintas iguales con + y − hasta que haya una por
 * cada parte de la razón (3 + 2 = 5, no 3 · 2). La barra se pinta por grupos (cian
 * y violeta con rayas) y, con la barra a la vista, escribe la fracción o el número.
 * Progresión: r1–r2 parte : todo; r3 el orden de la razón; r4 con el total (cada cinta
 * vale 30 ÷ 5); r5 al revés (se conoce una parte, se pide el total).
 * Errores del plan: E-P1 (3 : 2 → «3/2 son hombres»), invertir el orden.
 * Respaldo: diagramas de barras para razones (Ng y Lee, 2009); construir el modelo
 * antes de calcular (Mayer, principio de generación).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BarraCintas, BotonSeguir, CSS_EA, CSS_OF, CSS_PR, Escena, Hoja, Portada, PreguntaNumero, Progreso, RetroOF, Teo, useRonda } from "./comun/delegacion.jsx";

export const ITEMS = [
  { id: "r1", titulo: "Hombres y mujeres", A: "hombres", B: "mujeres", a: 3, b: 2, objeto: "maleta",
    pregunta: "¿Qué fracción de la delegación son mujeres?", pide: "b-todo", pedida: "2/5",
    tipicos: [{ resp: "2/3", retro: "Eso es mujeres : hombres (parte : parte). El todo son 5 cintas." }, { resp: "3/5", retro: "Esa es la fracción de los hombres." }, { resp: "3/2", retro: "3 : 2 compara grupos; no es una parte del todo." }],
    bien: "2 de 5 cintas: 2/5 de la delegación son mujeres." },
  { id: "r2", titulo: "El equipaje", A: "maletas grandes", B: "pequeñas", a: 4, b: 1, objeto: "maleta",
    pregunta: "¿Qué fracción del equipaje son maletas pequeñas?", pide: "b-todo", pedida: "1/5",
    tipicos: [{ resp: "1/4", retro: "Eso compara pequeñas con grandes. El todo son 5 cintas." }, { resp: "4/5", retro: "Esa es la fracción de las grandes." }],
    bien: "1 de 5 cintas: 1/5 del equipaje." },
  { id: "r3", titulo: "Prensa y diplomacia", A: "periodistas", B: "diplomáticos", a: 2, b: 5, objeto: "credencial",
    contexto: "Por cada 2 periodistas viajan 5 diplomáticos.",
    pregunta: "Escribe la razón diplomáticos : periodistas como fracción.", pide: "b-a", pedida: "5/2",
    tipicos: [{ resp: "2/5", retro: "Ese es periodistas : diplomáticos. El orden de la razón importa." }, { resp: "5/7", retro: "Eso es diplomáticos del total; piden diplomáticos : periodistas." }],
    bien: "5 : 2 = 5/2: hay 2,5 diplomáticos por periodista." },
  { id: "r4", titulo: "La delegación completa", A: "hombres", B: "mujeres", a: 3, b: 2, total: 30, objeto: "pantalla-salidas",
    contexto: "Viajan 30 personas; hombres : mujeres = 3 : 2.",
    pregunta: "¿Cuántas mujeres viajan?", pide: "b-num", pedida: 12, cinta: 6,
    tipicos: [{ resp: "20", retro: "30 · 2/3 usa parte : parte. El todo son 5 cintas." }, { resp: "18", retro: "Esos son los hombres: 3 cintas de 6." }, { resp: "6", retro: "Eso vale UNA cinta; las mujeres son 2 cintas." }],
    bien: "Cada cinta vale 30 ÷ 5 = 6; 2 cintas son 12 mujeres." },
  { id: "r5", titulo: "Las credenciales", A: "hombres", B: "mujeres", a: 3, b: 2, conocida: 8, objeto: "credencial",
    contexto: "Ya hay 8 credenciales de mujeres; hombres : mujeres = 3 : 2.",
    pregunta: "¿Cuántas personas viajan en total?", pide: "todo-num", pedida: 20, cinta: 4,
    tipicos: [{ resp: "12", retro: "Esos son solo los hombres; suma las 8 mujeres." }, { resp: "13", retro: "8 + 5 no: 2 cintas son 8, así que una cinta vale 4." }, { resp: "40", retro: "Una cinta vale 8 ÷ 2 = 4, no 8." }],
    bien: "2 cintas son 8: cada una vale 4; las 5 cintas, 20." },
];

const CSS = `
@media (max-width: 359px) { [data-pieza] .of-escena .of-rotulo { letter-spacing: 0; font-size: 12px; } }
.h01-arma { display: grid; grid-template-columns: 52px 1fr 52px; gap: 8px; align-items: center; }
.h01-arma .of-boton { min-height: 52px; padding: 0; font-size: 24px; }
.h01-cuenta { text-align: center; font: 700 15px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
.h01-razon { font-size: 24px; text-align: center; }
`;

function retroCuenta(it, n) {
  if (n === it.a) return `Esas son solo las de ${it.A}. Faltan las de ${it.B}.`;
  if (n === it.b) return `Esas son solo las de ${it.B}. Faltan las de ${it.A}.`;
  if (n === it.a * it.b) return "Las partes de la razón se suman, no se multiplican.";
  return "Una cinta por cada parte de la razón, de los dos grupos.";
}

export default function H01ArmaDelegacion({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-pr-h01-arma-delegacion";
  const [n, setN] = useState(1);
  const [armada, setArmada] = useState(false);
  const [okArma, setOkArma] = useState(true);
  const [retro, setRetro] = useState(null);

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "maleta", alto: 86 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mapa-plegable", alto: 74 }} alto={210} />}
        papel="coordinador de logística de la delegación"
        contexto="La delegación viaja a una cumbre. Teo arma los grupos con razones: «3 : 2» dice que por cada 3 de un grupo van 2 del otro."
        reto="Arma la barra de cintas y responde con ella." />
    );
  }

  const it = ITEMS[ronda.paso];
  const correcta = it.a + it.b;
  const resuelto = ronda.resuelto;
  const grupos = armada
    ? [{ n: it.a, papel: "a", rotulo: `${it.A} (${it.a})`, letra: it.a > 3 ? "" : it.A[0].toUpperCase(), valor: resuelto && it.cinta ? it.cinta : undefined },
       { n: it.b, papel: "b", rotulo: it.conocida ? `${it.B}: ${it.conocida}` : `${it.B} (${it.b})`, letra: it.B[0].toUpperCase(), valor: resuelto && it.cinta ? it.cinta : undefined }]
    : [{ n, papel: "vacia" }];
  const totalRot = armada ? (it.total ? `todo: ${it.total} personas` : it.conocida && resuelto ? `todo: ${it.pedida} personas` : `todo: ${correcta} cintas`) : null;

  function listo() {
    if (n === correcta) { setArmada(true); setRetro({ estado: "bien", texto: `${it.a} + ${it.b} = ${correcta} cintas iguales.` }); return; }
    setOkArma(false); onFallo?.({ item: it.id, paso: "cintas" });
    setRetro({ estado: "mal", texto: retroCuenta(it, n) });
  }
  function seguir() { setN(1); setArmada(false); setOkArma(true); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena izq={{ id: it.objeto, alto: 70, abajo: 24 }} mascota={<Teo tamano={112} animo={resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} alto={140} style={{ justifyContent: "flex-start" }}>
        <div style={{ paddingBottom: 30, minWidth: 0, flex: 1 }} key={it.id}>
          <p className="of-rotulo">{it.titulo}</p>
          <div className="h01-razon"><Formula tex={`\\color{#4FC9E0}{${it.a}}\\;:\\;\\color{#B9A4FF}{${it.b}}`} /></div>
          <p className="of-texto" style={{ fontSize: 13.5, textAlign: "center", color: "#B6BBC5" }}>{it.A} : {it.B}</p>
        </div>
      </Escena>
      {it.contexto && <p className="of-caso">{it.contexto} (Cifras inventadas.)</p>}
      <Hoja rotulo="La barra de cintas" style={{ background: "#151a26", backgroundImage: "none", border: "1px solid #3A3F49" }}>
        <BarraCintas grupos={grupos} total={totalRot}
          etiqueta={armada ? `${it.a} cintas de ${it.A} y ${it.b} de ${it.B}, ${correcta} en total` : `${n} cintas vacías`} />
      </Hoja>
      {!armada && (
        <>
          <h2 className="of-consigna">Pon una cinta por cada parte de la razón.</h2>
          <div className="h01-arma">
            <button type="button" className="of-boton" onClick={() => setN(Math.max(1, n - 1))} aria-label="Quitar una cinta" data-menos>−</button>
            <p className="h01-cuenta" aria-live="polite">{n} {n === 1 ? "cinta" : "cintas"}</p>
            <button type="button" className="of-boton" onClick={() => setN(Math.min(12, n + 1))} aria-label="Agregar una cinta" data-mas>+</button>
          </div>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={listo} data-listo>Listo</button></BarraAccion>
        </>
      )}
      {armada && (
        <>
          {!resuelto && <h2 className="of-consigna">{it.pregunta}</h2>}
          <PreguntaNumero key={"q" + it.id} pedida={it.pedida} tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.pregunta}
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok && okArma, respuesta)} onFallo={() => onFallo?.({ item: it.id, paso: "numero" })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
