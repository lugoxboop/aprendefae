/*
 * precio-900 · «¿Por qué todo cuesta 19.900?» (3-dic-2026). Voz: Isabel.
 * Formato «problema → pasos → ¡Felicidades, has creado X! → cómo se llama y la prueba» (Mateo, 2-dic).
 * Estilo «tienda»: pared vino con repisas, luz de vitrina, etiquetas de precio colgantes.
 * Principios de animaciones.md: las cifras giran como odómetro (slow in/out), la etiqueta cuelga y
 * se mece (follow-through), el ojo barre de izquierda a derecha y se frena en el primer dígito
 * (staging), el sello cae con squash, las barras del experimento suben con overshoot.
 * Fuentes: Thomas y Morwitz (2005); Anderson y Simester (2003), HBR.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mascota, TINTA, MANGO, AZUL } from "../../comun/base.jsx";
import { Reel } from "../../comun/Reel.jsx";
import { crearTiempo, clamp01, lerp, sale, rampa, rebote, pulso, FPS } from "../../comun/tiempo.js";
import { Logo, CORAL, VERDE, ARTE_MARCA } from "../../comun/marca.jsx";
import { Acabado, SombraPro, Polvo, Texto3D, Destello, MusicaPro, azar, estira, anticipa, sigue, entraSale, arco } from "../../comun/pro.jsx";
import { Etiqueta, Flecha, Confeti, Felicidades, Cartel, ORO, ORO_O } from "../../comun/diorama.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.25, 0.2, 0.25, 0.3, 0.3, 0.3], cola: 1.8, recorta: true, ritmo: 1.08 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro";

/* la tienda: pared vino, repisas con cajitas, piso de madera y luz de vitrina */
function Tienda({ t, children, luz = [540, 500] }) {
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "linear-gradient(#7A2E35, #3E141A)" }}>
      <AbsoluteFill style={{ background: "repeating-linear-gradient(90deg, rgba(255,255,255,.035) 0 6px, transparent 6px 90px)" }} />
      {[400].map((y, f) => (
        <div key={y}>
          {Array.from({ length: 7 }, (_, k) => <div key={k} style={{ position: "absolute", left: 20 + k * 150 + (f ? 60 : 0), top: y - 70 - azar(k + f * 7) * 40, width: 100, height: 70 + azar(k + f * 7) * 40, background: ["#F2C14E", "#7FB7E8", "#A7D98A", "#E8A27F", "#C9A2F2"][(k + f) % 5], border: `6px solid ${TINTA}`, borderRadius: 8, opacity: 0.4 }} />)}
          <div style={{ position: "absolute", left: -20, right: -20, top: y, height: 26, background: "#B9835A", border: `6px solid ${TINTA}`, boxShadow: "0 18px 20px rgba(0,0,0,.35)" }} />
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 1180, height: 800, background: "repeating-linear-gradient(90deg, #A8704A 0 140px, #95613F 140px 280px)", borderTop: `10px solid ${TINTA}` }} />
      <Polvo t={t} n={14} color="255,225,190" zona={[80, 200, 920, 1100]} />
      {children}
    </AbsoluteFill>
  );
}

