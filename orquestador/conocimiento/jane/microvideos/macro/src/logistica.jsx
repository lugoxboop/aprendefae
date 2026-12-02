import { registerRoot, Composition } from "remotion";
import * as lg01 from "./videos/lg01/Video.jsx";
import * as lg02 from "./videos/lg02/Video.jsx";
import * as lg03 from "./videos/lg03/Video.jsx";
import * as lg04 from "./videos/lg04/Video.jsx";
import * as lg05 from "./videos/lg05/Video.jsx";
import * as lg06 from "./videos/lg06/Video.jsx";
import * as lg07 from "./videos/lg07/Video.jsx";
import * as lg08 from "./videos/lg08/Video.jsx";
import * as lg09 from "./videos/lg09/Video.jsx";
import * as lg10 from "./videos/lg10/Video.jsx";
import * as lg11 from "./videos/lg11/Video.jsx";
const FPS = 30;
export const V = [["LG01", lg01], ["LG02", lg02], ["LG03", lg03], ["LG04", lg04], ["LG05", lg05], ["LG06", lg06], ["LG07", lg07], ["LG08", lg08], ["LG09", lg09], ["LG10", lg10], ["LG11", lg11]];
const Root = () => (<>
  {V.map(([id, m]) => <Composition key={id} id={id} component={m[id]} durationInFrames={Math.round(m.DURACION * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ sinSonido: false, retoSilencio: m.RETO_SILENCIO }} />)}
</>);
registerRoot(Root);
