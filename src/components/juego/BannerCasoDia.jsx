import { useContext } from "react";
import { ArrowRight, Clock, Target } from "lucide-react";
import { NavigationContext } from "../../navigation.js";
import { AuthContext } from "../../auth/AuthProvider.jsx";
import Entrada from "../shared/Entrada.jsx";
import { TONOS, variablesDeTono } from "../shared/TarjetaTema.jsx";
import { hoyBogota } from "../../juego/datos.js";
import { useFalta } from "./piezas-juego.jsx";

/*
 * La entrada al Caso del Día desde la portada (pedido de Mateo, 3-dic-2026).
 *
 * Rediseño del mismo día (Magno, dirección A elegida por Mateo): la franja
 * amarilla desentonaba con Amigos y con las materias. Ahora es una tarjeta de
 * vidrio hermana de las materias (.fae-card.fae-tema: brillo, filo de luz,
 * marca de agua, pastilla y flecha en círculo) con su propio tono, violeta,
 * que ninguna materia usa. Mide lo mismo que la cuadrícula de materias
 * (460 / 760 / 1060 px, ver .fae-materias en home.css). Sin sesión no pinta nada.
 */

/* Medianoche de Bogotá (UTC-5 todo el año): cuando cierra el caso de hoy. */
export function cierreDeHoy(ahora = new Date()) {
  const [a, m, d] = hoyBogota(ahora).split("-").map(Number);
  return new Date(Date.UTC(a, m - 1, d + 1, 5)).toISOString();
}

export default function BannerCasoDia({ orden = 2 }) {
  const nav = useContext(NavigationContext);
  const auth = useContext(AuthContext);
  /* En la tarjeta basta la hora redonda: «4 h»; en la última hora, los minutos. */
  const falta = useFalta(cierreDeHoy())?.replace(/^(\d+ h) \d+ min$/, "$1");
  if (!auth?.session) return null;
  const ir = () => nav?.irA?.("jugar");
  return (
    <Entrada orden={orden} modo="sube" style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <style>{`
.fae-caso-a { all: unset; box-sizing: border-box; cursor: pointer; width: 100%; max-width: 460px; display: flex; align-items: center; gap: 16px;
  padding: 16px 18px; border-radius: 24px; border: 1px solid; }
.fae-caso-a .fae-tema__pastilla { width: 52px; height: 52px; border-radius: 16px; }
.fae-caso-a-t { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.fae-caso-a-rot { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-family: Sora, sans-serif; font-weight: 700; font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--tono-claro); }
.fae-caso-a-hoy { display: inline-flex; align-items: center; gap: 6px; padding: 3px 9px; border-radius: 999px; background: rgba(var(--tono-rgb), .16); border: 1px solid rgba(var(--tono-rgb), .5); letter-spacing: .12em; }
.fae-caso-a-hoy i { width: 6px; height: 6px; border-radius: 50%; background: var(--tono-claro); box-shadow: 0 0 0 3px rgba(var(--tono-rgb), .25); }
.fae-caso-a-rot small { font: inherit; font-weight: 600; letter-spacing: .02em; text-transform: none; color: #A8B6C8; display: inline-flex; align-items: center; gap: 4px; }
.fae-caso-a b { font-family: Sora, sans-serif; font-weight: 800; font-size: clamp(19px, 4.6vw, 24px); letter-spacing: -0.02em; color: #F8F9FA; line-height: 1.15; }
.fae-caso-a-sub { font-family: Inter, sans-serif; font-size: 13.5px; color: #A8B6C8; line-height: 1.35; }
.fae-caso-a:focus-visible { outline: 3px solid #9FB4FF; outline-offset: 3px; }
@media (min-width: 640px) { .fae-caso-a { max-width: 760px; } }
@media (min-width: 980px) { .fae-caso-a { max-width: 1060px; } }
@media (max-width: 420px) { .fae-caso-a { gap: 12px; padding: 14px; } .fae-caso-a .fae-tema__pastilla { width: 46px; height: 46px; } }
.fae-caso-a-rot small { white-space: nowrap; }
`}</style>
      <button type="button" className="fae-card fae-tema fae-caso-a" onClick={ir} data-banner-caso-dia style={variablesDeTono(TONOS.violeta)}>
        <span className="fae-tema__brillo" aria-hidden="true" />
        <span className="fae-tema__linea" aria-hidden="true" />
        <span className="fae-tema__marca-agua" aria-hidden="true" style={{ right: 60, bottom: -40 }}><Target size={130} strokeWidth={1.4} aria-hidden="true" focusable="false" /></span>
        <span className="fae-tema__destello" aria-hidden="true" />
        <span className="fae-tema__pastilla" aria-hidden="true"><span className="fae-tema__pastilla-anillo" /><Target size={28} color="#fff" strokeWidth={2.2} aria-hidden="true" focusable="false" /></span>
        <span className="fae-caso-a-t">
          <span className="fae-caso-a-rot"><span className="fae-caso-a-hoy"><i />Hoy</span>{falta && <small><Clock size={12} aria-hidden="true" /> Cierra en {falta}</small>}</span>
          <b>Caso del Día</b>
          <span className="fae-caso-a-sub">3 decisiones, 1 intento. Compite con tu parche.</span>
        </span>
        <span className="fae-tema__flecha" aria-hidden="true"><ArrowRight size={20} aria-hidden="true" focusable="false" /></span>
      </button>
    </Entrada>
  );
}
