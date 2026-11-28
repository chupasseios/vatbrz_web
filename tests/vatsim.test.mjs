import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
import { fileURLToPath } from "node:url";

const testDirectory = path.dirname(fileURLToPath(import.meta.url));

function load(file) {
  const exports = {};
  const filename = path.resolve(testDirectory, "..", file);
  const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  vm.runInNewContext(code, { exports, Date, AbortSignal, console }, { filename });
  return exports;
}

test("extracts Brazilian live stats, filters observers/foreign ATC and validates timestamps", () => {
  const { extractBrazilLiveStats, formatUtcTime } = load(
    "src/lib/vatsim-live.ts",
  );
  const stats = extractBrazilLiveStats({
    general: { update_timestamp: "2026-10-10T18:45:00Z" },
    controllers: [
      { callsign: "SBGR_APP", facility: 5, frequency: "129.000", name: "Ctrl 1" },
      { callsign: "SBSP_OBS", facility: 0, frequency: "199.998", name: "Obs" },
      { callsign: "KJFK_TWR", facility: 4, frequency: "119.100", name: "US" },
    ],
    pilots: [
      // Inside Brazil polygon (São Paulo)
      { callsign: "TAM3000", latitude: -23.5, longitude: -46.6 },
      // Inside bounding box with Brazilian flight plan (over ocean)
      {
        callsign: "AZU1234",
        latitude: -23.0,
        longitude: -36.0,
        flight_plan: { departure: "SBGR", arrival: "LPPT" },
      },
      // Outside bounding box (Europe)
      {
        callsign: "TAP100",
        latitude: 38.7,
        longitude: -9.1,
        flight_plan: { departure: "LPPT", arrival: "SBGR" },
      },
    ],
  });

  assert.ok(stats);
  assert.equal(stats.atcCount, 1);
  assert.equal(stats.controllers[0].callsign, "SBGR_APP");
  assert.equal(stats.pilotCount, 2);
  assert.equal(formatUtcTime(stats.updatedAt), "18:45 UTC");
  assert.equal(formatUtcTime("not-a-date"), "");
  assert.equal(extractBrazilLiveStats({ pilots: "invalid" }), null);
});

test("filters Brazilian events, sorts chronologically and tolerates missing airports", () => {
  const { filterBrazilianEvents } = load("src/services/vatsim.ts");
  const now = Date.parse("2026-10-10T12:00:00Z");
  const events = filterBrazilianEvents(
    {
      data: [
        {
          id: 2,
          name: "Rio Fly-In",
          organisers: [{ region: "AMAS", division: "BRZ", subdivision: null }],
          airports: null,
          start_time: "2026-10-12T18:00:00Z",
          end_time: "2026-10-12T22:00:00Z",
        },
        {
          id: 1,
          name: "Guarulhos Overload",
          organisers: [],
          airports: [{ icao: "SBGR" }],
          start_time: "2026-10-11T15:00:00Z",
          end_time: "2026-10-11T19:00:00Z",
        },
        {
          id: 3,
          name: "Past Event",
          organisers: [{ region: "AMAS", division: "BRZ", subdivision: null }],
          airports: [{ icao: "SBSP" }],
          start_time: "2026-10-09T15:00:00Z",
          end_time: "2026-10-09T19:00:00Z",
        },
        {
          id: 4,
          name: "Foreign Event",
          organisers: [{ region: "EMEA", division: "UK", subdivision: null }],
          airports: [{ icao: "EGLL" }],
          start_time: "2026-10-11T15:00:00Z",
          end_time: "2026-10-11T19:00:00Z",
        },
      ],
    },
    now,
  );

  assert.ok(events);
  assert.deepEqual(
    Array.from(events, (e) => e.id),
    [1, 2],
  );
  assert.deepEqual(Array.from(events[1].airports), []);
});
