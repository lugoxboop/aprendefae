/*
 * c1-tra-h02 · EL BOCETO DEL PASANTE (Gen) — X2, error típico E-X1. Medio, 25 FP.
 *
 * Ingenio (M2, encuentra el error): el pasante dibuja las curvas de la campaña a partir de
 * √x y escribe por qué. El analista JUZGA cada boceto (bien / tiene error) y, si tiene
 * error, lo CORRIGE arrastrando el arranque; la curva del pasante queda a guiones coral y
 * la buena se dibuja encima. Al final el gato comprueba con un número: en qué x la raíz
 * recibe 0. Así la regla no queda en «al revés porque sí», sino en una cuenta que se ve.
 * Errores del plan: E-X1 en b1 y b3 (el signo de adentro leído como dirección); adentro
 * leído como vertical en b4 (el rival que arranca tarde «baja»). b2 y b5 están bien: el
 * contraste evita que el estudiante «corrija» todo (Große y Renkl, 2007).
 * Progresión: √(x − 2) → limpio → √(x + 4) → la campaña rival R(t) = A(t − 3) → dos
 * movimientos a la vez, bien hechos.
 * Respaldo: encontrar errores ajenos (Große y Renkl, 2007); autoexplicación con un número
 * de prueba (Chi, 1994); señalización adentro cian / afuera violeta (Mayer).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, CSS_TR, Conejo, Escena, Gato, PAPEL, Pizarra, Portada, Progreso, RetroOF, raiz, useRonda, v } from "./comun-hacer.jsx";

export const BOCETOS = [
  { id: "b1", titulo: "La curva de un aliado", tex: "y = \\sqrt{x - 2}", dice: "«x − 2: el menos la manda 2 a la izquierda.»", dibujo: [-2, 0], meta: [2, 0],
    siBien: "Prueba x = −2: entra −4 a la raíz. Ahí no hay curva.",
    siError: "Sí: la raíz recibe 0 cuando x = 2, no en −2.",
    tipicos: { "-2,0": "Ese es el boceto del pasante. ¿En qué x entra 0?", "0,-2": "El 2 está adentro: mueve la entrada, horizontal." },
    bien: "Arranca en x = 2: la curva se corre a la derecha.", prueba: "x = 2:\\ \\sqrt{2 - 2} = 0" },
  { id: "b2", titulo: "Después del debate", tex: "y = \\sqrt{x} + 3", dice: "«+ 3 afuera: toda la curva sube 3.»", dibujo: [0, 3], meta: null,
    siBien: "Bien visto: x = 0 da √0 + 3 = 3. Arranca en (0, 3).",
    siError: "Mira x = 0: √0 + 3 = 3. Arranca en (0, 3): está bien.",
    prueba: "x = 0:\\ \\sqrt{0} + 3 = 3" },
  { id: "b3", titulo: "La campaña que empezó antes", tex: "y = \\sqrt{x + 4}", dice: "«x + 4: el más la manda 4 a la derecha.»", dibujo: [4, 0], meta: [-4, 0],
    siBien: "En x = 4 entra 8 a la raíz, no 0. Revisa el arranque.",
    siError: "Sí: la raíz recibe 0 cuando x = −4.",
    tipicos: { "4,0": "Ese es el boceto del pasante. x + 4 = 0 cuando x = −4.", "0,4": "El 4 está adentro: horizontal, no vertical." },
    bien: "Arranca en x = −4: 4 semanas antes, a la izquierda.", prueba: "x = -4:\\ \\sqrt{-4 + 4} = 0" },
  { id: "b4", titulo: "El rival que arranca tarde", tex: "R(t) = A(t - 3),\\ \\ A(t) = \\sqrt{t}", dice: "«Arranca 3 semanas tarde: su curva baja 3.»", dibujo: [0, -3], meta: [3, 0],
    siBien: "El 3 está adentro, con t: mueve las semanas, no los puntos.",
    siError: "Sí: lo de adentro mueve las semanas. Arranca en t = 3.",
    tipicos: { "0,-3": "Ese es el boceto. El 3 va con t: corre las semanas.", "-3,0": "Arranca tarde: 3 semanas después, a la derecha." },
    bien: "R arranca en t = 3: la misma curva, 3 semanas después.", prueba: "t = 3:\\ R(3) = A(0) = 0" },
  { id: "b5", titulo: "Un aliado que perdió puntos", tex: "y = \\sqrt{x + 1} - 2", dice: "«1 a la izquierda por adentro y 2 abajo por afuera.»", dibujo: [-1, -2], meta: null,
    siBien: "Bien visto: x = −1 da √0 − 2 = −2. Arranca en (−1, −2).",
    siError: "x = −1 da √0 − 2 = −2: el arranque está bien puesto.",
    prueba: "x = -1:\\ \\sqrt{0} - 2 = -2" },
];

export default function H02Boceto({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-tra-h02-boceto";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(BOCETOS.length, terminar);
  const b = BOCETOS[ronda.paso];
  const [fase, setFase] = useState("juzgar"); // juzgar | corregir
  const [pt, setPt] = useState(null);
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "papel-milimetrado", alto: 84 }} mascota={<Conejo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "regla-madera", alto: 70 }} alto={210} />}
        papel={PAPEL}
        contexto="El pasante dibuja las curvas de la campaña moviendo √x (cifras de ejemplo) y anota por qué. A veces se equivoca de lado."
        reto="Revisa cada boceto y corrige el que esté mal." />
    );
  }

  const listo = ronda.resuelto;
  const [dx, dy] = b.dibujo;
  const p = pt ?? { x: dx, y: dy };
  const buena = listo ? (b.meta ?? b.dibujo) : null;
  function juzgar(dijo) {
    if (fase !== "juzgar" || listo) return;
    const tieneError = !!b.meta;
    if (dijo === "error" && tieneError) { setFase("corregir"); setPt({ x: dx, y: dy }); setRetro({ estado: "bien", texto: b.siError }); return; }
    if (dijo === "ok" && !tieneError) { setRetro({ estado: "bien", texto: b.siBien }); ronda.anotar(b.id, fallos === 0, "bien"); return; }
    setFallos((f) => f + 1); onFallo?.({ item: b.id });
    setRetro({ estado: "mal", texto: dijo === "ok" ? b.siBien : b.siError });
  }
  function mover(_, q) { if (fase !== "corregir" || listo) return; setRetro(null); setPt(q); }
  function comprobar() {
    const [mx, my] = b.meta;
    if (p.x === mx && p.y === my) { setRetro({ estado: "bien", texto: b.bien }); ronda.anotar(b.id, fallos === 0, `${p.x},${p.y}`); return; }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: b.id });
    if (f >= 3) { setPt({ x: mx, y: my }); setRetro({ estado: "bien", texto: `Va en (${v(mx)}, ${v(my)}). ${b.bien}` }); ronda.anotar(b.id, false, `${p.x},${p.y}`); return; }
    setRetro({ estado: "mal", texto: b.tipicos[`${p.x},${p.y}`] ?? "Ahí no arranca. ¿En qué x la raíz recibe 0?" });
  }
  function seguir() { setFase("juzgar"); setPt(null); setFallos(0); setRetro(null); ronda.seguir(); }

  const fnDe = ([h, k]) => (x) => raiz(x - h) + k;
  const curvas = [{ f: raiz, color: "tenue", guion: true, ancho: 2.5 }];
  if (fase === "corregir" && !listo) curvas.push({ f: fnDe(b.dibujo), color: "#F28B6A", guion: true, ancho: 2 }, { f: fnDe([p.x, p.y]), color: "#F2C14E", ancho: 3.5 });
  else if (listo && b.meta) curvas.push({ f: fnDe(b.dibujo), color: "#F28B6A", guion: true, ancho: 2 }, { f: fnDe(b.meta), color: "s", ancho: 3.5 });
  else curvas.push({ f: fnDe(b.dibujo), color: listo ? "s" : "#F592CF", ancho: 3.5 });
  const puntos = fase === "corregir" && !listo
    ? [{ id: "A", x: p.x, y: p.y, color: "#F2C14E", nombre: "Punto A, el arranque", etiqueta: "arranque", dx: 10, dy: -12 }]
    : [{ id: "d", x: (buena ?? b.dibujo)[0], y: (buena ?? b.dibujo)[1], color: listo ? "s" : "#F592CF", etiqueta: `(${v((buena ?? b.dibujo)[0])}, ${v((buena ?? b.dibujo)[1])})`, dx: 8, dy: -12 }];
  const leyenda = [{ texto: "√x", color: "#8E94A0", guion: true }, ...(b.meta && (fase === "corregir" || listo) ? [{ texto: "boceto del pasante", color: "#F28B6A", guion: true }, { texto: listo ? "la correcta" : "tu arreglo", color: listo ? "#B9A4FF" : "#F2C14E" }] : [{ texto: listo ? "boceto (está bien)" : "boceto del pasante", color: listo ? "#B9A4FF" : "#F592CF" }])];

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={BOCETOS.length} resultados={ronda.resultados} />
      <Escena mascota={<Conejo tamano={104} animo={listo && b.meta ? "triste" : "tranquila"} style={{ flex: "none" }} />} der={{ id: "papel-milimetrado", alto: 54, abajo: 24 }} alto={128} style={{ justifyContent: "flex-start", overflow: "hidden" }}>
        <div style={{ paddingBottom: 28, minWidth: 0, flex: 1 }}>
          <p className="of-rotulo">Boceto {ronda.paso + 1} · {b.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{b.dice}</p>
        </div>
      </Escena>
      <div className="tr-formula of-cae" key={b.id}><Formula tex={b.tex} /></div>
      <Pizarra x={[-5, 6]} y={[-4, 5]} alto={270} rotuloX={b.id === "b4" ? "t" : "x"} rotuloY="y" titulo={`Boceto del pasante: arranca en (${dx}, ${dy})${fase === "corregir" ? `; tu arreglo arranca en (${p.x}, ${p.y})` : ""}`}
        curvas={curvas} puntos={puntos} arrastrables={fase === "corregir" && !listo ? ["A"] : []} onMover={mover} leyenda={leyenda} />
      {fase === "juzgar" && !listo && (
        <>
          <h2 className="of-consigna">¿El boceto del pasante está bien?</h2>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          <BarraAccion>
            <div className="of-dos">
              <button type="button" className="of-boton" onClick={() => juzgar("ok")} data-opcion="ok">✓ Está bien</button>
              <button type="button" className="of-boton" onClick={() => juzgar("error")} data-opcion="error">✗ Tiene error</button>
            </div>
          </BarraAccion>
        </>
      )}
      {fase === "corregir" && !listo && (
        <>
          <h2 className="of-consigna">Arrastra el arranque a su lugar correcto.</h2>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar-punto>Comprobar</button></BarraAccion>
        </>
      )}
      {listo && (
        <>
          <RetroOF estado="bien">{retro?.texto}</RetroOF>
          <div className="ea-comprueba of-cae" data-comprueba>
            <Gato tamano={74} animo="feliz" />
            <div>
              <p className="of-rotulo" style={{ marginBottom: 4 }}>El gato comprueba</p>
              <div style={{ fontSize: 17 }}><Formula tex={b.prueba} /></div>
            </div>
          </div>
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
