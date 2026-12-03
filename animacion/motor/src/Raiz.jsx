import React from "react";
import { Composition } from "remotion";
import { Lamina } from "./elenco/Lamina.jsx";
import { Ejemplo } from "./ejemplos/Ejemplo.jsx";
import { Patron01, DURACION as D1, FPS } from "./videos/patron01/Video.jsx";

export const Raiz = () => (
  <>
    <Composition id="Patron01" component={Patron01} durationInFrames={Math.round(D1 * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ piel: "chibi" }} />
    <Composition id="Ejemplo" component={Ejemplo} durationInFrames={90} fps={30} width={1080} height={1080} defaultProps={{ pieza: "superposicion" }} />
    <Composition id="Lamina" component={Lamina} durationInFrames={90} fps={30} width={1600} height={1500} defaultProps={{ variante: "hamster-gorra", tipo: "poses", piel: "chibi", instante: 0.6 }} />
  </>
);
