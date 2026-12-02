/*
 * Logística · LG-23 «El inventario de seguridad» (lg23-inventario-seguridad).
 * Una idea: el colchón se elige comparando costos, o con un nivel de servicio (Z × σ).
 * Render 2014, cap. 12, ejemplo 10 (David Rivera Optical: ROP 50, 6 pedidos, H 5 $, faltante 40 $; demanda en
 * la entrega 30-70 con prob. 0,2 0,2 0,3 0,2 0,1 → sin colchón 960 $, colchón 10 → 290 $, colchón 20 → 100 $;
 * ROP 70) y ejemplo 11 (hospital: media 350, σ 10, 95 % → Z 1,65 → seguridad 16,5 → ROP 366,5 ≈ 367).
 * Mismos datos que las actividades de Gen log26-inv-h09-seguridad y log26-inv-h10-z.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, miles, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Pizarron, Barras, Calculo, Tarjeta, Hoja, rampa, pulso, sale, lerp, clamp01 } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  sin: W(1, "Quedarse", 0.05), c40: W(1, "40", 0.25), c5: W(1, "5.", 0.55), vale: W(1, "vale", 0.85),
  optica: W(2, "óptica", 0.1), rop50: W(2, "50,", 0.4), varia: W(2, "varía:", 0.7), d70: W(2, "70.", 0.95),
  sinc: W(3, "Sin", 0.05), faltan: W(3, "faltan", 0.2), c960: W(3, "960", 0.85),
  c10: W(4, "10,", 0.2), c290: W(4, "290", 0.85),
  c20: W(5, "20,", 0.05), nunca: W(5, "nunca", 0.2), c100: W(5, "100", 0.85),
  gana: W(6, "Gana", 0.05), rop70: W(6, "70.", 0.95),
  meta: W(7, "meta:", 0.35), hospital: W(7, "hospital", 0.5), p95: W(7, "95", 0.8),
  z: W(8, "Z", 0.3), z165: W(8, "1,65.", 0.45), mas: W(8, "más", 0.75),
  rmas: W(9, "Más.", 0.05), seg: W(9, "seguridad:", 0.25), r165: W(9, "1,65", 0.6), r165b: W(9, "16,5.", 0.95),
  media: W(10, "350,", 0.3), r367: W(10, "367.", 0.95),
  ahora: W(11, "Ahora", 0.05),
};
const RETO = { t0: E(8) + 0.2, a: "Más colchón", b: "Menos colchón", gana: "a", y: 440, pregunta: "Más nivel de servicio…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.c960, f: 0.6 }, { t: M.c100, f: 0.5 }, { t: M.rop70, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.r367, f: 0.6 }];
const im = golpe(GOLPES);

const DEMS = [30, 40, 50, 60, 70], PROB = [0.2, 0.2, 0.3, 0.2, 0.1];

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "optica", desde: S(2) - 0.3, entra: "barrido" },
  { tipo: "hospital", desde: S(7) - 0.3, entra: "barrido-izq" },
  { tipo: "excel", desde: S(11) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* ═════ 1 · Faltar o sobrar ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.07, x: 540, y: 820 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="ÓPTICA" icono="👓">
      <Tarjeta x={290} y={260} w={440} ic="🚫👓" titulo="faltar: $40" sub="por cada marco que no hay" p={cierre ? 1 : rampa(t, M.c40 - 0.4, 0.3)} fondo="#FFE1D8" giro={-3} tam={52} />
      <Tarjeta x={790} y={260} w={440} ic="📦👓" titulo="sobrar: $5" sub="por cada marco guardado" p={cierre ? 1 : rampa(t, M.c5 - 0.4, 0.3)} fondo="#DDE3FF" giro={3} tam={52} />
      <Rotulo x={540} y={700} txt="¿cuánto colchón vale la pena?" p={cierre ? 1 : rampa(t, M.vale - 0.5, 0.3)} tam={46} fondo={MANGO} giro={-2} />
      <Actor esp="hamster-gorra" x={540} t={t} alto={300} cara={cierre ? "guino" : "tranquila"} cab={10 * pulso(t, M.vale - 0.2, 1.2)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 2–6 · Tres colchones y su costo ═════ */
