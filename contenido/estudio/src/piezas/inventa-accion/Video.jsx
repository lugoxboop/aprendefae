/*
 * inventa-accion · «¿Y si inventas una acción?» (Cuaderno, 3-dic-2026). Voz: David.
 * Formato «problema → pasos simples → ¡Felicidades, has creado X! → sus partes» (Mateo, 2-dic).
 * El negocio de empanadas se dibuja como una tableta que se parte en 10; cada pedazo se va a un
 * amigo; la ganancia se reparte en una torta de 10 tajadas. Cierre con la firma de planck.
 * Principios: el trazo del lápiz da el ritmo (snappy), los stickers caen con squash, los pedazos se
 * despegan con anticipación y viajan en arco, una idea por plano. Fuentes en fuentes.md.
 */
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { crearTiempo, clamp01, lerp, suave, sale, rampa, pulso, FPS } from "../../comun/tiempo.js";
import {
  ReelCuaderno, volumenPiano, Plano, Escritorio, Hoja, Escrito, Resalta, Garabato, circuloMano, flechaMano,
  Sticker, Pegado, PostIt, SelloTinta, FirmaPlanck, aDos, azar,
  GRAFITO, BOLI, AMARILLO, ROSA, VERDE_R, ROJO, CELDA,
} from "../../comun/cuaderno.jsx";
import { arco, anticipa } from "../../comun/pro.jsx";
import DATOS, { VOZ } from "./tiempos.js";

export const T = crearTiempo(DATOS, { extra: [0.0, 0.2, 0.2, 0.25, 0.25, 0.3, 0.3, 0.3], cola: 2.6, recorta: true, ritmo: 1.06 });
export const DURACION = T.DURACION_S;
const { S, E, W } = T;
const TOBY = "perro";
const CELDA_AZUL = [16, 2];
const escribe = (t, t0, d) => rampa(t, t0, d);
const AMIGOS = ["conejo", "gato", "panda", "zorro", "huron"];
/* la tableta del negocio: 5 × 2 pedazos */
const TX = 200, TY = 560, PW = 136, PH = 150;
const pedazo = (k) => [TX + (k % 5) * PW, TY + Math.floor(k / 5) * PH];

const PLANOS = [
  { id: "gancho", desde: 0, entra: "corte" },
  { id: "horno", desde: S(2) - 0.35, entra: "hoja" },
  { id: "parte", desde: S(3) - 0.3, entra: "desliza" },
  { id: "vende", desde: S(4) - 0.3, entra: "desliza" },
  { id: "reparte", desde: S(5) - 0.3, entra: "hoja" },
  { id: "felicidades", desde: S(6) - 0.2, entra: "desliza" },
  { id: "partes", desde: S(7) - 0.3, entra: "hoja" },
  { id: "cierre", desde: S(8) - 0.35, entra: "hoja" },
];

/* empanada dibujada (sticker) */
const Empanada = ({ w = 220 }) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 200 124" style={{ overflow: "visible" }}>
    <path d="M10 112 Q10 8 100 8 Q190 8 190 112 Z" fill="#F2B53A" stroke={GRAFITO} strokeWidth="7" strokeLinejoin="round" />
    <path d="M30 70 Q60 40 100 38" fill="none" stroke="rgba(255,255,255,.6)" strokeWidth="8" strokeLinecap="round" />
    {Array.from({ length: 9 }, (_, k) => { const a = Math.PI + ((k + 1) / 10) * Math.PI; return <circle key={k} cx={100 + Math.cos(a) * 88} cy={112 + Math.sin(a) * 96} r="4" fill="#B06B12" />; })}
    <path d="M10 112 L190 112" stroke={GRAFITO} strokeWidth="7" strokeLinecap="round" />
  </svg>
);

/* horno (sticker) */
const Horno = ({ luz = 0 }) => (
  <div style={{ width: 300, height: 250, borderRadius: 26, background: "linear-gradient(#D6DAE4, #A9AEBC)", border: `7px solid ${GRAFITO}`, position: "relative" }}>
    <div style={{ position: "absolute", left: 26, top: 60, width: 190, height: 160, borderRadius: 14, background: luz ? `radial-gradient(circle, rgba(255,170,60,${0.9 * luz}), #3A2A20)` : "#3A2A20", border: `6px solid ${GRAFITO}` }} />
    {[0, 1, 2].map((k) => <div key={k} style={{ position: "absolute", left: 236, top: 70 + k * 52, width: 36, height: 36, borderRadius: "50%", background: "#fff", border: `5px solid ${GRAFITO}` }} />)}
    <div style={{ position: "absolute", left: 40, top: 18, width: 160, height: 18, borderRadius: 9, background: GRAFITO }} />
  </div>
);

