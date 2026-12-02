"use client";

import Link from "next/link";
import { type ReactNode, useSyncExternalStore } from "react";
import Icon from "./Icon";
import styles from "./Briefing.module.css";

export interface BriefingPageMeta {
  label: string;
  eyebrow: string;
  title: string;
}

export interface BriefingControls {
  stepPrefix: string;
  stepOf: string;
  prev: string;
  next: string;
  start: string;
  finish: string;
  progressAria: string;
}

function parseStep(raw: string | null, totalSteps: number): number {
  const num = Number.parseInt(raw || "1", 10);
  if (!Number.isFinite(num) || num < 1 || num > totalSteps) return 1;
  return num;
}

function getServerStepSnapshot(): number {
  return 1;
}

export function useBriefingStep(totalSteps: number, eventName: string) {
  const getSnapshot = () => {
    if (typeof window === "undefined") return 1;
    return parseStep(
      new URLSearchParams(window.location.search).get("step"),
      totalSteps,
    );
  };

  const subscribe = (callback: () => void) => {
    if (typeof window === "undefined") return () => {};
    window.addEventListener("popstate", callback);
    window.addEventListener(eventName, callback);
    return () => {
      window.removeEventListener("popstate", callback);
      window.removeEventListener(eventName, callback);
    };
  };

  const step = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerStepSnapshot,
  );

  const goToStep = (next: number) => {
    const clamped = Math.min(totalSteps, Math.max(1, next));
    if (clamped === step) return;

    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (clamped === 1) {
        url.searchParams.delete("step");
      } else {
        url.searchParams.set("step", String(clamped));
      }
      window.history.pushState(null, "", url.pathname + url.search + url.hash);
      window.dispatchEvent(new Event(eventName));

      if (window.scrollY > 80) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  return { step, goToStep };
}

export function BriefingPageFrame({
  lang,
  homeLabel,
  page,
  children,
}: {
  lang: string;
  homeLabel: string;
  page: BriefingPageMeta;
  children: ReactNode;
}) {
  return (
    <main id="main-content" className={styles.pageMain}>
      <div className={styles.topStrip}>
        <div className={`container ${styles.topStripInner}`}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href={"/" + lang}>{homeLabel}</Link>
            <span aria-hidden="true">/</span>
            <span>{page.label}</span>
          </nav>
          <span className="eyebrow">{page.eyebrow}</span>
        </div>
      </div>
      <h1 className="sr-only">{page.title}</h1>
      {children}
    </main>
  );
}

export function BriefingStage({
  step,
  totalSteps,
  stacked = false,
  controls,
  finishHref,
  finishExternal = false,
  onStepChange,
  children,
}: {
  step: number;
  totalSteps: number;
  stacked?: boolean;
  controls: BriefingControls;
  finishHref: string;
  finishExternal?: boolean;
  onStepChange: (next: number) => void;
  children: ReactNode;
}) {
  const progressPercent = (step / totalSteps) * 100;

  return (
    <section className={styles.stage} aria-live="polite">
      <div
        className={styles.progressBar}
        role="progressbar"
        aria-label={controls.progressAria}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-valuenow={step}
      >
        <span
          className={styles.progressFill}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div
        key={step}
        className={
          stacked
            ? `container ${styles.stageInner} ${styles.stageStacked}`
            : `container ${styles.stageInner}`
        }
      >
        {children}
      </div>

      <footer className={styles.navBar}>
        <div className={`container ${styles.navBarInner}`}>
          <div className={styles.navSide}>
            {step > 1 && (
              <button
                type="button"
                className="button button-secondary"
                onClick={() => onStepChange(step - 1)}
              >
                <Icon
                  name="arrow"
                  size={16}
                  style={{ transform: "rotate(180deg)" }}
                />
                {controls.prev}
              </button>
            )}
          </div>

          <div className={styles.stepIndicator}>
            <div
              className={styles.stepDots}
              role="group"
              aria-label={controls.progressAria}
            >
              {Array.from({ length: totalSteps }, (_, idx) => {
                const num = idx + 1;
                const isCurrent = num === step;
                const isDone = num < step;
                const label = `${controls.stepPrefix} ${num} ${controls.stepOf} ${totalSteps}`;
                return (
                  <button
                    key={num}
                    type="button"
                    className={
                      styles.stepDotBtn +
                      (isCurrent ? ` ${styles.stepDotCurrent}` : "") +
                      (isDone ? ` ${styles.stepDotDone}` : "")
                    }
                    aria-label={label}
                    aria-current={isCurrent ? "step" : undefined}
                    title={label}
                    onClick={() => onStepChange(num)}
                  >
                    <span className={styles.stepDotVisual} />
                  </button>
                );
              })}
            </div>
            <span className={styles.stepCounter}>
              <strong>{String(step).padStart(2, "0")}</strong>
              <span>/ {String(totalSteps).padStart(2, "0")}</span>
            </span>
          </div>

          <div className={`${styles.navSide} ${styles.navSideEnd}`}>
            {step < totalSteps ? (
              <button
                type="button"
                className="button"
                onClick={() => onStepChange(step + 1)}
              >
                {step === 1 ? controls.start : controls.next}
                <Icon name="arrow" size={16} />
              </button>
            ) : finishExternal ? (
              <a
                className="button"
                href={finishHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {controls.finish}
                <Icon name="external" size={16} />
              </a>
            ) : (
              <Link className="button" href={finishHref}>
                {controls.finish}
                <Icon name="arrow" size={16} />
              </Link>
            )}
          </div>
        </div>
      </footer>
    </section>
  );
}
