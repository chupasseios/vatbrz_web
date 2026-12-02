"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BriefingStage, useBriefingStep } from "./BriefingShell";
import Icon, { type IconName } from "./Icon";
import { assetPath } from "@/lib/base-path";
import type { Dictionary } from "@/lib/i18n";
import { links } from "@/lib/portal";
import styles from "./Briefing.module.css";

const TOTAL_STEPS = 8;
const STEP_CHANGE_EVENT = "vatbrz-atc-step-change";

const TOOL_CONFIG: Record<string, { url: string; icon: IconName }> = {
  euroscope: { url: links.euroscope, icon: "monitor" },
  trackaudio: { url: links.trackAudio, icon: "headset" },
  vatis: { url: links.vatis, icon: "radio" },
};

const DOC_ICONS: IconName[] = [
  "book",
  "tower",
  "compass",
  "map",
  "headset",
  "cloud",
];

const CONDUCT_ICONS: IconName[] = [
  "book",
  "refresh",
  "users",
  "headset",
  "radio",
  "shield",
];

const READY_CARD_CONFIG: Record<string, { icon: IconName; href: string }> = {
  atc: { icon: "tower", href: links.atc },
  ids: { icon: "monitor", href: links.stepclimbIds },
  sfm: { icon: "download", href: links.sectorFileManager },
  radar: { icon: "compass", href: links.radar },
};

