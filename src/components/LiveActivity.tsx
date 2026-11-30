"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { SectionHeading } from "./PortalUI";
import type { Dictionary } from "@/lib/i18n";
import { links } from "@/lib/portal";
import {
  fetchBrazilLiveStats,
  type LiveStats,
} from "@/lib/vatsim-live";
import {
  getBrazilianEventsResult,
  type VatsimEvent,
} from "@/services/vatsim";

const REFRESH_MS = 60000;
const MAX_EVENTS = 3;
const MAX_POSITIONS = 5;

export default function LiveActivity({
  lang,
  dict,
}: {
  lang: string;
  dict: Dictionary["home"]["activity"];
}) {
  const [stats, setStats] = useState<LiveStats | null>(null);
  const [netStatus, setNetStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [netAttempt, setNetAttempt] = useState(0);
  const lastFetchedRef = useRef(0);

  const [events, setEvents] = useState<VatsimEvent[]>([]);
  const [eventsStatus, setEventsStatus] = useState<
    "loading" | "ready" | "error"
  >("loading");
  const [eventsReferenceTime, setEventsReferenceTime] = useState(0);
  const [eventsAttempt, setEventsAttempt] = useState(0);

  useEffect(() => {
    let activeAbort: AbortController | null = null;
    let unmounted = false;

    const loadStats = async () => {
      if (document.hidden) return;
      activeAbort?.abort();
      const abort = new AbortController();
      activeAbort = abort;
      try {
        const next = await fetchBrazilLiveStats(abort.signal);
        if (!unmounted && !abort.signal.aborted) {
          lastFetchedRef.current = Date.now();
          setStats(next);
          setNetStatus("ready");
        }
      } catch {
        if (!unmounted && !abort.signal.aborted) setNetStatus("error");
      }
    };

    const handleVisibility = () => {
      if (
        !document.hidden &&
        Date.now() - lastFetchedRef.current >= REFRESH_MS
      ) {
        void loadStats();
      }
    };

    void loadStats();
    const timer = window.setInterval(loadStats, REFRESH_MS);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      unmounted = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
      activeAbort?.abort();
    };
  }, [netAttempt]);

  useEffect(() => {
    const abort = new AbortController();
    const loadEvents = async () => {
      const result = await getBrazilianEventsResult(abort.signal);
      if (abort.signal.aborted) return;
      setEvents(result.events.slice(0, MAX_EVENTS));
      setEventsReferenceTime(result.referenceTime);
      setEventsStatus(result.unavailable ? "error" : "ready");
    };
    void loadEvents();
    return () => abort.abort();
  }, [eventsAttempt]);

  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "pt-BR", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "America/Sao_Paulo",
      }),
    [lang],
  );

  const visibleControllers = stats ? stats.controllers.slice(0, MAX_POSITIONS) : [];
  const remainingControllers = stats
    ? Math.max(0, stats.controllers.length - MAX_POSITIONS)
    : 0;

  return (
    <section className="activity-section" aria-label={dict.title}>
      <SectionHeading eyebrow={dict.eyebrow} title={dict.title} />
      <div className="activity-grid">
        <article className="activity-card activity-events">
          <div className="activity-card-head">
            <h3>{dict.events.title}</h3>
            <Link className="activity-link" href={"/" + lang + "/events"}>
              {dict.events.allLink}
              <Icon name="arrow" size={15} />
            </Link>
          </div>

          {eventsStatus === "loading" ? (
            <div className="activity-empty" aria-busy="true">
              <span className="activity-empty-icon">
                <Icon name="calendar" size={22} />
              </span>
              <p role="status">{dict.events.loading}</p>
            </div>
          ) : eventsStatus === "error" ? (
            <div className="activity-empty">
              <span className="activity-empty-icon">
                <Icon name="calendar" size={22} />
              </span>
              <h4>{dict.events.errorTitle}</h4>
              <p>{dict.events.errorDescription}</p>
              <button
                type="button"
                className="text-button"
                onClick={() => {
                  setEventsStatus("loading");
                  setEventsAttempt((current) => current + 1);
                }}
              >
                <Icon name="refresh" size={14} />
                {dict.events.retry}
              </button>
            </div>
          ) : events.length === 0 ? (
            <div className="activity-empty">
              <span className="activity-empty-icon">
                <Icon name="calendar" size={22} />
              </span>
              <h4>{dict.events.emptyTitle}</h4>
              <p>{dict.events.emptyDescription}</p>
            </div>
          ) : (
            <div className="activity-event-list">
              {events.map((event) => {
                const isLive = Date.parse(event.start_time) <= eventsReferenceTime;
                return (
                  <Link
                    key={event.id}
                    href={"/" + lang + "/events#event-" + event.id}
                    className="activity-event-item"
                  >
                    <div className="activity-event-main">
                      <div className="activity-event-top">
                        {isLive && (
                          <span className="activity-live-pill">
                            <span className="status-dot" />
                            {dict.events.liveBadge}
                          </span>
                        )}
                        <span className="activity-event-time">
                          {dateFormatter.format(new Date(event.start_time))}
                        </span>
                      </div>
                      <strong>{event.name}</strong>
                      {event.airports.length > 0 && (
                        <div className="activity-event-airports">
                          {event.airports.slice(0, 4).map((airport, index) => (
                            <span key={airport.icao + index}>
                              {airport.icao}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <Icon name="chevron" size={16} />
                  </Link>
                );
              })}
            </div>
          )}
        </article>

        <article className="activity-card activity-network">
          <div className="activity-card-head">
            <h3>{dict.network.title}</h3>
            <a
              className="activity-link"
              href={links.radar}
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.network.radarLink}
              <Icon name="external" size={14} />
            </a>
          </div>

          <div className="activity-stats">
            <div>
              <strong>
                {netStatus === "ready" && stats ? stats.pilotCount : "—"}
              </strong>
              <span>{dict.network.pilots}</span>
            </div>
            <div>
              <strong className="activity-stat-atc">
                {netStatus === "ready" && stats ? stats.atcCount : "—"}
              </strong>
              <span>{dict.network.controllers}</span>
            </div>
          </div>

          <div className="activity-positions">
            <span className="eyebrow">{dict.network.positionsEyebrow}</span>
            {netStatus === "loading" ? (
              <p className="activity-positions-note" role="status">
                {dict.network.loading}
              </p>
            ) : netStatus === "error" ? (
              <div className="activity-positions-error" role="status">
                <span>{dict.network.unavailable}</span>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setNetStatus("loading");
                    setNetAttempt((current) => current + 1);
                  }}
                >
                  {dict.network.retry}
                </button>
              </div>
            ) : visibleControllers.length === 0 ? (
              <p className="activity-positions-note">
                {dict.network.emptyPositions}
              </p>
            ) : (
              <>
                <ul className="activity-position-list">
                  {visibleControllers.map((controller) => (
                    <li key={controller.callsign}>
                      <span className="activity-callsign">
                        <span className="status-dot" aria-hidden="true" />
                        {controller.callsign}
                      </span>
                      <span className="activity-frequency">
                        {controller.frequency}
                      </span>
                    </li>
                  ))}
                </ul>
                {remainingControllers > 0 && (
                  <a
                    href={links.radar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="activity-more-link"
                  >
                    {dict.network.moreOnRadarPrefix}
                    {remainingControllers}
                    {dict.network.moreOnRadarSuffix}
                  </a>
                )}
              </>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}
