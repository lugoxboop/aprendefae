/*
 * tecnica-feynman · «La técnica Feynman» (3-dic-2026). Voz: Juan.
 * Formato «problema → pasos simples → ¡Felicidades, has usado X! → por qué funciona» (Mateo, 2-dic).
 * Estilo «pizarra»: tablero verde con marco de madera, tiza escrita a mano (Caveat) que aparece
 * trazo a trazo, borrador y polvo de tiza. Principios de animaciones.md: la tiza escribe con ritmo
 * (snappy timing), el hueco se marca con anticipación y temblor, el texto largo se aplasta y se
 * encoge al resumirse (squash), los pasos se tachan de uno en uno (staging), barras con overshoot.
 * Fuentes: Nestojko, Bui, Kornell y Bjork (2014); Dunlosky et al. (2013).
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mascota, TINTA, MANGO } from "../../comun/base.jsx";
import { Reel } from "../../comun/Reel.jsx";
import { crearTiempo, clamp01, lerp, sale, rampa, rebote, pulso, FPS } from "../../comun/tiempo.js";
import { Logo, CORAL, VERDE, ARTE_MARCA } from "../../comun/marca.jsx";
import { Acabado, SombraPro, Polvo, Texto3D, Destello, MusicaPro, azar, estira, anticipa, sigue, entraSale } from "../../comun/pro.jsx";
import { Etiqueta, Confeti, Felicidades, ORO, ORO_O } from "../../comun/diorama.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.2, 0.2, 0.25, 0.2, 0.3, 0.3, 0.3], cola: 1.8, recorta: true, ritmo: 1.1 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro";
const TIZA = "#F4F1E6", TIZA_A = "#FFE27A", TIZA_R = "#FF8A80", TIZA_V = "#9BE7B0";

/* el salón: pared, pizarra con marco de madera y repisa de tizas */
function Salon({ t, children, tablero = [70, 230, 940, 900] }) {
  const [x, y, w, h] = tablero;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(#E9DCC3, #CDB993)" }}>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,.025) 0 4px, transparent 4px 60px)" }} />
      <div style={{ position: "absolute", left: x - 26, top: y - 26, width: w + 52, height: h + 52, background: "linear-gradient(135deg, #A9774D, #7A5233)", border: `8px solid ${TINTA}`, borderRadius: 14, boxShadow: "16px 22px 0 rgba(0,0,0,.25)" }} />
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: "radial-gradient(ellipse at 40% 35%, #3F6B55, #24463A 75%)", border: `6px solid ${TINTA}`, overflow: "hidden" }}>
        <AbsoluteFill style={{ background: "repeating-linear-gradient(-20deg, rgba(255,255,255,.035) 0 30px, transparent 30px 90px)" }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h }}>{children}</div>
      </div>
      <div style={{ position: "absolute", left: x - 10, top: y + h + 20, width: w + 20, height: 30, background: "#7A5233", border: `6px solid ${TINTA}`, borderRadius: 6 }} />
      {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: x + 60 + k * 50, top: y + h + 6, width: 40, height: 14, borderRadius: 7, background: [TIZA, TIZA_A, TIZA_R][k], border: `3px solid ${TINTA}` }} />)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1240, height: 700, background: "linear-gradient(#B98B5E, #8E6640)", borderTop: `10px solid ${TINTA}` }} />
    </AbsoluteFill>
  );
}

/* tiza que se escribe de izquierda a derecha */
function Tiza({ x, y, p, tam = 76, color = TIZA, children, giro = -1.5, ancho = 860 }) {
  if (p <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: ancho, transform: `rotate(${giro}deg)`, clipPath: `inset(-20px ${100 - 100 * clamp01(p)}% -20px -20px)`, fontFamily: "Caveat", fontWeight: 700, fontSize: tam, lineHeight: 1.05, color, textShadow: `0 0 2px ${color}, 1px 1px 0 rgba(255,255,255,.15)`, opacity: 0.94 }}>
      {children}
    </div>
  );
}

