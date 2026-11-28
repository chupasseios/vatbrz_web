export const VATSIM_DATA_URL = "https://data.vatsim.net/v3/vatsim-data.json";

const BR_PREFIX = /^(SB|SD|SN|SW|SS|SI|SJ)[A-Z]{2}/;
const BR_ATC_PREFIX = /^(SB|SD|SN|SW|SS|SI|SJ)[A-Z]{2}_/;

const BRAZIL_POLYGON: [number, number][] = [
  [-73.98, -7.53],
  [-70.0, 2.0],
  [-60.2, 5.27],
  [-51.0, 4.0],
  [-34.79, -5.2],
  [-34.8, -8.0],
  [-39.0, -18.0],
  [-40.8, -22.9],
  [-48.0, -28.0],
  [-53.3, -33.75],
  [-58.0, -27.0],
  [-54.6, -25.5],
  [-58.0, -19.0],
  [-65.0, -10.0],
];

interface NetworkPilot {
  callsign?: string;
  latitude?: number;
  longitude?: number;
  flight_plan?: { departure?: string; arrival?: string } | null;
}

interface NetworkController {
  callsign?: string;
  facility?: number;
  frequency?: string;
  name?: string;
}

export interface LiveStats {
  pilotCount: number;
  atcCount: number;
  controllers: { callsign: string; frequency: string; name: string }[];
  updatedAt: string;
}

export function pointInPolygon(
  point: [number, number],
  polygon: [number, number][],
): boolean {
  const [x, y] = point;
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function extractBrazilLiveStats(raw: unknown): LiveStats | null {
  if (!raw || typeof raw !== "object") return null;
  const data = raw as {
    pilots?: unknown;
    controllers?: unknown;
    general?: { update_timestamp?: unknown };
  };
  if (!Array.isArray(data.pilots) || !Array.isArray(data.controllers)) {
    return null;
  }

  const controllers = (data.controllers as NetworkController[])
    .filter(
      (c): c is Required<Pick<NetworkController, "callsign" | "frequency">> & {
        facility: number;
        name?: string;
      } =>
        typeof c?.callsign === "string" &&
        typeof c?.frequency === "string" &&
        typeof c?.facility === "number" &&
        c.facility > 0 &&
        BR_ATC_PREFIX.test(c.callsign.toUpperCase()),
    )
    .map(({ callsign, frequency, name }) => ({
      callsign,
      frequency,
      name: typeof name === "string" ? name : "",
    }));

  let pilotCount = 0;
  for (const pilot of data.pilots as NetworkPilot[]) {
    if (
      typeof pilot?.latitude !== "number" ||
      typeof pilot?.longitude !== "number"
    ) {
      continue;
    }
    if (
      pilot.latitude < -33.75 ||
      pilot.latitude > 5.27 ||
      pilot.longitude < -73.98 ||
      pilot.longitude > -34.79
    ) {
      continue;
    }
    const dep = (pilot.flight_plan?.departure || "").toUpperCase();
    const arr = (pilot.flight_plan?.arrival || "").toUpperCase();
    const hasBrPlan = BR_PREFIX.test(dep) || BR_PREFIX.test(arr);
    if (
      hasBrPlan ||
      pointInPolygon([pilot.longitude, pilot.latitude], BRAZIL_POLYGON)
    ) {
      pilotCount++;
    }
  }

  const updatedAt =
    typeof data.general?.update_timestamp === "string"
      ? data.general.update_timestamp
      : new Date().toISOString();

  return {
    pilotCount,
    atcCount: controllers.length,
    controllers,
    updatedAt,
  };
}

export function formatUtcTime(timestamp?: string | null): string {
  if (!timestamp) return "";
  const parsed = Date.parse(timestamp);
  if (Number.isNaN(parsed)) return "";
  return new Date(parsed).toISOString().slice(11, 16) + " UTC";
}

export async function fetchBrazilLiveStats(
  signal?: AbortSignal,
): Promise<LiveStats> {
  const timeout = AbortSignal.timeout(12000);
  const combinedSignal = signal
    ? AbortSignal.any([signal, timeout])
    : timeout;
  const response = await fetch(VATSIM_DATA_URL, {
    cache: "no-store",
    signal: combinedSignal,
  });
  if (!response.ok) throw new Error("Network data unavailable");
  const json: unknown = await response.json();
  const stats = extractBrazilLiveStats(json);
  if (!stats) throw new Error("Invalid network data");
  return stats;
}
