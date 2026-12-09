import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { supabase, supabaseConfigurado } from "../lib/supabase.js";
import { COLUMNAS_PERFIL, cambioPermitido, mensajeDeErrorPerfil } from "./perfilEditable.js";
import { VERSION_POLITICA, hayAceptacionPrevia, marcarAceptacionPrevia, necesitaAutorizacion as calcularNecesitaAutorizacion } from "./autorizacion.js";
import { limpiarFallos } from "./limiteEntrada.js";

/*
 * Estado de sesión y perfil.
 *
 * Reglas del flujo:
 * - Explorar el sitio nunca exige sesión. El proveedor no pide login al cargar.
 * - `pedirCuenta(motivo)` es lo que dispara el diálogo, y solo se llama en los
 *   momentos en que hace falta guardar algo o ver datos propios.
 * - Si hay sesión pero todavía no hay fila de perfil, es el primer ingreso y el
 *   paso de apodo queda pendiente: `necesitaApodo` lo señala.
 */

/*
 * EXPORTADO, y con una razón concreta. La sección del avatar de «Editar perfil»
 * necesita la cuenta pero tiene que poder montarse sin ella —el panel se prueba
 * suelto, sin Supabase— y una vista con cuenta se prueba con un proveedor de
 * mentira. Las dos cosas piden el contexto, no el hook que revienta sin él.
 *
 * El hook sigue siendo la forma normal de leerlo: quien necesita la cuenta de
 * verdad usa useAuth() y se enterará en el acto si está fuera del proveedor.
 */
export const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return ctx;
};

/** Como useAuth, pero devuelve null fuera del proveedor en vez de lanzar. */
export const useAuthOpcional = () => useContext(AuthContext);

/*
 * ¿Hay que pedirle el apodo a quien está entrando?
 *
 * Va aparte y exportada porque es la regla que falló: entre el 24 y el 27 de
 * octubre, quien abría el sitio con sesión guardada veía el diálogo de cuenta
 * durante un cuarto de segundo. La sesión llega del almacenamiento del
 * navegador al instante; el perfil llega del servidor después. En ese hueco
 * había un repintado con sesión puesta y perfil en null, que es exactamente
 * la forma de «primer ingreso, elige apodo».
 *
 * La regla, dicha entera: solo es primer ingreso si la lectura del perfil
 * TERMINÓ y devolvió vacío. Mientras se está leyendo no se sabe, y «no sé» no
 * se pinta como «no tienes cuenta».
 *
 * Son dos banderas y no una porque son dos huecos distintos: `cargando` cubre
 * la primera lectura al abrir, y `leyendoPerfil` cubre cada
 * onAuthStateChange posterior, que vuelve a abrir el mismo hueco con
 * `cargando` ya en false.
 */
