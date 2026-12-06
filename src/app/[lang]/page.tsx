import Image from "next/image";
import Link from "next/link";
import HeroStartLink from "@/components/HeroStartLink";
import Icon, { type IconName } from "@/components/Icon";
import LiveActivity from "@/components/LiveActivity";
import { ActionLink, SectionHeading } from "@/components/PortalUI";
import { getDictionary } from "@/getDictionary";
import { assetPath } from "@/lib/base-path";
import { links } from "@/lib/portal";

const HERO_SPARKLES = [
  { left: "78%", top: "18%", size: 16 },
  { left: "88%", top: "30%", size: 22 },
  { left: "71%", top: "42%", size: 11 },
  { left: "84%", top: "55%", size: 14 },
  { left: "92%", top: "67%", size: 18 },
  { left: "75%", top: "73%", size: 10 },
];

export default async function Home({
  params,
}: {
  params: Promise<{ lang: "pt-br" | "en" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const { hero, start, activity, tools } = dict.home;
  type ToolShortcut = {
    key: keyof typeof tools.items;
    icon: IconName;
    tone: "pilot" | "atc" | "community";
    href?: string;
  };
  const dailyTools: ToolShortcut[] = [
    { key: "radar", icon: "compass", tone: "pilot", href: links.radar },
    {
      key: "events",
      icon: "calendar",
      tone: "pilot",
      href: "/" + lang + "/events",
    },
    { key: "hub", icon: "users", tone: "community", href: links.hub },
    { key: "atcPortal", icon: "tower", tone: "atc", href: links.atc },
    {
      key: "atcFeedback",
      icon: "headset",
      tone: "atc",
      href: "/" + lang + "/resources/atc-report",
    },
    { key: "stats", icon: "chart", tone: "pilot", href: links.stats },
    {
      key: "stepclimbIds",
      icon: "monitor",
      tone: "community",
      href: links.stepclimbIds,
    },
    {
      key: "stepclimbBooking",
      icon: "bookmark",
      tone: "community",
      href: links.stepclimbBooking,
    },
    { key: "atcBooking", icon: "clock", tone: "atc" },
  ];

  const renderToolCard = (tool: ToolShortcut) => {
    const copy = tools.items[tool.key];
    const content = (
      <>
        <span className="tool-icon">
          <Icon name={tool.icon} size={19} />
        </span>
        <div className="tool-copy">
          <div className="tool-title-row">
            <h3>{copy.title}</h3>
            {!tool.href && (
              <span className="tool-soon-badge">{tools.comingSoon}</span>
            )}
          </div>
          <p>{copy.description}</p>
        </div>
      </>
    );

    if (!tool.href) {
      return (
        <div
          key={tool.key}
          className="tool-card tool-card-disabled"
          data-tone={tool.tone}
          aria-disabled="true"
        >
          {content}
        </div>
      );
    }

    if (tool.href.startsWith("https://")) {
      return (
        <a
          key={tool.key}
          href={tool.href}
          className="tool-card"
          data-tone={tool.tone}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        key={tool.key}
        href={tool.href}
        className="tool-card"
        data-tone={tool.tone}
      >
        {content}
      </Link>
    );
  };

  return (
    <main id="main-content">
      <section className="home-hero">
        <div className="hero-photo">
          <Image
            src={assetPath("/assets/home_hero.webp")}
            alt={hero.imageAlt}
            fill
            preload
            loading="eager"
            sizes="100vw"
          />
        </div>
        <div className="hero-radar" aria-hidden="true">
          <div className="hero-radar-center">
            {[160, 300, 460, 640].map((size) => (
              <div
                key={size}
                className="hero-radar-ring"
                style={{ width: size, height: size }}
              />
            ))}
          </div>
          {HERO_SPARKLES.map((sparkle, index) => (
            <svg
              key={index}
              className="hero-sparkle"
              width={sparkle.size}
              height={sparkle.size}
              viewBox="0 0 24 24"
              fill="currentColor"
              style={{ left: sparkle.left, top: sparkle.top }}
            >
              <path d="M12 0 14.9 9.1 24 12 14.9 14.9 12 24 9.1 14.9 0 12 9.1 9.1Z" />
            </svg>
          ))}
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow light">
              <Image
                src={assetPath("/assets/flag_brasil.svg")}
                alt=""
                width={20}
                height={14}
                className="brazil-flag"
                aria-hidden="true"
              />
              {hero.eyebrow}
            </span>
            <h1>
              {hero.titleLine1}
              <br />
              <em>{hero.titleEmphasis}</em>
            </h1>
            <p>{hero.description}</p>
            <div className="hero-actions">
              <ActionLink href={links.join}>{hero.primaryCta}</ActionLink>
              <HeroStartLink className="hero-text-link" targetId="comecar">
                {hero.secondaryCta}
                <Icon
                  name="arrow"
                  size={17}
                  style={{ transform: "rotate(90deg)" }}
                />
              </HeroStartLink>
            </div>
          </div>
        </div>
      </section>
      <div className="container main-sections">
        <section className="start-section" id="comecar">
          <SectionHeading
            eyebrow={start.eyebrow}
            title={start.title}
            action={
              <Link className="text-link" href={"/" + lang + "/resources"}>
                {start.action}
                <Icon name="arrow" size={17} />
              </Link>
            }
          >
            {start.description}
          </SectionHeading>
          <div className="journey-grid">
            <Link
              className="journey-card pilot-card"
              href={"/" + lang + "/piloto"}
            >
              <div className="journey-visual">
                <Image
                  src={assetPath("/assets/pilot_briefing_room.webp")}
                  alt=""
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                />
              </div>
              <div className="journey-copy">
                <span className="eyebrow">{start.pilot.eyebrow}</span>
                <h3>{start.pilot.title}</h3>
                <p>{start.pilot.description}</p>
                <ol className="journey-steps">
                  {start.pilot.steps.map((step, index) => (
                    <li key={step}>
                      <span className="journey-step-index">0{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <span className="journey-cta">
                  <span>{start.pilot.cta}</span>
                  <Icon name="arrow" size={17} />
                </span>
              </div>
            </Link>
            <Link className="journey-card atc-card" href={"/" + lang + "/atc"}>
              <div className="journey-visual">
                <Image
                  src={assetPath("/assets/atc_home.webp")}
                  alt=""
                  fill
                  sizes="(max-width: 800px) 100vw, 50vw"
                />
              </div>
              <div className="journey-copy">
                <span className="eyebrow">{start.atc.eyebrow}</span>
                <h3>{start.atc.title}</h3>
                <p>{start.atc.description}</p>
                <ol className="journey-steps">
                  {start.atc.steps.map((step, index) => (
                    <li key={step}>
                      <span className="journey-step-index">0{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <span className="journey-cta">
                  <span>{start.atc.cta}</span>
                  <Icon name="arrow" size={17} />
                </span>
              </div>
            </Link>
          </div>
          <div className="journey-help-strip">
            <span className="journey-help-label">{start.helpLabel}</span>
            <div className="journey-help-links">
              <Link href={"/" + lang + "/contact"}>
                <Icon name="headset" size={15} />
                {start.helpContact}
              </Link>
              <a
                href={links.community}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="users" size={15} />
                {start.helpCommunity}
              </a>
            </div>
          </div>
        </section>
        <LiveActivity lang={lang} dict={activity} />
        <section className="tools-section" aria-label={tools.title}>
          <SectionHeading
            eyebrow={tools.eyebrow}
            title={tools.title}
            action={
              <Link className="text-link" href={"/" + lang + "/resources"}>
                {tools.allLink}
                <Icon name="arrow" size={17} />
              </Link>
            }
          />
          <div className="tools-grid">
            {dailyTools.map((tool) => renderToolCard(tool))}
          </div>
        </section>
      </div>
    </main>
  );
}
