import { useContext } from "react";
import { ArrowRight, Target, Clock } from "lucide-react";
import { variablesDeTono, TONOS } from "../shared/TarjetaTema.jsx";
import { FAE } from "../../theme.js";
import { NavigationContext } from "../../navigation.js";
import { AuthContext } from "../../auth/AuthProvider.jsx";
import Entrada from "../shared/Entrada.jsx";

/*
 * La entrada al Caso del Día desde la portada (pedido de Mateo, 3-dic-2026):
 * una franja gorda, «HOY», con una sola acción. Sin sesión no pinta nada.
 */
export default function BannerCasoDia({ orden = 2 }) {
  const nav = useContext(NavigationContext);
  const auth = useContext(AuthContext);
  if (!auth?.session) return null;
  const variante = typeof location !== "undefined" ? new URLSearchParams(location.search).get("caso") : null;
  if (variante === "A") return <VarianteA orden={orden} ir={() => nav?.irA?.("jugar")} />;
  if (variante === "B") return null;
  if (variante === "C") return <VarianteC orden={orden} ir={() => nav?.irA?.("jugar")} />;
  return (
    <Entrada orden={orden} modo="sube">
      <style>{`
.fae-hoy { all: unset; box-sizing: border-box; cursor: pointer; width: 100%; max-width: 760px; display: flex; align-items: center; gap: 14px;
  padding: 14px 16px 14px 18px; border-radius: 22px; color: #2A1A00;
  background: linear-gradient(120deg, #FFE08A, #E9B949 60%, #E9A23B); box-shadow: 0 5px 0 #A9791C, 0 18px 30px -16px rgba(233,185,73,.7);
  transition: transform .14s ease, box-shadow .14s ease; }
.fae-hoy:hover { transform: translateY(-2px); }
.fae-hoy:active { transform: translateY(4px); box-shadow: 0 1px 0 #A9791C; }
.fae-hoy:focus-visible { outline: 3px solid #9FB4FF; outline-offset: 3px; }
.fae-hoy-hoy { font-family: Sora, sans-serif; font-weight: 800; font-size: clamp(26px, 7vw, 34px); letter-spacing: -0.04em; line-height: 1; text-transform: uppercase; }
.fae-hoy-t { flex: 1; min-width: 0; font-family: Sora, sans-serif; }
.fae-hoy-t b { display: block; font-size: 15px; font-weight: 800; }
.fae-hoy-t span { display: block; font-family: Inter, sans-serif; font-size: 12.5px; font-weight: 600; opacity: .78; }
.fae-hoy-ir { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 14px; background: ${FAE.bg}; color: #FFE08A; flex-shrink: 0; }
@media (prefers-reduced-motion: reduce) { .fae-hoy { transition: none; } }
`}</style>
      <button type="button" className="fae-hoy" onClick={() => nav?.irA?.("jugar")} data-banner-caso-dia>
        <span className="fae-hoy-hoy">Hoy</span>
        <span className="fae-hoy-t">
          <b>Caso del Día</b>
          <span>3 decisiones, 1 intento. Compite con tu parche.</span>
        </span>
        <span className="fae-hoy-ir" aria-hidden="true"><ArrowRight size={20} /></span>
      </button>
    </Entrada>
  );
}

