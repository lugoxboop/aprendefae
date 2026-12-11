/*
 * pc-fl-h09 · ¿PARALELAS, PERPENDICULARES O NINGUNA? (Gen) — L10. Fácil, 10 FP.
 * La ÚNICA A-B-C-D del tema (1 de 15), con las rectas animadas. Caso del día y sala.
 *
 * Ingenio: predecir y revelar. Teo trae dos rutas del plano de la sede, solo con sus
 * ecuaciones. El coordinador predice cómo se cruzan. Luego la pizarra las dibuja y pone el
 * triángulo de subida y avance de la primera; si son perpendiculares, ese triángulo GIRA
 * 90° y cae sobre la segunda: la subida pasa a avance y el avance a subida con el signo
 * cambiado (plan L10, metáfora exacta). Si son paralelas, el mismo triángulo cabe en las dos.
 * Errores del plan: E-L9 (−m tomada por perpendicular) en a3; «solo 1/m» en a6; «paralelas
 * exige la misma b» en a1 y a4; el caso vertical-horizontal en a5.
 * Progresión: misma m → m · m = −1 con enteros → −m → forma general → vertical y horizontal
 * → recíprocas sin cambiar el signo.
 * Respaldo: predecir y revelar (Kapur, 2014); la animación del giro muestra el porqué
 * (Mayer, principio multimedia), no solo la regla.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, Elige, Escena, Pizarra, Portada, Progreso, Teo, barajar, useRonda } from "./comun/rectas.jsx";

/* r: { m, b } o { vertical }. t: el triángulo de la recta 1 (avance q, subida p) desde x0. */
export const PARES = [
  { id: "a1", titulo: "Dos pasillos", t1: "y = 2x + 1", t2: "y = 2x - 3", r1: { m: 2, b: 1 }, r2: { m: 2, b: -3 }, es: "par", tri: { q: 1, p: 2, x1: -2, x2: 1 },
    retro: { par: "Misma pendiente, 2: paralelas, aunque b cambie.", perp: "2 · 2 = 4, no −1: no son perpendiculares.", nin: "Tienen la misma pendiente: eso es paralelas." } },
  { id: "a2", titulo: "Pasillo y rampa", t1: "y = 2x", t2: "y = -\\tfrac{1}{2}x + 1", r1: { m: 2, b: 0 }, r2: { m: -0.5, b: 1 }, es: "perp", tri: { q: 1, p: 2, x1: -2, x2: 3 },
    retro: { perp: "2 · (−½) = −1: perpendiculares.", par: "Las pendientes son 2 y −½: distintas, no paralelas.", nin: "Multiplica: 2 · (−½) = −1. Eso es perpendicular." } },
  { id: "a3", titulo: "La cinta y el muro", t1: "y = 2x + 1", t2: "y = -2x + 1", r1: { m: 2, b: 1 }, r2: { m: -2, b: 1 }, es: "nin", tri: { q: 1, p: 2, x1: -2, x2: 1 },
    retro: { nin: "2 · (−2) = −4, no −1: se cruzan, pero no en ángulo recto.", perp: "−m no basta: la perpendicular a 2 es −½.", par: "2 y −2 son pendientes distintas: se cruzan." } },
  { id: "a4", titulo: "Las dos vallas", t1: "2x + y = 4", t2: "y = -2x + 7", r1: { m: -2, b: 4 }, r2: { m: -2, b: 7 }, es: "par", tri: { q: 1, p: -2, x1: 0, x2: 2 },
    retro: { par: "Despeja: y = −2x + 4. Misma m, −2: paralelas.", perp: "Despeja la primera: m = −2 en las dos.", nin: "Despeja: y = −2x + 4. La pendiente es la misma." } },
  { id: "a5", titulo: "Columna y piso", t1: "x = 3", t2: "y = -1", r1: { vertical: 3 }, r2: { m: 0, b: -1 }, es: "perp", tri: null,
    retro: { perp: "Vertical y horizontal: perpendiculares, sin usar m · m.", par: "Una va de arriba abajo y la otra de lado a lado.", nin: "Vertical con horizontal forman ángulo recto." } },
  { id: "a6", titulo: "Escalera y baranda", t1: "y = \\tfrac{2}{3}x", t2: "y = \\tfrac{3}{2}x - 2", r1: { m: 2 / 3, b: 0 }, r2: { m: 1.5, b: -2 }, es: "nin", tri: { q: 3, p: 2, x1: -3, x2: 2 },
    retro: { nin: "⅔ · 3/2 = 1, no −1: falta cambiar el signo.", perp: "Recíproca sí, pero con signo opuesto: −3/2.", par: "⅔ y 3/2 son distintas: se cruzan." } },
];

const NOMBRE = { par: "Paralelas", perp: "Perpendiculares", nin: "Ninguna de las dos" };