/* la tableta: n pedazos presentes; los que se van se apagan */
function Tableta({ t, lineas = 1, quedan = 10, brillo = 0, marca = -1 }) {
  return (
    <>
      {Array.from({ length: 10 }, (_, k) => {
        const [x, y] = pedazo(k);
        const esta = k < quedan;
        return <div key={k} style={{ position: "absolute", left: x, top: y, width: PW, height: PH, background: esta ? (k === marca ? ROSA : "#F7C873") : "rgba(0,0,0,.04)", opacity: esta ? 0.9 : 1, mixBlendMode: "multiply", boxShadow: brillo ? `inset 0 0 0 6px rgba(255,225,77,${brillo})` : "none" }} />;
      })}
      <Garabato t={t} p={1} d={`M${TX} ${TY} L${TX + PW * 5} ${TY} L${TX + PW * 5} ${TY + PH * 2} L${TX} ${TY + PH * 2} Z`} color={GRAFITO} ancho={9} />
      {[1, 2, 3, 4].map((k) => <Garabato key={k} t={t} p={clamp01(lineas * 5 - (k - 1))} d={`M${TX + PW * k} ${TY - 10} L${TX + PW * k + 4} ${TY + PH * 2 + 10}`} color={BOLI} ancho={7} />)}
      <Garabato t={t} p={clamp01(lineas * 5 - 4)} d={`M${TX - 10} ${TY + PH} L${TX + PW * 5 + 10} ${TY + PH + 4}`} color={BOLI} ancho={7} />
    </>
  );
}

/* 1 · gancho */
function Gancho({ t }) {
  const k = suave(clamp01(t / 4));
  const cam = { s: lerp(1.12, 1.02, k), x: 560, y: lerp(700, 790, k) };
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.4 + 0.3 * Math.sin(t * 3)}>
          <Escrito t={t} p={0.5 + 0.5 * rampa(t, 0, 0.6)} x={170} y={210} tam={92}>¿y si inventas</Escrito>
          <Escrito t={t} p={escribe(t, 0.5, 0.7)} x={170} y={330} tam={150} color={BOLI}>una acción?</Escrito>
          <Resalta x={180} y={380} w={600} h={110} p={rampa(t, W(1, "acción", 0.5), 0.5)} color={AMARILLO} />
          <Pegado pega={rampa(t, W(1, "empanadas", 0.2) - 0.3, 0.35)} x={700} y={700} giro={8}><Empanada w={300} /></Pegado>
          <Sticker t={t} pega={rampa(t, 0.2, 0.35)} esp={TOBY} x={300} y={1010} alto={330} giro={-5} semilla={1} cara="feliz" bd={-60} />
        </Hoja>
      }
      luz={{ foco: [320, 420] }} />
  );
}

/* 2 · necesitas un horno de un millón y no lo tienes */
function Horno1({ t, t0 }) {
  const cam = { s: 1.03, x: 560, y: 800 };
  const horno = rampa(t, W(2, "horno", 0.2) - 0.3, 0.35);
  const precio = escribe(t, W(2, "millón", 0.2) - 0.2, 0.7);
  const tienes = W(2, "tienes", 0.2) - 0.3;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.35}>
          <Escrito t={t} p={escribe(t, t0 + 0.3, 0.7)} x={170} y={210} tam={90}>necesitas:</Escrito>
          <Pegado pega={horno} x={420} y={560} giro={-5}><Horno /></Pegado>
          <Escrito t={t} p={precio} x={170} y={730} tam={120} color={ROJO}>$1.000.000</Escrito>
          <Escrito t={t} p={escribe(t, tienes, 0.5)} x={170} y={900} tam={96}>tienes: $0</Escrito>
          <Garabato t={t} p={rampa(t, tienes + 0.5, 0.4)} d={circuloMano(380, 960, 220, 80)} color={ROJO} ancho={8} />
          <Sticker t={t} pega={rampa(t, tienes, 0.3)} esp={TOBY} x={760} y={1060} alto={280} giro={6} semilla={2} cara="triste" orejas={6} espejo />
        </Hoja>
      } />
  );
}

