/*
 * c1-tra-h01 · MUEVE LA CURVA (Gen) — X1 desplazamientos verticales, X2 horizontales. Fácil, 10 FP.
 *
 * Ingenio: la aprobación de la campaña sigue √x (semanas → puntos, cifras de ejemplo). Cada
 * NOTICIA mueve la curva entera sin cambiarle la forma. El analista ARRASTRA el punto de
 * arranque (el ● donde empieza la raíz) y la curva lo sigue en vivo; la vieja queda gris a
 * guiones. Al acertar, la fórmula se pinta por partes: lo de AFUERA (violeta) movió la
 * salida, arriba/abajo; lo de ADENTRO (cian), la entrada, y al revés de lo que parece.
 * Errores del plan: E-X1 (f(x − 3) a la izquierda) en m3 y m5; confundir adentro con afuera
 * (√(x − 2) vs √x + 2) en m1, m3 y m4.
 * Progresión: sube → baja → derecha (la trampa) → izquierda → las dos a la vez.
 * Respaldo: manipular un parámetro y ver el efecto (simulaciones interactivas, de Jong y van
 * Joolingen, 1998); generar la posición antes de verla (Slamecka y Graf, 1978); señalización
 * por color adentro/afuera (Mayer).
 */
import { useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DG, CSS_EA, CSS_FL, CSS_OF, CSS_PR, CSS_TR, Escena, PAPEL, Pizarra, Portada, Progreso, RetroOF, Teo, raiz, useRonda, v } from "./comun-hacer.jsx";

const IN = "\\color{#0b7d93}"; const OUT = "\\color{#5b3fc4}";
export const NOTICIAS = [
  { id: "m1", noticia: "Tras el debate, todo el país sube 2 puntos.", tex: `y = \\sqrt{x}${OUT}{\\,+\\,2}`, meta: [0, 2],
    tipicos: { "2,0": "Eso sería √(x − 2). El + 2 está afuera: sube la salida." },
    bien: "Sube 2: lo de afuera mueve la salida, arriba o abajo." },
  { id: "m2", noticia: "Un escándalo baja la aprobación 1 punto.", tex: `y = \\sqrt{x}${OUT}{\\,-\\,1}`, meta: [0, -1],
    tipicos: { "1,0": "El − 1 está afuera: baja la salida; no corre la curva.", "-1,0": "El − 1 está afuera: baja la salida; no corre la curva." },
    bien: "Baja 1: la salida pierde un punto en cada semana." },
  { id: "m3", noticia: "El rival copia tu curva, pero arranca 3 semanas tarde.", tex: `y = \\sqrt{${IN}{x - 3}}`, meta: [3, 0],
    tipicos: { "-3,0": "En x = −3 la raíz recibe −6. ¿En qué x recibe 0?", "0,-3": "El 3 está adentro, junto a x: mueve la entrada, horizontal." },
    bien: "En x = 3 la raíz recibe 0: arranca 3 semanas después, a la derecha." },
  { id: "m4", noticia: "Otra campaña arrancó 2 semanas antes que la tuya.", tex: `y = \\sqrt{${IN}{x + 2}}`, meta: [-2, 0],
    tipicos: { "2,0": "En x = 2 la raíz recibe 4. Recibe 0 cuando x = −2.", "0,2": "El 2 está adentro: mueve la entrada, horizontal." },
    bien: "x + 2 recibe 0 en x = −2: arranca 2 semanas antes." },
  { id: "m5", noticia: "El rival arranca 1 semana tarde y además gana 2 puntos.", tex: `y = \\sqrt{${IN}{x - 1}}${OUT}{\\,+\\,2}`, meta: [1, 2],
    tipicos: { "-1,2": "x − 1 recibe 0 en x = 1: a la derecha, no a la izquierda.", "2,1": "Los cambiaste: el 1 de adentro es horizontal; el 2 de afuera, vertical.", "1,0": "Falta lo de afuera: + 2 sube la curva." },
    bien: "1 a la derecha por lo de adentro, 2 arriba por lo de afuera." },
];

