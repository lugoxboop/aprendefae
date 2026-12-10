-- ---------------------------------------------------------------------------
-- 0302 — PLANTILLA DE MATERIAS: precalculo (2026-12-10)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pc-num-h01-ordena-saldos             Ordena los saldos                    facil   · 10
--   pc-num-h02-saldo-final               El saldo final                       facil   · 10
--   pc-num-h03-tira-sumadora             La tira de la sumadora               medio   · 25
--   pc-num-h04-que-va-primero            ¿Qué va primero?                     medio   · 25
--   pc-num-h05-primos                    Las mesas y el árbol                 facil   · 10
--   pc-num-h06-cumbre                    La cumbre y las reuniones            medio   · 25
--   pc-num-h07-cual-mayor                ¿Qué proyecto recibe más?            facil   · 10
--   pc-num-h08-reparto                   El reparto del pasante               medio   · 25
--   pc-num-h09-combinada                 La operación del informe             dificil · 50
--   pc-num-h10-conjunto                  ¿En qué conjunto cae?                facil   · 10
--   pc-num-h11-sello                     El sello de las reglas               medio   · 25
--   pc-num-h12-repaso                    El informe anual                     medio   · 25
--   pc-ea-h01-cuanto-cuesta              ¿Cuánto cuesta la misión?            facil   · 10
--   pc-ea-h02-receta                     La receta del presupuesto            facil   · 10
--   pc-ea-h03-semejantes                 Junta los semejantes                 facil   · 10
--   pc-ea-h04-resta-presupuestos         Suma y resta los presupuestos        medio   · 25
--   pc-ea-h05-resta-pasante              La resta del pasante                 medio   · 25
--   pc-ea-h06-cuanto-vale                ¿Cuánto vale?                        facil   · 10
--   pc-ea-h07-libreta-exponentes         La libreta de exponentes             medio   · 25
--   pc-ea-h08-igual-o-distinto           ¿Igual o distinto?                   medio   · 25
--   pc-ea-h09-simplifica                 Simplifica el informe                dificil · 50
--   pc-ea-h10-repaso                     Repaso del informe de misión         medio   · 25
--   pc-po-h01-reparte                    Reparte el monomio                   facil   · 10
--   pc-po-h02-ingreso                    El ingreso del evento                medio   · 25
--   pc-po-h03-cuentas-pasante            Las cuentas del pasante              medio   · 25
--   pc-po-h04-que-notable                ¿Qué producto notable es?            facil   · 10
--   pc-po-h05-cuadrado-stand             El cuadrado del stand                medio   · 25
--   pc-po-h06-desarrolla                 Desarrolla sin la tabla              medio   · 25
--   pc-po-h07-costo-promedio             Costo promedio                       facil   · 10
--   pc-po-h08-division-larga             Completa la división larga           dificil · 50
--   pc-po-h09-esta-bien                  ¿Está bien la división?              medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pc-num-h01-ordena-saldos', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'facil', 10, 1),
  ('pc-num-h02-saldo-final', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'facil', 10, 1),
  ('pc-num-h03-tira-sumadora', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'medio', 25, 1),
  ('pc-num-h04-que-va-primero', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'medio', 25, 1),
  ('pc-num-h05-primos', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'facil', 10, 1),
  ('pc-num-h06-cumbre', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'medio', 25, 1),
  ('pc-num-h07-cual-mayor', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'facil', 10, 1),
  ('pc-num-h08-reparto', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'medio', 25, 1),
  ('pc-num-h09-combinada', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'dificil', 50, 1),
  ('pc-num-h10-conjunto', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'facil', 10, 1),
  ('pc-num-h11-sello', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'medio', 25, 1),
  ('pc-num-h12-repaso', 'precalculo', 'precalculo--numeros-reales', 'evaluativa', 'medio', 25, 1),
  ('pc-ea-h01-cuanto-cuesta', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'facil', 10, 1),
  ('pc-ea-h02-receta', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'facil', 10, 1),
  ('pc-ea-h03-semejantes', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'facil', 10, 1),
  ('pc-ea-h04-resta-presupuestos', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'medio', 25, 1),
  ('pc-ea-h05-resta-pasante', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'medio', 25, 1),
  ('pc-ea-h06-cuanto-vale', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'facil', 10, 1),
  ('pc-ea-h07-libreta-exponentes', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'medio', 25, 1),
  ('pc-ea-h08-igual-o-distinto', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'medio', 25, 1),
  ('pc-ea-h09-simplifica', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'dificil', 50, 1),
  ('pc-ea-h10-repaso', 'precalculo', 'precalculo--expresiones-algebraicas', 'evaluativa', 'medio', 25, 1),
  ('pc-po-h01-reparte', 'precalculo', 'precalculo--polinomios', 'evaluativa', 'facil', 10, 1),
  ('pc-po-h02-ingreso', 'precalculo', 'precalculo--polinomios', 'evaluativa', 'medio', 25, 1),
  ('pc-po-h03-cuentas-pasante', 'precalculo', 'precalculo--polinomios', 'evaluativa', 'medio', 25, 1),
  ('pc-po-h04-que-notable', 'precalculo', 'precalculo--polinomios', 'evaluativa', 'facil', 10, 1),
  ('pc-po-h05-cuadrado-stand', 'precalculo', 'precalculo--polinomios', 'evaluativa', 'medio', 25, 1),
  ('pc-po-h06-desarrolla', 'precalculo', 'precalculo--polinomios', 'evaluativa', 'medio', 25, 1),
  ('pc-po-h07-costo-promedio', 'precalculo', 'precalculo--polinomios', 'evaluativa', 'facil', 10, 1),
  ('pc-po-h08-division-larga', 'precalculo', 'precalculo--polinomios', 'evaluativa', 'dificil', 50, 1),
  ('pc-po-h09-esta-bien', 'precalculo', 'precalculo--polinomios', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
