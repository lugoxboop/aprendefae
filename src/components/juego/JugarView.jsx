import { useContext, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { ArrowRight, ChevronLeft, Clock, Gamepad2, LogIn, Plus, Trophy, Users } from "lucide-react";
import { FAE } from "../../theme.js";
import Logo from "../Logo.jsx";
import MeshGradientBackground from "../backgrounds/MeshGradientBackground.jsx";
import { useAuth } from "../../auth/AuthProvider.jsx";
import { NavigationContext } from "../../navigation.js";
import { CSS_VIVO } from "../../vivo/estilo.js";
import { CSS_SALAS } from "../entreno/estilo-salas.js";
import { ESTILO_AMIGOS, Escenario } from "../social/amigos-comun.jsx";
import { materiasDelCaso } from "../../facultades/estructura.js";
import { useFacultad } from "../../facultades/useFacultad.js";
import { MATERIAS_JUEGO as TODAS_LAS_MATERIAS_JUEGO, materiaJuego, estadoCaso, misParches, crearParche, unirseParche, mensajeJuego } from "../../juego/datos.js";
import { CSS_JUEGO } from "./estilo-juego.js";
import { Pila, miles, useFalta } from "./piezas-juego.jsx";
import CasoDelDia from "./CasoDelDia.jsx";
import Parche from "./Parche.jsx";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * JUGAR (#/jugar) — el Caso del Día y los parches (pedido de Mateo, 3-dic-2026,
 * tras el análisis de playus).
 *
 *   #/jugar                     la portada: HOY (el caso de tu materia), tus
 *                               parches y el acceso a las salas en vivo
 *   #/jugar/caso-<materia>      jugar el caso de hoy
 *   #/jugar/parche-<id>         la tabla de un parche
 *   #/jugar/unirse-<código>     el enlace de invitación a un parche
 *   #/jugar/nuevo               crear un parche o entrar con código
 * ═══════════════════════════════════════════════════════════════════════════
 */

const CLAVE_MATERIA = "aprendefae-juego-materia";
const leerMateria = () => { try { const v = localStorage.getItem(CLAVE_MATERIA); return materiaJuego(v) ? v : null; } catch { return null; } };
const guardarMateria = (v) => { try { localStorage.setItem(CLAVE_MATERIA, v); } catch { /* sin almacenamiento */ } };

function leerExtra(extra) {
  const e = String(extra ?? "");
  if (e.startsWith("caso-") && materiaJuego(e.slice(5))) return { tipo: "caso", valor: e.slice(5) };
  if (e.startsWith("parche-")) return { tipo: "parche", valor: e.slice(7) };
  if (/^unirse-\d{6}$/.test(e)) return { tipo: "unirse", valor: e.slice(7) };
  if (e === "nuevo") return { tipo: "nuevo", valor: null };
  return { tipo: "inicio", valor: null };
}

export default function JugarView({ extra = null, onBack }) {
  const { session, perfil, pedirCuenta } = useAuth();
  const nav = useContext(NavigationContext);
  const pedido = useMemo(() => leerExtra(extra), [extra]);
  const ir = (ex) => nav?.irA?.("jugar", null, ex);
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [extra]);
  const yo = perfil ? { ...perfil, id: perfil.user_id ?? perfil.id } : null;

  const titulo = pedido.tipo === "caso" ? "Caso del Día" : pedido.tipo === "parche" ? "Tu parche" : pedido.tipo === "nuevo" || pedido.tipo === "unirse" ? "Parches" : "Jugar";
  const volver = () => (pedido.tipo === "inicio" ? onBack?.() : ir(null));

  return (
    <div className="jg sal" style={{ position: "relative", minHeight: "100vh", backgroundColor: FAE.bg, fontFamily: "Inter, sans-serif", color: FAE.text }} data-jugar={pedido.tipo}>
      <MeshGradientBackground />
      <style>{ESTILO_AMIGOS}</style>
      <style>{CSS_VIVO}</style>
      <style>{CSS_SALAS}</style>
      <style>{CSS_JUEGO}</style>
      <div className="jg-marco">
        <div className="fae-cabecera amg-cabecera" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span className="fae-cabecera-marca"><Logo variant="symbol" size={26} theme="dark" /></span>
          <button type="button" onClick={volver} aria-label="Volver"
            style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "44px", height: "44px", padding: 0, flexShrink: 0, borderRadius: "999px",
              background: "rgba(248,249,250,0.06)", border: "1px solid rgba(248,249,250,0.14)", cursor: "pointer" }}>
            <ChevronLeft size={20} color={FAE.text} />
          </button>
          <h1 style={{ flex: "1 1 auto", minWidth: 0, fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "17px", letterSpacing: "-0.02em", margin: 0 }}>{titulo}</h1>
        </div>

        {!session ? (
          <section className="jg-tarjeta" style={{ textAlign: "center", maxWidth: 520, margin: "24px auto", display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
            <h2 className="jg-h2">Entra para jugar el Caso del Día</h2>
            <p className="jg-nota">Un caso al día, el mismo para todos los de tu materia, y una tabla con tus amigos.</p>
            <button type="button" className="jg-boton" onClick={() => pedirCuenta?.()}><LogIn size={18} /> Entrar</button>
          </section>
        ) : pedido.tipo === "caso" ? (
          <CasoDelDia key={pedido.valor} materia={pedido.valor} yo={yo} />
        ) : pedido.tipo === "parche" ? (
          <Parche key={pedido.valor} id={pedido.valor} onSalir={() => ir(null)} />
        ) : pedido.tipo === "nuevo" || pedido.tipo === "unirse" ? (
          <NuevoParche codigoInicial={pedido.valor} yo={yo} onListo={(id) => ir(`parche-${id}`)} />
        ) : (
          <Inicio yo={yo} ir={ir} irSalas={() => nav?.irA?.("salas")} />
        )}
      </div>
    </div>
  );
}