export function esPrimerIngreso({ session, perfil, errorPerfil, cargando, leyendoPerfil }) {
  if (cargando || leyendoPerfil) return false;
  return Boolean(session) && !perfil && !errorPerfil;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [perfil, setPerfil] = useState(null);
  /* Mensaje si la lectura del perfil falló; distinto de "todavía no hay perfil". */
  const [errorPerfil, setErrorPerfil] = useState(null);
  /* true hasta que sabemos si hay sesión guardada; evita parpadeos del botón. */
  const [cargando, setCargando] = useState(supabaseConfigurado);
  /* null = diálogo cerrado; string = motivo por el que se pide la cuenta. */
  const [motivoLogin, setMotivoLogin] = useState(null);
  /*
   * true mientras se está LEYENDO el perfil de alguien que ya tiene sesión.
   *
   * Sin esto, al abrir el sitio con sesión guardada se veía el diálogo de
   * cuenta durante un cuarto de segundo: la sesión llega del almacenamiento
   * del navegador al instante y el perfil llega del servidor después, así que
   * entre medias había un repintado con sesión puesta y perfil todavía en
   * null, que es exactamente la forma de «primer ingreso, elige apodo».
   *
   * `cargando` no bastaba: cubre la primera lectura, pero cada
   * onAuthStateChange vuelve a abrir la misma ventana con `cargando` ya en
   * false. Esto la cierra por los dos lados.
   */
  const [leyendoPerfil, setLeyendoPerfil] = useState(false);
  /*
   * ¿Aceptó la versión vigente de la política? (0181, Ley 1581)
   * true | false | null. null = no se sabe (sin sesión, o la consulta falló):
   * con null no se pide nada, para no dejar a nadie afuera por un error de red.
   */
  const [autorizacion, setAutorizacion] = useState(null);

  /*
   * Lee la fila propia. RLS garantiza que solo puede devolver la del usuario.
   *
   * Distingue "no hay fila" (primer ingreso) de "no se pudo leer" (fallo de red
   * o tabla ausente). Confundirlos mandaría a un estudiante que ya tiene perfil
   * a elegir apodo otra vez, y el insert chocaría contra su propia fila.
   */
  const cargarPerfil = useCallback(async (userId) => {
    if (!supabase || !userId) return { perfil: null, error: null };
    const { data, error } = await supabase
      .from("profiles")
      .select(COLUMNAS_PERFIL)
      .eq("user_id", userId)
      .maybeSingle();
    if (error) {
      console.error("[aprendeFAE] No se pudo leer el perfil:", error.message);
      return { perfil: null, error: error.message };
    }
    return { perfil: data ?? null, error: null };
  }, []);

  /*
   * Lee si ya aceptó la política vigente. Si no, pero acaba de marcar la
   * casilla antes de ir a Google, la registra aquí mismo (origen «ingreso»)
   * y no hace falta enseñarle nada más.
   */
  const cargarAutorizacion = useCallback(async () => {
    if (!supabase) return null;
    const { data, error } = await supabase.rpc("autorizacion_vigente", { p_version: VERSION_POLITICA });
    if (error) {
      console.error("[aprendeFAE] No se pudo leer la autorización de datos:", error.message);
      return null;
    }
    if (data === true) { marcarAceptacionPrevia(false); return true; }
    if (!hayAceptacionPrevia()) return false;
    const r = await supabase.rpc("autorizacion_registrar", { p_version: VERSION_POLITICA, p_origen: "ingreso" });
    if (r.error) {
      console.error("[aprendeFAE] No se pudo registrar la autorización:", r.error.message);
      return false;
    }
    marcarAceptacionPrevia(false);
    return true;
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let vigente = true;

    const aplicar = async (s) => {
      setSession(s);
      if (!s) {
        setPerfil(null);
        setErrorPerfil(null);
        setAutorizacion(null);
        setLeyendoPerfil(false);
        return;
      }
      /* Se marca ANTES de pedir el perfil, en el mismo lote que setSession:
         si se marcara después, el repintado de en medio ya habría enseñado
         el diálogo, que es el parpadeo que esto viene a quitar. */
      setLeyendoPerfil(true);
      /* Las dos lecturas juntas: así el paso de la política no aparece
         después del apodo como un parpadeo, sino antes, en el orden debido. */
      const [{ perfil: p, error }, aut] = await Promise.all([cargarPerfil(s.user.id), cargarAutorizacion()]);
      setPerfil(p);
      setErrorPerfil(error);
      setAutorizacion(aut);
      setLeyendoPerfil(false);
    };

    /* Sesión ya guardada de una visita anterior. */
    supabase.auth.getSession().then(async ({ data }) => {
      if (!vigente) return;
      await aplicar(data.session ?? null);
      if (vigente) setCargando(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange(async (evento, s) => {
      if (!vigente) return;
      /* Entró bien (también por redirección): se borra la cuenta de fallos. */
      if (evento === "SIGNED_IN") limpiarFallos();
      await aplicar(s ?? null);
      setCargando(false);
      /* Al entrar, el diálogo ya cumplió su función. */
      if (s) setMotivoLogin(null);
    });

    return () => {
      vigente = false;
      sub.subscription.unsubscribe();
    };
  }, [cargarPerfil, cargarAutorizacion]);

  /* Va PRIMERO: antes de pedir apodo y nombre real, la autorización. */
  const necesitaAutorizacion = calcularNecesitaAutorizacion({ session, cargando, leyendoPerfil, autorizacion });

  /* Aceptar desde el paso «Política de privacidad» (quien no pasó por la casilla). */
  const aceptarAutorizacion = useCallback(async () => {
    if (!supabase || !session) return { error: "Sin sesión activa." };
    const { error } = await supabase.rpc("autorizacion_registrar", {
      p_version: VERSION_POLITICA,
      p_origen: perfil ? "actualizacion" : "ingreso",
    });
    if (error) return { error: "No pudimos guardar tu respuesta. Revisa tu conexión e inténtalo de nuevo." };
    marcarAceptacionPrevia(false);
    setAutorizacion(true);
    return { data: true };
  }, [session, perfil]);

  const necesitaApodo = esPrimerIngreso({ session, perfil, errorPerfil, cargando, leyendoPerfil });

  /*
   * ¿Hay que pedirle la mascota? Va DESPUÉS del apodo: solo tiene sentido con
   * perfil ya creado. Un perfil sin mascota_especie es el que todavía no la
   * eligió —los nuevos, apenas crean el perfil; los activos de antes de la
   * 0160, la próxima vez que entren—. Mismos resguardos de parpadeo que el
   * apodo: mientras se lee el perfil, «no sé» no se pinta como «no tienes».
   */
  const necesitaMascota = Boolean(
    !cargando && !leyendoPerfil && session && perfil && !perfil.mascota_especie,
  );

  /*
   * ¿Hay que pedirle la facultad? (0182, 9-dic: el «diferenciador de caminos»).
   * Va después del apodo y ANTES de la mascota. Los que ya tenían cuenta
   * nacieron con 'fae' en la migración, así que esto solo lo ven las cuentas
   * nuevas. Mismos resguardos de parpadeo que el apodo y la mascota.
   */
  const necesitaFacultad = Boolean(
    !cargando && !leyendoPerfil && session && perfil && !perfil.facultad,
  );

  /*
   * Punto de entrada desde el resto de la app. Devuelve true si ya hay cuenta
   * utilizable; si no, abre el diálogo y devuelve false, sin bloquear nada.
   */
  const pedirCuenta = useCallback(
    (motivo) => {
      if (!supabaseConfigurado) return false;
      if (session && perfil) return true;
      setMotivoLogin(motivo || "guardar tu progreso");
      return false;
    },
    [session, perfil]
  );

  const cerrarDialogo = useCallback(() => setMotivoLogin(null), []);

  const crearPerfil = useCallback(
    async (nickname, nombreReal) => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const limpio = nickname.trim();
      /*
       * El nombre real se guarda para que un docente autorizado reconozca a
       * quién ve en su panel. No sale en ningún ranking ni lo ve otro
       * estudiante: lo público sigue siendo solo el apodo.
       */
      const nombre = (nombreReal ?? "").trim() || null;
      const { data, error } = await supabase
        .from("profiles")
        .insert({ user_id: session.user.id, nickname: limpio, full_name: nombre })
        .select(COLUMNAS_PERFIL)
        .single();

      if (error) {
        /* 23505 = choque con el índice único del apodo. */
        if (error.code === "23505") return { error: "Ese apodo ya está tomado." };
        return { error: error.message };
      }
      setPerfil(data);
      setErrorPerfil(null);
      setMotivoLogin(null);
      return { data };
    },
    [session]
  );

  /*
   * Editar perfil. Manda solo las columnas de CAMPOS_EDITABLES, vuelve a leer
   * la fila tal como quedó y la pone en `perfil`: todo lo que pinta el apodo en
   * el cliente —la cabecera, el perfil, el resumen del semestre— lee de aquí,
   * así que el cambio se ve en el acto, sin recargar. Rankings, ligas y panel
   * docente leen `profiles` en vivo en el servidor: no guardan copia.
   */
  const guardarPerfil = useCallback(
    async (cambio) => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const { data, error } = await supabase
        .from("profiles")
        .update(cambioPermitido(cambio))
        .eq("user_id", session.user.id)
        .select(COLUMNAS_PERFIL)
        .single();
      if (error) return { error: mensajeDeErrorPerfil(error) };
      setPerfil(data);
      return { data };
    },
    [session]
  );

  /*
   * ═══════════ LAS DOS PUERTAS PARA EL PERFIL QUE ESCRIBE EL SERVIDOR ═══════════
   *
   * El saldo de Cristales y la combinación del avatar los escriben funciones
   * security definer (0035), no un update del cliente: aquí no hay `guardar`
   * que valga. Pero la pantalla tiene que reflejarlo en el acto —el avatar sale
   * en el ranking y el saldo en la Tienda— así que:
   *
   *   aplicarPerfil   pone la fila que la función ya devolvió. Sin viaje extra.
   *   refrescarPerfil vuelve a leer, para cuando el cambio no vino con fila
   *                   (los Cristales que paga registrar_fp al terminar algo).
   */
  const aplicarPerfil = useCallback((fila) => {
    if (!fila) return;
    setPerfil((antes) => ({ ...(antes ?? {}), ...fila }));
    setErrorPerfil(null);
  }, []);

  const refrescarPerfil = useCallback(async () => {
    if (!session) return null;
    const { perfil: p } = await cargarPerfil(session.user.id);
    if (p) setPerfil(p);
    return p;
  }, [session, cargarPerfil]);

  /*
   * Elegir y nombrar la mascota (0160). Como la combinación del avatar, la
   * escribe una función security definer, no un update del cliente: mascota_elegir
   * valida la especie y el nombre y devuelve la fila ya cambiada, que aplicamos
   * sin viaje extra. El paso de registro llama a esto.
   */
  const elegirMascota = useCallback(
    async (especie, nombre, paleta = "natural") => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const { data, error } = await supabase.rpc("mascota_elegir", {
        p_especie: especie,
        p_nombre: (nombre ?? "").trim(),
      });
      if (error) return { error: error.message };
      /* El color va en una segunda llamada (mascota_personalizar, 0161), solo
         si eligió algo distinto de natural. Así el registro queda con todo. */
      let fila = data;
      if (paleta && paleta !== "natural") {
        const r = await supabase.rpc("mascota_personalizar", { p_paleta: paleta });
        if (r.error) return { error: r.error.message };
        fila = r.data;
      }
      aplicarPerfil(fila);
      return { data: fila };
    },
    [session, aplicarPerfil],
  );

  /* La facultad, una sola vez (0182): la base no la deja cambiar después. */
  const elegirFacultad = useCallback(
    async (facultad) => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const { data, error } = await supabase.rpc("facultad_elegir", { p_facultad: facultad });
      if (error) return { error: "No pudimos guardar tu facultad. Revisa tu conexión e inténtalo de nuevo." };
      aplicarPerfil(data);
      return { data };
    },
    [session, aplicarPerfil],
  );

  /* Cambiar el color de la mascota ya creada (0161). Para el selector del perfil. */
  const personalizarMascota = useCallback(
    async (paleta) => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const { data, error } = await supabase.rpc("mascota_personalizar", {
        p_paleta: paleta ?? "natural",
      });
      if (error) return { error: error.message };
      aplicarPerfil(data);
      return { data };
    },
    [session, aplicarPerfil],
  );

  const cambiarOjos = useCallback(
    async (ojos) => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const { data, error } = await supabase.rpc("mascota_ojos_elegir", {
        p_ojos: ojos ?? "natural",
      });
      if (error) return { error: error.message };
      aplicarPerfil(data);
      return { data };
    },
    [session, aplicarPerfil],
  );

  /* Macho o hembra (0181): con hembra los ojos llevan pestañas. */
  const cambiarSexo = useCallback(
    async (sexo) => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const { data, error } = await supabase.rpc("mascota_sexo_elegir", { p_sexo: sexo ?? "" });
      if (error) return { error: error.message };
      aplicarPerfil(data);
      return { data };
    },
    [session, aplicarPerfil],
  );

  /* Comprar un accesorio de la mascota (0165). Descuenta cristales en la base. */
  const comprarAccesorio = useCallback(
    async (clave) => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const { data, error } = await supabase.rpc("mascota_accesorio_comprar", { p_clave: clave });
      if (error) return { error: error.message };
      aplicarPerfil(data);
      return { data };
    },
    [session, aplicarPerfil],
  );

  /* Poner o quitar un accesorio ya comprado (0165). No cuesta cristales. */
  /* 0174: complexión y tamaño de cabeza, juntos (mascota_ajustar). */
  const ajustarMascota = useCallback(
    async (complexion, cabeza) => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const { data, error } = await supabase.rpc("mascota_ajustar", {
        p_complexion: complexion ?? 0,
        p_cabeza: cabeza ?? 0,
      });
      if (error) return { error: error.message };
      aplicarPerfil(data);
      return { data };
    },
    [session, aplicarPerfil],
  );

  const equiparAccesorio = useCallback(
    async (clave, poner) => {
      if (!supabase || !session) return { error: "Sin sesión activa." };
      const { data, error } = await supabase.rpc("mascota_accesorio_equipar", { p_clave: clave, p_poner: Boolean(poner) });
      if (error) return { error: error.message };
      aplicarPerfil(data);
      return { data };
    },
    [session, aplicarPerfil],
  );

  const apodoDisponible = useCallback(async (nickname) => {
    if (!supabase) return true;
    const { data, error } = await supabase.rpc("nickname_disponible", {
      candidato: nickname.trim(),
    });
    /* Ante un fallo de red no bloqueamos: el índice único decide al insertar. */
    if (error) return true;
    return data === true;
  }, []);

  const cerrarSesion = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setPerfil(null);
  }, []);

  const value = useMemo(
    () => ({
      disponible: supabaseConfigurado,
      cargando,
      session,
      usuario: session?.user ?? null,
      perfil,
      errorPerfil,
      necesitaAutorizacion,
      aceptarAutorizacion,
      necesitaApodo,
      necesitaMascota,
      necesitaFacultad,
      elegirFacultad,
      motivoLogin,
      pedirCuenta,
      cerrarDialogo,
      crearPerfil,
      elegirMascota,
      personalizarMascota,
      cambiarOjos,
      cambiarSexo,
      ajustarMascota,
      comprarAccesorio,
      equiparAccesorio,
      guardarPerfil,
      aplicarPerfil,
      refrescarPerfil,
      apodoDisponible,
      cerrarSesion,
    }),
    [cargando, leyendoPerfil, session, perfil, errorPerfil, necesitaAutorizacion, aceptarAutorizacion, necesitaApodo, necesitaMascota, necesitaFacultad, elegirFacultad, motivoLogin, pedirCuenta, cerrarDialogo, crearPerfil, elegirMascota, personalizarMascota, cambiarOjos, cambiarSexo, ajustarMascota, comprarAccesorio, equiparAccesorio, guardarPerfil, aplicarPerfil, refrescarPerfil, apodoDisponible, cerrarSesion]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