/* 3 · partes el negocio en diez pedazos iguales */
function Parte({ t, t0 }) {
  const cam = { s: 1.02, x: 560, y: 800 };
  const lineas = rampa(t, W(3, "diez", 0.2) - 0.3, 1.2);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.3}>
          <Escrito t={t} p={escribe(t, t0 + 0.3, 0.8)} x={170} y={230} tam={96} color={BOLI}>tu negocio</Escrito>
          <Tableta t={t} lineas={lineas} />
          {Array.from({ length: 10 }, (_, k) => {
            const [x, y] = pedazo(k);
            return <Escrito key={k} t={t} p={rampa(t, W(3, "iguales", 0.2) - 0.3 + k * 0.05, 0.25)} x={x + 28} y={y + 28} tam={70} conLapiz={false} giro={0}>{"1/10"}</Escrito>;
          }).slice(0, 10)}
          <Pegado pega={rampa(t, t0 + 0.2, 0.3)} x={820} y={1120} giro={10}><Empanada w={220} /></Pegado>
        </Hoja>
      } />
  );
}

/* 4 · le vendes un pedazo a cada amigo por 100.000; ya tienes el horno */
function Vende({ t, t0 }) {
  const cam = { s: 1.02, x: 560, y: 820 };
  const sale0 = W(4, "vendes", 0.2) - 0.1;
  const va = (k) => sale0 + k * 0.18;
  const ya = W(4, "horno", 0.2) - 0.25;
  const fuera = AMIGOS.reduce((n, _, k) => n + (t > va(k) + 0.5 ? 1 : 0), 0) + (t > va(4) + 0.9 ? 5 : 0);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.3}>
          <Escrito t={t} p={escribe(t, W(4, "cien", 0.2) - 0.2, 0.7)} x={170} y={220} tam={96}>× $100.000 c/u</Escrito>
          <Tableta t={t} lineas={1} quedan={10 - Math.min(10, fuera)} />
          {AMIGOS.map((esp, k) => {
            const q = clamp01((t - va(k)) / 0.5);
            const [px, py] = pedazo(k + 5);
            const [x, y] = arco(q, [px + PW / 2, py + PH / 2], [170 + k * 180, 960], 220);
            return q > 0 && q < 1 ? <div key={k} style={{ position: "absolute", left: x - PW / 2, top: y - PH / 2, width: PW, height: PH, background: "#F7C873", border: `6px solid ${GRAFITO}`, transform: `rotate(${q * 200}deg)` }} /> : null;
          })}
          {AMIGOS.map((esp, k) => <Sticker key={esp} t={t} pega={rampa(t, t0 + 0.1 + k * 0.08, 0.3)} esp={esp} x={170 + k * 180} y={1080} alto={170} giro={(k - 2) * 3} semilla={k} cara={t > va(k) + 0.5 ? "feliz" : "tranquila"} />)}
          <Escrito t={t} p={rampa(t, va(4) + 0.6, 0.5)} x={680} y={1090} tam={60} conLapiz={false} color={BOLI}>+5 más</Escrito>
          {t > ya && <Pegado pega={rampa(t, ya, 0.35)} x={780} y={440} giro={6}><Horno luz={rampa(t, ya + 0.3, 0.6)} /></Pegado>}
          <SelloTinta p={rampa(t, ya + 0.3, 0.4)} x={560} y={470} texto="¡LISTO!" color={"#2F8F5B"} giro={-8} tam={70} />
        </Hoja>
      } />
  );
}

