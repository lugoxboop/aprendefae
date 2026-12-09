import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Deslizador, Respuesta, PasoAPaso, Ficha } from "../../comun/base.jsx";
import { dec } from "../../comun/numeros.js";
import { TX } from "./teclas.js";

/* G3 · Regla del producto (fg)′ = f′g + fg′, con el rectángulo que crece (fiel cuando f, g > 0: se dice). */

function P1({ listo }) {
  return (
    <>
      <div className="c1-pizarra"><F t={`(${E("x")}\\cdot ${E("x")})' \\overset{?}{=} (${E("x")})'\\cdot(${E("x")})' = 1`} bloque chica /></div>
      <Opciones compromiso onBien={listo} pregunta="x·x = x², y (x²)′ = 2x. ¿Se vale derivar cada factor y multiplicar?" opciones={[
        { texto: "Sí: da 1, que es lo mismo.", bien: false, devolucion: "1 ≠ 2x. Derivar cada factor y multiplicar no funciona: (fg)′ ≠ f′g′." },
        { texto: "No: daría 1, y la respuesta es 2x.", bien: true, devolucion: "Exacto. Hace falta otra regla. El rectángulo de la siguiente pantalla la explica." },
      ]} />
    </>
  );
}

function Rect({ d }) {
  /* f = 4 de ancho, g = 3 de alto (unidades de ejemplo); f crece 2·d y g crece 1·d. Escala 40 px. */
  const s = 40; const f = 4; const g = 3; const df = 2 * d; const dg = 1 * d; const x0 = 20; const y0 = 20;
  const W = (f + df) * s; const H = (g + dg) * s;
  return (
    <svg className="c1-svg" viewBox={`0 0 ${x0 + 4 * s + 2 * 0.5 * s + 50} ${y0 + 3 * s + 0.5 * s + 40}`} role="img" aria-label="Rectángulo de área f por g que crece">
      <rect x={x0} y={y0} width={f * s} height={g * s} fill="color-mix(in srgb, var(--t-cuad) 22%, transparent)" stroke="var(--t-cuad)" strokeWidth="2" />
      <text x={x0 + (f * s) / 2} y={y0 + (g * s) / 2 + 5} textAnchor="middle" fontSize="16" fontWeight="700" style={{ fill: "var(--t-cuad)" }}>f·g</text>
      {d > 0 && <>
        <rect x={x0 + f * s} y={y0} width={df * s} height={g * s} fill="color-mix(in srgb, var(--t-fac) 35%, transparent)" stroke="var(--t-fac)" />
        <rect x={x0} y={y0 + g * s} width={f * s} height={dg * s} fill="color-mix(in srgb, var(--t-lin) 35%, transparent)" stroke="var(--t-lin)" />
        <rect x={x0 + f * s} y={y0 + g * s} width={df * s} height={dg * s} fill="var(--c1-ink3)" />
        {df * s > 26 && <text x={x0 + f * s + (df * s) / 2} y={y0 + (g * s) / 2 + 5} textAnchor="middle" fontSize="12" fontWeight="700" style={{ fill: "var(--t-fac)" }}>Δf·g</text>}
        {dg * s > 14 && <text x={x0 + (f * s) / 2} y={y0 + g * s + (dg * s) / 2 + 4} textAnchor="middle" fontSize="12" fontWeight="700" style={{ fill: "var(--t-lin)" }}>f·Δg</text>}
      </>}
      <rect x={x0} y={y0} width={W} height={H} fill="none" stroke="var(--c1-ink2)" strokeDasharray="4 4" />
    </svg>
  );
}

function P2({ listo }) {
  const [d, setD] = useState(0);
  const mover = (v) => { setD(v); if (v > 0) listo(); };
  return (
    <>
      <T>Un área <F t={`${S("f")}\\cdot ${S("g")}`} /> (ancho por alto, los dos positivos). Si los dos lados crecen un poco, el área nueva son dos franjas y una esquinita.</T>
      <div className="c1-pizarra">
        <Rect d={d} />
        <F t={`\\Delta(fg) = ${P("\\Delta f")}\\cdot g + f\\cdot ${E("\\Delta g")}`} bloque chica /><F t={`+\\ \\Delta f\\,\\Delta g\\ \\text{(esquinita)}`} bloque chica />
      </div>
      <Deslizador etiqueta="Cuánto crecen" valor={d} min={0} max={0.5} paso={0.05} onCambio={mover} color="var(--t-fac)" formato={(v) => dec(v)} />
      <T dos>{d > 0 ? "Cuando el cambio es muy pequeño, la esquinita gris (Δf·Δg) se vuelve despreciable. Quedan las dos franjas: (fg)′ = f′g + fg′." : "Haz crecer el rectángulo."}</T>
    </>
  );
}

function P3({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Deriva <F t={`${x}^2\\, e^{${x}}`} /> con <F t={`(fg)' = f'g + fg'`} />.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `f = ${x}^2,\\ \\ g = e^{${x}}`, porque: "Los dos factores." },
        { tex: `f' = 2${x},\\ \\ g' = e^{${x}}`, porque: "Sus derivadas." },
        { tex: `2${x}\\,e^{${x}} + ${x}^2 e^{${x}}`, porque: "f′g + fg′.",
          pregunta: { texto: "¿Por qué hay dos términos?", opciones: [
            { texto: "Son las dos franjas: crece f con g quieta, y crece g con f quieta.", bien: true, devolucion: "Exacto." },
            { texto: "Porque se deriva dos veces.", bien: false, devolucion: "Se deriva una vez; los dos términos son las dos franjas del rectángulo." },
          ] } },
      ]} />
      <Ficha titulo="Regla del producto" definicion={<>Si f y g son derivables, <F t="(fg)' = f'g + fg'" />.</>}
        ejemplos={[{ tex: "(x\\cdot x)' = 1\\cdot x + x\\cdot 1 = 2x", nota: "" }]}
        contraejemplos={[{ tex: "(fg)' = f'g'", nota: "falso" }]} />
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <T>Escribe la derivada de <F t={`(${E("x")}^2 + 1)(3${E("x")} - 2)`} />.</T>
      <Respuesta tipo="expresion" teclas={TX} correcta="2x(3x-2)+3(x^2+1)" onBien={listo} onFallo={onFallo} alAcertar="Exacto: 2x(3x − 2) + 3(x² + 1) = 9x² − 4x + 3."
        tipicos={[{ resp: "6x", mensaje: "Eso es f′·g′ = 2x·3. Falta la regla: f′g + fg′." }]} />
    </>
  );
}

export default function G3Producto({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Reglas · G3" titulo="Regla del producto" etiqueta="calculo-1/regla-producto" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Predice", C: P1 }, { titulo: "El rectángulo", C: P2 }, { titulo: "Paso a paso", C: P3 }, { titulo: "Ahora tú", C: P4 }]} />
  );
}
