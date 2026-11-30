/* top-herramientas-empresa · Reel «Explica» (administracion). Voz: alma. Todo el contenido está en escenas.json y guion.txt. */
import DATOS from "./tiempos.js";
import spec from "./escenas.json";
import { hazExplica } from "../../comun/explica.jsx";
export const { Video, DURACION } = hazExplica(DATOS, spec);