/* 5 · cada fin de mes repartes la ganancia: torta de 10 tajadas */
function Reparte({ t, t0 }) {
  const cam = { s: 1.02, x: 560, y: 820 };
  const torta = rampa(t, W(5, "ganancia", 0.2) - 0.3, 0.9);
  const decima = W(5, "décima", 0.2) - 0.3;
  const R = 260, CX = 520, CY = 800;
  const tajada = (k, sep = 0) => {
    const a0 = (k / 10) * Math.PI * 2 - Math.PI / 2, a1 = ((k + 1) / 10) * Math.PI * 2 - Math.PI / 2, am = (a0 + a1) / 2;
    const ox = Math.cos(am) * sep, oy = Math.sin(am) * sep;
    return `M${CX + ox} ${CY + oy} L${CX + ox + Math.cos(a0) * R} ${CY + oy + Math.sin(a0) * R} A${R} ${R} 0 0 1 ${CX + ox + Math.cos(a1) * R} ${CY + oy + Math.sin(a1) * R} Z`;
  };
  const sep = 50 * sale(rampa(t, decima, 0.4));
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.35}>
          <Escrito t={t} p={escribe(t, t0 + 0.3, 0.8)} x={170} y={220} tam={90}>fin de mes:</Escrito>
          <Escrito t={t} p={escribe(t, W(5, "ganancia", 0.2) - 0.3, 0.8)} x={500} y={225} tam={90} color="#2F8F5B">ganancia</Escrito>
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, overflow: "visible", mixBlendMode: "multiply" }}>
            {Array.from({ length: 10 }, (_, k) => torta * 10 > k && <path key={k} d={tajada(k, k === 0 ? sep : 0)} fill={k === 0 ? ROSA : k % 2 ? "#BFE8C8" : VERDE_R} stroke={GRAFITO} strokeWidth="6" strokeLinejoin="round" />)}
          </svg>
          <Escrito t={t} p={escribe(t, decima + 0.2, 0.6)} x={640} y={420} tam={96} color={ROJO}>1/10 c/u</Escrito>
          <Garabato t={t} p={rampa(t, decima + 0.6, 0.4)} d={flechaMano(700, 560, 600, 620, 50)} color={ROJO} ancho={8} />
          <Sticker t={t} pega={rampa(t, decima, 0.3)} esp="conejo" x={860} y={1080} alto={220} giro={5} semilla={3} cara="feliz" espejo />
        </Hoja>
      } />
  );
}

/* 6 · ¡Felicidades! sello «ACCIONES» */
function Felicidades({ t, t0 }) {
  const cam = { s: 1.02, x: 560, y: 800 };
  const hit = W(6, "felicidades", 0.2) - 0.1;
  const sello = W(6, "acciones", 0.1) - 0.15;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.6}>
          <Escrito t={t} p={escribe(t, hit, 0.6)} x={170} y={220} tam={150} color={BOLI}>¡Felicidades!</Escrito>
          <Escrito t={t} p={escribe(t, W(6, "acabas", 0.1) - 0.1, 0.8)} x={170} y={400} tam={86}>acabas de crear…</Escrito>
          <Tableta t={t} lineas={1} brillo={0.6 * rampa(t, sello, 0.4)} />
          <SelloTinta p={rampa(t, sello, 0.45)} x={540} y={710} texto="ACCIONES" giro={-9} tam={110} />
          {[0, 1, 2, 3, 4, 5].map((k) => <Escrito key={k} t={t} p={rampa(t, hit + 0.1 + k * 0.06, 0.2)} x={160 + azar(k) * 760} y={880 + azar(k + 5) * 140} tam={80} conLapiz={false} color={[ROJO, BOLI, "#2F8F5B"][k % 3]} giro={(azar(k + 2) - 0.5) * 40}>✦</Escrito>)}
          <Sticker t={t} pega={rampa(t, hit, 0.3)} esp={TOBY} x={300} y={1080} alto={280} giro={-6} semilla={4} cara="estrellas" bi={-70} bd={-70} />
        </Hoja>
      }
      luz={{ foco: [540, 600], fuerza: 1.2 }} />
  );
}

