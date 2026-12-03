-- ---------------------------------------------------------------------------
-- Prueba de la migración 0179 — el Caso del Día y los parches.
--
-- Lo que importa:
--   · el caso de hoy lo publica el primero; un segundo intento de publicar no
--     lo cambia (todos juegan el mismo);
--   · la correcta no viaja antes de responder;
--   · un solo intento: se cuenta desde que se abre y no se reinicia;
--   · el servidor califica, en orden y una vez por decisión;
--   · el ranking del día ordena por puntos;
--   · un parche se arma con código, solo sus miembros ven la tabla, y la
--     tabla suma los puntos del Caso del Día de la temporada.
--
-- No toca a nadie real: cuentas zzz-* y ROLLBACK al final.
-- ---------------------------------------------------------------------------

begin;

create temp table res(n int, paso text, esperado text, obtenido text, ok boolean) on commit drop;
create temp table quien(rol text, uid uuid, email text) on commit drop;
create temp table v(k text primary key, val text) on commit drop;
grant all on res, quien, v to authenticated, anon;

insert into quien values
  ('ana',  gen_random_uuid(), 'zzz-cd-ana@prueba.local'),
  ('beto', gen_random_uuid(), 'zzz-cd-beto@prueba.local'),
  ('cami', gen_random_uuid(), 'zzz-cd-cami@prueba.local');

insert into auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at,
                        raw_app_meta_data, raw_user_meta_data, aud, role)
select uid, email, '', now(), now(), now(), '{}'::jsonb, '{}'::jsonb, 'authenticated', 'authenticated' from quien;
insert into public.profiles (user_id, nickname)
select uid, 'zzzcd' || rol from quien q where not exists (select 1 from public.profiles p where p.user_id = q.uid);

create or replace function pg_temp.como(p_rol text) returns void language plpgsql as $$
begin
  perform set_config('request.jwt.claims',
    (select json_build_object('sub', uid, 'email', email, 'role', 'authenticated')::text from quien where rol = p_rol), true);
end;
$$;
create or replace function pg_temp.g(p_k text) returns text language sql as $$ select val from v where k = p_k $$;
create or replace function pg_temp.p(p_k text, p_val text) returns void language sql as $$
  insert into v values (p_k, p_val) on conflict (k) do update set val = excluded.val $$;

select pg_temp.p('preg', '[
  {"enunciado":"¿Uno?","opciones":[{"id":"a","texto":"A"},{"id":"b","texto":"B"}],"correcta":"b"},
  {"enunciado":"¿Dos?","opciones":[{"id":"a","texto":"A"},{"id":"b","texto":"B"}],"correcta":"a"},
  {"enunciado":"¿Tres?","opciones":[{"id":"a","texto":"A"},{"id":"b","texto":"B"},{"id":"c","texto":"C"}],"correcta":"c"}]');
select pg_temp.p('otra', '[
  {"enunciado":"¿Otra?","opciones":[{"id":"a","texto":"A"},{"id":"b","texto":"B"}],"correcta":"a"},
  {"enunciado":"¿Otra?","opciones":[{"id":"a","texto":"A"},{"id":"b","texto":"B"}],"correcta":"a"},
  {"enunciado":"¿Otra?","opciones":[{"id":"a","texto":"A"},{"id":"b","texto":"B"}],"correcta":"a"}]');

/* Que no estorbe un caso de hoy de otra corrida. */
delete from public.caso_dia where materia = 'logistica' and fecha = public.caso_dia_hoy_fecha();

-- ── 1-3. Publicar: el primero gana, sin correcta en el estado ─────────────
select pg_temp.como('ana');
set local role authenticated;
do $$
declare e jsonb;
begin
  e := public.caso_dia_publicar('logistica', pg_temp.g('preg')::jsonb);
  perform pg_temp.p('p1', (e ->> 'publicado') || '/' || (e ->> 'total'));
  begin
    perform public.caso_dia_publicar('logistica', '[{"enunciado":"x","opciones":[{"id":"a","texto":"A"},{"id":"b","texto":"B"}],"correcta":"a"}]'::jsonb);
    perform pg_temp.p('p2', 'aceptó 1');
  exception when others then perform pg_temp.p('p2', 'rechazado');
  end;
