import { useMemo, useState, useEffect } from "react";
import { ArrowRight, Check, Flag, Gamepad2, Users, Shuffle, Flame, ChevronRight } from "lucide-react";
import { FAE } from "../theme.js";
import MeshGradientBackground from "../components/backgrounds/MeshGradientBackground.jsx";
import BackgroundVeil from "../components/shared/BackgroundVeil.jsx";
import Logo from "../components/Logo.jsx";
import Mascota from "../components/Mascota.jsx";
import AvatarEstudiante from "../components/avatar/AvatarEstudiante.jsx";
import Entrada, { EstiloEntrada } from "../components/shared/Entrada.jsx";
import BotonOpinion from "../components/opinion/BotonOpinion.jsx";
import Footer from "../components/shared/Footer.jsx";
import RespaldoPlanck from "../components/RespaldoPlanck.jsx";
import PorQueFunciona from "../components/PorQueFunciona.jsx";
import BannerCasoDia from "../components/juego/BannerCasoDia.jsx";
import { TONOS, variablesDeTono } from "../components/shared/TarjetaTema.jsx";
import { perfilDeTarjeta } from "../components/social/amigos-comun.jsx";
import { useAuthOpcional } from "../auth/AuthProvider.jsx";
import { useAmigosInicio } from "../social/useAmigosInicio.js";
import { supabase } from "../lib/supabase.js";
import { rachaVigente } from "../fp/racha.js";
import { MATERIAS_PORTADA, caminoDe, materiaInicial, fraseDeMascota } from "./camino.js";
import { elegirPortada } from "./bandera.js";
import { CSS_PORTADA_NUEVA } from "./estilo.js";

/*
 * LA PORTADA NUEVA (prueba, Erwin, 3-dic-2026). Borrador de Design: «mezclar
 * 1b y 1d con el dato de 1e».
 *   Arriba: la mascota dice el siguiente paso en una frase, con un botón (1d).
 *   Centro: el camino de la materia, tema por tema, y «Jugar en sala» (1b).
 *   Materias: fichas en el teléfono, barra lateral en el computador.
 *   Prueba: un número grande con una gráfica mínima; al tocarla baja a la
 *           gráfica completa que ya existía (PorQueFunciona) (1e).
 * Los colores NO son los del borrador: son los de la plataforma (navy, el
 * fondo en malla, el cristal de las tarjetas y el tono de cada materia).
 * Solo se ve con ?portada=nueva (bandera.js).
 */

const CLAVE_MATERIA = "aprendefae-portada-materia";
const REPASO_DE = {
  macroeconomia: "repaso-diario-macro",
  "gestion-proyectos": "repaso-diario-gestion-proyectos",
  logistica: "repaso-diario-logistica",
};
/* El dato de 1e: las cifras reales del estudio de PorQueFunciona (nota sobre 5). */
const DATO = [
  { nota: 2.41, t: "Nunca entró" },
  { nota: 2.71, t: "Abandonó" },
  { nota: 2.8, t: "Uso ligero" },
  { nota: 3.46, t: "40+ actividades", clave: true },
];
const fmt = (n) => n.toFixed(2).replace(".", ",");

function leer(clave) { try { return localStorage.getItem(clave); } catch { return null; } }
function guardar(clave, v) { try { localStorage.setItem(clave, v); } catch { /* */ } }

