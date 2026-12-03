-- ---------------------------------------------------------------------------
-- 0179 · EL CASO DEL DÍA Y LOS PARCHES (3-dic-2026, Erwin, pedido de Mateo)
--
-- GUARDIAN: cambio de esquema a proposito
--
-- Mateo, tras el análisis de playus: «que a todos los estudiantes de logística
-- les aparezca un caso diario, y el que más acierte queda en el ranking
-- diario» y «los parches de amigos con temporada, la corona cada 2 semanas».
--
-- 1. EL CASO DEL DÍA. Un caso por materia y por día (hora de Bogotá), el mismo
--    para todos: 3 decisiones de una misma actividad Hacer. Un solo intento,
--    que cuenta desde que se ABRE (lección de las reseñas de playus: si cerrar
--    la app no gastara el intento, el tramposo tendría intentos infinitos).
--    El servidor mide el tiempo y califica (va en la línea del hallazgo 1 de
--    la auditoría del 25-nov). Pasado su día, el caso se cierra y ya no suma.
--
--    De dónde sale el caso: como en las salas (0172), del sitio. El primer
--    estudiante que lo abre ese día publica las 3 preguntas, elegidas con una
--    semilla fija (materia + fecha), así que cualquier navegador honesto
--    elige las mismas; desde ahí la base guarda esa versión y todos juegan
--    esa. La correcta se queda en la base: el cliente solo la ve al
--    responder.
--
--    Puntaje: 100 por acierto + hasta 50 por rapidez (lineal, 0 a partir de
--    60 s por decisión). Máximo 450.
--
-- 2. LOS PARCHES. Grupos privados de amigos (hasta 30) que se arman con un
--    código de 6 dígitos o un enlace. Su tabla suma los puntos del Caso del
--    Día (de cualquier materia) de sus miembros durante la temporada.
--
--    Temporadas de 14 días, iguales para todos, contadas desde el lunes
--    30-nov-2026 (temporada 1: 30-nov a 13-dic). Sin tareas programadas: la
--    temporada se calcula de la fecha. El campeón de una temporada cerrada es
--    el 1.º de esa tabla (empate: quien llegó antes a esos puntos jugó menos
--    tarde; se desempata por menos casos jugados y luego por apodo). Lleva la
--    corona en su mascota durante la temporada siguiente.
--
-- No toca FP, cristales, ligas ni ninguna tabla de estudiantes existente.
-- ---------------------------------------------------------------------------

-- ── 1. Tablas ───────────────────────────────────────────────────────────────
create table if not exists public.caso_dia (
  materia    text not null check (materia in ('gestion-proyectos', 'logistica', 'macroeconomia')),
  fecha      date not null,
  preguntas  jsonb not null,
  publicado_por uuid references auth.users (id) on delete set null,
  publicado  timestamptz not null default now(),
  primary key (materia, fecha)
);

create table if not exists public.caso_dia_intentos (
  user_id   uuid not null references auth.users (id) on delete cascade,
  materia   text not null,
  fecha     date not null,
  iniciado  timestamptz not null default now(),
  marca     timestamptz not null default now(),
  respuestas jsonb not null default '[]'::jsonb,
  aciertos  integer not null default 0,
  puntos    integer not null default 0,
  terminado timestamptz,
  primary key (user_id, materia, fecha),
  foreign key (materia, fecha) references public.caso_dia (materia, fecha) on delete cascade
);
create index if not exists caso_dia_intentos_dia_idx on public.caso_dia_intentos (materia, fecha, puntos desc);
create index if not exists caso_dia_intentos_user_idx on public.caso_dia_intentos (user_id, fecha);

create table if not exists public.parches (
  id        uuid primary key default gen_random_uuid(),
  nombre    text not null check (char_length(btrim(nombre)) between 1 and 40),
  codigo    text not null unique check (codigo ~ '^[0-9]{6}$'),
  creado_por uuid references auth.users (id) on delete set null,
  creado    timestamptz not null default now()
);

