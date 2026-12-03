import { registerRoot, Composition } from "remotion";
import * as gp26f from "./videos/gp26f/Video.jsx";
import * as gp13f from "./videos/gp13f/Video.jsx";
import * as gp29f from "./videos/gp29f/Video.jsx";
import * as gp31f from "./videos/gp31f/Video.jsx";
import * as gp34f from "./videos/gp34f/Video.jsx";
import * as gp57f from "./videos/gp57f/Video.jsx";
const FPS = 30;
export const V = [["GP26F", gp26f], ["GP13F", gp13f], ["GP29F", gp29f], ["GP31F", gp31f], ["GP34F", gp34f], ["GP57F", gp57f]];
const Root = () => (<>
  {V.map(([id, m]) => <Composition key={id} id={id} component={m[id]} durationInFrames={Math.round(m.DURACION * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ sinSonido: false, retoSilencio: m.RETO_SILENCIO }} />)}
</>);
registerRoot(Root);
