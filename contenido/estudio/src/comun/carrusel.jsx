/*
 * Plantilla de carrusel «Salva tu final» (Nino, 29-nov; plan de crecimiento aprobado por Mateo).
 * 1080×1350, una lámina por cuadro: el cuadro i es la lámina i. Cada carrusel es solo datos,
 * src/carruseles/<id>.json:
 *   { serie, host, laminas: [ {tipo:"portada", grande, chico}, {tipo:"idea", titulo, texto, ejemplo?, icono?}, …, {tipo:"cierre", grande, texto} ] }
 * Mismo estilo que la plantilla «Explica»: color de la serie, tinta, crema y mango.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mascota, Sombra, TINTA, CREMA, MANGO, ESTILO, usePrecarga } from "./base.jsx";
import { SERIES, Icono, Grande, Tarjeta, txtT } from "./explica.jsx";
import { Logo, ARTE_MARCA } from "./marca.jsx";

const W = 1080, H = 1350;

function Fondo({ ser, etiqueta, k, n }) {
  return (
    <AbsoluteFill style={{ background: ser.fondo }}>
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${ser.tinte} 7px, transparent 8px)`, backgroundSize: "70px 70px", opacity: 0.55 }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 38%, rgba(255,255,255,.18), transparent 62%)" }} />
      <div style={{ position: "absolute", top: 56, left: 60, background: TINTA, color: ser.oscuro ? MANGO : ser.acento, fontFamily: "Sora", fontWeight: 800, fontSize: 32, letterSpacing: "0.06em", padding: "10px 26px 13px", borderRadius: 999, transform: "rotate(-2deg)", boxShadow: "0 7px 0 rgba(0,0,0,.25)" }}>{etiqueta}</div>
      <div style={{ position: "absolute", top: 58, right: 60, ...txtT(34, 800, ser.oscuro ? TINTA : CREMA), opacity: 0.9 }}>{k + 1}/{n}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, bottom: 0, background: ser.tinte }} />
    </AbsoluteFill>
  );
}

function Portada({ l, ser, host }) {
  return (
    <>
      <div style={{ position: "absolute", left: 60, width: 960, top: 190, height: 620, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
        <Grande tam={l.tam || 120} color="#fff">{l.grande.split(" ").map((w, i) => <span key={i} style={{ color: (l.resalta || []).includes(i) ? ser.acento : "#fff" }}>{w} </span>)}</Grande>
        {l.chico && <div style={{ ...txtT(50, 800, ser.oscuro ? TINTA : CREMA), textAlign: "center" }}>{l.chico}</div>}
      </div>
      <Sombra x={330} y={1190} w={260} />
      <Mascota esp={host} x={330} y={1190} alto={380} t={0.4} semilla={2} cara="feliz" />
      <div style={{ position: "absolute", right: 70, top: 1010, display: "flex", alignItems: "center", gap: 18, background: MANGO, border: `7px solid ${TINTA}`, borderRadius: 999, padding: "16px 34px 20px", boxShadow: "0 10px 0 rgba(0,0,0,.25)", transform: "rotate(-3deg)" }}>
        <span style={txtT(46, 800)}>Desliza</span>
        <svg width="64" height="40" viewBox="0 0 64 40"><path d="M4 20 H54 M38 6 L56 20 L38 34" stroke={TINTA} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </div>
    </>
  );
}

function Idea({ l, k, ser, host }) {
  return (
    <>
      <div style={{ position: "absolute", left: 60, width: 960, top: 175, height: 780, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          {l.icono && <div style={{ background: CREMA, border: `7px solid ${TINTA}`, borderRadius: "50%", padding: 18, boxShadow: "0 9px 0 rgba(0,0,0,.25)" }}><Icono nombre={l.icono} tam={110} color={ser.acento === MANGO ? MANGO : ser.acento} /></div>}
          <Grande tam={l.tamTitulo || (l.titulo.length > 22 ? 74 : 92)} color="#fff" estilo={{ textAlign: "left", maxWidth: l.icono ? 760 : 940 }}>{l.titulo}</Grande>
        </div>
        <Tarjeta ancho={940}>
          <div style={{ ...txtT(l.texto.length > 150 ? 48 : 54, 700), textAlign: "left" }}>{l.texto}</div>
        </Tarjeta>
        {l.ejemplo && (
          <Tarjeta ancho={940} fondo={MANGO} giro={-1.5}>
            <div style={{ ...txtT(34, 800), opacity: 0.75, marginBottom: 8, letterSpacing: "0.05em" }}>{l.rotulo || "EJEMPLO"}</div>
            <div style={{ ...txtT(l.ejemplo.length > 110 ? 44 : 48, 700), textAlign: "left", whiteSpace: "pre-line" }}>{l.ejemplo}</div>
          </Tarjeta>
        )}
      </div>
      <Sombra x={920} y={1190} w={180} />
      <Mascota esp={host} x={920} y={1190} alto={215} t={0.4 + k} semilla={k} espejo />
    </>
  );
}

function Cierre({ l, ser, host }) {
  return (
    <>
      <Logo p={1} x={540} y={150} />
      <div style={{ position: "absolute", left: 60, width: 960, top: 420, height: 420, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
        <Grande tam={l.tam || 104} color={ser.acento}>{l.grande}</Grande>
        {l.texto && <div style={{ ...txtT(50, 800, ser.oscuro ? TINTA : CREMA), textAlign: "center" }}>{l.texto}</div>}
      </div>
      <Sombra x={540} y={1190} w={280} />
      <Mascota esp={host} x={540} y={1190} alto={330} t={0.8} semilla={4} cara="feliz" />
    </>
  );
}

const TIPOS = { portada: Portada, idea: Idea, cierre: Cierre };

export function hazCarrusel(spec) {
  const ser = SERIES[spec.serie] || SERIES.contabilidad;
  const n = spec.laminas.length;
  const host = spec.host || "zorro-corbata";
  function Carrusel() {
    usePrecarga(ARTE_MARCA);
    const k = Math.min(n - 1, useCurrentFrame());
    const l = spec.laminas[k];
    const C = TIPOS[l.tipo] || Idea;
    return (
      <AbsoluteFill style={{ width: W, height: H, overflow: "hidden" }}>
        <style>{ESTILO}</style>
        <Fondo ser={ser} etiqueta={spec.etiqueta || "SALVA TU FINAL"} k={k} n={n} />
        <C l={l} k={k} ser={ser} host={host} />
      </AbsoluteFill>
    );
  }
  return { Carrusel, n };
}