/* ═══════════ LA PORTADA ═══════════ */

/*
 * El caso del día sale de las materias de la facultad del estudiante. Se
 * enciende solo cuando una segunda facultad abre su primera materia
 * (src/facultades/estructura.js); hasta entonces es la lista de siempre.
 */
function useMateriasDelCaso() {
  return materiasDelCaso(TODAS_LAS_MATERIAS_JUEGO, useFacultad());
}

function Inicio({ yo, ir, irSalas }) {
  const MATERIAS_JUEGO = useMateriasDelCaso();
  const [materia, setMateria] = useState(() => { const v = leerMateria(); return v && MATERIAS_JUEGO.some((m) => m.id === v) ? v : MATERIAS_JUEGO[0]?.id; });
  const [hoy, setHoy] = useState({});
  const [parches, setParches] = useState(null);

  useEffect(() => {
    let vivo = true;
    for (const m of MATERIAS_JUEGO) estadoCaso(m.id).then(({ data }) => { if (vivo && data) setHoy((h) => ({ ...h, [m.id]: data })); });
    misParches().then(({ data }) => { if (vivo) setParches(Array.isArray(data) ? data : []); });
    return () => { vivo = false; };
  }, []);
  const elegir = (id) => { setMateria(id); guardarMateria(id); };

  return (
    <div className="jg-rejilla" data-jg-inicio>
      <div className="jg-col">
        <TarjetaHoy materia={materia} estado={hoy[materia]} hoy={hoy} yo={yo} onElegir={elegir} onJugar={() => ir(`caso-${materia}`)} />
      </div>
      <div className="jg-col">
        <section aria-label="Tus parches" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: "10px" }}>
            <div style={{ flex: 1 }}>
              <p className="jg-cejilla">Con tus amigos</p>
              <h2 className="jg-h2" style={{ marginTop: 4 }}>Tus parches</h2>
            </div>
            <button type="button" className="jg-boton jg-boton--suave jg-boton--chico" onClick={() => ir("nuevo")} data-jg-nuevo-parche><Plus size={17} /> Nuevo</button>
          </div>
          {parches === null ? <div className="jg-tarjeta" style={{ minHeight: 120, opacity: 0.4 }} aria-busy="true" />
            : parches.length === 0 ? (
              <div className="jg-tarjeta" style={{ display: "flex", flexDirection: "column", gap: "10px" }} data-jg-sin-parches>
                <p style={{ margin: 0, fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 16 }}>Arma tu parche</p>
                <p className="jg-nota" style={{ fontSize: 13.5 }}>Un grupo con tus amigos: suman los puntos del Caso del Día y cada dos semanas el 1.º se lleva la corona.</p>
                <button type="button" className="jg-boton jg-boton--teal" onClick={() => ir("nuevo")}><Users size={18} /> Crear o unirme</button>
              </div>
            ) : parches.map((p) => (
              <button key={p.id} type="button" className="jg-parche" onClick={() => ir(`parche-${p.id}`)} data-jg-parche-tarjeta>
                <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Pila filas={p.caras ?? []} tamano={36} />
                  <span style={{ marginLeft: "auto" }} className="jg-pastilla"><Clock size={13} aria-hidden="true" /> {p.quedan} {p.quedan === 1 ? "día" : "días"}</span>
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <p className="jg-parche-nombre">{p.nombre}</p>
                    <span className="jg-nota" style={{ fontSize: 12.5 }}>Temporada {p.temporada} · {p.miembros} {p.miembros === 1 ? "miembro" : "miembros"}</span>
                  </span>
                  {p.yo && <span className="jg-pastilla jg-pastilla--oro"><Trophy size={13} aria-hidden="true" /> #{p.yo.puesto}</span>}
                  {p.yo && <span className="jg-pastilla">{miles(p.yo.puntos)}</span>}
                </span>
              </button>
            ))}
        </section>

        <button type="button" className="jg-parche" onClick={irSalas} style={{ background: "linear-gradient(135deg, rgba(42,157,143,.26), rgba(248,249,250,.04))", borderColor: "rgba(91,211,195,.35)" }} data-jg-ir-salas>
          <span style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span aria-hidden="true" style={{ display: "grid", placeItems: "center", width: 48, height: 48, borderRadius: 16, background: "rgba(91,211,195,.2)", color: "#5BD3C3", flexShrink: 0 }}><Gamepad2 size={24} /></span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <p className="jg-parche-nombre">Reta en vivo</p>
              <span className="jg-nota" style={{ fontSize: 13 }}>Arma una sala y jueguen todos a la vez.</span>
            </span>
            <ArrowRight size={20} aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}

