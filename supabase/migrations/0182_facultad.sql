-- ═══════════════════════════════════════════════════════════════════════════
-- 0182 — LA FACULTAD DE CADA ESTUDIANTE (el «diferenciador de caminos»)
--
-- GUARDIAN: cambio de esquema a proposito (agrega una columna y una función; no borra ni cambia datos)
--
-- Rango del coordinador (0150-0199). Aditivo e idempotente.
--
-- Mateo, 9-dic: planck.com.co ya no es solo de la FAE. Al crear la cuenta el
-- estudiante elige facultad (Administración de Empresas o Gobierno y
-- Relaciones Internacionales) y, una vez elegida, queda fija: siempre entra a
-- su hub y no puede saltar a otra.
--
-- Tres decisiones:
--   1. TODOS LOS QUE YA TIENEN CUENTA SON DE LA FAE, sin preguntarles. La
--      columna nace con valor por defecto 'fae', así que las filas existentes
--      la leen como 'fae' (no se reescribe ninguna fila). Justo después se
--      quita el valor por defecto: las cuentas NUEVAS nacen sin facultad y el
--      primer ingreso se la pregunta.
--   2. QUEDA FIJA DE VERDAD. El estudiante no tiene permiso de escribir la
--      columna (desde la 0032 solo escribe nickname y full_name). La única
--      puerta es facultad_elegir(), que solo escribe si todavía está vacía.
--      Corregir una equivocación es cosa de un administrador, a mano.
--   3. EL CHECK ES UNA LISTA: una facultad nueva = ampliar el check y la
--      lista de la función, como se hizo con las mascotas (0173).
-- ═══════════════════════════════════════════════════════════════════════════

alter table public.profiles add column if not exists facultad text default 'fae';
alter table public.profiles alter column facultad drop default;

alter table public.profiles drop constraint if exists profiles_facultad_valida;
alter table public.profiles add constraint profiles_facultad_valida
  check (facultad is null or facultad in ('fae', 'gri'));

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

  if p_facultad is null or p_facultad not in ('fae', 'gri') then
    raise exception 'Facultad desconocida: %', p_facultad using errcode = '22023';
  end if;

  select * into v_fila from public.profiles where user_id = v_uid;
  if v_fila.user_id is null then
    raise exception 'No hay perfil al que ponerle facultad' using errcode = '22023';
  end if;

  -- Ya elegida: no se cambia. Se devuelve la fila tal cual (repetir con la
  -- misma facultad no es un error; pedir otra tampoco la cambia).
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
