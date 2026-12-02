/* Armazón v3 de los microvideos de Logística: VideoMicro + luz, viñeta, grano, golpes y reto. */
import { AbsoluteFill } from "remotion";
import { VideoMicro } from "../../comun/Video.jsx";
import { Luz, Destello, impactos, Reto, RETO_S } from "../../comun/v3.jsx";
import { rampa } from "../../comun/tiempo.js";

/*
 * reto = { t0, a, b, gana, y, pregunta }; golpes = [{t, f}]
 * Devuelve el componente y la función de temblor para las escenas.
 */
export function marcoLG({ T, planos, pinta, sfx, clave, audio, golpes = [], reto = null, musica = "musica", luz = {} }) {
  const encima = (t) => {
    const im = impactos(t, golpes);
    const enReto = reto ? Math.min(rampa(t, reto.t0 - 0.9, 0.4), 1 - rampa(t, reto.t0 + RETO_S + 2.4, 0.4)) : 0;
    return (
      <>
        {enReto > 0 && <AbsoluteFill style={{ background: `rgba(30,18,10,${0.38 * enReto})` }} />}
        {reto && <Reto t={t} {...reto} />}
        <Destello p={im.destello} />
        <Luz t={t} tension={enReto} {...luz} />
      </>
    );
  };
  const Comp = ({ sinSonido = false }) => (
    <VideoMicro T={T} planos={planos} pinta={pinta} sfx={sfx} clave={clave} audio={audio} sinSonido={sinSonido} encima={encima} musica={musica} />
  );
  return Comp;
}

export const golpe = (golpes) => (t) => impactos(t, golpes);
