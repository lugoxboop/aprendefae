-- ---------------------------------------------------------------------------
-- Prueba de la migración 0180 (autorización de datos, Ley 1581).
--
-- 1. Sin aceptar, la versión no está vigente.
-- 2. Aceptar la deja vigente, con hora del servidor.
-- 3. Repetir no duplica ni cambia la hora de la primera.
-- 4. Lo de uno no cuenta para otro.
-- 5. Nadie lee la tabla directo con sesión de estudiante.
-- 6. Sin sesión no se registra nada.
-- 7. Una versión o un origen raros se rechazan.
--
-- Usuarios propios zzz-*, ROLLBACK al final: no toca a nadie real.
-- ---------------------------------------------------------------------------

begin;

create temp table res(n int, paso text, esperado text, obtenido text, ok boolean) on commit drop;
create temp table quien(rol text primary key, uid uuid, email text) on commit drop;
grant all on res to authenticated, anon;

insert into quien values
  ('a', gen_random_uuid(), 'zzz-a179-a@prueba.local'),
  ('b', gen_random_uuid(), 'zzz-a179-b@prueba.local');

insert into auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at,
                        raw_app_meta_data, raw_user_meta_data, aud, role)
select uid, email, '', now(), now(), now(), '{}'::jsonb, '{}'::jsonb, 'authenticated', 'authenticated' from quien;

create or replace function pg_temp.como(p_rol text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims',
    (select json_build_object('sub', uid, 'email', email, 'role', 'authenticated')::text from quien where rol = p_rol), true);
end;
$$;

-- ── 1 y 2 ─────────────────────────────────────────────────────────────────
select pg_temp.como('a');
set local role authenticated;
do $$ declare antes boolean; en timestamptz; despues boolean; begin
  antes := public.autorizacion_vigente('2026-12-03');
  en := public.autorizacion_registrar('2026-12-03', 'ingreso');
  despues := public.autorizacion_vigente('2026-12-03');
  perform set_config('a179.p1', antes::text, true);
  perform set_config('a179.p2', (despues and en is not null)::text, true);
  perform set_config('a179.en', en::text, true);
end $$;
reset role;
insert into res select 1, 'sin aceptar no está vigente', 'false', current_setting('a179.p1'), current_setting('a179.p1') = 'false';
insert into res select 2, 'aceptar la deja vigente con hora', 'true', current_setting('a179.p2'), current_setting('a179.p2') = 'true';

-- ── 3. Repetir ────────────────────────────────────────────────────────────
select pg_temp.como('a');
set local role authenticated;
do $$ declare en timestamptz; begin
  perform pg_sleep(0.01);
  en := public.autorizacion_registrar('2026-12-03', 'actualizacion');
  perform set_config('a179.p3', (en::text = current_setting('a179.en'))::text, true);
end $$;
reset role;
insert into res select 3, 'repetir conserva la hora y no duplica', 'true/1',
  current_setting('a179.p3') || '/' || (select count(*) from public.autorizaciones_datos a join quien q on q.uid = a.user_id where q.rol = 'a'),
  current_setting('a179.p3') = 'true' and (select count(*) from public.autorizaciones_datos a join quien q on q.uid = a.user_id where q.rol = 'a') = 1;

-- ── 4. Lo de uno no cuenta para otro ──────────────────────────────────────
select pg_temp.como('b');
set local role authenticated;
do $$ begin perform set_config('a179.p4', public.autorizacion_vigente('2026-12-03')::text, true); end $$;
reset role;
insert into res select 4, 'b no queda autorizado por a', 'false', current_setting('a179.p4'), current_setting('a179.p4') = 'false';

-- ── 5. La tabla no se lee directo ─────────────────────────────────────────
select pg_temp.como('b');
set local role authenticated;
do $$ begin
  begin
    perform count(*) from public.autorizaciones_datos;
    perform set_config('a179.p5', 'se pudo leer', true);
  exception when insufficient_privilege then
    perform set_config('a179.p5', 'negado', true);
  end;
end $$;
reset role;
insert into res select 5, 'leer la tabla con sesión de estudiante', 'negado', current_setting('a179.p5'), current_setting('a179.p5') = 'negado';

-- ── 6. Sin sesión ─────────────────────────────────────────────────────────
select set_config('request.jwt.claims', json_build_object('role', 'authenticated')::text, true);
set local role authenticated;
do $$ begin
  begin
    perform public.autorizacion_registrar('2026-12-03', 'ingreso');
    perform set_config('a179.p6', 'registró', true);
  exception when others then
    perform set_config('a179.p6', 'rechazado', true);
  end;
end $$;
reset role;
insert into res select 6, 'sin sesión no registra', 'rechazado', current_setting('a179.p6'), current_setting('a179.p6') = 'rechazado';

-- ── 7. Valores raros ──────────────────────────────────────────────────────
select pg_temp.como('b');
set local role authenticated;
do $$ declare malos int := 0; begin
  begin perform public.autorizacion_registrar('cualquiera', 'ingreso'); exception when check_violation then malos := malos + 1; end;
  begin perform public.autorizacion_registrar('2026-12-03', 'yo-mismo'); exception when check_violation then malos := malos + 1; end;
  perform set_config('a179.p7', malos::text, true);
end $$;
reset role;
insert into res select 7, 'versión y origen raros rechazados', '2', current_setting('a179.p7'), current_setting('a179.p7') = '2';

-- ── Resumen ────────────────────────────────────────────────────────────────
select n::text as n, paso, esperado, obtenido, case when ok then 'OK' else 'FALLA' end as estado from res
union all
select 'TOTAL', (select count(*) filter (where ok) || ' de ' || count(*) || ' en verde' from res), '', '',
       (select case when bool_and(ok) then 'TODO OK' else 'HAY FALLAS' end from res)
order by n;

rollback;
