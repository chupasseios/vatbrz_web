"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import DOMPurify from "isomorphic-dompurify";
import {
  getBrazilianEventsResult,
  type VatsimEvent,
} from "@/services/vatsim";
import Icon from "@/components/Icon";
import { ActionLink } from "@/components/PortalUI";
import { t, safeExternalUrl } from "@/lib/portal";

function sanitizeBriefing(html: string) {
  const clean = DOMPurify.sanitize(html || "", {
    FORBID_TAGS: ["style", "iframe", "form", "input", "button"],
    FORBID_ATTR: ["style"],
  });
  if (typeof DOMParser === "undefined") return clean;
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

export default function EventsClient({ lang }: { lang: string }) {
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
    load();
    return () => abort.abort();
  }, [attempt]);

  const events = allEvents.filter(
    (e) =>
      filter === "all" ||
      (filter === "live"
        ? Date.parse(e.start_time) <= referenceTime
        : Date.parse(e.start_time) > referenceTime),
  );

  const date = (value: string) =>
    new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "pt-BR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      timeZone: zone,
    }).format(new Date(value));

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
    // Fold by UTF-8 byte length as required by iCalendar, without splitting a character.
    const fold = (line: string) => {
      let out = "",
        current = "",
        length = 0;
      for (const char of line) {
        const bytes = new TextEncoder().encode(char).length;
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
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <>
      <div className="events-toolbar">
        <div
          className="filter-row"
          aria-label={t(lang, "Filtrar eventos", "Filter events")}
        >
          {[
            ["all", t(lang, "Todos os eventos", "All events")],
            ["live", t(lang, "Em andamento", "In progress")],
            ["upcoming", t(lang, "Próximos", "Upcoming")],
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
          {t(lang, "Horários em", "Times in")}
          <select value={zone} onChange={(e) => setZone(e.target.value)}>
            <option value="America/Sao_Paulo">
              {t(lang, "Brasília (UTC−3)", "Brasília (UTC−3)")}
            </option>
            <option value="UTC">UTC / Zulu</option>
          </select>
        </label>
      </div>
      <p className="result-count" role="status">
        {status === "loading"
          ? t(
              lang,
              "Consultando a agenda na VATSIM…",
              "Checking the VATSIM calendar…",
            )
          : `${events.length} ${t(
              lang,
              events.length === 1 ? "evento encontrado" : "eventos encontrados",
              events.length === 1 ? "event found" : "events found",
            )}`}
      </p>
      {status === "loading" ? (
        <div className="empty-state" aria-busy="true">
          <Icon name="calendar" size={42} />
          <span
            className="eyebrow"
            style={{ display: "block", marginBottom: 12 }}
          >
            {t(lang, "AGENDA VATBRZ", "VATBRZ CALENDAR")}
          </span>
          <h3>{t(lang, "Carregando eventos…", "Loading events…")}</h3>
          <p>
            {t(
              lang,
              "Buscando os próximos encontros brasileiros direto da VATSIM.",
              "Fetching upcoming Brazilian events directly from VATSIM.",
            )}
          </p>
        </div>
      ) : events.length === 0 ? (
        <div className="empty-state">
          <Icon name="calendar" size={42} />
          <span
            className="eyebrow"
            style={{ display: "block", marginBottom: 12 }}
          >
            {t(lang, "AGENDA VATBRZ", "VATBRZ CALENDAR")}
          </span>
          <h3>
            {t(
              lang,
              status === "error"
                ? "A agenda está temporariamente indisponível."
                : "Nenhum evento neste momento.",
              status === "error"
                ? "The calendar is temporarily unavailable."
                : "No events right now.",
            )}
          </h3>
          <p>
            {t(
              lang,
              status === "error"
                ? "Não foi possível consultar a VATSIM. Tente novamente ou confira a agenda oficial."
                : "Assim que um novo evento brasileiro for publicado, ele aparecerá aqui. Enquanto isso, consulte a agenda global da rede.",
              status === "error"
                ? "Could not reach VATSIM. Try again or check the official calendar."
                : "New Brazilian events will appear here when published. In the meantime, explore the network’s global calendar.",
            )}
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
                {t(lang, "Tentar novamente", "Try again")}
              </button>
            )}
            <ActionLink href="https://my.vatsim.net/events">
              {t(lang, "Agenda global VATSIM", "VATSIM global calendar")}
            </ActionLink>
            {filter !== "all" && (
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setFilter("all")}
              >
                {t(lang, "Limpar filtro", "Clear filter")}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="event-list">
          {events.map((event) => {
            const safeBanner = event.banner
              ? safeExternalUrl(event.banner)
              : undefined;
            const safeLink = safeExternalUrl(event.link);
            return (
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
                    {Date.parse(event.start_time) <= referenceTime
                      ? t(lang, "EM ANDAMENTO", "IN PROGRESS")
                      : t(lang, "PRÓXIMO ENCONTRO", "UPCOMING EVENT")}
                  </span>
                  <h2>{event.name}</h2>
                  <div
                    className="event-excerpt"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(
                        event.short_description || "",
                        {
                          ALLOWED_TAGS: ["p", "br", "strong", "em"],
                          ALLOWED_ATTR: [],
                        },
                      ),
                    }}
                  />
                  <div className="event-meta">
                    <span>
                      <Icon name="calendar" size={16} />
                      {date(event.start_time)}
                    </span>
                    <span>
                      <Icon name="clock" size={16} />
                      {t(lang, "Até ", "Until ")}
                      {date(event.end_time)}
                    </span>
                  </div>
                  <div className="event-airports">
                    {(event.airports || []).map((airport, i) => (
                      <span key={airport.icao + i}>{airport.icao}</span>
                    ))}
                  </div>
                  <div className="event-actions">
                    {safeLink && (
                      <ActionLink href={safeLink}>
                        {t(lang, "Página do evento", "Event page")}
                      </ActionLink>
                    )}
                    <button
                      type="button"
                      className="button button-secondary"
                      onClick={() => calendar(event)}
                    >
                      <Icon name="download" size={16} />
                      {t(lang, "Salvar no calendário", "Save to calendar")}
                    </button>
                  </div>
                </div>
                <details className="event-details">
                  <summary>
                    {t(
                      lang,
                      "Briefing e informações do evento",
                      "Event briefing and details",
                    )}
                  </summary>
                  <div
                    className="event-description"
                    dangerouslySetInnerHTML={{
                      __html: sanitizeBriefing(event.description || ""),
                    }}
                  />
                </details>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
