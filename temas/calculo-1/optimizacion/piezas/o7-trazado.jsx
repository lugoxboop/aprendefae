import { useState } from "react";
import { Aprender, T, F, E, S, P, K, Opciones, Respuesta, Enunciado } from "../../comun/base.jsx";
import { Plano } from "../../comun/graficos.jsx";

/* O7 · Trazado de curvas con la lista de Stewart: cada paso es una capa del dibujo. f(x) = x²/(x² − 1). */

const h = (x) => { const d = x * x - 1; if (Math.abs(d) < 0.02) return NaN; const y = (x * x) / d; return Math.abs(y) > 8 ? NaN : y; };

const CAPAS = [
  { c: "var(--t-lin)", n: "Dominio", tex: "x \\ne \\pm 1", nota: "el denominador no puede ser 0" },
  { c: "var(--c1-ink2)", n: "Cortes", tex: "(0,\\ 0)", nota: "x = 0 da y = 0; no hay otro" },
  { c: "var(--t-cuad)", n: "Simetría", tex: "f(-x) = f(x)", nota: "par: espejo en el eje y" },
  { c: "var(--t-cte)", n: "Asíntotas", tex: "x = \\pm 1,\\ \\ y = 1", nota: "verticales y horizontal" },
  { c: "var(--t-fac)", n: "f′", tex: "f'(x) = \\tfrac{-2x}{(x^2-1)^2}", nota: "crece si x < 0, decrece si x > 0: máx. en 0" },
  { c: "var(--c1-ok)", n: "f″", tex: "f'' > 0 \\text{ si } |x| > 1", nota: "afuera ∪; entre −1 y 1, ∩" },
];

function P1({ listo }) {
  const [k, setK] = useState(0);
  const sig = () => { const n = k + 1; setK(n); if (n >= CAPAS.length - 1) listo(); };
  const v = k >= 3 ? { color: "k", ancho: 2 } : { color: "e", ancho: 1.5 };
  const rectas = [{ vertical: -1, guion: true, ...v }, { vertical: 1, guion: true, ...v }, ...(k >= 3 ? [{ m: 0, b: 1, color: "k", guion: true, ancho: 2 }] : [])];
  const curvas = k >= 5 ? [{ f: h, color: "s", desde: -4, hasta: 4 }] : k >= 4 ? [{ f: h, color: "s", desde: -0.97, hasta: 0.97 }] : [];
  return (
    <>
      <T>Dibuja <F t={`${S("f")}(${E("x")}) = \\dfrac{${E("x")}^2}{${E("x")}^2 - 1}`} /> capa por capa.</T>
      <div className="c1-pizarra">
        <Plano x={[-4, 4]} y={[-4, 5]} alto={200} curvas={curvas} rectas={rectas}
          puntos={k >= 1 ? [{ id: "o", x: 0, y: 0, color: "ink", etiqueta: k >= 4 ? "máx. local" : undefined, dx: 8, dy: 20 }] : []} />
        <div className="c1-tramos" style={{ marginTop: 10 }}>
          {CAPAS.slice(0, k + 1).map((x, i) => (
            <div key={i} className="c1-tramo" style={{ "--c": x.c }} data-activo={i === k ? "1" : "0"}>
              <span className="c1-tramo-si"><b style={{ color: x.c }}>✓ {x.n}</b> · {x.nota}</span>
              {i === k && <F t={x.tex} />}
            </div>
          ))}
        </div>
      </div>
      {k < CAPAS.length - 1 && <button type="button" className="c1-boton c1-boton-2" onClick={sig}>Siguiente capa</button>}
    </>
  );
}

function P2({ listo }) {
  return (
    <>
      <T>Un compañero dibujó <F t={`\\tfrac{${E("x")}^2}{${E("x")}^2 - 1}`} /> como una curva continua que pasa por <F t={E("x = 1")} />.</T>
      <Opciones onBien={listo} pregunta="¿Qué paso de la lista se saltó?" opciones={[
        { texto: "El dominio: en x = 1 la función no existe.", bien: true, devolucion: "Exacto. El primer paso ya avisa: ahí hay una asíntota, no un punto." },
        { texto: "La concavidad: la curva estaba mal doblada.", bien: false, devolucion: "Puede que también, pero el error grave es anterior: en x = 1 no hay función." },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un centro de estudios." situacion="Un modelo de ejemplo da la cobertura g(x) = 3x² / (x² + 4), en puntos, con x en años de inversión."
        datos={`${S("g")}(${E("x")}) = \\dfrac{3${E("x")}^2}{${E("x")}^2 + 4}`} pregunta="¿Cuál es su asíntota horizontal, y = ?" />
      <Respuesta tipo="numero" correcta={3} onBien={listo} onFallo={onFallo} alAcertar="Exacto: mismo grado arriba y abajo, así que y = 3/1 = 3. La cobertura se acerca a 3 sin pasarlo."
        tipicos={[{ resp: 0, mensaje: "y = 0 sale cuando el grado de abajo es mayor. Aquí son iguales: divide los coeficientes principales." }, { resp: 0.75, mensaje: "Dividiste 3 entre 4. Compara los coeficientes de x²: 3 y 1." }]} />
    </>
  );
}

export default function O7Trazado({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Optimización · O7" titulo="Trazado de curvas" etiqueta="calculo-1/trazado-curvas" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Capa por capa", C: P1 }, { titulo: "Encuentra el error", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
