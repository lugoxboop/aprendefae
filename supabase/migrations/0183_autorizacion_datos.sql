-- GUARDIAN: cambio de esquema a proposito
/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 0183 — AUTORIZACIÓN DE DATOS PERSONALES (Ley 1581 de 2012)
 *
 * Pedido de Mateo (3-dic-2026, Magno): al ingresar, el estudiante acepta la
 * política de privacidad de forma expresa, y queda constancia. Hasta hoy
 * el diálogo decía «Al entrar aceptas…», que es aceptación pasiva y no deja
 * prueba de quién aceptó, cuándo ni qué versión. La ley pide autorización
 * previa, expresa e informada, y poder demostrarla después (Decreto 1377,
 * arts. 7 y 8). Diagnóstico completo: orquestador/conocimiento/privacidad/.
 *
 * Qué agrega (solo agrega; no toca perfiles, FP ni ninguna tabla existente):
 *   · public.autorizaciones_datos: una fila por persona y versión aceptada.
 *     La hora la pone el servidor, nunca el navegador.
 *   · autorizacion_registrar(version, origen): guarda la aceptación propia.
 *     Repetirla no duplica ni cambia la hora de la primera.
 *   · autorizacion_vigente(version): ¿ya aceptó esta versión?
 *
 * Nadie lee ni escribe la tabla directo: solo por estas funciones, y cada
 * quien únicamente lo suyo. Si se borra la cuenta (derecho de supresión),
 * se van sus filas con ella.
 * ═══════════════════════════════════════════════════════════════════════════
 */

create table if not exists public.autorizaciones_datos (
  id          bigint generated always as identity primary key,
  user_id     uuid        not null references auth.users(id) on delete cascade,
  version     text        not null check (version ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  origen      text        not null check (origen in ('ingreso', 'actualizacion')),
  aceptada_en timestamptz not null default now(),
  unique (user_id, version)
);

alter table public.autorizaciones_datos enable row level security;
/* Sin políticas, a propósito: solo se entra por las funciones. */
revoke all on public.autorizaciones_datos from anon, authenticated;

comment on table public.autorizaciones_datos is
'Constancia de autorización de tratamiento de datos (0183, Ley 1581): quién aceptó qué versión de la política y cuándo (hora del servidor). Solo se agrega.';

create or replace function public.autorizacion_registrar(p_version text, p_origen text)
returns timestamptz
language plpgsql security definer set search_path = public volatile
as $$
declare
  v_uid uuid := auth.uid();
  v_en  timestamptz;
begin
  if v_uid is null then
    raise exception 'Sin sesión activa.' using errcode = '28000';
  end if;
  insert into public.autorizaciones_datos (user_id, version, origen)
  values (v_uid, p_version, p_origen)
  on conflict (user_id, version) do nothing;
  select aceptada_en into v_en
    from public.autorizaciones_datos
   where user_id = v_uid and version = p_version;
  return v_en;
end;
$$;

create or replace function public.autorizacion_vigente(p_version text)
returns boolean
language sql security definer set search_path = public stable
as $$
  select exists (
    select 1 from public.autorizaciones_datos
     where user_id = auth.uid() and version = p_version
  );
$$;

revoke all on function public.autorizacion_registrar(text, text) from public, anon;
revoke all on function public.autorizacion_vigente(text) from public, anon;
grant execute on function public.autorizacion_registrar(text, text) to authenticated;
grant execute on function public.autorizacion_vigente(text) to authenticated;
