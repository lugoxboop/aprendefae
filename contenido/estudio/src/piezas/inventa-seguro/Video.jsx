/*
 * inventa-seguro · «¿Y si inventas un seguro con tus amigos?» (3-dic-2026). Voz: Gaby.
 * Formato «problema → pasos simples → ¡Felicidades, has creado X! → sus partes» (Mateo, 2-dic).
 * Estilo diorama nocturno verde azulado (kit comun/diorama.jsx). Principios de animaciones.md:
 * squash & stretch (el billete que aplasta a Toby, monedas que caen al frasco), anticipación
 * (el frasco se echa atrás antes de volcarse), follow-through (etiquetas y el escudo que se mece),
 * arcos, un foco por plano y las partes de una en una.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mascota, TINTA, MANGO } from "../../comun/base.jsx";
import { Reel } from "../../comun/Reel.jsx";
import { crearTiempo, clamp01, lerp, sale, rampa, rebote, pulso, FPS } from "../../comun/tiempo.js";
import { Logo, CORAL, VERDE, ARTE_MARCA } from "../../comun/marca.jsx";
import { Acabado, SombraPro, Texto3D, Destello, MusicaPro, estira, anticipa, sigue, entraSale } from "../../comun/pro.jsx";
import { Escenario, Moneda, MonedaVuela, Etiqueta, Flecha, Confeti, Felicidades, Cartel, ORO, ORO_O } from "../../comun/diorama.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.2, 0.15, 0.15, 0.2, 0.3, 0.3, 0.3], cola: 1.8, recorta: true, ritmo: 1.08 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro";
const MAR = ["#0F4C5C", "#08262E"], SUELO = ["#17606F", "#0C3640"];
const AMIGOS = ["conejo", "gato", "panda", "zorro", "huron", "hamster"];
const ESC = (p) => ({ t, children, tono = MAR }) => <Escenario t={t} tono={tono} suelo={SUELO} polvo="190,255,240">{children}</Escenario>;
const Fondo = ESC();

/* celular con volumen; grieta que se dibuja (p) y se cura (cura) */
function Celular({ x, y, w = 120, grieta = 0, cura = 0, giro = 0, brillo = 0, sx = 1, sy = 1, op = 1 }) {
  const h = w * 1.9;
  const g = grieta * (1 - cura);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, opacity: op, transform: `rotate(${giro}deg) scale(${sx}, ${sy})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: w * 0.08, top: w * 0.08, width: w, height: h, borderRadius: w * 0.18, background: "rgba(0,0,0,.35)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: w * 0.18, background: "#20242E", border: `${Math.max(4, w * 0.06)}px solid ${TINTA}` }}>
        <div style={{ position: "absolute", left: "9%", right: "9%", top: "7%", bottom: "7%", borderRadius: w * 0.08, background: g > 0.5 ? "#3B2A3A" : `linear-gradient(160deg, #6FD3FF, #2747F5)`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: "-30%", top: 0, width: "40%", height: "100%", background: "rgba(255,255,255,.25)", transform: `skewX(-20deg) translateX(${brillo * 300}%)` }} />
        </div>
      </div>
      {g > 0 && (
        <svg width={w} height={h} viewBox="0 0 100 190" style={{ position: "absolute", inset: 0 }}>
          <path d="M50 70 L30 40 M50 70 L72 30 M50 70 L20 110 M50 70 L80 120 L70 160 M50 70 L45 150" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - g} />
        </svg>
      )}
    </div>
  );
}

/* frasco de vidrio del fondo: las monedas suben por nivel */
function Frasco({ x, y, w = 330, nivel = 0, t, giro = 0, etiqueta = "FONDO" }) {
  const h = w * 1.15;
  const n = Math.round(nivel * 22);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h, transform: `rotate(${giro}deg)`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: w * 0.18, top: -38, width: w * 0.64, height: 48, background: "#8A93B5", border: `7px solid ${TINTA}`, borderRadius: 10 }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "28px 28px 48px 48px", background: "rgba(200,240,255,.14)", border: `8px solid ${TINTA}`, overflow: "hidden" }}>
        {Array.from({ length: n }, (_, k) => <Moneda key={k} x={60 + (k % 4) * 68 + (Math.floor(k / 4) % 2) * 30} y={h - 22 - Math.floor(k / 4) * 30} w={66} />)}
        <div style={{ position: "absolute", left: 22, top: 20, width: 26, height: h * 0.7, borderRadius: 13, background: "rgba(255,255,255,.35)" }} />
      </div>
      <div style={{ position: "absolute", left: "50%", top: h * 0.28, transform: `translateX(-50%) rotate(${-3 + sigue(t, 0, 0, 1)}deg)`, background: "#FFF6E0", border: `6px solid ${TINTA}`, borderRadius: 10, padding: "2px 18px 6px", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA }}>{etiqueta}</div>
    </div>
  );
}

