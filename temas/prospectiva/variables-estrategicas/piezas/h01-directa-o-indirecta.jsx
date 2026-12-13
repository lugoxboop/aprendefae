/*
 * pro-ve-h01 · ¿DIRECTA O INDIRECTA? (Gen) — VE2, con E-VE2. Fácil, 10 FP.
 *
 * Ingenio: el taller de Altomira llena su primera matriz de influencias directas con cuatro
 * variables (formación, lluvias, calidad, ingreso). Cada tarjeta es una relación «i → j» con su
 * flecha; el analista decide si es DIRECTA (va a la matriz con su fuerza), INDIRECTA (pasa por otra
 * variable: en la matriz directa vale 0) o NO HAY (la flecha va al revés). Cada respuesta se escribe
 * en su casilla, que salta en la matriz: al final la matriz está llena con lo que se respondió.
 * Gancho visual: la matriz que se llena casilla por casilla bajo la flecha de la tarjeta.
 * Progresión: dos directas → la trampa de la dirección (calidad → formación) → directa → las dos
 * indirectas (formación → ingreso, lluvias → ingreso: pasan por la calidad).
 * Respaldo: clasificar con retroalimentación inmediata y específica (Hattie y Timperley, 2007);
 * texto y casilla juntos (contigüidad de Mayer).
 * Fidelidad: plan T6 VE2. La pregunta de Godet es «¿existe influencia DIRECTA de i sobre j?»; la
 * fila influye y la columna recibe (i→j no es j→i). Variables de juguete dichas así.
 * Palabras: contexto 27, reto 9; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH7, Escena, Gato, Gerente, Img, Matriz, PAPEL_PF, Portada, Progreso, RetroOF, VARIABLES, INF, useRonda } from "../../comun/hacer.jsx";

const IDS = ["for", "cli", "cal", "ing"];
const IX = Object.fromEntries(IDS.map((v, i) => [v, i]));

export const CAJONES = [
  { id: "directa", nombre: "Directa", sub: "va a la matriz con su fuerza", img: "palanca-hierro" },
  { id: "indirecta", nombre: "Indirecta", sub: "pasa por otra variable", img: "ficha-domino" },
  { id: "ninguna", nombre: "No hay", sub: "esa flecha no existe", img: "piedra" },
];

export const ITEMS = [
  { id: "for-cal", de: "for", a: "cal", va: "directa", valor: 3,
    texto: "Los socios formados en catación separan mejor los granos: la calidad sube.",
    bien: "Directa y fuerte: la formación cambia la calidad sin intermediarios. Casilla = 3.",
    retro: { indirecta: "No pasa por otra variable: la formación cambia la calidad sola.", ninguna: "Sí existe: formarse en catación sube la calidad." } },
  { id: "cli-cal", de: "cli", a: "cal", va: "directa", valor: 2,
    texto: "Las lluvias irregulares maduran el grano a destiempo y bajan la calidad.",
    bien: "Directa, mediana: la lluvia toca la calidad sin pasar por nadie. Casilla = 2.",
    retro: { indirecta: "No hay variable en medio: la lluvia daña el grano.", ninguna: "Sí influye: el grano madura mal y la calidad baja." } },
  { id: "cal-for", de: "cal", a: "for", va: "ninguna", valor: 0,
    texto: "Ya anotaste formación → calidad. ¿Y la calidad cambia la formación en catación?",
    bien: "Exacto: la flecha va de la formación a la calidad, no al revés. Casilla = 0.",
    retro: { directa: "Esa es la otra dirección: la fila de la calidad no mueve la formación.", indirecta: "Tampoco hay camino de vuelta: aquí la calidad no mueve la formación." } },
  { id: "cal-ing", de: "cal", a: "ing", va: "directa", valor: 3,
    texto: "El café de mejor calidad se vende más caro y cada socio recibe más.",
    bien: "Directa y fuerte: la calidad sube el ingreso. Casilla = 3.",
    retro: { indirecta: "No necesita intermediario en esta matriz: la calidad sube el ingreso.", ninguna: "Sí existe: mejor calidad, más ingreso para cada socio." } },
  { id: "for-ing", de: "for", a: "ing", va: "indirecta", valor: 0,
    texto: "La formación sube el ingreso de los socios… porque primero sube la calidad.",
    bien: "Indirecta: formación → calidad → ingreso. En la matriz directa vale 0.",
    retro: { directa: "Pasa por la calidad: es indirecta. Marcarla directa la contaría dos veces.", ninguna: "Sí hay efecto, pero llega a través de la calidad." } },
  { id: "cli-ing", de: "cli", a: "ing", va: "indirecta", valor: 0,
    texto: "Las lluvias bajan el ingreso de los socios porque dañan la calidad del grano.",
    bien: "Indirecta: lluvias → calidad → ingreso. La casilla directa queda en 0.",
    retro: { directa: "El daño pasa por la calidad: es un camino de dos pasos.", ninguna: "Sí hay efecto, pero llega a través de la calidad." } },
];

const vacia = () => IDS.map(() => IDS.map(() => null));

function Flecha({ de, a, via = false }) {
  const A = VARIABLES[de], B = VARIABLES[a];
  return (
    <div className="h01-flecha" aria-label={`De ${A.nombre} hacia ${B.nombre}`}>
      <span className="h01-nodo"><Img id={A.img} alto={40} /><b>{A.corto}</b><small>fila</small></span>
      <span className="h01-linea" data-via={via ? "1" : undefined} aria-hidden="true"><span>{via ? "pasa por la calidad" : "¿influye?"}</span></span>
      <span className="h01-nodo"><Img id={B.img} alto={40} /><b>{B.corto}</b><small>columna</small></span>
    </div>
  );
}

export default function H01DirectaOIndirecta({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ve-h01-directa-o-indirecta";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [m, setM] = useState(vacia);
  const [nueva, setNueva] = useState(null);
  const [st, setSt] = useState({ fallos: 0, marcas: {}, retro: null });
  useEffect(() => { setSt({ fallos: 0, marcas: {}, retro: null }); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH7} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "hoja-catacion", alto: 70 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "taza-cata", alto: 62 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Altomira arma su matriz de influencias directas con cuatro variables. Cada casilla responde: ¿la variable de la fila influye directamente en la de la columna?"
        reto="Clasifica cada relación: directa, indirecta o no hay." />
    );
  }
  const it = ITEMS[ronda.paso];
  function poner(ok, eleccion) {
    const k = `${IX[it.de]},${IX[it.a]}`;
    setM((x) => x.map((f, i) => f.map((v, j) => (`${i},${j}` === k ? it.valor : v))));
    setNueva(k); ronda.anotar(it.id, ok, eleccion);
  }
  function tocar(c) {
    if (ronda.resuelto || st.fallos >= 2) return;
    if (c === it.va) { setSt({ ...st, marcas: { [c]: "bien" }, retro: { estado: "bien", texto: it.bien } }); poner(st.fallos === 0, c); return; }
    const f = st.fallos + 1; onFallo?.({ item: it.id, eleccion: c });
    setSt({ fallos: f, marcas: { ...st.marcas, [c]: "mal" }, retro: { estado: "mal", texto: it.retro[c] } });
    if (f >= 2) setTimeout(() => {
      const bueno = CAJONES.find((x) => x.id === it.va);
      setSt((s) => ({ ...s, marcas: { ...s.marcas, [it.va]: "bien" }, retro: { estado: "bien", texto: `Era «${bueno.nombre}». ${it.bien}` } })); poner(false, c);
    }, 1100);
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH7 + CSS_H01}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-tarjeta ph-cae h01-tarjeta" key={it.id} data-tarjeta data-sin-img="1">
        <div><small>Relación {ronda.paso + 1} de {ITEMS.length}</small>{it.texto}</div>
        <Flecha de={it.de} a={it.a} via={ronda.resuelto && it.va === "indirecta"} />
      </div>
      <h2 className="of-consigna">¿Es una influencia directa de la fila sobre la columna?</h2>
      <div className="ph-cajones" role="group" aria-label="Tipo de relación" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        {CAJONES.map((c) => (
          <button key={c.id} type="button" className="ph-cajon h01-cajon" data-cajon={c.id} data-marca={st.marcas[c.id]} disabled={ronda.resuelto || st.fallos >= 2} onClick={() => tocar(c.id)}>
            <Img id={c.img} alto={40} />
            <span><span className="ph-cajon-nombre">{c.nombre}</span><span className="ph-cajon-sub" style={{ display: "block" }}>{c.sub}</span></span>
          </button>
        ))}
      </div>
      <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
      <div className="ph-escena h01-mesa">
        <div className="h01-quien"><Gato tamano={58} animo={ronda.resuelto ? "feliz" : "quieta"} /><p>La matriz del taller: <b style={{ color: INF }}>la fila influye</b>, la columna recibe.</p></div>
        <Matriz ids={IDS} m={m} nueva={nueva} filaVer={IX[it.de]} colVer={IX[it.a]} />
      </div>
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H01 = `
.h01-tarjeta { grid-template-columns: 1fr; gap: 8px; }
.h01-flecha { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 4px; }
.h01-nodo { display: grid; justify-items: center; gap: 1px; min-width: 64px; }
.h01-nodo b { font: 700 13px/1.1 Geist, Inter, sans-serif; }
.h01-nodo small { font: 600 10px/1 "Geist Mono", monospace; text-transform: uppercase; color: #6b5f45; letter-spacing: .05em; }
.h01-linea { position: relative; height: 4px; background: #1c1a16; border-radius: 2px; margin-right: 8px; }
.h01-linea::after { content: ""; position: absolute; right: -9px; top: -6px; border: 8px solid transparent; border-left: 11px solid #1c1a16; border-right: 0; }
.h01-linea span { position: absolute; left: 0; right: 0; bottom: 7px; text-align: center; font: 600 11.5px/1.2 Geist, Inter, sans-serif; color: #6b5f45; }
.h01-linea[data-via] { background: repeating-linear-gradient(90deg, #1c1a16 0 8px, transparent 8px 13px); }
.h01-cajon { min-height: 0; padding: 8px 4px; }
.h01-cajon .ph-cajon-nombre { font-size: 14px; }
.h01-cajon .ph-cajon-sub { font-size: 11px; }
.h01-mesa { padding: 10px 8px 8px; display: grid; gap: 6px; }
.h01-quien { display: flex; align-items: center; gap: 8px; }
.h01-quien p { margin: 0; font: 600 13.5px/1.35 Geist, Inter, sans-serif; }
`;
