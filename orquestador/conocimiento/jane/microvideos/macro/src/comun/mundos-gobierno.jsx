/*
 * Mundos de Gobierno y Relaciones Internacionales (Cálculo 1, FIGRI).
 *  despacho    — oficina de un ministerio: boiserie, ventanal con el capitolio y banderas que ondean,
 *                estantería de carpetas, lámpara de escritorio. Para Hacienda, Congreso y alcaldías.
 *  cancilleria — sala de análisis: mapa del mundo en la pared con rutas, fila de banderas, globo terráqueo.
 * Mismo contrato que las capas de v3.jsx: lejos(t), medio(t), piso(t), cerca(t), lienzo 1300 × 2100.
 * Sin banderas ni escudos reales: colores planos genéricos (nada que suplante a una institución).
 */
import { TINTA } from "./base.jsx";

const MADERA = "#8A5A3B", MADERA_C = "#A8714B", MADERA_O = "#6B4128";
const PARED = "#E8DCC6", PARED_O = "#D9C9AE";

function Bandera({ x, y, t, colores, fase = 0, alto = 620 }) {
  /* asta + paño que ondea: tres franjas genéricas */
  const ondas = (k) => 10 * Math.sin(t * 3 + fase + k * 0.9);
  const ancho = 170, h = 110;
  const borde = (dy) => `M ${x} ${y + dy} C ${x + 50} ${y + dy + ondas(0)} ${x + 110} ${y + dy - ondas(1)} ${x + ancho} ${y + dy + ondas(2)}`;
  return (
    <g>
      <rect x={x - 8} y={y - 20} width={10} height={alto} fill="#9AA3AB" stroke={TINTA} strokeWidth={4} />
      <circle cx={x - 3} cy={y - 24} r={10} fill="#E7C15A" stroke={TINTA} strokeWidth={4} />
      {colores.map((c, k) => {
        const y0 = (h / colores.length) * k, y1 = (h / colores.length) * (k + 1);
        return <path key={k} d={`${borde(y0)} L ${x + ancho} ${y + y1 + ondas(2)} C ${x + 110} ${y + y1 - ondas(1)} ${x + 50} ${y + y1 + ondas(0)} ${x} ${y + y1} Z`} fill={c} stroke={TINTA} strokeWidth={4} />;
      })}
    </g>
  );
}

function Capitolio({ x, y, s = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-220} y={60} width={440} height={170} fill="#F3EDE2" stroke={TINTA} strokeWidth={6} />
      {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-200 + k * 56} y={80} width={20} height={150} fill="#E4DACB" stroke={TINTA} strokeWidth={4} />)}
      <polygon points="-240,62 0,-10 240,62" fill="#F3EDE2" stroke={TINTA} strokeWidth={6} />
      <rect x={-90} y={-60} width={180} height={52} fill="#EDE5D7" stroke={TINTA} strokeWidth={5} />
      <path d="M -80 -60 Q 0 -190 80 -60 Z" fill="#CFE0D8" stroke={TINTA} strokeWidth={6} />
      <rect x={-6} y={-200} width={12} height={40} fill={TINTA} />
    </g>
  );
}

function Estante({ x, y, w, t }) {
  const colores = ["#3F6E8C", "#B5533C", "#D9A441", "#4E7A5A", "#6B5B95", "#3F6E8C", "#C9784A", "#2F4858"];
  return (
    <g>
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x={x} y={y + r * 210 + 180} width={w} height={22} fill={MADERA_C} stroke={TINTA} strokeWidth={5} />
          {Array.from({ length: Math.floor(w / 46) }, (_, k) => (
            <rect key={k} x={x + 10 + k * 46} y={y + r * 210 + 40 + ((k * 37 + r * 11) % 30)} width={38} height={140 - ((k * 37 + r * 11) % 30)} rx={4}
              fill={colores[(k + r * 3) % colores.length]} stroke={TINTA} strokeWidth={4} />
          ))}
        </g>
      ))}
      <rect x={x - 14} y={y} width={18} height={660} fill={MADERA} stroke={TINTA} strokeWidth={5} />
      <rect x={x + w - 4} y={y} width={18} height={660} fill={MADERA} stroke={TINTA} strokeWidth={5} />
    </g>
  );
}

const pisoMadera = () => (
  <svg width="1300" height="700" viewBox="0 0 1300 700">
    <rect width="1300" height="700" fill="#A46F48" />
    {Array.from({ length: 12 }, (_, k) => <line key={k} x1={0} y1={30 + k * k * 6} x2={1300} y2={30 + k * k * 6} stroke="#8C5C3A" strokeWidth={4} />)}
    {Array.from({ length: 9 }, (_, k) => <line key={"v" + k} x1={650 + (k - 4) * 150} y1={0} x2={650 + (k - 4) * 420} y2={700} stroke="#93613E" strokeWidth={3} />)}
    {/* alfombra */}
    <ellipse cx={650} cy={330} rx={560} ry={150} fill="#7A2E2E" stroke={TINTA} strokeWidth={8} />
    <ellipse cx={650} cy={330} rx={500} ry={120} fill="none" stroke="#C9A24A" strokeWidth={6} />
    <rect x="0" y="0" width="1300" height="16" fill={MADERA_O} />
  </svg>
);

