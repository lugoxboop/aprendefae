/*
 * inventa-banco · «¿Y si inventas un banco en 30 segundos?» (2-dic-2026). Voz: David.
 * Formato «problema → pasos simples → ¡Felicidades, has creado X! → sus partes» (Mateo, 2-dic).
 * Estilo «diorama»: escenario con piso en perspectiva, luz cálida lateral, sombras de contacto y
 * proyectadas, objetos con volumen. Aplica la lista de principios de animaciones.md: squash &
 * stretch en cada moneda que cae, anticipación antes de cerrar la caja fuerte, follow-through en
 * letreros y etiquetas colgantes, todo en arcos y con entrada y salida suaves, un foco por plano.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mascota, TINTA, CREMA, MANGO, AZUL } from "../../comun/base.jsx";
import { Reel } from "../../comun/Reel.jsx";
import { crearTiempo, clamp01, lerp, suave, sale, rampa, rebote, pulso, FPS } from "../../comun/tiempo.js";
import { Logo, CORAL, VERDE, ARTE_MARCA } from "../../comun/marca.jsx";
import { Acabado, SombraPro, Polvo, Texto3D, Destello, MusicaPro, azar, estira, anticipa, sigue, entraSale, arco } from "../../comun/pro.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.2, 0.15, 0.15, 0.15, 0.3, 0.3, 0.3], cola: 1.8, recorta: true, ritmo: 1.08 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro", VECINO = "hamster-gorra";
const ORO = "#F7C844", ORO_O = "#B8860B";
const NOCHE = ["#2B2350", "#16112E"];

/* ── piezas ── */

/* escenario: cielo, piso en perspectiva con baldosas que se pierden al fondo, luz cálida */
function Escenario({ t, tono = NOCHE, piso = 1180, children }) {
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: `linear-gradient(${tono[0]}, ${tono[1]})` }}>
      <div style={{ position: "absolute", left: -300, right: -300, top: piso, height: 1100, transformOrigin: "50% 0", transform: "perspective(900px) rotateX(62deg)", background: "repeating-linear-gradient(90deg, rgba(255,255,255,.06) 0 2px, transparent 2px 120px), repeating-linear-gradient(0deg, rgba(255,255,255,.06) 0 2px, transparent 2px 120px), linear-gradient(#3A2F63, #241C45)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: piso - 6, height: 12, background: "linear-gradient(rgba(255,220,160,.35), transparent)", filter: "blur(4px)" }} />
      <Polvo t={t} n={16} color="255,225,170" zona={[80, 300, 920, 900]} />
      {children}
    </AbsoluteFill>
  );
}

