"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import DOMPurify from "dompurify";
import {
  getBrazilianEventsResult,
  type VatsimEvent,
} from "@/services/vatsim";
import Icon from "@/components/Icon";
import { ActionLink } from "@/components/PortalUI";
import type { Dictionary } from "@/lib/i18n";
import { safeExternalUrl } from "@/lib/portal";

function sanitizeExcerpt(html: string) {
  if (typeof window === "undefined") return "";
  return DOMPurify.sanitize(html || "", {
    ALLOWED_TAGS: ["p", "br", "strong", "em"],
    ALLOWED_ATTR: [],
  });
}

function sanitizeBriefing(html: string) {
  if (typeof window === "undefined") return "";
  const clean = DOMPurify.sanitize(html || "", {
    FORBID_TAGS: ["style", "iframe", "form", "input", "button"],
    FORBID_ATTR: ["style"],
  });
  const doc = new DOMParser().parseFromString(clean, "text/html");
  for (const link of doc.querySelectorAll("a[href]")) {
    const href = link.getAttribute("href") || "";
    if (/^https?:\/\//i.test(href)) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
  }
  return doc.body.innerHTML;
}

export default function EventsClient({
  lang,
  dict,
}: {
  lang: string;
  dict: Dictionary["events"];
}) {
  const [allEvents, setAllEvents] = useState<VatsimEvent[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [referenceTime, setReferenceTime] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [filter, setFilter] = useState("all");
  const [zone, setZone] = useState("America/Sao_Paulo");

  useEffect(() => {
    const abort = new AbortController();
    const load = async () => {
      const result = await getBrazilianEventsResult(abort.signal);
      if (abort.signal.aborted) return;
      setAllEvents(result.events);
      setReferenceTime(result.referenceTime);
      setStatus(result.unavailable ? "error" : "ready");
    };
    void load();
    return () => abort.abort();
  }, [attempt]);

  const preparedEvents = useMemo(
    () =>
      allEvents.map((event) => ({
        event,
        startMs: Date.parse(event.start_time),
        safeBanner: event.banner ? safeExternalUrl(event.banner) : undefined,
        safeLink: safeExternalUrl(event.link),
        excerptHtml: sanitizeExcerpt(event.short_description),
        briefingHtml: sanitizeBriefing(event.description),
      })),
    [allEvents],
  );

  const events = useMemo(
    () =>
      preparedEvents.filter(
        ({ startMs }) =>
          filter === "all" ||
          (filter === "live"
            ? startMs <= referenceTime
            : startMs > referenceTime),
      ),
    [preparedEvents, filter, referenceTime],
  );

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "pt-BR", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: zone,
      }),
    [lang, zone],
  );

  const formatDate = (value: string) => dateFormatter.format(new Date(value));

  const calendar = (event: VatsimEvent) => {
    const description =
      new DOMParser().parseFromString(
        DOMPurify.sanitize(event.short_description || event.name),
        "text/html",
      ).body.textContent || event.name;
    const escape = (s: string) =>
      s
        .replace(/\\/g, "\\\\")
        .replace(/\r?\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
    const stamp = (s: string) =>
      new Date(s)
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
    const airports = (event.airports || []).map((a) => a.icao).join(", ");
    const safeLink = safeExternalUrl(event.link);
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//VATBRZ//Events//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:vatbrz-" + event.id + "@vatbrz.net",
      "DTSTAMP:" + stamp(new Date().toISOString()),
      "DTSTART:" + stamp(event.start_time),
      "DTEND:" + stamp(event.end_time),
      "SUMMARY:" + escape(event.name),
      "DESCRIPTION:" + escape(description),
      "LOCATION:" + escape(airports),
      ...(safeLink ? ["URL:" + safeLink] : []),
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    const encoder = new TextEncoder();
    // Fold by UTF-8 byte length as required by iCalendar, without splitting a character.
    const fold = (line: string) => {
      let out = "",
        current = "",
        length = 0;
      for (const char of line) {
        const bytes = encoder.encode(char).length;
        if (length + bytes > 74) {
          out += current + "\r\n";
          current = " ";
          length = 1;
        }
        current += char;
        length += bytes;
      }
      return out + current;
    };
    const url = URL.createObjectURL(
      new Blob([lines.map(fold).join("\r\n") + "\r\n"], {
        type: "text/calendar;charset=utf-8",
      }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "vatbrz-event-" + event.id + ".ics";
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <>
      <div className="events-toolbar">
        <div className="filter-row" aria-label={dict.filterAria}>
          {[
            ["all", dict.filters.all],
            ["live", dict.filters.live],
            ["upcoming", dict.filters.upcoming],
          ].map(([id, label]) => (
            <button
              type="button"
              key={id}
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="timezone-select">
          <Icon name="clock" size={16} />
          {dict.timesIn}
          <select value={zone} onChange={(e) => setZone(e.target.value)}>
            <option value="America/Sao_Paulo">{dict.timezoneBrasilia}</option>
            <option value="UTC">{dict.timezoneUtc}</option>
          </select>
        </label>
      </div>
      <p className="result-count" role="status">
        {status === "loading"
          ? dict.checking
          : `${events.length} ${
              events.length === 1 ? dict.countSingular : dict.countPlural
            }`}
      </p>
      {status === "loading" ? (
        <div className="empty-state" aria-busy="true">
          <Icon name="calendar" size={42} />
          <span
            className="eyebrow"
            style={{ display: "block", marginBottom: 12 }}
          >
            {dict.eyebrow}
          </span>
          <h3>{dict.loadingTitle}</h3>
          <p>{dict.loadingDescription}</p>
        </div>
      ) : events.length === 0 ? (
        <div className="empty-state">
          <Icon name="calendar" size={42} />
          <span
            className="eyebrow"
            style={{ display: "block", marginBottom: 12 }}
          >
            {dict.eyebrow}
          </span>
          <h3>{status === "error" ? dict.errorTitle : dict.emptyTitle}</h3>
          <p>
            {status === "error" ? dict.errorDescription : dict.emptyDescription}
          </p>
          <div className="event-actions" style={{ justifyContent: "center" }}>
            {status === "error" && (
              <button
                type="button"
                className="button button-secondary"
                onClick={() => {
                  setStatus("loading");
                  setAttempt((current) => current + 1);
                }}
              >
                <Icon name="refresh" size={16} />
                {dict.retry}
              </button>
            )}
            <ActionLink href="https://my.vatsim.net/events">
              {dict.globalCalendar}
            </ActionLink>
            {filter !== "all" && (
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setFilter("all")}
              >
                {dict.clearFilter}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="event-list">
          {events.map(
            ({
              event,
              startMs,
              safeBanner,
              safeLink,
              excerptHtml,
              briefingHtml,
            }) => (
              <article
                className="event-card"
                key={event.id}
                id={"event-" + event.id}
              >
                <div className="event-banner">
                  {safeBanner ? (
                    <Image
                      src={safeBanner}
                      alt={event.name}
                      fill
                      unoptimized
                      sizes="(max-width: 560px) 100vw, 45vw"
                    />
                  ) : (
                    <Icon name="calendar" size={70} />
                  )}
                </div>
                <div className="event-content">
                  <span className="eyebrow">
                    {startMs <= referenceTime
                      ? dict.statusLive
                      : dict.statusUpcoming}
                  </span>
                  <h2>{event.name}</h2>
                  <div
                    className="event-excerpt"
                    dangerouslySetInnerHTML={{ __html: excerptHtml }}
                  />
                  <div className="event-meta">
                    <span>
                      <Icon name="calendar" size={16} />
                      {formatDate(event.start_time)}
                    </span>
                    <span>
                      <Icon name="clock" size={16} />
                      {dict.untilPrefix}
                      {formatDate(event.end_time)}
                    </span>
                  </div>
                  <div className="event-airports">
                    {(event.airports || []).map((airport, i) => (
                      <span key={airport.icao + i}>{airport.icao}</span>
                    ))}
                  </div>
                  <div className="event-actions">
                    {safeLink && (
                      <ActionLink href={safeLink}>{dict.eventPage}</ActionLink>
                    )}
                    <button
                      type="button"
                      className="button button-secondary"
                      onClick={() => calendar(event)}
                    >
                      <Icon name="download" size={16} />
                      {dict.saveToCalendar}
                    </button>
                  </div>
                </div>
                <details className="event-details">
                  <summary>{dict.briefingSummary}</summary>
                  <div
                    className="event-description"
                    dangerouslySetInnerHTML={{ __html: briefingHtml }}
                  />
                </details>
              </article>
            ),
          )}
        </div>
      )}
    </>
  );
}
