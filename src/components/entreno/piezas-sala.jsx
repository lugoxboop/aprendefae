import { useMateriasSala } from "../../facultades/useFacultad.js";
import { useEffect, useMemo, useState } from "react";
import { Check, Sparkles, Shuffle, Layers } from "lucide-react";
import {
  MATERIAS_SALAS as TODAS_LAS_MATERIAS_SALAS, NOMBRE_MATERIA, materiaSala, temasDeSala, itemsDeMateria, muestraDeTema, armarPreguntasSala, aPreguntaSala,
  CANTIDADES, DURACIONES, TODA,
} from "../../entreno/banco-salas.js";
import { Carita, perfilDeTarjeta } from "../social/amigos-comun.jsx";
import { MAX_JUGADORES } from "../../entreno/datos.js";
import CasoPregunta from "./CasoPregunta.jsx";

/*
 * Piezas que comparten «crear sala» (paso a paso) y «cambiar actividad» en el
 * lobby: la materia, el tema, el ritmo, una muestra del caso, y a quién invitar.
 * Las preguntas salen de las actividades (src/entreno/banco-salas.js).
 */

export { NOMBRE_MATERIA };

export function Seccion({ titulo, children, extra = null }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: "8px", flexWrap: "wrap" }}>
        <span className="sal-cejilla">{titulo}</span>
        {extra}
      </div>
      {children}
    </div>
  );
}

const miles = (n) => Number(n).toLocaleString("es-CO");

/** Paso 1: las materias, en tarjetas grandes con su color. */
export function PasoMateria({ materia, onElegir }) {
  const MATERIAS_SALAS = useMateriasSala(TODAS_LAS_MATERIAS_SALAS);
  return (
    <div className="sal-materias-g" role="group" aria-label="Materias">
      {MATERIAS_SALAS.map((m, k) => {
        const items = itemsDeMateria(m.id);
        const temas = temasDeSala(m.id).filter((t) => !t.mezcla).length;
        return (
          <button key={m.id} type="button" className="sal-materia vivo-entra" aria-pressed={materia === m.id} onClick={() => onElegir(m.id)}
            style={{ "--m": m.color, animationDelay: `${k * 70}ms` }} data-sal-materia={m.id}>
            <span className="sal-materia-icono" aria-hidden="true">{m.icono}</span>
            <span className="sal-materia-cuerpo">
              <b>{m.nombre}</b>
              <small>{temas} {temas === 1 ? "tema" : "temas"} · {miles(items.length)} casos</small>
            </span>
            <span className="sal-materia-check" aria-hidden="true"><Check size={16} strokeWidth={3} /></span>
          </button>
        );
      })}
    </div>
  );
}

/** Paso 2: el tema (o toda la materia). */
export function PasoTema({ materia, tema, onElegir }) {
  const temas = useMemo(() => temasDeSala(materia), [materia]);
  const m = materiaSala(materia);
  return (
    <div className="sal-temas" role="group" aria-label="Temas" style={{ "--m": m?.color ?? "63,193,176" }}>
      {temas.map((t, k) => (
        <button key={t.id} type="button" className={`sal-tema vivo-entra${t.mezcla ? " sal-tema--mezcla" : ""}`} aria-pressed={tema === t.id}
          onClick={() => onElegir(t.id)} data-sal-tema={t.id} style={{ animationDelay: `${k * 45}ms` }}>
          <span className="sal-tema-icono" aria-hidden="true">{t.mezcla ? <Layers size={18} /> : temas[0]?.mezcla ? k : k + 1}</span>
          <span style={{ minWidth: 0 }}>
            <b>{t.titulo}</b>
            <small>{t.mezcla ? "Un poco de cada tema" : `${t.actividades} ${t.actividades === 1 ? "actividad" : "actividades"}`} · {miles(t.disponibles)} casos</small>
          </span>
        </button>
      ))}
    </div>
  );
}

const RITMO_CANTIDAD = { 5: "Rápida", 8: "Normal", 10: "Maratón" };
const RITMO_TIEMPO = { 30: "Ágil", 45: "Normal", 60: "Con calma" };