end $$;
reset role;
insert into res select 1, 'el primero publica el caso de hoy con 3 decisiones', 'true/3', pg_temp.g('p1'), pg_temp.g('p1') = 'true/3';
insert into res select 2, 'un caso que no trae 3 decisiones no entra', 'rechazado', pg_temp.g('p2'), pg_temp.g('p2') = 'rechazado';

select pg_temp.como('beto');
set local role authenticated;
do $$
declare e jsonb;
begin
  e := public.caso_dia_publicar('logistica', pg_temp.g('otra')::jsonb);
  e := public.caso_dia_empezar('logistica');
  perform pg_temp.p('p3', e -> 'preguntas' -> 0 ->> 'enunciado');
  perform pg_temp.p('p4', ((e -> 'preguntas' -> 0) ? 'correcta')::text);
end $$;
reset role;
insert into res select 3, 'un segundo publicador no cambia el caso', '¿Uno?', pg_temp.g('p3'), pg_temp.g('p3') = '¿Uno?';
insert into res select 4, 'al abrirlo, las preguntas viajan sin la correcta', 'false', pg_temp.g('p4'), pg_temp.g('p4') = 'false';

-- ── 5-8. Responder: en orden, una vez, calificado por la base ─────────────
select pg_temp.como('beto');
set local role authenticated;
do $$
declare r jsonb;
begin
  begin
    perform public.caso_dia_responder('logistica', 1, 'a');
    perform pg_temp.p('p5', 'aceptó');
  exception when others then perform pg_temp.p('p5', 'rechazado');
  end;
  r := public.caso_dia_responder('logistica', 0, 'b');
  perform pg_temp.p('p6', (r ->> 'acerto') || '/' || ((r ->> 'puntos')::int >= 100)::text);
  r := public.caso_dia_responder('logistica', 1, 'b');
  r := public.caso_dia_responder('logistica', 2, 'c');
  perform pg_temp.p('p7', (r ->> 'fin') || '/' || (r -> 'estado' -> 'intento' ->> 'aciertos'));
  begin
    perform public.caso_dia_responder('logistica', 3, 'a');
    perform pg_temp.p('p8', 'aceptó');
  exception when others then perform pg_temp.p('p8', 'rechazado');
  end;
  /* Volver a abrir no reinicia el intento. */
  r := public.caso_dia_empezar('logistica');
  perform pg_temp.p('p9', r -> 'intento' ->> 'estado');
end $$;
reset role;
insert into res select 5, 'no se puede saltar una decisión', 'rechazado', pg_temp.g('p5'), pg_temp.g('p5') = 'rechazado';
insert into res select 6, 'un acierto suma 100 o más', 'true/true', pg_temp.g('p6'), pg_temp.g('p6') = 'true/true';
insert into res select 7, 'tras la tercera termina con 2 aciertos', 'true/2', pg_temp.g('p7'), pg_temp.g('p7') = 'true/2';
insert into res select 8, 'no hay una cuarta respuesta ni un segundo intento', 'rechazado', pg_temp.g('p8'), pg_temp.g('p8') = 'rechazado';
insert into res select 9, 'abrir de nuevo no reinicia', 'terminado', pg_temp.g('p9'), pg_temp.g('p9') = 'terminado';

-- ── 10. Ana juega perfecto y queda 1.ª en el ranking del día ──────────────
select pg_temp.como('ana');
set local role authenticated;
do $$
declare r jsonb;
begin
  perform public.caso_dia_empezar('logistica');
  perform public.caso_dia_responder('logistica', 0, 'b');
  perform public.caso_dia_responder('logistica', 1, 'a');
  perform public.caso_dia_responder('logistica', 2, 'c');
  r := public.caso_dia_ranking('logistica');
  perform pg_temp.p('p10', (r -> 0 ->> 'apodo') || '/' || (r -> 0 ->> 'aciertos') || '/' || jsonb_array_length(r));