export default function AtcBriefing({
  lang,
  dict,
}: {
  lang: string;
  dict: Dictionary["atcBriefing"];
}) {
  const { step, goToStep } = useBriefingStep(TOTAL_STEPS, STEP_CHANGE_EVENT);
  const [selectedRatingCode, setSelectedRatingCode] = useState<string>("S1");
  const [selectedToolId, setSelectedToolId] = useState<string>("euroscope");
  const [selectedAirportIcao, setSelectedAirportIcao] =
    useState<string>("SBGR");

  const activeRating =
    dict.steps.ratings.tiers.find((t) => t.code === selectedRatingCode) ??
    dict.steps.ratings.tiers[0];

  const activeTool =
    dict.steps.software.tools.find((t) => t.id === selectedToolId) ??
    dict.steps.software.tools[0];

  const activeAirport =
    dict.steps.ids.airports.find((a) => a.icao === selectedAirportIcao) ??
    dict.steps.ids.airports[0];

  return (
    <BriefingStage
      step={step}
      totalSteps={TOTAL_STEPS}
      stacked={step === 6 || step === 7}
      controls={dict.controls}
      finishHref={links.atc}
      finishExternal
      onStepChange={goToStep}
    >
        {step === 1 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.welcome.eyebrow}</span>
              <h2>{dict.steps.welcome.title}</h2>
              <p className={styles.lead}>{dict.steps.welcome.lead}</p>
              <div className={styles.highlightList}>
                {dict.steps.welcome.highlights.map((item) => (
                  <div key={item.title} className={styles.highlightItem}>
                    <span className={styles.highlightCheck}>
                      <Icon name="check" size={16} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.visualCol}>
              <div className={styles.photoFrame}>
                <div className={styles.photoMedia}>
                  <Image
                    src={assetPath("/assets/atc_home.webp")}
                    alt={dict.steps.welcome.imageAlt}
                    fill
                    preload
                    loading="eager"
                    sizes="(max-width: 960px) 100vw, 52vw"
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.ratings.eyebrow}</span>
              <h2>{dict.steps.ratings.title}</h2>
              <p className={styles.lead}>{dict.steps.ratings.lead}</p>
              <p className={styles.selectorLabel}>
                {dict.steps.ratings.pickerLabel}
              </p>
              <div
                className={styles.pillToggleGroup}
                role="tablist"
                aria-label={dict.steps.ratings.pickerLabel}
              >
                {dict.steps.ratings.tiers.map((tier) => {
                  const selected = tier.code === activeRating.code;
                  return (
                    <button
                      key={tier.code}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={
                        styles.pillToggle +
                        (selected ? ` ${styles.pillToggleActive}` : "")
                      }
                      onClick={() => setSelectedRatingCode(tier.code)}
                    >
                      {tier.code} · {tier.positions.split(" · ")[0]}
                    </button>
                  );
                })}
              </div>
              <div className={styles.ctaRow}>
                <a
                  className="button"
                  href={links.atc}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.steps.ratings.primaryCta}
                  <Icon name="external" size={16} />
                </a>
                <a
                  className="button button-secondary"
                  href={links.hub}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.steps.ratings.secondaryCta}
                  <Icon name="external" size={16} />
                </a>
              </div>
            </div>
            <div className={styles.visualCol}>
              <div className={styles.credentialCard} role="tabpanel">
                <div className={styles.credentialTop}>
                  <span className={styles.credentialBadge}>
                    <Icon name="tower" size={16} />
                    {dict.steps.ratings.badgeLabel}
                  </span>
                </div>
                <div className={styles.ratingTitleRow}>
                  <span className={styles.ratingCodeBadge}>
                    {activeRating.code}
                  </span>
                  <div>
                    <h3>{activeRating.name}</h3>
                    <p>{activeRating.positions}</p>
                  </div>
                </div>
                <div className={styles.credentialMeta}>
                  <div>
                    <span>{dict.steps.ratings.positionsLabel}</span>
                    <strong>{activeRating.positions}</strong>
                  </div>
                  <div>
                    <span>{dict.steps.ratings.examplesLabel}</span>
                    <strong>{activeRating.examples}</strong>
                  </div>
                </div>
                <div className={styles.ratingFocusBox}>
                  <span>{dict.steps.ratings.focusLabel}</span>
                  <p>{activeRating.focus}</p>
                </div>
                <p className={styles.credentialNote}>
                  {dict.steps.ratings.note}
                </p>
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.software.eyebrow}</span>
              <h2>{dict.steps.software.title}</h2>
              <p className={styles.lead}>{dict.steps.software.lead}</p>
              <p className={styles.selectorLabel}>
                {dict.steps.software.pickerLabel}
              </p>
              <div
                className={styles.stackList}
                role="tablist"
                aria-label={dict.steps.software.pickerLabel}
              >
                {dict.steps.software.tools.map((tool) => {
                  const selected = tool.id === activeTool.id;
                  const icon = TOOL_CONFIG[tool.id]?.icon ?? "monitor";
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={
                        styles.stackCard +
                        (selected ? ` ${styles.stackCardActive}` : "")
                      }
                      onClick={() => setSelectedToolId(tool.id)}
                    >
                      <span className={styles.stackIcon}>
                        <Icon name={icon} size={20} />
                      </span>
                      <div className={styles.stackBody}>
                        <div className={styles.stackHead}>
                          <h3>{tool.name}</h3>
                          <span className={styles.stackRole}>
                            {tool.roleLabel}
                          </span>
                        </div>
                        <p>{tool.summary}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className={styles.visualCol}>
              <article className={styles.mtlCard} role="tabpanel">
                <div className={styles.mtlHead}>
                  <div>
                    <h3>{activeTool.name}</h3>
                    <span className={styles.clientPlatform}>
                      {activeTool.platform}
                    </span>
                  </div>
                  <a
                    className="button"
                    href={TOOL_CONFIG[activeTool.id]?.url ?? links.euroscope}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {dict.steps.software.downloadLabel}
                    <Icon name="external" size={16} />
                  </a>
                </div>
                <p className={styles.mtlDesc}>{activeTool.description}</p>
                <div className={styles.tipBox}>
                  <strong>{dict.steps.software.tipLabel}:</strong>{" "}
                  <span>{activeTool.tip}</span>
                </div>
              </article>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.airac.eyebrow}</span>
              <h2>{dict.steps.airac.title}</h2>
              <p className={styles.lead}>{dict.steps.airac.lead}</p>
              <ol className={styles.numberedList}>
                {dict.steps.airac.steps.map((item, idx) => (
                  <li key={item}>
                    <span className={styles.numBadge}>0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
              <div className={styles.ctaRow}>
                <a
                  className="button"
                  href={links.sectorFileManager}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="download" size={16} />
                  {dict.steps.airac.primaryCta}
                  <Icon name="external" size={15} />
                </a>
                <a
                  className="button button-secondary"
                  href={links.atc}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.steps.airac.secondaryCta}
                  <Icon name="external" size={15} />
                </a>
              </div>
            </div>
            <div className={styles.visualCol}>
              <div className={styles.credentialCard}>
                <div className={styles.credentialTop}>
                  <span className={styles.credentialBadge}>
                    <Icon name="refresh" size={16} />
                    {dict.steps.airac.cardBadge}
                  </span>
                  <span className={styles.versionBadge}>
                    {dict.steps.airac.version}
                  </span>
                </div>
                <div className={styles.credentialMeta}>
                  <div>
                    <span>{dict.steps.airac.cycleLabel}</span>
                    <strong>{dict.steps.airac.cycleValue}</strong>
                  </div>
                  <div>
                    <span>{dict.steps.airac.sourceLabel}</span>
                    <strong>{dict.steps.airac.sourceValue}</strong>
                  </div>
                </div>
                <div className={styles.airacSpecList}>
                  {dict.steps.airac.specs.map((spec) => (
                    <div key={spec.title} className={styles.airacSpecItem}>
                      <span className={styles.airacSpecCheck}>
                        <Icon name="check" size={14} />
                      </span>
                      <div>
                        <strong>{spec.title}</strong>
                        <p>{spec.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.ids.eyebrow}</span>
              <h2>{dict.steps.ids.title}</h2>
              <p className={styles.lead}>{dict.steps.ids.lead}</p>
              <div className={styles.highlightList}>
                {dict.steps.ids.highlights.map((item) => (
                  <div key={item.title} className={styles.highlightItem}>
                    <span className={styles.highlightCheck}>
                      <Icon name="check" size={16} />
                    </span>
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.ctaRow}>
                <a
                  className="button"
                  href={links.stepclimbIds}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="monitor" size={16} />
                  {dict.steps.ids.primaryCta}
                  <Icon name="external" size={15} />
                </a>
                <a
                  className="button button-secondary"
                  href={links.atc}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.steps.ids.secondaryCta}
                  <Icon name="external" size={15} />
                </a>
              </div>
            </div>
            <div className={styles.visualCol}>
              <div className={styles.planCard}>
                <div className={styles.planHead}>
                  <span className={styles.planTitle}>
                    {dict.steps.ids.consoleTitle}
                  </span>
                  <div
                    className={styles.modeSwitch}
                    role="tablist"
                    aria-label={dict.steps.ids.consoleTitle}
                  >
                    {dict.steps.ids.airports.map((airport) => {
                      const selected = airport.icao === activeAirport.icao;
                      return (
                        <button
                          key={airport.icao}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          className={
                            styles.modeButton +
                            (selected ? ` ${styles.modeButtonActive}` : "")
                          }
                          onClick={() => setSelectedAirportIcao(airport.icao)}
                        >
                          {airport.icao}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className={styles.planRouteBanner}>
                  <strong>
                    {activeAirport.icao} · {activeAirport.name}
                  </strong>
                  <span className={styles.idsAtisBadge}>
                    {activeAirport.atis}
                  </span>
                </div>
                <dl className={styles.planGrid}>
                  <div>
                    <dt>{dict.steps.ids.fields.rwy}</dt>
                    <dd>{activeAirport.rwy}</dd>
                  </div>
                  <div>
                    <dt>{dict.steps.ids.fields.qnh}</dt>
                    <dd>{activeAirport.qnh}</dd>
                  </div>
                  <div>
                    <dt>{dict.steps.ids.fields.wind}</dt>
                    <dd>{activeAirport.wind}</dd>
                  </div>
                  <div>
                    <dt>{dict.steps.ids.fields.tl}</dt>
                    <dd>{activeAirport.tl}</dd>
                  </div>
                  <div className={styles.planFull}>
                    <dt>{dict.steps.ids.fields.coord}</dt>
                    <dd>{activeAirport.coord}</dd>
                  </div>
                </dl>
                <div className={styles.metarStrip}>
                  <code>{activeAirport.metar}</code>
                </div>
                <p className={styles.planSummary}>{activeAirport.note}</p>
              </div>
            </div>
          </>
        )}

        {step === 6 && (
          <>
            <div className={styles.stackedHeader}>
              <div>
                <span className="eyebrow">{dict.steps.docs.eyebrow}</span>
                <h2>{dict.steps.docs.title}</h2>
                <p className={styles.lead}>{dict.steps.docs.lead}</p>
              </div>
              <a
                className="button"
                href={links.atc}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="book" size={17} />
                {dict.steps.docs.cta}
                <Icon name="external" size={15} />
              </a>
            </div>
            <div className={styles.conductGrid}>
              {dict.steps.docs.sections.map((section, idx) => (
                <div key={section.title} className={styles.conductCard}>
                  <div className={styles.conductCardHead}>
                    <span className={styles.conductIcon}>
                      <Icon name={DOC_ICONS[idx] ?? "book"} size={18} />
                    </span>
                    <h3>{section.title}</h3>
                  </div>
                  <p>{section.description}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {step === 7 && (
          <>
            <div className={styles.stackedHeader}>
              <div>
                <span className="eyebrow">{dict.steps.conduct.eyebrow}</span>
                <h2>{dict.steps.conduct.title}</h2>
                <p className={styles.lead}>{dict.steps.conduct.lead}</p>
              </div>
              <a
                className="button button-secondary"
                href={links.codeOfConduct}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="shield" size={17} />
                {dict.steps.conduct.cta}
                <Icon name="external" size={15} />
              </a>
            </div>
            <div className={styles.conductGrid}>
              {dict.steps.conduct.principles.map((item, idx) => (
                <div key={item.title} className={styles.conductCard}>
                  <div className={styles.conductCardHead}>
                    <span className={styles.conductIcon}>
                      <Icon name={CONDUCT_ICONS[idx] ?? "shield"} size={18} />
                    </span>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {step === 8 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.ready.eyebrow}</span>
              <h2>{dict.steps.ready.title}</h2>
              <p className={styles.lead}>{dict.steps.ready.lead}</p>
              <div className={styles.ctaRow}>
                <Link
                  className="button button-secondary"
                  href={`/${lang}/contact`}
                >
                  <Icon name="headset" size={17} />
                  {dict.steps.ready.contactCta}
                  <Icon name="arrow" size={15} />
                </Link>
              </div>
            </div>
            <div className={styles.visualCol}>
              <p className={styles.readyHeading}>
                {dict.steps.ready.linksTitle}
              </p>
              <div className={styles.readyCardsGrid}>
                {dict.steps.ready.cards.map((card) => {
                  const cfg = READY_CARD_CONFIG[card.id];
                  const href = cfg ? cfg.href : links.atc;
                  const icon = cfg ? cfg.icon : "tower";
                  return (
                    <a
                      key={card.id}
                      className={styles.readyCard}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className={styles.readyCardTop}>
                        <span className={styles.readyCardIcon}>
                          <Icon name={icon} size={20} />
                        </span>
                        <Icon
                          name="external"
                          size={16}
                          className={styles.inlineToolTrail}
                        />
                      </div>
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </a>
                  );
                })}
              </div>
            </div>
          </>
        )}
    </BriefingStage>
  );
}
