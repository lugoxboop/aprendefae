/*
 * LOGÍSTICA · UNA LECCIÓN DE APRENDER (interactiva, sin FP)
 *
 * Pantallas cortas (una idea, ≤ 20 palabras) sobre el marco común de Macro
 * (MarcoAprender): arriba la figura grande que enseña (./figuras.jsx), abajo
 * el texto. La primera pantalla abre con la escena del tema: las mascotas,
 * TU PAPEL y el contexto, como en las Hacer, para que el Aprender y el Hacer
 * sean una sola historia (mismo lugar, mismos personajes).
 */
import { MarcoAprender, usePasos } from "../../macro2026/comun/ui.jsx";
import { CSS_GP } from "../../gestion-proyectos/comun/estilo.js";
import { Personaje } from "../../gestion-proyectos/comun/elenco.jsx";
import { Objeto } from "../../gestion-proyectos/comun/objetos.jsx";
import { CSS_FIG, Figura } from "./figuras.jsx";

export default function Leccion({ leccion, paleta = {}, onTerminar }) {
  const total = leccion.pantallas.length;
  const { paso, siguiente, anterior } = usePasos(total);
  const pantalla = leccion.pantallas[paso];
  const estilo = { "--lg-a": paleta.fondo?.[0], "--lg-b": paleta.fondo?.[1], "--lg-acento": paleta.acento, "--lg-luz": paleta.luz };
  const portada = paso === 0 && leccion.escena && leccion.portada !== false && (
    <section className="gp-visual" data-visual="leccion" style={{ margin: "0 0 10px", "--gp-a": paleta.fondo?.[0], "--gp-b": paleta.fondo?.[1], "--gp-acento": paleta.acento }}>
      <div className="gp-inicio-elenco">
        {leccion.escena.quien.map((q, k) => <Personaje key={q} quien={q} alto={k === 0 ? 168 : 120} />)}
        {leccion.escena.objeto && <Objeto id={leccion.escena.objeto} alto={110} />}
      </div>
      <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
        <div className="da26-papel" data-papel style={{ "--da26-acento": paleta.acento ?? "#f2c14e" }}>
          <span className="da26-papel-etq">TU PAPEL</span>
          <span className="da26-papel-txt">{leccion.escena.rol}</span>
        </div>
        <p className="da26-nota" data-contexto-escena style={{ "--da26-acento": paleta.acento ?? "#f2c14e" }}>{leccion.escena.contexto}</p>
      </div>
    </section>
  );
  return (
    <div style={estilo} data-leccion={leccion.id}>
      <style>{CSS_GP}</style>
      <style>{CSS_FIG}</style>
      <MarcoAprender
        id={leccion.id}
        paso={paso}
        total={total}
        texto={pantalla.texto}
        figura={<>{portada}<Figura fig={pantalla.fig} paleta={estilo} /></>}
        onSiguiente={siguiente}
        onAnterior={anterior}
        onTerminar={onTerminar}
      />
    </div>
  );
}
