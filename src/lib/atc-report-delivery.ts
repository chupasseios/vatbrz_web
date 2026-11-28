import type { AtcReport } from "./atc-report";

// Same destination and field mapping as vatbrz_forms, authorised by the owner.
export const ATC_REPORT_ENDPOINT =
  "https://docs.google.com/forms/d/e/1FAIpQLSfg3W9ivSToH9wdz8RXPb082jBUBxnTP4vGq2tz0lsipvsm_w/formResponse?hl=en";

export function toGoogleForm(data: AtcReport) {
  const [year, month, day] = data.date.split("-");
  const [hour, minute] = data.time.split(":");
  return new URLSearchParams({
    "entry.1781118946": data.cid,
    "entry.420586714": data.name,
    "entry.1326481568": data.email,
    "entry.1304941585": data.controllerName,
    "entry.258151617": data.controllerCid,
    "entry.641875680": data.position,
    "entry.158787368_year": year,
    "entry.158787368_month": month,
    "entry.158787368_day": day,
    "entry.1751532403_hour": hour,
    "entry.1751532403_minute": minute,
    "entry.548207857": data.rating,
    "entry.1270383311": data.comments,
  });
}

/**
 * Submits once directly to Google Forms in `no-cors` mode (required for static
 * hosting without a proxy server). Google Forms does not send CORS headers, so
 * the browser receives an opaque response and cannot inspect the HTML body.
 */
export async function submitAtcReport(
  data: AtcReport,
  fetchImpl: typeof fetch = fetch,
): Promise<{ sentAt: string }> {
  await fetchImpl(ATC_REPORT_ENDPOINT, {
    method: "POST",
    mode: "no-cors",
    cache: "no-store",
    body: toGoogleForm(data),
    signal: AbortSignal.timeout(15000),
  });
  return { sentAt: new Date().toISOString() };
}
