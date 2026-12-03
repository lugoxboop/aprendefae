-- Semilla de las sondas de salas (partida.mjs, emotes.mjs, rediseno.mjs):
-- Mateo (con sesión) y tres amigos de verdad, más dos amigos de demostración.
-- Solo para el Postgres local de las sondas. Nunca en producción.
insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-000000000002', 'mateo@s.test'),
  ('00000000-0000-0000-0000-0000000000a1', 'andrea@s.test'),
  ('00000000-0000-0000-0000-0000000000a2', 'kevin@s.test'),
  ('00000000-0000-0000-0000-0000000000a3', 'sofi@s.test')
on conflict do nothing;
insert into public.profiles (user_id, nickname, mascota_especie, mascota_paleta, mascota_ojos, mascota_nombre) values
  ('00000000-0000-0000-0000-000000000002', 'Lugox173', 'hamster', 'canela', 'miel', 'Bolita'),
  ('00000000-0000-0000-0000-0000000000a1', 'andrea_m', 'gato', 'jengibre', 'azul', 'Michi'),
  ('00000000-0000-0000-0000-0000000000a2', 'kevin.r', 'perro', 'negro', 'ambar', 'Rocky'),
  ('00000000-0000-0000-0000-0000000000a3', 'sofi_contable', 'conejo', 'blanco', 'verde', 'Nieve')
on conflict (user_id) do update set nickname = excluded.nickname, mascota_especie = excluded.mascota_especie, mascota_paleta = excluded.mascota_paleta, mascota_ojos = excluded.mascota_ojos;
insert into public.amistades (solicitante, receptor, estado, resuelta)
select '00000000-0000-0000-0000-000000000002', x::uuid, 'aceptada', now()
  from unnest(array['00000000-0000-0000-0000-0000000000a1','00000000-0000-0000-0000-0000000000a2','00000000-0000-0000-0000-0000000000a3']) x
 where not exists (select 1 from public.amistades a where a.solicitante = '00000000-0000-0000-0000-000000000002' and a.receptor = x::uuid);
delete from public.amigos_demo where dueno = '00000000-0000-0000-0000-000000000002';
insert into public.amigos_demo (dueno, apodo, mascota_especie, mascota_paleta, mascota_ojos, orden) values
  ('00000000-0000-0000-0000-000000000002', 'valen.conta', 'zorro', 'rojizo', 'verde', 1),
  ('00000000-0000-0000-0000-000000000002', 'laurita.macro', 'huron', 'gris', 'avellana', 2);
