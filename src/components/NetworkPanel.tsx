"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { ActionLink } from "./PortalUI";
import { assetPath } from "@/lib/base-path";
import type { Dictionary } from "@/lib/i18n";
import { links } from "@/lib/portal";
import {
  fetchBrazilLiveStats,
  formatUtcTime,
  type LiveStats,
} from "@/lib/vatsim-live";

const REFRESH_MS = 60000;

export default function NetworkPanel({
  dict,
}: {
  dict: Dictionary["home"]["network"];
}) {
  const [data, setData] = useState<LiveStats | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [attempt, setAttempt] = useState(0);
  const lastFetchedRef = useRef(0);

  useEffect(() => {
    let activeAbort: AbortController | null = null;
    let unmounted = false;

    const get = async () => {
      if (document.hidden) return;
      activeAbort?.abort();
      const abort = new AbortController();
      activeAbort = abort;
      try {
        const next = await fetchBrazilLiveStats(abort.signal);
        if (!unmounted && !abort.signal.aborted) {
          lastFetchedRef.current = Date.now();
          setData(next);
          setStatus("ready");
        }
      } catch {
        if (!unmounted && !abort.signal.aborted) setStatus("error");
      }
    };

    const handleVisibility = () => {
      if (!document.hidden && Date.now() - lastFetchedRef.current >= REFRESH_MS) {
        void get();
      }
    };

    void get();
    const timer = window.setInterval(get, REFRESH_MS);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      unmounted = true;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
      activeAbort?.abort();
    };
  }, [attempt]);

  const mapMask = `url("${assetPath("/assets/brazil-map.svg")}") center/contain no-repeat`;
  const updatedTime = formatUtcTime(data?.updatedAt);

  return (
    <section className="network-panel" aria-labelledby="network-title">
      <div className="network-map" aria-hidden="true">
        <div className="map-cross map-cross-a">+</div>
        <div className="map-cross map-cross-b">+</div>
        <span className="map-coordinate">
          05° N<br />
          34° W
        </span>
        <div
          className="brazil-map"
          style={{ mask: mapMask, WebkitMask: mapMask }}
        />
        <div className="map-label">
          {dict.mapLabel}
          <span>{dict.mapSubLabel}</span>
        </div>
        <div className="map-scale">
          <span />
          500 NM
        </div>
      </div>
      <div className="network-content">
        <span className="eyebrow light">
          <span
            className={"status-dot " + (status === "ready" ? "" : "status-off")}
          />
          {dict.eyebrow}
        </span>
        <h2 id="network-title">{dict.title}</h2>
        <p>{dict.description}</p>
        <div className="network-stats">
          <div>
            <strong>
              {status === "ready" && data ? data.pilotCount : "—"}
            </strong>
            <span>{dict.pilotsLabel}</span>
          </div>
          <div>
            <strong>{status === "ready" && data ? data.atcCount : "—"}</strong>
            <span>{dict.atcLabel}</span>
          </div>
          <Icon name="plane" size={42} />
        </div>
        {status === "ready" && data && data.controllers.length > 0 && (
          <div className="frequency-list">
            {data.controllers.slice(0, 3).map((controller) => (
              <span key={controller.callsign}>
                {controller.callsign}
                <b>{controller.frequency}</b>
              </span>
            ))}
          </div>
        )}
        <div className="network-footer">
          <ActionLink href={links.radar}>{dict.openRadar}</ActionLink>
          <span className="network-status" role="status">
            {status === "loading" ? (
              dict.loading
            ) : status === "error" ? (
              <>
                {dict.unavailable}{" "}
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setStatus("loading");
                    setAttempt((current) => current + 1);
                  }}
                >
                  {dict.retry}
                </button>
              </>
            ) : (
              dict.refreshNote + (updatedTime ? ` · ${updatedTime}` : "")
            )}
          </span>
        </div>
        <p className="network-note">{dict.disclaimer}</p>
      </div>
    </section>
  );
}
