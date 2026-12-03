/*
 * aversion-perdida · «Episodio 2: perder duele el doble» (3-dic-2026). Voz: Brian.
 * Serie anime (Mateo, 1-dic: referencias directas permitidas, «más de 9.000»). Formato «problema →
 * pasos → ¡Felicidades, has descubierto X! → para qué sirve» (Mateo, 2-dic).
 * Principios de animaciones.md: anticipación antes de agarrar el billete, el billete que cae en
 * arcos como hoja (slow in/out + follow-through), squash del rastreador al reventar, la balanza que
 * se pasa y vuelve (overshoot), un foco por plano y paneles de manga de uno en uno.
 * Fuentes: Kahneman y Tversky (1979); Tversky y Kahneman (1992); Nobel 2002. Cifras del HUD: de broma, 2 a 1.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mascota, TINTA, MANGO } from "../../comun/base.jsx";
import { Reel } from "../../comun/Reel.jsx";
import { crearTiempo, clamp01, lerp, suave, sale, rampa, rebote, pulso, FPS } from "../../comun/tiempo.js";
import { Logo, CORAL, VERDE, ARTE_MARCA } from "../../comun/marca.jsx";
import { Acabado, SombraPro, Polvo, Texto3D, Destello, MusicaPro, azar, estira, anticipa, sigue, entraSale, arco } from "../../comun/pro.jsx";
import { Velocidad, Lectura, Onoma, Impacto, TobyAnime, ORO, SCOUT, ROJO } from "../../comun/anime.jsx";
import { Confeti } from "../../comun/diorama.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.3, 0.2, 0.3, 0.25, 0.2, 0.25], cola: 1.7, recorta: true, ritmo: 1.1 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const MORADO = "#B04AC9";

/* billete de $50.000 con volumen */
function Billete({ x, y, w = 300, giro = 0, sx = 1, sy = 1, op = 1, brillo = 0 }) {
  const h = w * 0.48;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: op, transform: `rotate(${giro}deg) scale(${sx}, ${sy})`, filter: `drop-shadow(0 ${h * 0.12}px 0 rgba(0,0,0,.3))${brillo ? ` drop-shadow(0 0 ${30 * brillo}px rgba(255,210,63,.9))` : ""}` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.04, background: `linear-gradient(135deg, #E9A5F2, ${MORADO})`, border: `${Math.max(4, w * 0.022)}px solid ${TINTA}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "6%", top: "12%", right: "6%", bottom: "12%", border: `${Math.max(2, w * 0.01)}px dashed rgba(42,30,23,.5)`, borderRadius: w * 0.03 }} />
        <div style={{ position: "absolute", right: "8%", top: "18%", width: h * 0.55, height: h * 0.55, borderRadius: "50%", background: "rgba(255,255,255,.35)", border: `${Math.max(2, w * 0.01)}px solid ${TINTA}` }} />
        <div style={{ position: "absolute", left: "9%", bottom: "14%", fontFamily: "Sora", fontWeight: 800, fontSize: w * 0.17, color: TINTA }}>50.000</div>
      </div>
    </div>
  );
}

/* calle de noche: edificios, faroles y andén */
function Calle({ t, lluvia = 0, tono = ["#24305E", "#0E1230"], children }) {
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: `linear-gradient(${tono[0]}, ${tono[1]})` }}>
      {[0, 1, 2, 3, 4, 5].map((k) => <div key={k} style={{ position: "absolute", left: -40 + k * 200, top: 600 - azar(k) * 260, width: 170, height: 800, background: "#151A3A", border: `6px solid #0A0D22` }}>
        {Array.from({ length: 8 }, (_, j) => <div key={j} style={{ position: "absolute", left: 22 + (j % 2) * 72, top: 40 + Math.floor(j / 2) * 110, width: 50, height: 60, background: azar(k * 9 + j) > 0.45 ? "rgba(255,214,120,.55)" : "rgba(255,255,255,.05)" }} />)}
      </div>)}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, height: 760, background: "linear-gradient(#5B5F7A, #33364A)", borderTop: `10px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1190, height: 30, background: "rgba(255,255,255,.12)" }} />
      <div style={{ position: "absolute", left: 860, top: 640, width: 18, height: 545, background: TINTA }} />
      <div style={{ position: "absolute", left: 820, top: 610, width: 100, height: 50, background: "#2A2E44", border: `6px solid ${TINTA}`, borderRadius: 12 }} />
      <div style={{ position: "absolute", left: 640, top: 640, width: 500, height: 600, background: "radial-gradient(ellipse at 50% 0%, rgba(255,220,140,.30), transparent 70%)" }} />
      {lluvia > 0 && <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: lluvia }}>
        {Array.from({ length: 70 }, (_, k) => { const x = (azar(k) * 1200 + t * 180) % 1200 - 60, y = (azar(k + 5) * 1920 + t * 1900) % 1920; return <path key={k} d={`M${x} ${y} l-12 46`} stroke="rgba(190,210,255,.45)" strokeWidth="4" />; })}
      </svg>}
      {children}
    </AbsoluteFill>
  );
}

const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "encuentra", desde: W(1, "toby", 0.2) - 0.25, entra: "barrido" },
  { id: "nueve", desde: W(1, "rastreador", 0.6) - 0.2, entra: "zoom" },
  { id: "pierde", desde: S(2) - 0.25, entra: "barrido" },
  { id: "balanza", desde: S(3) - 0.2, entra: "corte" },
  { id: "felicidades", desde: S(4) - 0.15, entra: "zoom" },
  { id: "usos", desde: S(5) - 0.25, entra: "barrido" },
  { id: "nobel", desde: S(6) - 0.2, entra: "zoom" },
  { id: "cierre", desde: S(7) - 0.2, entra: "barrido" },
];

/* 1 · gancho: rótulo de episodio y la pregunta */
function PlanoGancho({ t }) {
  const ent = (k) => sale(rampa(t, 0.02 + k * 0.12, 0.35));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Velocidad t={t} cy={980} fondo="radial-gradient(circle at 50% 50%, #5A2A8C, #120C30)" color="rgba(255,255,255,.2)" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 262, display: "flex", justifyContent: "center", transform: `scale(${rebote(ent(0))}) rotate(-2deg)` }}>
        <div style={{ background: ROJO, border: `6px solid ${TINTA}`, borderRadius: 14, padding: "6px 22px", fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: "#fff", letterSpacing: 3 }}>EPISODIO 2 · MODO ANIME</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 350, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `scale(${1.15 - 0.15 * ent(0)})` }}>
        <Texto3D tam={96} color="#fff" lado="#5A2A9C">¿POR QUÉ PERDER</Texto3D>
        <Texto3D tam={96} color={ORO} lado="#B07A0A">DUELE EL DOBLE?</Texto3D>
      </div>
      <Billete x={540} y={860} w={420 * ent(1)} giro={-8 + 4 * Math.sin(t * 3)} brillo={0.5 + 0.3 * Math.sin(t * 6)} />
      <TobyAnime x={540} y={1330} h={360} t={t} oro={0} aura={0} cara="tranquila" />
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,210,63,.18)" vineta={0.55} />
    </AbsoluteFill>
  );
}

/* 2 · se encuentra el billete: anticipación, agarra, lo levanta */
function PlanoEncuentra({ t, t0 }) {
  const ve = W(1, "encuentra", 0.3) - 0.1;
  const agarra = W(1, "calle", 0.5) - 0.1;
  const a = anticipa(t, agarra, 0.25, 0.35);
  const sube = clamp01((t - agarra - 0.1) / 0.4);
  return (
    <Calle t={t}>
      <SombraPro x={380} y={1190} w={280} op={0.5} />
      <TobyAnime x={380} y={1190} h={420} t={t} oro={0} cara={t > ve ? "estrellas" : "tranquila"} extra={{ ladeo: a < 0 ? a * 20 : 10 * (1 - sube), salto: pulso(t, ve, 0.3) * 40 }} />
      <Billete x={lerp(700, 470, entraSale(sube))} y={lerp(1170, 900, entraSale(sube))} w={260} giro={lerp(-75, -12, sube)} sy={t < agarra ? 1 : 1} brillo={sube} />
      {t > ve && t < agarra && <div style={{ position: "absolute", left: 640, top: 900, fontFamily: "Sora", fontWeight: 800, fontSize: 130, color: ORO, textShadow: `0 6px 0 ${TINTA}`, transform: `scale(${rebote(rampa(t, ve, 0.3))})` }}>!</div>}
      <Onoma x={760} y={760} txt="¡ZAS!" p={rampa(t, agarra + 0.05, 0.7)} giro={8} color={ORO} tam={100} />
      <Acabado t={t} luz={[700, 800]} tono="rgba(255,220,140,.18)" vineta={0.6} />
    </Calle>
  );
}

/* 3 · el rastreador: ¡más de 9.000! */
function PlanoNueve({ t, t0 }) {
  const lee = W(1, "felicidad", 0.3);
  const mas = W(1, "nueve", 0.3) - 0.2;
  const v = Math.round(lerp(0, 9000, entraSale(clamp01((t - lee) / Math.max(0.3, mas - lee)))));
  const g = Math.max(0, t - mas);
  const temblor = t >= mas ? 20 * Math.exp(-g * 5) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", transform: `translate(${temblor * Math.sin(t * 80)}px, ${temblor * Math.cos(t * 63)}px)` }}>
      {t >= mas ? <Velocidad t={t} cy={900} fondo="radial-gradient(circle at 50% 55%, #FFB52E, #8A3A0A 70%)" color="rgba(255,240,180,.35)" hueco={320} />
        : <AbsoluteFill style={{ background: "linear-gradient(170deg, #2A1E5C, #0F0A26)" }} />}
      <Polvo t={t} n={18} color="255,230,150" zona={[100, 400, 880, 900]} />
      <TobyAnime x={540} y={1330} h={560} t={t} oro={t >= mas ? 1 : 0} aura={sale(rampa(t, mas - 0.1, 0.5))} scout={rampa(t, t0, 0.35)} cara={t >= mas ? "estrellas" : "feliz"} extra={{ bi: -60, bd: t >= mas ? -150 : -30 }} />
      <Billete x={760} y={900} w={230} giro={14 + 4 * Math.sin(t * 5)} brillo={0.8} />
      <Lectura x={540} y={270} valor={v} t={t} p={rampa(t, lee - 0.15, 0.3)} texto={v >= 9000 ? "+9.000" : v.toLocaleString("es-CO")} etiqueta="NIVEL DE FELICIDAD" />
      <Onoma x={540} y={690} txt="¡MÁS DE 9.000!" p={rampa(t, mas, 1.6)} giro={-6} color={ORO} tam={96} />
      <Destello t={t} t0={mas} d={0.3} op={0.9} />
      <Impacto t={t} t0={mas + 0.04} d={0.08} />
      <Acabado t={t} luz={[540, 850]} tono="rgba(255,210,63,.25)" vineta={0.55} />
    </AbsoluteFill>
  );
}

/* 4 · al otro día se le cae: el billete se va en arcos de hoja; −18.000 y el rastreador revienta */
function PlanoPierde({ t, t0 }) {
  const cae = W(2, "caen", 0.3) - 0.15;
  const lee = W(2, "marca", 0.5) - 0.1;
  const menos = W(2, "menos", 0.2) - 0.1;
  const p = clamp01((t - cae) / 1.6);
  const bx = 430 + 380 * p + 70 * Math.sin(p * 9), by = 900 + 360 * entraSale(p);
  const v = Math.round(lerp(9000, -18000, entraSale(clamp01((t - menos) / 0.7))));
  const revienta = W(2, "mil", 0.5, 1) + 0.05;
  const [sx, sy] = estira(t, revienta, 0.4);
  return (
    <Calle t={t} lluvia={rampa(t, t0, 0.6)} tono={["#1B2142", "#080A1C"]}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "380px 1190px", transform: `scale(${sx}, ${sy})` }}>
        <TobyAnime x={380} y={1190} h={460} t={t} oro={0} scout={1} roto={t > revienta ? 1 : 0} cara={t > cae + 0.3 ? "triste" : "tranquila"} extra={{ bi: t > cae + 0.3 ? -150 : 0, bd: t > cae + 0.3 ? -150 : 0 }} />
      </div>
      {t > cae && <Billete x={bx} y={by} w={200} giro={40 * Math.sin(p * 9)} op={1 - clamp01((p - 0.85) / 0.15)} />}
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, display: "flex", justifyContent: "center", opacity: rampa(t, t0 + 0.05, 0.3) }}>
        <div style={{ background: "rgba(255,255,255,.92)", border: `6px solid ${TINTA}`, borderRadius: 14, padding: "6px 24px", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA }}>AL OTRO DÍA…</div>
      </div>
      <Lectura x={540} y={420} valor={v} texto={v >= 9000 ? "+9.000" : undefined} t={t} p={rampa(t, lee, 0.3)} roto={t > revienta ? 1 : 0} etiqueta="NIVEL DE FELICIDAD" />
      <Onoma x={760} y={820} txt="¡CRASH!" p={rampa(t, revienta, 0.8)} giro={10} color="#fff" tam={110} />
      <Impacto t={t} t0={revienta} d={0.08} />
      <Acabado t={t} luz={[700, 800]} tono="rgba(150,170,255,.12)" vineta={0.65} />
    </Calle>
  );
}

/* 5 · la balanza: encontrar (+9.000) contra perder (−18.000); el lado del dolor pesa el doble */
function PlanoBalanza({ t, t0 }) {
  const tDos = W(3, "doble", 0.2) - 0.25;
  const pesa = t < tDos ? 0 : 1;
  const ang = pesa ? 16 * (1 - Math.exp(-(t - tDos) * 5) * Math.cos((t - tDos) * 14)) : 2 * Math.sin(t * 3);
  const rad = (ang * Math.PI) / 180;
  const plato = (lado) => { const L = 300 * lado; return [540 + L * Math.cos(rad), 760 + L * Math.sin(rad)]; };
  const [lx, ly] = plato(-1), [rx, ry] = plato(1);
  const Plato = ({ x, y, children }) => (
    <div style={{ position: "absolute", left: x - 170, top: y, width: 340, height: 300 }}>
      <svg width="340" height="140" style={{ position: "absolute", left: 0, top: 0 }}><path d="M170 0 L30 130 M170 0 L310 130" stroke={TINTA} strokeWidth="6" /></svg>
      <div style={{ position: "absolute", left: 0, top: 124, width: 340, height: 40, background: "linear-gradient(#E8E2D0, #B9B19A)", border: `7px solid ${TINTA}`, borderRadius: "0 0 170px 170px" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 124, display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6 }}>{children}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "radial-gradient(circle at 50% 45%, #3A2A70, #120C30)" }}>
      <Polvo t={t} n={14} color="255,230,150" zona={[80, 300, 920, 1100]} />
      <div style={{ position: "absolute", left: 520, top: 760, width: 40, height: 520, background: "linear-gradient(90deg, #C9CED8, #8D95B5)", border: `7px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: 420, top: 1260, width: 240, height: 50, background: "#8D95B5", border: `7px solid ${TINTA}`, borderRadius: 14 }} />
      <div style={{ position: "absolute", left: 220, top: 752, width: 640, height: 18, background: TINTA, borderRadius: 9, transform: `rotate(${ang}deg)` }} />
      <div style={{ position: "absolute", left: 512, top: 730, width: 56, height: 56, borderRadius: "50%", background: ORO, border: `7px solid ${TINTA}` }} />
      <Plato x={lx} y={ly}><Billete x={170} y={70} w={180} brillo={0.4} /></Plato>
      <Plato x={rx} y={ry}><Billete x={120} y={60} w={160} op={pesa ? 1 : 0.4} /><Billete x={220} y={84} w={160} op={pesa ? 1 : 0} /></Plato>
      <div style={{ position: "absolute", left: lx - 170, top: ly + 190, width: 340, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: SCOUT, textShadow: `0 5px 0 ${TINTA}` }}>encontrar<br />+9.000</div>
      <div style={{ position: "absolute", left: rx - 170, top: ry + 190, width: 340, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 46, color: ROJO, textShadow: `0 5px 0 ${TINTA}` }}>perder<br />−18.000</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", justifyContent: "center", transform: `scale(${rebote(rampa(t, tDos, 0.35))}) rotate(-4deg)` }}>
        {pesa ? <Texto3D tam={130} color={ROJO} lado="#6A0E14" prof={10}>× 2</Texto3D> : null}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: "#fff", opacity: rampa(t, t0 + 0.1, 0.3) }}>mismo billete</div>
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,210,63,.16)" vineta={0.55} />
    </AbsoluteFill>
  );
}

