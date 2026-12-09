import { registerRoot, Composition } from "remotion";
import * as pc07f from "./videos/pc07f/Video.jsx";
const FPS = 30;
export const V = [["PC07F", pc07f]];
const Root = () => (<>
  {V.map(([id, m]) => <Composition key={id} id={id} component={m[id]} durationInFrames={Math.round(m.DURACION * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ sinSonido: false, retoSilencio: m.RETO_SILENCIO }} />)}
</>);
registerRoot(Root);
