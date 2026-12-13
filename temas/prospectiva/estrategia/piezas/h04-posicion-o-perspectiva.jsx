/*
 * pro-est-h04 · ¿POSICIÓN O PERSPECTIVA? (Gen) — ES5 posición (también colectiva) y ES6 perspectiva.
 * Medio, 25 FP. Error del plan: E-ES4 (llamar «cambio de perspectiva» a un producto nuevo que cabe
 * en la misma cultura).
 *
 * Ingenio: la gerente pone sobre la mesa el MAPA DE MERCADO de Altomira (granel o marca; nacional
 * o exportación) con la ficha de la cooperativa. Llegan siete movidas: dos casos reales de
 * Mintzberg (McDonald's) y cinco de la cooperativa. El analista decide si cada una cambia la
 * POSICIÓN (la ficha se mueve de casilla, o llegan socios a la misma casilla en la estrategia
 * colectiva) o la PERSPECTIVA (aparece el espejo: cambia la manera de ver el mundo, y el mapa no
 * alcanza a mostrarlo). Gancho visual: la ficha que viaja por el mapa contra el espejo.
 * Progresión: Egg McMuffin (el caso de libro) → cena con candelabros (el contraste) → exportar lo
 * mismo → aliarse con vecinas (posición colectiva) → cápsulas (E-ES4) → dejar de medir por kilos →
 * «somos una comunidad que cuida la montaña».
 * Respaldo: contrastar casos pareados (Gentner, Loewenstein y Thompson, 2003); ejemplos y
 * contraejemplos (Tennyson y Cocchiarella, 1986).
 * Fidelidad: Mintzberg (1987): posición = el acoplamiento entre la organización y su entorno, un
 * nicho; puede ser colectiva (cooperar con posibles competidores). Perspectiva = la manera
 * compartida de percibir el mundo, como la personalidad del individuo; difícil de cambiar. El Egg
 * McMuffin cambió la posición de McDonald's sin cambiar su perspectiva; una cena con candelabros
 * exigiría cambiarla («síndrome Egg McMuffin»).
 * Palabras: contexto 28, reto 8; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Escena, Gerente, Img, LENTES, PAPEL_PF, Portada, Progreso, TONO, useRonda } from "../../comun/hacer.jsx";

export const CAJONES = [
  { id: "posicion", nombre: "Posición", sub: "cambia su lugar en el mercado", img: LENTES.posicion.img, alto: 52 },
  { id: "perspectiva", nombre: "Perspectiva", sub: "cambia su manera de ver el mundo", img: LENTES.perspectiva.img, alto: 56 },
];

/* Casillas del mapa: c = columna (0 granel, 1 marca), f = fila (0 nacional, 1 exportación). */
export const ITEMS = [
  { id: "p1", va: "posicion", real: true, corto: "Egg McMuffin", texto: "Caso real: McDonald's sumó el desayuno Egg McMuffin, con su mismo estilo rápido y estandarizado.",
    retro: { perspectiva: "El estilo de McDonald's no cambió: solo entró a otro mercado, el desayuno." },
    bien: "Posición: nuevo nicho (el desayuno) con la misma perspectiva." },
  { id: "p2", va: "perspectiva", real: true, corto: "cena con candelabros", texto: "Caso real (Mintzberg): ¿y si McDonald's ofreciera cena con candelabros y servicio a la mesa?",
    retro: { posicion: "No basta moverse de nicho: choca con su manera de ser rápido y estándar." },
    bien: "Perspectiva: exigiría cambiar su manera de ver el negocio. Por eso es difícil." },
  { id: "p3", va: "posicion", corto: "exportar lo mismo", de: [0, 0], a: [0, 1], texto: "Altomira empieza a vender en Europa el mismo café a granel, trabajando como siempre.",
    retro: { perspectiva: "La forma de trabajar no cambia: solo su lugar en el mercado." },
    bien: "Posición: la ficha pasa de nacional a exportación." },
  { id: "p4", va: "posicion", corto: "alianza con vecinas", de: [0, 1], a: [0, 1], socios: true, texto: "Altomira y dos cooperativas vecinas, que compiten por el mismo café, se unen para negociar juntas con los exportadores.",
    retro: { perspectiva: "Ninguna cambia su manera de ver el mundo: cambian cómo se paran ante el mercado." },
    bien: "Posición colectiva: cooperar con posibles competidores también es posición." },
  { id: "p5", va: "posicion", corto: "café en cápsulas", de: [0, 1], a: [1, 0], texto: "Altomira lanza café en cápsulas para supermercados del país; los socios trabajan igual que siempre.",
    retro: { perspectiva: "Un producto nuevo no cambia la perspectiva si la cultura sigue igual." },
    bien: "Posición: nuevo nicho, misma cultura. Ojo: producto nuevo no es perspectiva nueva." },
  { id: "p6", va: "perspectiva", corto: "taza, no kilos", texto: "La asamblea decide que el éxito de una finca ya no se mide en kilos, sino en el puntaje de su taza.",
    retro: { posicion: "No se mueve de mercado: cambia lo que todos consideran éxito." },
    bien: "Perspectiva: cambia la manera compartida de juzgar lo que importa." },
  { id: "p7", va: "perspectiva", corto: "cuidar la montaña", texto: "Los socios dejan de verse como «compradores de café» y se ven como «comunidad que cuida la montaña».",
    retro: { posicion: "Ningún mercado cambia: cambia cómo se ven a sí mismos." },
    bien: "Perspectiva: es la personalidad de la organización, y aquí cambió." },
];

