import { test } from "node:test";
import assert from "node:assert/strict";
import { cierreDeHoy } from "../../components/juego/BannerCasoDia.jsx";

/* El caso cierra a la medianoche de Bogotá, la misma que usa la base (0179). */
test("cierra a la medianoche de Bogotá del mismo día de Bogotá", () => {
  assert.equal(cierreDeHoy(new Date("2026-12-03T21:00:00Z")), "2026-12-04T05:00:00.000Z");
  /* 23:30 en Bogotá = 04:30 UTC del día siguiente: sigue siendo el día 3 allá. */
  assert.equal(cierreDeHoy(new Date("2026-12-04T04:30:00Z")), "2026-12-04T05:00:00.000Z");
  /* Fin de mes. */
  assert.equal(cierreDeHoy(new Date("2026-12-31T15:00:00Z")), "2027-01-01T05:00:00.000Z");
});