create table if not exists public.parche_miembros (
  parche_id uuid not null references public.parches (id) on delete cascade,
  user_id   uuid not null references auth.users (id) on delete cascade,
  unido     timestamptz not null default now(),
  primary key (parche_id, user_id)
);
create index if not exists parche_miembros_user_idx on public.parche_miembros (user_id);

alter table public.caso_dia          enable row level security;
alter table public.caso_dia_intentos enable row level security;
alter table public.parches           enable row level security;
alter table public.parche_miembros   enable row level security;
/* Sin políticas, a propósito: solo se entra por las funciones. */
revoke all on public.caso_dia, public.caso_dia_intentos, public.parches, public.parche_miembros from anon, authenticated;

comment on table public.caso_dia is
'Caso del Día (0179): un caso por materia y día de Bogotá, el mismo para todos. Puntos propios; no toca FP ni cristales.';
comment on table public.parches is
'Parches (0179): grupos privados de amigos con tabla del Caso del Día por temporada de 14 días y corona.';

-- ── 2. Ayudas ───────────────────────────────────────────────────────────────
create or replace function public.caso_dia_hoy_fecha()
returns date
language sql stable
as $$ select (now() at time zone 'America/Bogota')::date; $$;

/* Temporada n (desde 1) de una fecha, con su inicio y su fin. */
create or replace function public.parche_temporada(p_fecha date default null)
returns table (numero integer, inicio date, fin date)
language sql stable
as $$
  with f as (select coalesce(p_fecha, public.caso_dia_hoy_fecha()) as d),
       n as (select greatest(0, floor((f.d - date '2026-11-30') / 14.0))::integer as k from f)
  select n.k + 1, date '2026-11-30' + n.k * 14, date '2026-11-30' + n.k * 14 + 13 from n;
$$;

/* La tarjeta pública de un estudiante (lo justo para pintar su mascota). */
create or replace function public.caso_dia_tarjeta(p_uid uuid)
returns jsonb
language sql security definer set search_path = public stable
as $$
  select jsonb_build_object(
    'apodo', coalesce(nullif(btrim(p.nickname), ''), 'Estudiante'),
    'mascota_especie', p.mascota_especie,
    'mascota_paleta', p.mascota_paleta,
    'mascota_ojos', p.mascota_ojos,
    'mascota_nombre', p.mascota_nombre,
    'mascota_puestos', coalesce(p.mascota_puestos, '{}'::text[]),
    'soy_yo', p_uid = auth.uid())
  from public.profiles p where p.user_id = p_uid;
$$;

/* Las preguntas sin la correcta: lo que viaja al navegador antes de responder. */
create or replace function public.caso_dia_sin_correcta(p_preguntas jsonb)
returns jsonb
language sql immutable
as $$
  select coalesce(jsonb_agg(q - 'correcta' order by o), '[]'::jsonb)
    from jsonb_array_elements(p_preguntas) with ordinality as t(q, o);
$$;

-- ── 3. El Caso del Día ──────────────────────────────────────────────────────
/*
 * Todo lo que pinta la tarjeta «HOY» de una materia: si ya está publicado, mi
 * intento, cuántos jugaron y el podio del día. Las preguntas solo se mandan
 * si ya abrí el caso (o terminé).
 */
