-- ═══════════════════════════════════════════════════════════════════════════
-- 0180 — MACHO O HEMBRA (la mascota)
--
-- GUARDIAN: cambio de esquema a proposito (añade una columna y una función,
-- y amigos_estado() trae el dato; no toca filas existentes)
--
-- Mateo, 3-dic-2026: «permite que haya una diferenciación entre el masculino
-- y el femenino… si dicen que es femenina le pones las pestañas, y si no,
-- no». Una columna más de la mascota, como mascota_ojos (0163): se LEE desde
-- el cliente y se ESCRIBE solo por su función. NULL = sin elegir, se pinta
-- sin pestañas (como macho). Aditiva e idempotente: ninguna mascota cambia
-- hasta que su dueño elija.
-- ═══════════════════════════════════════════════════════════════════════════

alter table public.profiles
  add column if not exists mascota_sexo text;

comment on column public.profiles.mascota_sexo is
'Macho o hembra de la mascota (0180): macho, hembra o NULL (sin elegir; se pinta como macho). Con hembra los ojos llevan pestañas. La escribe mascota_sexo_elegir().';

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'profiles_mascota_sexo_valida') then
    alter table public.profiles add constraint profiles_mascota_sexo_valida
      check (mascota_sexo is null or mascota_sexo in ('macho', 'hembra'));
  end if;
end;
$$;

create or replace function public.mascota_sexo_elegir(p_sexo text)
returns public.profiles
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid  uuid := auth.uid();
  v_sexo text := nullif(p_sexo, '');
  v_fila public.profiles;
begin
  if v_uid is null then
    raise exception 'Se requiere sesión para cambiar tu mascota' using errcode = '42501';
  end if;

  if v_sexo is not null and v_sexo not in ('macho', 'hembra') then
    raise exception 'Valor desconocido: %', p_sexo using errcode = '22023';
  end if;

  update public.profiles
     set mascota_sexo = v_sexo
   where user_id = v_uid
     and mascota_especie is not null
  returning * into v_fila;

  if v_fila.user_id is null then
    raise exception 'No hay mascota a la que cambiarle esto' using errcode = '22023';
  end if;

  return v_fila;
end;
$$;

revoke all on function public.mascota_sexo_elegir(text) from public, anon;
grant execute on function public.mascota_sexo_elegir(text) to authenticated;

-- ── La pantalla de Amigos: cada tarjeta trae si la mascota es hembra ───────
-- Copia exacta de amigos_estado() de 0170_amigos_estado_vestidos.sql con UNA
-- clave más (mascota_sexo), para que las amigas salgan con pestañas. Misma
-- firma: los permisos de 0164 se conservan. Para deshacer, correr esa 0170.
create or replace function public.amigos_estado()
returns jsonb
language sql
security definer
set search_path = public
stable
as $$
  with mias as (
    select a.*,
           case when a.solicitante = auth.uid() then a.receptor else a.solicitante end as otro
      from public.amistades a
     where auth.uid() in (a.solicitante, a.receptor)
  ),
  enriquecida as (
    select m.*,
           jsonb_build_object(
             'amistad_id', m.id,
             'apodo', p.nickname,
             'mascota_especie', p.mascota_especie,
             'mascota_nombre', p.mascota_nombre,
             'mascota_paleta', p.mascota_paleta,
             'mascota_ojos', p.mascota_ojos,
             'mascota_sexo', p.mascota_sexo,
             'mascota_puestos', p.mascota_puestos,
             'racha', case
                        when p.last_activity_day >= (now() at time zone 'America/Bogota')::date - 1
                        then coalesce(p.streak, 0) else 0 end,
             'estudio_hoy', coalesce(p.last_activity_day = (now() at time zone 'America/Bogota')::date, false),
             'user_id', p.user_id
           ) as tarjeta
      from mias m
      join public.profiles p on p.user_id = m.otro
  )
  select jsonb_build_object(
    'amigos',    coalesce((select jsonb_agg(tarjeta order by tarjeta->>'apodo') from enriquecida where estado = 'aceptada'), '[]'::jsonb),
    'recibidas', coalesce((select jsonb_agg(tarjeta order by creada desc)       from enriquecida where estado = 'pendiente' and receptor = auth.uid()), '[]'::jsonb),
    'enviadas',  coalesce((select jsonb_agg(tarjeta order by creada desc)       from enriquecida where estado = 'pendiente' and solicitante = auth.uid()), '[]'::jsonb)
  );
$$;