/* cifra que gira como odómetro de `de` a `a` con progreso p */
function Odometro({ de, a, p, tam = 150, color = TINTA }) {
  const n = Math.max(de.length, a.length);
  const D = de.padStart(n, " "), A = a.padStart(n, " ");
  return (
    <div style={{ display: "flex", fontFamily: "Sora", fontWeight: 800, fontSize: tam, lineHeight: 1, color, fontVariantNumeric: "tabular-nums" }}>
      {Array.from({ length: n }, (_, k) => {
        const cambia = D[k] !== A[k];
        const q = cambia ? entraSale(clamp01((p - k * 0.06) / 0.6)) : 0;
        return (
          <div key={k} style={{ position: "relative", height: tam, overflow: "hidden", width: D[k] === "." || A[k] === "." ? tam * 0.3 : tam * 0.62 }}>
            <div style={{ transform: `translateY(${-q * tam}px)` }}>
              <div style={{ height: tam, textAlign: "center" }}>{D[k]}</div>
              <div style={{ height: tam, textAlign: "center" }}>{A[k]}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* etiqueta de precio colgante */
function PrecioTag({ x, y, t, golpe = -9, children, w = 560, color = "#FFF6E0", giro = -4 }) {
  const mece = sigue(t, golpe, 7, 9, 2.6);
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, transformOrigin: "50% -90px", transform: `rotate(${giro + mece}deg)` }}>
      <svg width={w} height="100" style={{ position: "absolute", left: 0, top: -96, overflow: "visible" }}><path d={`M${w / 2} 0 L${w * 0.18} 96 M${w / 2} 0 L${w * 0.82} 96`} stroke={TINTA} strokeWidth="6" /></svg>
      <div style={{ position: "relative", background: color, border: `9px solid ${TINTA}`, borderRadius: 26, padding: "26px 30px 30px", boxShadow: "14px 18px 0 rgba(0,0,0,.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "absolute", left: 26, top: 26, width: 30, height: 30, borderRadius: "50%", border: `7px solid ${TINTA}` }} />
        {children}
      </div>
    </div>
  );
}

/* calculadora científica con volumen */
function Calculadora({ x, y, w = 260, t }) {
  const h = w * 1.5;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h }}>
      <div style={{ position: "absolute", left: 14, top: 14, width: w, height: h, borderRadius: 26, background: "rgba(0,0,0,.35)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 26, background: "linear-gradient(160deg, #4A5068, #2E3246)", border: `8px solid ${TINTA}` }}>
        <div style={{ position: "absolute", left: 22, right: 22, top: 26, height: 70, borderRadius: 10, background: "#BFD9B4", border: `6px solid ${TINTA}`, fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, textAlign: "right", padding: "6px 12px" }}>{Math.floor(t * 3) % 2 ? "3.1416" : "2+2=4"}</div>
        {Array.from({ length: 16 }, (_, k) => <div key={k} style={{ position: "absolute", left: 22 + (k % 4) * ((w - 44) / 4), top: 120 + Math.floor(k / 4) * ((h - 150) / 4), width: (w - 44) / 4 - 10, height: (h - 150) / 4 - 12, borderRadius: 10, background: k % 4 === 3 ? CORAL : "#C9CED8", border: `5px solid ${TINTA}` }} />)}
      </div>
    </div>
  );
}

const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "vende", desde: S(2) - 0.25, entra: "barrido" },
  { id: "quita", desde: S(3) - 0.2, entra: "zoom" },
  { id: "lee", desde: S(4) - 0.25, entra: "corte" },
  { id: "felicidades", desde: S(5) - 0.15, entra: "zoom" },
  { id: "nombre", desde: S(6) - 0.25, entra: "barrido" },
  { id: "vestido", desde: W(6, "experimento", 0.5) - 0.3, entra: "barrido-izq" },
  { id: "cierre", desde: S(7) - 0.2, entra: "barrido" },
];

/* 1 · gancho: dos etiquetas, una al lado de la otra */
function PlanoGancho({ t }) {
  const e = (k) => sale(rampa(t, 0.02 + k * 0.15, 0.35));
  return (
    <Tienda t={t}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${1.12 - 0.12 * e(0)})` }}>
        <Texto3D tam={84} color="#fff" lado="#3E141A">¿POR QUÉ TODO</Texto3D>
        <Texto3D tam={124} color={MANGO} lado="#8A5A00">CUESTA .900?</Texto3D>
      </div>
      <div style={{ opacity: e(1) }}><PrecioTag x={260} y={680} t={t} golpe={0.2} w={400} giro={-6}><div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 80, color: VERDE }}>$19.900</div></PrecioTag></div>
      <div style={{ opacity: e(2) }}><PrecioTag x={820} y={700} t={t} golpe={0.35} w={400} giro={5}><div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 80, color: CORAL }}>$20.000</div></PrecioTag></div>
      <div style={{ position: "absolute", left: 540, top: 720, transform: `translateX(-50%) scale(${rebote(rampa(t, 0.7, 0.3))})`, fontFamily: "Sora", fontWeight: 800, fontSize: 70, color: "#fff", textShadow: `0 6px 0 ${TINTA}` }}>vs</div>
      <SombraPro x={540} y={1180} w={240} op={0.45} />
      <Mascota esp={TOBY} x={540} y={1180} alto={330} t={t} cara="tranquila" ladeo={6 * Math.sin(t * 2)} />
      <Acabado t={t} luz={[540, 600]} tono="rgba(255,220,170,.22)" vineta={0.55} />
    </Tienda>
  );
}

/* 2 · vendes tu calculadora: quieres 20.000 */
function PlanoVende({ t, t0 }) {
  const cae = W(2, "calculadora", 0.3) - 0.3;
  const p = clamp01((t - cae) / 0.3);
  const [sx, sy] = estira(t, cae + 0.3, 0.25);
  const precio = W(2, "veinte", 0.2) - 0.2;
  return (
    <Tienda t={t}>
      <div style={{ position: "absolute", left: 250, top: 1020, width: 580, height: 160, background: "linear-gradient(#E9C79A, #C99A66)", border: `9px solid ${TINTA}`, borderRadius: 12 }} />
      <SombraPro x={540} y={1030} w={260} op={0.45} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "540px 1030px", transform: `translateY(${lerp(-700, 0, entraSale(p))}px) scale(${sx}, ${sy})` }}>
        <Calculadora x={540} y={1030} w={280} t={t} />
      </div>
      <Mascota esp={TOBY} x={190} y={1220} alto={320} t={t} cara="feliz" bd={-110} />
      {t > precio - 0.3 && <PrecioTag x={700} y={360} t={t} golpe={precio} w={440} giro={4}><div style={{ transform: `scale(${rebote(rampa(t, precio, 0.3))})`, fontFamily: "Sora", fontWeight: 800, fontSize: 90, color: TINTA }}>$20.000</div></PrecioTag>}
      <Acabado t={t} luz={[540, 600]} tono="rgba(255,220,170,.22)" vineta={0.55} />
    </Tienda>
  );
}

/* 3 · le quitas 100: la cifra gira de 20.000 a 19.900 y sale una moneda de $100 */
function PlanoQuita({ t, t0 }) {
  const gira = W(3, "diecinueve", 0.1) - 0.25;
  const p = clamp01((t - gira) / 0.9);
  const sale1 = W(3, "cien", 0.2) - 0.1;
  const q = clamp01((t - sale1) / 0.7);
  const [mx, my] = arco(q, [540, 760], [900, 1150], 260);
  return (
    <Tienda t={t}>
      <PrecioTag x={540} y={560} t={t} golpe={gira + 0.5} w={760} giro={-2}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 170, color: TINTA }}>$</div>
          <Odometro de="20.000" a="19.900" p={p} tam={170} color={p > 0.5 ? VERDE : TINTA} />
        </div>
      </PrecioTag>
      {q > 0 && q < 1 && <div style={{ position: "absolute", left: mx - 70, top: my - 70, width: 140, height: 140, borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, #F2F2F2, #A9AEB8)`, border: `7px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA, transform: `rotate(${q * 540}deg)` }}>100</div>}
      <Etiqueta x={540} y={300} t={t} t0={sale1} texto="solo −$100" color={MANGO} tam={60} />
      <Mascota esp={TOBY} x={250} y={1240} alto={300} t={t} cara="guino" bd={-80} />
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,220,170,.22)" vineta={0.55} />
    </Tienda>
  );
}

/* 4 · el ojo barre de izquierda a derecha y se clava en el 19 */
function PlanoLee({ t, t0 }) {
  const barre = W(4, "izquierda", 0.1) - 0.2;
  const b = entraSale(clamp01((t - barre) / 0.9));
  const clava = W(4, "diecinueve", 0.2) - 0.2;
  const redondea = W(4, "redondea", 0.2) - 0.2;
  const glow = rampa(t, clava, 0.3);
  return (
    <Tienda t={t}>
      <div style={{ position: "absolute", left: 90, top: 470, width: 900, height: 260, background: "#FFF6E0", border: `10px solid ${TINTA}`, borderRadius: 30, boxShadow: "16px 20px 0 rgba(0,0,0,.3)", display: "flex", alignItems: "center", justifyContent: "center", gap: 0, fontFamily: "Sora", fontWeight: 800, fontSize: 190, color: TINTA }}>
        <span style={{ color: glow > 0 ? CORAL : TINTA, transform: `scale(${1 + 0.15 * glow})`, display: "inline-block", textShadow: glow ? `0 0 ${40 * glow}px rgba(231,111,81,.8)` : "none" }}>19</span>
        <span style={{ opacity: 1 - 0.6 * glow }}>.900</span>
      </div>
      {/* barrido del ojo */}
      {t > barre - 0.1 && <div style={{ position: "absolute", left: lerp(110, 860, b), top: 470, width: 18, height: 260, background: "rgba(111,211,255,.85)", boxShadow: "0 0 30px rgba(111,211,255,.9)", opacity: 1 - glow }} />}
      <div style={{ position: "absolute", left: lerp(90, 820, b), top: 340, width: 120, height: 100, transform: `scale(${rebote(rampa(t, barre - 0.2, 0.3))})` }}>
        <svg width="120" height="100" viewBox="0 0 120 100"><path d="M6 50 Q60 0 114 50 Q60 100 6 50 Z" fill="#fff" stroke={TINTA} strokeWidth="7" /><circle cx={60 + 14 * Math.sin(t * 2)} cy="50" r="20" fill={TINTA} /></svg>
      </div>
      {/* cerebro que redondea hacia abajo */}
      {t > redondea - 0.2 && (
        <div style={{ position: "absolute", left: 540, top: 820, transform: `translateX(-50%) scale(${rebote(rampa(t, redondea, 0.35))})` }}>
          <div style={{ background: "#fff", border: `8px solid ${TINTA}`, borderRadius: 60, padding: "18px 40px", fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: TINTA, whiteSpace: "nowrap" }}>«19 y algo» ⬇</div>
        </div>
      )}
      <Mascota esp="conejo" x={540} y={1300} alto={260} t={t} cara="tranquila" cab={lerp(-12, 12, b)} />
      <Acabado t={t} luz={[540, 600]} tono="rgba(255,220,170,.2)" vineta={0.55} />
    </Tienda>
  );
}

/* 5 · ¡Felicidades! sello «precio psicológico» sobre la etiqueta */
function PlanoFelicidades({ t, t0 }) {
  const hit = W(5, "felicidades", 0.2) - 0.05;
  const sello = W(5, "psicológico", 0.1) - 0.25;
  const p = clamp01((t - sello) / 0.25);
  const g = Math.max(0, t - hit);
  const temblor = t >= hit ? 12 * Math.exp(-g * 6) : 0;
  return (
    <Tienda t={t}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${temblor * Math.sin(t * 80)}px, ${temblor * Math.cos(t * 63)}px)` }}>
        <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${t * 10}deg at 50% 60%, rgba(255,220,140,.08) 0deg 9deg, transparent 9deg 22deg)` }} />
        <PrecioTag x={540} y={720} t={t} golpe={sello + 0.25} w={640} giro={-3}>
          <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 140, color: VERDE }}>$19.900</div>
        </PrecioTag>
        {t > sello && (
          <div style={{ position: "absolute", left: 540, top: 1040, transform: `translate(-50%, -50%) rotate(-8deg) scale(${lerp(2.4, 1, entraSale(p)) * (p >= 1 ? estira(t, sello + 0.25, 0.25)[0] : 1)})`, opacity: p }}>
            <div style={{ border: `10px solid ${CORAL}`, borderRadius: 18, padding: "6px 26px 10px", fontFamily: "Sora", fontWeight: 800, fontSize: 62, color: CORAL, background: "rgba(255,246,224,.85)", whiteSpace: "nowrap" }}>PRECIO PSICOLÓGICO</div>
          </div>
        )}
        <Felicidades t={t} hit={hit} linea="acabas de crear un" tLinea={W(5, "acabas", 0.1)} y={250} />
        <Confeti t={t} t0={hit} y0={650} />
        <Mascota esp={TOBY} x={150} y={1370} alto={230} t={t} cara="estrellas" salto={pulso(t, hit, 0.4) * 50} bi={-70} bd={-70} />
      </div>
      <Destello t={t} t0={hit} d={0.25} op={0.6} />
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,220,140,.26)" vineta={0.5} />
    </Tienda>
  );
}

/* 6 · el nombre: efecto del dígito izquierdo */
function PlanoNombre({ t, t0 }) {
  const tNom = W(6, "dígito", 0.1) - 0.35;
  const dig = (txt, k) => {
    const ap = rebote(rampa(t, t0 + 0.1 + k * 0.08, 0.3));
    const primero = k === 0;
    return <div key={k} style={{ width: 176, height: 236, background: primero ? MANGO : "#FFF6E0", border: `9px solid ${TINTA}`, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 170, color: TINTA, transform: `scale(${ap * (primero ? 1 + 0.12 * rampa(t, tNom, 0.3) : 0.92)})`, opacity: primero ? 1 : 0.55 + 0.45 * (1 - rampa(t, tNom, 0.3)), boxShadow: "10px 12px 0 rgba(0,0,0,.3)" }}>{txt}</div>;
  };
  return (
    <Tienda t={t}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 600, display: "flex", justifyContent: "center", gap: 14 }}>{["1", "9", "9", "0", "0"].map(dig)}</div>
            <Cartel y={260} p={rampa(t, tNom, 0.4)} titulo="DÍGITO IZQUIERDO" sub="el primer número pesa más" color={MANGO} />
      <Mascota esp={TOBY} x={540} y={1300} alto={280} t={t} cara="tranquila" cab={-8} />
      <Acabado t={t} luz={[540, 600]} tono="rgba(255,220,170,.2)" vineta={0.55} />
    </Tienda>
  );
}

/* 7 · el experimento: mismo vestido, USD 34 contra USD 39 */
function PlanoVestido({ t, t0 }) {
  const t34 = W(6, "treinta", 0.3, 1) - 0.3, t39 = W(6, "nueve", 0.3) - 0.3;
  const gana = W(6, "cuatro", 0.3) + 0.1;
  const Vestido = ({ x, color }) => (
    <svg width="250" height="325" viewBox="0 0 100 130" style={{ position: "absolute", left: x - 125, top: 340, overflow: "visible", filter: "drop-shadow(10px 12px 0 rgba(0,0,0,.3))" }}>
      <path d="M38 6 L30 30 L36 44 L14 124 L86 124 L64 44 L70 30 L62 6 Q50 18 38 6 Z" fill={color} stroke={TINTA} strokeWidth="4" strokeLinejoin="round" />
      <path d="M36 44 L64 44" stroke={TINTA} strokeWidth="4" />
    </svg>
  );
  const barra = (x, h, p, col, txt) => (
    <div style={{ position: "absolute", left: x - 120, top: 1180 - h * rebote(p), width: 240, height: h * rebote(p), background: col, border: `8px solid ${TINTA}`, borderRadius: "16px 16px 0 0", boxShadow: "12px 0 0 rgba(0,0,0,.25)" }}>
      {p > 0.5 && <div style={{ position: "absolute", left: -40, right: -40, top: 16, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: "#fff", textShadow: `0 4px 0 ${TINTA}` }}>{txt}</div>}
    </div>
  );
  const p39 = rampa(t, t39 + 0.3, 0.6), p34 = rampa(t, gana - 0.4, 0.5);
  return (
    <Tienda t={t}>
      <div style={{ opacity: rampa(t, t34, 0.3) }}>
        <Vestido x={300} color="#7FB7E8" />
        <PrecioTag x={300} y={720} t={t} golpe={t34} w={260} giro={-5}><div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 76, color: TINTA }}>$34</div></PrecioTag>
      </div>
      <div style={{ opacity: rampa(t, t39, 0.3) }}>
        <Vestido x={780} color="#7FB7E8" />
        <PrecioTag x={780} y={720} t={t} golpe={t39} w={260} giro={5}><div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 76, color: VERDE }}>$39</div></PrecioTag>
      </div>
      {barra(300, 110, p34, "#8D95B5", "vendió")}
      {barra(780, 220, p39, VERDE, "vendió más")}
      {p39 > 0.8 && <div style={{ position: "absolute", left: 780 - 60, top: 1180 - 220 - 110, fontSize: 90, transform: `scale(${rebote(rampa(t, t39 + 0.9, 0.3))})` }}>👑</div>}
      <Etiqueta x={540} y={250} t={t} t0={t0 + 0.2} texto="mismo vestido" color="#BFE8FF" tam={56} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,.6)" }}>Anderson y Simester, 2003 · dólares</div>
      <Acabado t={t} luz={[540, 600]} tono="rgba(255,220,170,.2)" vineta={0.55} />
    </Tienda>
  );
}

/* 8 · cierre: el que «no se deja engañar» con el carrito lleno de .900 + planck */
function PlanoCierre({ t, t0 }) {
  const logo = rampa(t, E(7) + 0.25, 0.4);
  const fuera = Math.min(1, logo * 4);
  return (
    <Tienda t={t}>
      <div style={{ opacity: 1 - fuera }}>
        <SombraPro x={540} y={1200} w={420} op={0.5} />
        <Mascota esp="zorro-corbata" x={380} y={1200} alto={360} t={t} cara="racha" bi={-40} bd={-40} />
        <div style={{ position: "absolute", left: 560, top: 960, width: 300, height: 200, border: `9px solid ${TINTA}`, borderTop: "none", borderRadius: "0 0 20px 20px", background: "repeating-linear-gradient(90deg, transparent 0 40px, rgba(42,30,23,.4) 40px 46px)" }} />
        {["9.900", "4.900", "29.900", "1.900"].map((p, k) => {
          const ap = rebote(rampa(t, W(7, "novecientos", 0.2) - 0.6 + k * 0.12, 0.3));
          return <div key={k} style={{ position: "absolute", left: 570 + (k % 2) * 140, top: 880 - Math.floor(k / 2) * 80, transform: `scale(${ap}) rotate(${(azar(k) - 0.5) * 30}deg)`, background: "#FFF6E0", border: `6px solid ${TINTA}`, borderRadius: 12, padding: "2px 14px", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: VERDE }}>{p}</div>;
        })}
        <Etiqueta x={540} y={330} t={t} t0={W(7, "engaña", 0.1) - 0.2} texto="«a mí no me engañan»" color={MANGO} tam={52} />
      </div>
      <Logo p={logo} y={760} />
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,220,170,.22)" vineta={0.55} />
    </Tienda>
  );
}

function pinta(pl, t) {
  const m = { gancho: PlanoGancho, vende: PlanoVende, quita: PlanoQuita, lee: PlanoLee, felicidades: PlanoFelicidades, nombre: PlanoNombre, vestido: PlanoVestido, cierre: PlanoCierre };
  const P = m[pl.id];
  return <P t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.4)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><PlanoGancho t={0.6} /></AbsoluteFill>;
}

export function Precio900({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.45) => sfx.push({ t: Math.max(0, t), f, vol });
  fx(0, "p-whoosh-corto", 0.3); fx(0.05, "p-golpe-texto", 0.4); fx(0.2, "pop-suave", 0.3); fx(0.35, "pop-suave", 0.3); fx(0.7, "p-pop", 0.3);
  fx(PLANOS[1].desde - 0.05, "p-whoosh", 0.3); fx(W(2, "calculadora", 0.3), "golpe", 0.35); fx(W(2, "veinte", 0.2) - 0.2, "pop-suave", 0.35);
  fx(PLANOS[2].desde - 0.05, "p-whoosh-corto", 0.3);
  for (let k = 0; k < 6; k++) fx(W(3, "diecinueve", 0.1) - 0.25 + k * 0.1, "p-tic", 0.18);
  fx(W(3, "cien", 0.2) - 0.1, "p-moneda", 0.35);
  fx(PLANOS[3].desde - 0.05, "p-whoosh-corto", 0.3); fx(W(4, "izquierda", 0.1) - 0.2, "desliza", 0.3); fx(W(4, "diecinueve", 0.2) - 0.2, "p-beep", 0.3); fx(W(4, "redondea", 0.2) - 0.2, "p-pop", 0.3);
  fx(PLANOS[4].desde - 0.6, "p-riser", 0.3); fx(W(5, "felicidades", 0.2) - 0.05, "p-impacto", 0.6); fx(W(5, "felicidades", 0.2), "p-brillo", 0.4); fx(W(5, "psicológico", 0.1), "c-sello", 0.5);
  fx(PLANOS[5].desde - 0.05, "p-whoosh", 0.3);
  for (let k = 0; k < 5; k++) fx(PLANOS[5].desde + 0.1 + k * 0.08, "pop-suave", 0.12);
  fx(W(6, "dígito", 0.1) - 0.35, "p-golpe-texto", 0.4);
  fx(PLANOS[6].desde - 0.05, "p-whoosh", 0.3); fx(W(6, "nueve", 0.3), "p-sube", 0.3); fx(W(6, "nueve", 0.3) + 0.6, "campana", 0.35); fx(W(6, "cuatro", 0.3) - 0.3, "p-sube", 0.2);
  fx(PLANOS[7].desde - 0.05, "p-whoosh", 0.3);
  for (let k = 0; k < 4; k++) fx(W(7, "novecientos", 0.2) - 0.6 + k * 0.12, "pop-suave", 0.15);
  fx(E(7) + 0.25, "pop-suave", 0.4);
  return (
    <AbsoluteFill>
      <Reel T={T} planos={PLANOS} pinta={pinta} sfx={sfx} arte={ARTE_MARCA} musica={null} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} subY={1430} encima={() => <Bucle />} />
      {!sinSonido && <MusicaPro T={T} archivo="sfx/c-piano.wav" base={0.45} baja={0.28} />}
    </AbsoluteFill>
  );
}
export { VOZ };