/* 7 · las partes: acción → accionista → dividendo, una a la vez */
function Partes({ t, t0 }) {
  const cam = { s: 1.02, x: 560, y: 820 };
  const a1 = W(7, "acción", 0.2) - 0.3, a2 = W(7, "accionista", 0.2) - 0.3, a3 = W(7, "dividendo", 0.2) - 0.35;
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={CELDA_AZUL} brillo={0.35}>
          {/* acción: un pedazo */}
          <Pegado pega={rampa(t, a1, 0.3)} x={290} y={360} giro={-6}><div style={{ width: PW * 1.2, height: PH * 1.2, background: "#F7C873", border: `7px solid ${GRAFITO}` }} /></Pegado>
          <Garabato t={t} p={rampa(t, a1 + 0.3, 0.3)} d={flechaMano(400, 360, 455, 360, 20)} color={GRAFITO} ancho={7} />
          <Escrito t={t} p={escribe(t, a1 + 0.3, 0.6)} x={470} y={310} tam={100} color={BOLI}>acción</Escrito>
          {/* accionista: el amigo */}
          <Sticker t={t} pega={rampa(t, a2, 0.3)} esp="panda" x={290} y={800} alto={250} giro={4} semilla={2} cara="feliz" />
          <Garabato t={t} p={rampa(t, a2 + 0.3, 0.3)} d={flechaMano(400, 680, 455, 680, 20)} color={GRAFITO} ancho={7} />
          <Escrito t={t} p={escribe(t, a2 + 0.3, 0.7)} x={470} y={630} tam={100} color={ROJO}>accionista</Escrito>
          {/* dividendo: su tajada */}
          <Pegado pega={rampa(t, a3, 0.3)} x={290} y={1060} giro={-8}>
            <svg width="280" height="280" viewBox="-100 -100 200 200"><path d="M0 0 L0 -90 A90 90 0 0 1 53 -73 Z" fill={ROSA} stroke={GRAFITO} strokeWidth="6" /></svg>
          </Pegado>
          <Garabato t={t} p={rampa(t, a3 + 0.3, 0.3)} d={flechaMano(400, 1000, 455, 1000, 20)} color={GRAFITO} ancho={7} />
          <Escrito t={t} p={escribe(t, a3 + 0.3, 0.7)} x={470} y={950} tam={100} color="#2F8F5B">dividendo</Escrito>
          <Resalta x={480} y={995} w={400} h={90} p={rampa(t, a3 + 1.0, 0.4)} color={VERDE_R} />
        </Hoja>
      } />
  );
}

/* 8 · cierre: «la bolsa es solo para ricos», tachado, y firma */
function Cierre({ t, t0 }) {
  const cam = { s: 1.02, x: 560, y: 840 };
  const linea1 = escribe(t, t0 + 0.35, 0.9);
  const cita = escribe(t, W(8, "bolsa", 0.3) - 0.2, 1.0);
  const tacha = rampa(t, E(8) - 0.3, 0.45);
  const firma = clamp01((t - E(8) - 0.35) / 1.7);
  const fuera = clamp01((t - E(8) - 0.25) / 0.4);
  return (
    <Plano t={t} cam={cam} mesa={<Escritorio t={t} />}
      hoja={
        <Hoja celdaAzul={firma > 0 ? null : CELDA_AZUL} brillo={0.6}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - fuera }}>
            <Escrito t={t} p={linea1} x={170} y={250} tam={84}>mándaselo a quien dice:</Escrito>
            <Escrito t={t} p={cita} x={175} y={380} tam={100} color={BOLI}>«la bolsa es solo</Escrito>
            <Escrito t={t} p={rampa(t, W(8, "ricos", 0.2) - 0.3, 0.6)} x={175} y={500} tam={100} color={BOLI}>para ricos»</Escrito>
            <Garabato t={t} p={tacha} d="M170 470 C400 440 650 470 900 450" color={ROJO} ancho={12} />
            <Escrito t={t} p={rampa(t, E(8) - 0.1, 0.4)} x={500} y={620} tam={80} color={ROJO} giro={-5} conLapiz={false}>desde 1 pedazo</Escrito>
            <Sticker t={t} pega={rampa(t, t0 + 0.25, 0.3)} esp={TOBY} x={300} y={1040} alto={330} giro={-6} semilla={2} cara="guino" levanta={fuera} />
            <Pegado pega={rampa(t, t0 + 0.4, 0.3)} x={740} y={960} giro={8}><Empanada w={240} /></Pegado>
          </div>
          <FirmaPlanck p={firma} desde={[CELDA_AZUL[0] * CELDA + CELDA / 2, CELDA_AZUL[1] * CELDA + CELDA / 2]} x={560} y={760} ancho={640} />
        </Hoja>
      }
      luz={{ foco: [560, 700], fuerza: 1 + 0.3 * firma }} />
  );
}

function pinta(pl, t) {
  const m = { gancho: Gancho, horno: Horno1, parte: Parte, vende: Vende, reparte: Reparte, felicidades: Felicidades, partes: Partes, cierre: Cierre };
  const P = m[pl.id];
  return <P t={t} t0={pl.desde} />;
}

