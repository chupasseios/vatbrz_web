"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import type { Dictionary } from "@/lib/i18n";

export default function ThemeToggle({
  lang = "pt-br",
  labels,
}: {
  lang?: string;
  labels: Dictionary["nav"]["theme"];
}) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("vatbrz-theme");
    } catch {}
    const isDark =
      stored === "dark" ||
      (stored !== "light" && document.documentElement.dataset.theme === "dark");
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    const frame = requestAnimationFrame(() => setDark(isDark));
    return () => cancelAnimationFrame(frame);
  }, [lang]);

  const toggle = () => {
    const next = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("vatbrz-theme", next ? "dark" : "light");
    } catch {}
    setDark(next);
  };

  return (
    <button
      type="button"
      className="icon-button"
      onClick={toggle}
      aria-label={dark ? labels.toLight : labels.toDark}
    >
      <Icon name={dark ? "sun" : "moon"} size={18} />
    </button>
  );
}