export const MUNDOS_GOB = {
  despacho: {
    lejos: (t) => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <rect width="1300" height="2100" fill={PARED} />
        {/* boiserie: paneles bajos de madera */}
        <rect x="0" y="1080" width="1300" height="460" fill={MADERA_C} />
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={30 + k * 215} y={1120} width={180} height={360} rx={8} fill="none" stroke={MADERA_O} strokeWidth={6} />)}
        <rect x="0" y="1060" width="1300" height="28" fill={MADERA} stroke={TINTA} strokeWidth={5} />
        {/* molduras de la pared */}
        {Array.from({ length: 3 }, (_, k) => <rect key={k} x={40 + k * 420} y={140} width={380} height={860} rx={6} fill="none" stroke={PARED_O} strokeWidth={8} />)}
        {/* ventanal con el capitolio */}
        <g transform="translate(760 170)">
          <rect x="0" y="0" width="440" height="700" rx="14" fill="#BFDDF0" stroke={TINTA} strokeWidth={12} />
          <rect x="0" y="420" width="440" height="280" fill="#A9CDB2" />
          <Capitolio x={220} y={400} s={0.7} />
          <circle cx={360} cy={110} r={46} fill="#FFF1B8" opacity={0.9} />
          <line x1="220" y1="0" x2="220" y2="700" stroke={TINTA} strokeWidth={10} />
          <line x1="0" y1="350" x2="440" y2="350" stroke={TINTA} strokeWidth={10} />
          <rect x="18" y="18" width="90" height="200" fill="#fff" opacity={0.35} />
          <polygon points="0,700 440,700 700,1500 -300,1500" fill="#FFF3C8" opacity={0.16 + 0.04 * Math.sin(t * 0.8)} />
        </g>
        {/* cortinas */}
        <path d="M 700 140 Q 730 520 690 900 L 740 900 Q 770 520 750 140 Z" fill="#7A2E2E" stroke={TINTA} strokeWidth={6} />
        <path d="M 1210 140 Q 1240 520 1200 900 L 1250 900 Q 1280 520 1260 140 Z" fill="#7A2E2E" stroke={TINTA} strokeWidth={6} />
        <rect x="680" y="120" width="600" height="26" rx="12" fill="#C9A24A" stroke={TINTA} strokeWidth={5} />
      </svg>
    ),
    medio: (t) => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <Estante x={40} y={420} w={420} t={t} />
        <Bandera x={560} y={560} t={t} colores={["#E7C15A", "#2F5D8C", "#B5533C"]} fase={0} alto={900} />
        {/* reloj de pared */}
        <g transform="translate(600 300)">
          <circle r={70} fill="#F6F1E7" stroke={TINTA} strokeWidth={8} />
          <line x1={0} y1={0} x2={40 * Math.sin(t * 0.5)} y2={-40 * Math.cos(t * 0.5)} stroke={TINTA} strokeWidth={6} strokeLinecap="round" />
          <line x1={0} y1={0} x2={0} y2={-52} stroke={TINTA} strokeWidth={4} strokeLinecap="round" transform={`rotate(${(t * 36) % 360})`} />
        </g>
      </svg>
    ),
    piso: pisoMadera,
    cerca: () => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        {/* esquina del escritorio con lámpara y carpetas */}
        <g transform="translate(1060 1780)">
          <rect x="0" y="0" width="360" height="54" rx="8" fill={MADERA} stroke={TINTA} strokeWidth={8} />
          <rect x="30" y="54" width="300" height="300" fill={MADERA_O} stroke={TINTA} strokeWidth={7} />
          <rect x="40" y="-70" width="150" height="70" rx="6" fill="#3F6E8C" stroke={TINTA} strokeWidth={6} />
          <rect x="60" y="-110" width="130" height="40" rx="6" fill="#D9A441" stroke={TINTA} strokeWidth={6} />
        </g>
        <g transform="translate(-60 1840)"><rect x="0" y="0" width="300" height="46" rx="8" fill={MADERA} stroke={TINTA} strokeWidth={8} /><path d="M 170 0 L 170 -160 L 240 -230" fill="none" stroke={TINTA} strokeWidth={12} /><path d="M 200 -260 L 300 -200 L 250 -160 Z" fill="#2E6B4F" stroke={TINTA} strokeWidth={7} /></g>
      </svg>
    ),
  },
  cancilleria: {
    lejos: (t) => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        <rect width="1300" height="2100" fill="#DCE3E6" />
        {Array.from({ length: 11 }, (_, k) => <rect key={k} x={k * 120} y={0} width={116} height={2100} fill={k % 2 ? "#D5DDE1" : "#DFE6E9"} />)}
        <rect x="0" y="1100" width="1300" height="440" fill="#5B6E7A" />
        <rect x="0" y="1080" width="1300" height="26" fill="#3E4E58" stroke={TINTA} strokeWidth={5} />
        {/* mapa del mundo esquemático con rutas que se dibujan */}
        <g transform="translate(110 180)">
          <rect x="0" y="0" width="1080" height="620" rx="16" fill="#9CC7DD" stroke={TINTA} strokeWidth={12} />
          <path d="M 120 140 Q 200 90 290 130 Q 330 200 270 260 Q 300 330 250 380 Q 200 330 170 280 Q 110 220 120 140 Z" fill="#C6D9A2" stroke={TINTA} strokeWidth={5} />
          <path d="M 250 380 Q 300 400 320 470 Q 300 560 260 590 Q 240 520 230 450 Z" fill="#C6D9A2" stroke={TINTA} strokeWidth={5} />
          <path d="M 480 120 Q 560 90 620 130 Q 600 190 540 200 Q 500 170 480 120 Z" fill="#C6D9A2" stroke={TINTA} strokeWidth={5} />
          <path d="M 520 230 Q 600 220 640 300 Q 620 420 560 470 Q 510 380 500 300 Z" fill="#C6D9A2" stroke={TINTA} strokeWidth={5} />
          <path d="M 640 110 Q 800 70 930 140 Q 960 230 880 280 Q 780 300 700 250 Q 640 200 640 110 Z" fill="#C6D9A2" stroke={TINTA} strokeWidth={5} />
          <path d="M 860 400 Q 940 380 980 430 Q 950 490 880 480 Z" fill="#C6D9A2" stroke={TINTA} strokeWidth={5} />
          {[[260, 300, 540, 160], [260, 300, 800, 200], [540, 160, 800, 200], [300, 480, 580, 360]].map(([a, b, c, d], k) => {
            const L = Math.hypot(c - a, d - b) * 1.25, p = (t * 0.25 + k * 0.3) % 1;
            return <path key={k} d={`M ${a} ${b} Q ${(a + c) / 2} ${Math.min(b, d) - 90} ${c} ${d}`} fill="none" stroke="#B5533C" strokeWidth={6} strokeDasharray={`${L * p} ${L}`} strokeLinecap="round" />;
          })}
          {[[260, 300], [540, 160], [800, 200], [580, 360]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={12 + 3 * Math.sin(t * 3 + k)} fill={TINTA} />)}
        </g>
      </svg>
    ),
    medio: (t) => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        {[["#2F5D8C", "#F3EDE2", "#B5533C"], ["#4E7A5A", "#E7C15A"], ["#B5533C", "#F3EDE2"], ["#E7C15A", "#2F5D8C", "#B5533C"]].map((c, k) => (
          <Bandera key={k} x={120 + k * 280} y={900} t={t} colores={c} fase={k * 1.3} alto={640} />
        ))}
      </svg>
    ),
    piso: () => (
      <svg width="1300" height="700" viewBox="0 0 1300 700">
        <rect width="1300" height="700" fill="#7E8C95" />
        {Array.from({ length: 10 }, (_, k) => <line key={k} x1={0} y1={30 + k * k * 7} x2={1300} y2={30 + k * k * 7} stroke="#6E7B84" strokeWidth={4} />)}
        <ellipse cx={650} cy={330} rx={560} ry={150} fill="#2F4858" stroke={TINTA} strokeWidth={8} />
        <ellipse cx={650} cy={330} rx={500} ry={120} fill="none" stroke="#C9A24A" strokeWidth={6} />
        <rect x="0" y="0" width="1300" height="16" fill="#3E4E58" />
      </svg>
    ),
    cerca: (t) => (
      <svg width="1300" height="2100" viewBox="0 0 1300 2100">
        {/* globo terráqueo que gira */}
        <g transform="translate(1180 1780)">
          <rect x="-20" y="150" width="40" height="120" fill={MADERA} stroke={TINTA} strokeWidth={7} />
          <circle r={150} fill="#9CC7DD" stroke={TINTA} strokeWidth={9} />
          <path d={`M ${-120 + ((t * 40) % 240)} -60 q 40 -30 80 0 q 10 50 -40 70 q -50 -20 -40 -70 z`} fill="#C6D9A2" stroke={TINTA} strokeWidth={5} opacity={0.95} />
          <ellipse rx={150} ry={50} fill="none" stroke={TINTA} strokeWidth={4} opacity={0.5} />
          <path d="M -170 -60 A 180 180 0 0 1 170 -60" fill="none" stroke="#C9A24A" strokeWidth={10} />
        </g>
        <g transform="translate(-60 1840)"><rect x="0" y="0" width="300" height="46" rx="8" fill="#3E4E58" stroke={TINTA} strokeWidth={8} /><rect x="60" y="-90" width="140" height="90" rx="8" fill="#F3EDE2" stroke={TINTA} strokeWidth={6} /></g>
      </svg>
    ),
  },
};
