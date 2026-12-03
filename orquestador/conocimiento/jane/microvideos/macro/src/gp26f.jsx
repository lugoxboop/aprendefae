import { registerRoot, Composition } from "remotion";
import * as gp26f from "./videos/gp26f/Video.jsx";
const FPS = 30;
const Root = () => (
  <Composition id="GP26F" component={gp26f.GP26F} durationInFrames={Math.round(gp26f.DURACION * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ sinSonido: false, retoSilencio: gp26f.RETO_SILENCIO }} />
);
registerRoot(Root);