export default function PortadaNueva({ onIr, onQueEs }) {
  const auth = useAuthOpcional();
  const perfil = auth?.perfil ?? null;
  const conSesion = Boolean(auth?.session);
  const { hechas, listas } = useHechas(conSesion);
  /*
   * La portada no se pinta hasta tener la sesión, el perfil y lo hecho: si no,
   * salía un instante con «¡Hola! Empecemos…» y saltaba a «¿Terminamos…?»
   * (verificador, 4.ª revisión). Con un tope de 2,5 s por si la red no responde.
   */
  const [tope, setTope] = useState(false);
  useEffect(() => { const t = setTimeout(() => setTope(true), 2500); return () => clearTimeout(t); }, []);
  const listo = tope || (!auth?.cargando && (!conSesion || (listas && Boolean(perfil))));
  const { amigos, total: totalAmigos } = useAmigosInicio(conSesion);

  /* Cuántas actividades lleva en cada materia: decide con cuál abre si no eligió ninguna. */
  const porMateria = useMemo(() => Object.fromEntries(MATERIAS_PORTADA.map((m) => {
    const c = caminoDe(m.id, hechas);
    return [m.id, { size: c.temas.reduce((s, t) => s + t.aprender.hechas + t.hacer.hechas, 0) }];
  })), [hechas]);

  const [materia, setMateria] = useState(() => materiaInicial({}, leer(CLAVE_MATERIA)));
  useEffect(() => {
    if (!leer(CLAVE_MATERIA)) setMateria(materiaInicial(porMateria));
  }, [porMateria]);

  const camino = useMemo(() => caminoDe(materia, hechas), [materia, hechas]);
  /* «Otro tema» guarda su salto POR materia: así, al cambiar de materia, el
     primer pintado ya es el de la nueva (antes salía un cuadro con la frase vieja). */
  const [saltoDe, setSaltoDe] = useState({});
  const salto = saltoDe[materia] ?? 0;
  const pendientes = camino.temas.filter((t) => t.estado !== "hecho");
  const sugerido = pendientes.length ? pendientes[salto % pendientes.length] : null;
  const { frase, boton } = fraseDeMascota(camino, sugerido, conSesion);
  const tono = MATERIAS_PORTADA.find((m) => m.id === materia)?.tono ?? "durazno";
  const racha = rachaVigente(perfil);
  const iSugerido = sugerido ? camino.temas.findIndex((t) => t.id === sugerido.id) : -1;

  const cambiarMateria = (id) => { setMateria(id); guardar(CLAVE_MATERIA, id); };
  const irAlSugerido = () => onIr(sugerido ? sugerido.id : REPASO_DE[materia] ?? materia);

  return (
    <div className="pn" style={{ background: FAE.bg, color: FAE.text }}>
      <style>{CSS_PORTADA_NUEVA}</style>
      <MeshGradientBackground />
      <BackgroundVeil />
      <EstiloEntrada />

      <div className="pn-marco">
        <Entrada orden={0} modo="baja" className="pn-logo">
          <Logo variant="full" size={30} theme="dark" />
        </Entrada>

        {!listo ? <div className="pn-espera" aria-busy="true" /> : <>
        <div className="pn-rejilla" style={variablesDeTono(TONOS[tono])}>
          {/* ── MATERIAS: fichas (teléfono) / barra lateral (computador) ── */}
          <Entrada orden={1} modo="sube" className="pn-materias" role="navigation" aria-label="Tus materias">
            <p className="pn-ceja pn-solo-pc">Materias</p>
            <div className="pn-fichas" role="tablist">
              {MATERIAS_PORTADA.map((m) => {
                const c = caminoDe(m.id, hechas);
                const activa = m.id === materia;
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    aria-selected={activa}
                    className="pn-ficha"
                    data-activa={activa ? "" : undefined}
                    style={variablesDeTono(TONOS[m.tono])}
                    onClick={() => cambiarMateria(m.id)}
                  >
                    <span className="pn-ficha-punto" aria-hidden="true" />
                    <span className="pn-ficha-nombre">{m.corto}</span>
                    <span className="pn-ficha-cuenta pn-solo-pc">{c.hechos}/{c.total}</span>
                  </button>
                );
              })}
            </div>
            {conSesion && perfil?.points != null && (
              <p className="pn-fp pn-solo-pc">{Number(perfil.points).toLocaleString("es-CO")} FP</p>
            )}
          </Entrada>

          {/* ── ARRIBA: la mascota dice el siguiente paso (1d) ── */}
          <Entrada orden={1} modo="sube" className="pn-saludo">
            <div className="pn-mascota">
              <span className="pn-mascota-luz" aria-hidden="true" />
              <Mascota
                key={perfil?.mascota_especie ?? "zorro"}
                perfil={perfil?.mascota_especie ? perfil : null}
                especie={perfil?.mascota_especie ? undefined : "zorro"}
                tamano={150}
                encuadre="cuerpo"
                animo="feliz"
                titulo={perfil?.mascota_nombre ? `Tu mascota: ${perfil.mascota_nombre}` : "Tu mascota"}
              />
            </div>
            <div className="pn-saludo-texto">
              <p className="pn-globo" aria-live="polite" key={frase}>{frase}</p>
              <div className="pn-botones">
                {boton && (
                  <button type="button" className="pn-boton-vamos" onClick={irAlSugerido}>
                    {boton} <ArrowRight size={18} strokeWidth={2.6} aria-hidden="true" />
                  </button>
                )}
                {pendientes.length > 1 && (
                  <button type="button" className="pn-boton-cristal" onClick={() => setSaltoDe((d) => ({ ...d, [materia]: (d[materia] ?? 0) + 1 }))}>
                    <Shuffle size={16} aria-hidden="true" /> Otro tema
                  </button>
                )}
              </div>
              {conSesion && (
                <div className="pn-racha" aria-label={`${racha} ${racha === 1 ? "día" : "días"} seguidos estudiando`}>
                  <span className="pn-racha-puntos" aria-hidden="true">
                    {Array.from({ length: 7 }, (_, i) => (
                      <i key={i} data-lleno={i < Math.min(racha, 7) ? "" : undefined} />
                    ))}
                  </span>
                  <span className="pn-racha-texto">
                    {racha > 0 ? <><Flame size={14} aria-hidden="true" /> {racha} {racha === 1 ? "día" : "días"} seguidos</> : "Hoy empieza tu racha"}
                  </span>
                </div>
              )}
            </div>
          </Entrada>

          {/* ── CENTRO: el camino de la materia (1b) ── */}
          <Entrada orden={2} modo="crece" className="pn-camino">
            <div className="pn-camino-cambia" key={materia}>
            <div className="pn-camino-cab">
              <div>
                <p className="pn-ceja">Tu camino</p>
                <h1 className="pn-titulo">{camino.nombre}</h1>
                <p className="pn-sub">
                  {camino.total === 0
                    ? "En construcción"
                    : camino.terminada
                      ? `Completaste los ${camino.total} temas`
                      : `Vas en el tema ${(camino.actual ?? 0) + 1} de ${camino.total}`}
                </p>
              </div>
              <span className="pn-avance" aria-hidden="true">
                <span style={{ width: `${camino.total ? (camino.hechos / camino.total) * 100 : 0}%` }} />
              </span>
            </div>

            <ol className="pn-ruta" data-n={camino.temas.length + 1}>
              {camino.temas.map((t, i) => (
                <li key={t.id} className="pn-paso" data-estado={t.estado} data-sugerido={i === iSugerido ? "" : undefined}>
                  <button type="button" className="pn-nodo-boton" onClick={() => onIr(t.id)} aria-label={`${t.titulo}${t.estado === "hecho" ? ", completado" : ""}`}>
                    <span className="pn-nodo" aria-hidden="true">
                      {t.estado === "hecho" ? <Check size={16} strokeWidth={3} /> : i + 1}
                    </span>
                    <span className="pn-paso-nombre">{t.titulo}</span>
                  </button>
                  {i === iSugerido && <TarjetaSigue tema={t} onIr={onIr} clase="pn-solo-movil" />}
                </li>
              ))}
              <li className="pn-paso pn-meta" data-estado={camino.terminada ? "hecho" : "pendiente"}>
                <span className="pn-nodo-boton pn-nodo-boton--quieto">
                  <span className="pn-nodo pn-nodo--meta" aria-hidden="true"><Flag size={14} strokeWidth={2.6} /></span>
                  <span className="pn-paso-nombre">Materia completa</span>
                </span>
              </li>
            </ol>
            {sugerido && <TarjetaSigue tema={sugerido} onIr={onIr} clase="pn-solo-pc" />}
            </div>
          </Entrada>

          {/* ── A UN LADO: compañía y la prueba (1b + 1e) ── */}
          <div className="pn-lado">
            {/* El Caso del Día (hilo de Play Us, #833): la misma franja de la portada actual. */}
            <BannerCasoDia orden={3} />
            <Entrada orden={3} modo="sube" className="pn-tarjeta pn-social">
              <p className="pn-ceja">En compañía</p>
              {conSesion && amigos.length > 0 ? (
                <div className="pn-amigos">
                  <span className="pn-amigos-caras" aria-hidden="true">
                    {amigos.slice(0, 3).map((a) => (
                      <span key={a.user_id ?? a.apodo} className="pn-cara">
                        <AvatarEstudiante perfil={perfilDeTarjeta(a)} tamano={40} encuadre="busto" />
                      </span>
                    ))}
                  </span>
                  <span className="pn-amigos-texto">
                    {amigos.slice(0, 2).map((a) => a.apodo).join(", ")}
                    {totalAmigos > 2 ? ` y ${totalAmigos - 2} más` : ""} {totalAmigos === 1 ? "estudia" : "estudian"} contigo
                  </span>
                </div>
              ) : (
                <p className="pn-social-texto">Reta a tus amigos con casos de tus materias. Gana quien acierte más rápido.</p>
              )}
              <div className="pn-social-botones">
                <button type="button" className="pn-boton-sala" onClick={() => onIr("salas")}>
                  <Gamepad2 size={18} aria-hidden="true" /> Jugar en sala
                </button>
                <button type="button" className="pn-boton-cristal" onClick={() => onIr("amigos")}>
                  <Users size={16} aria-hidden="true" /> Amigos{conSesion && totalAmigos ? ` (${totalAmigos})` : ""}
                </button>
              </div>
            </Entrada>

            <Entrada orden={4} modo="sube" className="pn-tarjeta-boton-envoltura">
              <button
                type="button"
                className="pn-tarjeta pn-dato"
                onClick={() => document.querySelector(".pqf")?.scrollIntoView({ behavior: "smooth", block: "start" })}
                aria-label="La prueba: 3,46 de nota promedio con 40 o más actividades, frente a 2,41 sin entrar. Ver la gráfica completa"
              >
                <p className="pn-ceja">La prueba</p>
                <div className="pn-dato-fila">
                  <div>
                    <b className="pn-dato-cifra">{fmt(3.46)}</b>
                    <p className="pn-dato-texto">de nota promedio con 40+ actividades. Sin entrar: {fmt(2.41)}.</p>
                  </div>
                  <span className="pn-barras" aria-hidden="true">
                    {DATO.map((d) => (
                      <i key={d.t} data-clave={d.clave ? "" : undefined} style={{ height: `${Math.round(((d.nota - 2) / 1.5) * 100)}%` }} />
                    ))}
                  </span>
                </div>
                <span className="pn-dato-ver">Ver la gráfica <ChevronRight size={14} aria-hidden="true" /></span>
              </button>
            </Entrada>
          </div>
        </div>

        <Entrada orden={5} modo="pie" className="pn-pie">
          <BotonOpinion origen="inicio" />
          <Footer onQueEs={onQueEs} />
          <RespaldoPlanck theme="dark" />
          <button type="button" className="pn-volver" onClick={() => elegirPortada("actual")}>
            Estás viendo el diseño nuevo (prueba) · Volver a la portada actual
          </button>
        </Entrada>

        <PorQueFunciona />
        </>}
      </div>
    </div>
  );
}

