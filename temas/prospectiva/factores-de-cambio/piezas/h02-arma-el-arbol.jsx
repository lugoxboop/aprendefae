/*
 * pro-fc-h02 · ARMA EL ÁRBOL (Gen) — FC3, con E-FC3. Medio, 25 FP.
 *
 * Ingenio: antes de hacer el árbol de competencias de Altomira, la gerente pide practicar con
 * un caso sencillo del pueblo: la panadería La Espiga (inventada). Llegan ocho tarjetas y cada
 * una va a su zona del árbol: RAÍCES (competencias y saber-hacer), TRONCO (capacidad de
 * producción) o RAMAS (productos y mercados). El árbol se llena zona por zona; al final se ve
 * que sin tronco las raíces no llegan a las ramas (por eso no es un árbol tecnológico).
 * Gancho visual: el árbol ilustrado con sus tres zonas tocables al lado, que reciben las tarjetas.
 * Progresión: una de cada zona clara (masa madre, horno, pan tajado) → otra de cada una → al final
 * las dos que más confunden: una rama NUEVA del futuro (pan sin gluten, E-FC3 «producto en
 * raíces») y una raíz que suena a producto (saber qué harina sirve para cada pan).
 * Respaldo: la metáfora es del autor (Giget) y el arrastre obliga a decidir (principio de
 * generación, Slamecka y Graf, 1978); clasificar con contraejemplos (Tennyson y Cocchiarella, 1986).
 * Fidelidad: plan T5 FC3 (raíces = competencias técnicas y saber-hacer; tronco = capacidad de
 * producción; ramas = productos y mercados). La panadería es inventada y se dice.
 * Palabras: contexto 29, reto 9; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { Arbol, BotonSeguir, CSS_PF, CSS_PH, CSS_PH6, Escena, Gerente, Gato, PAPEL_PF, Portada, Progreso, RetroOF, ZONAS_ARBOL, useRonda } from "../../comun/hacer.jsx";

export const ITEMS = [
  { id: "a1", va: "raices", corto: "masa madre",
    texto: "Saben fermentar masa madre desde hace 30 años.",
    bien: "Raíces: es un saber-hacer que sostiene todo el árbol.",
    retro: { tronco: "No es la capacidad de producir: es un saber que tienen.", ramas: "No es un producto que se vende: es lo que saben hacer." } },
  { id: "a2", va: "tronco", corto: "horno: 600 panes/día",
    texto: "Su horno de leña produce 600 panes al día.",
    bien: "Tronco: es la capacidad de producción que une raíces y ramas.",
    retro: { raices: "Un horno no es un saber: es cuánto pueden producir.", ramas: "No es lo que venden: es con qué y cuánto producen." } },
  { id: "a3", va: "ramas", corto: "pan tajado a tiendas",
    texto: "Venden pan tajado a las tiendas del barrio.",
    bien: "Ramas: un producto y su mercado.",
    retro: { raices: "Un producto no va en las raíces: va en las ramas.", tronco: "No es capacidad de producir: es qué venden y a quién." } },
  { id: "a4", va: "raices", corto: "hornear con leña",
    texto: "Sus panaderos dominan el horneado con leña.",
    bien: "Raíces: una competencia técnica de su gente.",
    retro: { tronco: "El horno es tronco; saber usarlo es una competencia: raíces.", ramas: "No es algo que vendan: es lo que su gente sabe hacer." } },
  { id: "a5", va: "ramas", corto: "tortas de matrimonio",
    texto: "Hacen tortas por encargo para matrimonios.",
    bien: "Ramas: otro producto para otro mercado.",
    retro: { raices: "Es un producto, no un saber: va en las ramas.", tronco: "No es capacidad de producción: es un producto con su cliente." } },
  { id: "a6", va: "tronco", corto: "línea de amasado",
    texto: "Tienen una línea de amasado y horneado que trabaja de noche.",
    bien: "Tronco: es la capacidad de producción del negocio.",
    retro: { raices: "La línea no es un saber: es con qué producen.", ramas: "No es un producto: es cómo los producen." } },
  { id: "a7", va: "ramas", corto: "sin gluten (futuro)", futuro: true,
    texto: "Futuro: quieren vender pan sin gluten a clínicas.",
    bien: "Ramas: una rama nueva del árbol del futuro, producto y mercado.",
    retro: { raices: "Un producto nuevo sigue siendo rama, aunque sea del futuro.", tronco: "No es capacidad de producir: es un producto para un mercado." } },
  { id: "a8", va: "raices", corto: "qué harina sirve",
    texto: "Saben qué harina sirve para cada tipo de pan.",
    bien: "Raíces: es conocimiento técnico, aunque hable de panes.",
    retro: { tronco: "No es capacidad de producción: es un conocimiento.", ramas: "No venden harina ni un pan nuevo: es lo que saben." } },
];

export default function H02ArmaElArbol({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-fc-h02-arma-el-arbol";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [estado, setEstado] = useState({ paso: 0, fallos: 0, marcas: {}, retro: null });
  const [puestos, setPuestos] = useState([]);
  const it = ITEMS[ronda.paso];
  useEffect(() => { setEstado({ paso: ronda.paso, fallos: 0, marcas: {}, retro: null }); }, [ronda.paso]);
  const e = estado.paso === ronda.paso ? estado : { paso: ronda.paso, fallos: 0, marcas: {}, retro: null };
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "m:arbol-raices", alto: 120 }} mascota={<Gerente tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "bandeja-madera", alto: 46 }} alto={210} />}
        papel={PAPEL_PF}
        contexto="Antes del árbol de competencias de Altomira, la gerente quiere práctica con un caso sencillo: la panadería La Espiga del pueblo (inventada). Llegan ocho tarjetas."
        reto="Pon cada tarjeta en raíces, tronco o ramas." />
    );
  }
  function poner(zona, ok) { setPuestos((p) => [...p, { id: it.id, corto: it.corto, zona, ok }]); }
  function tocar(z) {
    if (ronda.resuelto || e.fallos >= 2) return;
    if (z === it.va) {
      setEstado({ ...e, marcas: { [z]: "bien" }, retro: { estado: "bien", texto: it.bien } });
      poner(z, e.fallos === 0); ronda.anotar(it.id, e.fallos === 0, z); return;
    }
    const f = e.fallos + 1; onFallo?.({ item: it.id, eleccion: z });
    setEstado({ ...e, fallos: f, marcas: { ...e.marcas, [z]: "mal" }, retro: { estado: "mal", texto: it.retro[z] } });
    if (f >= 2) {
      const bueno = ZONAS_ARBOL.find((x) => x.id === it.va);
      setTimeout(() => {
        setEstado((s) => ({ ...s, marcas: { ...s.marcas, [it.va]: "bien" }, retro: { estado: "bien", texto: `Va en ${bueno.nombre.toLowerCase()}. ${it.bien}` } }));
        poner(it.va, false); ronda.anotar(it.id, false, z);
      }, 1100);
    }
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH6 + CSS_H02}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-tarjeta ph-cae h02-tarjeta" key={it.id} data-tarjeta data-sin-img="1" data-futuro={it.futuro ? "1" : undefined}>
        <div><small>Tarjeta {ronda.paso + 1} de {ITEMS.length} · La Espiga</small>{it.texto}</div>
      </div>
      <h2 className="of-consigna">¿En qué parte del árbol va?</h2>
      <div className="ph-escena ph-cafetal h02-escena">
        <Arbol puestos={puestos} marcas={e.marcas} onTocar={tocar} deshabilitado={ronda.resuelto || e.fallos >= 2} ancho={128} />
      </div>
      <RetroOF estado={e.retro?.estado}>{e.retro?.texto}</RetroOF>
      {ronda.resuelto && ronda.ultimo && (
        <div className="h02-cierre of-cae">
          <Gato tamano={70} animo="feliz" />
          <p>Sin tronco no hay árbol de competencias: el saber llega a los productos por la capacidad de producir.</p>
        </div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H02 = `
.h02-escena { padding: 8px; }
.h02-tarjeta[data-futuro] { border: 2px dashed #7a5cff; }
.h02-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h02-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