/** El ritmo: cuántos casos y cuánto tiempo por caso. */
export function PasoRitmo({ cantidad, duracion, onCambio }) {
  return (
    <div className="sal-ritmo">
      <Seccion titulo="¿Cuántos casos?">
        <div className="sal-segmento" role="group" aria-label="Cuántos casos">
          {CANTIDADES.map((n) => (
            <button key={n} type="button" aria-pressed={cantidad === n} onClick={() => onCambio({ cantidad: n })} data-sal-cantidad={n}>
              <b>{n}</b><small>{RITMO_CANTIDAD[n]}</small>
            </button>
          ))}
        </div>
      </Seccion>
      <Seccion titulo="Tiempo por caso">
        <div className="sal-segmento" role="group" aria-label="Tiempo por caso">
          {DURACIONES.map((n) => (
            <button key={n} type="button" aria-pressed={duracion === n} onClick={() => onCambio({ duracion: n })} data-sal-duracion={n}>
              <b>{n} s</b><small>{RITMO_TIEMPO[n]}</small>
            </button>
          ))}
        </div>
      </Seccion>
    </div>
  );
}

/** «Así se ve una pregunta»: un caso de verdad del tema elegido, con sus opciones. */
export function MuestraCaso({ materia, tema }) {
  const [semilla, setSemilla] = useState(0);
  const item = useMemo(() => (tema ? muestraDeTema(materia, tema) : null), [materia, tema, semilla]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!item) return null;
  const p = aPreguntaSala(item);
  return (
    <div className="sal-muestra" data-sal-muestra>
      <div className="sal-muestra-cabeza">
        <span className="sal-cejilla"><Sparkles size={13} aria-hidden="true" style={{ verticalAlign: "-2px" }} /> Así se verá un caso</span>
        <button type="button" className="sal-enlace" onClick={() => setSemilla((s) => s + 1)} data-sal-otra-muestra>
          <Shuffle size={14} aria-hidden="true" /> Ver otro
        </button>
      </div>
      <div key={item.clave} className="vivo-entra">
        <CasoPregunta pregunta={p} />
        <div className="sal-muestra-opciones" aria-label="Opciones de ejemplo">
          {p.opciones.map((o, k) => <span key={o.id}><i aria-hidden="true">{"ABCDEF"[k]}</i>{o.texto}</span>)}
        </div>
      </div>
    </div>
  );
}

