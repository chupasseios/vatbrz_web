"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

export default function HeroStartLink({
  targetId,
  className,
  children,
}: {
  targetId: string;
  className?: string;
  children: ReactNode;
}) {
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const section = document.getElementById(targetId);
    if (!section) return;
    event.preventDefault();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const fitsViewport = section.offsetHeight < window.innerHeight - 120;

    section.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: fitsViewport ? "center" : "start",
    });

    if (window.location.hash !== `#${targetId}`) {
      window.history.replaceState(null, "", `#${targetId}`);
    }

    const grid = section.querySelector<HTMLElement>(".journey-grid");
    if (grid) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      delete grid.dataset.highlight;
      void grid.offsetWidth;
      grid.dataset.highlight = "true";
      timerRef.current = window.setTimeout(() => {
        delete grid.dataset.highlight;
        timerRef.current = null;
      }, 1700);
    }
  };

  return (
    <a href={`#${targetId}`} className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