function TarjetaHoy({ materia, estado, hoy, yo, onElegir, onJugar }) {
  const MATERIAS_JUEGO = useMateriasDelCaso();
  const m = materiaJuego(materia);
  const falta = useFalta(estado?.cierra);
  const i = estado?.intento;
  const podio = estado?.podio ?? [];
  const mejor = podio[0];
  return (
    <section className="jg-tarjeta jg-hoy-tarjeta" style={{ "--m": m.color, display: "flex", flexDirection: "column", gap: "16px" }} aria-label="El Caso del Día" data-jg-hoy>
      <div className="jg-materias" role="group" aria-label="Materia">
        {MATERIAS_JUEGO.map((x) => {
          const jugado = hoy[x.id]?.intento?.estado === "terminado";
          return (
            <button key={x.id} type="button" className="jg-materia" style={{ "--m": x.color }} aria-pressed={x.id === materia} onClick={() => onElegir(x.id)} data-jg-materia={x.id}>
              <i aria-hidden="true">{x.icono}</i> {x.corto}{jugado && <span aria-label="ya jugado"> ✓</span>}
            </button>
          );
        })}
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 200px" }}>
          <p className="jg-cejilla">Caso del Día · {m.corto}</p>
          <h2 className="jg-h1 jg-hoy" style={{ marginTop: 6 }}>Hoy</h2>
        </div>
        <div className="jg-pastillas">
          {falta && <span className="jg-pastilla" data-jg-falta><Clock size={14} aria-hidden="true" /> {falta}</span>}
          {estado && <span className="jg-pastilla"><Users size={14} aria-hidden="true" /> {estado.jugaron}</span>}
        </div>
      </div>

      <div style={{ position: "relative", borderRadius: 22, padding: "18px 16px 16px", background: `linear-gradient(160deg, rgba(${m.color}, .9), rgba(${m.color}, .55))`, color: "#0E1B2E",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.4), 0 6px 0 rgba(3,8,16,.35)", display: "grid", gridTemplateColumns: "minmax(0,1fr) auto", alignItems: "center", gap: 12, overflow: "hidden" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }}>
          <span style={{ fontSize: 30, lineHeight: 1 }} aria-hidden="true">{m.icono}</span>
          <p style={{ margin: 0, fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: "clamp(18px, 4.6vw, 22px)", letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            {i?.estado === "terminado" ? `Hiciste ${miles(i.puntos)} puntos` : "3 decisiones, 1 intento"}
          </p>
          <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600, opacity: 0.8 }}>
            {i?.estado === "terminado" ? `${i.aciertos} de 3 aciertos${i.puesto ? ` · puesto ${i.puesto}` : ""}` : i?.estado === "jugando" ? "Lo dejaste abierto: termínalo antes de medianoche." : "Un caso de tus actividades, igual para todos."}
          </p>
        </div>
        {yo && <div className="jg-hoy-mascota"><Escenario perfil={yo} tamano={88} animo={i?.estado === "terminado" ? "feliz" : "saluda"} titulo="Tu mascota" /></div>}
      </div>

      <button type="button" className={`jg-boton jg-boton--ancho${i?.estado === "terminado" ? " jg-boton--teal" : ""}`} onClick={onJugar} disabled={!estado} data-jg-jugar>
        {!estado ? "Cargando…" : i?.estado === "terminado" ? <>Ver el ranking de hoy <ArrowRight size={19} /></> : i?.estado === "jugando" ? <>Seguir mi caso <ArrowRight size={19} /></> : <>Jugar el caso <ArrowRight size={19} /></>}
      </button>

      {mejor ? (
        <div style={{ display: "flex", alignItems: "center", gap: 12 }} data-jg-mejor>
          <Pila filas={podio} tamano={38} max={3} />
          <p className="jg-nota" style={{ fontSize: 13.5 }}>Va primero <b style={{ color: FAE.text }}>{mejor.soy_yo ? "tú" : mejor.apodo}</b> con {miles(mejor.puntos)} puntos.</p>
        </div>
      ) : estado ? <p className="jg-nota" style={{ fontSize: 13.5 }}>Nadie ha jugado el de hoy. Sé el primero.</p> : null}
    </section>
  );
}

/* ═══════════ CREAR UN PARCHE O ENTRAR CON CÓDIGO ═══════════ */

function NuevoParche({ codigoInicial = null, yo, onListo }) {
  const [nombre, setNombre] = useState("");
  const [codigo, setCodigo] = useState(codigoInicial ?? "");
  const [ocupado, setOcupado] = useState(false);
  const [error, setError] = useState(null);

  const correr = async (fn) => {
    setOcupado(true); setError(null);
    const { data, error: e } = await fn();
    setOcupado(false);
    if (e) { setError(mensajeJuego(e)); return; }
    onListo(data.id);
  };
  /* Con el enlace de invitación se entra solo. */
  useEffect(() => { if (codigoInicial) correr(() => unirseParche(codigoInicial)); }, [codigoInicial]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="jg-rejilla" style={{ maxWidth: 880, margin: "0 auto", width: "100%" }} data-jg-nuevo>
      <form className="jg-tarjeta jg-hoy-tarjeta" style={{ "--m": "233,185,73", display: "flex", flexDirection: "column", gap: 14 }}
        onSubmit={(e) => { e.preventDefault(); if (nombre.trim()) correr(() => crearParche(nombre.trim())); }}>
        {yo && <div style={{ alignSelf: "center" }}><Escenario perfil={yo} tamano={110} animo="saluda" titulo="Tu mascota" /></div>}
        <div>
          <p className="jg-cejilla">Nuevo parche</p>
          <h2 className="jg-h2" style={{ marginTop: 4, fontSize: 24 }}>Arma tu grupo</h2>
          <p className="jg-nota" style={{ fontSize: 13.5, marginTop: 4 }}>Te damos un código para que tus amigos entren.</p>
        </div>
        <label>
          <span className="jg-nota" style={{ fontSize: 13, display: "block", marginBottom: 6 }}>Nombre del parche</span>
          <input className="jg-campo" value={nombre} maxLength={40} onChange={(e) => setNombre(e.target.value)} placeholder="Los de logística" data-jg-campo-nombre />
        </label>
        <button type="submit" className="jg-boton jg-boton--ancho" disabled={!nombre.trim() || ocupado} data-jg-crear-parche><Plus size={18} /> Crear parche</button>
      </form>
      <form className="jg-tarjeta" style={{ display: "flex", flexDirection: "column", gap: 14 }}
        onSubmit={(e) => { e.preventDefault(); if (codigo.length === 6) correr(() => unirseParche(codigo)); }}>
        <div>
          <p className="jg-cejilla">¿Te invitaron?</p>
          <h2 className="jg-h2" style={{ marginTop: 4, fontSize: 24 }}>Entra con el código</h2>
        </div>
        <input className="jg-campo jg-campo--codigo" inputMode="numeric" autoComplete="one-time-code" placeholder="000000" maxLength={6}
          value={codigo} onChange={(e) => setCodigo(e.target.value.replace(/\D/g, "").slice(0, 6))} aria-label="Código del parche" data-jg-campo-codigo />
        <button type="submit" className="jg-boton jg-boton--teal jg-boton--ancho" disabled={codigo.length !== 6 || ocupado}>Entrar al parche</button>
        {error && <p role="alert" className="jg-nota" style={{ color: "#FFB4A2" }}>{error}</p>}
      </form>
    </div>
  );
}
