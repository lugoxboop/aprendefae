-- ---------------------------------------------------------------------------
-- Prueba de la migración 0287 (la facultad de cada estudiante).
--
-- 1. Una cuenta nueva nace sin facultad (el primer ingreso se la pregunta).
-- 2. facultad_elegir la pone.
-- 3. Ya elegida, pedir otra NO la cambia (queda fija).
-- 4. El estudiante no puede escribir la columna directo.
-- 5. Una facultad desconocida se rechaza.
-- 6. Sin sesión no se elige nada.
-- 7. Lo de uno no toca a otro.
--
-- Usuarios propios zzz-*, ROLLBACK al final: no toca a nadie real.
-- ---------------------------------------------------------------------------

begin;

create temp table res(n int, paso text, esperado text, obtenido text, ok boolean) on commit drop;
create temp table quien(rol text primary key, uid uuid, email text) on commit drop;
grant all on res to authenticated, anon;

insert into quien values
  ('a', gen_random_uuid(), 'zzz-fac-a@prueba.local'),
  ('b', gen_random_uuid(), 'zzz-fac-b@prueba.local');

insert into auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at,
                        raw_app_meta_data, raw_user_meta_data, aud, role)
select uid, email, '', now(), now(), now(), '{}'::jsonb, '{}'::jsonb, 'authenticated', 'authenticated' from quien;

insert into public.profiles (user_id, nickname)
select uid, 'zzzfac' || rol from quien;

create or replace function pg_temp.como(p_rol text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims',
    (select json_build_object('sub', uid, 'email', email, 'role', 'authenticated')::text from quien where rol = p_rol), true);
end;
$$;

-- ── 1 ─────────────────────────────────────────────────────────────────────
insert into res select 1, 'cuenta nueva sin facultad', 'null',
  coalesce(facultad, 'null'), facultad is null
  from public.profiles where user_id = (select uid from quien where rol = 'a');

-- ── 2 y 3 ─────────────────────────────────────────────────────────────────
select pg_temp.como('a');
set local role authenticated;
do $$ declare f1 text; f2 text; begin
  select facultad into f1 from public.facultad_elegir('gri');
  select facultad into f2 from public.facultad_elegir('fae');
  perform set_config('fac.p2', coalesce(f1, 'null'), true);
  perform set_config('fac.p3', coalesce(f2, 'null'), true);
end $$;
reset role;
insert into res select 2, 'elegir la pone', 'gri', current_setting('fac.p2'), current_setting('fac.p2') = 'gri';
insert into res select 3, 'pedir otra no la cambia', 'gri', current_setting('fac.p3'), current_setting('fac.p3') = 'gri';

-- ── 4. Escribir directo ───────────────────────────────────────────────────
select pg_temp.como('a');
set local role authenticated;
do $$ begin
  begin
    update public.profiles set facultad = 'fae' where user_id = auth.uid();
    perform set_config('fac.p4', 'escribió', true);
  exception when insufficient_privilege then
    perform set_config('fac.p4', 'negado', true);
  end;
end $$;
reset role;
insert into res select 4, 'escribir la columna directo', 'negado', current_setting('fac.p4'), current_setting('fac.p4') = 'negado';

-- ── 5. Desconocida ────────────────────────────────────────────────────────
select pg_temp.como('b');
set local role authenticated;
do $$ begin
  begin
    perform public.facultad_elegir('medicina');
    perform set_config('fac.p5', 'aceptada', true);
  exception when others then
    perform set_config('fac.p5', 'rechazada', true);
  end;
end $$;
reset role;
insert into res select 5, 'facultad desconocida', 'rechazada', current_setting('fac.p5'), current_setting('fac.p5') = 'rechazada';

-- ── 6. Sin sesión ─────────────────────────────────────────────────────────
select set_config('request.jwt.claims', json_build_object('role', 'authenticated')::text, true);
set local role authenticated;
do $$ begin
  begin
    perform public.facultad_elegir('fae');
    perform set_config('fac.p6', 'eligió', true);
  exception when others then
    perform set_config('fac.p6', 'rechazado', true);
  end;
end $$;
reset role;
insert into res select 6, 'sin sesión no elige', 'rechazado', current_setting('fac.p6'), current_setting('fac.p6') = 'rechazado';

-- ── 7. Lo de uno no toca a otro ───────────────────────────────────────────
insert into res select 7, 'b sigue sin facultad', 'null',
  coalesce(facultad, 'null'), facultad is null
  from public.profiles where user_id = (select uid from quien where rol = 'b');

-- ── Resumen ────────────────────────────────────────────────────────────────
select n::text as n, paso, esperado, obtenido, case when ok then 'OK' else 'FALLA' end as estado from res
union all
select 'TOTAL', (select count(*) filter (where ok) || ' de ' || count(*) || ' en verde' from res), '', '',
       (select case when bool_and(ok) then 'TODO OK' else 'HAY FALLAS' end from res)
order by n;

rollback;