/* 6 · ¡Felicidades! franja de técnica en diagonal */
function PlanoFelicidades({ t, t0 }) {
  const hit = W(4, "felicidades", 0.2) - 0.05;
  const franja = W(4, "aversión", 0.1) - 0.25;
  const g = Math.max(0, t - hit);
  const s = t < hit ? 0 : g < 0.18 ? 1.8 - 0.8 * sale(g / 0.18) : 1 + 0.03 * Math.sin(g * 5);
  const fp = entraSale(clamp01((t - franja) / 0.35));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Velocidad t={t} cy={1000} fondo="radial-gradient(circle at 50% 55%, #FFB52E, #8A3A0A 70%)" color="rgba(255,240,180,.3)" hueco={300} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${s})` }}>
        <Texto3D tam={112} color={ORO} lado="#8A3A0A" prof={12}>¡FELICIDADES!</Texto3D>
        <div style={{ marginTop: 10, fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: "#fff", textShadow: `0 5px 0 ${TINTA}`, opacity: rampa(t, W(4, "acabas", 0.1), 0.3) }}>acabas de descubrir</div>
      </div>
      <div style={{ position: "absolute", left: lerp(-1300, -60, fp), top: 590, width: 1200, transform: "rotate(-7deg)", background: ROJO, borderTop: `10px solid ${TINTA}`, borderBottom: `10px solid ${TINTA}`, padding: "14px 0 18px", textAlign: "center", boxShadow: "0 20px 0 rgba(0,0,0,.3)" }}>
        <div style={{ fontFamily: "Inter", fontWeight: 800, fontSize: 34, letterSpacing: 6, color: "#FFE3A6" }}>TÉCNICA SECRETA</div>
        <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 74, color: "#fff", textShadow: `0 6px 0 ${TINTA}`, whiteSpace: "nowrap" }}>AVERSIÓN A LA PÉRDIDA</div>
      </div>
      <Confeti t={t} t0={hit} y0={700} />
      <TobyAnime x={540} y={1340} h={430} t={t} oro={1} aura={0.9} cara="estrellas" extra={{ salto: pulso(t, hit, 0.4) * 50, bi: -70, bd: -70 }} />
      <Destello t={t} t0={hit} d={0.25} op={0.8} />
      <Impacto t={t} t0={franja + 0.35} d={0.07} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,210,63,.25)" vineta={0.5} />
    </AbsoluteFill>
  );
}

/* 7 · para qué sirve: dos paneles de manga, uno a la vez */
function PlanoUsos({ t, t0 }) {
  const p1 = rampa(t, t0 + 0.1, 0.35);
  const p2 = rampa(t, W(5, "prueba", 0.2) - 0.3, 0.35);
  const quita = W(5, "quitan", 0.3) - 0.1;
  const dim1 = p2 > 0 ? 0.35 : 1;
  const Panel = ({ y, p, op = 1, giro, children }) => (
    <div style={{ position: "absolute", left: 70, top: y, width: 940, height: 500, opacity: op * clamp01(p * 2), transform: `translateX(${(1 - sale(p)) * 700}px) rotate(${giro}deg)`, background: "#FFF8EA", border: `10px solid ${TINTA}`, borderRadius: 18, overflow: "hidden", boxShadow: "0 18px 0 rgba(0,0,0,.35)" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle, rgba(42,30,23,.10) 2px, transparent 2.5px) 0 0 / 22px 22px" }} />
      {children}
    </div>
  );
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(#2A1E5C, #0F0A26)" }}>
      <Panel y={300} p={p1} op={dim1} giro={-1.5}>
        <div style={{ position: "absolute", left: 40, top: 40, width: 360, height: 380, background: "#C98A5A", border: `8px solid ${TINTA}`, borderRadius: 10 }}>
          {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 20, top: 30 + k * 115, width: 304, height: 90, background: ["#7FB7E8", "#E8A27F", "#A7D98A"][k], border: `6px solid ${TINTA}`, borderRadius: 10, transform: `rotate(${(k - 1) * 4}deg)` }} />)}
        </div>
        <Mascota esp="perro" x={590} y={470} alto={300} t={t} cara="triste" />
        <div style={{ position: "absolute", left: 470, top: 40, background: "#fff", border: `6px solid ${TINTA}`, borderRadius: 40, padding: "10px 26px", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA }}>¿venderlo? 😣</div>
        <div style={{ position: "absolute", right: 30, bottom: 30, background: MANGO, border: `6px solid ${TINTA}`, borderRadius: 12, padding: "4px 18px", fontFamily: "Sora", fontWeight: 800, fontSize: 36, color: TINTA }}>se siente como perder</div>
      </Panel>
      <Panel y={850} p={p2} giro={1.5}>
        <div style={{ position: "absolute", left: 60, top: 50, width: 260, height: 400, background: "#20242E", border: `9px solid ${TINTA}`, borderRadius: 34 }}>
          <div style={{ position: "absolute", left: 16, right: 16, top: 30, bottom: 30, borderRadius: 16, background: t > quita ? "#3B2A3A" : "linear-gradient(160deg, #6FD3FF, #2747F5)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: "#fff", textAlign: "center", lineHeight: 1.1 }}>{t > quita ? "PRUEBA\nTERMINADA" : "PRUEBA\nGRATIS"}</div>
        </div>
        <Mascota esp="perro" x={600} y={470} alto={300} t={t} cara={t > quita ? "triste" : "feliz"} salto={pulso(t, quita, 0.25) * 30} />
        <Onoma x={760} y={130} txt="¡AUCH!" p={rampa(t, quita, 0.8)} giro={8} color="#fff" tam={90} />
      </Panel>
      <Impacto t={t} t0={quita} d={0.07} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,210,63,.12)" vineta={0.55} />
    </AbsoluteFill>
  );
}

/* 8 · Kahneman: medalla del Nobel (sin cara: solo el nombre) */
function PlanoNobel({ t, t0 }) {
  const cae = t0 + 0.15;
  const p = clamp01((t - cae) / 0.35);
  const [sx, sy] = estira(t, cae + 0.35, 0.3);
  const gira = sigue(t, cae + 0.35, 10, 8, 3);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Velocidad t={t} cy={900} fondo="radial-gradient(circle at 50% 50%, #3B2A8C, #120C30)" color="rgba(255,255,255,.18)" />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <path d={`M440 0 L540 ${lerp(-300, 640, entraSale(p))} L640 0`} fill="none" stroke={ROJO} strokeWidth="34" />
      </svg>
      <div style={{ position: "absolute", left: 540 - 200, top: lerp(-400, 640, entraSale(p)), width: 400, height: 400, transform: `scale(${sx}, ${sy}) rotate(${gira}deg)`, transformOrigin: "50% 0" }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle at 35% 30%, #FFF3B0, ${ORO} 55%, #B07A0A)`, border: `10px solid ${TINTA}`, boxShadow: "0 22px 0 rgba(0,0,0,.35), 0 0 60px rgba(255,210,63,.6)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 70, color: "#7A4E05" }}>NOBEL</div>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: "#7A4E05" }}>2002</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1130, textAlign: "center", opacity: rampa(t, cae + 0.4, 0.3) }}>
        <Texto3D tam={72} color="#fff" lado="#5A2A9C">DANIEL KAHNEMAN</Texto3D>
        <div style={{ marginTop: 10, fontFamily: "Inter", fontWeight: 800, fontSize: 34, color: "rgba(255,255,255,.75)" }}>con Amos Tversky, 1979</div>
      </div>
      <Destello t={t} t0={cae + 0.35} d={0.2} op={0.6} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,210,63,.2)" vineta={0.55} />
    </AbsoluteFill>
  );
}