/* MAQUETA A — tarjeta de vidrio, hermana de las materias. */
function VarianteA({ orden, ir }) {
  return (
    <Entrada orden={orden} modo="sube" style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <style>{`
.fae-caso-a { all: unset; box-sizing: border-box; cursor: pointer; width: 100%; max-width: 460px; display: flex; align-items: center; gap: 16px;
  padding: 16px 18px; border-radius: 24px; border: 1px solid; }
.fae-caso-a .fae-tema__pastilla { width: 52px; height: 52px; border-radius: 16px; }
.fae-caso-a-t { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.fae-caso-a-rot { display: inline-flex; align-items: center; gap: 8px; font-family: Sora, sans-serif; font-weight: 700; font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--tono-claro); }
.fae-caso-a-hoy { display: inline-flex; align-items: center; gap: 6px; padding: 3px 9px; border-radius: 999px; background: rgba(var(--tono-rgb), .16); border: 1px solid rgba(var(--tono-rgb), .5); letter-spacing: .12em; }
.fae-caso-a-hoy i { width: 6px; height: 6px; border-radius: 50%; background: var(--tono-claro); box-shadow: 0 0 0 3px rgba(var(--tono-rgb), .25); }
.fae-caso-a-rot small { font: inherit; font-weight: 600; letter-spacing: .02em; text-transform: none; color: #A8B6C8; display: inline-flex; align-items: center; gap: 4px; }
.fae-caso-a b { font-family: Sora, sans-serif; font-weight: 800; font-size: clamp(19px, 4.6vw, 24px); letter-spacing: -0.02em; color: #F8F9FA; line-height: 1.15; }
.fae-caso-a-sub { font-family: Inter, sans-serif; font-size: 13.5px; color: #A8B6C8; line-height: 1.35; }
.fae-caso-a:focus-visible { outline: 3px solid #9FB4FF; outline-offset: 3px; }
@media (min-width: 640px) { .fae-caso-a { max-width: 760px; } }
@media (min-width: 980px) { .fae-caso-a { max-width: 1060px; } }
@media (max-width: 420px) { .fae-caso-a { gap: 12px; padding: 14px; } .fae-caso-a .fae-tema__pastilla { width: 46px; height: 46px; } .fae-caso-a-rot small { display: none; } }
`}</style>
      <button type="button" className="fae-card fae-tema fae-caso-a" onClick={ir} data-banner-caso-dia style={variablesDeTono(TONOS.violeta)}>
        <span className="fae-tema__brillo" aria-hidden="true" />
        <span className="fae-tema__linea" aria-hidden="true" />
        <span className="fae-tema__marca-agua" aria-hidden="true" style={{ right: 60, bottom: -40 }}><Target size={130} strokeWidth={1.4} /></span>
        <span className="fae-tema__destello" aria-hidden="true" />
        <span className="fae-tema__pastilla" aria-hidden="true"><span className="fae-tema__pastilla-anillo" /><Target size={28} color="#fff" strokeWidth={2.2} /></span>
        <span className="fae-caso-a-t">
          <span className="fae-caso-a-rot"><span className="fae-caso-a-hoy"><i />Hoy</span><small><Clock size={12} /> Cierra en 5 h</small></span>
          <b>Caso del Día</b>
          <span className="fae-caso-a-sub">3 decisiones, 1 intento. Compite con tu parche.</span>
        </span>
        <span className="fae-tema__flecha" aria-hidden="true"><ArrowRight size={20} /></span>
      </button>
    </Entrada>
  );
}

/* MAQUETA C — franja fina y discreta, del ancho de Amigos. */
function VarianteC({ orden, ir }) {
  return (
    <Entrada orden={orden} modo="sube" style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <style>{`
.fae-caso-c { all: unset; box-sizing: border-box; cursor: pointer; width: 100%; max-width: 760px; display: flex; align-items: center; gap: 12px; min-height: 56px;
  padding: 8px 8px 8px 16px; border-radius: 999px; background: rgba(248,249,250,.045); border: 1px solid rgba(248,249,250,.12);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.05); transition: background .2s ease, border-color .2s ease; }
.fae-caso-c:hover { background: rgba(248,249,250,.08); border-color: rgba(233,196,106,.55); }
.fae-caso-c:focus-visible { outline: 3px solid #9FB4FF; outline-offset: 3px; }
.fae-caso-c-hoy { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; font-family: Sora, sans-serif; font-weight: 800; font-size: 11.5px; letter-spacing: .14em; color: #F1D894; }
.fae-caso-c-hoy i { width: 7px; height: 7px; border-radius: 50%; background: #E9C46A; box-shadow: 0 0 0 3px rgba(233,196,106,.22); }
.fae-caso-c-t { flex: 1; min-width: 0; font-family: Inter, sans-serif; font-size: 13.5px; color: #A8B6C8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fae-caso-c-t b { font-family: Sora, sans-serif; font-weight: 700; font-size: 15px; color: #F8F9FA; margin-right: 8px; }
.fae-caso-c-ir { flex-shrink: 0; display: inline-flex; align-items: center; gap: 6px; height: 40px; padding: 0 16px; border-radius: 999px; background: #E9C46A; color: #2A1A00; font-family: Sora, sans-serif; font-weight: 700; font-size: 14px; }
@media (max-width: 480px) { .fae-caso-c-t span { display: none; } }
`}</style>
      <button type="button" className="fae-caso-c" onClick={ir} data-banner-caso-dia>
        <span className="fae-caso-c-hoy"><i />HOY</span>
        <span className="fae-caso-c-t"><b>Caso del Día</b><span>3 decisiones, 1 intento</span></span>
        <span className="fae-caso-c-ir">Jugar <ArrowRight size={16} aria-hidden="true" /></span>
      </button>
    </Entrada>
  );
}
