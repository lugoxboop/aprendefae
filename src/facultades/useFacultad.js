/* La facultad con la que se le muestra la página a quien está mirando (la suya, o la de prueba del equipo). */
import { useAuthOpcional } from "../auth/AuthProvider.jsx";
import { facultadDe } from "./facultades.js";
import { facultadPrevia, FACULTAD_HISTORICA, materiasEnComun, materiaEnFacultad } from "./estructura.js";

export function useFacultad() {
  const auth = useAuthOpcional();
  return facultadPrevia() ?? (auth?.perfil ? facultadDe(auth.perfil) : FACULTAD_HISTORICA);
}

/* Las materias que una sala puede ofrecer a quien la arma: las de su facultad (las salas solo usan materias que todos tengan). */
export function useMateriasSala(lista) {
  return materiasEnComun(lista, [useFacultad()]);
}