function Bucle() {
  const t = useCurrentFrame() / FPS;
  const p = clamp01((t - (T.DURACION_S - 0.35)) / 0.3);
  if (p <= 0) return null;
  return <AbsoluteFill style={{ opacity: p }}><Gancho t={0.0} /></AbsoluteFill>;
}

export function InventaAccion({ sinSonido = false, zonas = false, sinSubs = false }) {
  const sfx = [];
  const fx = (t, f, vol = 0.5) => sfx.push({ t: Math.max(0, t), f, vol });
  const lapiz = (t0, d, vol = 0.3) => { for (let k = 0; k < d; k += 1.0) fx(t0 + k, "c-lapiz", vol); };
  fx(0, "c-clic", 0.5); lapiz(0, 0.6, 0.35); fx(0.2, "c-sticker", 0.4); lapiz(0.5, 0.7); fx(W(1, "acción", 0.5), "c-resalta", 0.4); fx(W(1, "empanadas", 0.2) - 0.3, "c-sticker", 0.4);
  fx(PLANOS[1].desde - 0.05, "c-hoja", 0.5); fx(W(2, "horno", 0.2) - 0.3, "c-sticker", 0.45); lapiz(W(2, "millón", 0.2) - 0.2, 0.7); lapiz(W(2, "tienes", 0.2) - 0.3, 0.5); fx(W(2, "tienes", 0.2) + 0.2, "c-tacha", 0.4);
  fx(PLANOS[2].desde - 0.05, "p-whoosh-corto", 0.25); lapiz(PLANOS[2].desde + 0.3, 0.8);
  for (let k = 0; k < 5; k++) fx(W(3, "diez", 0.2) - 0.3 + k * 0.24, "c-lapiz", 0.25);
  fx(W(3, "iguales", 0.2) - 0.3, "c-nota", 0.3);
  fx(PLANOS[3].desde - 0.05, "p-whoosh-corto", 0.25); lapiz(W(4, "cien", 0.2) - 0.2, 0.7);
  for (let k = 0; k < 5; k++) { fx(W(4, "vendes", 0.2) - 0.1 + k * 0.18, "p-whoosh-corto", 0.12); fx(W(4, "vendes", 0.2) + 0.4 + k * 0.18, "p-moneda", 0.22); }
  fx(W(4, "horno", 0.2) - 0.25, "c-sticker", 0.45); fx(W(4, "horno", 0.2) + 0.1, "c-sello", 0.5);
  fx(PLANOS[4].desde - 0.05, "c-hoja", 0.5); lapiz(PLANOS[4].desde + 0.3, 0.8); fx(W(5, "ganancia", 0.2) - 0.3, "p-sube", 0.25); fx(W(5, "décima", 0.2) - 0.3, "pop-suave", 0.35); lapiz(W(5, "décima", 0.2) - 0.1, 0.6);
  fx(PLANOS[5].desde - 0.05, "p-whoosh-corto", 0.25); fx(W(6, "felicidades", 0.2) - 0.1, "p-brillo", 0.35); lapiz(W(6, "felicidades", 0.2) - 0.1, 0.6); fx(W(6, "acciones", 0.1) - 0.05, "c-sello", 0.6);
  fx(PLANOS[6].desde - 0.05, "c-hoja", 0.5);
  for (const w of ["acción", "accionista", "dividendo"]) { fx(W(7, w, 0.2) - 0.3, "c-sticker", 0.4); lapiz(W(7, w, 0.2), 0.6, 0.25); }
  fx(W(7, "dividendo", 0.2) + 0.7, "c-resalta", 0.4);
  fx(PLANOS[7].desde - 0.05, "c-hoja", 0.5); lapiz(PLANOS[7].desde + 0.35, 0.9); lapiz(W(8, "bolsa", 0.3) - 0.2, 1.0, 0.3);
  fx(E(8) - 0.3, "c-tacha", 0.45); fx(E(8) + 0.3, "c-firma", 0.85); fx(E(8) + 0.35 + 0.42 * 1.7 * 0.95, "c-sello", 0.45);
  const vol = volumenPiano(T, { base: 0.5, baja: 0.3, silencios: [[E(8) + 0.15, T.DURACION_S + 2]] });
  return <ReelCuaderno T={T} planos={PLANOS} pinta={pinta} sfx={sfx} volMusica={vol} sinSonido={sinSonido} zonas={zonas} sinSubs={sinSubs} encima={() => <Bucle />} />;
}
export { VOZ };
