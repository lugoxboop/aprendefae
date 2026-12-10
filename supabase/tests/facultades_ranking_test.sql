-- ---------------------------------------------------------------------------
-- Prueba de la migración 0184 (facultades como datos y ranking por facultad).
--
-- 1. El ranking de un estudiante de la FAE solo trae estudiantes de la FAE.
-- 2. El de uno de Gobierno solo trae los de Gobierno.
-- 3. Una cuenta sin facultad (docente, cuenta vieja) cuenta como FAE.
-- 4. Una facultad nueva = una fila: facultad_elegir la acepta.
-- 5. Una que no está en la tabla se sigue rechazando.
-- 6. La base no deja escribir una facultad inexistente en un perfil.
--
-- Usuarios propios zzz-*, ROLLBACK al final: no toca a nadie real.
-- ---------------------------------------------------------------------------

begin;

create temp table res(n int, paso text, esperado text, obtenido text, ok boolean) on commit drop;
create temp table quien(rol text primary key, uid uuid, email text, fac text) on commit drop;
grant all on res to authenticated, anon;

insert into quien values
  ('fae1', gen_random_uuid(), 'zzz-fr-fae1@prueba.local', 'fae'),
  ('fae2', gen_random_uuid(), 'zzz-fr-fae2@prueba.local', 'fae'),
  ('gri1', gen_random_uuid(), 'zzz-fr-gri1@prueba.local', 'gri'),
  ('gri2', gen_random_uuid(), 'zzz-fr-gri2@prueba.local', 'gri'),
  ('vieja', gen_random_uuid(), 'zzz-fr-vieja@prueba.local', null),
  ('nueva', gen_random_uuid(), 'zzz-fr-nueva@prueba.local', null);

insert into auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at,
                        raw_app_meta_data, raw_user_meta_data, aud, role)
select uid, email, '', now(), now(), now(), '{}'::jsonb, '{}'::jsonb, 'authenticated', 'authenticated' from quien;

insert into public.profiles (user_id, nickname, facultad)
select uid, 'zzzfr' || rol, fac from quien;

insert into public.fp_history (user_id, activity_id, subject_id, fp_awarded, difficulty, modality, created_at)
select uid, 'zzz-fr-act', 'zzz-fr', 10 + row_number() over (), 'facil', 'exploratoria', now()
  from quien where rol <> 'nueva';

create or replace function pg_temp.como(p_rol text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims',
    (select json_build_object('sub', uid, 'email', email, 'role', 'authenticated')::text from quien where rol = p_rol), true);
end;
$$;

select pg_temp.como('fae1');
set local role authenticated;
create temp table rk_fae on commit drop as select * from public.ranking_fp('zzz-fr', 'semestre');
reset role;
select pg_temp.como('gri1');
set local role authenticated;
create temp table rk_gri on commit drop as select * from public.ranking_fp('zzz-fr', 'semestre');
reset role;

insert into res select 1, 'FAE ve solo FAE (y la cuenta sin facultad)', 'zzzfrfae1,zzzfrfae2,zzzfrvieja',
  (select string_agg(nickname, ',' order by nickname) from rk_fae),
  (select string_agg(nickname, ',' order by nickname) from rk_fae) = 'zzzfrfae1,zzzfrfae2,zzzfrvieja';
insert into res select 2, 'Gobierno ve solo Gobierno', 'zzzfrgri1,zzzfrgri2',
  (select string_agg(nickname, ',' order by nickname) from rk_gri),
  (select string_agg(nickname, ',' order by nickname) from rk_gri) = 'zzzfrgri1,zzzfrgri2';
insert into res select 3, 'Gobierno es 1.º y 2.º entre los suyos', '1,2',
  (select string_agg(posicion::text, ',' order by posicion) from rk_gri),
  (select string_agg(posicion::text, ',' order by posicion) from rk_gri) = '1,2';

-- ── 4. Facultad nueva = una fila ──────────────────────────────────────────
insert into public.facultades (id, sigla, nombre) values ('zzzprueba', 'ZZZ', 'Facultad de prueba');
select pg_temp.como('nueva');
set local role authenticated;
do $$ declare f text; begin
  select facultad into f from public.facultad_elegir('zzzprueba');
  perform set_config('fr.p4', coalesce(f, 'null'), true);
end $$;
reset role;
insert into res select 4, 'una facultad nueva se elige', 'zzzprueba', current_setting('fr.p4'), current_setting('fr.p4') = 'zzzprueba';

-- ── 5. Desconocida ────────────────────────────────────────────────────────
select pg_temp.como('vieja');
set local role authenticated;
do $$ begin
  begin
    perform public.facultad_elegir('medicina');
    perform set_config('fr.p5', 'aceptada', true);
  exception when others then
    perform set_config('fr.p5', 'rechazada', true);
  end;
end $$;
reset role;
insert into res select 5, 'una que no está en la tabla', 'rechazada', current_setting('fr.p5'), current_setting('fr.p5') = 'rechazada';

-- ── 6. La referencia protege la columna ───────────────────────────────────
do $$ begin
  begin
    update public.profiles set facultad = 'inexistente' where nickname = 'zzzfrvieja';
    perform set_config('fr.p6', 'escrita', true);
  exception when foreign_key_violation then
    perform set_config('fr.p6', 'rechazada', true);
  end;
end $$;
insert into res select 6, 'la base no acepta una facultad inexistente', 'rechazada', current_setting('fr.p6'), current_setting('fr.p6') = 'rechazada';

-- ── Resumen ────────────────────────────────────────────────────────────────
select n::text as n, paso, esperado, obtenido, case when ok then 'OK' else 'FALLA' end as estado from res
union all
select 'TOTAL', (select count(*) filter (where ok) || ' de ' || count(*) || ' en verde' from res), '', '',
       (select case when bool_and(ok) then 'TODO OK' else 'HAY FALLAS' end from res)
order by n;

rollback;