function Optica({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(5), s: 1.03, x: 540, y: 950 }, { a: S(6), b: E(6), s: 1.05, x: 540, y: 900 }]);
  const col = t > M.c20 - 0.2 ? 20 : t > M.c10 - 0.3 ? 10 : 0;
  const rop = 50 + col;
  const falta = (k) => t > M.faltan - 0.2 && DEMS[k] > rop;
  const pBar = rampa(t, M.varia - 0.3, 0.5);
  const costos = [["sin colchón", 960, M.c960, ROJO3], ["colchón 10", 290, M.c290, MANGO], ["colchón 20", 100, M.c100, VERDE3]];
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="ÓPTICA" icono="👓">
      <Pizarron x={540} y={170} w={940} h={560} p={pBar} titulo="demanda durante la entrega">
        <Barras w={940} h={560} vals={PROB} max={0.34} pB={(k) => rampa(t, M.varia - 0.2 + k * 0.1, 0.4)} etiq={DEMS.map(String)} txt={(v) => `${Math.round(v * 100)} %`} color={(k) => (falta(k) ? ROJO3 : "#C9B79C")} top={130} />
        <div style={{ position: "absolute", left: 60 + ((rop - 20) / 50) * (940 - 120), top: 110, width: 0, height: 380, borderLeft: `8px dashed ${VERDE3}`, opacity: rampa(t, M.rop50 - 0.3, 0.3) }}>
          <div style={{ position: "absolute", left: -70, top: -50, width: 140, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 38, color: VERDE3 }}>ROP {rop}</div>
        </div>
      </Pizarron>
      {costos.map(([n, c, tt, color], i) => (
        <Calculo key={i} x={540} y={840 + i * 125} partes={n} res={`$${c}`} p={rampa(t, tt - 0.6, 0.3)} pr={rampa(t, tt - 0.3, 0.3)} tam={52} fondo={t > M.gana - 0.3 && i === 2 ? "#DDF3E6" : "#FFF6E0"} />
      ))}
      <Rotulo x={540} y={1240} txt="ROP = 50 + 20 = 70" p={rampa(t, M.rop70 - 0.5, 0.3)} tam={52} fondo={VERDE3} color="#fff" giro={-2} />
      <Actor esp="hamster-gorra" x={940} y={1560} t={t} alto={230} cara={t > M.gana ? "feliz" : t > M.c960 - 0.3 && t < S(4) ? "triste" : "tranquila"} bd={-40 * pulso(t, M.gana, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 7–10 · Nivel de servicio con Z ═════ */
function Hospital({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(9), b: E(10), s: 1.04, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  /* campana: media 350, σ 10; se sombrea el 95 % */
  const W0 = 900, H0 = 520, CX = 450;
  const xs = Array.from({ length: 81 }, (_, i) => 310 + i);
  const X = (v) => CX + (v - 350) * 10;
  const Y = (v) => 420 - 300 * Math.exp(-0.5 * ((v - 350) / 10) ** 2);
  const pC = rampa(t, M.hospital - 0.3, 0.8);
  const pS = rampa(t, M.p95 - 0.3, 0.6);
  const curva = xs.map((v, i) => `${i ? "L" : "M"}${X(v)},${Y(v)}`).join(" ");
  const sombra = `M${X(310)},420 ` + xs.filter((v) => v <= 366.5).map((v) => `L${X(v)},${Y(v)}`).join(" ") + ` L${X(366.5)},420 Z`;
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="HOSPITAL" icono="✚">
      <Pizarron x={540} y={170} w={W0} h={H0} p={pC} titulo="demanda durante la entrega">
        <svg width={W0} height={H0} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <path d={sombra} fill={VERDE3} opacity={0.35 * sale(pS)} />
          <path d={curva} fill="none" stroke={TINTA} strokeWidth={8} pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - sale(pC)} />
          <line x1={40} x2={W0 - 40} y1={420} y2={420} stroke={TINTA} strokeWidth={6} />
          <line x1={X(350)} x2={X(350)} y1={110} y2={420} stroke={AZUL3} strokeWidth={6} strokeDasharray="14 10" opacity={rampa(t, M.media - 0.3, 0.3)} />
          <line x1={X(366.5)} x2={X(366.5)} y1={110} y2={420} stroke={VERDE3} strokeWidth={8} opacity={rampa(t, M.r367 - 0.4, 0.3)} />
          <text x={X(350)} y={470} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={36} fill={AZUL3} opacity={rampa(t, M.media - 0.3, 0.3)}>350</text>
          <text x={X(366.5) + 20} y={470} textAnchor="start" fontFamily="Sora" fontWeight={800} fontSize={36} fill={VERDE3} opacity={rampa(t, M.r367 - 0.4, 0.3)}>367</text>
          <text x={X(340)} y={330} textAnchor="middle" fontFamily="Sora" fontWeight={800} fontSize={56} fill={VERDE3} opacity={sale(pS)}>95 %</text>
        </svg>
      </Pizarron>
      <div style={{ opacity: enReto ? 0 : 1 }}>
        <Tarjeta x={540} y={760} w={520} titulo="Z = 1,65" sub="para un servicio del 95 %" p={rampa(t, M.z - 0.3, 0.3)} tam={60} fondo="#DDE3FF" />
      </div>
      <Calculo x={540} y={1080} partes="seguridad = 1,65 × 10 =" res="16,5" p={rampa(t, M.seg - 0.3, 0.3)} pr={rampa(t, M.r165b - 0.3, 0.3)} tam={46} />
      <Calculo x={540} y={1210} partes="350 + 16,5 ≈" res="367" p={rampa(t, M.media - 0.4, 0.3)} pr={rampa(t, M.r367 - 0.3, 0.3)} tam={52} fondo="#DDF3E6" />
      <Rotulo x={540} y={1330} txt="más servicio → más Z → más colchón" p={rampa(t, M.rmas - 0.2, 0.3)} tam={38} fondo={MANGO} />
      <Actor esp="hamster-gorra" x={940} y={1560} t={t} alto={230} cara={t > M.r367 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.r367 - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 11 · Ahora tú ═════ */
function Excel({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 900 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="ÓPTICA" icono="👓">
      <Hoja x={540} y={170} titulo="Excel · la óptica" cols={["Colchón", "Guardar", "Faltantes", "Total"]} anchos={[230, 230, 260, 230]}
        filas={[["0", "$0", "$960", "$960"], ["10", "$50", "$240", "$290"], ["20", "$100", "$0", "$100"]]} p={rampa(t, S(11) - 0.3, 0.35)} pf={(i) => rampa(t, S(11) + i * 0.3, 0.3)} resalta={2} tam={52} />
      <Actor esp="hamster-gorra" x={860} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "optica") return <Optica t={t} />;
  if (p.tipo === "hospital") return <Hospital t={t} />;
  if (p.tipo === "excel") return <Excel t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(M.c40 - 0.4, "monedas", 0.3); fx(M.c5 - 0.4, "caja", 0.3); fx(M.vale - 0.5, "toc-grave", 0.3);
fx(S(2) - 0.3, "whoosh", 0.35); fx(M.rop50 - 0.3, "pop", 0.28); for (let k = 0; k < 5; k++) fx(M.varia - 0.2 + k * 0.1, "pop-suave", 0.2);
fx(M.faltan - 0.2, "golpe", 0.28); fx(M.c960 - 0.3, "monedas", 0.3); fx(M.c10 - 0.3, "sube", 0.25); fx(M.c290 - 0.3, "ding", 0.25);
fx(M.c20 - 0.3, "sube", 0.25); fx(M.c100 - 0.3, "ding", 0.28); fx(M.rop70 - 0.5, "ding-doble", 0.32);
fx(S(7) - 0.3, "whoosh", 0.35); fx(M.hospital - 0.3, "tiza-larga", 0.3); fx(M.p95 - 0.3, "pop", 0.28); fx(M.z - 0.3, "papel", 0.28);
sfxReto(fx, RETO.t0);
fx(M.r165b - 0.3, "ding", 0.3); fx(M.r367 - 0.3, "ding-doble", 0.32);
fx(S(11) - 0.3, "whoosh", 0.35); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(960|290|100|70\.|Z|1,65\.?|16,5\.?|367\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG23 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg23-inventario-seguridad.mp3", golpes: GOLPES, reto: RETO });
