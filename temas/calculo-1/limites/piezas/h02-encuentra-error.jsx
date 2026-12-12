/*
 * c1-lim-h02 · ENCUENTRA EL ERROR (Gen) — M1 límite y M2 laterales. Medio, 25 FP. (M2 de la skill)
 *
 * Ingenio: el pasante (conejo) resumió en su libreta lo que leyó de cuatro cifras de la campaña.
 * Cada hoja trae una gráfica o una tabla y tres renglones; UNO confunde el límite con otra cosa.
 * El analista toca el renglón malo y después escribe el límite bien. Al acertar, el gato se acerca
 * con números en la misma gráfica (punto cian por la izquierda, cuadro rosa por la derecha).
 * Errores: E-M1 lím = f(a) (b1); «sin f(a) no hay límite» (b2); el mito «el límite nunca se
 * alcanza», que el plan prohíbe (b3: aquí sí vale f(a)); «existe con un solo lado» (b4).
 * Cada renglón bueno tocado tiene su retro («este sí vale porque…»).
 * Progresión: tabla (b1) → gráfica con hueco (b2) → función sin sorpresas (b3) → salto (b4); el
 * renglón malo cambia de lugar (3.º, 2.º, 1.º, 2.º).
 * Respaldo: encontrar errores en ejemplos resueltos (Große y Renkl, 2007); contraste de casos.
 * Fidelidad (Stewart §2.2): el límite puede coincidir con f(a) o no; f(a) no decide nada.
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_LIM, CSS_OF, CSS_PR, Conejo, Escena, Gato, MAS, MENOS, NO, PAPEL, Pizarra, Portada, PreguntaLimite, Progreso, Renglones, RetroOF, acercamiento, hueco, puntoLleno, useAcerca, useRonda, vL } from "./comun-hacer.jsx";

const R = (x) => 7 + 2 * (x - 3);
const C = (x) => x * x - 4 * x + 7;
const V = (t) => 20 + 5 * t;
const Di = (t) => 18 + 3 * t;
const Dd = (t) => 22 + (t - 4);

export const HOJAS = [
  { id: "b1", tarea: "R(x): apoyo a la reforma (%), con x millones en publicidad. El dato R(3) = 10 quedó raro.", mala: 2, a: 3, f: R,
    tabla: { x: ["2,9", "2,99", "3", "3,01", "3,1"], y: ["6,8", "6,98", "10", "7,02", "7,2"] },
    renglones: [
      { tex: "x \\to 3^{-}:\\ R \\to 7", dice: "por la izquierda R se acerca a 7", por: "Bien: 6,8 y 6,98 van hacia 7." },
      { tex: "x \\to 3^{+}:\\ R \\to 7", dice: "por la derecha R se acerca a 7", por: "Bien: 7,2 y 7,02 van hacia 7." },
      { tex: "\\lim_{x \\to 3} R(x) = R(3) = 10", dice: "el límite en 3 es R(3), 10" },
    ],
    pedida: 7, lim: "\\lim_{x \\to 3} R(x)", tipicos: [{ valor: 10, retro: "10 es R(3). El límite mira los valores cerca de 3: 6,98 y 7,02." }],
    bien: "Los dos lados van a 7. R(3) = 10 no cambia el límite." },
  { id: "b2", tarea: "C(x): costo por afiche (miles de pesos), con x miles de afiches. No hay dato en x = 1.", mala: 1, a: 1, f: C, ejes: { x: [-1, 4], y: [0, 14], my: 2 }, huecos: [[1, 4]],
    renglones: [
      { tex: "C(1)\\ \\text{no está definido}", dice: "C de 1 no está definido", por: "Bien: en x = 1 la gráfica tiene un hueco." },
      { tex: "\\text{sin } C(1) \\Rightarrow \\text{no hay límite en } 1", dice: "sin C de 1 no hay límite en 1" },
      { tex: "\\text{cerca de } 1,\\ C(x) \\to 4", dice: "cerca de 1, C de x se acerca a 4", por: "Bien: por los dos lados la curva va a 4." },
    ],
    pedida: 4, lim: "\\lim_{x \\to 1} C(x)", tipicos: [{ valor: NO, retro: "Sí existe: el límite no necesita C(1). Mira hacia dónde va la curva." }],
    bien: "El límite es 4 aunque C(1) no exista: solo importa lo de cerca." },
  { id: "b3", tarea: "V(t): votantes inscritos (miles), día t. Una recta, sin huecos ni saltos.", mala: 0, a: 3, f: V, ejes: { x: [0, 6], y: [10, 50], my: 10 }, llenos: [[3, 35]],
    renglones: [
      { tex: "\\lim_{t \\to 3} V(t) \\neq V(3)\\ \\text{(nunca se alcanza)}", dice: "el límite en 3 no es V de 3, porque nunca se alcanza" },
      { tex: "V(3) = 35", dice: "V de 3 es 35", por: "Bien: 20 + 5 · 3 = 35." },
      { tex: "\\text{cerca de } 3,\\ V(t) \\to 35", dice: "cerca de 3, V se acerca a 35", por: "Bien: por los dos lados la recta va a 35." },
    ],
    pedida: 35, lim: "\\lim_{t \\to 3} V(t)", tipicos: [{ valor: NO, retro: "Sí existe: los dos lados van a 35. Que coincida con V(3) está permitido." }],
    bien: "El límite es 35 y V(3) = 35: pueden coincidir. «Nunca se alcanza» es falso." },
  { id: "b4", tarea: "D(t): donaciones diarias (millones), día t. El día 4 cambió la regla de donar.", mala: 1, a: 4, f: (t) => (t < 4 ? Di(t) : Dd(t)), fi: Di, fd: Dd, ejes: { x: [0, 8], y: [10, 40], my: 10 }, huecos: [[4, 30]], llenos: [[4, 22]],
    renglones: [
      { tex: "t \\to 4^{-}:\\ D \\to 30", dice: "por la izquierda D se acerca a 30", por: "Bien: antes del día 4 la recta sube a 30." },
      { tex: "\\text{hay un lado} \\Rightarrow \\lim_{t \\to 4} D(t) = 30", dice: "como hay un lado, el límite en 4 es 30" },
      { tex: "t \\to 4^{+}:\\ D \\to 22", dice: "por la derecha D se acerca a 22", por: "Bien: desde el día 4 la recta arranca en 22." },
    ],
    pedida: NO, lim: "\\lim_{t \\to 4} D(t)", tipicos: [{ valor: 30, retro: "30 es solo la izquierda. El límite pide que los dos lados coincidan." }, { valor: 22, retro: "22 es solo la derecha. Por la izquierda va a 30: no coinciden." }, { valor: 26, retro: "El promedio no es el límite. Los lados no coinciden: no existe." }],
    bien: "30 por la izquierda y 22 por la derecha: el límite no existe." },
];

function Tabla({ t, listo }) {
  return (
    <div className="fl-pizarra" data-pizarra>
      <table className="lm-tabla" aria-label="Tabla de R(x) cerca de 3">
        <tbody>
          <tr><th style={{ color: "#4FC9E0" }}>x</th>{t.x.map((v) => <td key={v} style={{ color: v === "3" ? "#F2C14E" : "#4FC9E0" }}>{v}</td>)}</tr>
          <tr><th style={{ color: "#B9A4FF" }}>R</th>{t.y.map((v, k) => <td key={k} data-centro={k === 2 ? "1" : undefined} style={{ color: k === 2 ? "#F2C14E" : "#B9A4FF" }}>{v}</td>)}</tr>
        </tbody>
      </table>
      <p className="lm-ley" style={{ justifyContent: "center" }}>{listo ? "← 6,98 y 7,02 → van a 7. El 10 del centro no cuenta." : "La columna del centro es el dato registrado en x = 3."}</p>
    </div>
  );
}

export default function H02EncuentraError({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-lim-h02-encuentra-error";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(HOJAS.length, terminar);
  const h = HOJAS[ronda.paso];
  const [marcas, setMarcas] = useState({});
  const [hallado, setHallado] = useState(false);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const listo = ronda.resuelto;
  const p = useAcerca(listo);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_LIM + CSS_H02;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "libreta-anillada", alto: 92 }} mascota={<Conejo tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 84 }} alto={214} />}
        papel={PAPEL}
        contexto="El pasante resumió en su libreta cuatro cifras de la campaña. En cada hoja, un renglón confunde el límite con otra cosa. Cifras de ejemplo."
        reto="Toca el renglón con el error y escribe el límite bien." />
    );
  }

  function tocar(k) {
    if (hallado || listo) return;
    if (k === h.mala) { setMarcas((m) => ({ ...m, [k]: "mal" })); setHallado(true); setRetro(null); return; }
    setFallos((f) => f + 1); onFallo?.({ item: h.id, paso: "renglon" });
    setMarcas((m) => ({ ...m, [k]: "bien" }));
    setRetro({ estado: "mal", texto: `${h.renglones[k].por} Busca otro renglón.` });
  }
  function seguir() { setMarcas({}); setHallado(false); setFallos(0); setRetro(null); ronda.seguir(); }
  const fi = h.fi ?? h.f; const fd = h.fd ?? h.f;
  const curvas = h.fi
    ? [{ f: h.fi, color: "s", ancho: 3.5, desde: h.ejes.x[0], hasta: h.a - 0.001 }, { f: h.fd, color: "s", ancho: 3.5, desde: h.a, hasta: h.ejes.x[1] }]
    : h.ejes ? [{ f: h.f, color: "s", ancho: 3.5 }] : [];

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={HOJAS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={h.id}>
        <Conejo tamano={64} animo={listo ? "feliz" : "quieta"} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Hoja {ronda.paso + 1} de {HOJAS.length}</p>
          <p className="eo-frase">{h.tarea}</p>
        </div>
      </div>
      {h.tabla ? <Tabla t={h.tabla} listo={listo} /> : (
        <Pizarra x={h.ejes.x} y={h.ejes.y} marcas={1} marcasY={h.ejes.my} alto={200} margenIzq={28} rotuloX={h.id === "b2" ? "x" : "t"} rotuloY=""
          titulo={`Gráfica de la hoja ${ronda.paso + 1}`} curvas={curvas}
          rectas={listo && typeof h.pedida === "number" ? [{ m: 0, b: h.pedida, color: "k", guion: true, ancho: 2 }] : []}
          hijos={(ej) => (
            <>
              {(h.huecos ?? []).map(([x, y]) => hueco(ej, x, y))}
              {(h.llenos ?? []).map(([x, y]) => puntoLleno(ej, x, y))}
              {listo && acercamiento(ej, { a: h.a, fi, fd, p, desde: 1.4, x0: h.ejes.x[0] })}
            </>
          )} />
      )}
      <Renglones renglones={h.renglones} marcas={marcas} onTocar={tocar} deshabilitado={hallado || listo} />
      {!hallado && <h2 className="of-consigna">Toca el renglón con el error.</h2>}
      <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
      {hallado && (
        <>
          <div className="lm-expr of-cae"><Formula tex={`${h.lim} = \\;?`} /><small>Escribe el límite bien</small></div>
          <PreguntaLimite key={h.id + "q"} pedida={h.pedida} tol={0.011} mostrar={vL(h.pedida)} tipicos={h.tipicos} retroBien={h.bien}
            botones={[NO, MAS, MENOS]} prefijo="L =" retroOtro="Ese no es. Mira los valores cerca, por los dos lados."
            onResuelta={({ ok, respuesta }) => ronda.anotar(h.id, ok && fallos === 0, respuesta)} onFallo={() => onFallo?.({ item: h.id, paso: "limite" })} />
        </>
      )}
      {listo && (
        <div className="eo-gato of-cae" data-gato>
          <Gato tamano={66} animo="feliz" />
          <p className="of-texto" style={{ fontSize: 15, margin: 0 }}>
            {h.pedida === NO ? "Me acerqué por los dos lados y llegué a dos niveles distintos." : `Me acerqué por los dos lados y los dos llegan a ${vL(h.pedida)}.`}
          </p>
        </div>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}

const CSS_H02 = `
.lm-tabla { width: 100%; border-collapse: collapse; font: 700 16px/1.2 "Geist Mono", monospace; text-align: center; }
.lm-tabla th, .lm-tabla td { padding: 10px 2px; border-bottom: 1px solid #2c3442; }
.lm-tabla th { width: 30px; font-style: italic; }
.lm-tabla td[data-centro] { background: #F2C14E14; outline: 2px dashed #F2C14E88; outline-offset: -4px; border-radius: 6px; }
`;
