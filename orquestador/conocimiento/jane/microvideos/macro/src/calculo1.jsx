import { registerRoot, Composition } from "remotion";
import * as c111 from "./videos/c111/Video.jsx";
import * as c117 from "./videos/c117/Video.jsx";
const FPS = 30;
export const V = [["C111", c111], ["C117", c117]];
const Root = () => (<>
  {V.map(([id, m]) => <Composition key={id} id={id} component={m[id]} durationInFrames={Math.round(m.DURACION * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ sinSonido: false, retoSilencio: m.RETO_SILENCIO }} />)}
</>);
registerRoot(Root);
