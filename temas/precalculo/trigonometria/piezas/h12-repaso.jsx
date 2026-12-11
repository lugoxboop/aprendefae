/*
 * pc-tr-h12 · REPASO DE LA MATERIA (Gen) — práctica mezclada de Precálculo. Medio, 25 FP.
 *
 * Ingenio: la cumbre terminó y Teo cierra las cuentas del viaje con el coordinador: ocho
 * cuentas sueltas de toda la materia, MEZCLADAS (T1, T6, T7, T10, T11 y T12), con la misma
 * delegación de siempre. Cada ítem trae su campo (número, o número con unidad tocada) y su
 * tema en una etiqueta pequeña; el objeto ilustrado de la escena cambia con la cuenta.
 * Errores de los planes: el aumento contra el porcentaje y dividir entre el precio final
 * (T7), no restar el fijo antes de dividir (T6), dar la t del vértice y no la altura
 * (T10), el borde por el área (T11), multiplicar exponentes en vez de sumarlos (T1),
 * 270° = 270π (E-R1), sumar los catetos (E-R2) y la razón al revés (T12).
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007; M3 de la skill).
 */
import { useState } from "react";
import { BotonSeguir, CSS_EA, CSS_FL, CSS_GM, CSS_OF, CSS_PR, CSS_TR, Escena, Portada, PreguntaValor, Progreso, RetroOF, Teo, useRonda } from "./comun/triangulos.jsx";

const PI = Math.PI;
export const ITEMS = [
  { id: "m1", tema: "T12 · razones", objeto: "rampa-metalica", texto: "La rampa del hotel sube 2 m con una tabla de 10 m.", pregunta: "¿Cuánto vale sen θ?", pedida: 0.2, mostrar: "0,2",
    tipicos: [{ valor: 5, retro: "Al revés: opuesto sobre hipotenusa, 2/10." }], bien: "sen θ = 2/10 = 0,2." },
  { id: "m2", tema: "T7 · porcentaje", objeto: "sobre-boleto", texto: "Los pasajes de vuelta subieron de 400 a 460 mil pesos.", pregunta: "¿En qué porcentaje subieron?", pedida: 15, mostrar: "15",
    tipicos: [{ valor: 60, retro: "60 mil es el aumento. En %: 60/400." }, { valor: (60 / 460) * 100, retro: "Se divide entre el precio inicial, 400." }, { valor: 115, retro: "115 % es el precio nuevo frente al viejo. Subió 15 %." }], bien: "60 / 400 = 0,15: subieron 15 %." },
  { id: "m3", tema: "T6 · ecuación", objeto: "maleta", texto: "El hotel cobra 120 mil por noche más 50 mil de registro. Hay 770 mil.", pregunta: "¿Cuántas noches alcanzan?", pedida: 6, mostrar: "6",
    tipicos: [{ valor: 770 / 120, retro: "Primero se resta el registro: 770 − 50." }, { valor: 820 / 120, retro: "El registro se resta, no se suma." }], bien: "120n + 50 = 770: n = 720/120 = 6 noches." },
  { id: "m4", tema: "T12 · radianes", objeto: "foco-teatro", texto: "En la despedida, el foco del escenario gira 270°.", pregunta: "¿Cuántos radianes gira?", pedida: (3 * PI) / 2, mostrar: "3π/2", unidad: "rad", unidades: ["°", "rad"],
    tipicos: [{ valor: 270 * PI, retro: "270° no es 270π: es 270 · π/180." }, { valor: (270 * 180) / PI, retro: "Factor al revés: para ir a radianes es · π/180." }], bien: "270 · π/180 = 3π/2 ≈ 4,71 rad." },
  { id: "m5", tema: "T10 · máximo", objeto: "letrero-luminoso", texto: "La altura de una bengala de cierre es h(t) = −5t² + 20t metros.", pregunta: "¿Cuál es su altura máxima, en m?", pedida: 20, mostrar: "20",
    tipicos: [{ valor: 2, retro: "t = 2 es cuándo llega. La altura es h(2) = 20." }, { valor: 40, retro: "h(2) = −5 · 4 + 20 · 2 = −20 + 40." }], bien: "t = −20/(2 · −5) = 2; h(2) = 20 m." },
  { id: "m6", tema: "T11 · área", objeto: "mesa-redonda", texto: "El mantel redondo de la cena mide 1 m de radio.", pregunta: "¿Cuánto mantel es, en m²?", pedida: PI, mostrar: "π", unidad: "m²", unidades: ["m", "m²"],
    tipicos: [{ valor: 2 * PI, retro: "2π es el borde. El área es π · 1²." }], bien: "π · 1² = π ≈ 3,14 m²." },
  { id: "m7", tema: "T1 · potencias", objeto: "estiba-sillas", texto: "El salón de la cena tiene 2⁵ filas de 2³ sillas cada una.", pregunta: "¿Cuántas sillas hay?", pedida: 256, mostrar: "256",
    tipicos: [{ valor: 2 ** 15, retro: "Al multiplicar potencias se suman exponentes: 2⁸." }, { valor: 16, retro: "2⁵ · 2³ es 32 · 8, no 2 · 8." }], bien: "2⁵ · 2³ = 2⁸ = 256 sillas." },
  { id: "m8", tema: "T12 · Pitágoras", objeto: "pantalla-proyeccion", texto: "La pantalla de la cena mide 1,2 m de ancho y 0,9 m de alto.", pregunta: "¿Cuánto mide su diagonal, en m?", pedida: 1.5, mostrar: "1,5",
    tipicos: [{ valor: 2.1, retro: "Sumaste los lados sin elevar: a² + b² = c²." }, { valor: 2.25, retro: "Eso es c². Falta la raíz." }], bien: "√(1,44 + 0,81) = √2,25 = 1,5 m." },
];

const CSS = `
.h12-caso { padding: 10px 12px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.h12-caso p { margin: 0; font: 600 15.5px/1.4 Geist, Inter, sans-serif; }
.h12-tag { display: inline-block; margin-bottom: 4px; padding: 2px 8px; border-radius: 6px; background: #1c2a5c; color: #F6F1E7; font: 700 11.5px/1.3 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .05em; }
`;

export default function H12Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-tr-h12-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const css = CSS_EA + CSS_PR + CSS_FL + CSS_GM + CSS_TR + CSS;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "maleta", alto: 80 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 74 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="La cumbre terminó. Teo cierra las cuentas del viaje: ocho cuentas sueltas de toda la materia, mezcladas."
        reto="Resuelve cada cuenta." />
    );
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Escena mascota={<Teo tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />} der={{ id: it.objeto, alto: 66, abajo: 24 }} alto={118} style={{ justifyContent: "center" }} />
      <div className="h12-caso of-cae" key={it.id} data-escena>
        <span className="h12-tag">{it.tema}</span>
        <p>{it.texto} <span style={{ color: "#565C66", fontWeight: 500 }}>(Cifras inventadas.)</span></p>
      </div>
      {!ronda.resuelto && (
        <>
          <h2 className="of-consigna">{it.pregunta}</h2>
          <PreguntaValor key={"q" + it.id} pedida={it.pedida} mostrar={it.mostrar} unidad={it.unidad ?? null} unidades={it.unidades ?? []} tipicos={it.tipicos} retroBien={it.bien} etiqueta={it.pregunta}
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      {ronda.resuelto && <RetroOF estado="bien">{it.bien}</RetroOF>}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}