/* 9 · cierre: Toby abraza su montaña de «por si acaso» + planck */
function PlanoCierre({ t, t0 }) {
  const logo = rampa(t, E(7) + 0.25, 0.4);
  const fuera = Math.min(1, logo * 4);
  const cosas = ["#7FB7E8", "#E8A27F", "#A7D98A", "#F2D16B", "#C9A2F2", "#8FD6C8", "#F29BAA"];
  return (
    <Calle t={t}>
      <div style={{ opacity: 1 - fuera }}>
        {cosas.map((c, k) => {
          const ap = rebote(rampa(t, t0 + 0.1 + k * 0.08, 0.3));
          return <div key={k} style={{ position: "absolute", left: 470 + (k % 3) * 120 - 60, top: 1180 - 110 - Math.floor(k / 3) * 100, width: 150, height: 100, background: c, border: `7px solid ${TINTA}`, borderRadius: 12, transform: `scale(${ap}) rotate(${(azar(k) - 0.5) * 24}deg)`, transformOrigin: "50% 100%" }} />;
        })}
        <TobyAnime x={330} y={1190} h={400} t={t} oro={0} cara="guino" extra={{ bd: -90 }} />
        <div style={{ position: "absolute", left: 540, top: 330, transform: `translateX(-50%) rotate(-3deg) scale(${rebote(rampa(t, W(7, "acaso", 0.2) - 0.3, 0.35))})`, background: MANGO, border: `7px solid ${TINTA}`, borderRadius: 16, padding: "6px 26px 10px", fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: TINTA, whiteSpace: "nowrap" }}>«por si acaso»</div>
      </div>
      <Logo p={logo} y={760} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,220,140,.16)" vineta={0.55} />
    </Calle>
  );
}

