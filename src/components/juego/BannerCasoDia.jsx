import { useContext } from "react";
import { ArrowRight } from "lucide-react";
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