/* libro con volumen; las páginas pasan (paso de 0 a n) */
function Libro({ x, y, w = 320, t, abierto = 1, pasa = 0, brillo = 0 }) {
  const h = w * 0.62;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h }}>
      <div style={{ position: "absolute", left: 10, top: 14, width: w, height: h, background: "rgba(0,0,0,.3)", borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "#C0392B", border: `7px solid ${TINTA}`, borderRadius: 10 }} />
      {abierto > 0 && [0, 1].map((k) => <div key={k} style={{ position: "absolute", left: k ? w / 2 : 8, top: 8, width: w / 2 - 8, height: h - 16, background: "#FFF8E6", border: `5px solid ${TINTA}`, borderRadius: 6 }}>
        {[0, 1, 2, 3, 4].map((j) => <div key={j} style={{ margin: "14px 14px 0", height: 8, borderRadius: 4, background: brillo && k === 1 && j === 2 ? `rgba(255,225,77,${brillo})` : "rgba(42,30,23,.25)" }} />)}
      </div>)}
      {pasa > 0 && pasa < 1 && <div style={{ position: "absolute", left: w / 2, top: 8, width: w / 2 - 8, height: h - 16, background: "#FFFDF4", border: `5px solid ${TINTA}`, borderRadius: 6, transformOrigin: "0 50%", transform: `perspective(800px) rotateY(${-180 * pasa}deg)` }} />}
    </div>
  );
}

const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "hoja", desde: S(2) - 0.25, entra: "barrido" },
  { id: "explica", desde: S(3) - 0.2, entra: "zoom" },
  { id: "hueco", desde: S(4) - 0.2, entra: "corte" },
  { id: "corto", desde: S(5) - 0.2, entra: "corte" },
  { id: "felicidades", desde: S(6) - 0.15, entra: "zoom" },
  { id: "porque", desde: S(7) - 0.25, entra: "barrido" },
  { id: "estudio", desde: W(7, "estudio", 0.4) - 0.3, entra: "barrido-izq" },
  { id: "cierre", desde: S(8) - 0.2, entra: "barrido" },
];