const CSS = `
.h09-ecs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.h09-ec { padding: 8px 6px; border-radius: 10px; background: #F6F1E7; color: #1c2a5c; text-align: center; font-size: 19px; border-left: 6px solid; }
.h09-ec .katex { color: #1c2a5c; }
.h09-ec[data-r="2"] { border-left-style: dashed; }
.h09-ec small { display: block; font: 700 11px/1.2 "Geist Mono", monospace; letter-spacing: .06em; text-transform: uppercase; color: #565C66; margin-bottom: 2px; }
.h09-tapa { display: grid; place-items: center; height: 230px; border-radius: 14px; border: 1.5px dashed #3A3F49; background: #151a26; color: #8E94A0; font: 600 14px/1.4 Geist, Inter, sans-serif; text-align: center; padding: 0 24px; }
`;

function triangulos(par) {
  const t = par.tri; if (!t) return [];
  const y1 = (x) => par.r1.m * x + par.r1.b; const y2 = (x) => par.r2.m * x + par.r2.b;
  const seg = [];
  const a = t.x1; const ya = y1(a);
  seg.push({ x1: a, y1: ya, x2: a + t.q, y2: ya, color: "e", rotulo: `avance ${t.q}`, dy: 14 });
  seg.push({ x1: a + t.q, y1: ya, x2: a + t.q, y2: ya + t.p, color: "p", guion: true, rotulo: `subida ${t.p}`.replace("-", "−"), dx: 40 });
  const c = t.x2; const yc = y2(c);
  if (par.es === "par") {
    seg.push({ x1: c, y1: yc, x2: c + t.q, y2: yc, color: "e" }, { x1: c + t.q, y1: yc, x2: c + t.q, y2: yc + t.p, color: "p", guion: true });
  } else if (par.es === "perp") {
    /* el giro de 90°: el avance q pasa a subida q, la subida p pasa a avance −p */
    seg.push({ x1: c, y1: yc, x2: c, y2: yc + t.q, color: "e", rotulo: `subida ${t.q}`, dx: -40 }, { x1: c, y1: yc + t.q, x2: c - t.p, y2: yc + t.q, color: "p", guion: true, rotulo: `avance ${-t.p}`.replace("-", "−"), dy: -10 });
  }
  return seg;
}

export default function H09Paralelas({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pc-fl-h09-paralelas";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(PARES.length, terminar);
  const p = PARES[ronda.paso];
  const [orden, setOrden] = useState(() => barajar(["par", "perp", "nin"]));

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "plano-planta", alto: 92 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "regla-madera", alto: 60 }} alto={214} />}
        papel="coordinador de logística de la delegación"
        contexto="En el plano de la sede, paralelas tienen la misma pendiente; ortogonales, es decir, perpendiculares, cumplen m₁ · m₂ = −1."
        reto="Predice cómo se cruzan las dos rutas." />
    );
  }
  function seguir() { setOrden(barajar(["par", "perp", "nin"])); ronda.seguir(); }
  const rectas = [{ ...p.r1, color: "e", ancho: 3 }, { ...p.r2, color: "s", ancho: 3, guion: true }];

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_PR}{CSS_DG}{CSS_FL}{CSS}</style>
      <Progreso total={PARES.length} resultados={ronda.resultados} />
      <p className="of-rotulo" style={{ margin: "2px 2px 6px" }}>Plano de la sede {ronda.paso + 1} · {p.titulo}</p>
      <div className="h09-ecs of-cae" key={p.id} data-escena>
        <div className="h09-ec" data-r="1" style={{ borderColor: "#4FC9E0" }}><small>Ruta 1</small><Formula tex={p.t1} /></div>
        <div className="h09-ec" data-r="2" style={{ borderColor: "#B9A4FF" }}><small>Ruta 2</small><Formula tex={p.t2} /></div>
      </div>
      <div style={{ marginTop: 8 }}>
        {ronda.resuelto
          ? <Pizarra x={[-5, 5]} y={[-5, 5]} igual titulo={`Las dos rutas: ${NOMBRE[p.es]}`} rectas={rectas} segmentos={triangulos(p)}
              leyenda={[{ texto: "ruta 1", color: "#4FC9E0" }, { texto: "ruta 2", color: "#B9A4FF", guion: true }]}>
              {p.tri && <p className="fl-ley" style={{ justifyContent: "center", color: "#F4F5F7" }}>{p.es === "perp" ? `El triángulo giró 90°: avance ${p.tri.q} → subida ${p.tri.q}; subida ${p.tri.p} → avance −${p.tri.p}.` : p.es === "par" ? "El mismo triángulo cabe en las dos rutas." : "Las pendientes no cumplen ni m₁ = m₂ ni m₁ · m₂ = −1."}</p>}
            </Pizarra>
          : <div className="h09-tapa">Las rutas se dibujan cuando predigas.</div>}
      </div>
      {!ronda.resuelto && <h2 className="of-consigna">¿Cómo son estas dos rutas?</h2>}
      <Elige key={"e" + p.id} etiqueta="¿Cómo se cruzan?" correcta={p.es} onFallo={() => onFallo?.({ item: p.id })}
        onResuelta={({ ok, eleccion }) => ronda.anotar(p.id, ok, eleccion)}
        opciones={orden.map((o) => ({ id: o, texto: NOMBRE[o], retro: p.retro[o] }))} />
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
