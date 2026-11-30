"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import type { Dictionary } from "@/lib/i18n";

export default function FlightChecklist({
  dict,
  atc = false,
}: {
  dict: Dictionary["career"]["checklist"];
  atc?: boolean;
}) {
  const profile = atc ? dict.atc : dict.pilot;
  const items = profile.items;
  const storageKey = atc ? "vatbrz-checklist-atc" : "vatbrz-checklist-pilot";
  const [checked, setChecked] = useState<number[]>([]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const value: unknown = JSON.parse(
          sessionStorage.getItem(storageKey) || "[]",
        );
        if (Array.isArray(value))
          setChecked(
            value.filter(
              (n): n is number =>
                Number.isInteger(n) && n >= 0 && n < items.length,
            ),
          );
      } catch {}
    });
    return () => cancelAnimationFrame(frame);
  }, [storageKey, items.length]);

  const update = (next: number[]) => {
    setChecked(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  };

  return (
    <section className="checklist panel">
      <div className="card-top">
        <span className="eyebrow">{dict.eyebrow}</span>
        <span className="mono">
          {checked.length} / {items.length}
        </span>
      </div>
      <h2>{profile.title}</h2>
      <p className="muted">{dict.description}</p>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={dict.progressAria}
        aria-valuemin={0}
        aria-valuemax={items.length}
        aria-valuenow={checked.length}
      >
        <span style={{ width: (checked.length / items.length) * 100 + "%" }} />
      </div>
      <div className="checklist-items">
        {items.map((item, index) => (
          <label key={index}>
            <input
              type="checkbox"
              checked={checked.includes(index)}
              onChange={() =>
                update(
                  checked.includes(index)
                    ? checked.filter((i) => i !== index)
                    : [...checked, index],
                )
              }
            />
            <span>{item}</span>
          </label>
        ))}
      </div>
      <div className="checklist-footer">
        <span role="status">
          {checked.length === items.length
            ? dict.completeStatus
            : dict.savedStatus}
        </span>
        <button
          type="button"
          className="text-button"
          onClick={() => update([])}
        >
          <Icon name="refresh" size={14} />
          {dict.reset}
        </button>
      </div>
    </section>
  );
}