/** La actividad de una sala ya abierta (hoja «Cambiar» del lobby): todo en una vista. */
export function ElegirActividad({ valor, onCambio }) {
  const MATERIAS_SALAS = useMateriasSala(TODAS_LAS_MATERIAS_SALAS);
  const temas = useMemo(() => temasDeSala(valor.materia), [valor.materia]);
  useEffect(() => {
    if (!temas.some((t) => t.id === valor.tema)) onCambio({ ...valor, tema: temas[0]?.id ?? null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [temas]);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <Seccion titulo="Materia">
        <div className="sal-segmento sal-segmento--materias" role="group" aria-label="Materia">
          {MATERIAS_SALAS.map((m) => (
            <button key={m.id} type="button" aria-pressed={valor.materia === m.id} onClick={() => onCambio({ ...valor, materia: m.id, tema: null })} data-sal-materia={m.id}>
              <span aria-hidden="true" style={{ fontSize: "20px" }}>{m.icono}</span><small>{m.corto}</small>
            </button>
          ))}
        </div>
      </Seccion>
      <Seccion titulo="Tema">
        <PasoTema materia={valor.materia} tema={valor.tema} onElegir={(t) => onCambio({ ...valor, tema: t })} />
      </Seccion>
      <PasoRitmo cantidad={valor.cantidad} duracion={valor.duracion} onCambio={(x) => onCambio({ ...valor, ...x })} />
    </div>
  );
}

/** De la actividad elegida a lo que pide la base. */
export function paqueteDeActividad(valor) {
  const t = temasDeSala(valor.materia).find((x) => x.id === valor.tema);
  if (!t) return null;
  const preguntas = armarPreguntasSala(valor.materia, t.id, valor.cantidad);
  if (!preguntas.length) return null;
  return {
    materia: valor.materia,
    tema: t.id === TODA ? "toda" : t.id,
    temaTitulo: t.id === TODA ? `${materiaSala(valor.materia)?.corto ?? ""}: toda la materia` : t.titulo,
    duracion: valor.duracion,
    preguntas,
  };
}

/** El tema guardado en la sala, de vuelta al id del selector. */
export const temaDeSala = (tema) => (tema === "toda" ? TODA : tema);

/** Clave estable de un amigo: el de verdad por su cuenta, el de muestra por su id. */
export const claveAmigo = (a) => (a.user_id ? `u:${a.user_id}` : `d:${a.demo_id}`);

/** A quién invitar. `elegidos` es un Set de claveAmigo. */
export function ElegirAmigos({ amigos, elegidos, onCambio, cargando = false, ocupados = new Set(), max = MAX_JUGADORES - 1 }) {
  const lleno = elegidos.size >= max;
  if (cargando) return <p className="sal-nota">Cargando a tus amigos…</p>;
  if (!amigos.length) {
    return <p className="sal-nota">Aún no tienes amigos. Puedes compartir el código de la sala para que entren.</p>;
  }
  return (
    <div className="sal-invitar" role="group" aria-label="Amigos para invitar">
      {amigos.map((a) => {
        const k = claveAmigo(a);
        const si = elegidos.has(k);
        const ya = ocupados.has(k);
        return (
          <button key={k} type="button" className="sal-amigo" aria-pressed={si || ya} disabled={ya || (!si && lleno)}
            style={ya || (!si && lleno) ? { opacity: 0.5, cursor: "default" } : undefined}
            data-sal-invitar={a.apodo}
            onClick={() => {
              const n = new Set(elegidos);
              if (si) n.delete(k); else n.add(k);
              onCambio(n);
            }}>
            {(si || ya) && <span className="sal-check" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>}
            <Carita perfil={perfilDeTarjeta(a)} tamano={52} titulo={`Mascota de ${a.apodo}`} />
            <b>{a.apodo}</b>
            {a.demo && <small style={{ fontSize: "10px", fontWeight: 700, color: "rgba(248,249,250,.5)", textTransform: "uppercase", letterSpacing: ".06em" }}>demo</small>}
          </button>
        );
      })}
    </div>
  );
}

/** Separa las claves elegidas en cuentas y amigos de demostración. */
export function separarElegidos(elegidos) {
  const invitar = [], demos = [];
  for (const k of elegidos) {
    if (k.startsWith("u:")) invitar.push(k.slice(2));
    else if (k.startsWith("d:")) demos.push(k.slice(2));
  }
  return { invitar, demos };
}

/** «Cómo se juega», en tres pasos: para la portada de las salas y el lobby. */
export function Pasos({ compacto = false }) {
  const pasos = [
    ["🎯", "Elige el reto", "Materia y modo: relámpago, clásica o maratón. Son casos de tus actividades."],
    ["🐾", "Llama a tu equipo", "Invita a tus amigos o pásales el código. Entran con su mascota."],
    ["⚡", "Lee el caso y decide", "Tu papel, la situación y una pregunta. Acierta rápido y suma más."],
  ];
  return (
    <ol className={`sal-pasos${compacto ? " sal-pasos--compacto" : ""}`} aria-label="Cómo se juega">
      {pasos.map(([icono, t, d], k) => (
        <li key={t} className="sal-panel" style={{ animationDelay: `${k * 80}ms` }}>
          <span className="sal-pasos-icono" aria-hidden="true">{icono}</span>
          <div style={{ minWidth: 0 }}>
            <p className="sal-pasos-t"><span className="sal-pasos-n">{k + 1}</span> {t}</p>
            {!compacto && <p className="sal-nota" style={{ fontSize: "13px" }}>{d}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Un pequeño confeti de CSS para el podio. */
export function Confeti() {
  const [piezas] = useState(() => Array.from({ length: 36 }, (_, k) => ({
    left: Math.random() * 100, delay: -Math.random() * 6, dur: 4 + Math.random() * 4,
    color: ["#E9B949", "#3FC1B0", "#6F86FF", "#E76F51", "#F4F6F8"][k % 5],
  })));
  return (
    <div className="sal-confeti" aria-hidden="true">
      {piezas.map((p, k) => (
        <i key={k} style={{ left: `${p.left}%`, background: p.color, animationDelay: `${p.delay}s`, animationDuration: `${p.dur}s` }} />
      ))}
    </div>
  );
}

export function Destello({ children }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
      <Sparkles size={15} aria-hidden="true" /> {children}
    </span>
  );
}

