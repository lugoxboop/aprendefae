import { registerRoot, Composition } from "remotion";
import * as pc07f from "./videos/pc07f/Video.jsx";
import * as pc01f from "./videos/pc01f/Video.jsx";
import * as pc04f from "./videos/pc04f/Video.jsx";
import * as nr04 from "./videos/nr04/Video.jsx";
import * as nr12f from "./videos/nr12f/Video.jsx";
import * as ea05 from "./videos/ea05/Video.jsx";
import * as ea06 from "./videos/ea06/Video.jsx";
import * as po06 from "./videos/po06/Video.jsx";
import * as po09 from "./videos/po09/Video.jsx";
import * as er07 from "./videos/er07/Video.jsx";
const FPS = 30;
export const V = [["PC07F", pc07f], ["PC01F", pc01f], ["PC04F", pc04f], ["NR04", nr04], ["NR12F", nr12f], ["EA05", ea05], ["EA06", ea06], ["PO06", po06], ["PO09", po09], ["ER07", er07]];
const Root = () => (<>
  {V.map(([id, m]) => <Composition key={id} id={id} component={m[id]} durationInFrames={Math.round(m.DURACION * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ sinSonido: false, retoSilencio: m.RETO_SILENCIO }} />)}
</>);
registerRoot(Root);