create or replace function public.caso_dia_estado(p_materia text)
returns jsonb
language plpgsql security definer set search_path = public stable
as $$
declare
  v_uid uuid := auth.uid();
  v_hoy date := public.caso_dia_hoy_fecha();
  c public.caso_dia;
  i public.caso_dia_intentos;
  v_podio jsonb;
  v_n integer;
  v_puesto integer;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '28000'; end if;
  select * into c from public.caso_dia where materia = p_materia and fecha = v_hoy;
  select * into i from public.caso_dia_intentos where user_id = v_uid and materia = p_materia and fecha = v_hoy;
  select count(*)::integer into v_n from public.caso_dia_intentos where materia = p_materia and fecha = v_hoy and terminado is not null;
  select coalesce(jsonb_agg(t.j order by t.r), '[]'::jsonb) into v_podio from (
    select row_number() over (order by x.puntos desc, x.terminado) as r,
           public.caso_dia_tarjeta(x.user_id) || jsonb_build_object('puntos', x.puntos, 'aciertos', x.aciertos) as j
      from public.caso_dia_intentos x
     where x.materia = p_materia and x.fecha = v_hoy and x.terminado is not null
     order by x.puntos desc, x.terminado limit 3) t;
  if i.terminado is not null then
    select 1 + count(*)::integer into v_puesto from public.caso_dia_intentos x
     where x.materia = p_materia and x.fecha = v_hoy and x.terminado is not null
       and (x.puntos > i.puntos or (x.puntos = i.puntos and x.terminado < i.terminado));
  end if;
  return jsonb_build_object(
    'materia', p_materia,
    'fecha', v_hoy,
    'cierra', ((v_hoy + 1)::timestamp at time zone 'America/Bogota'),
    'publicado', c.materia is not null,
    'total', coalesce(jsonb_array_length(c.preguntas), 0),
    'jugaron', v_n,
    'podio', v_podio,
    'intento', case when i.user_id is null then null else jsonb_build_object(
       'estado', case when i.terminado is not null then 'terminado' else 'jugando' end,
       'respondidas', jsonb_array_length(i.respuestas),
       'aciertos', i.aciertos, 'puntos', i.puntos, 'puesto', v_puesto,
       'respuestas', i.respuestas) end,
    'preguntas', case when i.user_id is null then null
                      when i.terminado is not null then c.preguntas
                      else public.caso_dia_sin_correcta(c.preguntas) end
  );
end;
$$;

/* Publica el caso de hoy si nadie lo ha hecho (el primero gana; los demás lo leen). */
create or replace function public.caso_dia_publicar(p_materia text, p_preguntas jsonb)
returns jsonb
language plpgsql security definer set search_path = public volatile
as $$
declare
  v_uid uuid := auth.uid();
  v_n integer;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '28000'; end if;
  if p_materia not in ('gestion-proyectos', 'logistica', 'macroeconomia') then
    raise exception 'Esa materia no tiene Caso del Día' using errcode = '22023';
  end if;
  v_n := public.entreno_validar_preguntas(p_preguntas);
  if v_n <> 3 then raise exception 'El Caso del Día trae 3 decisiones (llegaron %)', v_n using errcode = '22023'; end if;
  insert into public.caso_dia (materia, fecha, preguntas, publicado_por)
  values (p_materia, public.caso_dia_hoy_fecha(), p_preguntas, v_uid)
  on conflict (materia, fecha) do nothing;
  return public.caso_dia_estado(p_materia);
end;
$$;

/* Abre el caso: desde aquí el intento cuenta. Si ya estaba abierto, no se reinicia. */
create or replace function public.caso_dia_empezar(p_materia text)
returns jsonb
language plpgsql security definer set search_path = public volatile
as $$
declare
  v_uid uuid := auth.uid();
  v_hoy date := public.caso_dia_hoy_fecha();
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '28000'; end if;
  if not exists (select 1 from public.caso_dia where materia = p_materia and fecha = v_hoy) then
    raise exception 'El caso de hoy todavía no está listo' using errcode = 'P0002';
  end if;
  insert into public.caso_dia_intentos (user_id, materia, fecha)
  values (v_uid, p_materia, v_hoy)
  on conflict (user_id, materia, fecha) do nothing;
  return public.caso_dia_estado(p_materia);
end;
$$;

/*
 * Responde la siguiente decisión. En orden, una vez cada una. El tiempo lo
 * mide la base desde la respuesta anterior (o desde que se abrió el caso).
 */