/* moneda con canto (volumen) */
function Moneda({ x, y, w = 90, giro = 0, sx = 1, sy = 1, op = 1 }) {
  const h = w * 0.34;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w, height: h * 2, opacity: op, transform: `rotate(${giro}deg) scale(${sx}, ${sy})`, transformOrigin: "50% 100%" }}>
      <div style={{ position: "absolute", left: 0, top: h * 0.35, width: w, height: h * 1.3, borderRadius: "50%", background: ORO_O, border: `5px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h * 1.3, borderRadius: "50%", background: `radial-gradient(circle at 35% 35%, #FFF1B8, ${ORO})`, border: `5px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: w * 0.3, color: ORO_O }}>$</div>
    </div>
  );
}

/* moneda que vuela en arco de a → b y se aplasta al llegar (squash & stretch) */
function MonedaVuela({ t, t0, d = 0.6, a, b, alto = 260, w = 80 }) {
  if (t < t0) return null;
  const p = clamp01((t - t0) / d);
  const [x, y] = arco(p, a, b, alto);
  const [sx, sy] = p >= 1 ? estira(t, t0 + d, 0.35, 0.4) : [1 - 0.12 * Math.sin(Math.PI * p), 1 + 0.18 * Math.sin(Math.PI * p)];
  if (p >= 1 && t > t0 + d + 0.45) return null;
  return <Moneda x={x} y={y} w={w} giro={p * 360 * (p < 1 ? 1 : 0)} sx={sx} sy={sy} />;
}

/* caja fuerte con volumen; la puerta gira (con anticipación) */
function Caja({ x, y, w = 420, t, puerta = 0, brillo = 0, monedas = 0 }) {
  const h = w * 1.05, lado = w * 0.22;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h, width: w + lado, height: h + lado }}>
      {/* lado (profundidad) */}
      <div style={{ position: "absolute", left: w - 4, top: lado * 0.5, width: lado, height: h, background: "linear-gradient(90deg, #4A5068, #2E3246)", border: `7px solid ${TINTA}`, transform: "skewY(-30deg)", transformOrigin: "0 0" }} />
      <div style={{ position: "absolute", left: lado * 0.5, top: -lado * 0.5 + 6, width: w, height: lado, background: "#6A7290", border: `7px solid ${TINTA}`, transform: "skewX(-55deg)", transformOrigin: "0 100%" }} />
      {/* interior con monedas */}
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, background: "linear-gradient(#20233A, #12141F)", border: `8px solid ${TINTA}`, borderRadius: 10, overflow: "hidden" }}>
        {Array.from({ length: Math.round(monedas) }, (_, k) => (
          <Moneda key={k} x={60 + (k % 5) * 72 + (Math.floor(k / 5) % 2) * 36} y={h - 30 - Math.floor(k / 5) * 34} w={70} />
        ))}
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 70%, rgba(247,200,68,${0.35 * brillo}), transparent 70%)` }} />
      </div>
      {/* puerta */}
      <div style={{ position: "absolute", left: 0, top: 0, width: w, height: h, transformOrigin: "0 50%", transform: `perspective(1400px) rotateY(${-100 * puerta}deg)`, background: "linear-gradient(135deg, #8A93B5, #5B6385)", border: `8px solid ${TINTA}`, borderRadius: 10, boxShadow: "inset 0 0 0 18px rgba(0,0,0,.12)" }}>
        <div style={{ position: "absolute", left: w / 2 - 80, top: h / 2 - 80, width: 160, height: 160, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #DDE2F2, #8D95B5)", border: `8px solid ${TINTA}`, transform: `rotate(${t * 40}deg)` }}>
          {[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: 72, top: -10, width: 16, height: 180, background: TINTA, borderRadius: 8, transform: `rotate(${k * 45}deg)` }} />)}
        </div>
        <div style={{ position: "absolute", right: 26, top: h / 2 - 50, width: 26, height: 100, background: "#C9CED8", border: `6px solid ${TINTA}`, borderRadius: 10 }} />
      </div>
    </div>
  );
}

/* tienda del vecino: toldo a rayas y letrero que se mece (follow-through) */
function Tienda({ x, y, t, abierta = 0, golpe = -9 }) {
  const mece = sigue(t, golpe, 8, 9, 3);
  return (
    <div style={{ position: "absolute", left: x - 200, top: y - 380, width: 400, height: 380 }}>
      <div style={{ position: "absolute", left: 20, top: 110, width: 360, height: 270, background: "linear-gradient(#F6E7C8, #E2CCA0)", border: `8px solid ${TINTA}`, borderRadius: 8 }} />
      <div style={{ position: "absolute", left: 0, top: 70, width: 400, height: 90, background: `repeating-linear-gradient(90deg, ${CORAL} 0 50px, #FFF6E0 50px 100px)`, border: `8px solid ${TINTA}`, borderRadius: "10px 10px 40px 40px" }} />
      <div style={{ position: "absolute", left: 60, top: 190, width: 130, height: 190, background: abierta ? "linear-gradient(#FFE9A8, #F7C844)" : "#3A3550", border: `7px solid ${TINTA}`, boxShadow: abierta ? "0 0 40px rgba(247,200,68,.8)" : "none" }} />
      <div style={{ position: "absolute", left: 220, top: 200, width: 130, height: 100, background: abierta ? "#BFE8FF" : "#2E2A45", border: `7px solid ${TINTA}` }} />
      <div style={{ position: "absolute", left: 120, top: -10, width: 160, height: 70, transformOrigin: "50% -30px", transform: `rotate(${mece}deg)` }}>
        <div style={{ position: "absolute", left: 30, top: -30, width: 4, height: 30, background: TINTA }} />
        <div style={{ position: "absolute", right: 30, top: -30, width: 4, height: 30, background: TINTA }} />
        <div style={{ width: 160, height: 70, background: abierta ? VERDE : "#8A8FA3", border: `6px solid ${TINTA}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 30, color: "#fff" }}>{abierta ? "ABIERTO" : "CERRADO"}</div>
      </div>
    </div>
  );
}

/* etiqueta colgante que entra con anticipación y se mece al llegar */
function Etiqueta({ x, y, t, t0, texto, color = MANGO, tam = 54, giro = -3 }) {
  if (t < t0 - 0.2) return null;
  const a = anticipa(t, t0, 0.15, 0.3);
  const mece = sigue(t, t0 + 0.3, 6, 12, 5);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, ${(1 - a) * -40}px) scale(${0.6 + 0.4 * Math.max(0, a)}) rotate(${giro + mece}deg)`, opacity: clamp01(a * 3 + 0.6), transformOrigin: "50% 0" }}>
      <div style={{ background: color, border: `7px solid ${TINTA}`, borderRadius: 18, padding: "8px 26px 12px", fontFamily: "Sora", fontWeight: 800, fontSize: tam, color: TINTA, whiteSpace: "nowrap", boxShadow: "0 12px 0 rgba(0,0,0,.3)" }}>{texto}</div>
    </div>
  );
}

