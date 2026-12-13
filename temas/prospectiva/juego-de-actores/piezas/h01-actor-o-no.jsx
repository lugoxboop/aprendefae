/*
 * pro-ja-h01 · ¿ACTOR O NO? (Gen) — JA1 (E-JA1). Fácil, 10 FP.
 *
 * Ingenio: la gerente tiene diez tarjetas con «todos los que tienen que ver» con el café de
 * Altomira. El analista decide cuáles son ACTORES del sistema: quien controla (o influye en) alguna
 * de las variables clave de T6, que van fijas arriba como una tira. Cada actor que entra se sienta
 * en la mesa de actores (la mesa ilustrada se llena con su objeto); lo que no es actor cae a la caneca
 * con su razón: es una variable (E-JA1) o no controla ninguna variable clave.
 * Gancho visual: la mesa redonda que se va poblando con los seis actores del caso, que siguen en
 * todo el tema.
 * Progresión: actores obvios y no-actores obvios primero; luego las trampas: el precio (variable que
 * parece «alguien»), la opinión pública en redes (todos opinan, nadie controla) y la gerencia (la
 * propia organización también es actor).
 * Respaldo: conceptos por ejemplos y contraejemplos (Tennyson y Cocchiarella, 1986); retro inmediata
 * y específica por tarjeta (Shute, 2008).
 * Fidelidad: plan T7 JA1 (Godet, ficha 7, fase 1): actor = quien controla variables clave; una variable
 * («el precio») no es actor. Actores inventados con papeles reales del sector.
 * Palabras: contexto 24, reto 7; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Clasificador, Escena, Gato, Gerente, Img, PAPEL_PF, Portada, Progreso, useRonda } from "../../comun/hacer.jsx";
import { ACTORES, CSS_JA } from "../../comun/actores.jsx";

export const CAJONES = [
  { id: "actor", nombre: "Actor del sistema", sub: "controla una variable clave", img: "mesa-redonda", alto: 50 },
  { id: "no", nombre: "No es actor", sub: "variable o sin control", img: "caneca", alto: 50 },
];

export const ITEMS = [
  { id: "caf", va: "actor", img: ACTORES.caf.img, corto: "Caficultores", texto: "Los caficultores asociados, que deciden cómo cosechan y secan su café.",
    bien: "Actor: controlan la calidad del grano, una variable clave.",
    retro: { no: "Deciden la cosecha y el secado: controlan la calidad." } },
  { id: "tur", va: "no", img: "m:carrito-mercado", corto: "Turistas", texto: "Los turistas que pasan por el pueblo y compran una libra.",
    bien: "No es actor: compran, pero no controlan ninguna variable clave.",
    retro: { actor: "¿Qué variable clave mueven? Ni precio, ni calidad, ni relevo, ni vías." } },
  { id: "com", va: "actor", img: ACTORES.com.img, corto: "Comprador", texto: "El comprador internacional que paga la prima por café especial.",
    bien: "Actor: fija la prima, y con ella mueve el precio.",
    retro: { no: "Decide la prima que paga: controla parte del precio." } },
  { id: "llu", va: "no", img: "m:nube-tormenta", corto: "Lluvias", texto: "Las lluvias irregulares de los últimos años.",
    bien: "No es actor: es una variable. No tiene proyecto ni decide nada.",
    retro: { actor: "La lluvia cambia el sistema, pero no quiere nada: es variable." } },
  { id: "gob", va: "actor", img: ACTORES.gob.img, corto: "Gobierno", texto: "El gobierno local, que decide qué vías rurales se arreglan.",
    bien: "Actor: controla las vías, una variable clave.",
    retro: { no: "Decide qué vías se arreglan: controla una variable clave." } },
  { id: "pre", va: "no", img: "m:billete-usd", corto: "Precio", texto: "El precio internacional del café.",
    bien: "No es actor: es una variable clave. Los actores son quienes la mueven.",
    retro: { actor: "El precio es la variable; actor es quien lo mueve." } },
  { id: "tos", va: "actor", img: ACTORES.tos.img, corto: "Tostadora", texto: "La tostadora nacional que quiere comprar el café sin exportar.",
    bien: "Actor: su compra cambia el precio que recibe Altomira.",
    retro: { no: "Si compra el café aquí, mueve el precio: controla una variable." } },
  { id: "red", va: "no", img: "megafono", corto: "Opinión en redes", texto: "La opinión pública que comenta el café en redes sociales.",
    bien: "No es actor: todos opinan, pero nadie controla así una variable clave.",
    retro: { actor: "Opinar no es controlar: ¿qué variable clave decide la opinión?" } },
  { id: "amb", va: "actor", img: ACTORES.amb.img, corto: "Ambiental", texto: "La asociación ambiental que otorga el sello de agua limpia.",
    bien: "Actor: su sello mueve la prima y la calidad reconocida.",
    retro: { no: "Da o quita el sello: eso mueve la prima del café." } },
  { id: "ger", va: "actor", img: ACTORES.ger.img, corto: "Gerencia", texto: "La gerencia de la propia cooperativa Altomira.",
    bien: "Actor: la propia organización también juega, con sus objetivos y medios.",
    retro: { no: "Tú trabajas ahí, pero la gerencia decide sobre el relevo y el precio: es actor." } },
];

const CLAVE = [
  { t: "Precio", img: "m:billete-usd" }, { t: "Calidad", img: "taza-cata" }, { t: "Relevo", img: "testigo-relevos" }, { t: "Vías", img: "m:carretera" },
];

export default function H01ActorONo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ja-h01-actor-o-no";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_JA + CSS_H01} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "mesa-redonda", alto: 64 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "credencial", alto: 62 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="La gerente quiere saber quién mueve las variables clave de Altomira: precio, calidad, relevo y vías. Actor es quien controla alguna de ellas."
        reto="Decide qué tarjetas son actores del sistema." />
    );
  }
  const sentados = ITEMS.slice(0, ronda.paso + (ronda.resuelto ? 1 : 0)).filter((x) => x.va === "actor");
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_JA + CSS_H01}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h01-clave" aria-label="Variables clave de Altomira">
        <small>Variables clave</small>
        {CLAVE.map((c) => <span key={c.t}><Img id={c.img} alto={22} />{c.t}</span>)}
      </div>
      <div className="h01-mesa" aria-label={`Mesa de actores: ${sentados.map((s) => s.corto).join(", ") || "vacía"}`}>
        <Img id="mesa-redonda" alto={74} className="h01-mesa-img" />
        <div className="h01-sillas">
          {sentados.map((s) => <span key={s.id} className="h01-silla of-cae"><Img id={s.img} alto={26} /><b>{s.corto}</b></span>)}
          {!sentados.length && <span className="h01-vacia">La mesa de actores está vacía</span>}
        </div>
      </div>
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} onFallo={onFallo} rotulo="Tarjeta" pregunta="¿Es actor del sistema de Altomira?" />
      {ronda.resuelto && ronda.ultimo && (
        <div className="h01-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Seis actores en la mesa. Las variables se quedan afuera: ellos las mueven.</p></div>
      )}
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H01 = `
.h01-clave { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 6px 8px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h01-clave small { font: 700 11px/1 "Geist Mono", monospace; color: #B6BBC5; text-transform: uppercase; letter-spacing: .04em; width: 100%; }
.h01-clave span { display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px 2px 3px; border-radius: 999px; background: #F6F1E7; color: #1B1E24; font: 700 12px/1.1 Geist, Inter, sans-serif; }
.h01-mesa { position: relative; display: grid; place-items: center; min-height: 118px; padding: 8px; border-radius: 16px; background: radial-gradient(circle at 50% 60%, #3A2E1A 0%, #1B1E24 72%); border: 1px solid #4A3F2A; }
.h01-mesa-img { position: absolute; opacity: .55; }
.h01-sillas { position: relative; display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.h01-silla { display: grid; justify-items: center; gap: 2px; padding: 4px 6px; border-radius: 10px; background: #F6F1E7; border: 2px solid #F2C14E; min-width: 58px; }
.h01-silla b { font: 700 10.5px/1.1 Geist, Inter, sans-serif; color: #1B1E24; }
.h01-vacia { font: 600 13px/1.3 Geist, Inter, sans-serif; color: #D9CBA8; background: #1B1E24CC; padding: 4px 8px; border-radius: 8px; }
.h01-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h01-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
