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

const TOTAL_STEPS = 9;
const STEP_CHANGE_EVENT = "vatbrz-pilot-step-change";

const CLIENT_URLS: Record<string, string> = {
  vpilot: links.vpilot,
  xpilot: links.xpilot,
  swift: links.swift,
};

const MTL_URLS: Record<string, string> = {
  fsltl: links.fsltl,
  aig: links.aig,
  xpilotDocs: links.xpilotDocs,
};

const CLIENT_TO_MTL_SIM: Record<string, string> = {
  vpilot: "msfs",
  xpilot: "xplane",
  swift: "p3d",
};

const CONDUCT_ICONS: IconName[] = [
  "tower",
  "radio",
  "clock",
  "compass",
  "shield",
  "headset",
];

const READY_CARD_CONFIG: Record<
  string,
  { icon: IconName; href: (lang: string) => string }
> = {
  prefile: { icon: "plane", href: () => links.prefile },
  radar: { icon: "compass", href: () => links.radar },
  events: { icon: "calendar", href: (lang) => `/${lang}/events` },
  resources: { icon: "book", href: (lang) => `/${lang}/resources` },
};

export default function PilotBriefing({
  lang,
  dict,
}: {
  lang: string;
  dict: Dictionary["pilotBriefing"];
}) {
  const { step, goToStep } = useBriefingStep(TOTAL_STEPS, STEP_CHANGE_EVENT);
  const [selectedClientId, setSelectedClientId] = useState<string>("vpilot");
  const [selectedMtlSimId, setSelectedMtlSimId] = useState<string>("msfs");
  const [planModeId, setPlanModeId] = useState<string>("vfr");
  const [radioCode, setRadioCode] = useState<string>("DEL");

  const handleSelectClient = (clientId: string) => {
    setSelectedClientId(clientId);
    const mappedSim = CLIENT_TO_MTL_SIM[clientId];
    if (mappedSim) setSelectedMtlSimId(mappedSim);
  };

  const activeClient =
    dict.steps.software.clients.find((c) => c.id === selectedClientId) ??
    dict.steps.software.clients[0];

  const activeMtlSim =
    dict.steps.mtl.simulators.find((s) => s.id === selectedMtlSimId) ??
    dict.steps.mtl.simulators[0];

  const activePlan =
    dict.steps.planning.modes.find((m) => m.id === planModeId) ??
    dict.steps.planning.modes[0];

  const activeRadio =
    dict.steps.radio.positions.find((p) => p.code === radioCode) ??
    dict.steps.radio.positions[0];

  return (
    <BriefingStage
      step={step}
      totalSteps={TOTAL_STEPS}
      stacked={step === 8}
      controls={dict.controls}
      finishHref={`/${lang}/events`}
      onStepChange={goToStep}
    >
        {step === 1 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.briefing.eyebrow}</span>
              <h2>{dict.steps.briefing.title}</h2>
              <p className={styles.lead}>{dict.steps.briefing.lead}</p>
              <div className={styles.highlightList}>
                {dict.steps.briefing.highlights.map((item) => (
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
                    src={assetPath("/assets/pilot_briefing_room.webp")}
                    alt={dict.steps.briefing.imageAlt}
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
              <span className="eyebrow">{dict.steps.account.eyebrow}</span>
              <h2>{dict.steps.account.title}</h2>
              <p className={styles.lead}>{dict.steps.account.lead}</p>
              <ol className={styles.numberedList}>
                {dict.steps.account.checklist.map((item, idx) => (
                  <li key={item}>
                    <span className={styles.numBadge}>0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
              <div className={styles.ctaRow}>
                <a
                  className="button"
                  href={links.join}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.steps.account.primaryCta}
                  <Icon name="external" size={16} />
                </a>
                <a
                  className="button button-secondary"
                  href={links.learning}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.steps.account.secondaryCta}
                  <Icon name="external" size={16} />
                </a>
              </div>
            </div>
            <div className={styles.visualCol}>
              <div className={styles.credentialCard}>
                <div className={styles.credentialTop}>
                  <span className={styles.credentialBadge}>
                    <Icon name="plane" size={15} />
                    {dict.steps.account.pass.badge}
                  </span>
                  <Image
                    src={assetPath("/assets/flag_brasil.svg")}
                    alt=""
                    width={24}
                    height={16}
                    className="brazil-flag"
                    aria-hidden="true"
                  />
                </div>
                <div className={styles.credentialCid}>
                  <span>{dict.steps.account.pass.cidLabel}</span>
                  <strong>{dict.steps.account.pass.cidExample}</strong>
                </div>
                <div className={styles.credentialMeta}>
                  <div>
                    <span>{dict.steps.account.pass.divisionLabel}</span>
                    <strong>{dict.steps.account.pass.divisionValue}</strong>
                  </div>
                  <div>
                    <span>{dict.steps.account.pass.ratingLabel}</span>
                    <strong>{dict.steps.account.pass.ratingValue}</strong>
                  </div>
                </div>
                <p className={styles.credentialNote}>
                  {dict.steps.account.pass.note}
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
                className={styles.pillToggleGroup}
                role="tablist"
                aria-label={dict.steps.software.pickerLabel}
              >
                {dict.steps.software.clients.map((client) => {
                  const selected = client.id === activeClient.id;
                  return (
                    <button
                      key={client.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={
                        styles.pillToggle +
                        (selected ? ` ${styles.pillToggleActive}` : "")
                      }
                      onClick={() => handleSelectClient(client.id)}
                    >
                      {client.simLabel}
                    </button>
                  );
                })}
              </div>
              <div className={styles.clientDetailCard} role="tabpanel">
                <div className={styles.clientDetailHead}>
                  <div>
                    <h3>{activeClient.name}</h3>
                    <span className={styles.clientPlatform}>
                      {activeClient.platform}
                    </span>
                  </div>
                  <a
                    className="button"
                    href={CLIENT_URLS[activeClient.id] ?? links.vpilot}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {dict.steps.software.downloadLabel}
                    <Icon name="external" size={16} />
                  </a>
                </div>
                <p className={styles.clientDesc}>{activeClient.description}</p>
                <div className={styles.tipBox}>
                  <strong>{dict.steps.software.tipLabel}:</strong>{" "}
                  <span>{activeClient.tip}</span>
                </div>
              </div>
            </div>
            <div className={styles.visualCol}>
              <div className={styles.photoFrame}>
                <div className={styles.photoMedia}>
                  <Image
                    src={assetPath("/assets/pilot_software_setup.webp")}
                    alt={dict.steps.software.imageAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 52vw"
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.mtl.eyebrow}</span>
              <h2>{dict.steps.mtl.title}</h2>
              <p className={styles.lead}>{dict.steps.mtl.lead}</p>
              <p className={styles.selectorLabel}>
                {dict.steps.mtl.pickerLabel}
              </p>
              <div
                className={styles.pillToggleGroup}
                role="tablist"
                aria-label={dict.steps.mtl.pickerLabel}
              >
                {dict.steps.mtl.simulators.map((sim) => {
                  const selected = sim.id === activeMtlSim.id;
                  return (
                    <button
                      key={sim.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={
                        styles.pillToggle +
                        (selected ? ` ${styles.pillToggleActive}` : "")
                      }
                      onClick={() => setSelectedMtlSimId(sim.id)}
                    >
                      {sim.simLabel}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className={styles.visualCol}>
              <article className={styles.mtlCard} role="tabpanel">
                <div className={styles.mtlHead}>
                  <div>
                    <h3>{activeMtlSim.name}</h3>
                    <span className={styles.clientPlatform}>
                      {activeMtlSim.format}
                    </span>
                  </div>
                  <a
                    className="button"
                    href={MTL_URLS[activeMtlSim.packageId] ?? links.fsltl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {dict.steps.mtl.downloadLabel}
                    <Icon name="external" size={16} />
                  </a>
                </div>
                <p className={styles.mtlDesc}>{activeMtlSim.description}</p>
                <div className={styles.tipBox}>
                  <strong>{dict.steps.mtl.setupNote}:</strong>{" "}
                  <span>{activeMtlSim.tip}</span>
                </div>
              </article>
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.planning.eyebrow}</span>
              <h2>{dict.steps.planning.title}</h2>
              <p className={styles.lead}>{dict.steps.planning.lead}</p>
              <div className={styles.toolLinkList}>
                <a
                  className={styles.inlineToolCard}
                  href={links.charts}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="map" size={20} />
                  <span>{dict.steps.planning.tools.charts}</span>
                  <Icon
                    name="external"
                    size={16}
                    className={styles.inlineToolTrail}
                  />
                </a>
                <a
                  className={styles.inlineToolCard}
                  href={links.weather}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="cloud" size={20} />
                  <span>{dict.steps.planning.tools.weather}</span>
                  <Icon
                    name="external"
                    size={16}
                    className={styles.inlineToolTrail}
                  />
                </a>
                <a
                  className={styles.inlineToolCard}
                  href={links.prefile}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="plane" size={20} />
                  <span>{dict.steps.planning.tools.prefile}</span>
                  <Icon
                    name="external"
                    size={16}
                    className={styles.inlineToolTrail}
                  />
                </a>
              </div>
            </div>
            <div className={styles.visualCol}>
              <div className={styles.planCard}>
                <div className={styles.planHead}>
                  <span className={styles.planTitle}>
                    {dict.steps.planning.exampleTitle}
                  </span>
                  <div
                    className={styles.modeSwitch}
                    role="tablist"
                    aria-label={dict.steps.planning.exampleTitle}
                  >
                    {dict.steps.planning.modes.map((mode) => {
                      const selected = mode.id === activePlan.id;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          className={
                            styles.modeButton +
                            (selected ? ` ${styles.modeButtonActive}` : "")
                          }
                          onClick={() => setPlanModeId(mode.id)}
                        >
                          {mode.tab}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className={styles.planRouteBanner}>
                  <strong>{activePlan.routeTitle}</strong>
                  <span>{activePlan.altitude}</span>
                </div>
                <dl className={styles.planGrid}>
                  <div>
                    <dt>{dict.steps.planning.labels.callsign}</dt>
                    <dd>{activePlan.callsign}</dd>
                  </div>
                  <div>
                    <dt>{dict.steps.planning.labels.aircraft}</dt>
                    <dd>{activePlan.aircraft}</dd>
                  </div>
                  <div className={styles.planFull}>
                    <dt>{dict.steps.planning.labels.route}</dt>
                    <dd>{activePlan.route}</dd>
                  </div>
                  <div className={styles.planFull}>
                    <dt>{dict.steps.planning.labels.remarks}</dt>
                    <dd>{activePlan.remarks}</dd>
                  </div>
                </dl>
                <div className={styles.metarStrip}>
                  <code>{activePlan.metar}</code>
                </div>
                <p className={styles.planSummary}>{activePlan.summary}</p>
              </div>
            </div>
          </>
        )}

        {step === 6 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.connect.eyebrow}</span>
              <h2>{dict.steps.connect.title}</h2>
              <p className={styles.lead}>{dict.steps.connect.lead}</p>
              <div className={styles.ctaRow}>
                <a
                  className="button"
                  href={links.radar}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.steps.connect.primaryCta}
                  <Icon name="external" size={16} />
                </a>
                <Link
                  className="button button-secondary"
                  href={`/${lang}/events`}
                >
                  {dict.steps.connect.secondaryCta}
                  <Icon name="arrow" size={16} />
                </Link>
              </div>
            </div>
            <div className={styles.visualCol}>
              <div className={styles.rulesStack}>
                {dict.steps.connect.rules.map((rule, idx) => (
                  <div key={rule.title} className={styles.ruleCard}>
                    <span className={styles.ruleIndex}>0{idx + 1}</span>
                    <div>
                      <h3>{rule.title}</h3>
                      <p>{rule.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 7 && (
          <>
            <div className={styles.copyCol}>
              <span className="eyebrow">{dict.steps.radio.eyebrow}</span>
              <h2>{dict.steps.radio.title}</h2>
              <p className={styles.lead}>{dict.steps.radio.lead}</p>
              <p className={styles.selectorLabel}>
                {dict.steps.radio.consoleHeader}
              </p>
              <div
                className={styles.radioTabs}
                role="tablist"
                aria-label={dict.steps.radio.consoleHeader}
              >
                {dict.steps.radio.positions.map((pos) => {
                  const selected = pos.code === activeRadio.code;
                  return (
                    <button
                      key={pos.code}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={
                        styles.radioTab +
                        (selected ? ` ${styles.radioTabActive}` : "")
                      }
                      onClick={() => setRadioCode(pos.code)}
                    >
                      <span className={styles.radioTabCode}>{pos.code}</span>
                      <span className={styles.radioTabName}>{pos.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className={styles.visualCol}>
              <div className={styles.radioConsole} role="tabpanel">
                <div className={styles.radioDisplay}>
                  <div>
                    <span className={styles.radioCallsign}>
                      {activeRadio.callsign}
                    </span>
                    <span className={styles.radioRoleName}>
                      {activeRadio.name}
                    </span>
                  </div>
                  <strong className={styles.radioFreq}>
                    {activeRadio.freq}
                    <span>MHz</span>
                  </strong>
                </div>
                <p className={styles.radioRoleDesc}>{activeRadio.role}</p>
                <div className={styles.dialogueStack}>
                  <div className={styles.dialogueItem}>
                    <span className={styles.speakerPilot}>
                      <Icon name="plane" size={14} />
                      {dict.steps.radio.pilotLabel}
                    </span>
                    <p>&ldquo;{activeRadio.pilotSay}&rdquo;</p>
                  </div>
                  <div className={styles.dialogueItem}>
                    <span className={styles.speakerAtc}>
                      <Icon name="tower" size={14} />
                      {dict.steps.radio.atcLabel}
                    </span>
                    <p>{activeRadio.atcSay}</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {step === 8 && (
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

        {step === 9 && (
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
                  const href = cfg ? cfg.href(lang) : `/${lang}/resources`;
                  const icon = cfg ? cfg.icon : "compass";
                  const external = href.startsWith("https://");
                  const inner = (
                    <>
                      <div className={styles.readyCardTop}>
                        <span className={styles.readyCardIcon}>
                          <Icon name={icon} size={20} />
                        </span>
                        <Icon
                          name={external ? "external" : "arrow"}
                          size={16}
                          className={styles.inlineToolTrail}
                        />
                      </div>
                      <h3>{card.title}</h3>
                      <p>{card.description}</p>
                    </>
                  );

                  return external ? (
                    <a
                      key={card.id}
                      className={styles.readyCard}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link key={card.id} className={styles.readyCard} href={href}>
                      {inner}
                    </Link>
                  );
                })}
              </div>
            </div>
          </>
        )}
    </BriefingStage>
  );
}