/* escudo del seguro */
function Escudo({ x, y, w = 360, sx = 1, sy = 1, giro = 0 }) {
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w * 1.15, width: w, height: w * 1.15, transform: `scale(${sx}, ${sy}) rotate(${giro}deg)`, transformOrigin: "50% 100%" }}>
      <svg width={w} height={w * 1.15} viewBox="0 0 100 115" style={{ overflow: "visible", filter: "drop-shadow(10px 14px 0 rgba(0,0,0,.3))" }}>
        <path d="M50 4 L92 18 L88 62 C84 88 66 102 50 111 C34 102 16 88 12 62 L8 18 Z" fill={VERDE} stroke={TINTA} strokeWidth="5" strokeLinejoin="round" />
        <path d="M50 14 L82 25 L79 60 C76 80 63 92 50 99 Z" fill="rgba(255,255,255,.18)" />
        <path d="M32 58 L45 71 L70 42" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "cien", desde: S(2) - 0.25, entra: "barrido" },
  { id: "solo", desde: S(3) - 0.2, entra: "corte" },
  { id: "fondo", desde: S(4) - 0.25, entra: "zoom" },
  { id: "paga", desde: S(5) - 0.2, entra: "barrido-izq" },
  { id: "felicidades", desde: S(6) - 0.15, entra: "zoom" },
  { id: "partes", desde: S(7) - 0.25, entra: "barrido" },
  { id: "cierre", desde: S(8) + 0.35, entra: "barrido" },
];

