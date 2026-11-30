"use client";
import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

const COLOR_SWATCHES: [keyof Dictionary["branding"]["palette"]["colors"], string][] = [
  ["navy", "#050A2D"],
  ["primaryBlue", "#010EDB"],
  ["supportingBlue", "#0054DB"],
  ["green", "#0DDB6E"],
  ["yellow", "#FEDF00"],
];

export default function BrandPalette({
  dict,
}: {
  dict: Dictionary["branding"]["palette"];
}) {
  const [copied, setCopied] = useState("");
  const [error, setError] = useState(false);

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setError(false);
    } catch {
      setError(true);
    }
  };

  return (
    <>
      <div className="palette-grid">
        {COLOR_SWATCHES.map(([key, hex]) => (
          <article className="color-card panel" key={hex}>
            <div className="color-swatch" style={{ background: hex }} />
            <div className="color-info">
              <h3>{dict.colors[key]}</h3>
              <button
                type="button"
                onClick={() => copy(hex)}
                aria-label={dict.copyAriaPrefix + hex}
              >
                {copied === hex ? dict.copiedBadge : hex + " ↗"}
              </button>
            </div>
          </article>
        ))}
      </div>
      <p
        role="status"
        className="small muted"
        style={{ minHeight: 24, marginTop: 10 }}
      >
        {error
          ? dict.copyError
          : copied
            ? dict.copiedStatusPrefix + copied
            : ""}
      </p>
    </>
  );
}
