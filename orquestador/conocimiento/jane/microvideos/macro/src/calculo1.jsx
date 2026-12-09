/* Cálculo 1 (FIGRI): entrada de Remotion de los microvideos. */
import { registerRoot, Composition } from "remotion";
import * as c101 from "./videos/c101/Video.jsx";
import * as c102 from "./videos/c102/Video.jsx";
import * as c103 from "./videos/c103/Video.jsx";
import * as c104 from "./videos/c104/Video.jsx";
import * as c105 from "./videos/c105/Video.jsx";
import * as c106 from "./videos/c106/Video.jsx";
import * as c107 from "./videos/c107/Video.jsx";
import * as c108 from "./videos/c108/Video.jsx";
import * as c109 from "./videos/c109/Video.jsx";
import * as c110 from "./videos/c110/Video.jsx";
import * as c111 from "./videos/c111/Video.jsx";
import * as c112 from "./videos/c112/Video.jsx";
import * as c113 from "./videos/c113/Video.jsx";
import * as c114 from "./videos/c114/Video.jsx";
import * as c115 from "./videos/c115/Video.jsx";
import * as c116 from "./videos/c116/Video.jsx";
import * as c117 from "./videos/c117/Video.jsx";
const FPS = 30;
export const V = [["C101", c101], ["C102", c102], ["C103", c103], ["C104", c104], ["C105", c105], ["C106", c106], ["C107", c107], ["C108", c108], ["C109", c109], ["C110", c110], ["C111", c111], ["C112", c112], ["C113", c113], ["C114", c114], ["C115", c115], ["C116", c116], ["C117", c117]];
const Root = () => (<>
  {V.map(([id, m]) => <Composition key={id} id={id} component={m[id]} durationInFrames={Math.round(m.DURACION * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ sinSonido: false, retoSilencio: m.RETO_SILENCIO }} />)}
</>);
registerRoot(Root);