/* flecha curva dibujándose */
function Flecha({ p, d, color = "#fff", ancho = 12 }) {
  if (p <= 0) return null;
  return (
    <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <path d={d} fill="none" stroke={TINTA} strokeWidth={ancho + 10} strokeLinecap="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - entraSale(p)} />
      <path d={d} fill="none" stroke={color} strokeWidth={ancho} strokeLinecap="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - entraSale(p)} />
    </svg>
  );
}

/* cronómetro del gancho */
function Cronometro({ x, y, t, w = 230 }) {
  const seg = Math.max(0, 30 - Math.floor(t * 4));
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - w / 2, width: w, height: w }}>
      <div style={{ position: "absolute", left: w / 2 - 22, top: -34, width: 44, height: 40, background: "#C9CED8", border: `6px solid ${TINTA}`, borderRadius: 8 }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #FFFFFF, #DDE2F2)", border: `10px solid ${TINTA}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: w * 0.34, color: CORAL }}>{seg}s</div>
    </div>
  );
}

const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "problema", desde: S(2) - 0.25, entra: "barrido" },
  { id: "junta", desde: S(3) - 0.25, entra: "zoom" },
  { id: "presta", desde: S(4) - 0.2, entra: "barrido-izq" },
  { id: "paga", desde: S(5) - 0.2, entra: "corte" },
  { id: "felicidades", desde: S(6) - 0.15, entra: "zoom" },
  { id: "partes", desde: S(7) - 0.25, entra: "barrido" },
  { id: "cierre", desde: S(8) + 0.45, entra: "barrido" },
];