end $$;
reset role;
insert into res select 10, 'el ranking del día va por puntos', 'zzzcdana/3/2', pg_temp.g('p10'), pg_temp.g('p10') = 'zzzcdana/3/2';

-- ── 11-14. Parches ────────────────────────────────────────────────────────
select pg_temp.como('ana');
set local role authenticated;
do $$
declare t jsonb;
begin
  t := public.parche_crear('Los de logística');
  perform pg_temp.p('parche', t ->> 'id');
  perform pg_temp.p('codigo', t ->> 'codigo');
end $$;
reset role;

select pg_temp.como('cami');
set local role authenticated;
do $$
begin
  perform public.parche_tabla(pg_temp.g('parche')::uuid);
  perform pg_temp.p('p11', 'vio');
exception when others then perform pg_temp.p('p11', 'rechazado');
end $$;
reset role;
insert into res select 11, 'alguien de fuera no ve la tabla del parche', 'rechazado', pg_temp.g('p11'), pg_temp.g('p11') = 'rechazado';

select pg_temp.como('beto');
set local role authenticated;
do $$
declare t jsonb; m jsonb;
begin
  t := public.parche_unirse(pg_temp.g('codigo'));
  perform pg_temp.p('p12', jsonb_array_length(t -> 'miembros')::text);
  perform pg_temp.p('p13', (t -> 'miembros' -> 0 ->> 'apodo') || '/' || ((t -> 'miembros' -> 0 ->> 'puntos')::int > (t -> 'miembros' -> 1 ->> 'puntos')::int)::text);
  m := public.parches_mios();
  perform pg_temp.p('p14', jsonb_array_length(m)::text || '/' || (m -> 0 -> 'yo' ->> 'puesto'));
end $$;
reset role;
insert into res select 12, 'con el código, Beto entra al parche', '2', pg_temp.g('p12'), pg_temp.g('p12') = '2';
insert into res select 13, 'la tabla suma el Caso del Día de la temporada', 'zzzcdana/true', pg_temp.g('p13'), pg_temp.g('p13') = 'zzzcdana/true';
insert into res select 14, 'en sus parches Beto va 2.º', '1/2', pg_temp.g('p14'), pg_temp.g('p14') = '1/2';

-- ── 15. Las temporadas son de 14 días desde el 30-nov-2026 ────────────────
insert into res select 15, 'temporada del 3-dic', '1 2026-11-30 2026-12-13',
  (select numero || ' ' || inicio || ' ' || fin from public.parche_temporada('2026-12-03')),
  (select numero = 1 and inicio = '2026-11-30' and fin = '2026-12-13' from public.parche_temporada('2026-12-03'));
insert into res select 16, 'temporada del 14-dic', '2 2026-12-14',
  (select numero || ' ' || inicio from public.parche_temporada('2026-12-14')),
  (select numero = 2 and inicio = '2026-12-14' from public.parche_temporada('2026-12-14'));

-- ── 17. El campeón: el 1.º de la temporada anterior (aquí, vista desde el 15-dic) ──
insert into res select 17, 'Ana ganó la temporada 1: es la campeona de la 2', 'zzzcdana',
  (select nickname from public.profiles where user_id = public.parche_campeon(pg_temp.g('parche')::uuid, '2026-12-15')),
  public.parche_campeon(pg_temp.g('parche')::uuid, '2026-12-15') = (select uid from quien where rol = 'ana')
  or public.caso_dia_hoy_fecha() > '2026-12-13';
insert into res select 18, 'en la temporada 1 no hay campeón todavía', 'null',
  coalesce(public.parche_campeon(pg_temp.g('parche')::uuid, '2026-12-03')::text, 'null'),
  public.parche_campeon(pg_temp.g('parche')::uuid, '2026-12-03') is null;

-- ── Resumen ────────────────────────────────────────────────────────────────
select n::text as n, paso, esperado, obtenido, case when ok then 'OK' else 'FALLA' end as estado from res
union all
select 'TOTAL', (select count(*) filter (where ok) || ' de ' || count(*) || ' en verde' from res), '', '',
       (select case when bool_and(ok) then 'TODO OK' else 'HAY FALLAS' end from res)
order by n;

rollback;
