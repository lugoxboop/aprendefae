/*
 * pro-ja-h05 · ENCUENTRA EL ERROR (Gen) — JA4 (E-JA4). Medio, 25 FP.
 *
 * Ingenio: el pasante copió el plano de actores de Altomira, pero le puso a una zona el nombre de
 * las zonas de VARIABLES de T6 (entrada, resultado, pelotón). El analista toca la zona mal nombrada
 * en el plano: su rótulo se tacha y el analista elige el nombre correcto, que reemplaza al malo.
 * Ronda 3: el informe del pasante tiene cuatro renglones y uno usa «pelotón» para un actor.
 * Gancho visual: el plano del pasante con el rótulo intruso tachado en coral y el bueno que entra.
 * Progresión: el intruso arriba a la izquierda (entrada ↔ dominantes, el par más parecido) → abajo a
 * la derecha (resultado ↔ dominados) → un renglón escrito, sin plano que ayude.
 * Respaldo: ejemplos con errores + autoexplicación (Große y Renkl, 2007); variación contrastada entre
 * los dos planos (Marton, 2015), que el plan pide para separar los nombres.
 * Fidelidad: plan T7 JA4 y E-JA4 (Godet, fichas 6 y 7): las zonas de actores son dominantes, de enlace,
 * autónomos y dominados; entrada, resultado, enlace, excluidas y pelotón son de variables. El mismo
 * plano de h04 (cifras de juguete).
 * Palabras: contexto 26, reto 8; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, Documento, Escena, Gato, PAPEL_PF, Pasante, Portada, Progreso, RetroOF, barajar, useRonda } from "../../comun/hacer.jsx";
import { CSS_JA, PlanoActores, ZONAS_ACTORES } from "../../comun/actores.jsx";

const PUNTOS = [
  { id: "com", inf: 10, dep: 2 }, { id: "gob", inf: 8, dep: 4 }, { id: "caf", inf: 3, dep: 11 },
  { id: "amb", inf: 2, dep: 2 }, { id: "ger", inf: 8, dep: 9 }, { id: "tos", inf: 5, dep: 8 },
];

export const ITEMS = [
  { id: "entrada", tipo: "plano", mala: "dominantes", intruso: "Variables de entrada",
    bienZona: "Ahí está: «entrada» es una zona de variables, no de actores.",
    retroZona: { enlace: "«De enlace» también existe para actores: esa está bien.", autonomos: "«Autónomos» es una zona de actores: bien puesta.", dominados: "«Dominados» es zona de actores: bien puesta." },
    opciones: [
      { id: "dominantes", texto: "Dominantes", retro: "Mucha influencia, poca dependencia: dominantes, como el comprador." },
      { id: "motrices", texto: "Motrices", retro: "Otra palabra de variables. Para actores: dominantes." },
      { id: "enlace", texto: "De enlace", retro: "De enlace es arriba a la derecha: mucha dependencia." },
    ] },
  { id: "resultado", tipo: "plano", mala: "dominados", intruso: "Variables de resultado",
    bienZona: "Esa es: «resultado» nombra variables. Aquí hay actores.",
    retroZona: { dominantes: "«Dominantes» es zona de actores: bien puesta.", enlace: "«De enlace» vale para actores: bien puesta.", autonomos: "«Autónomos» es zona de actores: bien puesta." },
    opciones: [
      { id: "dominados", texto: "Dominados", retro: "Poca influencia, mucha dependencia: dominados, como los caficultores." },
      { id: "excluidas", texto: "Excluidos", retro: "«Excluidas» es de variables, y es abajo a la izquierda." },
      { id: "autonomos", texto: "Autónomos", retro: "Autónomos tienen poca dependencia; esta zona tiene mucha." },
    ] },
  { id: "peloton", tipo: "doc" },
];

const DOC = {
  titulo: "Informe: el poder de los actores", autor: "Borrador del pasante",
  error: "l3",
  lineas: [
    { id: "l1", texto: "El comprador es dominante: mucha influencia, poca dependencia." },
    { id: "l2", texto: "Los caficultores son dominados: dependen del precio y de las vías." },
    { id: "l3", texto: "La gerencia está en el pelotón: cerca de los dos promedios." },
    { id: "l4", texto: "La asociación ambiental es autónoma: poca influencia y poca dependencia." },
  ],
  retros: { l1: "Bien: influencia 10 y dependencia 2.", l2: "Bien: influencia 3 y dependencia 11.", l4: "Bien: influencia 2 y dependencia 2." },
  bien: "«Pelotón» es de variables. La gerencia (8, 9) es de enlace.",
};

export default function H05EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ja-h05-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [st, setSt] = useState({ fase: "zona", fallos: 0, marcas: {}, retro: null, opc: [], elegido: null });
  useEffect(() => { setSt({ fase: "zona", fallos: 0, marcas: {}, retro: null, opc: barajar(ITEMS[ronda.paso].opciones ?? []), elegido: null, fallosNombre: 0, marcasNombre: {} }); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_JA} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "plano-cuadriculado", alto: 62 }} mascota={<Pasante tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "libreta-anillada", alto: 60 }} alto={200} />}
        papel={PAPEL_PF}
        contexto="El pasante pasó en limpio el plano de poder de los actores de Altomira. Copió nombres del plano de variables y una zona quedó mal nombrada."
        reto="Encuentra el nombre que no es de actores." />
    );
  }
  const it = ITEMS[ronda.paso];
  const ok0 = st.fallos === 0 && (st.fallosNombre ?? 0) === 0;
  function tocarZona(z) {
    if (st.fase !== "zona" || st.fallos >= 2) return;
    if (z === it.mala) { setSt({ ...st, fase: "nombre", marcas: { [z]: "error" }, retro: { estado: "bien", texto: it.bienZona } }); return; }
    const f = st.fallos + 1; onFallo?.({ item: it.id, eleccion: z });
    setSt({ ...st, fallos: f, marcas: { ...st.marcas, [z]: "mal" }, retro: { estado: "mal", texto: it.retroZona[z] } });
    if (f >= 2) setTimeout(() => setSt((s) => ({ ...s, fase: "nombre", marcas: { [it.mala]: "error" }, retro: { estado: "bien", texto: `Era la de «${it.intruso}». ${it.bienZona}` } })), 1100);
  }
  function elegirNombre(o) {
    if (st.fase !== "nombre" || ronda.resuelto) return;
    if (o.id === it.mala) { setSt({ ...st, fase: "hecho", elegido: o.id, marcas: { [it.mala]: "bien" }, marcasNombre: { [o.id]: "bien" }, retro: { estado: "bien", texto: o.retro } }); ronda.anotar(it.id, ok0, o.id); return; }
    const f = (st.fallosNombre ?? 0) + 1; onFallo?.({ item: it.id, eleccion: o.id });
    setSt({ ...st, fallosNombre: f, marcasNombre: { ...st.marcasNombre, [o.id]: "mal" }, retro: { estado: "mal", texto: o.retro } });
    if (f >= 2) setTimeout(() => { setSt((s) => ({ ...s, fase: "hecho", elegido: it.mala, marcas: { [it.mala]: "bien" }, marcasNombre: { ...s.marcasNombre, [it.mala]: "bien" }, retro: { estado: "bien", texto: `Era «${ZONAS_ACTORES[it.mala].nombre}».` } })); ronda.anotar(it.id, false, o.id); }, 1100);
  }
  const nombres = it.tipo === "plano" && st.fase !== "hecho" ? { [it.mala]: it.intruso } : {};
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_JA + CSS_H05}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h05-cabeza"><Pasante tamano={66} animo={ronda.resuelto ? "triste" : "quieta"} /><p className="of-caso">{it.tipo === "plano" ? `Plano del pasante · ${ronda.paso + 1} de 3` : "Informe del pasante · 3 de 3"}</p></div>
      {it.tipo === "plano" ? <>
        <h2 className="of-consigna" key={it.id + st.fase}>{st.fase === "zona" ? "Toca la zona con el nombre que no es de actores." : st.fase === "nombre" ? "¿Cómo se llama esa zona en el plano de actores?" : "Zona corregida."}</h2>
        <div className="ph-escena h05-plano">
          <PlanoActores puntos={PUNTOS} marcas={st.marcas} nombres={nombres} onTocar={st.fase === "zona" ? tocarZona : null} deshabilitado={st.fase !== "zona" || st.fallos >= 2} />
        </div>
        {st.fase !== "zona" && (
          <div className="h05-nombres of-cae" role="group" aria-label="Nombres de zona">
            {st.opc.map((o) => <button key={o.id} type="button" className="of-boton" data-opcion={o.id} data-marca={st.marcasNombre?.[o.id]} disabled={st.fase !== "nombre" || (st.fallosNombre ?? 0) >= 2} onClick={() => elegirNombre(o)}>{o.texto}</button>)}
          </div>
        )}
        <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
      </> : <>
        <h2 className="of-consigna">Toca el renglón que usa un nombre de variables.</h2>
        <Documento titulo={DOC.titulo} autor={DOC.autor} lineas={DOC.lineas} error={DOC.error} retros={DOC.retros}
          onFallo={(l) => onFallo?.({ item: it.id, eleccion: l })}
          onHallado={(ok) => { setSt((s) => ({ ...s, retro: { estado: "bien", texto: DOC.bien } })); ronda.anotar(it.id, ok, "l3"); }} />
        {ronda.resuelto && <RetroOF estado="bien">{DOC.bien}</RetroOF>}
        {ronda.resuelto && <div className="h05-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Dos planos, dos idiomas: variables (entrada, resultado, pelotón) y actores (dominantes, dominados).</p></div>}
      </>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H05 = `
.h05-cabeza { display: flex; align-items: flex-end; gap: 6px; }
.h05-cabeza .of-caso { margin: 0 0 10px; flex: 1; }
.h05-plano { padding: 10px 8px 8px; }
.h05-nombres { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
.h05-nombres .of-boton { min-height: 48px; padding: 6px 4px; font-size: 14px; }
.h05-nombres .of-boton[data-marca="bien"] { border-color: #3CCB8F; }
.h05-nombres .of-boton[data-marca="mal"] { border-color: #FF6B5A; }
.h05-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h05-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