/* 1 · gancho: tres lecturas y la mente en blanco */
function PlanoGancho({ t }) {
  const e = sale(rampa(t, 0.02, 0.3));
  const pasa = (t * 1.6) % 1;
  const lecturas = Math.min(3, 1 + Math.floor(t * 1.6));
  const blanco = W(1, "blanco", 0.2) - 0.25;
  const b = rampa(t, blanco, 0.35);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(#2B3A4E, #141C28)" }}>
      <Polvo t={t} n={14} color="255,240,210" zona={[80, 300, 920, 1100]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${1.12 - 0.12 * e})` }}>
        <Texto3D tam={88} color="#fff" lado="#0E1A2A">¿LO LEÍSTE 3 VECES</Texto3D>
        <Texto3D tam={108} color={MANGO} lado="#8A5A00">Y NADA?</Texto3D>
      </div>
      <SombraPro x={540} y={1240} w={360} op={0.5} />
      <Mascota esp={TOBY} x={540} y={1240} alto={440} t={t} cara={b > 0.5 ? "triste" : "tranquila"} bi={-60} bd={-60} />
      <Libro x={540} y={1250} w={300} t={t} pasa={t < blanco ? pasa : 0} />
      <div style={{ position: "absolute", left: 760, top: 720, background: CORAL, border: `7px solid ${TINTA}`, borderRadius: 50, padding: "4px 26px 8px", fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: "#fff", transform: `scale(${rebote(rampa(t, 0.15, 0.3))}) rotate(6deg)` }}>×{lecturas}</div>
      {b > 0 && (
        <div style={{ position: "absolute", left: 140, top: 560, width: 320, height: 220, transform: `scale(${rebote(b)})`, transformOrigin: "80% 100%" }}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", border: `7px solid ${TINTA}`, borderRadius: 110, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 80, color: "#C9CED8" }}>…</div>
          <div style={{ position: "absolute", right: 30, bottom: -40, width: 40, height: 40, borderRadius: "50%", background: "#fff", border: `6px solid ${TINTA}` }} />
        </div>
      )}
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,230,180,.16)" vineta={0.55} />
    </AbsoluteFill>
  );
}

/* 2 · hoja en blanco y el tema arriba */
function PlanoHoja({ t, t0 }) {
  const tema = W(2, "tema", 0.2) - 0.35;
  return (
    <Salon t={t}>
      <Tiza x={60} y={50} p={rampa(t, t0 + 0.1, 0.4)} tam={66} color={TIZA_A}>Paso 1 · hoja en blanco</Tiza>
      <Tiza x={90} y={180} p={rampa(t, tema, 0.8)} tam={110} color={TIZA}>Costo de oportunidad</Tiza>
      {t > tema + 0.8 && <div style={{ position: "absolute", left: 90, top: 330, width: 760 * rampa(t, tema + 0.8, 0.4), height: 8, borderRadius: 4, background: TIZA, opacity: 0.8 }} />}
      <Tiza x={90} y={420} p={rampa(t, tema + 1.2, 0.6)} tam={46} color="rgba(244,241,230,.55)">(el tema que te toca)</Tiza>
    </Salon>
  );
}

/* 3 · explícalo a alguien de primer semestre, sin mirar */
function PlanoExplica({ t, t0 }) {
  const sinMirar = W(3, "mirar", 0.2) - 0.35;
  const habla = (k) => rampa(t, t0 + 0.4 + k * 0.7, 0.6);
  return (
    <AbsoluteFill>
      <Salon t={t} tablero={[70, 230, 940, 620]}>
        <Tiza x={60} y={40} p={rampa(t, t0 + 0.1, 0.4)} tam={66} color={TIZA_A}>Paso 2 · explícalo</Tiza>
        <Tiza x={60} y={150} p={habla(0)} tam={86}>Es lo que dejas de ganar</Tiza>
        <Tiza x={60} y={260} p={habla(1)} tam={86}>por elegir otra cosa…</Tiza>
      </Salon>
      <SombraPro x={300} y={1260} w={260} op={0.45} />
      <Mascota esp={TOBY} x={300} y={1260} alto={340} t={t} cara="feliz" bd={-120 + 20 * Math.sin(t * 5)} cab={4 * Math.sin(t * 3)} />
      <SombraPro x={790} y={1270} w={200} op={0.45} />
      <Mascota esp="perro-mochila" x={790} y={1270} alto={260} t={t} cara="tranquila" semilla={3} cab={-6} />
      <div style={{ position: "absolute", left: 680, top: 940, background: "#fff", border: `6px solid ${TINTA}`, borderRadius: 14, padding: "4px 16px", fontFamily: "Sora", fontWeight: 800, fontSize: 32, color: TINTA, transform: `rotate(-4deg) scale(${rebote(rampa(t, W(3, "semestre", 0.3) - 0.2, 0.3))})` }}>1.er semestre</div>
      {t > sinMirar && (
        <div style={{ position: "absolute", left: 470, top: 880, transform: `scale(${rebote(rampa(t, sinMirar, 0.35))}) rotate(-8deg)` }}>
          <Libro x={60} y={160} w={170} t={t} abierto={0} />
          <svg width="170" height="170" style={{ position: "absolute", left: -25, top: 30 }}><path d="M20 20 L150 150 M150 20 L20 150" stroke={CORAL} strokeWidth="16" strokeLinecap="round" /></svg>
          <div style={{ position: "absolute", left: -40, top: 180, width: 200, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 34, color: CORAL, textShadow: `0 3px 0 ${TINTA}` }}>sin mirar</div>
        </div>
      )}
    </AbsoluteFill>
  );
}

/* 4 · donde te trabas está el hueco; vuelves al libro solo por eso */
function PlanoHueco({ t, t0 }) {
  const traba = W(4, "trabes", 0.2) - 0.2;
  const hueco = W(4, "hueco", 0.2) - 0.25;
  const libro = W(4, "libro", 0.2) - 0.35;
  const g = Math.max(0, t - traba);
  const tiembla = t > traba ? 8 * Math.exp(-g * 4) * Math.sin(t * 60) : 0;
  const circ = entraSale(rampa(t, hueco, 0.5));
  return (
    <AbsoluteFill>
      <Salon t={t} tablero={[70, 230, 940, 620]}>
        <Tiza x={60} y={40} p={1} tam={66} color={TIZA_A}>Paso 3 · busca el hueco</Tiza>
        <Tiza x={60} y={150} p={1} tam={80}>Es lo que dejas de ganar</Tiza>
        <Tiza x={60} y={250} p={1} tam={80}>por elegir otra cosa, y se mide…</Tiza>
        <div style={{ position: "absolute", left: 560, top: 360, transform: `translateX(${tiembla}px)`, fontFamily: "Caveat", fontWeight: 700, fontSize: 110, color: TIZA_R, opacity: rampa(t, traba, 0.2) }}>¿¿??</div>
        <svg width="940" height="620" style={{ position: "absolute", left: 0, top: 0 }}>
          <ellipse cx="640" cy="420" rx="190" ry="90" fill="none" stroke={TIZA_R} strokeWidth="9" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - circ} transform="rotate(-6 640 420)" />
        </svg>
        <Tiza x={80} y={480} p={rampa(t, hueco + 0.1, 0.5)} tam={58} color={TIZA_R}>← aquí está el hueco</Tiza>
      </Salon>
      <SombraPro x={540} y={1260} w={360} op={0.45} />
      <Mascota esp={TOBY} x={300} y={1260} alto={300} t={t} cara={t > libro ? "feliz" : "triste"} cab={t > traba && t < libro ? 8 : 0} />
      <div style={{ opacity: rampa(t, libro, 0.3), transform: `translateY(${(1 - sale(rampa(t, libro, 0.4))) * 120}px)` }}>
        <Libro x={720} y={1230} w={360} t={t} brillo={rampa(t, libro + 0.4, 0.4)} />
        <div style={{ position: "absolute", left: 560, top: 920, background: MANGO, border: `6px solid ${TINTA}`, borderRadius: 14, padding: "4px 18px", fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: TINTA, transform: "rotate(3deg)" }}>solo esa parte</div>
      </div>
    </AbsoluteFill>
  );
}

/* 5 · otra vez, más corto y con un ejemplo: el párrafo se aplasta en una línea */
function PlanoCorto({ t, t0 }) {
  const corto = W(5, "corto", 0.2) - 0.3;
  const ej = W(5, "ejemplo", 0.2) - 0.35;
  const c = entraSale(clamp01((t - corto) / 0.45));
  const [sx, sy] = c >= 1 ? estira(t, corto + 0.45, 0.25) : [1, 1];
  return (
    <AbsoluteFill>
      <Salon t={t} tablero={[70, 230, 940, 900]}>
        <Tiza x={60} y={40} p={1} tam={66} color={TIZA_A}>Paso 4 · más corto + ejemplo</Tiza>
        <div style={{ position: "absolute", left: 70, top: 150, width: 800, height: 400, transformOrigin: "0 0", transform: `scale(${lerp(1, 0.25, c)}, ${lerp(1, 0.08, c)})`, opacity: 1 - c }}>
          {["Es lo que dejas de ganar por elegir", "otra cosa, y se mide con lo mejor", "que no escogiste entre todas las", "alternativas posibles que tenías…"].map((l, k) => <div key={k} style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 70, color: "rgba(244,241,230,.85)", lineHeight: 1.3 }}>{l}</div>)}
        </div>
        {c > 0.3 && <div style={{ position: "absolute", left: 70, top: 200, transformOrigin: "0 50%", transform: `scale(${sx}, ${sy})`, opacity: clamp01((c - 0.3) / 0.4), fontFamily: "Caveat", fontWeight: 700, fontSize: 92, color: TIZA }}>= lo mejor que dejaste</div>}
        <Tiza x={70} y={400} p={rampa(t, ej, 0.6)} tam={80} color={TIZA_V}>Ej.: ir a fiesta = perder 5 h</Tiza>
        <Tiza x={70} y={500} p={rampa(t, ej + 0.5, 0.6)} tam={80} color={TIZA_V}>de estudio antes del parcial</Tiza>
      </Salon>
      <Polvo t={t} n={10} color="255,255,240" zona={[100, 300, 900, 700]} />
    </AbsoluteFill>
  );
}

/* 6 · ¡Felicidades! los cuatro pasos se tachan uno a uno */
function PlanoFelicidades({ t, t0 }) {
  const hit = W(6, "felicidades", 0.2) - 0.05;
  const pasos = ["hoja en blanco + tema", "explícalo sin mirar", "busca el hueco", "más corto + ejemplo"];
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "radial-gradient(circle at 50% 50%, #3F6B55, #1B3329)" }}>
      <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${t * 10}deg at 50% 60%, rgba(255,240,200,.07) 0deg 9deg, transparent 9deg 22deg)` }} />
      <Felicidades t={t} hit={hit} linea="usaste la técnica Feynman" tLinea={W(6, "técnica", 0.1) - 0.2} y={230} />
      {pasos.map((p, k) => {
        const ap = rampa(t, t0 + 0.1 + k * 0.12, 0.3);
        const ok = rampa(t, hit + 0.25 + k * 0.18, 0.2);
        return (
          <div key={k} style={{ position: "absolute", left: 160, top: 610 + k * 130, display: "flex", alignItems: "center", gap: 26, opacity: ap, transform: `translateX(${(1 - sale(ap)) * -200}px)` }}>
            <div style={{ width: 84, height: 84, borderRadius: 18, background: ok > 0 ? VERDE : "rgba(255,255,255,.15)", border: `7px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${ok > 0 ? rebote(ok) : 1})` }}>
              {ok > 0 && <svg width="54" height="54" viewBox="0 0 24 24"><path d="M4 12 L10 18 L20 6" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </div>
            <div style={{ fontFamily: "Caveat", fontWeight: 700, fontSize: 70, color: TIZA }}>{k + 1}. {p}</div>
          </div>
        );
      })}
      <Confeti t={t} t0={hit} y0={600} />
      <Mascota esp={TOBY} x={880} y={1350} alto={240} t={t} cara="estrellas" salto={pulso(t, hit, 0.4) * 50} bi={-70} bd={-70} />
      <Destello t={t} t0={hit} d={0.25} op={0.6} />
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,240,200,.18)" vineta={0.5} />
    </AbsoluteFill>
  );
}

