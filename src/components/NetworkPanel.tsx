"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { ActionLink } from "./PortalUI";
import { assetPath } from "@/lib/base-path";
import { links, t } from "@/lib/portal";
import {
  fetchBrazilLiveStats,
  formatUtcTime,
  type LiveStats,
} from "@/lib/vatsim-live";

export default function NetworkPanel({ lang }: { lang: string }) {
  const [data, setData] = useState<LiveStats | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const abort = new AbortController();
    const get = async () => {
      try {
        const next = await fetchBrazilLiveStats(abort.signal);
        if (!abort.signal.aborted) {
          setData(next);
          setStatus("ready");
        }
      } catch {
        if (!abort.signal.aborted) setStatus("error");
      }
    };
    get();
    const timer = setInterval(get, 60000);
    return () => {
      clearInterval(timer);
      abort.abort();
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
          BRASIL<span>VATSIM AIRSPACE</span>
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
          {t(lang, "ESPAÇO AÉREO BRASILEIRO", "BRAZILIAN AIRSPACE")}
        </span>
        <h2 id="network-title">
          {t(lang, "Tráfego ao vivo no Brasil", "Live traffic in Brazil")}
        </h2>
        <p>
          {t(
            lang,
            "Pilotos e controladores conectados agora no espaço aéreo brasileiro.",
            "Pilots and controllers connected right now in Brazilian airspace.",
          )}
        </p>
        <div className="network-stats">
          <div>
            <strong>
              {status === "ready" && data ? data.pilotCount : "—"}
            </strong>
            <span>{t(lang, "pilotos na região", "pilots in the region")}</span>
          </div>
          <div>
            <strong>{status === "ready" && data ? data.atcCount : "—"}</strong>
            <span>{t(lang, "posições ATC", "ATC positions")}</span>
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
          <ActionLink href={links.radar}>
            {t(lang, "Abrir radar ao vivo", "Open live radar")}
          </ActionLink>
          <span className="network-status" role="status">
            {status === "loading" ? (
              t(lang, "Consultando a rede…", "Checking the network…")
            ) : status === "error" ? (
              <>
                {t(lang, "Dados indisponíveis.", "Data unavailable.")}{" "}
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setStatus("loading");
                    setAttempt((current) => current + 1);
                  }}
                >
                  {t(lang, "Tentar novamente", "Try again")}
                </button>
              </>
            ) : (
              t(
                lang,
                "Atualização a cada 60 s",
                "Refreshes every 60 s",
              ) + (updatedTime ? ` · ${updatedTime}` : "")
            )}
          </span>
        </div>
        <p className="network-note">
          {t(
            lang,
            "Contagem regional aproximada. O mapa é ilustrativo.",
            "Approximate regional count. Map is illustrative.",
          )}
        </p>
      </div>
    </section>
  );
}
