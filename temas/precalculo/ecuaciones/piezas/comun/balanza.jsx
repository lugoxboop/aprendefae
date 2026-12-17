/*
 * ECUACIONES · LA BALANZA DE LA IGUALDAD (Gen, T6) — la escena B0 del piloto (#850, h10).
 *
 * El panda sostiene la balanza (plan §6: «el panda de la balanza en Q1–Q4»).
 * Columna y viga son ilustrados de Gemini ya revisados (macro2026); en los platos
 * va el texto exacto de cada lado. La viga se inclina solo si los lados valen
 * distinto (modelo fiel: plan §1, regla 10). La operación que se hace a los DOS
 * lados cae como una ficha rosa sobre los dos platos a la vez («lo que haces a un
 * lado lo haces al otro»): color + forma (ficha con borde punteado) + texto.
 *
 *   <Panda>                         la marioneta de la balanza.
 *   <Balanza izq der inclina caida> izq/der en TeX; inclina −1…1 (0 = nivelada);
 *                                   caida = { tex, clave } ficha que cae en los dos platos.
 */
import Formula from "../../../../../src/mate/Formula.jsx";
import Mascota from "../../../../../src/components/Mascota.jsx";

export function Panda({ tamano = 120, animo = "tranquila", ...resto }) {
  return <Mascota especie="panda" tamano={tamano} animo={animo} titulo="El panda, que sostiene la balanza de la igualdad" {...resto} />;
}

export const CSS_BZ = `
.bz { position: relative; width: 100%; max-width: 340px; height: 200px; margin: 0 auto; }
.bz svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.bz-viga { transform-origin: 170px 46px; transition: transform 700ms cubic-bezier(.3,.9,.4,1); }
.bz-plato { position: absolute; top: 70px; width: 47%; min-height: 58px; display: grid; place-items: center; padding: 6px 4px; border-radius: 14px; background: #F4EBD6; color: #121418;
  box-shadow: 0 6px 14px rgba(0,0,0,.4); transition: transform 700ms cubic-bezier(.3,.9,.4,1); text-align: center; overflow: visible; }
.bz-plato small { display: block; font: 600 12px/1.2 Geist, Inter, sans-serif; color: #565C66; letter-spacing: .02em; text-transform: uppercase; }
.bz-plato .katex { white-space: nowrap; font-size: 1.15em; }
.bz-plato .katex .mord, .bz-plato .katex .mbin { text-shadow: 0 0 1px rgba(0,0,0,.35); }
.bz-ficha { position: absolute; top: -26px; left: 50%; transform: translateX(-50%); padding: 3px 9px; border-radius: 9px; border: 2px dashed #b3277f; background: #FDE3F3; color: #7d1356;
  font: 800 15px/1.2 Geist, Inter, sans-serif; white-space: nowrap; animation: bz-cae 560ms cubic-bezier(.3,.9,.4,1) both; }
.bz-ficha .katex { color: #7d1356; font-size: 1em; }
@keyframes bz-cae { from { transform: translate(-50%, -46px) scale(1.25); opacity: 0; } 60% { opacity: 1; } to { transform: translate(-50%, 0); opacity: 1; } }
.bz-nivel { position: absolute; left: 50%; top: 2px; transform: translateX(-50%); font: 700 12px/1 Geist, Inter, sans-serif; letter-spacing: .06em; text-transform: uppercase; padding: 4px 8px; border-radius: 999px; }
.bz-nivel[data-nivel="1"] { color: #4FC2B2; background: rgba(79,194,178,.12); border: 1px solid rgba(79,194,178,.5); }
.bz-nivel[data-nivel="0"] { color: #F28B6A; background: rgba(242,139,106,.1); border: 1px solid rgba(242,139,106,.5); }
@media (max-width: 340px) { .bz { height: 190px; } .bz .bz-plato .fae-formula .katex { font-size: 1.08em; } .bz-plato { padding-inline: 0; } }
@media (prefers-reduced-motion: reduce) { .bz-viga, .bz-plato { transition: none; } .bz-ficha { animation: none; } }
`;

/* Balanza ilustrada: columna 143×300 y viga 610×80 (medidas de los .webp). */
export function Balanza({ izq, der, inclina = 0, caida = null, etiqueta, nivel = null, rotulos = ["izquierda", "derecha"] }) {
  const grados = Math.max(-1, Math.min(1, inclina)) * 12;
  const dy = Math.sin((grados * Math.PI) / 180) * 112;
  const ficha = (lado) => caida && (
    <span key={`${caida.clave}-${lado}`} className="bz-ficha" aria-hidden="true" data-ficha><Formula tex={caida.tex} /></span>
  );
  return (
    <div className="bz" role="img" aria-label={etiqueta}>
      <svg viewBox="0 0 340 200" aria-hidden="true">
        <image href="/macro2026/ilustrados/balanza-columna.webp" x={170 - (143 * 156) / 300 / 2} y={46 - (22 * 156) / 300} width={(143 * 156) / 300} height="156" />
        <g className="bz-viga" style={{ transform: `rotate(${-grados}deg)` }}>
          <image href="/macro2026/ilustrados/balanza-viga.webp" x="30" y={46 - (80 * 280) / 610 / 2} width="280" height={(80 * 280) / 610} />
        </g>
      </svg>
      {nivel !== null && <span className="bz-nivel" data-nivel={nivel ? "1" : "0"}>{nivel ? "= nivelada" : "≠ inclinada"}</span>}
      <div className="bz-plato" style={{ left: 0, transform: `translateY(${dy}px)` }} data-plato="izq">
        {ficha("i")}
        <span><small>{rotulos[0]}</small><Formula tex={izq} /></span>
      </div>
      <div className="bz-plato" style={{ right: 0, transform: `translateY(${-dy}px)` }} data-plato="der">
        {ficha("d")}
        <span><small>{rotulos[1]}</small><Formula tex={der} /></span>
      </div>
    </div>
  );
}