/* 7 · por qué funciona: sacar de la cabeza vs reconocer en la hoja */
function PlanoPorque({ t, t0 }) {
  const saca = W(7, "sacar", 0.2) - 0.2;
  const reco = W(7, "reconocerla", 0.2) - 0.25;
  const s = entraSale(rampa(t, saca, 0.7));
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(#2B3A4E, #141C28)" }}>
      <Polvo t={t} n={12} color="255,240,210" zona={[80, 300, 920, 1100]} />
      {/* izquierda: sacar */}
      <div style={{ position: "absolute", left: 40, top: 300, width: 480, height: 820, borderRadius: 30, background: "rgba(155,231,176,.10)", border: `6px solid ${TINTA}`, opacity: rampa(t, t0 + 0.1, 0.3) }}>
        <Mascota esp={TOBY} x={240} y={760} alto={330} t={t} cara="racha" />
        <svg width="480" height="820" style={{ position: "absolute", inset: 0, overflow: "visible" }}><path d="M240 400 C240 300 240 260 240 200" stroke={TIZA_V} strokeWidth="12" fill="none" strokeLinecap="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - s} /></svg>
        <div style={{ position: "absolute", left: 240 - 70, top: lerp(380, 110, s), width: 140, height: 140, borderRadius: "50%", background: ORO, border: `7px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, transform: `scale(${0.4 + 0.6 * s})`, boxShadow: `0 0 ${40 * s}px rgba(255,210,63,.8)` }}>💡</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 20, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: TIZA_V }}>sacarla ✓</div>
      </div>
      {/* derecha: reconocer */}
      <div style={{ position: "absolute", left: 560, top: 300, width: 480, height: 820, borderRadius: 30, background: "rgba(255,138,128,.10)", border: `6px solid ${TINTA}`, opacity: (0.35 + 0.65 * rampa(t, reco, 0.3)) * rampa(t, t0 + 0.2, 0.3) }}>
        <div style={{ position: "absolute", left: 90, top: 200, width: 300, height: 380, background: "#FFF8E6", border: `7px solid ${TINTA}`, borderRadius: 10, transform: "rotate(4deg)" }}>
          {[0, 1, 2, 3, 4, 5].map((j) => <div key={j} style={{ margin: "26px 22px 0", height: 12, borderRadius: 6, background: j === 2 ? "rgba(255,225,77,.9)" : "rgba(42,30,23,.25)" }} />)}
        </div>
        <Mascota esp="gato" x={240} y={760} alto={250} t={t} cara="tranquila" ojos={0.6} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 20, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 50, color: TIZA_R }}>reconocerla ✗</div>
      </div>
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,240,200,.14)" vineta={0.55} />
    </AbsoluteFill>
  );
}

/* 8 · el estudio: pensando en enseñar vs pensando en examen */
function PlanoEstudio({ t, t0 }) {
  const ens = W(7, "enseñar", 0.3) - 0.2, exa = W(7, "examen", 0.3) - 0.2;
  const barra = (x, h, p, col, txt, esp) => (
    <>
      <Mascota esp={esp} x={x} y={600} alto={260} t={t} cara={col === VERDE ? "feliz" : "tranquila"} op={clamp01(p * 3)} />
      <div style={{ position: "absolute", left: x - 140, top: 1180 - h * rebote(p), width: 280, height: h * rebote(p), background: col, border: `8px solid ${TINTA}`, borderRadius: "18px 18px 0 0", boxShadow: "12px 0 0 rgba(0,0,0,.25)" }} />
      <div style={{ position: "absolute", left: x - 200, top: 1196, width: 400, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: "#fff", opacity: clamp01(p * 2) }}>{txt}</div>
    </>
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(#2B3A4E, #141C28)" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", opacity: rampa(t, t0 + 0.1, 0.3) }}>
        <div style={{ display: "inline-block", background: "#BFE8FF", border: `7px solid ${TINTA}`, borderRadius: 18, padding: "6px 26px 10px", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: TINTA }}>¿cuánto recordaron?</div>
      </div>
      {barra(300, 480, rampa(t, ens, 0.6), VERDE, "estudiaron para enseñar", "perro-corbatin")}
      {barra(780, 340, rampa(t, exa, 0.6), "#8D95B5", "estudiaron para examen", "gato-gafas")}
      {t > exa + 0.6 && <div style={{ position: "absolute", left: 300 - 60, top: 1180 - 480 - 120, fontSize: 90, transform: `scale(${rebote(rampa(t, exa + 0.6, 0.3))})` }}>👑</div>}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1290, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,.6)" }}>Nestojko et al., 2014 · alturas ilustrativas</div>
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,240,200,.14)" vineta={0.55} />
    </AbsoluteFill>
  );
}

/* 9 · cierre: el que relee y relee (contador de páginas) + planck */
function PlanoCierre({ t, t0 }) {
  const logo = rampa(t, E(8) + 0.25, 0.4);
  const fuera = Math.min(1, logo * 4);
  const n = Math.floor(Math.max(0, t - t0) * 9) + 4;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(#2B3A4E, #141C28)" }}>
      <div style={{ opacity: 1 - fuera }}>
        <SombraPro x={540} y={1240} w={360} op={0.5} />
        <Mascota esp="zorro" x={540} y={1240} alto={440} t={t} cara="tranquila" ojos={0.5} bi={-60} bd={-60} />
        <Libro x={540} y={1250} w={290} t={t} pasa={(t * 3) % 1} />
        <div style={{ position: "absolute", left: 540, top: 420, transform: "translateX(-50%) rotate(-3deg)", background: CORAL, border: `7px solid ${TINTA}`, borderRadius: 50, padding: "6px 32px 10px", fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: "#fff", whiteSpace: "nowrap" }}>relectura n.º {n}</div>
      </div>
      <Logo p={logo} y={760} />
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,240,200,.14)" vineta={0.55} />
    </AbsoluteFill>
  );
}

function pinta(pl, t) {
  const m = { gancho: PlanoGancho, hoja: PlanoHoja, explica: PlanoExplica, hueco: PlanoHueco, corto: PlanoCorto, felicidades: PlanoFelicidades, porque: PlanoPorque, estudio: PlanoEstudio, cierre: PlanoCierre };
  const P = m[pl.id];
  return <P t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.4)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><PlanoGancho t={0.5} /></AbsoluteFill>;
}

export function TecnicaFeynman({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.45) => sfx.push({ t: Math.max(0, t), f, vol });
  fx(0, "p-whoosh-corto", 0.3); fx(0.05, "p-golpe-texto", 0.4);
  for (let k = 0; k < 3; k++) fx(0.1 + k * 0.62, "p-pagina", 0.25);
  fx(W(1, "blanco", 0.2) - 0.25, "p-error", 0.3);
  fx(PLANOS[1].desde - 0.05, "p-whoosh", 0.3); fx(W(2, "tema", 0.2) - 0.35, "c-lapiz", 0.35);
  fx(PLANOS[2].desde - 0.05, "p-whoosh-corto", 0.3); fx(PLANOS[2].desde + 0.4, "c-lapiz", 0.3); fx(PLANOS[2].desde + 1.1, "c-lapiz", 0.3); fx(W(3, "mirar", 0.2) - 0.35, "c-tacha", 0.4);
  fx(PLANOS[3].desde - 0.05, "p-whoosh-corto", 0.3); fx(W(4, "trabes", 0.2) - 0.2, "p-error", 0.35); fx(W(4, "hueco", 0.2) - 0.25, "c-resalta", 0.4); fx(W(4, "libro", 0.2) - 0.35, "p-pagina", 0.35);
  fx(PLANOS[4].desde - 0.05, "p-whoosh-corto", 0.3); fx(W(5, "corto", 0.2) - 0.3, "desliza", 0.35); fx(W(5, "corto", 0.2) + 0.15, "pop-suave", 0.35); fx(W(5, "ejemplo", 0.2) - 0.35, "c-lapiz", 0.35);
  fx(PLANOS[5].desde - 0.6, "p-riser", 0.3); fx(W(6, "felicidades", 0.2) - 0.05, "p-impacto", 0.6); fx(W(6, "felicidades", 0.2), "p-brillo", 0.4);
  for (let k = 0; k < 4; k++) fx(W(6, "felicidades", 0.2) + 0.2 + k * 0.18, "pop-suave", 0.25);
  fx(PLANOS[6].desde - 0.05, "p-whoosh", 0.3); fx(W(7, "sacar", 0.2) - 0.2, "p-sube", 0.3); fx(W(7, "sacar", 0.2) + 0.5, "p-brillo", 0.3); fx(W(7, "reconocerla", 0.2) - 0.25, "pop-suave", 0.3);
  fx(PLANOS[7].desde - 0.05, "p-whoosh", 0.3); fx(W(7, "enseñar", 0.3) - 0.2, "p-sube", 0.3); fx(W(7, "examen", 0.3) - 0.2, "p-sube", 0.25); fx(W(7, "examen", 0.3) + 0.6, "campana", 0.35);
  fx(PLANOS[8].desde - 0.05, "p-whoosh", 0.3);
  for (let k = 0; k < 4; k++) fx(PLANOS[8].desde + 0.2 + k * 0.33, "p-pagina", 0.15);
  fx(E(8) + 0.25, "pop-suave", 0.4);
  return (
    <AbsoluteFill>
      <Reel T={T} planos={PLANOS} pinta={pinta} sfx={sfx} arte={ARTE_MARCA} musica={null} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} subY={1430} encima={() => <Bucle />} />
      {!sinSonido && <MusicaPro T={T} archivo="sfx/c-piano.wav" base={0.45} baja={0.28} />}
    </AbsoluteFill>
  );
}
export { VOZ };