function pinta(pl, t) {
  const m = { gancho: PlanoGancho, encuentra: PlanoEncuentra, nueve: PlanoNueve, pierde: PlanoPierde, balanza: PlanoBalanza, felicidades: PlanoFelicidades, usos: PlanoUsos, nobel: PlanoNobel, cierre: PlanoCierre };
  const P = m[pl.id];
  return <P t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.4)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><PlanoGancho t={0.5} /></AbsoluteFill>;
}

export function AversionPerdida({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.45) => sfx.push({ t: Math.max(0, t), f, vol });
  fx(0, "p-whoosh-corto", 0.3); fx(0.05, "p-golpe-texto", 0.4); fx(0.35, "p-brillo", 0.3);
  fx(PLANOS[1].desde - 0.05, "p-whoosh", 0.3); fx(W(1, "encuentra", 0.3) - 0.1, "pop-suave", 0.35); fx(W(1, "calle", 0.5), "p-whoosh-corto", 0.35); fx(W(1, "calle", 0.5) + 0.3, "p-brillo", 0.3);
  fx(PLANOS[2].desde - 0.05, "p-riser", 0.25); fx(W(1, "felicidad", 0.3), "p-beep", 0.25);
  for (let k = 0; k < 6; k++) fx(W(1, "felicidad", 0.3) + 0.12 + k * 0.12, "p-tic", 0.15);
  fx(W(1, "nueve", 0.3) - 0.2, "p-impacto", 0.6); fx(W(1, "nueve", 0.3) - 0.15, "golpe", 0.4);
  fx(PLANOS[3].desde - 0.05, "p-whoosh", 0.3); fx(W(2, "caen", 0.3), "suspiro", 0.3); fx(W(2, "marca", 0.5) - 0.1, "p-beep", 0.25);
  fx(W(2, "menos", 0.2) - 0.1, "p-error", 0.35); fx(W(2, "mil", 0.5, 1) + 0.05, "p-impacto", 0.5);
  fx(PLANOS[4].desde - 0.05, "p-whoosh-corto", 0.3); fx(W(3, "doble", 0.2) - 0.25, "golpe", 0.5);
  fx(PLANOS[5].desde - 0.6, "p-riser", 0.3); fx(W(4, "felicidades", 0.2) - 0.05, "p-impacto", 0.6); fx(W(4, "felicidades", 0.2), "p-brillo", 0.4); fx(W(4, "aversión", 0.1) - 0.25, "p-whoosh", 0.35); fx(W(4, "aversión", 0.1) + 0.1, "p-golpe-texto", 0.45);
  fx(PLANOS[6].desde - 0.05, "p-whoosh", 0.3); fx(W(5, "vender", 0.2) - 0.35, "p-pagina", 0.35); fx(W(5, "prueba", 0.2) - 0.3, "p-pagina", 0.35); fx(W(5, "quitan", 0.3) - 0.1, "p-error", 0.35);
  fx(PLANOS[7].desde + 0.15, "p-whoosh-corto", 0.3); fx(PLANOS[7].desde + 0.5, "campana", 0.4);
  fx(PLANOS[8].desde - 0.05, "p-whoosh", 0.3);
  for (let k = 0; k < 7; k++) fx(PLANOS[8].desde + 0.1 + k * 0.08, "pop-suave", 0.12);
  fx(E(7) + 0.25, "pop-suave", 0.4);
  return (
    <AbsoluteFill>
      <Reel T={T} planos={PLANOS} pinta={pinta} sfx={sfx} arte={ARTE_MARCA} musica={null} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} subY={1430} encima={() => <Bucle />} />
      {!sinSonido && <MusicaPro T={T} archivo="sfx/p-musica.wav" base={0.4} baja={0.25} />}
    </AbsoluteFill>
  );
}
export { VOZ };