/* 1 · gancho */
function PlanoGancho({ t }) {
  const e = sale(rampa(t, 0.02, 0.3));
  const caida = clamp01((t - 0.9) / 0.35);
  const [sx, sy] = estira(t, 1.25, 0.3);
  return (
    <Fondo t={t}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 280, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${1.12 - 0.12 * e})` }}>
        <Texto3D tam={86} color="#fff" lado="#0A3A44">¿Y SI INVENTAS</Texto3D>
        <Texto3D tam={116} color={MANGO} lado="#8A5A00">UN SEGURO</Texto3D>
        <Texto3D tam={80} color="#fff" lado="#0A3A44">CON TUS AMIGOS?</Texto3D>
      </div>
      <SombraPro x={380} y={1180} w={260} op={0.45} />
      <Mascota esp={TOBY} x={380} y={1180} alto={360} t={t} cara={t > 1.3 ? "triste" : "tranquila"} bd={-40} />
      <SombraPro x={720} y={1180} w={160} op={0.4} />
      <Celular x={720} y={lerp(860, 1180, entraSale(caida))} w={150} op={t > 0.85 ? 1 : 0} grieta={rampa(t, 1.25, 0.25)} sx={sx} sy={sy} giro={(1 - caida) * 25} />
      <Acabado t={t} luz={[300, 700]} tono="rgba(180,255,235,.16)" vineta={0.55} />
    </Fondo>
  );
}

/* 2 · cien estudiantes, a uno se le rompe */
function PlanoCien({ t, t0 }) {
  const roto = W(2, "rompe", 0.1) - 0.1;
  const costo = W(2, "millón", 0.1) - 0.2;
  return (
    <Fondo t={t}>
      {Array.from({ length: 100 }, (_, k) => {
        const c = k % 10, f = Math.floor(k / 10);
        const ap = sale(rampa(t, t0 + 0.05 + (c + f) * 0.035, 0.25));
        const esEl = k === 47;
        const [sx, sy] = esEl ? estira(t, roto, 0.35) : [1, 1];
        return <Celular key={k} x={150 + c * 87} y={340 + f * 96 + 80} w={44 * ap} grieta={esEl ? rampa(t, roto, 0.25) : 0} sx={sx * (esEl && t > roto ? 1.25 : 1)} sy={sy * (esEl && t > roto ? 1.25 : 1)} />;
      })}
      {t > roto && <div style={{ position: "absolute", left: 150 + 7 * 87 - 70, top: 340 + 4 * 96 - 50, width: 140, height: 140, borderRadius: "50%", border: `8px solid ${CORAL}`, transform: `scale(${rebote(rampa(t, roto, 0.3))})` }} />}
      <Etiqueta x={540} y={1250} t={t} t0={costo} texto="arreglo: $1.000.000" color={CORAL} tam={56} />
      <Etiqueta x={540} y={250} t={t} t0={t0 + 0.2} texto="100 estudiantes" color="#BFF5E8" tam={50} />
      <Destello t={t} t0={roto} d={0.15} op={0.35} />
      <Acabado t={t} luz={[540, 700]} tono="rgba(180,255,235,.14)" vineta={0.5} />
    </Fondo>
  );
}

/* 3 · solo, el millón te quiebra: un billete gigante cae y aplasta */
function PlanoSolo({ t, t0 }) {
  const cae = t0 + 0.35;
  const p = clamp01((t - cae) / 0.3);
  const ap = t > cae + 0.3 ? Math.max(0, 0.28 * Math.exp(-(t - cae - 0.3) * 3)) + 0.08 : 0;
  const temblor = t > cae + 0.3 ? 16 * Math.exp(-(t - cae - 0.3) * 7) : 0;
  return (
    <Fondo t={t}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${temblor * Math.sin(t * 90)}px, ${temblor * Math.cos(t * 70)}px)` }}>
        <SombraPro x={540} y={1180} w={420 * (0.6 + 0.4 * p)} op={0.5} />
        <Mascota esp={TOBY} x={540} y={1180} alto={330} t={t} cara={t > cae + 0.3 ? "triste" : "tranquila"} aplasta={ap} bi={t > cae + 0.3 ? -150 : 0} bd={t > cae + 0.3 ? -150 : 0} />
        <div style={{ position: "absolute", left: 540, top: lerp(-500, 1180 - 330 * (1 - ap) - 150, entraSale(p)), transform: `translateX(-50%) rotate(${(1 - p) * -12 + sigue(t, cae + 0.3, 4, 10, 4)}deg)` }}>
          <div style={{ width: 640, height: 170, background: "linear-gradient(135deg, #9FE2B5, #5DBB84)", border: `9px solid ${TINTA}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 80, lineHeight: 1, color: TINTA, boxShadow: "0 18px 0 rgba(0,0,0,.3)" }}>−$1.000.000</div>
        </div>
      </div>
      <Etiqueta x={540} y={300} t={t} t0={W(3, "quiebra", 0.1) - 0.15} texto="solo: te quiebra" color={CORAL} tam={58} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(180,255,235,.14)" vineta={0.6} />
    </Fondo>
  );
}

/* 4 · cada uno pone 10.000 en el fondo */
function PlanoFondo({ t, t0 }) {
  const lanza = (k) => W(4, "pone", 0.1) - 0.1 + k * 0.2;
  const llegadas = AMIGOS.reduce((n, _, k) => n + (t > lanza(k) + 0.55 ? 1 : 0), 0);
  const cuenta = Math.round(lerp(0, 1000000, entraSale(clamp01((t - W(4, "fondo", 0.1) + 0.3) / 0.9))) / 10000) * 10000;
  const px = (k) => (k < 3 ? 130 + k * 130 : 690 + (k - 3) * 130);
  return (
    <Fondo t={t}>
      <SombraPro x={540} y={1120} w={400} op={0.5} />
      <Frasco x={540} y={1120} w={330} t={t} nivel={Math.min(1, llegadas / 6 + (cuenta / 1000000) * 0.3)} />
      {AMIGOS.map((esp, k) => <Mascota key={esp} esp={esp} x={px(k)} y={1330} alto={170} t={t} semilla={k} cara="feliz" salto={pulso(t, lanza(k) - 0.1, 0.3) * 30} />)}
      {AMIGOS.map((_, k) => <MonedaVuela key={k} t={t} t0={lanza(k)} d={0.55} a={[px(k), 1180]} b={[540, 760]} alto={260} w={70} />)}
      <Etiqueta x={540} y={290} t={t} t0={W(4, "diez", 0.1) - 0.2} texto="$10.000 cada uno" color={MANGO} tam={56} />
      {t > W(4, "fondo", 0.1) - 0.3 && <div style={{ position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: "#fff", textShadow: `0 6px 0 ${TINTA}` }}>{`$${cuenta.toLocaleString("es-CO")}`}</div>}
      <Acabado t={t} luz={[540, 800]} tono="rgba(180,255,235,.16)" vineta={0.55} />
    </Fondo>
  );
}

/* 5 · al que se le rompa, el fondo le paga: el frasco se echa atrás y vuelca hacia Toby */
function PlanoPaga({ t, t0 }) {
  const v = W(5, "paga", 0.1) - 0.3;
  const giro = anticipa(t, v, 0.2, 0.4) * 38;
  const cura = rampa(t, v + 1.0, 0.5);
  return (
    <Fondo t={t}>
      <SombraPro x={330} y={1180} w={380} op={0.5} />
      <Frasco x={330} y={1180} w={300} t={t} nivel={1 - 0.8 * rampa(t, v + 0.3, 0.6)} giro={giro} />
      {[0, 1, 2, 3, 4].map((k) => <MonedaVuela key={k} t={t} t0={v + 0.3 + k * 0.1} d={0.55} a={[420, 880]} b={[760, 1120]} alto={220} w={66} />)}
      <SombraPro x={770} y={1180} w={240} op={0.45} />
      <Mascota esp={TOBY} x={700} y={1180} alto={300} t={t} cara={cura > 0.5 ? "feliz" : "triste"} salto={pulso(t, v + 1.2, 0.35) * 40} bd={cura > 0.5 ? -120 : 0} />
      <Celular x={860} y={1180} w={110} grieta={1} cura={cura} brillo={cura} />
      {cura > 0 && <Destello t={t} t0={v + 1.0} d={0.2} op={0.4} />}
      <Etiqueta x={560} y={330} t={t} t0={W(5, "millón", 0.1) - 0.2} texto="el fondo paga $1.000.000" color={MANGO} tam={50} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(180,255,235,.16)" vineta={0.55} />
    </Fondo>
  );
}

/* 6 · ¡Felicidades! el frasco se vuelve escudo */
function PlanoFelicidades({ t, t0 }) {
  const hit = W(6, "felicidades", 0.2) - 0.05;
  const cae = W(6, "seguro", 0.1) - 0.3;
  const p = clamp01((t - cae) / 0.32);
  const [sx, sy] = estira(t, cae + 0.32, 0.3);
  const g = Math.max(0, t - hit);
  const temblor = t >= hit ? 12 * Math.exp(-g * 6) : 0;
  return (
    <Fondo t={t} tono={["#126070", "#08262E"]}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${temblor * Math.sin(t * 80)}px, ${temblor * Math.cos(t * 63)}px)` }}>
        <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${t * 10}deg at 50% 60%, rgba(200,255,235,.09) 0deg 9deg, transparent 9deg 22deg)` }} />
        <SombraPro x={540} y={1200} w={420} op={0.5} />
        {t < cae + 0.1 && <Frasco x={540} y={1200} w={300} t={t} nivel={0.3} />}
        {t > cae && <Escudo x={540} y={lerp(300, 1200, entraSale(p))} w={380} sx={sx} sy={sy} giro={sigue(t, cae + 0.32, 4, 9, 4)} />}
        {t > cae + 0.32 && (
          <div style={{ position: "absolute", left: 540, top: 1060, transform: `translateX(-50%) rotate(${-4 + sigue(t, cae + 0.4, 6, 10, 4)}deg) scale(${rebote(rampa(t, cae + 0.32, 0.3))})` }}>
            <div style={{ background: "#FFF6E0", border: `8px solid ${TINTA}`, borderRadius: 16, padding: "4px 30px 8px", fontFamily: "Sora", fontWeight: 800, fontSize: 72, color: TINTA, letterSpacing: 3, boxShadow: "0 12px 0 rgba(0,0,0,.35)" }}>SEGURO</div>
          </div>
        )}
        <Felicidades t={t} hit={hit} linea="acabas de crear un seguro" tLinea={W(6, "acabas", 0.1)} />
        <Confeti t={t} t0={hit} />
        <Mascota esp={TOBY} x={220} y={1340} alto={230} t={t} cara="estrellas" salto={pulso(t, hit, 0.4) * 50} bi={-70} bd={-70} />
      </div>
      <Destello t={t} t0={hit} d={0.25} op={0.6} />
      <Acabado t={t} luz={[540, 700]} tono="rgba(200,255,220,.22)" vineta={0.5} />
    </Fondo>
  );
}

/* 7 · las partes: prima → indemnización → mutualidad */
function PlanoPartes({ t, t0 }) {
  const tPri = W(7, "prima", 0.1) - 0.2, tInd = W(7, "indemnización", 0.1) - 0.2, tMut = W(7, "mutualidad", 0.1) - 0.25, tRep = W(7, "repartir", 0.1) - 0.15;
  const foco = t < tInd ? 0 : t < tRep ? 1 : 2;
  const dim = (k) => (foco === k ? 1 : 0.28);
  const px = (k) => 140 + k * 160;
  return (
    <Fondo t={t}>
      <SombraPro x={540} y={1040} w={380} op={0.45} />
      <Frasco x={540} y={1040} w={300} t={t} nivel={0.6} />
      <div style={{ opacity: dim(0) }}>
        <Mascota esp="conejo" x={200} y={1040} alto={240} t={t} cara="tranquila" />
        {[0, 1, 2].map((k) => <MonedaVuela key={k} t={t} t0={tPri + k * 0.35} d={0.5} a={[250, 820]} b={[540, 690]} alto={160} w={64} />)}
        <Etiqueta x={230} y={500} t={t} t0={tPri} texto="PRIMA" color={MANGO} tam={64} giro={-5} />
      </div>
      <div style={{ opacity: t < tInd - 0.1 ? 0.28 : dim(1) }}>
        <Mascota esp={TOBY} x={880} y={1040} alto={260} t={t} cara="feliz" />
        <Flecha p={rampa(t, tInd, 0.5)} d="M680 760 C730 700 790 710 830 780" color={VERDE} />
        <Etiqueta x={770} y={500} t={t} t0={tInd} texto="INDEMNIZACIÓN" color="#BFF5E8" tam={52} giro={4} />
      </div>
      {t > tRep - 0.2 && (
        <div style={{ opacity: rampa(t, tRep - 0.2, 0.3) }}>
          {AMIGOS.map((esp, k) => <Mascota key={esp} esp={esp} x={px(k)} y={1320} alto={160} t={t} semilla={k} cara="feliz" salto={pulso(t, tMut + k * 0.06, 0.3) * 24} />)}
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <path d={`M${px(0)} 1140 Q540 ${lerp(1140, 1070, entraSale(rampa(t, tRep, 0.5)))} ${px(5)} 1140`} fill="none" stroke={VERDE} strokeWidth="10" strokeLinecap="round" strokeDasharray="1 1" pathLength="1" strokeDashoffset={1 - entraSale(rampa(t, tRep, 0.5))} />
          </svg>
        </div>
      )}
      <Cartel y={240} p={rampa(t, tMut, 0.4)} titulo="MUTUALIDAD" sub="el golpe se reparte entre muchos" color={VERDE} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(180,255,235,.16)" vineta={0.55} />
    </Fondo>
  );
}

/* 8 · cierre: el amigo de las dos pantallas + planck */
function PlanoCierre({ t, t0 }) {
  const logo = rampa(t, E(8) + 0.25, 0.4);
  const fuera = Math.min(1, logo * 4);
  return (
    <Fondo t={t}>
      <div style={{ opacity: 1 - fuera }}>
        <SombraPro x={540} y={1180} w={300} op={0.5} />
        <Mascota esp="zorro" x={540} y={1180} alto={340} t={t} cara="triste" ladeo={sigue(t, t0 + 0.3, 6, 6, 2)} />
        {[0, 1].map((k) => <Celular key={k} x={330 + k * 420} y={1180} w={110} grieta={rampa(t, W(8, "dos", 0.1) - 0.1 + k * 0.2, 0.25)} giro={k ? 14 : -10} />)}
        <Etiqueta x={540} y={330} t={t} t0={W(8, "pantallas", 0.1) - 0.1} texto="2 pantallas este año" color={CORAL} tam={52} />
      </div>
      <Logo p={logo} y={760} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(180,255,235,.18)" vineta={0.55} />
    </Fondo>
  );
}

function pinta(pl, t) {
  const m = { gancho: PlanoGancho, cien: PlanoCien, solo: PlanoSolo, fondo: PlanoFondo, paga: PlanoPaga, felicidades: PlanoFelicidades, partes: PlanoPartes, cierre: PlanoCierre };
  const P = m[pl.id];
  return <P t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.4)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><PlanoGancho t={0.5} /></AbsoluteFill>;
}

export function InventaSeguro({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.45) => sfx.push({ t: Math.max(0, t), f, vol });
  fx(0, "p-whoosh-corto", 0.3); fx(0.05, "p-golpe-texto", 0.4); fx(0.9, "p-whoosh-corto", 0.25); fx(1.25, "p-error", 0.3);
  fx(PLANOS[1].desde - 0.05, "p-whoosh", 0.3);
  for (let k = 0; k < 8; k++) fx(PLANOS[1].desde + 0.05 + k * 0.08, k % 2 ? "p-tac" : "p-tic", 0.12);
  fx(W(2, "rompe", 0.1) - 0.1, "p-impacto", 0.4); fx(W(2, "millón", 0.1) - 0.2, "pop-suave", 0.35);
  fx(PLANOS[2].desde + 0.35, "p-whoosh-corto", 0.3); fx(PLANOS[2].desde + 0.65, "golpe", 0.5); fx(W(3, "quiebra", 0.1) - 0.15, "p-pop", 0.3);
  fx(PLANOS[3].desde - 0.05, "p-whoosh-corto", 0.3);
  for (let k = 0; k < 6; k++) { const l = W(4, "pone", 0.1) - 0.1 + k * 0.2; fx(l, "p-whoosh-corto", 0.12); fx(l + 0.55, "p-moneda", 0.3); }
  fx(W(4, "fondo", 0.1) - 0.3, "p-sube", 0.3);
  fx(PLANOS[4].desde - 0.05, "p-whoosh", 0.3); fx(W(5, "paga", 0.1) - 0.1, "p-caja", 0.3);
  for (let k = 0; k < 5; k++) fx(W(5, "paga", 0.1) + 0.55 + k * 0.1, "p-moneda", 0.25);
  fx(W(5, "paga", 0.1) + 0.7, "p-brillo", 0.35);
  fx(PLANOS[5].desde - 0.6, "p-riser", 0.3); fx(W(6, "felicidades", 0.2) - 0.05, "p-impacto", 0.6); fx(W(6, "felicidades", 0.2), "p-brillo", 0.4); fx(W(6, "seguro", 0.1) + 0.02, "golpe", 0.45);
  fx(PLANOS[6].desde - 0.05, "p-whoosh", 0.3);
  fx(W(7, "prima", 0.1) - 0.2, "pop-suave", 0.35); fx(W(7, "indemnización", 0.1) - 0.2, "pop-suave", 0.35); fx(W(7, "repartir", 0.1) - 0.15, "p-sube", 0.25); fx(W(7, "mutualidad", 0.1) - 0.25, "p-golpe-texto", 0.4);
  fx(PLANOS[7].desde - 0.05, "p-whoosh", 0.3); fx(W(8, "dos", 0.1) - 0.1, "p-error", 0.25); fx(W(8, "dos", 0.1) + 0.1, "p-error", 0.25); fx(E(8) + 0.25, "pop-suave", 0.4);
  return (
    <AbsoluteFill>
      <Reel T={T} planos={PLANOS} pinta={pinta} sfx={sfx} arte={ARTE_MARCA} musica={null} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} subY={1430} encima={() => <Bucle />} />
      {!sinSonido && <MusicaPro T={T} archivo="sfx/c-piano.wav" base={0.45} baja={0.28} />}
    </AbsoluteFill>
  );
}
export { VOZ };
