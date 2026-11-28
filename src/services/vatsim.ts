export const VATSIM_EVENTS_URL = "https://my.vatsim.net/api/v1/events/all";

const BR_AIRPORT_ICAO = /^(SB|SD|SN|SW|SS|SI|SJ)[A-Z]{2}$/;

export interface VatsimEvent {
  id: number;
  name: string;
  link: string;
  organisers: {
    region: string;
    division: string;
    subdivision: string | null;
  }[];
  airports: { icao: string }[];
  start_time: string;
  end_time: string;
  short_description: string;
  description: string;
  banner: string | null;
}

export interface EventResult {
  events: VatsimEvent[];
  unavailable: boolean;
  referenceTime: number;
}

export function filterBrazilianEvents(
  raw: unknown,
  now = Date.now(),
): VatsimEvent[] | null {
  if (!raw || typeof raw !== "object") return null;
  const list = (raw as { data?: unknown }).data;
  if (!Array.isArray(list)) return null;

  const events: VatsimEvent[] = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const candidate = item as Partial<VatsimEvent>;
    if (
      typeof candidate.id !== "number" ||
      typeof candidate.name !== "string" ||
      typeof candidate.start_time !== "string" ||
      typeof candidate.end_time !== "string" ||
      !Number.isFinite(Date.parse(candidate.start_time)) ||
      Date.parse(candidate.end_time) < now
    ) {
      continue;
    }

    const organisers = Array.isArray(candidate.organisers)
      ? candidate.organisers
      : [];
    const airports = Array.isArray(candidate.airports)
      ? candidate.airports.filter(
          (airport): airport is { icao: string } =>
            typeof airport?.icao === "string",
        )
      : [];

    const isBrazil =
      organisers.some((org) => org?.division === "BRZ") ||
      airports.some((airport) =>
        BR_AIRPORT_ICAO.test(airport.icao.toUpperCase()),
      );

    if (!isBrazil) continue;

    events.push({
      id: candidate.id,
      name: candidate.name,
      link: typeof candidate.link === "string" ? candidate.link : "",
      organisers,
      airports,
      start_time: candidate.start_time,
      end_time: candidate.end_time,
      short_description:
        typeof candidate.short_description === "string"
          ? candidate.short_description
          : "",
      description:
        typeof candidate.description === "string" ? candidate.description : "",
      banner: typeof candidate.banner === "string" ? candidate.banner : null,
    });
  }

  return events.sort(
    (a, b) => Date.parse(a.start_time) - Date.parse(b.start_time),
  );
}

export async function getBrazilianEventsResult(
  signal?: AbortSignal,
): Promise<EventResult> {
  try {
    const timeout = AbortSignal.timeout(10000);
    const combinedSignal = signal
      ? AbortSignal.any([signal, timeout])
      : timeout;
    const response = await fetch(VATSIM_EVENTS_URL, {
      cache: "no-store",
      signal: combinedSignal,
    });
    if (!response.ok) throw new Error("Events API: " + response.status);
    const json: unknown = await response.json();
    const now = Date.now();
    const events = filterBrazilianEvents(json, now);
    if (!events) throw new Error("Invalid events response");
    return {
      events,
      unavailable: false,
      referenceTime: now,
    };
  } catch (error) {
    if (signal?.aborted) {
      return { events: [], unavailable: false, referenceTime: Date.now() };
    }
    console.error("VATSIM events unavailable:", error);
    return { events: [], unavailable: true, referenceTime: Date.now() };
  }
}