export default function H01MueveCurva({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-tra-h01-mueve-curva";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(NOTICIAS.length, terminar);
  const n = NOTICIAS[ronda.paso];
  const [pt, setPt] = useState({ x: 0, y: 0 });
  const [fallos, setFallos] = useState(0);
  const [retro, setRetro] = useState(null);
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_TR;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "pantalla-proyeccion", alto: 96 }} mascota={<Teo tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "marcador-estadio", alto: 92 }} alto={214} />}
        papel={PAPEL}
        contexto="La aprobación de la campaña sigue la curva √x (cifras de ejemplo). Cada noticia mueve la curva entera, sin cambiarle la forma."
        reto="Arrastra el arranque de la curva a su lugar." />
    );
  }

  const listo = ronda.resuelto;
  const [mx, my] = n.meta;
  function mover(_, p) { if (listo) return; setRetro(null); setPt(p); }
  function comprobar() {
    if (pt.x === mx && pt.y === my) { setRetro({ estado: "bien", texto: n.bien }); ronda.anotar(n.id, fallos === 0, `${pt.x},${pt.y}`); return; }
    const f = fallos + 1; setFallos(f); onFallo?.({ item: n.id });
    const t = n.tipicos[`${pt.x},${pt.y}`] ?? (pt.x === 0 && pt.y === 0 ? "Esa es la curva vieja: la noticia la movió." : "Ahí no. ¿En qué x la raíz recibe 0? ¿Qué suma afuera?");
    if (f >= 2) { setPt({ x: mx, y: my }); setRetro({ estado: "bien", texto: `Va en (${v(mx)}, ${v(my)}). ${n.bien}` }); ronda.anotar(n.id, false, `${pt.x},${pt.y}`); return; }
    setRetro({ estado: "mal", texto: t });
  }
  function seguir() { setPt({ x: 0, y: 0 }); setFallos(0); setRetro(null); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={NOTICIAS.length} resultados={ronda.resultados} />
      <div className="tr-dato of-cae" key={n.id}>
        <Teo tamano={70} animo={listo ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Noticia {ronda.paso + 1} · La curva de aprobación</p>
          <p className="tr-frase">{n.noticia}</p>
        </div>
      </div>
      <div className="tr-formula" aria-label={`Nueva curva: ${n.tex.replace(/\\color\{#\w+\}|\\,|\\sqrt|[{}]/g, "")}`}>
        <Formula tex={n.tex} />
        {listo && <small>{my !== 0 && mx !== 0 ? "adentro → horizontal · afuera → vertical" : mx !== 0 ? "adentro → horizontal, al revés" : "afuera → vertical"}</small>}
      </div>
      <Pizarra x={[-4, 6]} y={[-3, 5]} alto={280} rotuloX="x semanas" rotuloY="y" titulo={`Plano: la curva vieja √x a guiones y la nueva, que arranca en (${pt.x}, ${pt.y})`}
        curvas={[{ f: raiz, color: "tenue", guion: true, ancho: 2.5 }, { f: (x) => raiz(x - pt.x) + pt.y, color: listo ? "s" : "#F2C14E", ancho: 3.5 }]}
        puntos={[{ id: "A", x: pt.x, y: pt.y, color: listo ? "s" : "#F2C14E", nombre: "Punto A, el arranque", etiqueta: listo ? `(${v(pt.x)}, ${v(pt.y)})` : "arranque", dx: 10, dy: -12 }]}
        arrastrables={listo ? [] : ["A"]} onMover={mover}
        leyenda={[{ texto: "vieja: y = √x", color: "#8E94A0", guion: true }, { texto: "nueva", color: listo ? "#B9A4FF" : "#F2C14E" }]} />
      {!listo && (
        <>
          <h2 className="of-consigna">Arrastra el arranque a donde empieza la nueva curva.</h2>
          <RetroOF estado={retro?.estado}>{retro?.texto}</RetroOF>
          <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={comprobar} data-comprobar-punto>Comprobar</button></BarraAccion>
        </>
      )}
      {listo && <RetroOF estado="bien">{retro?.texto}</RetroOF>}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
