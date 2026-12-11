-- ---------------------------------------------------------------------------
-- 0308 — PLANTILLA DE MATERIAS: precalculo (2026-12-11)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pc-tr-h01-grados-radianes            Grados ↔ radianes                    facil   · 10
--   pc-tr-h02-hipotenusa                 ¿Cuánto mide la hipotenusa?          facil   · 10
--   pc-tr-h03-lados                      Opuesto, adyacente, hipotenusa       facil   · 10
--   pc-tr-h04-que-razon                  ¿Qué razón es?                       facil   · 10
--   pc-tr-h05-resuelve                   Resuelve el triángulo                medio   · 25
--   pc-tr-h06-libreta-razones            La libreta de las razones            medio   · 25
--   pc-tr-h07-rampa                      ¿Cumple la rampa?                    dificil · 50
--   pc-tr-h08-noria                      La noria y los signos                medio   · 25
--   pc-tr-h09-libreta-identidades        La libreta de las identidades        dificil · 50
--   pc-tr-h10-completa-identidad         Completa la identidad                dificil · 50
--   pc-tr-h11-saber-pro                  Problema tipo Saber Pro              dificil · 50
--   pc-tr-h12-repaso                     Repaso de la materia                 medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pc-tr-h01-grados-radianes', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'facil', 10, 1),
  ('pc-tr-h02-hipotenusa', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'facil', 10, 1),
  ('pc-tr-h03-lados', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'facil', 10, 1),
  ('pc-tr-h04-que-razon', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'facil', 10, 1),
  ('pc-tr-h05-resuelve', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'medio', 25, 1),
  ('pc-tr-h06-libreta-razones', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'medio', 25, 1),
  ('pc-tr-h07-rampa', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'dificil', 50, 1),
  ('pc-tr-h08-noria', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'medio', 25, 1),
  ('pc-tr-h09-libreta-identidades', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'dificil', 50, 1),
  ('pc-tr-h10-completa-identidad', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'dificil', 50, 1),
  ('pc-tr-h11-saber-pro', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'dificil', 50, 1),
  ('pc-tr-h12-repaso', 'precalculo', 'precalculo--trigonometria', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
