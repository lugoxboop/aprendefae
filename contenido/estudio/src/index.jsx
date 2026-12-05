import { registerRoot, Composition } from "remotion";
import * as p01 from "./piezas/prueba-01/Video.jsx";
import * as corr from "./piezas/corrientazo/Video.jsx";
import * as capa from "./piezas/capacitar/Video.jsx";
import * as subr from "./piezas/subrayar/Video.jsx";
import * as repa from "./piezas/repartir/Video.jsx";
import * as musi from "./piezas/musica/Video.jsx";
import * as celu from "./piezas/celular/Video.jsx";
import * as cuot from "./piezas/cuotas-toby/Video.jsx";
import * as cris from "./piezas/crispeta-senuelo/Video.jsx";
import * as rep6 from "./piezas/repaso-espaciado/Video.jsx";
import * as emp from "./piezas/empanada-saiyajin/Video.jsx";
import * as ult from "./piezas/empanada-ultra/Video.jsx";
import * as falt from "./piezas/faltar-clase/Video.jsx";
import * as r72 from "./piezas/regla-72/Video.jsx";
import * as ban from "./piezas/inventa-banco/Video.jsx";
import * as seg from "./piezas/inventa-seguro/Video.jsx";
import * as ave from "./piezas/aversion-perdida/Video.jsx";
import * as pre from "./piezas/precio-900/Video.jsx";
import * as fey from "./piezas/tecnica-feynman/Video.jsx";
import * as acc from "./piezas/inventa-accion/Video.jsx";
import * as pat from "./piezas/patron-interes/Video.jsx";
import * as fie from "./piezas/fiesta-gratis/Video.jsx";
import * as pdo from "./piezas/partida-doble/Video.jsx";
import * as dep from "./piezas/depreciacion/Video.jsx";
import * as vco from "./piezas/ventaja-comparativa/Video.jsx";
import * as qac from "./piezas/quiz-activo/Video.jsx";
import * as peq from "./piezas/punto-equilibrio/Video.jsx";
import * as fna from "./piezas/fotocopias-nash/Video.jsx";
import * as elen from "./pieles/cuaderno-vivo/Elenco.jsx";
import { EXPLICA } from "./piezas/explica.js";
import { CARRUSELES } from "./carruseles/index.js";
const FPS = 30;
const V = [["prueba-01", p01.Prueba01, p01.DURACION], ["corrientazo", corr.Corrientazo, corr.DURACION], ["capacitar", capa.Capacitar, capa.DURACION], ["subrayar", subr.Subrayar, subr.DURACION], ["repartir", repa.Repartir, repa.DURACION], ["musica", musi.Musica, musi.DURACION], ["celular", celu.Celular, celu.DURACION], ["cuotas-toby", cuot.CuotasToby, cuot.DURACION], ["crispeta-senuelo", cris.CrispetaSenuelo, cris.DURACION], ["repaso-espaciado", rep6.RepasoEspaciado, rep6.DURACION], ["empanada-saiyajin", emp.EmpanadaSaiyajin, emp.DURACION], ["empanada-ultra", ult.EmpanadaUltra, ult.DURACION], ["faltar-clase", falt.FaltarClase, falt.DURACION], ["regla-72", r72.Regla72, r72.DURACION], ["inventa-banco", ban.InventaBanco, ban.DURACION], ["inventa-seguro", seg.InventaSeguro, seg.DURACION], ["aversion-perdida", ave.AversionPerdida, ave.DURACION], ["precio-900", pre.Precio900, pre.DURACION], ["tecnica-feynman", fey.TecnicaFeynman, fey.DURACION], ["inventa-accion", acc.InventaAccion, acc.DURACION], ["patron-interes", pat.PatronInteres, pat.DURACION], ["fiesta-gratis", fie.FiestaGratis, fie.DURACION], ["partida-doble", pdo.PartidaDoble, pdo.DURACION], ["depreciacion", dep.Depreciacion, dep.DURACION], ["ventaja-comparativa", vco.VentajaComparativa, vco.DURACION], ["quiz-activo", qac.QuizActivo, qac.DURACION], ["punto-equilibrio", peq.PuntoEquilibrio, peq.DURACION], ["fotocopias-nash", fna.FotocopiasNash, fna.DURACION], ["elenco-cuaderno-vivo", elen.Elenco, elen.DURACION], ["bocas-cuaderno-vivo", elen.Bocas, 2], ...EXPLICA];
const Root = () => (<>{V.map(([id, C, d]) => (
  <Composition key={id} id={id} component={C} durationInFrames={Math.round(d * FPS)} fps={FPS} width={1080} height={1920} defaultProps={{ sinSonido: false, zonas: false }} />
))}
  {CARRUSELES.map(([id, C, n]) => <Composition key={id} id={id} component={C} durationInFrames={n} fps={FPS} width={1080} height={1350} />)}</>);
registerRoot(Root);