const COLS = ["Granel", "Marca"], FILAS = ["Nacional", "Exportación"];

/* El mapa de mercado: rejilla exacta (a mano) sobre el mapa ilustrado. */
function Mapa({ it, resuelto }) {
  if (it.real) {
    return (
      <div className="ph-escena h04-real" data-mapa="real">
        <Img id="m:caja-registradora" alto={70} />
        <p className="of-texto" style={{ margin: 0 }}><b style={{ color: TONO.per }}>Caso real de Mintzberg.</b> Aquí el mapa de Altomira no aplica: piensa en McDonald's.</p>
      </div>
    );
  }
  const pos = resuelto && it.a ? it.a : it.de ?? [0, 0];
  const cambia = resuelto && it.va === "perspectiva";
  return (
    <figure className="ph-escena h04-mapa" style={{ margin: 0 }} data-mapa={cambia ? "espejo" : `${pos[0]}-${pos[1]}`} role="img"
      aria-label={`Mapa de mercado de Altomira. La cooperativa está en ${COLS[pos[0]].toLowerCase()}, ${FILAS[pos[1]].toLowerCase()}.${resuelto && it.socios ? " Llegan dos cooperativas vecinas a la misma casilla." : ""}${cambia ? " El mapa no cambia: cambia su manera de ver el mundo." : ""}`}>
      <Img id="mapa-plegable" alto={210} style={{ position: "absolute", inset: 0, margin: "auto", opacity: 0.22 }} />
      <div className="h04-rejilla" aria-hidden="true">
        <span />{COLS.map((c) => <span key={c} className="h04-eje">{c}</span>)}
        {FILAS.map((f, y) => (
          <span key={f} style={{ display: "contents" }}>
            <span className="h04-eje h04-eje--f">{f}</span>
            {COLS.map((c, x) => (
              <span key={c} className="h04-casilla">
                {pos[0] === x && pos[1] === y && (
                  <span className="h04-ficha" key={`${it.id}-${resuelto}`}>
                    <Img id="granos-cafe" alto={40} />
                    <b>Altomira</b>
                    {resuelto && it.socios && <span className="h04-socios of-cae">+ 2 vecinas</span>}
                  </span>
                )}
              </span>
            ))}
          </span>
        ))}
      </div>
      {cambia && (
        <div className="h04-espejo of-cae">
          <Img id={LENTES.perspectiva.img} alto={92} />
          <p>El mapa queda igual: <b>cambia cómo se ven</b>.</p>
        </div>
      )}
    </figure>
  );
}

export default function H04PosicionOPerspectiva({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-est-h04-posicion-o-perspectiva";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mapa-plegable", alto: 90 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "espejo-pie", alto: 104 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="La gerente abrió el mapa de mercado de Altomira. Llegan siete movidas: unas mueven a la cooperativa en el mapa; otras cambian algo que el mapa no muestra."
        reto="¿Cada movida cambia la posición o la perspectiva?" />
    );
  }
  const it = ITEMS[ronda.paso];
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H04}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h04-cab">
        <Gerente tamano={96} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <Mapa it={it} resuelto={ronda.resuelto} />
      </div>
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} rotulo="Movida"
        pregunta="¿Cambia la posición o la perspectiva?"
        onFallo={(x) => onFallo?.(x)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H04 = `
.h04-cab { display: grid; grid-template-columns: auto 1fr; align-items: end; gap: 4px; }
.h04-real { display: grid; justify-items: center; align-content: center; gap: 8px; padding: 12px 10px; min-height: 176px; text-align: center; }
.h04-real .of-texto { font-size: 14.5px; line-height: 1.35; }
.h04-mapa { position: relative; padding: 10px; min-height: 196px; background: radial-gradient(120% 90% at 50% 0%, #2c3a2a 0%, #151c16 75%); }
.h04-rejilla { position: relative; display: grid; grid-template-columns: auto 1fr 1fr; grid-template-rows: auto 1fr 1fr; gap: 4px; min-height: 176px; }
.h04-eje { font: 700 12px/1.2 Geist, Inter, sans-serif; color: #F6EFD9; text-align: center; align-self: end; }
.h04-eje--f { writing-mode: vertical-rl; transform: rotate(180deg); align-self: center; font-size: 11.5px; }
.h04-casilla { position: relative; display: grid; place-items: center; border: 1.5px dashed rgba(246,239,217,.45); border-radius: 10px; min-height: 76px; background: rgba(0,0,0,.18); }
.h04-ficha { display: grid; justify-items: center; gap: 1px; animation: h04-viaja 600ms cubic-bezier(.3,1.2,.5,1) both; }
.h04-ficha b { font: 800 11.5px/1.1 Geist, Inter, sans-serif; color: #F6EFD9; }
.h04-socios { font: 700 11px/1.1 Geist, Inter, sans-serif; color: ${TONO.per}; }
@keyframes h04-viaja { from { opacity: 0; transform: translateY(-14px) scale(.7); } to { opacity: 1; transform: none; } }
.h04-espejo { position: absolute; inset: 8px; display: grid; place-items: center; align-content: center; gap: 4px; border-radius: 12px; background: rgba(20,24,32,.86); border: 2px solid ${TONO.per}; }
.h04-espejo p { margin: 0; text-align: center; font: 600 14px/1.3 Geist, Inter, sans-serif; color: #F4F5F7; padding: 0 8px; }
@media (prefers-reduced-motion: reduce) { .h04-ficha { animation: none; } }
`;
