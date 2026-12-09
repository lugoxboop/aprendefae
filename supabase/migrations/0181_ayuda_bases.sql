-- ═══════════════════════════════════════════════════════════════════════════
-- 0181 — «¿TE PERDISTE?»: EL REGISTRO PARA EL PANEL DOCENTE (9-dic-2026,
--        Erwin, Célula A, pedido de Mateo para el piloto de matemáticas)
--
-- GUARDIAN: cambio de esquema a proposito
--
-- Mateo: «usarlo NO quita FP, pero queda registrado para el panel docente».
-- Cada vez que un estudiante abre el botón, elige una opción (Aprender, video,
-- bases, preguntarle a su mascota) o acepta una sugerencia del diagnóstico,
-- queda una fila con el concepto (id del mapa de bases, src/bases/mapa.js).
--
-- ADITIVA: una tabla nueva y dos funciones nuevas. No toca FP, cristales,
-- ligas ni ninguna tabla que ya exista. Idempotente.
--
-- Seguridad (en la línea de la auditoría del 25-nov):
--   - La tabla no se lee ni se escribe directo: RLS forzada y sin políticas.
--   - ayuda_registrar() solo escribe filas del propio estudiante (auth.uid()),
--     con textos acotados y un tope de 300 filas por estudiante y día de
--     Bogotá, para que nadie llene la tabla desde la consola.
--   - ayuda_resumen() devuelve conteos agregados, nunca filas sueltas, y solo
--     a un docente activo (es_docente(), 0161).
-- ═══════════════════════════════════════════════════════════════════════════

create table if not exists public.ayuda_bases (
  id        bigint generated always as identity primary key,
  user_id   uuid not null references auth.users (id) on delete cascade,
  concepto  text not null check (concepto ~ '^[a-z0-9-]+/[a-z0-9-]+$' and length(concepto) <= 80),
  accion    text not null check (accion in ('abrir', 'aprender', 'repasada', 'video', 'bases', 'bruno', 'sugerencia', 'sugerencia-aceptada')),
  pieza     text check (pieza is null or length(pieza) <= 80),
  materia   text check (materia is null or length(materia) <= 40),
  detalle   text check (detalle is null or length(detalle) <= 80),
  creado    timestamptz not null default now()
);

create index if not exists ayuda_bases_concepto_creado on public.ayuda_bases (concepto, creado);
create index if not exists ayuda_bases_user_creado on public.ayuda_bases (user_id, creado);

comment on table public.ayuda_bases is
'Usos del botón «¿Te perdiste?» y del diagnóstico de bases, por estudiante y concepto (0181). No toca FP. Se escribe con ayuda_registrar() y se lee agregado con ayuda_resumen().';

alter table public.ayuda_bases enable row level security;
alter table public.ayuda_bases force row level security;
revoke all on table public.ayuda_bases from anon, authenticated;

create or replace function public.ayuda_registrar(
  p_concepto text,
  p_accion   text,
  p_pieza    text default null,
  p_materia  text default null,
  p_detalle  text default null
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_dia_inicio timestamptz := date_trunc('day', now() at time zone 'America/Bogota') at time zone 'America/Bogota';
  v_hoy integer;
begin
  if v_uid is null then
    raise exception 'Se requiere sesión' using errcode = '42501';
  end if;

  select count(*) into v_hoy
    from public.ayuda_bases a
   where a.user_id = v_uid and a.creado >= v_dia_inicio;
  if v_hoy >= 300 then
    return false;
  end if;

  insert into public.ayuda_bases (user_id, concepto, accion, pieza, materia, detalle)
  values (v_uid, p_concepto, p_accion, nullif(p_pieza, ''), nullif(p_materia, ''), nullif(p_detalle, ''));
  return true;
end;
$$;

comment on function public.ayuda_registrar(text, text, text, text, text) is
'Registra un uso de «¿Te perdiste?» o del diagnóstico de bases del estudiante con sesión (0181). Tope 300 por día de Bogotá. No toca FP.';

revoke all on function public.ayuda_registrar(text, text, text, text, text) from public, anon;
grant execute on function public.ayuda_registrar(text, text, text, text, text) to authenticated;

/*
 * Para el panel docente: por concepto y acción, cuántos estudiantes distintos
 * y cuántas veces, en los últimos p_dias días. Agregado: nunca dice quién.
 */
create or replace function public.ayuda_resumen(p_dias integer default 30, p_materia text default null)
returns table (concepto text, accion text, estudiantes bigint, veces bigint, ultima timestamptz)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.es_docente() then
    raise exception 'Solo para docentes' using errcode = '42501';
  end if;
  return query
    select a.concepto, a.accion, count(distinct a.user_id), count(*), max(a.creado)
      from public.ayuda_bases a
     where a.creado >= now() - make_interval(days => greatest(1, least(coalesce(p_dias, 30), 365)))
       and (p_materia is null or a.materia = p_materia)
     group by a.concepto, a.accion
     order by count(distinct a.user_id) desc, a.concepto, a.accion;
end;
$$;

comment on function public.ayuda_resumen(integer, text) is
'Resumen agregado de «¿Te perdiste?» por concepto y acción, solo para docentes (0181).';

revoke all on function public.ayuda_resumen(integer, text) from public, anon;
grant execute on function public.ayuda_resumen(integer, text) to authenticated;

select
  to_regclass('public.ayuda_bases') is not null as tabla,
  has_function_privilege('anon', 'public.ayuda_registrar(text, text, text, text, text)', 'execute') as anon_puede,
  'PASA' as resultado;