create or replace function public.caso_dia_responder(p_materia text, p_indice integer, p_opcion text)
returns jsonb
language plpgsql security definer set search_path = public volatile
as $$
declare
  v_uid uuid := auth.uid();
  v_hoy date := public.caso_dia_hoy_fecha();
  i public.caso_dia_intentos;
  c public.caso_dia;
  v_q jsonb;
  v_ok boolean;
  v_seg numeric;
  v_pts integer;
  v_total integer;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '28000'; end if;
  select * into i from public.caso_dia_intentos
   where user_id = v_uid and materia = p_materia and fecha = v_hoy for update;
  if not found then raise exception 'Primero abre el caso de hoy' using errcode = 'P0002'; end if;
  if i.terminado is not null then raise exception 'Ya jugaste el caso de hoy' using errcode = '23505'; end if;
  select * into c from public.caso_dia where materia = p_materia and fecha = v_hoy;
  v_total := jsonb_array_length(c.preguntas);
  if p_indice <> jsonb_array_length(i.respuestas) then
    raise exception 'Esa decisión no es la que sigue' using errcode = '22023';
  end if;
  v_q := c.preguntas -> p_indice;
  v_ok := (v_q ->> 'correcta') = p_opcion;
  v_seg := extract(epoch from (now() - i.marca));
  v_pts := case when v_ok then 100 + round(50 * greatest(0, 60 - v_seg) / 60)::integer else 0 end;
  update public.caso_dia_intentos set
    respuestas = respuestas || jsonb_build_array(jsonb_build_object('opcion', p_opcion, 'acerto', v_ok, 'puntos', v_pts, 'segundos', round(v_seg, 1))),
    aciertos = aciertos + case when v_ok then 1 else 0 end,
    puntos = puntos + v_pts,
    marca = now(),
    terminado = case when p_indice + 1 >= v_total then now() else null end
  where user_id = v_uid and materia = p_materia and fecha = v_hoy;
  return jsonb_build_object('acerto', v_ok, 'correcta', v_q ->> 'correcta', 'puntos', v_pts,
                            'fin', p_indice + 1 >= v_total, 'estado', public.caso_dia_estado(p_materia));
end;
$$;

/* El ranking del día de una materia: los 50 primeros y mi fila. */
create or replace function public.caso_dia_ranking(p_materia text)
returns jsonb
language sql security definer set search_path = public stable
as $$
  with t as (
    select x.user_id, x.puntos, x.aciertos,
           row_number() over (order by x.puntos desc, x.terminado) as puesto
      from public.caso_dia_intentos x
     where x.materia = p_materia and x.fecha = public.caso_dia_hoy_fecha() and x.terminado is not null
  )
  select coalesce(jsonb_agg(public.caso_dia_tarjeta(t.user_id) || jsonb_build_object('puntos', t.puntos, 'aciertos', t.aciertos, 'puesto', t.puesto) order by t.puesto), '[]'::jsonb)
    from t where t.puesto <= 50 or t.user_id = auth.uid();
$$;

-- ── 4. Los parches ──────────────────────────────────────────────────────────
create or replace function public.parche_es_miembro(p_parche uuid)
returns boolean
language sql security definer set search_path = public stable
as $$ select exists (select 1 from public.parche_miembros where parche_id = p_parche and user_id = auth.uid()); $$;

/* Puntos de cada miembro en una temporada, ordenados. */
create or replace function public.parche_puntos(p_parche uuid, p_inicio date, p_fin date)
returns table (user_id uuid, puntos integer, casos integer, puesto integer)
language sql security definer set search_path = public stable
as $$
  with m as (
    select pm.user_id,
           coalesce(sum(x.puntos), 0)::integer as puntos,
           count(x.user_id)::integer as casos
      from public.parche_miembros pm
      left join public.caso_dia_intentos x
        on x.user_id = pm.user_id and x.terminado is not null and x.fecha between p_inicio and p_fin
     where pm.parche_id = p_parche
     group by pm.user_id
  )
  select m.user_id, m.puntos, m.casos,
         row_number() over (order by m.puntos desc, m.casos, (select nickname from public.profiles where profiles.user_id = m.user_id))::integer
    from m;
$$;

/* El campeón de la temporada anterior (null en la primera o si nadie sumó). */
create or replace function public.parche_campeon(p_parche uuid, p_fecha date default null)
returns uuid
language sql security definer set search_path = public stable
as $$
  with t as (select * from public.parche_temporada(p_fecha)),
       a as (select * from public.parche_temporada((select inicio from t) - 1))
  select pp.user_id from public.parche_puntos(p_parche, (select inicio from a), (select fin from a)) pp
   where (select numero from t) > 1 and pp.puesto = 1 and pp.puntos > 0;