/* 1 · gancho: el reto, con cronómetro y el lote vacío */
function PlanoGancho({ t }) {
  const e = (k) => sale(rampa(t, 0.02 + k * 0.1, 0.3));
  const [sx, sy] = estira(t, 0.3, 0.3);
  return (
    <Escenario t={t}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 290, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, transform: `scale(${1.12 - 0.12 * e(0)})` }}>
        <Texto3D tam={88} color="#fff" lado="#5A3FA0">¿Y SI INVENTAS</Texto3D>
        <Texto3D tam={112} color={ORO} lado={ORO_O}>UN BANCO</Texto3D>
        <Texto3D tam={88} color="#fff" lado="#5A3FA0">EN 30 SEGUNDOS?</Texto3D>
      </div>
      <Cronometro x={820} y={820} t={t} />
      {/* lote vacío: el contorno del banco que todavía no existe */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <path d="M300 1180 L300 880 L540 760 L780 880 L780 1180" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="8" strokeDasharray="22 18" strokeDashoffset={-t * 60} />
      </svg>
      <SombraPro x={430} y={1180} w={260} op={0.45} />
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(430px, 1180px) scale(${sx}, ${sy}) translate(-430px, -1180px)` }}>
        <Mascota esp={TOBY} x={430} y={1180} alto={360} t={t} cara="tranquila" bd={-60 + 10 * Math.sin(t * 6)} />
      </div>
      <Acabado t={t} luz={[300, 700]} tono="rgba(255,210,150,.22)" vineta={0.55} />
    </Escenario>
  );
}

/* 2 · el problema: tú con plata quieta, el vecino sin plata */
function PlanoProblema({ t, t0 }) {
  const tu = rampa(t, t0 + 0.15, 0.35), vec = rampa(t, W(2, "vecino", 0.2) - 0.15, 0.35);
  const burbuja = rampa(t, W(2, "negocio", 0.2) - 0.1, 0.35);
  const [sx, sy] = estira(t, W(2, "vecino", 0.2) + 0.15, 0.25);
  return (
    <Escenario t={t}>
      {/* tú: la alcancía llena */}
      <SombraPro x={300} y={1180} w={240} op={0.45} />
      <Mascota esp={TOBY} x={300} y={1180} alto={330} t={t} cara="tranquila" op={tu} />
      {[0, 1, 2, 3, 4].map((k) => <Moneda key={k} x={170 + (k % 3) * 40} y={1180 - Math.floor(k / 3) * 30 - 4} w={84} op={tu} />)}
      <Etiqueta x={300} y={420} t={t} t0={t0 + 0.4} texto="plata quieta" color="#BFE8FF" />
      {/* vecino */}
      <Tienda x={790} y={1180} t={t} golpe={W(2, "vecino", 0.2)} />
      <div style={{ position: "absolute", left: 0, top: 0, opacity: vec, transform: `translate(700px, 1180px) scale(${sx}, ${sy}) translate(-700px, -1180px)` }}>
        <Mascota esp={VECINO} x={700} y={1180} alto={280} t={t} cara="triste" semilla={2} />
      </div>
      {burbuja > 0 && (
        <div style={{ position: "absolute", left: 600, top: 520, width: 300, height: 190, transform: `scale(${rebote(burbuja)})`, transformOrigin: "30% 100%" }}>
          <div style={{ position: "absolute", inset: 0, background: "#fff", border: `7px solid ${TINTA}`, borderRadius: 90, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: TINTA }}>¿y el $?</div>
          <div style={{ position: "absolute", left: 60, top: 196, width: 36, height: 36, borderRadius: "50%", background: "#fff", border: `6px solid ${TINTA}` }} />
        </div>
      )}
      <Acabado t={t} luz={[300, 800]} tono="rgba(255,210,150,.2)" vineta={0.55} />
    </Escenario>
  );
}

/* 3 · juntas la plata de 100 personas: monedas en arco hacia la caja fuerte */
const AHORRADORES = ["conejo", "gato", "panda", "zorro", "huron", "perro"];
function PlanoJunta({ t, t0 }) {
  const lanza = (k) => W(3, "plata", 0.1) - 0.2 + k * 0.22;
  const caen = AHORRADORES.reduce((n, _, k) => n + (t > lanza(k) + 0.55 ? 1 : 0), 0);
  const cuenta = Math.round(lerp(1, 100, entraSale(clamp01((t - W(3, "cien", 0.1) + 0.2) / 0.8))));
  return (
    <Escenario t={t}>
      <SombraPro x={540} y={1120} w={460} op={0.5} />
      <Caja x={540} y={1120} w={400} t={t} puerta={1} monedas={Math.min(15, caen * 2.5)} brillo={caen / 6} />
      {AHORRADORES.map((esp, k) => {
        const x = 120 + (k % 3) * 120 + (k >= 3 ? 700 - 120 : 0), y = k % 3 === 1 ? 1330 : 1300;
        const salta = pulso(t, lanza(k) - 0.1, 0.3) * 30;
        return <Mascota key={esp} esp={esp} x={k >= 3 ? 620 + (k - 3) * 140 : 140 + k * 140} y={1330} alto={170} t={t} semilla={k} cara="feliz" salto={salta} />;
      })}
      {AHORRADORES.map((_, k) => <MonedaVuela key={k} t={t} t0={lanza(k)} d={0.55} a={[k >= 3 ? 620 + (k - 3) * 140 : 140 + k * 140, 1180]} b={[540, 900]} alto={300} />)}
      <Etiqueta x={540} y={330} t={t} t0={W(3, "cien", 0.1) - 0.2} texto={`${cuenta} personas`} color={MANGO} tam={64} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,210,150,.22)" vineta={0.55} />
    </Escenario>
  );
}

/* 4 · le prestas al vecino y le cobras un poquito */
function PlanoPresta({ t, t0 }) {
  const sale1 = W(4, "prestas", 0.1);
  const vuelve = W(4, "cobras", 0.1);
  const abre = t > sale1 + 0.7 ? 1 : 0;
  return (
    <Escenario t={t}>
      <SombraPro x={330} y={1180} w={400} op={0.5} />
      <Caja x={330} y={1180} w={340} t={t} puerta={1} monedas={12} brillo={0.6} />
      <Tienda x={800} y={1180} t={t} abierta={abre} golpe={sale1 + 0.7} />
      <Mascota esp={VECINO} x={720} y={1210} alto={240} t={t} cara={abre ? "feliz" : "tranquila"} semilla={2} salto={pulso(t, sale1 + 0.7, 0.35) * 30} />
      {[0, 1, 2].map((k) => <MonedaVuela key={k} t={t} t0={sale1 + k * 0.12} d={0.6} a={[330, 900]} b={[760, 1000]} alto={280} w={70} />)}
      {/* de vuelta: lo prestado + un poquito (una moneda más) */}
      {[0, 1, 2, 3].map((k) => <MonedaVuela key={"v" + k} t={t} t0={vuelve + k * 0.14} d={0.6} a={[760, 1000]} b={[330, 920]} alto={240} w={k === 3 ? 90 : 70} />)}
      <Flecha p={rampa(t, sale1 - 0.1, 0.6)} d="M380 760 C520 640 700 640 800 760" color="#BFE8FF" />
      <Etiqueta x={590} y={520} t={t} t0={sale1} texto="préstamo" color="#BFE8FF" />
      <Etiqueta x={560} y={1290} t={t} t0={vuelve + 0.2} texto="+ un poquito" color={MANGO} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,210,150,.22)" vineta={0.55} />
    </Escenario>
  );
}

/* 5 · a los que guardaron les pagas menos: dos barras, 12 % vs 4 % */
function PlanoPaga({ t, t0 }) {
  const b1 = sale(rampa(t, t0 + 0.2, 0.5)), b2 = sale(rampa(t, W(5, "pagas", 0.1) - 0.1, 0.5));
  const dif = rampa(t, W(5, "cobras", 0.3), 0.5);
  const barra = (x, h, p, col, txt, lbl) => (
    <div style={{ position: "absolute", left: x - 120, top: 1150 - h * p, width: 240, height: h * p, background: `linear-gradient(90deg, ${col}, ${col}CC)`, border: `8px solid ${TINTA}`, borderRadius: "16px 16px 0 0", boxShadow: "14px 0 0 rgba(0,0,0,.25)" }}>
      {p > 0.6 && <div style={{ position: "absolute", left: 0, right: 0, top: -96, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 80, color: "#fff", textShadow: `0 6px 0 ${TINTA}` }}>{txt}</div>}
      <div style={{ position: "absolute", left: -40, right: -40, top: h * p + 26, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: "#fff" }}>{lbl}</div>
    </div>
  );
  return (
    <Escenario t={t} piso={1150}>
      {barra(330, 560, b1, CORAL, "12 %", "cobras")}
      {barra(750, 190, b2, "#6FD3FF", "4 %", "pagas")}
      {dif > 0 && (
        <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
          <path d={`M470 590 L870 590 M870 590 L870 ${lerp(590, 960, entraSale(dif))}`} stroke={ORO} strokeWidth="10" strokeDasharray="20 14" fill="none" />
        </svg>
      )}
      <Etiqueta x={540} y={330} t={t} t0={W(5, "menos", 0.2)} texto="cobras más de lo que pagas" color={MANGO} tam={50} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: "Inter", fontWeight: 800, fontSize: 30, color: "rgba(255,255,255,.55)" }}>tasas de ejemplo</div>
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,210,150,.2)" vineta={0.55} />
    </Escenario>
  );
}

/* 6 · ¡Felicidades! la caja fuerte se vuelve banco: columnas que suben, letrero que cae y rebota */
function PlanoFelicidades({ t, t0 }) {
  const hit = W(6, "felicidades", 0.2) - 0.05;
  const sube = entraSale(clamp01((t - t0 - 0.05) / 0.6));
  const letrero = W(6, "banco", 0.1) - 0.25;
  const cae = clamp01((t - letrero) / 0.35);
  const [sx, sy] = estira(t, letrero + 0.35, 0.3);
  const mece = sigue(t, letrero + 0.35, 5, 10, 4);
  const g = Math.max(0, t - hit);
  const temblor = t >= hit ? 14 * Math.exp(-g * 6) : 0;
  return (
    <Escenario t={t} tono={["#3A2A70", "#16112E"]}>
      <div style={{ position: "absolute", inset: 0, transform: `translate(${temblor * Math.sin(t * 80)}px, ${temblor * Math.cos(t * 63)}px)` }}>
        <AbsoluteFill style={{ background: `repeating-conic-gradient(from ${t * 10}deg at 50% 62%, rgba(255,220,140,.10) 0deg 9deg, transparent 9deg 22deg)` }} />
        <SombraPro x={540} y={1200} w={720} op={0.5} />
        {/* edificio */}
        <div style={{ position: "absolute", left: 200, top: 1200 - 520 * sube, width: 680, height: 520 * sube, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, bottom: 0, width: 680, height: 60, background: "#E8DFC8", border: `8px solid ${TINTA}` }} />
          {[0, 1, 2, 3].map((k) => <div key={k} style={{ position: "absolute", left: 60 + k * 160, bottom: 60, width: 80, height: 330, background: "linear-gradient(90deg, #FFFFFF, #D9D0B8)", border: `7px solid ${TINTA}` }} />)}
          <div style={{ position: "absolute", left: 0, bottom: 390, width: 680, height: 50, background: "#E8DFC8", border: `8px solid ${TINTA}` }} />
        </div>
        <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, opacity: sube }}>
          <path d={`M180 ${1200 - 520 * sube + 6} L540 ${1200 - 520 * sube - 170} L900 ${1200 - 520 * sube + 6} Z`} fill="#F4ECD6" stroke={TINTA} strokeWidth="8" strokeLinejoin="round" />
        </svg>
        {/* letrero BANCO: cae con estiramiento y se mece */}
        {t > letrero && (
          <div style={{ position: "absolute", left: 540, top: lerp(-200, 735, entraSale(cae)), transform: `translateX(-50%) scale(${sx}, ${sy}) rotate(${mece}deg)`, transformOrigin: "50% 0" }}>
            <div style={{ background: AZUL, border: `8px solid ${TINTA}`, borderRadius: 16, padding: "6px 34px 10px", fontFamily: "Sora", fontWeight: 800, fontSize: 76, color: "#fff", letterSpacing: 4, boxShadow: "0 14px 0 rgba(0,0,0,.35)" }}>BANCO</div>
          </div>
        )}
        <div style={{ position: "absolute", left: 0, right: 0, top: 270, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${t >= hit ? (g < 0.18 ? 1.8 - 0.8 * sale(g / 0.18) : 1 + 0.03 * Math.sin(g * 5)) : 0})` }}>
          <Texto3D tam={108} color={ORO} lado={ORO_O} prof={12}>¡FELICIDADES!</Texto3D>
          <div style={{ marginTop: 12, fontFamily: "Sora", fontWeight: 800, fontSize: 54, color: "#fff", textShadow: `0 5px 0 ${TINTA}`, opacity: rampa(t, W(6, "acabas", 0.1), 0.3) }}>acabas de crear un banco</div>
        </div>
        {/* confeti: cae en arcos, gira, se asienta */}
        {t > hit && Array.from({ length: 40 }, (_, k) => {
          const g2 = t - hit, x0 = 540 + (azar(k) - 0.5) * 300, vx = (azar(k + 9) - 0.5) * 1400, vy = -900 - azar(k + 3) * 700;
          const x = x0 + vx * g2 * 0.6, y = 600 + vy * g2 + 1400 * g2 * g2;
          if (y > 1900) return null;
          return <div key={k} style={{ position: "absolute", left: x, top: y, width: 18, height: 30, background: [ORO, CORAL, "#6FD3FF", VERDE, "#fff"][k % 5], border: `3px solid ${TINTA}`, transform: `rotate(${g2 * 500 * (k % 2 ? 1 : -1) + k * 30}deg) scaleX(${Math.cos(g2 * 12 + k)})` }} />;
        })}
        <Mascota esp={TOBY} x={300} y={1330} alto={240} t={t} cara="estrellas" salto={pulso(t, hit, 0.4) * 50} bi={-70} bd={-70} />
      </div>
      <Destello t={t} t0={hit} d={0.25} op={0.7} />
      <Acabado t={t} luz={[540, 700]} tono="rgba(255,210,120,.28)" vineta={0.5} />
    </Escenario>
  );
}

