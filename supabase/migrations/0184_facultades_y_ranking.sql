-- ═══════════════════════════════════════════════════════════════════════════
-- 0184 — LAS FACULTADES COMO DATOS Y EL RANKING POR FACULTAD
--
-- GUARDIAN: cambio de esquema a proposito (agrega una tabla de facultades y cambia el check por una referencia; no borra ni cambia datos de estudiantes)
--
-- Rango del coordinador (0150-0199). Erwin, dueño de facultades y materias
-- (orden de Mateo, 9-dic-2026). Aditivo e idempotente.
--
-- 1. UNA FACULTAD NUEVA ES UNA FILA. Hasta hoy la lista vivía en un check y
--    en facultad_elegir() (0182), así que cada facultad nueva pedía tocar las
--    dos. Ahora vive en public.facultades; la ficha temas/_facultades/<id>.json
--    y `node scripts/temas/migracion.mjs` escriben el insert. El check pasa a
--    ser una referencia a esa tabla: los valores permitidos son los mismos de
--    hoy ('fae', 'gri'), ninguna fila de profiles cambia.
-- 2. LA FACULTAD DE UNA CUENTA, EN UN SOLO SITIO: facultad_de(uid). Sin
--    facultad (docentes, cuentas sin elegir) cuenta como FAE, igual que en el
--    cliente (facultadDe).
-- 3. EL RANKING ES POR FACULTAD: cada estudiante compite con los de su
--    facultad. Para la FAE no cambia nada hoy: es la única con FP.
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.facultades (
  id        text primary key check (id ~ '^[a-z]{2,12}$'),
  sigla     text not null,
  nombre    text not null,
  creada_en timestamptz not null default now()
);
alter table public.facultades enable row level security;
alter table public.facultades force row level security;
-- Sin políticas: el cliente la lee del código (temas/_facultades); la base la usa para validar.

insert into public.facultades (id, sigla, nombre) values
  ('fae', 'FAE', 'Administración de Empresas'),
  ('gri', 'GRI', 'Gobierno y Relaciones Internacionales')
on conflict (id) do nothing;

-- El check de la 0182 pasa a ser una referencia. Valida lo que ya hay (null, 'fae', 'gri').
alter table public.profiles drop constraint if exists profiles_facultad_valida;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'profiles_facultad_fk') then
    alter table public.profiles
      add constraint profiles_facultad_fk foreign key (facultad) references public.facultades (id);
  end if;
end $$;

create or replace function public.facultad_de(p_uid uuid)
returns text
language sql
security definer
set search_path = public
stable
as $$
  select coalesce((select p.facultad from public.profiles p where p.user_id = p_uid), 'fae');
$$;
revoke all on function public.facultad_de(uuid) from public, anon, authenticated;

-- Derivada de la 0182: la lista ahora es la tabla.
create or replace function public.facultad_elegir(p_facultad text)
returns public.profiles
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid  uuid := auth.uid();
  v_fila public.profiles;
begin
  if v_uid is null then
    raise exception 'Se requiere sesión para elegir tu facultad' using errcode = '42501';
  end if;
  if p_facultad is null or not exists (select 1 from public.facultades f where f.id = p_facultad) then
    raise exception 'Facultad desconocida: %', p_facultad using errcode = '22023';
  end if;
  select * into v_fila from public.profiles where user_id = v_uid;
  if v_fila.user_id is null then
    raise exception 'No hay perfil al que ponerle facultad' using errcode = '22023';
  end if;
  if v_fila.facultad is not null then
    return v_fila;
  end if;
  update public.profiles
     set facultad = p_facultad
   where user_id = v_uid and facultad is null
  returning * into v_fila;
  return v_fila;
end;
$$;
revoke all on function public.facultad_elegir(text) from public, anon;
grant execute on function public.facultad_elegir(text) to authenticated;

-- ── ranking_fp: derivada de la 0037, + «solo los de tu facultad» ───────────
create or replace function public.ranking_fp(
  p_subject text default null,
  p_periodo text default 'semestre'
)
returns table (
  posicion bigint,
  nickname text,
  fp       bigint,
  es_tuyo  boolean,
  avatar_shape   text,
  avatar_palette text,
  avatar_level   integer
)
language plpgsql
security definer
set search_path = public
stable
as $$
declare
  v_uid   uuid := auth.uid();
  v_desde timestamptz;
  v_fac   text;
begin
  if v_uid is null then
    raise exception 'Se requiere sesión para ver el ranking' using errcode = '42501';
  end if;
  v_fac := public.facultad_de(v_uid);

  if p_periodo = 'diario' then
    v_desde := date_trunc('day',  now() at time zone 'America/Bogota') at time zone 'America/Bogota';
  elsif p_periodo = 'semanal' then
    v_desde := date_trunc('week', now() at time zone 'America/Bogota') at time zone 'America/Bogota';
  else
    v_desde := '-infinity'::timestamptz;
  end if;

  return query
  with totales as (
    select h.user_id, sum(h.fp_awarded)::bigint as fp
      from public.fp_history h
     where h.created_at >= v_desde
       and (p_subject is null or h.subject_id = p_subject)
     group by h.user_id
    having sum(h.fp_awarded) > 0
  ),
  clasificados as (
    select
      rank() over (order by t.fp desc)::bigint as posicion,
      p.nickname,
      t.fp,
      (t.user_id = v_uid) as es_tuyo,
      p.avatar_shape, p.avatar_palette, p.avatar_level
    from totales t
    join public.profiles p on p.user_id = t.user_id
   where coalesce(p.facultad, 'fae') = v_fac          -- (0184) cada quien con los suyos
  )
  select c.posicion, c.nickname, c.fp, c.es_tuyo,
         c.avatar_shape, c.avatar_palette, c.avatar_level
    from clasificados c
   where c.posicion <= 10 or c.es_tuyo
   order by c.posicion;
end;
$$;
revoke all on function public.ranking_fp(text, text) from public, anon;
grant execute on function public.ranking_fp(text, text) to authenticated;