$$;

create or replace function public.parche_crear(p_nombre text)
returns jsonb
language plpgsql security definer set search_path = public volatile
as $$
declare
  v_uid uuid := auth.uid();
  v_codigo text;
  v_id uuid;
  v_k integer := 0;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '28000'; end if;
  if coalesce(btrim(p_nombre), '') = '' then raise exception 'Ponle nombre al parche' using errcode = '22023'; end if;
  if (select count(*) from public.parche_miembros where user_id = v_uid) >= 10 then
    raise exception 'Ya estás en 10 parches' using errcode = '54000';
  end if;
  loop
    v_k := v_k + 1;
    v_codigo := lpad((floor(random() * 1000000))::integer::text, 6, '0');
    exit when not exists (select 1 from public.parches where codigo = v_codigo) or v_k > 30;
  end loop;
  insert into public.parches (nombre, codigo, creado_por) values (left(btrim(p_nombre), 40), v_codigo, v_uid) returning id into v_id;
  insert into public.parche_miembros (parche_id, user_id) values (v_id, v_uid);
  return public.parche_tabla(v_id);
end;
$$;

create or replace function public.parche_unirse(p_codigo text)
returns jsonb
language plpgsql security definer set search_path = public volatile
as $$
declare
  v_uid uuid := auth.uid();
  v_id uuid;
begin
  if v_uid is null then raise exception 'Sin sesión' using errcode = '28000'; end if;
  select id into v_id from public.parches where codigo = btrim(p_codigo);
  if v_id is null then raise exception 'No hay un parche con ese código' using errcode = 'P0002'; end if;
  if not public.parche_es_miembro(v_id) then
    if (select count(*) from public.parche_miembros where parche_id = v_id) >= 30 then
      raise exception 'Ese parche ya está lleno (30)' using errcode = '54000';
    end if;
    if (select count(*) from public.parche_miembros where user_id = v_uid) >= 10 then
      raise exception 'Ya estás en 10 parches' using errcode = '54000';
    end if;
    insert into public.parche_miembros (parche_id, user_id) values (v_id, v_uid) on conflict do nothing;
  end if;
  return public.parche_tabla(v_id);
end;
$$;

create or replace function public.parche_salir(p_parche uuid)
returns void
language sql security definer set search_path = public volatile
as $$
  delete from public.parche_miembros where parche_id = p_parche and user_id = auth.uid();
$$;

/* La tabla de un parche: temporada, miembros con puntos y puesto, el campeón anterior. */
create or replace function public.parche_tabla(p_parche uuid)
returns jsonb
language plpgsql security definer set search_path = public stable
as $$
declare
  p public.parches;
  t record;
  v_campeon uuid;
  v_filas jsonb;
begin
  if auth.uid() is null then raise exception 'Sin sesión' using errcode = '28000'; end if;
  select * into p from public.parches where id = p_parche;
  if not found or not public.parche_es_miembro(p_parche) then
    raise exception 'No estás en ese parche' using errcode = '42501';
  end if;
  select * into t from public.parche_temporada();
  v_campeon := public.parche_campeon(p_parche);
  select coalesce(jsonb_agg(public.caso_dia_tarjeta(pp.user_id) || jsonb_build_object(
           'puntos', pp.puntos, 'casos', pp.casos, 'puesto', pp.puesto, 'corona', pp.user_id = v_campeon,
           'hoy', exists (select 1 from public.caso_dia_intentos x where x.user_id = pp.user_id and x.fecha = public.caso_dia_hoy_fecha() and x.terminado is not null))
         order by pp.puesto), '[]'::jsonb) into v_filas
    from public.parche_puntos(p_parche, t.inicio, t.fin) pp;
  return jsonb_build_object(
    'id', p.id, 'nombre', p.nombre, 'codigo', p.codigo,
    'temporada', jsonb_build_object('numero', t.numero, 'inicio', t.inicio, 'fin', t.fin,
                                    'quedan', (t.fin - public.caso_dia_hoy_fecha()) + 1),
    'campeon', case when v_campeon is null then null else public.caso_dia_tarjeta(v_campeon) end,
    'miembros', v_filas);