/* 7 · las partes, una a la vez (staging): depósito → crédito → margen */
function PlanoPartes({ t, t0 }) {
  const tDep = W(7, "depósito", 0.1) - 0.15, tCre = W(7, "crédito", 0.1) - 0.15, tDif = W(7, "diferencia", 0.1) - 0.15, tMar = W(7, "margen", 0.1) - 0.2;
  const foco = t < tCre ? 0 : t < tDif ? 1 : 2;
  const dim = (k) => (foco === k ? 1 : 0.3);
  return (
    <Escenario t={t}>
      {/* banco al centro, ahorradores a la izquierda, vecino a la derecha; ampliado ×1.4 para que llene el cuadro */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(540px, 860px) scale(${1.4 + 0.03 * suave(clamp01((t - t0) / 6))}) translate(-540px, -860px)` }}>
      <div style={{ position: "absolute", left: 390, top: 700, width: 300, height: 260 }}>
        <div style={{ position: "absolute", left: 0, bottom: 0, width: 300, height: 200, background: "#F4ECD6", border: `7px solid ${TINTA}` }}>
          {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 30 + k * 90, top: 30, width: 40, height: 150, background: "#fff", border: `5px solid ${TINTA}` }} />)}
        </div>
        <svg width="300" height="80" style={{ position: "absolute", left: 0, top: -10 }}><path d="M0 70 L150 0 L300 70 Z" fill="#F4ECD6" stroke={TINTA} strokeWidth="7" /></svg>
      </div>
      <SombraPro x={540} y={960} w={340} op={0.4} />
      <div style={{ opacity: dim(0) }}>
        {[0, 1, 2].map((k) => <Mascota key={k} esp={AHORRADORES[k]} x={205 + k * 60} y={1000} alto={125} t={t} semilla={k} cara="tranquila" />)}
        <Flecha p={rampa(t, tDep, 0.5)} d="M330 870 C350 810 370 805 390 825" color="#6FD3FF" />
        <Etiqueta x={345} y={610} t={t} t0={tDep} texto="DEPÓSITO" color="#6FD3FF" tam={38} giro={-5} />
      </div>
      <div style={{ opacity: t < tCre - 0.1 ? 0.3 : dim(1) }}>
        <Mascota esp={VECINO} x={800} y={1000} alto={160} t={t} cara="feliz" semilla={2} />
        <Flecha p={rampa(t, tCre, 0.5)} d="M690 820 C720 790 750 800 770 860" color={CORAL} />
        <Etiqueta x={740} y={610} t={t} t0={tCre} texto="CRÉDITO" color={CORAL} tam={38} giro={4} />
      </div>
      </div>
      {t > tDif - 0.2 && (
        <div style={{ position: "absolute", left: 540, top: 1085, transform: `translateX(-50%) scale(${rebote(rampa(t, tDif, 0.4))})` }}>
          <div style={{ background: MANGO, border: `8px solid ${TINTA}`, borderRadius: 24, padding: "8px 34px 12px", textAlign: "center", boxShadow: "0 14px 0 rgba(0,0,0,.35)" }}>
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 64, color: TINTA, transform: `scale(${t > tMar ? 1 + 0.35 * (1 - rampa(t, tMar, 0.25)) : 1})` }}>{t > tMar ? "= MARGEN" : "tu ganancia"}</div>
            <div style={{ fontFamily: "Sora", fontWeight: 800, fontSize: 40, color: TINTA, whiteSpace: "nowrap" }}>lo que cobras − lo que pagas</div>
          </div>
        </div>
      )}
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,210,150,.2)" vineta={0.55} />
    </Escenario>
  );
}

/* 8 · cierre: la bóveda casi vacía (la plata está prestada) + Mándaselo + planck */
function PlanoCierre({ t, t0 }) {
  const abre = anticipa(t, t0 + 0.4, 0.2, 0.5);
  const vuela = rampa(t, t0 + 0.55, 1.0);
  const logo = rampa(t, E(8) + 0.25, 0.4);
  const fuera = Math.min(1, logo * 4);
  const [px, py] = arco(vuela, [640, 760], [1200, 300], 200);
  return (
    <Escenario t={t}>
      <div style={{ opacity: 1 - fuera }}>
        <SombraPro x={540} y={1160} w={460} op={0.5} />
        <Caja x={540} y={1160} w={400} t={t} puerta={Math.max(0, abre)} monedas={2} brillo={0.2} />
        <Etiqueta x={540} y={330} t={t} t0={W(8, "bóveda", 0.1)} texto="casi todo está prestado" color="#BFE8FF" tam={50} />
        <Mascota esp={TOBY} x={240} y={1300} alto={260} t={t} cara="guino" bd={-60} />
      </div>
      {vuela > 0 && vuela < 1 && (
        <svg width="140" height="140" viewBox="0 0 24 24" style={{ position: "absolute", left: px - 70, top: py - 70, transform: `rotate(${-20 - 20 * vuela}deg)`, filter: "drop-shadow(0 14px 10px rgba(0,0,0,.3))" }}>
          <path d="M2 11 L22 3 L15 21 L11 13 Z" fill="#fff" stroke={TINTA} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M11 13 L22 3" stroke={TINTA} strokeWidth="1.4" />
        </svg>
      )}
      <Logo p={logo} y={760} />
      <Acabado t={t} luz={[540, 800]} tono="rgba(255,210,150,.22)" vineta={0.55} />
    </Escenario>
  );
}

function pinta(pl, t) {
  const m = { gancho: PlanoGancho, problema: PlanoProblema, junta: PlanoJunta, presta: PlanoPresta, paga: PlanoPaga, felicidades: PlanoFelicidades, partes: PlanoPartes, cierre: PlanoCierre };
  const P = m[pl.id];
  return <P t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.4)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><PlanoGancho t={0.5} /></AbsoluteFill>;
}

export function InventaBanco({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.45) => sfx.push({ t: Math.max(0, t), f, vol });
  fx(0, "p-whoosh-corto", 0.3); fx(0.05, "p-golpe-texto", 0.4); fx(0.3, "pop-suave", 0.35);
  for (let k = 0; k < 6; k++) fx(0.3 + k * 0.25, k % 2 ? "p-tac" : "p-tic", 0.2);
  fx(PLANOS[1].desde - 0.05, "p-whoosh", 0.3); fx(W(2, "vecino", 0.2) + 0.15, "pop-suave", 0.35); fx(W(2, "negocio", 0.2) - 0.1, "p-pop", 0.3);
  fx(PLANOS[2].desde - 0.05, "p-whoosh-corto", 0.3);
  for (let k = 0; k < 6; k++) { const l = W(3, "plata", 0.1) - 0.2 + k * 0.22; fx(l, "p-whoosh-corto", 0.15); fx(l + 0.55, "p-moneda", 0.35); }
  fx(W(3, "cien", 0.1) - 0.2, "p-sube", 0.3);
  fx(PLANOS[3].desde - 0.05, "p-whoosh", 0.3);
  for (let k = 0; k < 3; k++) fx(W(4, "prestas", 0.1) + k * 0.12 + 0.6, "p-moneda", 0.3);
  fx(W(4, "prestas", 0.1) + 0.7, "campana", 0.3);
  for (let k = 0; k < 4; k++) fx(W(4, "cobras", 0.1) + k * 0.14 + 0.6, "p-moneda", 0.3);
  fx(PLANOS[4].desde - 0.05, "p-whoosh-corto", 0.3); fx(PLANOS[4].desde + 0.25, "p-sube", 0.3); fx(W(5, "pagas", 0.1), "p-sube", 0.25);
  fx(PLANOS[5].desde - 0.6, "p-riser", 0.3); fx(W(6, "felicidades", 0.2) - 0.05, "p-impacto", 0.6); fx(W(6, "felicidades", 0.2), "p-brillo", 0.4);
  fx(W(6, "banco", 0.1) + 0.1, "golpe", 0.45);
  fx(PLANOS[6].desde - 0.05, "p-whoosh", 0.3);
  fx(W(7, "depósito", 0.1) - 0.15, "pop-suave", 0.35); fx(W(7, "crédito", 0.1) - 0.15, "pop-suave", 0.35); fx(W(7, "diferencia", 0.1) - 0.15, "p-pop", 0.3); fx(W(7, "margen", 0.1) - 0.2, "p-golpe-texto", 0.4);
  fx(PLANOS[7].desde - 0.05, "p-whoosh", 0.3); fx(PLANOS[7].desde + 0.4, "p-caja", 0.35);
  fx(PLANOS[7].desde + 0.55, "p-whoosh-corto", 0.35); fx(E(8) + 0.25, "pop-suave", 0.4);
  return (
    <AbsoluteFill>
      <Reel T={T} planos={PLANOS} pinta={pinta} sfx={sfx} arte={ARTE_MARCA} musica={null} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} subY={1430} encima={() => <Bucle />} />
      {!sinSonido && <MusicaPro T={T} archivo="sfx/c-piano.wav" base={0.45} baja={0.28} />}
    </AbsoluteFill>
  );
}
export { VOZ };
