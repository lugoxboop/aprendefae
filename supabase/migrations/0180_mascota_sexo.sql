-- ═══════════════════════════════════════════════════════════════════════════
-- 0180 — MACHO O HEMBRA (la mascota)
--
-- GUARDIAN: cambio de esquema a proposito (añade una columna y una función;
-- no toca filas existentes)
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
