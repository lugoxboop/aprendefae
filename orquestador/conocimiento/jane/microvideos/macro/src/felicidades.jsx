import { registerRoot, Composition } from "remotion";
import * as gp26f from "./videos/gp26f/Video.jsx";
import * as gp13f from "./videos/gp13f/Video.jsx";
import * as gp29f from "./videos/gp29f/Video.jsx";
import * as gp31f from "./videos/gp31f/Video.jsx";
import * as gp34f from "./videos/gp34f/Video.jsx";
import * as gp57f from "./videos/gp57f/Video.jsx";
import * as gp21f from "./videos/gp21f/Video.jsx";
import * as gp24f from "./videos/gp24f/Video.jsx";
import * as gp41f from "./videos/gp41f/Video.jsx";
import * as gp43f from "./videos/gp43f/Video.jsx";
import * as gp61f from "./videos/gp61f/Video.jsx";
import * as gp25f from "./videos/gp25f/Video.jsx";
import * as gp30f from "./videos/gp30f/Video.jsx";
import * as gp33f from "./videos/gp33f/Video.jsx";
import * as gp60f from "./videos/gp60f/Video.jsx";
import * as gp68f from "./videos/gp68f/Video.jsx";
import * as gp22f from "./videos/gp22f/Video.jsx";
import * as gp28f from "./videos/gp28f/Video.jsx";
import * as gp36f from "./videos/gp36f/Video.jsx";
import * as gp40f from "./videos/gp40f/Video.jsx";
import * as gp58f from "./videos/gp58f/Video.jsx";
const FPS = 30;
export const V = [["GP26F", gp26f], ["GP13F", gp13f], ["GP29F", gp29f], ["GP31F", gp31f], ["GP34F", gp34f], ["GP57F", gp57f], ["GP21F", gp21f], ["GP24F", gp24f], ["GP41F", gp41f], ["GP43F", gp43f], ["GP61F", gp61f], ["GP25F", gp25f], ["GP30F", gp30f], ["GP33F", gp33f], ["GP60F", gp60f], ["GP68F", gp68f], ["GP22F", gp22f], ["GP28F", gp28f], ["GP36F", gp36f], ["GP40F", gp40f], ["GP58F", gp58f]];
const Root = () => (<>
  {V.map(([id, m]) => <Composition key={id} id={id} component={m[id]} durationInFrames={Math.round(m.DURACION * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ sinSonido: false, retoSilencio: m.RETO_SILENCIO }} />)}
</>);
registerRoot(Root);