end;
$$;

/* Mis parches, para la portada del juego: lo justo de cada uno. */
create or replace function public.parches_mios()
returns jsonb
language sql security definer set search_path = public stable
as $$
  with t as (select * from public.parche_temporada()),
       mios as (select p.* from public.parches p join public.parche_miembros pm on pm.parche_id = p.id and pm.user_id = auth.uid())
  select coalesce(jsonb_agg(jsonb_build_object(
      'id', mios.id, 'nombre', mios.nombre, 'codigo', mios.codigo,
      'miembros', (select count(*) from public.parche_miembros where parche_id = mios.id),
      'caras', (select coalesce(jsonb_agg(public.caso_dia_tarjeta(pp.user_id) || jsonb_build_object('puntos', pp.puntos) order by pp.puesto), '[]'::jsonb)
                  from public.parche_puntos(mios.id, (select inicio from t), (select fin from t)) pp where pp.puesto <= 5),
      'yo', (select jsonb_build_object('puesto', pp.puesto, 'puntos', pp.puntos)
               from public.parche_puntos(mios.id, (select inicio from t), (select fin from t)) pp where pp.user_id = auth.uid()),
      'quedan', ((select fin from t) - public.caso_dia_hoy_fecha()) + 1,
      'temporada', (select numero from t)
    ) order by mios.creado), '[]'::jsonb)
  from mios;
$$;

-- ── 5. Permisos ─────────────────────────────────────────────────────────────
revoke all on function public.caso_dia_tarjeta(uuid) from public, anon, authenticated;
revoke all on function public.parche_puntos(uuid, date, date) from public, anon, authenticated;
revoke all on function public.parche_campeon(uuid, date) from public, anon, authenticated;
revoke all on function public.parche_es_miembro(uuid) from public, anon, authenticated;
revoke all on function public.caso_dia_estado(text) from public, anon;
revoke all on function public.caso_dia_publicar(text, jsonb) from public, anon;
revoke all on function public.caso_dia_empezar(text) from public, anon;
revoke all on function public.caso_dia_responder(text, integer, text) from public, anon;
revoke all on function public.caso_dia_ranking(text) from public, anon;
revoke all on function public.parche_crear(text) from public, anon;
revoke all on function public.parche_unirse(text) from public, anon;
revoke all on function public.parche_salir(uuid) from public, anon;
revoke all on function public.parche_tabla(uuid) from public, anon;
revoke all on function public.parches_mios() from public, anon;

grant execute on function public.caso_dia_estado(text) to authenticated;
grant execute on function public.caso_dia_publicar(text, jsonb) to authenticated;
grant execute on function public.caso_dia_empezar(text) to authenticated;
grant execute on function public.caso_dia_responder(text, integer, text) to authenticated;
grant execute on function public.caso_dia_ranking(text) to authenticated;
grant execute on function public.parche_crear(text) to authenticated;
grant execute on function public.parche_unirse(text) to authenticated;
grant execute on function public.parche_salir(uuid) to authenticated;
grant execute on function public.parche_tabla(uuid) to authenticated;
grant execute on function public.parches_mios() to authenticated;

/*
 * Para deshacer (solo lo nuevo; no toca nada de estudiantes existente):
 *   drop function if exists public.parches_mios(), public.parche_tabla(uuid), public.parche_salir(uuid),
 *     public.parche_unirse(text), public.parche_crear(text), public.parche_campeon(uuid, date),
 *     public.parche_puntos(uuid, date, date), public.parche_es_miembro(uuid), public.caso_dia_ranking(text),
 *     public.caso_dia_responder(text, integer, text), public.caso_dia_empezar(text),
 *     public.caso_dia_publicar(text, jsonb), public.caso_dia_estado(text), public.caso_dia_sin_correcta(jsonb),
 *     public.caso_dia_tarjeta(uuid), public.parche_temporada(date), public.caso_dia_hoy_fecha();
 *   drop table if exists public.parche_miembros, public.parches, public.caso_dia_intentos, public.caso_dia;
 */