/* Lo hecho por el estudiante (actividades_hechas, la misma lectura del camino), con «ya llegó». */
function useHechas(conSesion) {
  const [estado, setEstado] = useState({ hechas: new Set(), listas: false });
  useEffect(() => {
    if (!conSesion || !supabase) { setEstado({ hechas: new Set(), listas: true }); return undefined; }
    let vivo = true;
    supabase.rpc("actividades_hechas").then(({ data, error }) => {
      if (!vivo) return;
      if (error) console.error("[aprendeFAE] No se pudo leer lo ya completado:", error.message);
      setEstado({ hechas: new Set((data ?? []).map((f) => f.activity_id)), listas: true });
    });
    return () => { vivo = false; };
  }, [conSesion]);
  return estado;
}

/* La tarjeta «Sigue aquí» del tema sugerido: en el teléfono va bajo su nodo; en el computador, bajo la fila. */
function TarjetaSigue({ tema, onIr, clase }) {
  return (
    <div className={`pn-sigue ${clase}`}>
      <div className="pn-sigue-texto">
        <p className="pn-ceja pn-ceja--tono">{tema.empezado ? "Sigue aquí" : "Empieza aquí"}</p>
        <p className="pn-sigue-titulo">{tema.titulo}</p>
        <p className="pn-sigue-cuenta">
          {tema.aprender.total > 0 && <span>Aprender {tema.aprender.hechas}/{tema.aprender.total}</span>}
          {tema.hacer.total > 0 && <span>Retos {tema.hacer.hechas}/{tema.hacer.total}</span>}
        </p>
      </div>
      <button type="button" className="pn-boton-continuar" onClick={() => onIr(tema.id)}>
        {tema.empezado ? "Continuar" : "Empezar"} <ArrowRight size={16} strokeWidth={2.6} aria-hidden="true" />
      </button>
    </div>
  );
}
